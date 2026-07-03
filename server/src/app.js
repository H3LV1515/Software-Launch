import express from "express";
import cors from "cors";
import helmet from "helmet";
import morgan from "morgan";
import path from "path";
import { fileURLToPath } from "url";

import routes from "./routes/index.js";
import { errorHandler } from "./middlewares/error.middleware.js";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const app = express();

//Seguran�a
app.use(helmet());

//Permite requisi��es do Frontend
app.use(cors());

//Permite receber JSON
app.use(express.json());

//Logs das requisi��es
app.use(morgan("dev"));

//Rotas centralizadas
app.use("/api/v1", routes);
app.use("/uploads", express.static(path.join(__dirname, "../uploads")));

//Rotina principal da API
app.get("/api/v1", (req, res) => {
  res.status(200).json({
    success: true,
    message: "Software Launch API",
    version: "1.0.0",
  });
});

app.use(errorHandler);

export default app;
