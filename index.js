const express = require("express");
const port = 3000;

const app = express();

const enrutador = require("./routes");

app.use(["/libro", "/libros"], enrutador);
app.all("/admin", (req, res) => {
    return res.status(401).json({ mensaje : "Error: 401" });
})

app.listen(port, () => {
    console.log("Funcionando");
})

module.exports = app;