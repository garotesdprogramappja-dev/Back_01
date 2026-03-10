const express = require("express")
const app = express()

const PORT = 3020
app.get("/", (req, res) => {res.send("Olá Mundo!!")})
app.get("/sobre/:site", (req, res) => {
    const nome = req.params.site
    res.send(`O site é: ${nome}`)
})
//Criar uma função com rota saudação com paramentos nome e idade
app.get("/saudacao/:nome/:idade", (req, res)=>{
    const nome = req.params.nome
    const idade = req.params.idade
    res.send(`Nome: ${nome} - Idade: ${idade}`)
})

app.listen(PORT, () => {
    console.log(`Servidor rodando na porta: ${PORT}`)
})