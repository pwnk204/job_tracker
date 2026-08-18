import { Model } from "sequelize";

export default (sequelize, DataTypes) => {
  class JobListing extends Model {
    static associate(models) {
      JobListing.belongsTo(models.User, {
        foreignKey: "userId",
        as: "user",
      });

      JobListing.belongsTo(models.Company, {
        foreignKey: "companyId",
        as: "company",
      });

      JobListing.hasMany(models.JobApplication, {
        foreignKey: "jobListingId",
        as: "applications",
        onDelete: "SET NULL",
      });
    }
  }

  JobListing.init(
    {
      id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true,
      },
      jobTitle: {
        type: DataTypes.STRING,
        allowNull: false,
        validate: {
          notEmpty: { msg: "Job title cannot be empty" },
        },
      },
      location: {
        type: DataTypes.STRING,
        allowNull: true,
      },
      workType: {
        type: DataTypes.ENUM("Remote", "Hybrid", "On-site"),
        defaultValue: "On-site",
      },
      employmentType: {
        type: DataTypes.ENUM("Full-time", "Part-time", "Internship"),
        defaultValue: "Full-time",
      },
      salary: {
        type: DataTypes.STRING,
        allowNull: true,
      },
      jobUrl: {
        type: DataTypes.STRING,
        allowNull: true,
        validate: {
          isUrl: { msg: "Must be a valid URL" },
        },
      },
      source: {
        type: DataTypes.STRING, 
        allowNull: true,
      },
      description: {
        type: DataTypes.TEXT,
        allowNull: true,
      },
      requirements: {
        type: DataTypes.TEXT,
        allowNull: true,
      },
      postedAt: {
        type: DataTypes.DATE,
        allowNull: true,
      },
      closingDate: {
        type: DataTypes.DATE,
        allowNull: true,
      },
      savedAt: {
        type: DataTypes.DATE,
        defaultValue: DataTypes.NOW,
      },
      companyId: {
        type: DataTypes.INTEGER,
        allowNull: false,
      },
      userId: {
        type: DataTypes.INTEGER,
        allowNull: false,
      },
    },
    {
      sequelize,
      modelName: "JobListing",
      tableName: "JobListings",
    }
  );
  return JobListing;
};