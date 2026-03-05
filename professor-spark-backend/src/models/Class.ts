import mongoose, { Schema, Document } from 'mongoose';

export interface IClass extends Document {
  name: string;
  teacherId: string;
  students: string[];
}

const ClassSchema = new Schema({
  name: { type: String, required: true },
  teacherId: { type: Schema.Types.ObjectId, ref: 'User', required: true },
  students: [{ type: Schema.Types.ObjectId, ref: 'User' }]
});

export default mongoose.model<IClass>('Class', ClassSchema);
