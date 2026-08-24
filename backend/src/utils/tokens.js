import jwt from 'jsonwebtoken';
export function accessToken(user){return jwt.sign({sub:user._id.toString(),role:user.role},process.env.JWT_SECRET,{expiresIn:process.env.JWT_EXPIRES_IN||'15m'})}
export function refreshToken(user){return jwt.sign({sub:user._id.toString(),type:'refresh'},process.env.JWT_SECRET,{expiresIn:process.env.REFRESH_TOKEN_EXPIRES_IN||'7d'})}
