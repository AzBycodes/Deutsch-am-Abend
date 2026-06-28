# EmailJS Setup Guide — Deutsch am Abend

This website is ready to send course registration emails via EmailJS, a simple email service that requires no backend server.

## Quick Setup (10 minutes)

### Step 1: Create an EmailJS Account
1. Go to **emailjs.com**
2. Sign up (free account)
3. Verify your email

### Step 2: Connect Your Gmail
1. In the EmailJS dashboard, go to **Email Services**
2. Click **Add Service**
3. Select **Gmail**
4. Click **Connect Gmail Account**
5. Sign in with **info.deutschamabend@gmail.com**
6. Authorize EmailJS
7. **Copy your Service ID** (looks like `service_abc123def456`)

### Step 3: Create an Email Template
1. Go to **Email Templates**
2. Click **Create New Template**
3. Fill in:
   - **Template Name:** `deutsch_am_abend_registration`
   - **To Email:** `{{user_email}}`
   - **From Name:** `Deutsch am Abend`
   - **Subject:** `Course Registration: {{course}} — {{firstname}} {{lastname}}`

4. In the **HTML Content** section, paste this template:

```html
<html>
<body style="font-family: Arial, sans-serif; color: #333; line-height: 1.6; max-width: 600px; margin: 0 auto;">
  <h2 style="color: #2D5016;">New Course Registration</h2>
  
  <p><strong>Name:</strong> {{firstname}} {{lastname}}</p>
  <p><strong>Email:</strong> {{user_email}}</p>
  <p><strong>Phone:</strong> {{phone}}</p>
  <p><strong>Date of Birth:</strong> {{dob}}</p>

  <h3 style="color: #2D5016; margin-top: 24px;">Address</h3>
  <p>{{street}} {{housenumber}}, {{postalcode}} {{city}}, {{country}}</p>
  
  <h3 style="color: #2D5016; margin-top: 24px;">Course Information</h3>
  <p><strong>Course Selected:</strong> {{course}}</p>
  <p><strong>Prior German Level:</strong> {{priorlevel}}</p>
  <p><strong>Preferred Schedule:</strong> {{schedule}}</p>
  
  <h3 style="color: #2D5016;">Goals & Questions</h3>
  <p>{{goals}}</p>

  <p><strong>Agreed to Terms &amp; Conditions:</strong> {{terms_agreed}}</p>
  
  <hr style="margin: 24px 0; border: none; border-top: 1px solid #e0e0e0;">
  <p style="font-size: 12px; color: #999;"><em>Sent via the Deutsch am Abend website registration form.</em></p>
</body>
</html>
```

5. Click **Save**
6. **Copy your Template ID** (looks like `template_abc123def456`)

### Step 4: Get Your Public Key
1. Go to **Account** (top right menu)
2. Find **Public Key** section
3. **Copy it** (usually starts with a letter, e.g., `abc123xyz...`)

### Step 5: Update the Website
1. Open `assets/emailjs.js` in a text editor — this powers the registration form
2. Find these lines at the top:

```javascript
const EMAILJS_PUBLIC_KEY = 'xxxxx';
const EMAILJS_SERVICE_ID = 'service_xxxxx';
const EMAILJS_TEMPLATE_ID = 'template_xxxxx';
```

3. Replace the `xxxxx` placeholders with your actual credentials:

```javascript
const EMAILJS_PUBLIC_KEY = 'YOUR_PUBLIC_KEY_HERE';
const EMAILJS_SERVICE_ID = 'service_YOUR_SERVICE_ID';
const EMAILJS_TEMPLATE_ID = 'template_YOUR_TEMPLATE_ID';
```

4. Save the file

### Step 6: Test the Form
1. Open `registration.html` in your browser
2. Fill in the form with test data
3. Click "Submit registration"
4. Check your Gmail inbox — you should receive the test registration

**Done!** Your registration form is now live and will send emails to `info.deutschamabend@gmail.com`.

---

## Setting up the Donation form

The Donate page (`donate.html`) has its own form and its own setup file: `assets/donation.js`. It uses the **same EmailJS account** (Public Key and Service ID) as the registration form, but needs a **separate Template ID**, since the donation form collects different fields (amount, frequency, message) than the registration form (course, schedule, etc.).

1. Open `assets/donation.js` in a text editor
2. Paste the **same** Public Key and Service ID you already used in `assets/emailjs.js`
3. In your EmailJS dashboard, create a **new** template (see the comment block at the top of `assets/donation.js` for the exact fields and HTML to use)
4. Paste the new Template ID into `assets/donation.js`
5. Test by filling out the donation form on `donate.html` and submitting

The donation amount buttons, slider, and one-time/monthly toggle all work automatically — no setup needed for those, only the email sending step above.

---

## Important Notes

- **Free EmailJS accounts** allow up to 200 emails/month, which is plenty for a course registration system
- **Credentials are secure**: Your Public Key is safe to include in client-side code (EmailJS handles authentication server-side)
- **No backend needed**: This works entirely in the browser
- **Template variables** (`{{firstname}}`, `{{course}}`, etc.) automatically populate from the form fields
- The form will NOT submit if credentials aren't configured — you'll see an error message prompting you to add them

---

**Questions?** Email info.deutschamabend@gmail.com
