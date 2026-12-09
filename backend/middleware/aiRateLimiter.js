import {rateLimit} from 'express-rate-limit';
const aiRateLimiter = rateLimit({
    windowMs: 60 * 1000, // 1 minute
    limit: 5,
    standardHeaders:true,
    legacyHeaders:false,
    message: {
        success: false,
        message: "Too many requests from this IP, please try again after a minute"
    }
});
export default aiRateLimiter;