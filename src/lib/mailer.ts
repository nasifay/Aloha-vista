import nodemailer from 'nodemailer'

let devTransporter: nodemailer.Transporter | null = null

export async function getMailer() {
  if (process.env.NODE_ENV !== 'production') {
    if (!devTransporter) {
      const testAccount = await nodemailer.createTestAccount()
      devTransporter = nodemailer.createTransport({
        host: testAccount.smtp.host,
        port: testAccount.smtp.port,
        secure: testAccount.smtp.secure,
        auth: {
          user: testAccount.user,
          pass: testAccount.pass,
        },
      })
    }
    return devTransporter
  }

  return nodemailer.createTransport({
    host: process.env.SMTP_HOST,
    port: Number(process.env.SMTP_PORT || 587),
    secure: false,
    auth: {
      user: process.env.SMTP_USER,
      pass: process.env.SMTP_PASS,
    },
  })
}

export function getTestMessageUrl(info: nodemailer.SentMessageInfo) {
  return nodemailer.getTestMessageUrl(info)
}
