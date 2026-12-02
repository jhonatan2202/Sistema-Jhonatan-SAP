CREATE DATABASE veterinaria;

USE veterinaria;


CREATE TABLE `tb_usuarios`(
	`id_usuario` INT PRIMARY KEY NOT NULL AUTO_INCREMENT,
	`nome` VARCHAR(50) NOT NULL,
    `email` VARCHAR(50) NOT NULL,
    `senha` VARCHAR(20) NOT NULL
);

CREATE TABLE `tb_tutores` (
  `id_tutores` INT PRIMARY KEY NOT NULL AUTO_INCREMENT,
  `nome` VARCHAR(45) NOT NULL,
  `cpf` CHAR(11) NOT NULL
  );


CREATE TABLE `tb_pets` (
  `id_pets` INT PRIMARY KEY NOT NULL AUTO_INCREMENT,
  `animal` VARCHAR(45) NOT NULL,
  `nome` VARCHAR(45) NOT NULL,
  `tb_tutores_id_tutores` INT NOT NULL,
    FOREIGN KEY (`tb_tutores_id_tutores`)
    REFERENCES `tb_tutores` (`id_tutores`)
    );


CREATE TABLE `tb_agendamento` (
  `id_agendamento` INT PRIMARY KEY NOT NULL AUTO_INCREMENT,
  `data_do_agendamento` DATE NOT NULL,
  `tb_pets_id_pets` INT NOT NULL,
  `tb_tutores_id_tutores` INT NOT NULL,
    FOREIGN KEY (`tb_pets_id_pets`)
    REFERENCES `tb_pets` (`id_pets`),
    FOREIGN KEY (`tb_tutores_id_tutores`)
    REFERENCES `tb_tutores` (`id_tutores`)
    );
    
INSERT INTO
	tb_tutores(nome,CPF)
VALUES
		("Jhonatan","99988877766"),
        ("Juan","11122233344"),
        ("Welson","55566677788");


INSERT INTO
	tb_pets(animal,nome,tb_tutores_id_tutores)
VALUES
		("cachorro","toddy",1),
        ("gato","zoe",2),
        ("gato","flor",3);
        
        
INSERT INTO
	tb_agendamento(data_do_agendamento,tb_pets_id_pets,tb_tutores_id_tutores)
VALUES
		("2026-11-26",1,1),
        ("2026-11-25",2,2),
        ("2026-11-24",3,3);

INSERT INTO
	tb_usuarios(nome,email,senha)
VALUES
		("Jhonatan","jhonatan@sap.com","12345"),
        ("Juan","juan@sap.com","123456"),
        ("Welson","welson@sap.com","1234567");
        
SELECT * FROM tb_tutores;
SELECT * FROM tb_pets;
SELECT * FROM tb_agendamento;
SELECT * FROM tb_usuarios;