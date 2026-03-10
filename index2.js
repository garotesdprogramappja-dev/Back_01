const readLine = require("readline")

const rl = readLine.createInterface({
    input: process.stdin,
    output: process.stdout
})

rl.question("Qual é o seu nome? ", (nome) => {
    console.log(`Olá, ${nome}, Bem Vindo ao Node.js`)
    rl.close()
})