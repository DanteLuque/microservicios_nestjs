import { Injectable } from '@nestjs/common';
import * as nodemailer from 'nodemailer';

@Injectable()
export class NodemailerService {
  private transporter;

  constructor() {
    this.transporter = nodemailer.createTransport({
      host: 'smtp.gmail.com',
      port: 587,
      secure: false,
      ignoreTLS: false,
      auth: {
        user: process.env.GMAIL_USER,
        pass: process.env.GMAIL_PASS,
      },
    });
  }

  async sendEmail(body: string) {
    await this.transporter.sendMail({
      from: process.env.GMAIL_USER,
      to: 'armasangely84@gmail.com',
      subject: 'Test de notificacion',
      text: body
    })
  }
}
