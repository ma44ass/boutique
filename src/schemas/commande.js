import { z } from "zod";

const statut = z.enum(["en_attente", "payee", "livree", "annulee"]);

export const createCommande = z.object({
  clientId: z.number().int().positive(),
  statut: statut.optional(),
});

export const updateCommande = createCommande
  .partial()
  .refine((data) => Object.keys(data).length > 0, "Aucun champ à modifier");