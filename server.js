import "dotenv/config";
import express from "express";

import { db } from "./src/prisma/db.ts";

import { notFound, errorHandler } from "./src/middlewares/errors.js";

import categoriesRouter from "./src/routes/categories.js";
import produitsRouter from "./src/routes/produits.js";
import clientsRouter from "./src/routes/clients.js";
import commandesRouter from "./src/routes/commandes.js";
import avisRouter from "./src/routes/avis.js";
import lignesRouter from "./src/routes/lignesCommande.js";





const app = express();
app.use(express.json());

app.get("/", async (req, res, next) => {
  try {
    const categories = await db.orm.public.Categorie.all();
    res.json({ message: "API Boutique", categories });
  } catch (err) {
    next(err);
  }
});

app.use("/categories", categoriesRouter);
app.use("/produits", produitsRouter);
app.use("/clients", clientsRouter);
app.use("/commandes", commandesRouter);
app.use("/avis", avisRouter);
app.use("/lignes-commande", lignesRouter);


app.use(notFound);
app.use(errorHandler);

const PORT = process.env.PORT;
app.listen(PORT, () => console.log(`Serveur sur http://localhost:${PORT}`));