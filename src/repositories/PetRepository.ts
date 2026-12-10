import { Repository } from "typeorm";
import interfacePetRepository from "../models/InterfacePetRepository";
import PetEntity from "../entities/PetEntity";

export default class PetRepository implements interfacePetRepository {

    private repository: Repository<PetEntity>;
    constructor(repository: Repository<PetEntity>) {
        this.repository = repository;
    }
    criaPet(pet: PetEntity): Promise<PetEntity> {
        return this.repository.save(pet);
    }

    async buscaPetPorId(idSearch: number): Promise<PetEntity | null> {
        return this.repository.findOneBy({id: idSearch})
    }

    async listaPet(): Promise<PetEntity[]> {
        return await this.repository.find();
    }

    async atualizaPet(
        id: number,
        newData: PetEntity
    ): Promise<{ success: boolean; message?: string }> {
        try {
        const petToUpdate = await this.repository.findOne({ where: { id } });

        if (!petToUpdate) {
            return { success: false, message: "Pet não encontrado" };
        }

        Object.assign(petToUpdate, newData);

        await this.repository.save(petToUpdate);

        return { success: true };
        } catch (error) {
        console.log(error);
        return {
            success: false,
            message: "Ocorreu um erro ao tentar atualizar o pet.",
        };
        }
    }
    

    async deletaPet(id: number): Promise<{ success: boolean; message?: string }> {
        try {
            const petToRemove = await this.repository.findOne({ where: { id } });

            if (!petToRemove) {
                return { success: false, message: "Pet não encontrado" };
            }

            await this.repository.remove(petToRemove);

            return { success: true };
        } catch (error) {
            return {
                success: false,
                message: "Ocorreu um erro ao tentar excluir o pet.",
            };
        }
    }
}