import { Column, Entity, PrimaryGeneratedColumn } from "typeorm";
import EnumEspecie from "../enum/EnumEspecie";

@Entity()
export default class PetEntity {
    @PrimaryGeneratedColumn()
    id: number;

    @Column()
    nome: string;

    @Column()
    especie: EnumEspecie;

    @Column()
    dataDeNascimento: Date;
    
    @Column()
    adotado: boolean;

    constructor(
        id: number,
        nome: string,
        especie: EnumEspecie,
        dataDeNascimento: Date,
        adotado: boolean
    ) {
        this.id = id;
        this.nome = nome;
        this.especie = especie;
        this.dataDeNascimento = dataDeNascimento;
        this.adotado = adotado;
    }
}