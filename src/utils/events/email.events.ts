import { EventEmitter } from "node:events";
import Mail from "nodemailer/lib/mailer";
import { sendEmail } from "../email/email.utils";
import {template} from "../email/generatHTML";

export const emailEvents = new EventEmitter();

interface IEmail extends Mail.Options {
    otp: string;
    username: string;
}

emailEvents.on("confirmEmail", async (data: IEmail) => {
    try {
        data.subject = "Confirm Your Email";
        data.html = template(data.username, data.otp,data.subject);
        await sendEmail(data);
    } catch (error) {
        console.error("Error sending confirmation email:", error);
    }
});