import "dotenv/config";
import { app } from "./app.js";

const PORT = Number(process.env.PORT ?? 4000);

app.listen(PORT, "localhost", () => {
  console.log(`Shadow API server running at http://localhost:${PORT}`);
});
