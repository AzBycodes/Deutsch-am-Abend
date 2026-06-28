/**
 * EMAILJS SETUP FOR THE DONATION FORM
 * =====================================
 * This donation form can use the SAME EmailJS account as the registration
 * form, but needs its own Template ID since the fields are different
 * (amount, frequency, message vs. course details).
 *
 * STEP 1: If you haven't already, sign up at emailjs.com and connect your
 *         Gmail account. See EMAILJS_SETUP.md for the full walkthrough.
 *         You'll already have a Public Key and Service ID from setting up
 *         the registration form — reuse the same two values below.
 *
 * STEP 2: Go to Email Templates → Create Template
 *         - Template Name: "deutsch_am_abend_donation"
 *         - To Email: {{donor_email}}
 *         - Subject: Donation Enquiry: {{donation_frequency}} ₱{{donation_amount}} — {{donor_name}}
 *         - HTML Content:
 *
 *    <html>
 *    <body style="font-family: Arial, sans-serif; color: #333; line-height: 1.6;">
 *      <h2>New Donation Enquiry</h2>
 *      <p><strong>Name:</strong> {{donor_name}}</p>
 *      <p><strong>Email:</strong> {{donor_email}}</p>
 *      <p><strong>Amount:</strong> ₱{{donation_amount}}</p>
 *      <p><strong>Frequency:</strong> {{donation_frequency}}</p>
 *      <p><strong>Wants tax receipt:</strong> {{donor_receipt}}</p>
 *      <p><strong>Message:</strong></p>
 *      <p>{{donor_message}}</p>
 *      <hr>
 *      <p><em>Sent via the Deutsch am Abend website donation form.</em></p>
 *    </body>
 *    </html>
 *
 *         - Template ID will be generated (e.g., template_xxxxx)
 *
 * STEP 3: Paste all three values below. The Public Key and Service ID
 *         are the same ones you entered in assets/emailjs.js — copy them
 *         here too (this file runs independently on the donate page).
 */

// ===== PASTE YOUR EMAILJS CREDENTIALS HERE =====
const DONATION_PUBLIC_KEY = 'xxxxx';        // Same Public Key as assets/emailjs.js
const DONATION_SERVICE_ID = 'service_xxxxx'; // Same Service ID as assets/emailjs.js
const DONATION_TEMPLATE_ID = 'template_xxxxx'; // A NEW Template ID just for donations
// ===================================================

