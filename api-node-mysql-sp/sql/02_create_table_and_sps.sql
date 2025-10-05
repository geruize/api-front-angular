USE apidemo;

-- Tabla base
CREATE TABLE IF NOT EXISTS cliente (
  id INT NOT NULL AUTO_INCREMENT PRIMARY KEY,
  nombre VARCHAR(100) NOT NULL,
  email VARCHAR(150) NOT NULL UNIQUE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- Recrear SPs limpios
DROP PROCEDURE IF EXISTS spCliente_Listar;
DROP PROCEDURE IF EXISTS spCliente_Obtener;
DROP PROCEDURE IF EXISTS spCliente_Crear;
DROP PROCEDURE IF EXISTS spCliente_Actualizar;
DROP PROCEDURE IF EXISTS spCliente_Eliminar;

DELIMITER //

CREATE PROCEDURE spCliente_Listar()
BEGIN
  SELECT id, nombre, email
  FROM cliente
  ORDER BY id DESC;
END //

CREATE PROCEDURE spCliente_Obtener(IN p_Id INT)
BEGIN
  SELECT id, nombre, email
  FROM cliente
  WHERE id = p_Id;
END //

CREATE PROCEDURE spCliente_Crear(
  IN p_Nombre VARCHAR(100),
  IN p_Email  VARCHAR(150)
)
BEGIN
  -- Validar email único manualmente para devolver mensaje controlado
  IF EXISTS (SELECT 1 FROM cliente WHERE email = p_Email) THEN
    SIGNAL SQLSTATE '45000' SET MESSAGE_TEXT = 'UNIQUE_EMAIL: El email ya existe';
  END IF;

  INSERT INTO cliente (nombre, email)
  VALUES (p_Nombre, p_Email);

  SELECT LAST_INSERT_ID() AS id;
END //

CREATE PROCEDURE spCliente_Actualizar(
  IN p_Id     INT,
  IN p_Nombre VARCHAR(100),
  IN p_Email  VARCHAR(150)
)
BEGIN
  -- Validar email único en otros registros
  IF EXISTS (SELECT 1 FROM cliente WHERE email = p_Email AND id <> p_Id) THEN
    SIGNAL SQLSTATE '45000' SET MESSAGE_TEXT = 'UNIQUE_EMAIL: El email ya existe';
  END IF;

  UPDATE cliente
  SET nombre = p_Nombre,
      email  = p_Email
  WHERE id = p_Id;

  SELECT ROW_COUNT() AS affected;
END //

CREATE PROCEDURE spCliente_Eliminar(IN p_Id INT)
BEGIN
  DELETE FROM cliente WHERE id = p_Id;
  SELECT ROW_COUNT() AS affected;
END //

DELIMITER ;
