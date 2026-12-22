import "dotenv/config";
import express from "express";
import { db } from "./src/prisma/db.ts";

const app = express();
app.use(express.json());




const PORT = process.env.PORT;
app.listen(PORT, () => console.log(`Serveur sur http://localhost:${PORT}`));
