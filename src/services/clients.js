import { db } from "../prisma/db.ts";

const Client = db.orm.public.Client;

export const findAll = () => Client.all();
export const findById = (id) => Client.where({ id }).first();
export const findByEmail = (email) => Client.where({ email }).first();
export const create = (data) => Client.create(data);
export const update = (id, data) => Client.where({ id }).updateFirst(data);
export const remove = (id) => Client.where({ id }).delete();

export const isUsed = async (id) =>
  Boolean(await db.orm.public.Commande.where({ clientId: id }).first()) ||
  Boolean(await db.orm.public.Avis.where({ clientId: id }).first());