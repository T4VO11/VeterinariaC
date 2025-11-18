'use strict';
const { Model } = require('sequelize');

module.exports = (sequelize, DataTypes) => {
  class Pago extends Model {
    static associate(models) {
      // Un pago pertenece a un cliente
      this.belongsTo(models.Cliente, { foreignKey: 'id_cliente' });
    }
  }
  Pago.init({
    id_pago: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true
    },
    metodo_pago: {
      type: DataTypes.STRING,
      allowNull: false
    },
    estado_pago: {
      type: DataTypes.STRING,
      allowNull: false,
      defaultValue: 'PENDIENTE'
    },
    fecha: {
      type: DataTypes.DATEONLY,
      allowNull: false,
      validate: {
        isDate: { msg: "La fecha debe ser válida." }
      }
    },
    total: {
      type: DataTypes.DECIMAL(10, 2), // Ideal para dinero (ej: 12345678.99)
      allowNull: false,
      validate: {
        isDecimal: { msg: "El total debe ser un número." },
        min: {
          args: [0.01],
          msg: "El total debe ser un valor positivo."
        }
      }
    },
    id_cliente: {
      type: DataTypes.INTEGER,
      allowNull: false
    }
  }, {
    sequelize,
    modelName: 'Pago',
    tableName: 'pagos',
    timestamps: false
  });
  return Pago;
};