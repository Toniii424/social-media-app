import { createTransport, Transporter } from "nodemailer";
import Mail from "nodemailer/lib/mailer";
import { USER_EMAIL, USER_PASSWORD } from "../../config/config.service";
import SMTPTransport from "nodemailer/lib/smtp-transport";
import { BadRequestException } from "../response/error.response";

export const sendEmail = async (data: Mail.Options): Promise<any> => {
  if (!data.html && !data.text && !data.subject && !data.attachments) {
    throw new BadRequestException(
      "Email must have at least one of the following: html, text, subject, attachments",
    );
  }
  const transporter: Transporter<
    SMTPTransport.SentMessageInfo,
    SMTPTransport.Options
  > = createTransport({
    service: "gmail",
    auth: {
      user: USER_EMAIL,
      pass: USER_PASSWORD,
    },
  });

  const info = await transporter.sendMail({
    ...data,
    from: `Toniiii <${USER_EMAIL as string}>`,
  });
  console.log(info.messageId);
};
