import { NextResponse } from 'next/server';
import fs from 'fs';
import path from 'path';

// Simple function to save contact submission
function saveContactSubmission(formData) {
  try {
    const dataDir = path.join(process.cwd(), 'data');
    
    // Ensure data directory exists
    if (!fs.existsSync(dataDir)) {
      fs.mkdirSync(dataDir, { recursive: true });
    }
    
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

    const storageFile = path.join(dataDir, 'contact-submissions.json');
    
    // Read existing submissions
    let submissions = [];
    if (fs.existsSync(storageFile)) {
      try {
        const fileContent = fs.readFileSync(storageFile, 'utf8');
        submissions = JSON.parse(fileContent);
      } catch (parseError) {
        submissions = [];
      }
    }

    // Add new submission to the beginning
    submissions.unshift(submission);

    // Write back to file
    fs.writeFileSync(storageFile, JSON.stringify(submissions, null, 2));

    // Console log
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

export async function POST(request) {
  try {
    const formData = await request.json();
    const { firstName, lastName, email, website, message } = formData;

    // Save submission using our storage system
    const result = saveContactSubmission({
      firstName,
      lastName,
      email,
      website,
      message,
      source: 'Contact Form - Email Fallback'
    });

    if (!result.success) {
      throw new Error('Failed to save submission: ' + result.error);
    }

    return NextResponse.json({
      success: true,
      message: 'Thank you for your message! We will get back to you within 24 hours.',
      submissionId: result.submission.id,
      total: result.total
    });

  } catch (error) {
    console.error('Contact form submission error:', error);
    return NextResponse.json(
      { 
        success: false, 
        message: 'Failed to submit form. Please try again or email us directly at contact@kabini.ai' 
      },
      { status: 500 }
    );
  }
}