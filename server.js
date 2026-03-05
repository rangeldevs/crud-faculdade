const express = require("express")
const sqlite3 = require("sqlite3").verbose()
const app = express()

app.use(express.json())
app.use(express.urlencoded({ extended: true }))
app.use(express.static("public"))

const db = new sqlite3.Database("./database.db")

// Criar tabela
db.run(`
CREATE TABLE IF NOT EXISTS alunos (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    nome TEXT,
    email TEXT
)
`)

// CREATE
app.post("/alunos", (req, res) => {
    const { nome, email } = req.body
    db.run("INSERT INTO alunos (nome, email) VALUES (?, ?)", 
    [nome, email], 
    function(err) {
        if (err) return res.send(err)
        res.redirect("/")
    })
})

// READ
app.get("/alunos", (req, res) => {
    db.all("SELECT * FROM alunos", [], (err, rows) => {
        if (err) return res.send(err)
        res.json(rows)
    })
})

// DELETE
app.get("/delete/:id", (req, res) => {
    db.run("DELETE FROM alunos WHERE id = ?", [req.params.id], err => {
        if (err) return res.send(err)
        res.redirect("/")
    })
})

app.listen(3000, () => console.log("Servidor rodando 🚀"))