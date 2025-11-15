require("dotenv").config();

const http = require("http");

const API_KEY = process.env.API_KEY;
const DB_PASSWORD = process.env.DB_PASSWORD;

if (!API_KEY || !DB_PASSWORD) {
  console.error("❌ Missing environment variables. Create a .env file.");
  process.exit(1);
}

const server = http.createServer((req, res) => {
  if (req.url === "/") {
    res.end("Env-based Secrets App Running");
    return;
  }

  if (req.url === "/show-secret") {
    const maskedApi = API_KEY.slice(0, 3) + "***";
    const maskedDb = DB_PASSWORD.slice(0, 3) + "***";

    res.end(`Loaded secrets: API_KEY=${maskedApi}, DB_PASSWORD=${maskedDb}`);
    return;
  }

  res.statusCode = 404;
  res.end("Not found");
});

server.listen(3000, () => console.log("Running on http://localhost:3000"));
