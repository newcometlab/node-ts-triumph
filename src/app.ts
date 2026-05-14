import express from "express";
import { router } from "./routes/replace";

const app = express();
app.use(express.json());

// Routes
app.use("/", router);

export default app;