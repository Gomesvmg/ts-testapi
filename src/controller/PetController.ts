import { Request, Response } from "express";
import type TipoPet from "../tipos/TipoPet";
import EnumEspecie from "../enum/EnumEspecie";
import PetRepository from "../repositories/PetRepository";
import PetEntity from "../entities/PetEntity";

let listaDePets: Array<TipoPet> = [];

let id = 0;
function geraId() {
  id = id + 1;
  return id;
}

export default class PetController {
  constructor(private repository: PetRepository) {}
  criaPet(req: Request, res: Response) {
    const { adotado, especie, dataDeNascimento, nome } = <PetEntity>req.body;

    if (!Object.values(EnumEspecie).includes(especie)) {
      return res.status(400).json({ error: "Especie inválida" });
    }

    const generatedId = geraId()
    const novoPet = new PetEntity(
      generatedId,
      nome,
      especie,
      dataDeNascimento,
      adotado
    );

    this.repository.criaPet(novoPet);
    return res.status(201).json(novoPet);
  }

  async buscaPetPorId(req: Request, res: Response) {
    const petEncontrado = await this.repository.buscaPetPorId(Number(req.params.id));
    if (!petEncontrado) {
      return res.status(404).json({ erro: "Pet não encontrado" });
    }
    return res.status(200).json(petEncontrado)
  }

  async listaPet(req: Request, res: Response) {
    const listaDePets = await this.repository.listaPet()
    return res.status(200).json(listaDePets);
  }

  async atualizaPet(req: Request, res: Response) {
    const { id } = req.params;
    const { success, message } = await this.repository.atualizaPet(
      Number(id),
      req.body as PetEntity
    );

    if (!success) {
      return res.status(404).json({ message });
    }
    return res.sendStatus(204);
  }

  async deletaPet(req: Request, res: Response) {
    const { id } = req.params;

    const { success, message } = await this.repository.deletaPet(Number(id));

    if (!success) {
      return res.status(404).json({ message });
    }
    return res.sendStatus(204);
  }
}