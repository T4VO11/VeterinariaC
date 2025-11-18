'use strict';

module.exports = {
  async up(queryInterface, Sequelize) {
    // Agregar email
    await queryInterface.addColumn('clientes', 'email', {
      type: Sequelize.STRING,
      allowNull: true,
      unique: true,
      after: 'direccion'
    });

    // Agregar contrasena
    await queryInterface.addColumn('clientes', 'contrasena', {
      type: Sequelize.STRING,
      allowNull: true,
      after: 'email'
    });
  },

  async down(queryInterface, Sequelize) {
    await queryInterface.removeColumn('clientes', 'contrasena');
    await queryInterface.removeColumn('clientes', 'email');
  }
};