document.addEventListener('DOMContentLoaded', function () {

  // ---------- Amount selection (preset buttons + slider) ----------
  var amountButtons = document.querySelectorAll('.amount-btn');
  var slider = document.getElementById('amount-slider');
  var totalAmountEl = document.getElementById('total-amount');
  var totalLabelEl = document.getElementById('total-label');
  var amountField = document.getElementById('donation-amount-field');
  var freqField = document.getElementById('donation-freq-field');
  var freqButtons = document.querySelectorAll('.freq-toggle button');

  var currentFreq = 'One-time';

  function formatPeso(amount) {
    return '₱' + Number(amount).toLocaleString('en-PH');
  }

  function setAmount(amount, fromSlider) {
    if (totalAmountEl) totalAmountEl.textContent = formatPeso(amount);
    if (amountField) amountField.value = amount;
    if (!fromSlider && slider) slider.value = amount;

    amountButtons.forEach(function (btn) {
      var btnAmount = parseInt(btn.getAttribute('data-amount'), 10);
      btn.classList.toggle('active', btnAmount === Number(amount));
    });
  }

  amountButtons.forEach(function (btn) {
    btn.addEventListener('click', function () {
      var amount = btn.getAttribute('data-amount');
      setAmount(amount, false);
    });
  });

  if (slider) {
    slider.addEventListener('input', function () {
      setAmount(slider.value, true);
    });
  }

  // ---------- Frequency toggle ----------
  freqButtons.forEach(function (btn) {
    btn.addEventListener('click', function () {
      freqButtons.forEach(function (b) { b.classList.remove('active'); });
      btn.classList.add('active');
      var freq = btn.getAttribute('data-freq');
      currentFreq = freq === 'monthly' ? 'Monthly' : 'One-time';
      if (freqField) freqField.value = currentFreq;
      if (totalLabelEl) totalLabelEl.textContent = currentFreq === 'Monthly' ? 'Monthly donation' : 'One-time donation';
    });
  });

  // ---------- Copy-to-clipboard for bank details ----------
  document.querySelectorAll('.copy-btn').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var targetId = btn.getAttribute('data-copy-target');
      var targetEl = document.getElementById(targetId);
      if (!targetEl) return;

      var text = targetEl.textContent.trim();
      navigator.clipboard.writeText(text).then(function () {
        var originalText = btn.textContent;
        btn.textContent = 'Copied!';
        btn.classList.add('copied');
        setTimeout(function () {
          btn.textContent = originalText;
          btn.classList.remove('copied');
        }, 1800);
      }).catch(function () {
        // Fallback for browsers without clipboard API permission
        var textarea = document.createElement('textarea');
        textarea.value = text;
        document.body.appendChild(textarea);
        textarea.select();
        try { document.execCommand('copy'); } catch (e) {}
        document.body.removeChild(textarea);
        btn.textContent = 'Copied!';
        setTimeout(function () { btn.textContent = 'Copy'; }, 1800);
      });
    });
  });

  // ---------- Donation form submission via EmailJS ----------
  var form = document.getElementById('donation-form');
  if (!form) return;

  form.addEventListener('submit', function (e) {
    e.preventDefault();

    if (!form.checkValidity()) {
      form.reportValidity();
      return;
    }

    var submitBtn = form.querySelector('button[type="submit"]');
    var originalText = submitBtn.textContent;
    submitBtn.disabled = true;
    submitBtn.textContent = 'Sending...';

    var formData = new FormData(form);
    var templateParams = {
      donor_name: formData.get('donor_name') || '',
      donor_email: formData.get('donor_email') || '',
      donor_message: formData.get('donor_message') || '—',
      donation_amount: formData.get('donation_amount') || '',
      donation_frequency: formData.get('donation_frequency') || 'One-time',
      donor_receipt: formData.get('donor_receipt') ? 'Yes' : 'No'
    };

    // Check credentials are configured
    if (DONATION_PUBLIC_KEY === 'xxxxx' || DONATION_SERVICE_ID === 'service_xxxxx' || DONATION_TEMPLATE_ID === 'template_xxxxx') {
      showDonationStatus('error', 'Email service not configured. Please add your EmailJS credentials to assets/donation.js');
      submitBtn.disabled = false;
      submitBtn.textContent = originalText;
      return;
    }

    emailjs.init(DONATION_PUBLIC_KEY);

    emailjs.send(DONATION_SERVICE_ID, DONATION_TEMPLATE_ID, templateParams)
      .then(function () {
        showDonationStatus('success', 'Thank you! Your donation enquiry has been sent. We\'ll reply shortly at ' + templateParams.donor_email);
        form.reset();
        setAmount(1000, false);
        submitBtn.disabled = false;
        submitBtn.textContent = originalText;
      })
      .catch(function (error) {
        showDonationStatus('error', 'Error sending your enquiry. Please try again or email info.deutschamabend@gmail.com directly.');
        console.error('EmailJS error:', error);
        submitBtn.disabled = false;
        submitBtn.textContent = originalText;
      });
  });

  function showDonationStatus(type, message) {
    var existing = document.querySelector('.donate-widget .form-status');
    if (existing) existing.remove();

    var statusEl = document.createElement('div');
    statusEl.className = 'form-status ' + type;
    statusEl.style.marginBottom = '18px';
    statusEl.textContent = message;

    form.parentNode.insertBefore(statusEl, form);
    statusEl.scrollIntoView({ behavior: 'smooth', block: 'center' });
  }
});
