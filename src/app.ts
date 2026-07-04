import express, { Application as ExApplication } from "express";
import { userRoutes } from "./routes/user.route";
import { errorHandler } from "./middleware/error.handler";

class Application {
      private readonly _instance: ExApplication;
      get instance(): ExApplication {
            return this._instance;
      }
      constructor() {
            this._instance = express();
            this._instance.use(express.json());
            this._instance.use("/api/", userRoutes);
            this._instance.use(errorHandler);
      }
}
export default new Application();
