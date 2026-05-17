import { Sequelize } from "sequelize";
import tedious from "tedious";
import dotenv from "dotenv";

dotenv.config();

export const sequelize = new Sequelize(
  process.env.DB_NAME || "",
  process.env.DB_USER || "",
  process.env.DB_PASSWORD || "",
  {
    host: process.env.DB_HOST,
    dialect: "mssql",
    dialectModule: tedious,
    port: 1433,

    dialectOptions: {
      options: {
        encrypt: true,
        trustServerCertificate: false,
      },
    },

    logging: false,
  }
);

export const connectDB = async () => {
  try {
    await sequelize.authenticate();

    console.log("✅ Azure SQL Database connected successfully");

    await sequelize.sync();

    console.log("✅ Database models synced successfully");
  } catch (error) {
    console.error("❌ Database connection failed:", error);
    process.exit(1);
  }
};