import { z } from "zod";

export const createCategorie = z.object({
  nom: z.string().trim().min(1),
});

export const updateCategorie = createCategorie;