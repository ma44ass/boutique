import { db } from "../prisma/db.ts";

const Avis = db.orm.public.Avis;

export const findAll = () => Avis.all();
export const findById = (id) => Avis.where({ id }).first();
export const create = (data) => Avis.create(data);
export const update = (id, data) => Avis.where({ id }).updateFirst(data);
export const remove = (id) => Avis.where({ id }).delete();

export const clientExists = async (id) =>
  Boolean(await db.orm.public.Client.where({ id }).first());
export const produitExists = async (id) =>
  Boolean(await db.orm.public.Produit.where({ id }).first());