import * as http from "http";
import app from "./src/app"
import { connection } from "./config/db"
import "dotenv/config";
const PORT = process.env.PORT;
const server = http.createServer(app);
connection();

server.listen(PORT, () => {
  console.log(`Server started and running on http://localhost:${PORT}`);
});
