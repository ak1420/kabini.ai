import { NextResponse } from 'next/server';

export async function POST(request) {
  try {
    const { email } = await request.json();

    // Validate email
    if (!email) {
      return NextResponse.json(
        { success: false, message: 'Email is required' },
        { status: 400 }
      );
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return NextResponse.json(
        { success: false, message: 'Please enter a valid email address' },
        { status: 400 }
      );
    }

    // Try HubSpot integration first
    let hubspotSuccess = false;
    
    if (process.env.HUBSPOT_PORTAL_ID && process.env.HUBSPOT_FORM_ID) {
      try {
        // Method 1: HubSpot Forms API (recommended)
        const hubspotFormResponse = await fetch(
          `https://api.hsforms.com/submissions/v3/integration/submit/${process.env.HUBSPOT_PORTAL_ID}/${process.env.HUBSPOT_FORM_ID}`,
          {
            method: 'POST',
            headers: {
              'Content-Type': 'application/json',
            },
            body: JSON.stringify({
              fields: [
                {
                  objectTypeId: "0-1",
                  name: "email",
                  value: email
                },
                {
                  objectTypeId: "0-1", 
                  name: "newsletter_source",
                  value: "blog_newsletter"
                }
              ],
              context: {
                pageUri: request.headers.get('referer') || 'https://kabini.ai/blog',
                pageName: 'Blog Newsletter Signup'
              }
            })
          }
        );

        if (hubspotFormResponse.ok) {
          hubspotSuccess = true;
          console.log('✅ Newsletter subscription sent to HubSpot successfully');
        } else {
          console.log('⚠️ HubSpot Forms API failed, trying Contacts API...');
          
          // Method 2: HubSpot Contacts API (fallback)
          if (process.env.HUBSPOT_ACCESS_TOKEN) {
            const hubspotContactResponse = await fetch(
              'https://api.hubapi.com/crm/v3/objects/contacts',
              {
                method: 'POST',
                headers: {
                  'Authorization': `Bearer ${process.env.HUBSPOT_ACCESS_TOKEN}`,
                  'Content-Type': 'application/json',
                },
                body: JSON.stringify({
                  properties: {
                    email: email,
                    newsletter_signup: 'true',
                    newsletter_source: 'blog_newsletter',
                    lifecyclestage: 'subscriber'
                  }
                })
              }
            );

            if (hubspotContactResponse.ok) {
              hubspotSuccess = true;
              console.log('✅ Newsletter subscription sent to HubSpot Contacts API successfully');
            }
          }
        }
      } catch (hubspotError) {
        console.error('HubSpot newsletter signup error:', hubspotError);
      }
    }

    // Log newsletter signup (always do this as backup)
    const timestamp = new Date().toISOString();
    console.log(`
=== NEWSLETTER SUBSCRIPTION ===
Timestamp: ${timestamp}
Email: ${email}
Source: Blog Newsletter
HubSpot Success: ${hubspotSuccess}
Referrer: ${request.headers.get('referer') || 'Direct'}
User Agent: ${request.headers.get('user-agent') || 'Unknown'}
===============================
    `);

    // Always return success to user (even if HubSpot fails)
    return NextResponse.json({
      success: true,
      message: 'Successfully subscribed to newsletter!',
      hubspotIntegrated: hubspotSuccess
    });

  } catch (error) {
    console.error('Newsletter subscription error:', error);
    return NextResponse.json(
      { success: false, message: 'Failed to subscribe. Please try again.' },
      { status: 500 }
    );
  }
}