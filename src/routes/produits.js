import { Router } from "express";
import * as produits from "../services/produits.js";
import { validate } from "../middlewares/validate.js";
import { createProduit, updateProduit, listeProduits } from "../schemas/produit.js";

const router = Router();

router.param("id", (req, res, next, value) => {
  const id = Number(value);
  if (!Number.isInteger(id) || id < 1) {
    return res.status(400).json({ error: "Id invalide" });
  }
  req.id = id;
  next();
});

router.get("/", async (req, res, next) => {
  try {
    const filtres = listeProduits.safeParse(req.query);
    if (!filtres.success) return res.status(400).json({ error: "Filtres invalides" });
    res.json(await produits.findAll(filtres.data));
  } catch (err) {
    next(err);
  }
});

router.get("/:id", async (req, res, next) => {
  try {
    const produit = await produits.findById(req.id);
    if (!produit) return res.status(404).json({ error: "Produit introuvable" });
    res.json(produit);
  } catch (err) {
    next(err);
  }
});

router.post("/", validate(createProduit), async (req, res, next) => {
  try {
    if (!(await produits.categoryExists(req.body.categorieId))) {
      return res.status(400).json({ error: "Catégorie inexistante" });
    }
    res.status(201).json(await produits.create(req.body));
  } catch (err) {
    next(err);
  }
});

router.patch("/:id", validate(updateProduit), async (req, res, next) => {
  try {
    const { categorieId } = req.body;
    if (categorieId && !(await produits.categoryExists(categorieId))) {
      return res.status(400).json({ error: "Catégorie inexistante" });
    }
    const produit = await produits.update(req.id, req.body);
    if (!produit) return res.status(404).json({ error: "Produit introuvable" });
    res.json(produit);
  } catch (err) {
    next(err);
  }
});

router.delete("/:id", async (req, res, next) => {
  try {
    if (await produits.isUsed(req.id)) {
      return res.status(400).json({ error: "Ce produit a des commandes ou des avis" });
    }
    const produit = await produits.remove(req.id);
    if (!produit) return res.status(404).json({ error: "Produit introuvable" });
    res.json(produit);
  } catch (err) {
    next(err);
  }
});

export default router;