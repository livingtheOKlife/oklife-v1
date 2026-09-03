import nodemailer from 'nodemailer'
import { MailtrapTransport } from 'mailtrap'
import dotenv from 'dotenv'

dotenv.config()

const TOKEN = '153a9dd38cc8e74c17a06d6cf9c7be1b'

export const transport = nodemailer.createTransport(
  MailtrapTransport({
    token: TOKEN,
    sandbox: true,
    testInboxId: 3629885,
  }),
)

const sender = {
  address: 'hello@example.com',
  name: 'Mailtrap Test',
}
