'use strict';
const { Model } = require('sequelize');

module.exports = (sequelize, DataTypes) => {
  class Cita extends Model {
    static associate(models) {
      // Una cita pertenece a un cliente
      this.belongsTo(models.Cliente, { foreignKey: 'cliente' });
      // Una cita pertenece a una mascota
      this.belongsTo(models.Mascota, { foreignKey: 'mascota' });
      // Una cita pertenece a un veterinario
      this.belongsTo(models.Veterinario, { foreignKey: 'veterinario' });
    }
  }
  Cita.init({
    id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true
    },
    cliente: {
      type: DataTypes.INTEGER,
      allowNull: false,
      references: {
        model: 'clientes',
        key: 'id'
      }
    },
    mascota: {
      type: DataTypes.INTEGER,
      allowNull: false,
      references: {
        model: 'mascotas',
        key: 'id'
      }
    },
    veterinario: {
      type: DataTypes.INTEGER,
      allowNull: false,
      references: {
        model: 'veterinarios',
        key: 'id'
      }
    },
    fecha: {
      type: DataTypes.DATEONLY,
      allowNull: false,
      validate: {
        isDate: {
          msg: "Debe ser una fecha válida."
        },
        notEmpty: {
          msg: "La fecha es obligatoria."
        }
      }
    },
    hora: {
      type: DataTypes.TIME,
      allowNull: false,
      validate: {
        notEmpty: {
          msg: "La hora es obligatoria."
        }
      }
    },
    motivo: {
      type: DataTypes.STRING,
      allowNull: false,
      validate: {
        notEmpty: { 
          msg: "El motivo es obligatorio." 
        },
        len: {
          args: [3, 255],
          msg: "El motivo debe tener entre 3 y 255 caracteres."
        }
      }
    },
    urgencia: {
      type: DataTypes.ENUM('Baja', 'Media', 'Alta'),
      allowNull: false
    },
    estado: {
      type: DataTypes.ENUM('Pendiente', 'Atendida', 'Cancelada'),
      defaultValue: 'Pendiente'
    }
  }, {
    sequelize,
    modelName: 'Cita',
    tableName: 'citas',
    timestamps: false
  });
  return Cita;
};