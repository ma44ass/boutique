import { Router } from "express";
import * as lignes from "../services/lignesCommande.js";
import { validate } from "../middlewares/validate.js";
import { createLigne, updateLigne } from "../schemas/ligneCommande.js";

const router = Router();

router.param("id", (req, res, next, value) => {
  const id = Number(value);
  if (!Number.isInteger(id) || id < 1) return res.status(400).json({ error: "Id invalide" });
  req.id = id;
  next();
});

router.get("/", async (req, res, next) => {
  try {
    res.json(await lignes.findAll());
  } catch (err) {
    next(err);
  }
});

router.get("/:id", async (req, res, next) => {
  try {
    const ligne = await lignes.findById(req.id);
    if (!ligne) return res.status(404).json({ error: "Ligne introuvable" });
    res.json(ligne);
  } catch (err) {
    next(err);
  }
});

router.post("/", validate(createLigne), async (req, res, next) => {
  try {
    const { commandeId, produitId } = req.body;
    if (!(await lignes.commandeExists(commandeId))) {
      return res.status(400).json({ error: "Commande inexistante" });
    }
    if (!(await lignes.produitExists(produitId))) {
      return res.status(400).json({ error: "Produit inexistant" });
    }
    if (await lignes.findPair(commandeId, produitId)) {
      return res.status(400).json({ error: "Ce produit est déjà dans la commande" });
    }
    res.status(201).json(await lignes.create(req.body));
  } catch (err) {
    next(err);
  }
});

router.patch("/:id", validate(updateLigne), async (req, res, next) => {
  try {
    const ligne = await lignes.update(req.id, req.body);
    if (!ligne) return res.status(404).json({ error: "Ligne introuvable" });
    res.json(ligne);
  } catch (err) {
    next(err);
  }
});

router.delete("/:id", async (req, res, next) => {
  try {
    const ligne = await lignes.remove(req.id);
    if (!ligne) return res.status(404).json({ error: "Ligne introuvable" });
    res.json(ligne);
  } catch (err) {
    next(err);
  }
});

export default router;