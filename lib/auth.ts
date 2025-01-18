import User from "@/models/User";
import { NextAuthOptions } from "next-auth";
import CredentialsProvider from "next-auth/providers/credentials";
import GoogleProvider from "next-auth/providers/google";
import { connectDB } from "./mongoose";
import Account from "@/models/Account";

export const authOptions: NextAuthOptions = {
  debug: true,

  secret: process.env.NEXTAUTH_SECRET,

  jwt: {
    secret: process.env.NEXTAUTH_SECRET,
  },

  useSecureCookies: process.env.NODE_ENV === "production",

  pages: {
    signIn: "/login",
    signOut: "/logout",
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
          console.log("No credentials");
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

        const isValidPassword = await user.validatePassword(credentials.password);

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
          account?.access_token
        ) {
          if (!profile?.email) {
            return false;
          }
          await connectDB();
          const accountExists = await Account.findOne({
            provider: "google",
            providerAccountId: account.providerAccountId,
          });
          if (accountExists) {
            return true;
          }

          var dbUser = await User.findOne({ email: profile.email });

          if (!dbUser) {
            const dbUser = await User.create({
              email: profile.email,
              name: profile.name,
              image: profile.image,
            });

            if (!dbUser) {
              return false;
            }


          }

          const createdAccount = await Account.create({
            userId: dbUser._id,
            type: account.type,
            provider: "google",
            providerAccountId: account.providerAccountId,
            access_token: account.access_token,
            token_type: account.token_type,
            id_token: account.id_token,
            refresh_token: account.refresh_token,
            scope: account.scope,
            expires_at: account.expires_at ? new Date(account.expires_at * 1000) : null,
            session_state: account.session_state,
          });

          if (!createdAccount) {
            return false;
          }

          dbUser.accounts.push(createdAccount._id);
          await dbUser.save();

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
        console.log("User", u);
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
