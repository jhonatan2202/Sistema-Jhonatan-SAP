// IMPORTANDO AS CONFIGURAÇÕES DO BANCO
const db = require("../config/db")

// EXPORTAR AS FUNÇÕES DO MODEL
module.exports = {
    // CRUD
    // CREATE
    criarTutor: async (nome,cpf) =>{
        // VARIÁVEL PARA GUARDAR O COMANDO SQL
        const sql = ` INSERT INTO tb_tutores(nome,cpf)
                      VALUES(?,?)`
        // EXECUTA O SQL
        const [resultado] = await db.execute(sql,[nome,cpf])

        // RETORNA PARA O CONTROLLER O RESULTADO
        return resultado.insertId
        
    },
    // READ
    listarTutores: async () =>{
        // VARIAVEL PARA GUARDAR O COMANDO SQL
        const sql = `SELECT * FROM tb_tutores`
        // EXECUTA O SQL
        const [linhas] = await db.execute(sql)

        // RETORNA PARA O CONTROLLER O RESULTADO
        return linhas
    },
    // UPDATE
    atualizarTutor: async (id,nome,cpf) =>{
        // VARIÁVEL PARA GUARDAR O COMANDO SQL
        const sql = `UPDATE tb_tutores
                    SET nome = ?,cpf = ?
                    WHERE id_tutores = ?`
        // EXECUTA O SQL
        const [resultado] = await db.execute(sql, [nome,cpf,id])
        // RETORNA PRO CONTROLLER O RESULTADO
        return resultado.affectedRows
    },
    deletarTutor: async (id) =>{
        // VARIÁVEL PARA GUARDAR O COMANDO SQL
        const sql = `DELETE FROM tb_tutores WHERE id_tutores = ?`
        // EXECUTA O SQL
        const [resultado] = await db.execute(sql, [id])
        // RETORNA PRO CONTROLLER O RESULTADO
        return resultado.affectedRows
},
    // EDITAR
    buscarPorId: async (id) =>{
        // VARIÁVEL PARA GUARDAR O COMANDO SQL
        const sql = `SELECT * FROM tb_tutores WHERE id_tutores = ?`
        // EXECUTA O SQL
        const [resultado] = await db.execute(sql, [id])
        // RETORNA PRO CONTROLLER O RESULTADO
        return resultado[0]
    }
}