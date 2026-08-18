'use strict';

/** @type {import('sequelize-cli').Migration} */
export default {
  async up(queryInterface, Sequelize) {
    await queryInterface.createTable('JobListings', {
      id: {
        allowNull: false,
        autoIncrement: true,
        primaryKey: true,
        type: Sequelize.INTEGER
      },
      jobTitle: {
        type: Sequelize.STRING,
        allowNull: false
      },
      location: {
        type: Sequelize.STRING,
        allowNull: true
      },
      workType: {
        type: Sequelize.ENUM('Remote', 'Hybrid', 'On-site'),
        defaultValue: 'On-site'
      },
      employmentType: {
        type: Sequelize.ENUM('Full-time', 'Part-time', 'Internship'),
        defaultValue: 'Full-time'
      },
      salary: {
        type: Sequelize.STRING,
        allowNull: true
      },
      jobUrl: {
        type: Sequelize.STRING,
        allowNull: true
      },
      source: {
        type: Sequelize.STRING,
        allowNull: true
      },
      description: {
        type: Sequelize.TEXT,
        allowNull: true
      },
      requirements: {
        type: Sequelize.TEXT,
        allowNull: true
      },
      postedAt: {
        type: Sequelize.DATE,
        allowNull: true
      },
      closingDate: {
        type: Sequelize.DATE,
        allowNull: true
      },
      savedAt: {
        type: Sequelize.DATE,
        defaultValue: Sequelize.fn('NOW')
      },
     
      companyId: {
        type: Sequelize.INTEGER,
        allowNull: false,
        references: {
          model: 'Companies',
          key: 'id'
        },
        onUpdate: 'CASCADE',
        onDelete: 'CASCADE'
      },
      userId: {
        type: Sequelize.INTEGER,
        allowNull: false,
        references: {
          model: 'Users',
          key: 'id'
        },
        onUpdate: 'CASCADE',
        onDelete: 'CASCADE'
      },
     
      createdAt: {
        allowNull: false,
        type: Sequelize.DATE
      },
      updatedAt: {
        allowNull: false,
        type: Sequelize.DATE
      }
    });
  },

  async down(queryInterface, Sequelize) {
    await queryInterface.dropTable('JobListings');
  }
};