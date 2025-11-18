'use strict';
const { Model } = require('sequelize');

module.exports = (sequelize, DataTypes) => {
  class Historial extends Model {
    static associate(models) {
      // Un historial pertenece a una mascota y a un veterinario
      this.belongsTo(models.Mascota, { foreignKey: 'mascota', as: 'Mascota' });
      this.belongsTo(models.Veterinario, { foreignKey: 'veterinario', as: 'Veterinario' });
    }
  }
  Historial.init({
    id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true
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
    motivo: {
      type: DataTypes.STRING,
      allowNull: false,
      validate: {
        notEmpty: { 
          msg: "El motivo es obligatorio." 
        }
      }
    },
    diagnostico: {
      type: DataTypes.TEXT,
      allowNull: true
    },
    tratamiento: {
      type: DataTypes.TEXT,
      allowNull: true
    }
  }, {
    sequelize,
    modelName: 'Historial',
    tableName: 'historial_medico',
    timestamps: false
  });
  return Historial;
};