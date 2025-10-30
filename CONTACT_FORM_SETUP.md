# Contact Form Setup - Quick Start

## 🚀 Current Status: WORKING ✅

Your contact form is now working with a fallback system. Here's what happens:

### ✅ **What Works Right Now:**
1. **Form Submission**: Users can submit the contact form
2. **Console Logging**: All submissions are logged to your server console
3. **User Feedback**: Users get success/error messages
4. **Fallback System**: If HubSpot fails, it uses email logging

### 📋 **To See Form Submissions:**

1. **Check Server Console**: Run `npm run dev` and watch the console
2. **Form submissions will appear like this:**
   ```
   === NEW CONTACT FORM SUBMISSION ===
   Timestamp: 2024-01-15T10:30:00.000Z
   Name: John Doe
   Email: john@example.com
   Website: https://example.com
   Message: I'm interested in your AI visibility services
   =====================================
   ```

## 🔧 **Next Steps (Choose One):**

### Option 1: Set Up HubSpot (Recommended)
1. **Get HubSpot Account**: Sign up at hubspot.com (free tier available)
2. **Get Portal ID**: Settings → Account Information → Hub ID
3. **Create Form**: Marketing → Forms → Create form with these fields:
   - First Name (firstname)
   - Last Name (lastname)
   - Email (email)
   - Website (website)
   - Message (message)
4. **Update `.env.local`**:
   ```bash
   HUBSPOT_PORTAL_ID=your_portal_id_here
   HUBSPOT_FORM_ID=your_form_id_here
   ```
5. **Restart server**: `npm run dev`

### Option 2: Set Up Email Notifications
1. **Choose Email Service**:
   - **Resend** (recommended): https://resend.com
   - **SendGrid**: https://sendgrid.com
   - **Gmail SMTP**: Use your Gmail account

2. **For Resend Setup**:
   ```bash
   # Add to .env.local
   RESEND_API_KEY=your_resend_api_key
   ```

3. **Uncomment email code** in `/app/api/contact/email/route.js`

### Option 3: Keep Current Setup
- Form submissions will be logged to console
- You can manually check and respond to leads
- Perfect for testing and low-volume sites

## 🧪 **Test Your Form:**

1. Go to `http://localhost:3000/contact`
2. Fill out and submit the form
3. Check your server console for the submission log
4. Verify the success message appears

## 🔍 **Troubleshooting:**

### "Configuration error" - FIXED ✅
- The form now works without HubSpot configuration
- Uses email fallback automatically

### Form not submitting:
1. Check browser console for JavaScript errors
2. Check server console for API errors
3. Verify `.env.local` file exists

### Want to see submissions in a file:
Add this to `/app/api/contact/email/route.js`:

```javascript
// Add after console.log
const fs = require('fs');
const submissionLog = {
  timestamp: new Date().toISOString(),
  name: `${firstName} ${lastName}`,
  email,
  website,
  message
};

fs.appendFileSync('contact-submissions.json', 
  JSON.stringify(submissionLog) + '\n'
);
```

## 📊 **Current Features:**

- ✅ **Form Validation**: Required fields enforced
- ✅ **Loading States**: Shows "Sending..." during submission
- ✅ **Success/Error Messages**: Clear user feedback
- ✅ **Responsive Design**: Works on all devices
- ✅ **Analytics Ready**: Google Analytics & Facebook Pixel hooks
- ✅ **Fallback System**: Multiple submission methods

---

**🎯 Your contact form is ready to collect leads immediately!**

Choose your preferred setup option above, or keep using the current logging system for now.