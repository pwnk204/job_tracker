import { Model } from "sequelize";

export default (sequelize, DataTypes) => {
  class Company extends Model {
    static associate(models) {
      Company.belongsTo(models.User, {
        foreignKey: "userId",
        as: "user",
      });

      Company.hasMany(models.JobListing, {
        foreignKey: "companyId",
        as: "jobListings",
        onDelete: "CASCADE",
      });

      Company.hasMany(models.JobApplication, {
        foreignKey: "companyId",
        as: "applications",
        onDelete: "SET NULL",
      });
    }
  }

  Company.init(
    {
      id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true,
      },
      name: {
        type: DataTypes.STRING,
        allowNull: false,
        validate: {
          notEmpty: { msg: "Company name cannot be empty" },
        },
      },
      website: {
        type: DataTypes.STRING,
        allowNull: true,
        validate: {
          isUrl: { msg: "Must be a valid URL" },
        },
      },
      industry: {
        type: DataTypes.STRING,
        allowNull: true,
      },
      size: {
        type: DataTypes.STRING,
        allowNull: true,
      },
      notes: {
        type: DataTypes.TEXT,
        allowNull: true,
      },
      userId: {
        type: DataTypes.INTEGER,
        allowNull: false,
      },
    },
    {
      sequelize,
      modelName: "Company",
      tableName: "Companies", 
    }
  );
  return Company;
};