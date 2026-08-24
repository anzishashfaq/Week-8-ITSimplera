import mongoose from 'mongoose';
const schema=new mongoose.Schema({name:{type:String,required:true},boundary:{type:{type:String,enum:['Polygon'],default:'Polygon'},coordinates:{type:[[[Number]]],required:true}},currentDemandCount:{type:Number,default:0},currentDriverCount:{type:Number,default:0},activeSurgeMultiplier:{type:Number,default:1},updatedAt:{type:Date,default:Date.now}});
schema.index({boundary:'2dsphere'}); export default mongoose.model('Zone',schema);
