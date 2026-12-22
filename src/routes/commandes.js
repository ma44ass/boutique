import { Router } from "express";
import * as commandes from "../services/commandes.js";
import { validate } from "../middlewares/validate.js";
import { createCommande, updateCommande } from "../schemas/commande.js";

const router = Router();

router.param("id", (req, res, next, value) => {
  const id = Number(value);
  if (!Number.isInteger(id) || id < 1) return res.status(400).json({ error: "Id invalide" });
  req.id = id;
  next();
});

router.get("/", async (req, res, next) => {
  try {
    res.json(await commandes.findAll());
  } catch (err) {
    next(err);
  }
});

router.get("/:id", async (req, res, next) => {
  try {
    const commande = await commandes.findById(req.id);
    if (!commande) return res.status(404).json({ error: "Commande introuvable" });
    res.json(commande);
  } catch (err) {
    next(err);
  }
});

router.post("/", validate(createCommande), async (req, res, next) => {
  try {
    if (!(await commandes.clientExists(req.body.clientId))) {
      return res.status(400).json({ error: "Client inexistant" });
    }
    res.status(201).json(await commandes.create(req.body));
  } catch (err) {
    next(err);
  }
});

router.patch("/:id", validate(updateCommande), async (req, res, next) => {
  try {
    const { clientId } = req.body;
    if (clientId && !(await commandes.clientExists(clientId))) {
      return res.status(400).json({ error: "Client inexistant" });
    }
    const commande = await commandes.update(req.id, req.body);
    if (!commande) return res.status(404).json({ error: "Commande introuvable" });
    res.json(commande);
  } catch (err) {
    next(err);
  }
});

router.delete("/:id", async (req, res, next) => {
  try {
    if (await commandes.hasLines(req.id)) {
      return res.status(400).json({ error: "Cette commande contient des lignes" });
    }
    const commande = await commandes.remove(req.id);
    if (!commande) return res.status(404).json({ error: "Commande introuvable" });
    res.json(commande);
  } catch (err) {
    next(err);
  }
});

export default router;