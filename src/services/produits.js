import { db } from "../prisma/db.ts";

const Produit = db.orm.public.Produit;

export const findAll = ({ categorieId, q, tri, ordre, page, limit }) => {
  let query = Produit;
  if (categorieId) query = query.where({ categorieId });
  if (q) query = query.where((p) => p.nom.ilike(`%${q}%`));

  return query
    .orderBy([(p) => p[tri][ordre](), (p) => p.id.asc()])
    .limit(limit)
    .offset((page - 1) * limit)
    .all();
};

export const findById = (id) => Produit.where({ id }).first();
export const create = (data) => Produit.create(data);
export const update = (id, data) => Produit.where({ id }).updateFirst(data);
export const remove = (id) => Produit.where({ id }).delete();

export const categoryExists = async (id) =>
  Boolean(await db.orm.public.Categorie.where({ id }).first());

export const isUsed = async (id) =>
  Boolean(await db.orm.public.LigneCommande.where({ produitId: id }).first()) ||
  Boolean(await db.orm.public.Avis.where({ produitId: id }).first());