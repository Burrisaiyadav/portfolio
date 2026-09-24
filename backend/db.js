const fs = require('fs').promises;
const path = require('path');

const DB_PATH = path.join(__dirname, 'data', 'db.json');

async function readData() {
  try {
    const raw = await fs.readFile(DB_PATH, 'utf8');
    return JSON.parse(raw);
  } catch (error) {
    console.error('Error reading database file:', error);
    // If not found, return empty schema
    return { projects: [], messages: [], stats: { views: 0, messagesCount: 0, projectsCount: 0, visitors: 0 } };
  }
}

async function writeData(data) {
  try {
    await fs.writeFile(DB_PATH, JSON.stringify(data, null, 2), 'utf8');
    return true;
  } catch (error) {
    console.error('Error writing to database file:', error);
    return false;
  }
}

module.exports = {
  // Projects Operations
  getProjects: async () => {
    const db = await readData();
    return db.projects;
  },

  saveProject: async (project) => {
    const db = await readData();
    const newProject = {
      id: `project-${Date.now()}`,
      title: project.title || 'Untitled Project',
      description: project.description || '',
      longDescription: project.longDescription || '',
      tags: Array.isArray(project.tags) ? project.tags : [],
      category: project.category || 'General',
      demoUrl: project.demoUrl || '',
      githubUrl: project.githubUrl || '',
      featured: !!project.featured,
      imageUrl: project.imageUrl || 'linear-gradient(135deg, #1e3c72 0%, #2a5298 100%)'
    };
    db.projects.push(newProject);
    db.stats.projectsCount = db.projects.length;
    await writeData(db);
    return newProject;
  },

  updateProject: async (id, updatedFields) => {
    const db = await readData();
    const index = db.projects.findIndex(p => p.id === id);
    if (index === -1) return null;

    db.projects[index] = {
      ...db.projects[index],
      ...updatedFields,
      // Ensure id cannot be changed
      id
    };
    await writeData(db);
    return db.projects[index];
  },

  deleteProject: async (id) => {
    const db = await readData();
    const filtered = db.projects.filter(p => p.id !== id);
    if (filtered.length === db.projects.length) return false;

    db.projects = filtered;
    db.stats.projectsCount = db.projects.length;
    await writeData(db);
    return true;
  },

  // Messages Operations
  getMessages: async () => {
    const db = await readData();
    return db.messages;
  },

  saveMessage: async (msg) => {
    const db = await readData();
    const newMessage = {
      id: `msg-${Date.now()}`,
      name: msg.name || 'Anonymous',
      email: msg.email || '',
      subject: msg.subject || 'General Inquiry',
      message: msg.message || '',
      date: new Date().toISOString(),
      read: false
    };
    db.messages.push(newMessage);
    db.stats.messagesCount = db.messages.length;
    await writeData(db);
    return newMessage;
  },

  // Stats Operations
  getStats: async () => {
    const db = await readData();
    if (!db.stats) {
      db.stats = { views: 3840, visitors: 1250, messagesCount: 0, projectsCount: 4, uniqueVisitors: [] };
    }
    return {
      views: db.stats.views || 0,
      visitors: db.stats.visitors || 0,
      messagesCount: db.stats.messagesCount || 0,
      projectsCount: db.stats.projectsCount || 4,
    };
  },

  trackVisit: async ({ visitorId, isNewVisitor }) => {
    const db = await readData();
    if (!db.stats) {
      db.stats = { views: 3840, visitors: 1250, messagesCount: 0, projectsCount: 4, uniqueVisitors: [] };
    }
    if (!Array.isArray(db.stats.uniqueVisitors)) {
      db.stats.uniqueVisitors = [];
    }

    // Always increment view count for every visit / page view
    db.stats.views = (db.stats.views || 0) + 1;

    // Track unique visitor
    const id = visitorId || `anon-${Date.now()}`;
    if (isNewVisitor || !db.stats.uniqueVisitors.includes(id)) {
      if (db.stats.uniqueVisitors.length > 5000) {
        // Keep uniqueVisitors bounded to last 5000 ids to keep db lightweight
        db.stats.uniqueVisitors.shift();
      }
      db.stats.uniqueVisitors.push(id);
      db.stats.visitors = (db.stats.visitors || 0) + 1;
    }

    await writeData(db);
    return {
      views: db.stats.views,
      visitors: db.stats.visitors,
    };
  }
};
