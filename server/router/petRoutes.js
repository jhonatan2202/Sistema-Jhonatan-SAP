// IMPORTAÇÃO DO MÓDULO DO EXPRESS
const express = require("express")
const router = express.Router()

// IMPORTAR O CONTROLLER DO TUTOR
const petControllers = require("../controllers/petControllers")

// CRUD

// MOSTRA A PÁGINA DE CADASTRAR LIVRO
router.get("/cadastro", (req,res) =>{
    res.render("pet/cadastro")
})
// MANDAR AS INFORMAÇÕES DE CADASTRO PARA O CONTROLLER
router.post("/cadastro",petControllers.criarPet)


// MOSTRA A ROTA DE EDITAR USUÁRIO
router.get("/editar/:id", petControllers.renderizarEditar)
// MANDAR AS INFORMAÇÕES DE CADASTRO PARA O CONTROLLER
router.post("/editar/:id", petControllers.editar)


// MOSTRA A ROTA DE LISTAR LIVROS
router.get("/",petControllers.listarPet)

// ROTA DE DELETAR UM LIVRO
router.post("/deletar/:id", petControllers.deletarPet)


// EXPORTAR O ROUTER
module.exports = router