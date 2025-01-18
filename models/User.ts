import { Document, Schema, model, Model, models } from "mongoose";
import bcrypt from "bcrypt";
import crypto from "crypto";

export interface IUser extends Document {
  name: string;
  email: string;
  emailVerified: Date;
  emailVerificationToken?: string;
  emailVerificationTokenExpires?: Date;
  password: string;
  passwordResetToken?: string;
  passwordResetTokenExpires?: Date;
  image: string;
  accounts: Schema.Types.ObjectId[];
  sessions: Schema.Types.ObjectId[];
  role: string;
  accessToken: string;
  accessTokenExpires: Date;
  receiveNewsletter: boolean;
  isActive: boolean;
  lastActivity: Date;
}

export interface IUserModel extends Model<IUser> {
  validatePassword(password: string): Promise<boolean>;
  genAccessToken(): string;
}

const userSchema: Schema<IUser> = new Schema<IUser>(
  {
    name: { 
        type: String, 
        required: [true, 'Please provide a name']
    },
    email: { 
        type: String, 
        required: [true, 'Please provide an email'],
        unique: true,
        lowercase: true,
        match: [
            /^[\w-\.]+@([\w-]+\.)+[\w-]{2,4}$/,
            'Please provide a valid email'
        ]
    },
    emailVerified: { type: Date },
    emailVerificationToken: { type: String },
    emailVerificationTokenExpires: { type: Date },
    password: { type: String },
    passwordResetToken: { type: String },
    passwordResetTokenExpires: { type: Date },
    image: { type: String },
    accounts: [{ type: Schema.Types.ObjectId, ref: "Account" }],
    sessions: [{ type: Schema.Types.ObjectId, ref: "Session" }],
    role: { type: String, default: "user" },
    accessToken: { type: String },
    accessTokenExpires: { type: Date },
    receiveNewsletter: { type: Boolean, default: false },
    isActive: { type: Boolean, default: true },
    lastActivity: { type: Date },
  },
  { timestamps: true }
);

userSchema.methods.validatePassword = async function (password: string) {
  return await bcrypt.compare(password, this.password);
};

userSchema.methods.genAccessToken = async function (): Promise<string> {
  this.accessToken = crypto.randomBytes(32).toString("hex");
  this.accessTokenExpires = new Date(Date.now() + 24 * 60 * 60 * 1000); // 24 hours
  await this.save();
  console.log("Generated Access Token", this.accessToken);
  return this.accessToken;
};

export default models.User || model<IUser, IUserModel>("User", userSchema);
