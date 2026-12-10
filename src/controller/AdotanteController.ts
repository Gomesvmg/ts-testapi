import { Request, Response } from "express";
import AdotanteEntity from "../entities/adotanteEntity";
import AdotanteRepository from "../repositories/AdotanteRepository";
import { Repository } from "typeorm";

export default class AdotanteController {

    constructor(private repository: AdotanteRepository) {}
    
    async criaAdotante(req: Request, res: Response) {
        const {nome, celular, endereco, foto, senha} = <AdotanteEntity>req.body;

        const novoAdotante = new AdotanteEntity(
            nome,
            senha,
            celular,
            foto,
            endereco
        )

        const AdotanteCriado = await this.repository.criaAdotante(novoAdotante);

        if (!AdotanteCriado) {
            return res.status(404).json('Erro na criacao do Adotante')
        }
        return res.status(200).json(AdotanteCriado)
    }

}