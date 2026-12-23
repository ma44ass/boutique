import { db } from "../prisma/db.ts";

const Commande = db.orm.public.Commande;

export const findAll = () => Commande.all();
export const findById = (id) => Commande.where({ id }).first();
export const create = (data) => Commande.create(data);
export const update = (id, data) => Commande.where({ id }).updateFirst(data);
export const remove = (id) => Commande.where({ id }).delete();

export const clientExists = async (id) =>
  Boolean(await db.orm.public.Client.where({ id }).first());

export const hasLines = async (id) =>
  Boolean(await db.orm.public.LigneCommande.where({ commandeId: id }).first());