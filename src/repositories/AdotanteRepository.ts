import { Repository } from "typeorm";
import AdotanteEntity from "../entities/adotanteEntity";
import InterfaceAdotanteRepository from "../models/InterfaceAdotante";

export default class AdotanteRepository implements InterfaceAdotanteRepository {
    constructor(private repository: Repository<AdotanteEntity>) {}
    criaAdotante(adotante: AdotanteEntity): void | Promise<AdotanteEntity> {
        return this.repository.save(adotante)
    }
}