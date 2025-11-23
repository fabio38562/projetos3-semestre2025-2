import express from "express";
import path from "path";

const app = express();
const __dirname = path.resolve();

// Servir pasta public
app.use(express.static("public"));

// Rota principal
app.get("/", (req, res) => {
    res.sendFile(__dirname + "/public/index.html");
});

app.listen(3000, () => {
    console.log("Servidor rodando em http://localhost:3000");
});
