// IMPORTAÇÃO DO MODEL
const usuarioModels = require("../models/usuarioModels")

// EXPORTAR AS FUNÇÕES DO MODEL
module.exports = {
    // LOGIN
    login: async (req,res) =>{
        try{
            // COLETA AS INFORMAÇÕES DO BODY DA REQUISIÇÃO
            const { email,senha} = req.body

            // PASSA AS INFORMAÇÕES PARA O MODEL
            const usuarioLogado = await usuarioModels.login(email, senha)

            // VALIDAÇÃO DO USUÁRIO, SENDO FALSO, RETORNA A PÁGINA DE ERRO
            if(!usuarioLogado){
                return res.render("erro", {erro, mensagem: "Credenciais inválidas"})
            }

            // GUARDA O USUÁRIO NA SESSÃO
            req.session.usuario = usuarioLogado

            // ATIVA A FUNÇÃO DE SALVAR, E GARANTE QUE TERÁ UMA SESSION
            req.session.save( (erro) =>{
                // SE DEU ERRO AO SALVAR INFORMA
                if(erro){
                    return res.render("erro", {erro, mensagem: "Erro ao criar sessão"})
                }

                // SE DEU CERTO REDIRECIONA
                return res.redirect("/tutor/")
            })
        }
        catch(erro){
            // MOSTRA O ERRO NO TERMINAL
            console.log(erro)
            // RENDERIZA A PÁGINA DE ERRO, MOSTRANDO PRO USUÁRIO UMA MENSAGEM
            res.render("erro", {erro, mensagem: "Erro ao logar"})
        }
    }
}

