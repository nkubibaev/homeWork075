import express from "express";
import cors from "cors";
import cipherRouter from "./routes/cipher";

const app = express();

app.use(express.json());
app.use(cors());
app.use(cipherRouter);

export default app;