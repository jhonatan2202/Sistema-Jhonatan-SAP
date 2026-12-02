// IMPORTAÇÃO DO MÓDULO DO EXPRESS
const express = require("express")
const router = express.Router()

// IMPORTAR O CONTROLLER DO TUTOR
const tutorControllers = require("../controllers/tutorControllers")

// CRUD

// MOSTRA A PÁGINA DE CADASTRAR LIVRO
router.get("/cadastro", (req,res) =>{
    res.render("tutor/cadastro")
})
// MANDAR AS INFORMAÇÕES DE CADASTRO PARA O CONTROLLER
router.post("/cadastro",tutorControllers.criarTutor)


// MOSTRA A ROTA DE EDITAR USUÁRIO
router.get("/editar/:id", tutorControllers.renderizarEditar)
// MANDAR AS INFORMAÇÕES DE CADASTRO PARA O CONTROLLER
router.post("/editar/:id", tutorControllers.editar)


// MOSTRA A ROTA DE LISTAR LIVROS
router.get("/",tutorControllers.listarTutor)

// ROTA DE DELETAR UM LIVRO
router.post("/deletar/:id", tutorControllers.deletarTutor)


// EXPORTAR O ROUTER
module.exports = router