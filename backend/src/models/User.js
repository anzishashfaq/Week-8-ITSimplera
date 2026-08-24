import mongoose from 'mongoose';
const schema=new mongoose.Schema({name:{type:String,required:true,trim:true},email:{type:String,required:true,unique:true,lowercase:true,trim:true},passwordHash:{type:String,required:true},profilePicUrl:String,role:{type:String,enum:['rider','driver'],required:true},createdAt:{type:Date,default:Date.now}},{timestamps:true});
export default mongoose.model('User',schema);
