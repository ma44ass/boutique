import { z } from "zod";

const quantite = z.number().int().positive();

export const createLigne = z.object({
  quantite,
  commandeId: z.number().int().positive(),
  produitId: z.number().int().positive(),
});

export const updateLigne = z.object({ quantite });