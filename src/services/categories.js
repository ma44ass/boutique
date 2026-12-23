import { db } from "../prisma/db.ts";

const Categorie = db.orm.public.Categorie;

export const findAll = () => Categorie.all();

export const findById = (id) => Categorie.where({ id }).first();

export const findByName = (nom) => Categorie.where({ nom }).first();

export const create = (data) => Categorie.create(data);

export const update = (id, data) => Categorie.where({ id }).updateFirst(data);

export const remove = (id) => Categorie.where({ id }).delete();

export const hasProducts = async (id) =>
  Boolean(await db.orm.public.Produit.where({ categorieId: id }).first());