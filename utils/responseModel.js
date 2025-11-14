
const responseModel= ({statusCode, success, data, message, countDocuments=null})=>{
    return{
        statusCode,
        success,
        data,
        message,
        countDocuments
    }
}
module.exports=responseModel;