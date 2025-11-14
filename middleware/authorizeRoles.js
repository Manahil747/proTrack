const Member=require('../models/member');
const responseModel=require('../utils/responseModel');

const authRoles=(...allowedRoles)=>{
    try{
        return async(req,res,next)=>{
            const projectId = req.params.projectId || req.body.projectId;
            if(!projectId){
                res.status(400).json(responseModel({statusCode:400, success:false, message:'projectId is required'}))
            }
            const member=await Member.findOne({
                projectId,
                userId:req.user.userId
            });
            if(!member){
                res.status(403).json(responseModel({statusCode:403, success:false, message:'Sorry you are not a member of this project'}))
            }
            if(!allowedRoles.includes(member.role)){
                res.status(403).json(responseModel({statusCode:403, succesS:false, message:'Access denied'}))
            }
            next();
        }
    }
    catch(error){
        res.status(500).json(responseModel({statusCode:500, success:false, message:error.message}));
    }
}

module.exports=authRoles;