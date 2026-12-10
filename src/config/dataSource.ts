import { Database } from "sqlite3";
import { DataSource } from "typeorm";
import PetEntity from "../entities/PetEntity";
import AdotanteEntity from "../entities/adotanteEntity";

export const AppDataSource = new DataSource({
    type: 'better-sqlite3',
    database: "./src/config/database.sqlite",
    entities: [PetEntity, AdotanteEntity],
    synchronize: true
})