// IMPORTANDO AS CONFIGURAÇÕES DO BANCO
const db = require("../config/db")

// EXPORTAR AS FUNÇÕES DO MODEL
module.exports = {
    // CRUD
    // CREATE
    criarAgendamento: async (data_do_agendamento,tb_pets_id_pets,tb_tutores_id_tutores) =>{
        // VARIÁVEL PARA GUARDAR O COMANDO SQL
        const sql = ` INSERT INTO tb_agendamento(data_do_agendamento,tb_pets_id_pets,tb_tutores_id_tutores)
                      VALUES(?,?,?)`
        // EXECUTA O SQL
        const [resultado] = await db.execute(sql,[data_do_agendamento,tb_pets_id_pets,tb_tutores_id_tutores])

        // RETORNA PARA O CONTROLLER O RESULTADO
        return resultado.insertId
        
    },
    // READ
    listarAgendamento: async () =>{
        // VARIAVEL PARA GUARDAR O COMANDO SQL
        const sql = `SELECT * FROM tb_agendamento`
        // EXECUTA O SQL
        const [linhas] = await db.execute(sql)

        // RETORNA PARA O CONTROLLER O RESULTADO
        return linhas
    },
    // UPDATE
    atualizarAgendamento: async (id,data_do_agendamento,tb_pets_id_pets,tb_tutores_id_tutores) =>{
        // VARIÁVEL PARA GUARDAR O COMANDO SQL
        const sql = `UPDATE tb_agendamento
                    SET data_do_agendamento = ?,tb_pets_id_pets = ?,tb_tutores_id_tutores = ?
                    WHERE id_agendamento = ?`
        // EXECUTA O SQL
        const [resultado] = await db.execute(sql, [data_do_agendamento,tb_pets_id_pets,tb_tutores_id_tutores,id])
        // RETORNA PRO CONTROLLER O RESULTADO
        return resultado.affectedRows
    },
    deletarAgendamento: async (id) =>{
        // VARIÁVEL PARA GUARDAR O COMANDO SQL
        const sql = `DELETE FROM tb_agendamento WHERE id_agendamento = ?`
        // EXECUTA O SQL
        const [resultado] = await db.execute(sql, [id])
        // RETORNA PRO CONTROLLER O RESULTADO
        return resultado.affectedRows
},
    // EDITAR
    buscarPorId: async (id) =>{
        // VARIÁVEL PARA GUARDAR O COMANDO SQL
        const sql = `SELECT * FROM tb_agendamento WHERE id_agendamento = ?`
        // EXECUTA O SQL
        const [resultado] = await db.execute(sql, [id])
        // RETORNA PRO CONTROLLER O RESULTADO
        return resultado[0]
    }
}