import Conversation from "../model/conversation.model.js"
import Message from "../model/messsage.model.js"

export const createConversation = async (req,res) => {
    try{
        const userId = req.headers["x-user-id"]
        console.log("userId", userId)
        const conversation = await Conversation.create({
            userId: userId
        })

        return res.status(200).json(conversation)
    }catch(error){
        return res.status(500).json({message: `Error in creating conversation and error is: ${error}`})

    }
}


export const getConversation = async (req,res) => {
    try{
        const userId = req.headers["x-user-id"]
        console.log("userId", userId)
        const conversation = await Conversation.find({
            userId: userId
        }).sort({updatedAt: -1})

        return res.status(200).json(conversation)
    }catch(error){
        return res.status(500).json({message: `Error in getting conversation and error is: ${error}`})

    }
}

export const updateConversation = async (req,res) => {
    try{
        const {id,title} = req.body
        const conversation = await Conversation.findByIdAndUpdate(id,{
            title
        }).sort({updatedAt: -1})

        return res.status(200).json(conversation)
    }catch(error){
        return res.status(500).json({message: `Error in updating conversation and error is: ${error}`})

    }
}




export const saveMessage = async (req,res) => {
    try{
        const {conversationId, role, content}  = req.body
        if(!(content && role && conversationId)){
            res.status(400).json({
                message: `There is an issue within the field check it out`
            })
        }
        const message = await Message.create({
            conversationId,
            role,
            content
        })

        res.status(200).json(
            message
        )
    }catch (error){
        return res.status(500).json({message: `Error in saving conversation and error is: ${error}`})

    }
}


export const getMessages = async (req,res) => {
    try{
        const {conversationId}  = req.body
        
        const messages = await Message.find({
            conversationId: req.params.ConversationId
            
        }).sort({createdAt: -1})

        res.status(200).json(
            messages
        )
    }catch (error){
        return res.status(500).json({message: `Error in get messages conversation and error is: ${error}`})

    }
}