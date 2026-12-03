// IMPORTAÇÃO DO MODEL
const tutorModels = require("../models/tutorModels")

// EXPORTAR AS FUNÇÕES DO MODEL
module.exports = {
    // CRUD
    // CREATE
    criarTutor: async (req,res) =>{
        try{
            // COLETA AS INFORMAÇÕES DO BODY DA REQUISIÇÃO
            const {nome,cpf} = req.body
        
            // PASSA AS INFORMAÇÕES PARA O MODEL
            await tutorModels.criarTutor(nome,cpf)
        
            // REDIRECIONA PARA A PÁGINA DE LISTA DE USUÁRIO
            res.redirect("/tutor")
        
        
            }
            catch(erro){
            // MOSTRA O ERRO NO TERMINAL
            console.log(erro)
            // RENDERIZA A PÁGINA DE ERRO, MOSTRANDO PRO USUÁRIO UMA MENSAGEM
            res.render("erro", {erro, mensagem: "Erro ao criar tutor"})
            }
    },
    // READ
    listarTutor: async (req,res) =>{
        try{
            // EXECUTAR O MODEL
            const listaTutor = await tutorModels.listarTutores()
            // RENDERIZA A TELA DE LISTA, PASSANDO O QUE O MODEL TE MANDOU
            res.render('tutor/listar', { listaTutor })
        }
        catch(erro){
            console.log(erro);
            res.render("erro", {erro,mensagem: "Erro ao listar os tutores"})
        }
    },
    // UPDATE
    atualizarTutor: (req,res) =>{
        tutorModels.atualizarTutor()
        res.send("Atualizei um Tutor")
    },
    deletarTutor: async (req,res) =>{
        try{
            // PEGAR O ID, VINDO DA URL, ATRAVÉS DOS PARÂMETROS 
            const idDaUrl = req.params.id

            // MANDA PRO MODEL O ID PARA ELE FAZER O SERVIÇO
            await tutorModels.deletarTutor(idDaUrl)

            // REDIRECIONA PRA LISTA DE USUÁRIOS
            res.redirect("/tutor") 
        }
        catch(erro){
            console.log(erro);
            res.send("Erro ao deletar o tutor, pois ele está vinculado a um agendamento ou um pet")
}
    },
    // EDITAR
        renderizarEditar: async (req,res) =>{
            try{
                // PEGAR O ID, VINDO DA URL, ATRAVÉS DOS PARÂMETROS 
                const idDaUrl = req.params.id
    
                // CHAMA O MODEL, PARA COLETAR AS INFORMAÇÕES DO USUÁRIO
                const tutorEditado = await tutorModels.buscarPorId(idDaUrl)
    
                // RENDERIZA A PAGINA DE EDIAR, PASSANDO AS INFORMAÇÕES DO USUÁRIO
                res.render("tutor/editar", {tutorEditado})
            }
            catch(erro){
                console.log(erro);
                res.render("erro", {erro,mensagem: "Erro ao buscar o tutor"})
            }
        },
        editar: async (req,res) =>{
            try{
            // PEGAR O ID, VINDO DA URL, ATRAVÉS DOS PARÂMETROS 
            const idDaUrl = req.params.id
    
            // COLETA AS INFORMAÇÕES DO BODY DA REQUISIÇÃO
            const { nome,cpf} = req.body
    
            // PASSA AS INFORMAÇÕES PARA O MODEL
            await tutorModels.atualizarTutor(idDaUrl,nome,cpf)
    
            // REDIRECIONA PARA A PÁGINA DE LISTA DE USUÁRIO
            res.redirect("/tutor")
            }
            catch(erro){
                console.log(erro);
                res.render("erro", {erro,mensagem: "Erro ao editar o tutor"})
            }
        }
}
