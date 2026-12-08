import { Router } from "express";
import PetController from "../controller/pet.controller";

const router = Router();

const petControler = new PetController();

router.get("/", petControler.criaPet)

router.get('/lista', petControler.listaPets)

export default router