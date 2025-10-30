#!/usr/bin/env node

// Test script to verify contact storage system
const { saveContactSubmission, getAllContactSubmissions, getContactStats } = require('../libs/contactStorage.js');

console.log('🧪 Testing Contact Storage System');
console.log('='.repeat(50));

// Test data
const testSubmissions = [
  {
    firstName: 'John',
    lastName: 'Doe',
    email: 'john@example.com',
    website: 'https://johndoe.com',
    message: 'I am interested in your AI visibility services for my Shopify store.',
    source: 'Test Script'
  },
  {
    firstName: 'Jane',
    lastName: 'Smith',
    email: 'jane@example.com',
    website: '',
    message: 'Can you help me optimize my products for ChatGPT?',
    source: 'Test Script'
  },
  {
    firstName: 'Bob',
    lastName: 'Johnson',
    email: 'bob@example.com',
    website: 'https://bobstore.com',
    message: 'I need help with AI search optimization.',
    source: 'Test Script'
  }
];

// Save test submissions
console.log('📝 Saving test submissions...');
testSubmissions.forEach((submission, index) => {
  console.log(`\n${index + 1}. Saving: ${submission.firstName} ${submission.lastName}`);
  const result = saveContactSubmission(submission);
  
  if (result.success) {
    console.log(`   ✅ Saved with ID: ${result.submission.id}`);
    console.log(`   📊 Total submissions: ${result.total}`);
  } else {
    console.log(`   ❌ Failed: ${result.error}`);
  }
});

// Read all submissions
console.log('\n📖 Reading all submissions...');
const allSubmissions = getAllContactSubmissions();
console.log(`Found ${allSubmissions.length} submissions:`);

allSubmissions.forEach((submission, index) => {
  console.log(`${index + 1}. ${submission.name} (${submission.email}) - ${submission.timestamp}`);
});

// Get stats
console.log('\n📊 Statistics:');
const stats = getContactStats();
console.log(`Total: ${stats.total}`);
console.log(`Today: ${stats.today}`);
console.log(`This Week: ${stats.thisWeek}`);
console.log(`Latest: ${stats.latest ? stats.latest.name : 'None'}`);

console.log('\n✅ Test completed! Check data/contact-submissions.json');