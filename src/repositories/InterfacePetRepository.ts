import PetEntity from "../entities/PetEntity";

export default interface interfacePetRepository {
    criaPet(pet: PetEntity): Promise<PetEntity>;
    listaPet(): Promise<PetEntity[]> | Array<PetEntity>;
    atualizaPet(id: number, pet: PetEntity): void;
    deletaPet(id: number, pet: PetEntity): void;
}