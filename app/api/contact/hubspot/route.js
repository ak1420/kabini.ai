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

    // HubSpot configuration
    const HUBSPOT_PORTAL_ID = process.env.HUBSPOT_PORTAL_ID;
    const HUBSPOT_FORM_ID = process.env.HUBSPOT_FORM_ID;
    const HUBSPOT_ACCESS_TOKEN = process.env.HUBSPOT_ACCESS_TOKEN;

    // If HubSpot is not configured, use storage fallback
    if (!HUBSPOT_PORTAL_ID || !HUBSPOT_FORM_ID) {
      console.log('HubSpot not configured, using storage fallback');
      
      // Save submission using our storage system
      const result = saveContactSubmission({
        firstName,
        lastName,
        email,
        website,
        message,
        source: 'Contact Form - HubSpot Fallback'
      });

      if (result.success) {
        return NextResponse.json({
          success: true,
          message: 'Contact form submitted successfully. We will get back to you soon!',
          submissionId: result.submission.id
        });
      } else {
        return NextResponse.json({
          success: false,
          message: 'Failed to save submission: ' + result.error
        }, { status: 500 });
      }
    }

    // HubSpot submission logic (existing code)
    const hubspotData = {
      fields: [
        {
          objectTypeId: "0-1",
          name: "firstname",
          value: firstName
        },
        {
          objectTypeId: "0-1", 
          name: "lastname",
          value: lastName
        },
        {
          objectTypeId: "0-1",
          name: "email",
          value: email
        },
        {
          objectTypeId: "0-1",
          name: "website",
          value: website || ''
        },
        {
          objectTypeId: "0-1",
          name: "message",
          value: message
        },
        {
          objectTypeId: "0-1",
          name: "hs_lead_status",
          value: "NEW"
        },
        {
          objectTypeId: "0-1",
          name: "lifecyclestage",
          value: "lead"
        }
      ],
      context: {
        hutk: request.cookies.get('hubspotutk')?.value,
        pageUri: 'https://kabini.ai/contact',
        pageName: 'Contact Us - Kabini.ai'
      }
    };

    // Submit to HubSpot Forms API
    const hubspotUrl = `https://api.hsforms.com/submissions/v3/integration/submit/${HUBSPOT_PORTAL_ID}/${HUBSPOT_FORM_ID}`;
    
    const hubspotResponse = await fetch(hubspotUrl, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        ...(HUBSPOT_ACCESS_TOKEN && {
          'Authorization': `Bearer ${HUBSPOT_ACCESS_TOKEN}`
        })
      },
      body: JSON.stringify(hubspotData)
    });

    if (!hubspotResponse.ok) {
      const errorText = await hubspotResponse.text();
      console.error('HubSpot API Error:', errorText);
      
      // Fallback: Try the legacy Forms API
      const legacyUrl = `https://forms.hubspot.com/uploads/form/v2/${HUBSPOT_PORTAL_ID}/${HUBSPOT_FORM_ID}`;
      
      const legacyData = new URLSearchParams();
      legacyData.append('firstname', firstName);
      legacyData.append('lastname', lastName);
      legacyData.append('email', email);
      if (website) legacyData.append('website', website);
      legacyData.append('message', message);
      legacyData.append('hs_lead_status', 'NEW');
      legacyData.append('lifecyclestage', 'lead');

      const legacyResponse = await fetch(legacyUrl, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/x-www-form-urlencoded',
        },
        body: legacyData
      });

      if (!legacyResponse.ok) {
        throw new Error('Both HubSpot APIs failed');
      }
    }

    // Also save locally for backup
    saveContactSubmission({
      firstName,
      lastName,
      email,
      website,
      message,
      source: 'Contact Form - HubSpot Success'
    });

    return NextResponse.json({
      success: true,
      message: 'Contact form submitted successfully'
    });

  } catch (error) {
    console.error('Contact form submission error:', error);
    return NextResponse.json(
      { 
        success: false, 
        message: 'Failed to submit form. Please try again or contact us directly.' 
      },
      { status: 500 }
    );
  }
}