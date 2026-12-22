import "dotenv/config";
import express from "express";
import { db } from "./src/prisma/db.ts";
import categoriesRouter from "./src/routes/categories.js";
import { notFound, errorHandler } from "./src/middlewares/errors.js";
import produitsRouter from "./src/routes/produits.js";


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
app.use(notFound);
app.use(errorHandler);

const PORT = process.env.PORT;
app.listen(PORT, () => console.log(`Serveur sur http://localhost:${PORT}`));