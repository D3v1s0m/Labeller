import User from "@/models/User";
import { NextAuthOptions } from "next-auth";
import CredentialsProvider from "next-auth/providers/credentials";
import GoogleProvider from "next-auth/providers/google";
import { connectDB } from "./mongoose";
import Account from "@/models/Account";
import mongoose from "mongoose";

export const authOptions: NextAuthOptions = {
  debug: process.env.NODE_ENV === "development",

  secret: process.env.NEXTAUTH_SECRET,

  jwt: {
    secret: process.env.NEXTAUTH_SECRET,
  },

  useSecureCookies: process.env.NODE_ENV === "production",

  pages: {
    signIn: "/auth/login",
    signOut: "/auth/logout",
    error: "/auth/login",
    // TODO: Create other pages
  },

  session: {
    strategy: "jwt",
    maxAge: 30 * 24 * 60 * 60,
    updateAge: 24 * 60 * 60,
  },

  providers: [
    CredentialsProvider({
      id: "credentials",
      name: "Credentials",
      credentials: {
        email: {
          label: "Email",
          type: "email",
          placeholder: "",
        },
        password: {
          label: "Password",
          type: "password",
        },
      },
      async authorize(credentials) {
        if (!credentials?.email || !credentials.password) {
          return null;
        }
        await connectDB();

        const user = await User.findOne({
          email: credentials?.email,
        }).select("+password");

        if (!user) throw new Error("Invalid credentials");

        if (!user.password) {
          throw new Error("Invalid credentials");
        }

        const isValidPassword = await user.validatePassword(
          credentials.password
        );

        if (!isValidPassword) {
          throw new Error("Invalid credentials");
        }

        return {
          id: user.email,
          name: user.name,
          email: user.email,
          accessToken: await user.genAccessToken(),
        };
      },
    }),
    GoogleProvider({
      clientId: process.env.GOOGLE_CLIENT_ID as string,
      clientSecret: process.env.GOOGLE_CLIENT_SECRET as string,
    }),
  ],
  callbacks: {
    signIn: async ({ user, account, profile }) => {
      try {
        const signedInUser = user as any;

        if (
          account?.provider === "credentials" &&
          signedInUser?.accessToken !== undefined
        ) {
          return true;
        }

        if (
          account?.provider === "google" &&
          account.providerAccountId &&
          account.access_token &&
          profile?.email
        ) {
          await connectDB();
          const session = await mongoose.startSession();
          session.startTransaction();

          try {
            let [existingUser] = await User.aggregate(
              [
                {
                  $match: {
                    email: profile.email,
                  },
                },
                {
                  $lookup: {
                    from: "accounts",
                    localField: "_id",
                    foreignField: "userId",
                    as: "accounts",
                  },
                },
                {
                  $addFields: {
                    newAccount: {
                      $cond: [
                        {
                          $lt: [
                            {
                              $size: "$accounts",
                            },
                            1,
                          ],
                        },
                        true,
                        false,
                      ],
                    },
                  },
                },
                {
                  $unwind: {
                    path: "$accounts",
                    preserveNullAndEmptyArrays: true,
                  },
                },
                {
                  $project: {
                    name: "$name",
                    email: "$email",
                    account: {
                      provider: "$accounts.provider",
                      providerAccountId: "$accounts.providerAccountId",
                    },
                    newAccount: "$newAccount",
                  },
                },
              ],
              { session }
            );

            if (existingUser && !existingUser.newAccount) {
              await session.commitTransaction();
              session.endSession();
              return true;
            }

            if (!existingUser) {
              [existingUser] = await User.create(
                [
                  {
                    email: profile.email,
                    name: profile.name,
                    image: profile.image
                  },
                ],
                { session }
              );
            }

            const [createdAccount] = (
              await Account.create(
                [
                {
                  userId: existingUser._id,
                  type: account.type,
                  provider: "google",
                  providerAccountId: account.providerAccountId,
                  access_token: account.access_token,
                  token_type: account.token_type,
                  id_token: account.id_token,
                  refresh_token: account.refresh_token,
                  scope: account.scope,
                  expires_at: account?.expires_at
                    ? new Date(account.expires_at * 1000)
                    : null,
                  session_state: account.session_state,
                },
              ],
                { session }
              )
            );

            if (!createdAccount) {
              // error creating account, abort transaction and return false
              await session.abortTransaction();
              session.endSession();
              return false;
            }

            await session.commitTransaction();
            session.endSession();
          } catch (error) {
            await session.abortTransaction();
            session.endSession();
            throw error;
          }

          return true;
        }

        return false;
      } catch (error) {
        console.error("Error signing in", error);
        return false;
      }
    },
    jwt: ({ token, user, account, profile }) => {
      // console.log("JWT Callback", token, user, account, profile);
      if (account && account.access_token) {
        token.accessToken = account?.access_token;
      } else if (user) {
        const u = user as any;
        return {
          ...token,
          id: u.id,
          accessToken: u.accessToken,
        };
      }

      return token;
    },
    session({ session, token, user }) {
      return {
        ...session,
        user: {
          ...session.user,
          id: token.id,
          accessToken: token.accessToken,
        },
      };
    },
  },
};
