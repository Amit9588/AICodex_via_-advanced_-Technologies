import { Router }from "express"
import { createConversation, getConversation, getMessages, saveMessage, updateConversation } from "../controllers/chat.controller.js"

const router = Router()


router.get("/create-conversation",createConversation)
router.get("/get-conversation",getConversation)
router.post("/save-message", saveMessage)
router.get("get-message/:conversationId",getMessages)
router.post("/update-conversation",updateConversation)


export default router