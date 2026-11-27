CREATE DATABASE veterinaria;

USE veterinaria;


CREATE TABLE `tb_tutores` (
  `id_tutores` INT PRIMARY KEY NOT NULL AUTO_INCREMENT,
  `nome` VARCHAR(45) NOT NULL,
  `CPF` CHAR(11) NOT NULL,
  `email` VARCHAR(45) NOT NULL
  );


CREATE TABLE `tb_pets` (
  `id_pets` INT PRIMARY KEY NOT NULL AUTO_INCREMENT,
  `animal` VARCHAR(45) NOT NULL,
  `nome` VARCHAR(45) NOT NULL,
  `tb_tutores_id_tutores` INT NOT NULL,
  CONSTRAINT `fk_tb_pets_tb_tutores`
    FOREIGN KEY (`tb_tutores_id_tutores`)
    REFERENCES `tb_tutores` (`id_tutores`)
    );


CREATE TABLE `tb_agendamento` (
  `id_agendamento` INT PRIMARY KEY NOT NULL AUTO_INCREMENT,
  `data_do_agendamento` DATE NOT NULL,
  `tb_pets_id_pets` INT NOT NULL,
  `tb_tutores_id_tutores` INT NOT NULL,
  CONSTRAINT `fk_tb_agendamento_tb_pets1`
    FOREIGN KEY (`tb_pets_id_pets`)
    REFERENCES `tb_pets` (`id_pets`),
  CONSTRAINT `fk_tb_agendamento_tb_tutores1`
    FOREIGN KEY (`tb_tutores_id_tutores`)
    REFERENCES `tb_tutores` (`id_tutores`)
    );
    
INSERT INTO
	tb_tutores(nome,CPF,email)
VALUES
		("Jhonatan","99988877766","jhonatan@email.com"),
        ("Juan","11122233344","juan@email.com"),
        ("Welson","55566677788","welson@email.com");


INSERT INTO
	tb_pets(animal,nome,tb_tutores_id_tutores)
VALUES
		("cachorro","toddy",1),
        ("gato","zoe",2),
        ("gato","flor",3);
        
        
INSERT INTO
	tb_agendamento(data_do_agendamento,tb_pets_id_pets,tb_tutores_id_tutores)
VALUES
		("2026-11-26",1,3),
        ("2026-11-25",2,2),
        ("2026-11-24",3,1);
        
        
SELECT * FROM tb_tutores;
SELECT * FROM tb_pets;
SELECT * FROM tb_agendamento;