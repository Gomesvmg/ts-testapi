import { Request, Response } from "express";
import AdotanteEntity from "../entities/adotanteEntity";
import AdotanteRepository from "../repositories/AdotanteRepository";
import { Repository } from "typeorm";
import EnderecoEntity from "../entities/EnderecoEntity";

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

    async atualizaEndereco(req: Request, res: Response) {
        
        const { id } = req.params
        const endereco = req.body as EnderecoEntity
        console.log('Controller: ', id, endereco)
        const resposta = await this.repository.atualizaEndereco(
            Number(id), 
            endereco
        )
        console.log(resposta)
        if (!resposta.success) {
            return res.status(404).json(resposta.message)
        }

        return res.sendStatus(204)
    }


}