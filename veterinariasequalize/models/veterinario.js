'use strict';
const { Model } = require('sequelize');

module.exports = (sequelize, DataTypes) => {
  class Veterinario extends Model {
    static associate(models) {
      // Un veterinario puede atender muchos historiales clínicos
      this.hasMany(models.Historial, { foreignKey: 'veterinario', as: 'Historiales' });
      // Un veterinario puede tener muchas citas
      this.hasMany(models.Cita, { foreignKey: 'veterinario' });
    }
  }
  Veterinario.init({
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
    cedula_profesional: {
      type: DataTypes.STRING,
      allowNull: false,
      unique: true,
      validate: {
        notEmpty: {
          msg: "La cédula profesional es obligatoria."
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
    especialidad: {
      type: DataTypes.STRING,
      allowNull: true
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
    rol: {
      type: DataTypes.ENUM('administrador', 'veterinario'),
      allowNull: true,
      defaultValue: null
    },
    estado: {
      type: DataTypes.ENUM('Activo', 'Inactivo'),
      defaultValue: 'Activo'
    }
  }, {
    sequelize,
    modelName: 'Veterinario',
    tableName: 'veterinarios',
    timestamps: false
  });
  return Veterinario;
};