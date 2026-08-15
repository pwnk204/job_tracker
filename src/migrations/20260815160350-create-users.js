"use strict";

/** @type {import('sequelize-cli').Migration} */
export default {
  async up(queryInterface, Sequelize) {
    await queryInterface.createTable("users", {
      id: {
        allowNull: false,
        autoIncrement: true,
        primaryKey: true,
        type: Sequelize.INTEGER,
      },
      first_name: {
        type: Sequelize.STRING,
        allowNull: false,
        validate: {
          notEmpty: { msg: "First_Name cannot be empty" },
          len: {
            args: [2, 50],
            msg: "First_Name must be between 2 and 50 characters",
          },
        },
      },
      last_name: {
        type: Sequelize.STRING,
        allowNull: true,
        validate: {
          len: {
            args: [2, 100],
            msg: "Last_Name must be between 2 and 50 characters",
          },
        },
      },
      email: {
        type: Sequelize.STRING,
        allowNull: false,
        unique: { msg: "Email address already in use" },
        validate: {
          notEmpty: { msg: "Email cannot be empty" },
          isEmail: { msg: "Must be a valid email address" },
        },
      },
      password: {
        type: Sequelize.STRING,
        allowNull: false,
        validate: {
          notEmpty: { msg: "Password cannot be empty" },
          len: {
            args: [6, 100],
            msg: "Password must be at least 6 characters long",
          },
        },
      },
      phone_number: {
        type: Sequelize.STRING,
        allowNull: true,
        validate: {
          is: {
            args: /^\+?[1-9]\d{1,14}$/,
            msg: "Must be a valid phone number with 10 to 15 digits",
          },
        },
      },
      careerGoals: {
        type: Sequelize.TEXT,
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
    await queryInterface.dropTable("users");
  },
};
