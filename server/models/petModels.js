// IMPORTANDO AS CONFIGURAÇÕES DO BANCO
const db = require("../config/db")

// EXPORTAR AS FUNÇÕES DO MODEL
module.exports = {
    // CRUD
    // CREATE
    criarPet: async (animal,nome,tb_tutores_id_tutores) =>{
        // VARIÁVEL PARA GUARDAR O COMANDO SQL
        const sql = ` INSERT INTO tb_pets(animal,nome,tb_tutores_id_tutores)
                      VALUES(?,?,?)`
        // EXECUTA O SQL
        const [resultado] = await db.execute(sql,[animal,nome,tb_tutores_id_tutores])

        // RETORNA PARA O CONTROLLER O RESULTADO
        return resultado.insertId
        
    },
    // READ
    listarPet: async () =>{
        // VARIAVEL PARA GUARDAR O COMANDO SQL
        const sql = `SELECT * FROM tb_pets`
        // EXECUTA O SQL
        const [linhas] = await db.execute(sql)

        // RETORNA PARA O CONTROLLER O RESULTADO
        return linhas
    },
    // UPDATE
    atualizarPet: async (id,animal,nome,tb_tutores_id_tutores) =>{
        // VARIÁVEL PARA GUARDAR O COMANDO SQL
        const sql = `UPDATE tb_pets
                    SET animal = ?,nome = ?,tb_tutores_id_tutores = ?
                    WHERE id_pets = ?`
        // EXECUTA O SQL
        const [resultado] = await db.execute(sql, [animal,nome,tb_tutores_id_tutores,id])
        // RETORNA PRO CONTROLLER O RESULTADO
        return resultado.affectedRows
    },
    deletarPet: async (id) =>{
        // VARIÁVEL PARA GUARDAR O COMANDO SQL
        const sql = `DELETE FROM tb_pets WHERE id_pets = ?`
        // EXECUTA O SQL
        const [resultado] = await db.execute(sql, [id])
        // RETORNA PRO CONTROLLER O RESULTADO
        return resultado.affectedRows
},
    // EDITAR
    buscarPorId: async (id) =>{
        // VARIÁVEL PARA GUARDAR O COMANDO SQL
        const sql = `SELECT * FROM tb_pets WHERE id_pets = ?`
        // EXECUTA O SQL
        const [resultado] = await db.execute(sql, [id])
        // RETORNA PRO CONTROLLER O RESULTADO
        return resultado[0]
    }
}