/**
 * EMAILJS SETUP INSTRUCTIONS FOR DEUTSCH AM ABEND
 * ================================================
 * 
 * STEP 1: Sign up at emailjs.com (free account)
 * STEP 2: Go to Email Services → Add Service (Gmail)
 *         - Connect your Gmail account (info.deutschamabend@gmail.com)
 *         - Service ID will be generated (e.g., service_xxxxx)
 * 
 * STEP 3: Go to Email Templates → Create Template
 *         - Template Name: "deutsch_am_abend_registration"
 *         - To Email: {{user_email}}
 *         - Subject: Course Registration: {{course}} — {{firstname}} {{lastname}}
 *         - HTML Content (copy-paste below):
 * 
 *    <html>
 *    <body style="font-family: Arial, sans-serif; color: #333; line-height: 1.6;">
 *      <h2>New Course Registration</h2>
 *      <p><strong>Name:</strong> {{firstname}} {{lastname}}</p>
 *      <p><strong>Email:</strong> {{user_email}}</p>
 *      <p><strong>Phone:</strong> {{phone}}</p>
 *      <p><strong>Date of Birth:</strong> {{dob}}</p>
 *      <p><strong>Address:</strong> {{street}} {{housenumber}}, {{postalcode}} {{city}}, {{country}}</p>
 *      <p><strong>Course Selected:</strong> {{course}}</p>
 *      <p><strong>Prior German Level:</strong> {{priorlevel}}</p>
 *      <p><strong>Preferred Schedule:</strong> {{schedule}}</p>
 *      <p><strong>Goals/Questions:</strong></p>
 *      <p>{{goals}}</p>
 *      <p><strong>Agreed to Terms &amp; Conditions:</strong> {{terms_agreed}}</p>
 *      <hr>
 *      <p><em>Sent via the Deutsch am Abend website registration form.</em></p>
 *    </body>
 *    </html>
 * 
 *         - Template ID will be generated (e.g., template_xxxxx)
 * 
 * STEP 4: Go to Account → Copy your Public Key (starts with a letter)
 * 
 * STEP 5: Paste your credentials below (replace the placeholder xxxxx values)
 */

// ===== PASTE YOUR EMAILJS CREDENTIALS HERE =====
const EMAILJS_PUBLIC_KEY = '2gmqT7hGWD_W4y83O';     // Your Public Key
const EMAILJS_SERVICE_ID = 'service_g4yj10u';  // Your Service ID (e.g., service_abc123def456)
const EMAILJS_TEMPLATE_ID = 'template_e1gx68f'; // Your Template ID (e.g., template_abc123def456)
// ============================================

// Initialize EmailJS with your Public Key
if (EMAILJS_PUBLIC_KEY !== 'xxxxx') {
  emailjs.init(EMAILJS_PUBLIC_KEY);
}

document.addEventListener('DOMContentLoaded', function () {
  var form = document.getElementById('reg-form');
  if (!form) return;

  form.addEventListener('submit', function (e) {
    e.preventDefault();

    // Validate form
    if (!form.checkValidity()) {
      form.reportValidity();
      return;
    }

    // Show loading state
    var submitBtn = form.querySelector('button[type="submit"]');
    var originalText = submitBtn.textContent;
    submitBtn.disabled = true;
    submitBtn.textContent = 'Sending...';

    // Collect form data
    var formData = new FormData(form);
    var templateParams = {
      firstname: formData.get('firstname') || '',
      lastname: formData.get('lastname') || '',
      user_email: formData.get('email') || '',
      phone: formData.get('phone') || '',
      dob: formData.get('dob') || '',
      street: formData.get('street') || '',
      housenumber: formData.get('housenumber') || '',
      city: formData.get('city') || '',
      postalcode: formData.get('postalcode') || '',
      country: formData.get('country') || '',
      course: formData.get('course') || '',
      priorlevel: formData.get('priorlevel') || '',
      schedule: formData.get('schedule') || 'No preference',
      goals: formData.get('goals') || '',
      terms_agreed: formData.get('terms') ? 'Yes' : 'No'
    };

    // Check credentials are configured
    if (EMAILJS_PUBLIC_KEY === 'xxxxx' || EMAILJS_SERVICE_ID === 'service_xxxxx' || EMAILJS_TEMPLATE_ID === 'template_xxxxx') {
      showFormStatus('error', 'Email service not configured. Please add your EmailJS credentials to assets/emailjs.js');
      submitBtn.disabled = false;
      submitBtn.textContent = originalText;
      return;
    }

    // Send via EmailJS
    emailjs.send(EMAILJS_SERVICE_ID, EMAILJS_TEMPLATE_ID, templateParams)
      .then(function (response) {
        showFormStatus('success', 'Registration sent! We\'ll reply shortly at ' + templateParams.user_email);
        form.reset();
        submitBtn.disabled = false;
        submitBtn.textContent = originalText;
      })
      .catch(function (error) {
        showFormStatus('error', 'Error sending registration. Please try again or contact info.deutschamabend@gmail.com');
        console.error('EmailJS error:', error);
        submitBtn.disabled = false;
        submitBtn.textContent = originalText;
      });
  });
});

// Helper function to show status message
function showFormStatus(type, message) {
  var existingStatus = document.querySelector('.form-status');
  if (existingStatus) {
    existingStatus.remove();
  }

  var statusEl = document.createElement('div');
  statusEl.className = 'form-status ' + type;
  statusEl.textContent = message;

  var form = document.getElementById('reg-form');
  form.parentNode.insertBefore(statusEl, form);
  statusEl.scrollIntoView({ behavior: 'smooth', block: 'center' });
}

// Pre-select course from query param if present
(function () {
  var params = new URLSearchParams(window.location.search);
  var courseParam = params.get('course');
  if (courseParam) {
    var courseMap = {
      'A1': 'A1 — Beginner',
      'A2': 'A2 — Elementary',
      'B1': 'B1 — Intermediate',
      'B2': 'B2 — Upper Intermediate',
      'Exam-Prep': 'Goethe-Zertifikat Exam Prep'
    };
    var targetValue = courseMap[courseParam];
    if (targetValue) {
      var radio = document.querySelector('input[name="course"][value="' + targetValue + '"]');
      if (radio) {
        radio.checked = true;
      }
    }
  }
})();
