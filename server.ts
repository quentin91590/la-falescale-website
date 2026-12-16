import express from 'express';
import nodemailer from 'nodemailer';
import cors from 'cors';
import { createServer as createViteServer } from 'vite';
import path from 'path';
import dotenv from 'dotenv';
import ical from 'node-ical';

dotenv.config();

async function startServer() {
  const app = express();
  const PORT = Number(process.env.PORT) || 3000;

  app.use(cors());
  app.use(express.json());

  // API Route for contact form
  app.post('/api/contact', async (req, res) => {
    const { nom, email, telephone, dateArrivee, dateDepart, message } = req.body;

    if (!process.env.SMTP_USER || !process.env.SMTP_PASS) {
      console.error('Missing SMTP configuration');
      return res.status(500).json({ 
        success: false, 
        error: 'La configuration email (SMTP) est manquante sur le serveur. Veuillez configurer SMTP_USER et SMTP_PASS.' 
      });
    }

    try {
      const transporter = nodemailer.createTransport({
        host: process.env.SMTP_HOST || 'smtp.gmail.com',
        port: parseInt(process.env.SMTP_PORT || '587'),
        secure: process.env.SMTP_SECURE === 'true', // true for 465, false for other ports
        auth: {
          user: process.env.SMTP_USER,
          pass: process.env.SMTP_PASS,
        },
      });

      const mailOptions = {
        from: process.env.SMTP_USER,
        to: 'contact@lafalescale.fr',
        replyTo: email,
        subject: `Nouveau message de ${nom} - La Falescale`,
        text: `Nom: ${nom}\nEmail: ${email}\nTéléphone: ${telephone}\nArrivée: ${dateArrivee}\nDépart: ${dateDepart}\n\nMessage:\n${message}`,
      };

      await transporter.sendMail(mailOptions);
      res.status(200).json({ success: true, message: 'Email envoyé avec succès' });
    } catch (error) {
      console.error('Erreur lors de l\'envoi de l\'email:', error);
      res.status(500).json({ success: false, error: 'Erreur lors de l\'envoi de l\'email' });
    }
  });

  // API Route for calendar availability
  app.get('/api/calendar', async (req, res) => {
    try {
      const url = process.env.AIRBNB_ICAL_URL;
      if (!url) {
        console.error('AIRBNB_ICAL_URL manquant : ajoutez le lien iCal Airbnb dans les variables d\'environnement.');
        return res.status(500).json({ success: false, error: 'Calendar not configured' });
      }
      const events = await ical.async.fromURL(url);
      
      const bookedDates = [];
      for (const k in events) {
        if (Object.prototype.hasOwnProperty.call(events, k)) {
          const ev = events[k];
          if (ev.type === 'VEVENT') {
            bookedDates.push({ start: ev.start.toISOString(), end: ev.end.toISOString() });
          }
        }
      }
      res.status(200).json({ success: true, bookedDates });
    } catch (error) {
      console.error('Error fetching calendar:', error);
      res.status(500).json({ success: false, error: 'Error fetching calendar' });
    }
  });

  // Vite middleware for development
  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
