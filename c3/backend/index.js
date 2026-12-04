//dotenv mora da bide prv - ai.js go cita COHERE_API_KEY vednas koga ke se vcita
require("dotenv").config();

const express = require("express");
const cors = require("cors");
const { expressjwt } = require("express-jwt");

const { connect } = require("./pkg/db");
const { handleChatRequest } = require("./handlers/aiController");
const { signup, login } = require("./handlers/authHandler");
const { getUsers } = require("./handlers/userController");
const { createSoil, getAllSoils, chatAboutSoils, addSampleSoils } = require("./handlers/soilsController");


const app = express();

// CORS mu dozvoluva na React( localhost: 5173) da prakja baranja do nasiot backend (localhost: 10000)
// MORA da bide pred expressjwt
app.use(cors());

// ni ovozmozuva da citame JSON od req.body (bez ova req.body e undefined kaj POST baranjata)
app.use(express.json());

connect();

app.use(
    expressjwt({
        secret: process.env.JWT_SECRET,
        algorithms: ["HS256"],
    }).unless({
        path: ["/", "/api/auth/signup", "/api/auth/login", "/api/chat"],
    })
)

app.get("/", (req, res) => {
    return res.send("AI backend-ot raboti!");
});

// Authentication

app.post("/api/auth/signup", signup);
app.post("/api/auth/login", login);

// AI chat (od minatiot cas)
app.post ("/api/chat", handleChatRequest)

// Users - samo admin
app.get("/api/users", getUsers);

// Soils - baraat token
app.get("/api/soil", getAllSoils);
app.post("/api/soil", createSoil);
app.post("/api/soil/sample", addSampleSoils);
app.post("/api/soil/chat", chatAboutSoils); //RAG

// Ako tokenot nedostasuva ili e nevaliden - vrakjame jasna JSON poraka
app.use((err, req, res, next) => {
    if(err.name === "UnauthorizedError"){
        return res.status(401).json( { error: "Nevaliden ili nedostasuva token!"});
    }

    return res.status(500).json({ error: err.message });
});

const PORT = process.env.PORT || 10000;

app.listen(PORT, () => {
    console.log(`Server is running at http://localhost:${PORT}`);
});