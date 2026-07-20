import express from "express";
import { userRoutes } from "./routes/user.route";
import { errorHandler } from "./middleware/error.handler";

const app = express();

app.use(express.json());
app.use("/api", userRoutes);
app.use(errorHandler);

export default app;