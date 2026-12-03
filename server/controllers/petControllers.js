// IMPORTAÇÃO DO MODEL
const petModels = require("../models/petModels")

// EXPORTAR AS FUNÇÕES DO MODEL
module.exports = {
    // CRUD
    // CREATE
    criarPet: async (req,res) =>{
        try{
            // COLETA AS INFORMAÇÕES DO BODY DA REQUISIÇÃO
            const {animal,nome,tb_tutores_id_tutores} = req.body
        
            // PASSA AS INFORMAÇÕES PARA O MODEL
            await petModels.criarPet(animal,nome,tb_tutores_id_tutores)
        
            // REDIRECIONA PARA A PÁGINA DE LISTA DE USUÁRIO
            res.redirect("/pet")
        
        
            }
            catch(erro){
            // MOSTRA O ERRO NO TERMINAL
            console.log(erro)
            // RENDERIZA A PÁGINA DE ERRO, MOSTRANDO PRO USUÁRIO UMA MENSAGEM
            res.render("erro", {erro, mensagem: "Erro ao criar pet"})
            }
    },
    // READ
    listarPet: async (req,res) =>{
        try{
            // EXECUTAR O MODEL
            const listaPet = await petModels.listarPet()
            // RENDERIZA A TELA DE LISTA, PASSANDO O QUE O MODEL TE MANDOU
            res.render('pet/listar', { listaPet })
        }
        catch(erro){
            console.log(erro);
            res.render("erro", {erro,mensagem: "Erro ao listar os pets"})
        }
    },
    // UPDATE
    atualizarPet: (req,res) =>{
        petModels.atualizarPet()
        res.send("Atualizei um pet")
    },
    deletarPet: async (req,res) =>{
        try{
            // PEGAR O ID, VINDO DA URL, ATRAVÉS DOS PARÂMETROS 
            const idDaUrl = req.params.id

            // MANDA PRO MODEL O ID PARA ELE FAZER O SERVIÇO
            await petModels.deletarPet(idDaUrl)

            // REDIRECIONA PRA LISTA DE USUÁRIOS
            res.redirect("/pet") 
        }
        catch(erro){
            console.log(erro);
            res.send("Erro ao deletar o pet, pois ele está vinculado a um agendamento")
}
    },
    // EDITAR
        renderizarEditar: async (req,res) =>{
            try{
                // PEGAR O ID, VINDO DA URL, ATRAVÉS DOS PARÂMETROS 
                const idDaUrl = req.params.id
    
                // CHAMA O MODEL, PARA COLETAR AS INFORMAÇÕES DO USUÁRIO
                const petEditado = await petModels.buscarPorId(idDaUrl)
    
                // RENDERIZA A PAGINA DE EDIAR, PASSANDO AS INFORMAÇÕES DO USUÁRIO
                res.render("pet/editar", {petEditado})
            }
            catch(erro){
                console.log(erro);
                res.render("erro", {erro,mensagem: "Erro ao buscar o pet"})
            }
        },
        editar: async (req,res) =>{
            try{
            // PEGAR O ID, VINDO DA URL, ATRAVÉS DOS PARÂMETROS 
            const idDaUrl = req.params.id
    
            // COLETA AS INFORMAÇÕES DO BODY DA REQUISIÇÃO
            const { animal,nome,tb_tutores_id_tutores} = req.body
    
            // PASSA AS INFORMAÇÕES PARA O MODEL
            await petModels.atualizarPet(idDaUrl,animal,nome,tb_tutores_id_tutores)
    
            // REDIRECIONA PARA A PÁGINA DE LISTA DE USUÁRIO
            res.redirect("/pet")
            }
            catch(erro){
                console.log(erro);
                res.render("erro", {erro,mensagem: "Erro ao editar o pet"})
            }
        }
}
