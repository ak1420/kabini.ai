#!/usr/bin/env node

const fs = require('fs');
const path = require('path');

const logFile = path.join(process.cwd(), 'contact-submissions.json');

console.log('📧 Contact Form Submissions Viewer');
console.log('='.repeat(50));

if (!fs.existsSync(logFile)) {
  console.log('❌ No submissions file found.');
  console.log('💡 Submit a contact form to create the file.');
  process.exit(0);
}

try {
  const fileContent = fs.readFileSync(logFile, 'utf8');
  const lines = fileContent.trim().split('\n').filter(line => line.trim());
  
  if (lines.length === 0) {
    console.log('📭 No submissions found.');
    process.exit(0);
  }

  const submissions = lines.map(line => {
    try {
      return JSON.parse(line);
    } catch (e) {
      return null;
    }
  }).filter(Boolean);

  // Sort by timestamp (newest first)
  submissions.sort((a, b) => new Date(b.timestamp) - new Date(a.timestamp));

  console.log(`📊 Total Submissions: ${submissions.length}\n`);

  submissions.forEach((submission, index) => {
    console.log(`📧 Submission #${submission.id || index + 1}`);
    console.log(`⏰ ${new Date(submission.timestamp).toLocaleString()}`);
    console.log(`👤 ${submission.name}`);
    console.log(`📧 ${submission.email}`);
    console.log(`🌐 ${submission.website}`);
    console.log(`💬 ${submission.message}`);
    console.log(`📍 ${submission.source || 'Unknown'}`);
    console.log('-'.repeat(40));
  });

} catch (error) {
  console.error('❌ Error reading submissions:', error.message);
}