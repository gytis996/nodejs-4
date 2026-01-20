import express from "express";
import {
  getAllMotorcycles,
  getMotorcycleById,
  createMotorcycle,
  updateMotorcycleById,
  deleteMotorcycleById,
} from "../controller/motorcycle.js";

const router = express.Router();

router.get("/motorcycles", getAllMotorcycles);
router.get("/motorcycles/:id", getMotorcycleById);
router.post("/motorcycles", createMotorcycle);
router.put("/motorcycles/:id", updateMotorcycleById);
router.delete("/motorcycles/:id", deleteMotorcycleById);

export default router;
