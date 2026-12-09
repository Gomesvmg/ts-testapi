import { Repository } from "typeorm";
import interfacePetRepository from "./InterfacePetRepository";
import PetEntity from "../entities/PetEntity";

export default class PetRepository implements interfacePetRepository {

    private repository: Repository<PetEntity>;
    constructor(repository: Repository<PetEntity>) {
        this.repository = repository;
    }
    criaPet(pet: PetEntity): Promise<PetEntity> {
        return this.repository.save(pet);
    }

    async listaPet(): Promise<PetEntity[]> {
        return await this.repository.find();
    }

    atualizaPet(..._args: any[]): any {
        throw new Error("Method not implemented.");
    }

    deletaPet(..._args: any[]): any {
        throw new Error("Method not implemented.");
    }
}