import proxy from "express-http-proxy"

export const proxywithHeader =(serviceURL) =>{
    return proxy(serviceURL, {
        proxyReqOptDecorator: (proxyReqOpts, srcReq) =>{
            if(srcReq.user){
                proxyReqOpts : header["x-user-id"] = srcReq.user.userId
            }
        }
    })
}