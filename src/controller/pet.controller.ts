import { Request, Response } from "express";
import type Pet from "../models/pet.model";
//import type PetType from "../types/pet.types";

let listaDePets: Array<Pet> = []
let enumId = 0;

export default class PetController {

    criaPet(req: Request, res: Response) {

        enumId += 1

        const {nomeObj, especieObj, idadeObj, adotadoObj} = req.body 

        const newPet: Pet = { 
            id: enumId, 
            nome: nomeObj,
            especie: especieObj, 
            idade: idadeObj, 
            adotado: adotadoObj 
        }

        listaDePets.push(newPet);

        return res.status(201).json(listaDePets);
    }

    listaPets(req: Request, res: Response) {
        return res.status(200).json(listaDePets)
    }
}