import { Sequelize, DataTypes } from "sequelize";
import { DbConfig } from "../config/index.js";
import UserModel from "./user.js";
import JobApplicationModel from "./jobApplication.js";

const env = process.env.NODE_ENV || "development";
const config = DbConfig[env];

const sequelize = new Sequelize(
  config.database,
  config.username,
  config.password,
  config,
);

const User = UserModel(sequelize, DataTypes);
const JobApplication = JobApplicationModel(sequelize, DataTypes);

const db = {
  sequelize,
  Sequelize,
  User,
  JobApplication
};



Object.keys(db).forEach((modelName) => {
  if (db[modelName].associate) {
    db[modelName].associate(db);
  }
});

export default db;
