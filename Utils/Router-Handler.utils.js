import { GlobalErrorHandler } from "../src/MiddleWares/Error-Handler.middleware.js"
import { customRateLimiter } from "../src/MiddleWares/Rate-limiter-middleware.js"
import AdminController from "../src/Modules/Admin/Admin.controller.js"
import authController from "../src/Modules/Auth/Auth.controller.js"
import CompanyController from "../src/Modules/Company/company.controller.js"
import JobController from "../src/Modules/Jobs/jobs.controller.js"
import ProfileController from "../src/Modules/user/Profile.controller.js"
// import {rateLimit} from 'express-rate-limit'
// const limiter = rateLimit({
// 	windowMs: 15 * 60 * 1000, // 15 minutes
// 	limit: 2, // Limit each IP to 100 requests per `window` (here, per 15 minutes)
// 	standardHeaders: true, // Return rate limit info in the `RateLimit-*` headers
// 	legacyHeaders: false, // Disable the `X-RateLimit-*` headers
// 	ipv6Subnet: 56, // Set to 60 or 64 to be less aggressive, or 52 or 48 to be more aggressive
// })

export const RouterHandler = (app , express)=> {
  // app.use(limiter)
  app.use(customRateLimiter)
  app.use('/auth' , authController)
  app.use('/user' , ProfileController)
  app.use('/company', CompanyController)
  app.use('/jobs' , JobController)
  app.use('/Admin' ,AdminController)
  app.get("/" , (req,res)=>{
    //res.status(200).json({message : "Hello from my App"})
    //res.setHeader('Content-Type' , 'text/plain')
    res.send(`<!DOCTYPE html> 
       <html lang="en"> 
       <head> 
            <meta charset="UTF-8"> 
            <meta name="viewport" content="width=device-width, initial-scale=1.0"> 
            <title>Document</title>  
        </head> 
        <body>
            <script> alert('This should be blocked by CSP!'); </script>
        </body> 
      </html>`)
  })
  app.all('*' , (req ,res) =>{
    res.status(404).json({message : "Route is NOT found" })
  })
  app.use(GlobalErrorHandler)
}
export default RouterHandler 