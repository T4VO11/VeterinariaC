// models/cliente.js

'use strict';
const { Model } = require('sequelize');

module.exports = (sequelize, DataTypes) => {
  class Cliente extends Model {
    static associate(models) {
      // Un cliente puede tener muchas mascotas
      this.hasMany(models.Mascota, { foreignKey: 'propietario' });
      // Un cliente puede tener muchas citas
      this.hasMany(models.Cita, { foreignKey: 'cliente' });
    }
  }
  Cliente.init({
    id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true
    },
    foto: {
      type: DataTypes.STRING,
      allowNull: true
    },
    nombre: {
      type: DataTypes.STRING,
      allowNull: false,
      validate: {
        notEmpty: {
          msg: "El nombre es obligatorio."
        }
      }
    },
    apellido: {
      type: DataTypes.STRING,
      allowNull: false,
      validate: {
        notEmpty: {
          msg: "El apellido es obligatorio."
        }
      }
    },
    telefono: {
      type: DataTypes.STRING,
      allowNull: false,
      validate: {
        notEmpty: {
          msg: "El teléfono es obligatorio."
        }
      }
    },
    direccion: {
      type: DataTypes.TEXT,
      allowNull: false,
      validate: {
        notEmpty: {
          msg: "La dirección es obligatoria."
        }
      }
    },
    email: {
      type: DataTypes.STRING,
      allowNull: true,
      unique: true,
      validate: {
        isEmail: {
          msg: "Debe ser un email válido."
        }
      }
    },
    contrasena: {
      type: DataTypes.STRING,
      allowNull: true,
      validate: {
        len: {
          args: [4, 100],
          msg: "La contraseña debe tener al menos 4 caracteres."
        }
      }
    },
    estado: {
      type: DataTypes.ENUM('Activo', 'Inactivo'),
      defaultValue: 'Activo'
    }
  }, {
    sequelize,
    modelName: 'Cliente',
    tableName: 'clientes',
    timestamps: false
  });
  return Cliente;
};