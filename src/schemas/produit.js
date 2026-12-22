import { z } from "zod";

export const createProduit = z.object({
  nom: z.string().trim().min(1),
  prix: z.number().positive(),
  stock: z.number().int().min(0).optional(),
  categorieId: z.number().int().positive(),
});

export const updateProduit = createProduit
  .partial()
  .refine((data) => Object.keys(data).length > 0, "Aucun champ à modifier");

export const listeProduits = z.object({
  categorieId: z.coerce.number().int().positive().optional(),
  q: z.string().optional(),
  tri: z.enum(["id", "nom", "prix"]).default("id"),
  ordre: z.enum(["asc", "desc"]).default("asc"),
  page: z.coerce.number().int().min(1).default(1),
  limit: z.coerce.number().int().min(1).max(100).default(10),
});