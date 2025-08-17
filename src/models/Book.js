import mongoose from 'mongoose';
const bookSchema = new mongoose.Schema({ title: String, author: String, isbn: String, copies: { type:Number, default:1 } }, { timestamps: true });
export default mongoose.model('Book', bookSchema);
