import mongoose, { Schema, Document } from 'mongoose';

export interface ILesson extends Document {
  title: string;
  content: string;
  difficulty: string;
}

const LessonSchema = new Schema({
  title: { type: String, required: true },
  content: { type: String, required: true },
  difficulty: { type: String, enum: ['beginner', 'intermediate', 'advanced'] }
});

export default mongoose.model<ILesson>('Lesson', LessonSchema);
