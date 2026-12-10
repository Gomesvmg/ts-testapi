import AdotanteEntity from "../entities/adotanteEntity";
import EnderecoEntity from "../entities/EnderecoEntity";

export default interface InterfaceAdotanteRepository {
    criaAdotante(adotante: AdotanteEntity): void | Promise<AdotanteEntity>

    atualizaEndereco(
        idAdotante: number,
        endereco: EnderecoEntity
    ): Promise<{success: boolean; message?: string}> | void;
}