import mongoose, { Schema, Document } from 'mongoose';

export interface IProgress extends Document {
  userId: string;
  lessonId: string;
  completed: boolean;
  xp: number;
}

const ProgressSchema = new Schema({
  userId: { type: Schema.Types.ObjectId, ref: 'User', required: true },
  lessonId: { type: Schema.Types.ObjectId, ref: 'Lesson', required: true },
  completed: { type: Boolean, default: false },
  xp: { type: Number, default: 0 }
});

export default mongoose.model<IProgress>('Progress', ProgressSchema);
