import Pet from "../models/pet.model";

export type CreatePetDTO = Omit<Pet, 'id'>

export default CreatePetDTO