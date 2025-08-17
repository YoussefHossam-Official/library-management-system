import mongoose from 'mongoose';
const memberSchema = new mongoose.Schema({ name: String, email: String, borrowed: [{ book: { type: mongoose.Schema.Types.ObjectId, ref: 'Book' }, date: Date }] }, { timestamps: true });
export default mongoose.model('Member', memberSchema);
