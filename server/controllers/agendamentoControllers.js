// IMPORTAÇÃO DO MODEL
const agendamentoModels = require("../models/agendamentoModels")

// EXPORTAR AS FUNÇÕES DO MODEL
module.exports = {
    // CRUD
    // CREATE
    criarAgendamento: async (req,res) =>{
        try{
            // COLETA AS INFORMAÇÕES DO BODY DA REQUISIÇÃO
            const {data_do_agendamento,tb_pets_id_pets,tb_tutores_id_tutores} = req.body
        
            // PASSA AS INFORMAÇÕES PARA O MODEL
            await agendamentoModels.criarAgendamento(data_do_agendamento,tb_pets_id_pets,tb_tutores_id_tutores)
        
            // REDIRECIONA PARA A PÁGINA DE LISTA DE USUÁRIO
            res.redirect("/agendamento")
        
        
            }
            catch(erro){
            // MOSTRA O ERRO NO TERMINAL
            console.log(erro)
            // RENDERIZA A PÁGINA DE ERRO, MOSTRANDO PRO USUÁRIO UMA MENSAGEM
            res.render("erro", {erro, mensagem: "Erro ao criar o agendamento"})
            }
    },
    // READ
    listarAgendamento: async (req,res) =>{
        try{
            // EXECUTAR O MODEL
            const listaAgendamento = await agendamentoModels.listarAgendamento()
            // RENDERIZA A TELA DE LISTA, PASSANDO O QUE O MODEL TE MANDOU
            res.render('agendamento/listar', { listaAgendamento })
        }
        catch(erro){
            console.log(erro);
            res.render("erro", {erro,mensagem: "Erro ao listar os agendamentos"})
        }
    },
    // UPDATE
    atualizarAgendamento: (req,res) =>{
        agendamentoModels.atualizarAgendamento()
        res.send("Atualizei um agendamento")
    },
    deletarAgendamento: async (req,res) =>{
        try{
            // PEGAR O ID, VINDO DA URL, ATRAVÉS DOS PARÂMETROS 
            const idDaUrl = req.params.id

            // MANDA PRO MODEL O ID PARA ELE FAZER O SERVIÇO
            await agendamentoModels.deletarAgendamento(idDaUrl)

            // REDIRECIONA PRA LISTA DE USUÁRIOS
            res.redirect("/agendamento") 
        }
        catch(erro){
            console.log(erro);
            res.send("Erro ao deletar o agendamento")
}
    },
    // EDITAR
        renderizarEditar: async (req,res) =>{
            try{
                // PEGAR O ID, VINDO DA URL, ATRAVÉS DOS PARÂMETROS 
                const idDaUrl = req.params.id
    
                // CHAMA O MODEL, PARA COLETAR AS INFORMAÇÕES DO USUÁRIO   
                const agendamentoEditado = await agendamentoModels.buscarPorId(idDaUrl)
    
                // RENDERIZA A PAGINA DE EDIAR, PASSANDO AS INFORMAÇÕES DO USUÁRIO
                res.render("agendamento/editar", {agendamentoEditado})
            }
            catch(erro){
                console.log(erro);
                res.render("erro", {erro,mensagem: "Erro ao buscar o agendamento"})
            }
        },
        editar: async (req,res) =>{
            try{
            // PEGAR O ID, VINDO DA URL, ATRAVÉS DOS PARÂMETROS 
            const idDaUrl = req.params.id
    
            // COLETA AS INFORMAÇÕES DO BODY DA REQUISIÇÃO
            const { data_do_agendamento,tb_pets_id_pets,tb_tutores_id_tutores} = req.body
    
            // PASSA AS INFORMAÇÕES PARA O MODEL
            await agendamentoModels.atualizarAgendamento(idDaUrl,data_do_agendamento,tb_pets_id_pets,tb_tutores_id_tutores)
    
            // REDIRECIONA PARA A PÁGINA DE LISTA DE USUÁRIO
            res.redirect("/agendamento")
            }
            catch(erro){
                console.log(erro);
                res.render("erro", {erro,mensagem: "Erro ao editar o agendamento"})
            }
        }
}
