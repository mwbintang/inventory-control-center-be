'use strict';

module.exports = {
  up: async (queryInterface, Sequelize) => {
    // Insert Categories
    await queryInterface.bulkInsert('Categories', [
      {
        name: 'Electronics',
        createdAt: new Date(),
        updatedAt: new Date()
      },
      {
        name: 'Furniture',
        createdAt: new Date(),
        updatedAt: new Date()
      }
    ], {});

    // Get the inserted categories to use their IDs (Assuming auto-increment starts at 1, or we can just fetch them)
    const categories = await queryInterface.sequelize.query(
      `SELECT id from Categories;`
    );

    const electronicsId = categories[0][0].id;
    const furnitureId = categories[0][1].id;

    // Insert Products
    await queryInterface.bulkInsert('Products', [
      {
        name: 'Laptop',
        stock: 50,
        categoryId: electronicsId,
        createdAt: new Date(),
        updatedAt: new Date()
      },
      {
        name: 'Smartphone',
        stock: 100,
        categoryId: electronicsId,
        createdAt: new Date(),
        updatedAt: new Date()
      },
      {
        name: 'Office Chair',
        stock: 30,
        categoryId: furnitureId,
        createdAt: new Date(),
        updatedAt: new Date()
      }
    ], {});
  },

  down: async (queryInterface, Sequelize) => {
    await queryInterface.bulkDelete('Products', null, {});
    await queryInterface.bulkDelete('Categories', null, {});
  }
};
