import "dotenv/config";
import express from "express";
import { db } from "./src/prisma/db.ts";

const app = express();
app.use(express.json());

app.get("/", async (req, res) => {
  const categories = await db.orm.public.Categorie.all();
  res.json({ message: "API Boutique", categories });
});

const PORT = process.env.PORT;
app.listen(PORT, () => console.log(`Serveur sur http://localhost:${PORT}`));
