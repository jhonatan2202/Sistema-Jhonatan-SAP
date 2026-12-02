// IMPORTANDO AS CONFIGURAÇÕES DO BANCO
const db = require("../config/db")

// EXPORTAR AS FUNÇÕES DO MODEL
module.exports = {
    // LOGIN
    login : async (email,senha) =>{
        // VARIAVEL PARA GUARDA SQL
        const sql = `SELECT * FROM tb_usuarios 
                     WHERE email = ? AND senha = ? `
        // EXECUTAR SQL
        const [resultado] = await db.execute(sql, [email, senha])
        // RETORNAR PRO CONTROLLER O RESULTADO
        return resultado[0] || null

    }
}