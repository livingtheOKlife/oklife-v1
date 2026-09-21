import nodemailer from 'nodemailer'
import { MailtrapTransport } from 'mailtrap'
import dotenv from 'dotenv'

dotenv.config()

const TOKEN = '153a9dd38cc8e74c17a06d6cf9c7be1b'
/**
 * Nodemailer transport configured to deliver email through Mailtrap.
 *
 * The transport is configured to use Mailtrap's sandbox environment, meaning
 * messages are captured by Mailtrap for testing rather than delivered to
 * real recipients.
 *
 * The configured test inbox receives messages sent through this transport.
 *
 * @type {import('nodemailer').Transporter}
 */
export const transport = nodemailer.createTransport(
  MailtrapTransport({
    token: TOKEN,
    sandbox: true,
    testInboxId: 3629885,
  }),
)
/**
 * Default sender identity used for outgoing test emails.
 *
 * The address and display name are supplied to Nodemailer when constructing
 * email messages.
 *
 * @type {{ address: string, name: string }}
 */
const sender = {
  address: 'hello@example.com',
  name: 'Mailtrap Test',
}
