import { Model } from "sequelize";
import bcrypt from "bcryptjs";

export default (sequelize, DataTypes) => {
  class User extends Model {
    static associate(models) {
      User.hasMany(models.JobApplication, {
        foreignKey: "userId",
        as: "jobApplications",
        onDelete: "CASCADE",
      });
    }
    async validatePassword(enteredPassword) {
      return await bcrypt.compare(enteredPassword, this.password);
    }
  }

  User.init(
    {
      id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true,
        allowNull: false,
      },
      firstName: {
        type: DataTypes.STRING,
        allowNull: false,
        field: "first_name",
        validate: {
          notEmpty: { msg: "First_Name cannot be empty" },
          len: {
            args: [2, 50],
            msg: "First_Name must be between 2 and 50 characters",
          },
        },
      },
      lastName: {
        type: DataTypes.STRING,
        allowNull: true,
        field: "last_name",
        validate: {
          len: {
            args: [2, 100],
            msg: "Last_Name must be between 2 and 50 characters",
          },
        },
      },
      email: {
        type: DataTypes.STRING,
        allowNull: false,
        unique: { msg: "Email address already in use" },
        validate: {
          notEmpty: { msg: "Email cannot be empty" },
          isEmail: { msg: "Must be a valid email address" },
        },
      },
      password: {
        type: DataTypes.STRING,
        allowNull: false,
        validate: {
          notEmpty: { msg: "Password cannot be empty" },
          len: {
            args: [6, 100],
            msg: "Password must be at least 6 characters long",
          },
        },
      },
      phoneNumber: {
        type: DataTypes.STRING,
        allowNull: true,
        field: "phone_number",
        validate: {
          is: {
            args: /^\+?[1-9]\d{1,14}$/,
            msg: "Must be a valid phone number with 10 to 15 digits",
          },
        },
      },
      careerGoals: {
        type: DataTypes.TEXT,
        allowNull: true,
      },
    },
    {
      sequelize,
      modelName: "User",
      tableName: "users",
      hooks: {
        beforeCreate: async (user) => {
          if (user.password) {
            const salt = await bcrypt.genSalt(10);
            user.password = await bcrypt.hash(user.password, salt);
          }
        },
        beforeUpdate: async (user) => {
          if (user.changed("password")) {
            const salt = await bcrypt.genSalt(10);
            user.password = await bcrypt.hash(user.password, salt);
          }
        },
      },
    },
  );
  return User;
};
