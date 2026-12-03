// IMPORTAÇÃO DO MÓDULO DO EXPRESS
const express = require("express")
const router = express.Router()

// IMPORTAR O CONTROLLER DO TUTOR
const agendamentoControllers = require("../controllers/agendamentoControllers")

// CRUD

// MOSTRA A PÁGINA DE CADASTRAR LIVRO
router.get("/cadastro", (req,res) =>{
    res.render("agendamento/cadastro")
})
// MANDAR AS INFORMAÇÕES DE CADASTRO PARA O CONTROLLER
router.post("/cadastro",agendamentoControllers.criarAgendamento)


// MOSTRA A ROTA DE EDITAR USUÁRIO
router.get("/editar/:id", agendamentoControllers.renderizarEditar)
// MANDAR AS INFORMAÇÕES DE CADASTRO PARA O CONTROLLER
router.post("/editar/:id", agendamentoControllers.editar)


// MOSTRA A ROTA DE LISTAR LIVROS
router.get("/",agendamentoControllers.listarAgendamento)

// ROTA DE DELETAR UM LIVRO
router.post("/deletar/:id", agendamentoControllers.deletarAgendamento)


// EXPORTAR O ROUTER
module.exports = router