import express from "express";
import dotenv from "dotenv";
import cookieParser from "cookie-parser";
import { fileURLToPath } from "node:url";
import path from "node:path";
import apiRoutes from "./routes/index.js"
import { globalErrorHandler } from "./middlewares/index.js";
import {logger} from "./config/index.js";
import { MorganMiddleware } from "./middlewares/index.js";
import { EmailService } from "./services/index.js";

dotenv.config();

const app = express();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

app.use(express.static(path.join(__dirname, "../public")));

app.use(express.urlencoded({ extended: true }));

app.use(express.json());

app.use(MorganMiddleware);

app.use(cookieParser());


// app.get("/", (req, res) => {
//   res.send("Hey, basic setup is working");
// });

app.use('/api', apiRoutes);

app.use(globalErrorHandler);

const port = process.env.PORT || 3000;

EmailService.startReminderJob();
app.listen(port, () => {
  console.log(`Server is up and listening on port ${port}`);
});
