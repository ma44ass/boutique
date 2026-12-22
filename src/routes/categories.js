import { Router } from "express";
import * as categories from "../services/categories.js";
import { validate } from "../middlewares/validate.js";
import { createCategorie, updateCategorie } from "../schemas/categorie.js";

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
    res.json(await categories.findAll());
  } catch (err) {
    next(err);
  }
});

router.get("/:id", async (req, res, next) => {
  try {
    const categorie = await categories.findById(req.id);
    if (!categorie) return res.status(404).json({ error: "Catégorie introuvable" });
    res.json(categorie);
  } catch (err) {
    next(err);
  }
});

router.post("/", validate(createCategorie), async (req, res, next) => {
  try {
    const existe = await categories.findByName(req.body.nom);
    if (existe) return res.status(400).json({ error: "Ce nom existe déjà" });
    res.status(201).json(await categories.create(req.body));
  } catch (err) {
    next(err);
  }
});

router.patch("/:id", validate(updateCategorie), async (req, res, next) => {
  try {
    const existe = await categories.findByName(req.body.nom);
    if (existe && existe.id !== req.id) {
      return res.status(400).json({ error: "Ce nom existe déjà" });
    }
    const categorie = await categories.update(req.id, req.body);
    if (!categorie) return res.status(404).json({ error: "Catégorie introuvable" });
    res.json(categorie);
  } catch (err) {
    next(err);
  }
});

router.delete("/:id", async (req, res, next) => {
  try {
    if (await categories.hasProducts(req.id)) {
      return res.status(400).json({ error: "Cette catégorie contient des produits" });
    }
    const categorie = await categories.remove(req.id);
    if (!categorie) return res.status(404).json({ error: "Catégorie introuvable" });
    res.json(categorie);
  } catch (err) {
    next(err);
  }
});

export default router;