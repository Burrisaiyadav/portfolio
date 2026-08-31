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
  getStats: async (incrementView = false) => {
    const db = await readData();
    if (incrementView) {
      db.stats.views += 1;
      // Increment visitors occasionally
      if (Math.random() > 0.7) {
        db.stats.visitors += 1;
      }
      await writeData(db);
    }
    return db.stats;
  }
};
