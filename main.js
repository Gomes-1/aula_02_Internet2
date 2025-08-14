const express = require('express')
const app = express()
const port = 3000

// Middleware
app.use(express.json())

// SImular percistencia na memoria do servidor
let usuarios = []
let idCounter = 1

// Criar a rota POST (para inserir)
app.post('/usuarios', (req, res) => {
    const {nome, idade} = req.body 
    const novoUsuario = {id: idCounter++, nome, idade}
    usuarios.push(novoUsuario)
    res.status(201).json(novoUsuario)
})

// Criar a rota para listar (GET)
app.get('/usuarios', (req, res) => {
    res.json(usuarios)
})

// Criar a rota de atualização/update (PUT)
app.put('/usuarios/:id', (req, res)=>{
    const id = parseInt(req.params.id)
})
// Criar a rota de remoção (DELETE)

// Subir o servidor
app.listen(port, () => {
    console.log(`Servidor rodando em http://localhost:${port}`)
})
