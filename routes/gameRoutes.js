import express from "express";
import { getAllUsers, getUserById, createUser, updateUser } from "../controllers/userController.js";
import { getMoves } from "../controllers/movesController.js";
import { getMatches, deleteMatch } from "../controllers/matchesController.js";


const router = express.Router();

// User Routes
router.get("/users", getAllUsers);
router.get("/users/:id", getUserById);
router.post("/users", createUser);
router.patch("/users/:id", updateUser);

// Move Routes (The Rules)
router.get("/moves", getMoves);

// Match Routes (The History)
router.get("/matches", getMatches);
router.delete("/matches/:id", deleteMatch)

export default router;