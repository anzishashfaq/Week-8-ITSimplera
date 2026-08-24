import bcrypt from 'bcryptjs'; import User from '../models/User.js';
export async function profile(req,res){res.json(req.user)}
export async function updateProfile(req,res){const {name,profilePicUrl}=req.body;const u=await User.findByIdAndUpdate(req.user._id,{name,profilePicUrl},{new:true}).select('-passwordHash');res.json(u)}
export async function changePassword(req,res){const {currentPassword,newPassword}=req.body;const u=await User.findById(req.user._id);if(!(await bcrypt.compare(currentPassword,u.passwordHash)))return res.status(400).json({message:'Current password is incorrect'});u.passwordHash=await bcrypt.hash(newPassword,12);await u.save();res.json({message:'Password changed'})}
