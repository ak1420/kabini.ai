# HubSpot Integration Setup Guide

This guide will help you connect your Kabini.ai contact form to HubSpot CRM.

## 🚀 Quick Setup Steps

### 1. Get Your HubSpot Portal ID

1. Log into your HubSpot account
2. Go to **Settings** (gear icon in top navigation)
3. In the left sidebar, go to **Account & Billing** → **Account Information**
4. Copy your **Hub ID** (this is your Portal ID)

### 2. Create a HubSpot Form

1. In HubSpot, go to **Marketing** → **Forms**
2. Click **Create form** → **Regular form**
3. Add these fields to match your contact form:
   - **First Name** (firstname)
   - **Last Name** (lastname) 
   - **Email** (email)
   - **Website** (website)
   - **Message** (message - create as "Multi-line text")
4. Save the form and copy the **Form ID** from the URL or form settings

### 3. Create HubSpot Private App (Optional but Recommended)

1. Go to **Settings** → **Integrations** → **Private Apps**
2. Click **Create a private app**
3. Give it a name like "Kabini.ai Website Integration"
4. In **Scopes**, select:
   - `crm.objects.contacts.write`
   - `crm.objects.contacts.read`
   - `forms`
5. Click **Create app** and copy the **Access Token**

### 4. Configure Environment Variables

Create a `.env.local` file in your project root:

```bash
# HubSpot Configuration
HUBSPOT_PORTAL_ID=your_portal_id_here
HUBSPOT_FORM_ID=your_form_id_here
HUBSPOT_ACCESS_TOKEN=your_access_token_here
```

Replace the placeholder values with your actual HubSpot credentials.

## 🔧 Advanced Configuration

### Custom Field Mapping

If you want to add more fields to your form, update the `hubspotData.fields` array in `/app/api/contact/hubspot/route.js`:

```javascript
{
  objectTypeId: "0-1",
  name: "company", // HubSpot field name
  value: formData.company // Your form field
}
```

### Lead Scoring and Automation

In HubSpot, you can set up:

1. **Lead Scoring**: Assign points for form submissions
2. **Workflows**: Automatically assign leads to sales reps
3. **Email Sequences**: Send follow-up emails
4. **Notifications**: Alert your team of new leads

### Form Analytics

The integration includes tracking for:
- Google Analytics events
- Facebook Pixel conversions
- HubSpot form analytics

## 🧪 Testing Your Integration

### 1. Test Form Submission

1. Fill out your contact form on `/contact`
2. Check HubSpot **Contacts** to see if the lead was created
3. Check HubSpot **Forms** to see submission data

### 2. Debug Issues

Check the browser console and server logs for errors:

```bash
npm run dev
# Submit the form and check console for errors
```

Common issues:
- **401 Unauthorized**: Check your access token
- **404 Not Found**: Verify Portal ID and Form ID
- **CORS errors**: Ensure HubSpot form allows external submissions

## 📊 HubSpot Dashboard Setup

### Create a Contact Form Dashboard

1. Go to **Reports** → **Dashboards**
2. Create a new dashboard called "Website Leads"
3. Add these reports:
   - **Form submissions over time**
   - **Lead source breakdown**
   - **Contact conversion rates**
   - **Recent form submissions**

### Set Up Lead Notifications

1. Go to **Settings** → **Notifications**
2. Enable **Form submissions**
3. Add team members who should be notified
4. Customize notification templates

## 🔒 Security Best Practices

### Environment Variables
- Never commit `.env.local` to version control
- Use different HubSpot accounts for development/production
- Rotate access tokens regularly

### Form Validation
The integration includes:
- Server-side validation
- Rate limiting (can be added)
- Spam protection (HubSpot built-in)

## 📈 Analytics Integration

### Google Analytics 4

Add to your contact form success handler:

```javascript
gtag('event', 'generate_lead', {
  currency: 'USD',
  value: 100, // Estimated lead value
  event_category: 'Contact Form'
});
```

### Facebook Pixel

```javascript
fbq('track', 'Lead', {
  content_name: 'Contact Form',
  content_category: 'Lead Generation'
});
```

## 🚨 Troubleshooting

### Common Error Messages

**"Configuration error"**
- Check that `HUBSPOT_PORTAL_ID` and `HUBSPOT_FORM_ID` are set

**"Both HubSpot APIs failed"**
- Verify your Portal ID and Form ID are correct
- Check if the form allows external submissions

**"Contact creation failed"**
- This is non-critical; the form submission still works
- Check your access token permissions

### Testing Checklist

- [ ] Environment variables are set correctly
- [ ] HubSpot form exists and is published
- [ ] Form fields match between website and HubSpot
- [ ] Access token has correct permissions
- [ ] Form submissions appear in HubSpot
- [ ] Email notifications are working

## 📞 Support

If you need help:

1. Check HubSpot's [Forms API documentation](https://developers.hubspot.com/docs/api/marketing/forms)
2. Review HubSpot's [troubleshooting guide](https://knowledge.hubspot.com/forms/troubleshoot-forms)
3. Contact HubSpot support for account-specific issues

---

**✅ Once configured, your contact form will automatically:**
- Create contacts in HubSpot CRM
- Track form submissions and analytics
- Enable automated follow-up workflows
- Provide detailed lead insights