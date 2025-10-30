const fs = require('fs');
const path = require('path');

const STORAGE_FILE = path.join(process.cwd(), 'data', 'contact-submissions.json');
const LOG_FILE = path.join(process.cwd(), 'data', 'contact-log.txt');

// Ensure data directory exists
function ensureDataDirectory() {
  const dataDir = path.join(process.cwd(), 'data');
  if (!fs.existsSync(dataDir)) {
    fs.mkdirSync(dataDir, { recursive: true });
  }
}

// Save a new contact submission
function saveContactSubmission(formData) {
  try {
    ensureDataDirectory();
    
    const submission = {
      id: Date.now() + Math.random().toString(36).substr(2, 9),
      timestamp: new Date().toISOString(),
      name: `${formData.firstName} ${formData.lastName}`,
      firstName: formData.firstName,
      lastName: formData.lastName,
      email: formData.email,
      website: formData.website || 'Not provided',
      message: formData.message,
      source: formData.source || 'Contact Form',
      status: 'new',
      createdAt: new Date().toISOString()
    };

    // Read existing submissions
    let submissions = [];
    if (fs.existsSync(STORAGE_FILE)) {
      try {
        const fileContent = fs.readFileSync(STORAGE_FILE, 'utf8');
        submissions = JSON.parse(fileContent);
      } catch (parseError) {
        console.log('Creating new submissions file...');
        submissions = [];
      }
    }

    // Add new submission to the beginning of the array (newest first)
    submissions.unshift(submission);

    // Write back to file with proper formatting
    fs.writeFileSync(STORAGE_FILE, JSON.stringify(submissions, null, 2));

    // Also append to log file for backup
    const logEntry = `${submission.timestamp} | ${submission.name} | ${submission.email} | ${submission.message.substring(0, 50)}...\n`;
    fs.appendFileSync(LOG_FILE, logEntry);

    // Console log with clear formatting
    console.log('\n' + '='.repeat(70));
    console.log(`📧 NEW CONTACT SUBMISSION #${submission.id}`);
    console.log('='.repeat(70));
    console.log(`⏰ Time: ${submission.timestamp}`);
    console.log(`👤 Name: ${submission.name}`);
    console.log(`📧 Email: ${submission.email}`);
    console.log(`🌐 Website: ${submission.website}`);
    console.log(`💬 Message: ${submission.message}`);
    console.log(`📍 Source: ${submission.source}`);
    console.log(`📊 Total Submissions: ${submissions.length}`);
    console.log('='.repeat(70) + '\n');

    return {
      success: true,
      submission,
      total: submissions.length
    };

  } catch (error) {
    console.error('❌ Error saving contact submission:', error);
    return {
      success: false,
      error: error.message
    };
  }
}

// Get all contact submissions
function getAllContactSubmissions() {
  try {
    ensureDataDirectory();
    
    if (!fs.existsSync(STORAGE_FILE)) {
      return [];
    }

    const fileContent = fs.readFileSync(STORAGE_FILE, 'utf8');
    return JSON.parse(fileContent);
  } catch (error) {
    console.error('Error reading contact submissions:', error);
    return [];
  }
}

// Get submission statistics
function getContactStats() {
  const submissions = getAllContactSubmissions();
  const today = new Date().toDateString();
  const thisWeek = new Date(Date.now() - 7 * 24 * 60 * 60 * 1000);

  return {
    total: submissions.length,
    today: submissions.filter(s => new Date(s.timestamp).toDateString() === today).length,
    thisWeek: submissions.filter(s => new Date(s.timestamp) >= thisWeek).length,
    latest: submissions[0] || null
  };
}

module.exports = {
  saveContactSubmission,
  getAllContactSubmissions,
  getContactStats
};