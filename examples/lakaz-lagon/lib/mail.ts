import nodemailer from 'nodemailer';
import { render } from './mail-templates';

const transporter = nodemailer.createTransport(process.env.SMTP_URL);

export async function sendMail(to: string, template: string, data: Record<string, unknown>) {
  await transporter.sendMail({ from: '"Lakaz Lagon" <hello@lakaz-lagon.example>', to, ...render(template, data) });
}

export async function sendNewsletter(to: string, token: string, data: Record<string, unknown>) {
  await transporter.sendMail({
    from: '"Lakaz Lagon" <news@lakaz-lagon.example>',
    to,
    ...render('newsletter', data),
    list: { unsubscribe: { url: `https://lakaz-lagon.example/unsubscribe?token=${token}`, comment: 'Unsubscribe' } },
    headers: { 'List-Unsubscribe-Post': 'List-Unsubscribe=One-Click' },
  });
}
