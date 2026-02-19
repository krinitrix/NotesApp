//routes.notesRoutes.js
import express from "express"
import {deleteNote, getAllNotes, postNote, updateNote} from "../controllers/notesController.js"
const router=express.Router()

router.get("/",getAllNotes)
router.post("/",postNote)
router.put("/:id",updateNote)

router.delete("/:id",deleteNote)


export default router