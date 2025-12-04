import {rateLimit} from 'express-rate-limit'
import { getCountryCode } from '../../Utils/get-country-code.utils.js'

const limiter = {} //caching to not set the limiter again and again
export const customRateLimiter = async (req , res , next) => {
    const clientIp = req.headers['x-forwarded-for'] || req.ip
    const countryCode = await getCountryCode(clientIp)
    
    let limit = 5
    if(countryCode == 'EG'){
        limit = 3
    }else if (countryCode == 'US'){
        limit = 2
    }

    
    if(limiter[countryCode]){
        return limiter[countryCode](req , res , next)}
    const limitOptions = rateLimit({
            windowMs: 2 * 60 * 1000, // 15 minutes
            limit, // Limit each IP to 100 requests per `window` (here, per 15 minutes)
            message:'Too many requests ,please try again later',
            standardHeaders: true, // Return rate limit info in the `RateLimit-*` headers
            legacyHeaders: false, // Disable the `X-RateLimit-*` headers
    })
    
    limiter[countryCode] = limitOptions
    limiter[countryCode](req , res , next)
}