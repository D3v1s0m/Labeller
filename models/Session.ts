import { model, models, Schema } from "mongoose";

const sessionSchema = new Schema({
    sessionToken: { type: String, required: true },
    userId: { type: Schema.Types.ObjectId, ref: 'User', required: true },
    expires: { type: Date, required: true },
}, { timestamps: true });

export default models.Session || model('Session', sessionSchema);