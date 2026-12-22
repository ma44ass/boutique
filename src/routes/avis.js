import { Router } from "express";
import * as avis from "../services/avis.js";
import { validate } from "../middlewares/validate.js";
import { createAvis, updateAvis } from "../schemas/avis.js";

const router = Router();

router.param("id", (req, res, next, value) => {
  const id = Number(value);
  if (!Number.isInteger(id) || id < 1) return res.status(400).json({ error: "Id invalide" });
  req.id = id;
  next();
});

router.get("/", async (req, res, next) => {
  try {
    res.json(await avis.findAll());
  } catch (err) {
    next(err);
  }
});

router.get("/:id", async (req, res, next) => {
  try {
    const unAvis = await avis.findById(req.id);
    if (!unAvis) return res.status(404).json({ error: "Avis introuvable" });
    res.json(unAvis);
  } catch (err) {
    next(err);
  }
});

router.post("/", validate(createAvis), async (req, res, next) => {
  try {
    if (!(await avis.clientExists(req.body.clientId))) {
      return res.status(400).json({ error: "Client inexistant" });
    }
    if (!(await avis.produitExists(req.body.produitId))) {
      return res.status(400).json({ error: "Produit inexistant" });
    }
    res.status(201).json(await avis.create(req.body));
  } catch (err) {
    next(err);
  }
});

router.patch("/:id", validate(updateAvis), async (req, res, next) => {
  try {
    const unAvis = await avis.update(req.id, req.body);
    if (!unAvis) return res.status(404).json({ error: "Avis introuvable" });
    res.json(unAvis);
  } catch (err) {
    next(err);
  }
});

router.delete("/:id", async (req, res, next) => {
  try {
    const unAvis = await avis.remove(req.id);
    if (!unAvis) return res.status(404).json({ error: "Avis introuvable" });
    res.json(unAvis);
  } catch (err) {
    next(err);
  }
});

export default router;