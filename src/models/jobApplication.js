import { Model } from "sequelize";

export default (sequelize, DataTypes) => {
  class JobApplication extends Model {
    static associate(models) {
      JobApplication.belongsTo(models.User, {
        foreignKey: "userId",
        as: "user",
      });

      JobApplication.hasMany(models.Note, {
        foreignKey: "applicationId",
        as: "notes",
        onDelete: "CASCADE",
      });

      JobApplication.belongsTo(models.Company, {
        foreignKey: "companyId",
        as: "company",
      });

      JobApplication.belongsTo(models.JobListing, {
        foreignKey: "jobListingId",
        as: "jobListing",
      });
    }
  }

  JobApplication.init(
    {
      id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true,
      },
      userId: {
        type: DataTypes.INTEGER,
        allowNull: false,
      },
      companyId: {
        type: DataTypes.INTEGER,
        allowNull: true, 
      },
      jobListingId: {
        type: DataTypes.INTEGER,
        allowNull: true,
      },
      companyName: {
        type: DataTypes.STRING,
        allowNull: false,
        validate: {
          notEmpty: { msg: "Company name cannot be empty" },
        },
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
      expectedSalary: {
        type: DataTypes.STRING,
        allowNull: true,
      },
      status: {
        type: DataTypes.ENUM(
          "Saved",
          "Applied",
          "Interviewing",
          "Offered",
          "Rejected",
        ),
        allowNull: false,
        defaultValue: "Saved",
        validate: {
          isIn: {
            args: [["Saved", "Applied", "Interviewing", "Offered", "Rejected"]],
            msg: "Invalid status",
          },
        },
      },
      appliedDate: {
        type: DataTypes.DATEONLY,
        allowNull: true,
        validate: {
          isDate: { msg: "Must be a valid date" },
        },
      },
      followUpDate: {
        type: DataTypes.DATEONLY,
        allowNull: true,
        validate: {
          isDate: { msg: "Must be a valid date" },
        },
      },
      jobUrl: {
        type: DataTypes.STRING,
        allowNull: true,
        validate: {
          isUrl: { msg: "Must be a valid URL" },
        },
      },
      resumeUrl: {
        type: DataTypes.STRING,
        allowNull: true,
      },
      coverLetterUrl: {
        type: DataTypes.STRING,
        allowNull: true,
      },
    },
    {
      sequelize,
      modelName: "JobApplication",
      tableName: "job_applications",
    },
  );
  return JobApplication;
};
