import AdotanteEntity from "../entities/adotanteEntity";

export default interface InterfaceAdotanteRepository {
    criaAdotante(adotante: AdotanteEntity): void | Promise<AdotanteEntity>
}