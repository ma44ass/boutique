import { Router } from "express";
import * as clients from "../services/clients.js";
import { validate } from "../middlewares/validate.js";
import { createClient, updateClient } from "../schemas/client.js";

const router = Router();

router.param("id", (req, res, next, value) => {
  const id = Number(value);
  if (!Number.isInteger(id) || id < 1) return res.status(400).json({ error: "Id invalide" });
  req.id = id;
  next();
});

router.get("/", async (req, res, next) => {
  try {
    res.json(await clients.findAll());
  } catch (err) {
    next(err);
  }
});

router.get("/:id", async (req, res, next) => {
  try {
    const client = await clients.findById(req.id);
    if (!client) return res.status(404).json({ error: "Client introuvable" });
    res.json(client);
  } catch (err) {
    next(err);
  }
});

router.post("/", validate(createClient), async (req, res, next) => {
  try {
    if (await clients.findByEmail(req.body.email)) {
      return res.status(400).json({ error: "Cet email existe déjà" });
    }
    res.status(201).json(await clients.create(req.body));
  } catch (err) {
    next(err);
  }
});

router.patch("/:id", validate(updateClient), async (req, res, next) => {
  try {
    const { email } = req.body;
    const autre = email ? await clients.findByEmail(email) : null;
    if (autre && autre.id !== req.id) {
      return res.status(400).json({ error: "Cet email existe déjà" });
    }
    const client = await clients.update(req.id, req.body);
    if (!client) return res.status(404).json({ error: "Client introuvable" });
    res.json(client);
  } catch (err) {
    next(err);
  }
});

router.delete("/:id", async (req, res, next) => {
  try {
    if (await clients.isUsed(req.id)) {
      return res.status(400).json({ error: "Ce client a des commandes ou des avis" });
    }
    const client = await clients.remove(req.id);
    if (!client) return res.status(404).json({ error: "Client introuvable" });
    res.json(client);
  } catch (err) {
    next(err);
  }
});

export default router;