import PetEntity from "../entities/PetEntity";

export default interface interfacePetRepository {

    criaPet(pet: PetEntity): Promise<PetEntity>;

    buscaPetPorId(id: number): Promise<PetEntity | null> ;

    listaPet(): Promise<PetEntity[]> | Array<PetEntity>;

    atualizaPet(
        id: number,
        pet: PetEntity
  ): Promise<{ success: boolean; message?: string }> | void;

   deletaPet(id: number): Promise<{ success: boolean; message?: string }> | void;
}