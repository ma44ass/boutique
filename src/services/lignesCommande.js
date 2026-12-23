import { db } from "../prisma/db.ts";

const Ligne = db.orm.public.LigneCommande;

export const findAll = () => Ligne.all();
export const findById = (id) => Ligne.where({ id }).first();
export const findPair = (commandeId, produitId) => Ligne.where({ commandeId, produitId }).first();
export const create = (data) => Ligne.create(data);
export const update = (id, data) => Ligne.where({ id }).updateFirst(data);
export const remove = (id) => Ligne.where({ id }).delete();

export const commandeExists = async (id) =>
  Boolean(await db.orm.public.Commande.where({ id }).first());
export const produitExists = async (id) =>
  Boolean(await db.orm.public.Produit.where({ id }).first());