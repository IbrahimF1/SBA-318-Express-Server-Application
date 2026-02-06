// Imports
import express from "express";
import fs from 'fs'
import users from "./data/users.js";
import { logReq, checkKey, globalErr } from './middleware/middlewares.js'
import gameRoutes from "./routes/gameRoutes.js"

// Setups
const app = express();
const PORT = 3000;

// Middleware
app.use(express.json());
app.use(logReq)


// View engine
app.engine("html", (filePath, options, callback) => {
  fs.readFile(filePath, (err, content) => {
    if (err) return callback(err);
    
    const playerList = options.players.map(u => `<li>${u.username} - Score: ${u.score}</li>`).join("");
    const rendered = content.toString().replace("[[PLAYER_LIST]]", playerList);
    
    return callback(null, rendered);
  });
});

app.set("views", "./views"); 
app.set("view engine", "html");
app.use(express.static("public"));
app.use(express.urlencoded({ extended: true }));

app.get("/play", (req, res) => {
  res.render("index", { players: users });
});

// Routes
app.get("/", (req, res) => {
  res.send("RPS API: Use /api routes with ?key=play at the end.");
});

app.use("/api", checkKey)
app.use("/api", gameRoutes)

app.use((req, res, next) => {
  next(error(404, "Not Found"));
})

// Global Error Handling
app.use(globalErr)


// Listener
app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});