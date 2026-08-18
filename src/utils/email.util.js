import { BrevoClient } from "@getbrevo/brevo";
import  AppError  from "../utils/error/app.error.js";
import { logger } from "../config/index.js";
import { StatusCodes } from "http-status-codes";

const brevo = new BrevoClient({ apiKey: process.env.BREVO_API_KEY });

const sendEmail = async (htmlContent, subject, to) => {
  try {
    const message = {
      htmlContent: htmlContent,
      sender: {
        email: process.env.SENDER_EMAIL,
        name: process.env.SENDER_NAME,
      },
      subject: subject,
      to: to,
    };

    const response = await brevo.transactionalEmails.sendTransacEmail(message);

    logger.info(`Email successfully dispatched via Brevo: ${[{
      subject: subject,
      recipients: to.map((recipient) => recipient.email),
    }]}
       `);

    return true;
  } catch (error) {
    throw new AppError(
      "Email could not be sent",
      StatusCodes.INTERNAL_SERVER_ERROR,
    );
  }
};

export default sendEmail;
