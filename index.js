const express = require('express')
const app = express()

app.use(express.json())

const tarefas = [
    {
        id: 1,
        title: "Arrumar as roupas",
        description: "Arrumar o guarda-roupa, hoje de prefencia",
        status: "PENDENTE"
    }
]

//-----------------------------

app.get("/tarefas", (req, res) => {
    // return res.json
    res.status(200).json(tarefas)
})

app.get("/tarefas", function (req, res) {
    const description = req.query.description

    if (!description) {
        return res.json(tarefas)
    }

    const tarefasFiltrados = tarefas.filter(a => a.description.toLowerCase().includes(description.toLowerCase())
    )

    res.json(tarefasFiltrados)

})

app.post("/tarefas", function (req, res) {
    const idTarefa = req.body.id
    const titleTarefa = req.body.title
    const descriptionTarefa = req.body.description
    const statusTarefa = req.body.status

    if (!idTarefa || !titleTarefa || !descriptionTarefa || !statusTarefa) {
        return res.status(400).json({ erro: "Alguma das informações são inválidos" })
    }

    const TarefaNova = {
        id: idTarefa,
        title: titleTarefa,
        description: descriptionTarefa,
        status: statusTarefa
    }
    tarefas.push(TarefaNova)
    res.status(201).send()
})
app.get("/tarefas/:id", function (req, res) {
    const id = parseInt(req.params.id) 
    const tarefasEncontradas = tarefas.find(a => a.id == id)

    if (tarefasEncontradas) {
        return res.json(tarefas)
    } else {
        res.status(404).json("Tarefa não encontrado")
    }
})

app.put("/tarefas/:id", function (req, res) {
    const helo = parseInt(req.params.id)
    //const nome = req.body.nome 
    //const email = req.body.email

    const { id, title, description, status } = req.body
    //  const filme = filmes.find(a => a.id == id)

    if (!id || !title || !description || !status) {
        return res.status(400).json("id, titulo, descrição e status são obrigatorios")
    }

    const indexDaTarefa = tarefas.findIndex(a => a.id == id)

    if (indexDaTarefa === -1) {
        return res.status(404).json("Tarefa não encontrada")
    }

    tarefas[indexDaTarefa].id = id
    tarefas[indexDaTarefa].title = title
    tarefas[indexDaTarefa].description = description
    tarefas[indexDaTarefa].status = status
   
    return res.json(tarefas[indexDaTarefa])
})


app.delete("/tarefas/:id", function(req,res){
    const id = parseInt(req.params.id)
    const index = tarefas.findIndex(a => a.id === id)

    if(index === 1) {
        return res.status(404).json("tarefa não encontrada")
    }
    const tarefaRemovido = tarefas.splice(index, 1)
    return res.status(204).json("tarefa deletada com sucesso!")
})

app.listen(3000, () => {
    console.log("Servidor rodando em https://localhost:3000")
})
