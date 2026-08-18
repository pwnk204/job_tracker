'use strict';

/** @type {import('sequelize-cli').Migration} */
export default {
  async up(queryInterface, Sequelize) {
    await queryInterface.addColumn('job_applications', 'companyId', {
      type: Sequelize.INTEGER,
      allowNull: true, 
      references: {
        model: 'Companies',
        key: 'id'
      },
      onUpdate: 'CASCADE',
      onDelete: 'SET NULL'
    });

    await queryInterface.addColumn('job_applications', 'jobListingId', {
      type: Sequelize.INTEGER,
      allowNull: true,
      references: {
        model: 'JobListings',
        key: 'id'
      },
      onUpdate: 'CASCADE',
      onDelete: 'SET NULL'
    });
  },

  async down(queryInterface, Sequelize) {
    await queryInterface.removeColumn('job_applications', 'jobListingId');
    await queryInterface.removeColumn('job_applications', 'companyId');
  }
};