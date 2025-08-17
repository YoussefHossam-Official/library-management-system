import { Router } from 'express';
import Member from '../models/Member.js';
import Book from '../models/Book.js';
const router = Router();
router.post('/', async (req,res)=>{ const m = await Member.create(req.body); res.status(201).json(m); });
router.post('/:id/borrow', async (req,res)=>{
  const member = await Member.findById(req.params.id);
  const book = await Book.findById(req.body.bookId);
  if(!member||!book) return res.status(404).json({ message:'Not found' });
  if(book.copies<=0) return res.status(400).json({ message:'No copies' });
  book.copies -= 1; await book.save();
  member.borrowed.push({ book: book._id, date: new Date() }); await member.save();
  res.json(member);
});
router.post('/:id/return', async (req,res)=>{
  const member = await Member.findById(req.params.id);
  const book = await Book.findById(req.body.bookId);
  if(!member||!book) return res.status(404).json({ message:'Not found' });
  book.copies += 1; await book.save();
  member.borrowed = member.borrowed.filter(b => String(b.book)!==String(book._id)); await member.save();
  res.json(member);
});
export default router;
