"use strict";

/** @type {import('sequelize-cli').Migration} */
export default {
  async up(queryInterface, Sequelize) {
    await queryInterface.createTable("job_applications", {
      id: {
        allowNull: false,
        autoIncrement: true,
        primaryKey: true,
        type: Sequelize.INTEGER,
      },
      userId: {
        type: Sequelize.INTEGER,
        allowNull: false,
        references: {
          model: "users",
          key: "id",
        },
        onUpdate: "CASCADE",
        onDelete: "CASCADE",
      },
      companyName: {
        type: Sequelize.STRING,
        allowNull: false,
      },
      jobTitle: {
        type: Sequelize.STRING,
        allowNull: false,
      },
      location: {
        type: Sequelize.STRING,
        allowNull: true,
      },
      expectedSalary: {
        type: Sequelize.STRING,
        allowNull: true,
      },
      status: {
        type: Sequelize.ENUM(
          "Saved",
          "Applied",
          "Interviewing",
          "Offered",
          "Rejected",
        ),
        allowNull: false,
        defaultValue: "Saved",
      },
      appliedDate: {
        type: Sequelize.DATEONLY,
        allowNull: true,
      },
      followUpDate: {
        type: Sequelize.DATEONLY,
        allowNull: true,
      },
      jobUrl: {
        type: Sequelize.STRING,
        allowNull: true,
      },
      resumeUrl: {
        type: Sequelize.STRING,
        allowNull: true,
      },
      coverLetterUrl: {
        type: Sequelize.STRING,
        allowNull: true,
      },
      createdAt: {
        allowNull: false,
        type: Sequelize.DATE,
      },
      updatedAt: {
        allowNull: false,
        type: Sequelize.DATE,
      },
    });
  },

  async down(queryInterface, Sequelize) {
    await queryInterface.dropTable("job_applications");
  },
};
