import cron from "node-cron";
import { Op } from "sequelize";
import db from "../models/index.js";
import { sendEmail } from "../utils/index.js";
import logger from "../config/logger.js";

const { JobApplication, User } = db;

const checkAndSendReminders = async () => {
  logger.info("Executing Follow-up Reminder Job...");

  try {
    const today = new Date().toLocaleDateString("en-CA", {
      timeZone: "Asia/Kolkata",
    });

    // console.log(today);

    const applicationsDue = await JobApplication.findAll({
      where: { followUpDate: today },
      include: [
        {
          model: User,
          as: "user",
          attributes: ["firstName", "email"],
        },
      ],
    });

    if (applicationsDue.length === 0) {
      logger.info("No follow-ups due today.");
      return;
    }

    for (const app of applicationsDue) {
      const to = [
        {
          email: app.user.email,
          name: app.user.firstName,
        },
      ];

      const subject = `Action Required: Follow-up reminder for ${app.companyName}`;

      const htmlContent = `
        <div style="font-family: Arial, sans-serif; padding: 20px; color: #333;">
          <h2>Hello ${app.user.name},</h2>
          <p>This is an automated reminder to follow up on your job application for the <strong>${app.jobTitle}</strong> position at <strong>${app.companyName}</strong>.</p>
          <p>Log in to your Job Tracker dashboard to review your notes or update the status!</p>
          <br>
          <p>Best,<br>The Job Tracker Team</p>
        </div>
      `;

      await sendEmail(htmlContent, subject, to);
    }
  } catch (error) {
    logger.error("Failed to execute reminder job:", error);
  }
};

export const startReminderJob = () => {
  cron.schedule("01 01 * * *", checkAndSendReminders);
  logger.info(
    "Cron Job initialized: Follow-up Reminders scheduled for 08:00 AM daily.",
  );
};
