import express from "express";
import { createUsers, deleteUser, getUsers, updatedUser } from "../controller/userController.js";


const router = express.Router();

router.get("/all", getUsers);
router.post("/create", createUsers);
router.delete("/:id", deleteUser);
router.put("/:id", updatedUser);


export default router