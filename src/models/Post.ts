import { Schema, model, Document } from 'mongoose';

interface IPost extends Document {
  title: string;
  content: string;
  author: Schema.Types.ObjectId;
  categories: Schema.Types.ObjectId[];
  status: 'draft' | 'published';
}

const PostSchema = new Schema<IPost>({
  title: { type: String, required: true },
  content: { type: String, required: true },
  author: { type: Schema.Types.ObjectId, ref: 'Admin', required: true },
  categories: [{ type: Schema.Types.ObjectId, ref: 'Category' }],
  status: { type: String, enum: ['draft', 'published'], default: 'draft' },
}, { timestamps: true });

export default model<IPost>('Post', PostSchema);