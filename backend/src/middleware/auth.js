import jwt from 'jsonwebtoken';
import User from '../models/User.js';
export async function auth(req,res,next){try{const h=req.headers.authorization||'';if(!h.startsWith('Bearer ')) return res.status(401).json({message:'Authentication required'});const p=jwt.verify(h.slice(7),process.env.JWT_SECRET);req.user=await User.findById(p.sub).select('-passwordHash');if(!req.user)return res.status(401).json({message:'User not found'});next()}catch(e){return res.status(401).json({message:'Invalid or expired token'})}}
export const role=(...roles)=>(req,res,next)=>roles.includes(req.user.role)?next():res.status(403).json({message:'Forbidden'});
