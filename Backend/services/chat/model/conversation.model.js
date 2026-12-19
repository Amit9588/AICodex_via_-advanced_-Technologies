import mongoose from "mongoose";

const conversationScehma = new mongoose.Schema({

    title :{
        type : String,
        default : "New chat"
    },
    userId:{
        type: String
    }


},{timestamps :true})


const Conversation = mongoose.model("Conversation", conversationScehma)
export default Conversation