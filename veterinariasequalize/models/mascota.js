'use strict';
const { Model } = require('sequelize');

module.exports = (sequelize, DataTypes) => {
  class Mascota extends Model {
    static associate(models) {
      // Una mascota pertenece a un cliente
      this.belongsTo(models.Cliente, { foreignKey: 'propietario' });
      // Una mascota puede tener muchos historiales clínicos
      this.hasMany(models.Historial, { foreignKey: 'mascota', as: 'Historiales' });
      // Una mascota puede tener muchas citas
      this.hasMany(models.Cita, { foreignKey: 'mascota' });
    }
  }
  Mascota.init({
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
    propietario: {
      type: DataTypes.INTEGER,
      allowNull: false,
      references: {
        model: 'clientes',
        key: 'id'
      }
    },
    especie: {
      type: DataTypes.STRING,
      allowNull: false,
      validate: {
        notEmpty: {
          msg: "La especie es obligatoria."
        }
      }
    },
    raza: {
      type: DataTypes.STRING,
      allowNull: false,
      validate: {
        notEmpty: {
          msg: "La raza es obligatoria."
        }
      }
    },
    edad: {
      type: DataTypes.INTEGER,
      allowNull: false,
      validate: {
        isInt: {
          msg: "La edad debe ser un número entero."
        },
        min: {
          args: [0],
          msg: "La edad no puede ser negativa."
        }
      }
    },
    sexo: {
      type: DataTypes.ENUM('Macho', 'Hembra'),
      allowNull: false
    },
    estado: {
      type: DataTypes.ENUM('Activo', 'Inactivo'),
      defaultValue: 'Activo'
    }
  }, {
    sequelize,
    modelName: 'Mascota',
    tableName: 'mascotas',
    timestamps: false
  });
  return Mascota;
};