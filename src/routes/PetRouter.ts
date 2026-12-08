import { Router } from "express";
import PetController from "../controller/PetController";

const router = Router();

const petControler = new PetController();

router.get("/", petControler.criaPet)

export default router