import { Document, Schema, Model, model, models } from "mongoose";
import bcrypt from "bcrypt";
import crypto from "crypto";
import { Account as A } from "next-auth";
import { ProviderType } from "next-auth/providers/index";
import User from "./User";

// Interface for the Account document (instance methods)
export interface IAccount extends Document, A {
  userId: string;
  type: ProviderType;
  provider: string;
  providerAccountId: string;
  access_token: string;
  token_type: string;
  id_token: string;
  refresh_token: string;
  scope: string;
  expires_at: number;
  session_state: string;
}

// Define the Account model
const AccountSchema: Schema<IAccount> = new Schema<IAccount>(
  {
    userId: { type: Schema.Types.ObjectId, ref: "User", required: true },
    type: { type: String, required: true },
    provider: { type: String, required: true },
    providerAccountId: { type: String, required: true },
    access_token: { type: String },
    token_type: { type: String },
    id_token: { type: String },
    refresh_token: { type: String },
    scope: { type: String },

    expires_at: { type: Date },
    session_state: { type: String },
  },
  { timestamps: true }
);

// Instance method for setting the password
AccountSchema.methods.setPassword = async function (
  password: string
): Promise<void> {
  const saltRounds = 10;
  this.password = await bcrypt.hash(password, saltRounds);
};

// Instance method for generating an email verification token
AccountSchema.methods.genEmailVerificationToken = function () {
  this.emailVerificationToken = crypto.randomBytes(32).toString("hex");
  this.emailVerificationExpires = new Date(Date.now() + 24 * 60 * 60 * 1000); // 24 hours
};

// Instance method for validating the password
AccountSchema.methods.validatePassword = async function (
  password: string
): Promise<boolean> {
  return this.password ? bcrypt.compare(password, this.password) : false;
};

// Index for provider and providerAccountId
AccountSchema.index({ provider: 1, providerAccountId: 1 }, { unique: true });

// Create or reuse the Auth model and ensure it's properly typed with static methods
export default models.Account || model<IAccount>("Account", AccountSchema);
