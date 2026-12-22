import { z } from "zod";

export const createClient = z.object({
  nom: z.string().trim().min(1),
  email: z.email(),
});

export const updateClient = createClient
  .partial()
  .refine((data) => Object.keys(data).length > 0, "Aucun champ à modifier");