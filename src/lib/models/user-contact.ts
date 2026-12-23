import "server-only";
import mongoose, { type Model } from "mongoose";
import { CONTACT_FIELD_LIMITS } from "@/lib/contact";

export interface UserContactFields {
  email: string;
  name: string;
  message: string;
  createdAt: Date;
  updatedAt: Date;
}

const userSchema = new mongoose.Schema<UserContactFields>(
  {
    email: {
      type: String,
      required: [true, "Please enter your email"],
      unique: true,
      lowercase: true,
      trim: true,
      maxlength: [CONTACT_FIELD_LIMITS.email, "Email must be 254 characters or less"],
    },
    name: {
      type: String,
      required: [true, "Please enter your name"],
      trim: true,
      maxlength: [CONTACT_FIELD_LIMITS.name, "Name must be 50 characters or less"],
    },
    message: {
      type: String,
      required: [true, "Please enter your message"],
      trim: true,
      maxlength: [CONTACT_FIELD_LIMITS.message, "Message must be 500 characters or less"],
    },
  },
  { timestamps: true }
);

const UserContact =
  (mongoose.models.UserContact as Model<UserContactFields> | undefined) ||
  mongoose.model<UserContactFields>("UserContact", userSchema);

let indexes: Promise<void> | undefined;

/**
 * `unique` only works once MongoDB has the index, so wait for it before the
 * first save. Call after connecting. A failure is retried on the next call.
 */
export async function ensureContactIndexes(): Promise<void> {
  indexes ??= UserContact.createIndexes();
  try {
    await indexes;
  } catch (error) {
    indexes = undefined;
    throw error;
  }
}

export default UserContact;
