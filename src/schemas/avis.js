import { z } from "zod";

const note = z.number().int().min(1).max(5);
const texte = z.string().trim().min(1);

export const createAvis = z.object({
  note,
  texte: texte.optional(),
  clientId: z.number().int().positive(),
  produitId: z.number().int().positive(),
});

export const updateAvis = z
  .object({ note: note.optional(), texte: texte.optional() })
  .refine((data) => Object.keys(data).length > 0, "Aucun champ à modifier");    