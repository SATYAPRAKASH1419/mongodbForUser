import express from "express"
const router = express.Router()

import User from "../models/User.js"

router.post("/",async (req,res)=>{
    try {
        const user = new User(req.body)
        const savedUser = await user.save()
        res.status(201).json(savedUser)
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
})

router.get("/",async (req,res)=>{
    try {
        const users=await User.find()
        res.json(users)
    } catch (error) {
            res.status(500).json({ message: error.message });

    }
})

export default router