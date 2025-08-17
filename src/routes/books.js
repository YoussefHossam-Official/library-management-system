import { Router } from 'express';
import Book from '../models/Book.js';
const router = Router();
router.post('/', async (req,res)=>{ const b = await Book.create(req.body); res.status(201).json(b); });
router.get('/', async (req,res)=>{ const list = await Book.find(); res.json(list); });
router.get('/:id', async (req,res)=>{ const b = await Book.findById(req.params.id); if(!b) return res.status(404).end(); res.json(b); });
router.patch('/:id', async (req,res)=>{ const b = await Book.findByIdAndUpdate(req.params.id, req.body, { new:true }); res.json(b); });
router.delete('/:id', async (req,res)=>{ await Book.findByIdAndDelete(req.params.id); res.json({message:'Deleted'}); });
export default router;
