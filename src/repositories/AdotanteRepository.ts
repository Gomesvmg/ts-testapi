import { Repository } from "typeorm";
import AdotanteEntity from "../entities/adotanteEntity";
import InterfaceAdotanteRepository from "../models/InterfaceAdotante";
import EnderecoEntity from "../entities/EnderecoEntity";

export default class AdotanteRepository implements InterfaceAdotanteRepository {

    constructor(private repository: Repository<AdotanteEntity>) {}

    criaAdotante(adotante: AdotanteEntity): void | Promise<AdotanteEntity> {
        return this.repository.save(adotante)
    }

    async atualizaEndereco(
        idAdotante: number, 
        endereco: EnderecoEntity
    ): Promise<{ success: boolean; message?: string; }> {
        
        const adotante = await this.repository.findOneBy({id: idAdotante})

        console.log('Adotante: ',adotante)
        if (!adotante) {
            return {
                success: false,
                message: "Adotante não encontrado"
            }
        }

        const novoEndereco = new EnderecoEntity(
            endereco.cidade,
            endereco.estado
        )
        console.log('Endereco: ', novoEndereco)

        adotante.endereco = novoEndereco

        const attAdotante = await this.repository.save(adotante)

        console.log('Adotante atualizado: ', attAdotante)

        return { success: true}
    }
}