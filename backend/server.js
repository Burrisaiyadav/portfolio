const express = require('express');
const cors = require('cors');
const nodemailer = require('nodemailer');
const db = require('./db');

const app = express();
const PORT = process.env.PORT || 5000;

// Enable CORS for frontend development
app.use(cors({
  origin: ['http://localhost:5173', 'http://127.0.0.1:5173', 'http://localhost:3000'],
  methods: ['GET', 'POST', 'PUT', 'DELETE'],
  credentials: true
}));

app.use(express.json());

// Request logger middleware
app.use((req, res, next) => {
  console.log(`[${new Date().toISOString()}] ${req.method} ${req.url}`);
  next();
});

// Configure Nodemailer Transporter (uses environment variables if available)
let transporter = null;
if (process.env.SMTP_USER && process.env.SMTP_PASS) {
  transporter = nodemailer.createTransport({
    service: process.env.SMTP_SERVICE || 'gmail',
    auth: {
      user: process.env.SMTP_USER,
      pass: process.env.SMTP_PASS
    }
  });
}

// Health check
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', time: new Date().toISOString(), recipient: '2300080221aids@gmail.com' });
});

// API Routes

// Projects
app.get('/api/projects', async (req, res) => {
  try {
    const projects = await db.getProjects();
    res.json(projects);
  } catch (error) {
    res.status(500).json({ error: 'Failed to retrieve projects' });
  }
});

app.post('/api/projects', async (req, res) => {
  try {
    const { title, description, longDescription, tags, category, demoUrl, githubUrl, featured, imageUrl } = req.body;
    
    if (!title || !description) {
      return res.status(400).json({ error: 'Title and description are required' });
    }

    const project = await db.saveProject({
      title, description, longDescription, tags, category, demoUrl, githubUrl, featured, imageUrl
    });
    res.status(201).json(project);
  } catch (error) {
    res.status(500).json({ error: 'Failed to save project' });
  }
});

// Messages / Contact Form Submission
app.get('/api/messages', async (req, res) => {
  try {
    const messages = await db.getMessages();
    res.json(messages);
  } catch (error) {
    res.status(500).json({ error: 'Failed to retrieve messages' });
  }
});

app.post('/api/messages', async (req, res) => {
  try {
    const { name, email, subject, message } = req.body;

    if (!name || !email || !message) {
      return res.status(400).json({ error: 'Name, email, and message are required.' });
    }

    // 1. Save persistently to database
    const saved = await db.saveMessage({ name, email, subject, message });
    console.log(`📩 New message saved from ${name} (${email}): "${subject || 'General Inquiry'}"`);

    // 2. If SMTP is configured, attempt sending real email
    if (transporter) {
      try {
        await transporter.sendMail({
          from: `"Portfolio Contact Form" <${process.env.SMTP_USER}>`,
          to: '2300080221aids@gmail.com',
          subject: `[Portfolio Inquiry] ${subject || 'New Contact from ' + name}`,
          text: `You received a new message from your portfolio website:\n\nName: ${name}\nEmail: ${email}\nSubject: ${subject || 'None'}\n\nMessage:\n${message}\n\nTimestamp: ${new Date().toISOString()}`,
          html: `
            <div style="font-family: sans-serif; padding: 20px; color: #111;">
              <h2 style="color: #f06a38;">New Portfolio Message</h2>
              <p><strong>From:</strong> ${name} (&lt;<a href="mailto:${email}">${email}</a>&gt;)</p>
              <p><strong>Subject:</strong> ${subject || 'General Inquiry'}</p>
              <hr style="border: none; border-top: 1px solid #eee; margin: 15px 0;" />
              <div style="background: #f9f9f9; padding: 15px; border-radius: 8px; font-size: 14px; line-height: 1.6;">
                ${message.replace(/\n/g, '<br>')}
              </div>
              <p style="font-size: 12px; color: #888; margin-top: 20px;">Received at ${new Date().toLocaleString()}</p>
            </div>
          `
        });
        console.log('✅ Email successfully dispatched via SMTP to 2300080221aids@gmail.com');
      } catch (mailErr) {
        console.error('⚠️ Note: SMTP dispatch error (message is still safely stored in db.json):', mailErr.message);
      }
    }

    res.status(201).json({
      success: true,
      message: 'Your message has been sent and recorded successfully.',
      data: saved
    });
  } catch (error) {
    console.error('Error saving message:', error);
    res.status(500).json({ error: 'Failed to process message' });
  }
});

// Stats
app.get('/api/stats', async (req, res) => {
  try {
    const stats = await db.getStats();
    res.json(stats);
  } catch (error) {
    res.status(500).json({ error: 'Failed to retrieve statistics' });
  }
});

app.post('/api/stats/track', async (req, res) => {
  try {
    const { visitorId, isNewVisitor } = req.body || {};
    const stats = await db.trackVisit({ visitorId, isNewVisitor });
    res.json(stats);
  } catch (error) {
    res.status(500).json({ error: 'Failed to track statistics' });
  }
});

// Error handling middleware
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ error: 'Something went wrong on the server!' });
});

app.listen(PORT, () => {
  console.log(`🚀 Portfolio API server running on http://localhost:${PORT}`);
});
