import { Model } from "sequelize";
export default (sequelize, DataTypes) => {
  class Note extends Model {
    static associate(models) {
      Note.belongsTo(models.JobApplication, {
        foreignKey: "applicationId",
        as: "application",
      });
    }
  }

  Note.init(
    {
      id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true,
      },
      applicationId: {
        type: DataTypes.INTEGER,
        allowNull: false,
      },
      content: {
        type: DataTypes.TEXT,
        allowNull: false,
        validate: {
          notEmpty: { msg: "Note content cannot be empty" },
        },
      },
    },
    {
      sequelize,
      modelName: "Note",
      tableName: "notes",
    },
  );
  return Note;
};
