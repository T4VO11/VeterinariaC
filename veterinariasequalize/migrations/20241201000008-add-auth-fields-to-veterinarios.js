'use strict';

module.exports = {
  async up(queryInterface, Sequelize) {
    // Agregar email
    await queryInterface.addColumn('veterinarios', 'email', {
      type: Sequelize.STRING,
      allowNull: true,
      unique: true,
      after: 'telefono'
    });

    // Agregar contrasena
    await queryInterface.addColumn('veterinarios', 'contrasena', {
      type: Sequelize.STRING,
      allowNull: true,
      after: 'email'
    });

    // Agregar rol
    await queryInterface.addColumn('veterinarios', 'rol', {
      type: Sequelize.ENUM('administrador', 'veterinario'),
      allowNull: true,
      defaultValue: null,
      after: 'contrasena'
    });
  },

  async down(queryInterface, Sequelize) {
    await queryInterface.removeColumn('veterinarios', 'rol');
    await queryInterface.removeColumn('veterinarios', 'contrasena');
    await queryInterface.removeColumn('veterinarios', 'email');
  }
};

