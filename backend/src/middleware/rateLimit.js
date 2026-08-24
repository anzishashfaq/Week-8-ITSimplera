import rateLimit from 'express-rate-limit';
export const rideLimiter=rateLimit({windowMs:60*1000,max:10,message:{message:'Too many ride requests, try again later'}});
export const locationLimiter=rateLimit({windowMs:60*1000,max:120,message:{message:'Too many location updates'}});
