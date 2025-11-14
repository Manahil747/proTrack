const mongoose=require("mongoose");
const dotenv=require("dotenv");
dotenv.config();

//mongoose connection

const dbconnection=async()=>{
    try{
mongoose.connect(process.env.MONGO_URI)
    console.log("Mongodb connected successfully");
    }
catch(err){
    console.log(err);
}
}

module.exports=dbconnection;