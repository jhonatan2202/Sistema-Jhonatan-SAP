// IMPORTAÇÃO DO MÓDULO DO EXPRESS
const express = require("express")
const router = express.Router()

// IMPORTAR O CONTROLLER DO USUÁRIO
const usuarioControllers = require("../controllers/usuarioControllers")

// ROTAS DO USUÁRIO
// LOGIN
router.post("/login", usuarioControllers.login)


// EXPORTAR O ROUTER
module.exports = router