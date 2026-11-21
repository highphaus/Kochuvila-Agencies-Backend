/**
 * ===================================================================
 * KOCHUVILA AGENCIES - HIGH-RELIABILITY OTP & MAILER WEB APP
 * Google Apps Script (Code.gs)
 * ===================================================================
 * 
 * SETUP INSTRUCTIONS:
 * 1. Open https://script.google.com/
 * 2. Log in with your business Gmail account (kochuvilapgd1141@gmail.com)
 * 3. Create a "New Project" and rename it to "Kochuvila Agencies Mailer"
 * 4. Replace any existing code in Code.gs with this exact script
 * 5. Click "Deploy" > "New deployment"
 *    - Select type: "Web app"
 *    - Description: "Kochuvila OTP & Mailer v1"
 *    - Execute as: "Me (kochuvilapgd1141@gmail.com)"  <-- IMPORTANT
 *    - Who has access: "Anyone"  <-- CRITICAL for backend API access
 * 6. Click "Deploy", authorize permissions when prompted.
 * 7. Copy the "Web app URL" (ends with /exec) and paste it into backend/.env
 *    under GOOGLE_SCRIPT_OTP_URL
 */

// 1. Health check endpoint (Visit in browser to verify deployment)
function doGet(e) {
  return ContentService.createTextOutput(
    JSON.stringify({
      status: 'active',
      service: 'Kochuvila Agencies Mailer Web App',
      version: '1.0.0',
      timestamp: new Date().toISOString()
    })
  ).setMimeType(ContentService.MimeType.JSON);
}

// 2. Main POST endpoint for sending OTP and transactional emails
function doPost(e) {
  try {
    // Parse incoming payload (JSON with fallback to form parameters)
    var data = {};
    if (e && e.postData && e.postData.contents) {
      try {
        data = JSON.parse(e.postData.contents);
      } catch (parseErr) {
        data = e.parameter || {};
      }
    } else if (e && e.parameter) {
      data = e.parameter;
    }

    // Extract recipient email (supports 'to', 'email', or 'recipient')
    var to = data.to || data.email || data.recipient;
    if (!to || typeof to !== 'string' || to.trim() === '') {
      return createJsonResponse({
        success: false,
        error: 'Missing recipient email address ("to" or "email")'
      });
    }
    to = to.trim();

    // Extract OTP & purpose
    var otp = data.otp || data.code || '';
    var purpose = (data.purpose || 'login').toLowerCase();
    var isRecovery = purpose === 'recovery' || purpose === 'reset';

    // Subject line
    var subject = data.subject;
    if (!subject) {
      if (otp) {
        subject = isRecovery
          ? 'Your Kochuvila Agencies password reset code is ' + otp
          : 'Your Kochuvila Agencies verification code is ' + otp;
      } else {
        subject = 'Kochuvila Agencies Notification';
      }
    }

    // Plain text body fallback
    var textBody = data.text || data.body || data.message;
    if (!textBody && otp) {
      textBody = isRecovery
        ? 'Your Kochuvila Agencies password reset code is: ' + otp + '. Valid for 10 minutes.'
        : 'Your Kochuvila Agencies verification code is: ' + otp + '. Valid for 10 minutes.';
    }

    // Generate HTML body (custom HTML or Kochuvila branded template)
    var htmlBody = data.html || data.htmlBody;
    if (!htmlBody && otp) {
      htmlBody = renderKochuvilaOtpHtml(otp, isRecovery, to);
    } else if (!htmlBody) {
      htmlBody = '<div style="font-family: sans-serif; padding: 20px; color: #1e293b;">' + 
                 (textBody ? textBody.replace(/\n/g, '<br>') : '') + 
                 '</div>';
    }

    // Send email using GmailApp
    GmailApp.sendEmail(to, subject, textBody || '', {
      htmlBody: htmlBody,
      name: 'Kochuvila Agencies',
      replyTo: 'kochuvilapgd1141@gmail.com'
    });

    Logger.log('Successfully dispatched email to: ' + to);

    return createJsonResponse({
      success: true,
      recipient: to,
      provider: 'google-apps-script',
      timestamp: new Date().toISOString()
    });

  } catch (err) {
    Logger.log('Error in doPost: ' + err.toString());
    return createJsonResponse({
      success: false,
      error: err.toString()
    });
  }
}

/**
 * Branded Responsive HTML Template for Kochuvila Agencies OTP
 */
function renderKochuvilaOtpHtml(otp, isRecovery, recipientEmail) {
  var actionText = isRecovery
    ? 'We received a request to reset your password. Use the verification code below to set a new password:'
    : 'Use the one-time verification code below to verify your email and sign in to your Kochuvila Agencies account:';

  return '<!DOCTYPE html PUBLIC "-//W3C//DTD XHTML 1.0 Transitional//EN" "http://www.w3.org/TR/xhtml1/DTD/xhtml1-transitional.dtd">' +
    '<html xmlns="http://www.w3.org/1999/xhtml" lang="en">' +
    '<head>' +
      '<meta http-equiv="Content-Type" content="text/html; charset=UTF-8" />' +
      '<meta name="viewport" content="width=device-width, initial-scale=1.0" />' +
      '<title>Kochuvila Agencies Verification Code</title>' +
    '</head>' +
    '<body style="margin: 0; padding: 24px 0; background-color: #f1f5f9; font-family: -apple-system, BlinkMacSystemFont, \'Segoe UI\', Roboto, Helvetica, Arial, sans-serif; color: #1e293b;">' +
      '<table align="center" border="0" cellpadding="0" cellspacing="0" width="100%" style="max-width: 560px; margin: 0 auto; background-color: #ffffff; border-radius: 12px; border: 1px solid #e2e8f0; overflow: hidden; box-shadow: 0 4px 14px rgba(0,0,0,0.03);">' +
        
        '<!-- Showroom Header -->' +
        '<tr>' +
          '<td align="center" style="background-color: #06121e; padding: 26px 20px; text-align: center;">' +
            '<div style="font-size: 22px; font-weight: 800; color: #ffffff; letter-spacing: 0.5px; font-family: -apple-system, BlinkMacSystemFont, \'Segoe UI\', Roboto, sans-serif;">' +
              'KOCHUVILA AGENCIES' +
            '</div>' +
            '<div style="font-size: 12px; color: #93c5fd; margin-top: 4px; font-weight: 500;">' +
              'Home Appliances &amp; Teakwood Furniture &bull; Kerala' +
            '</div>' +
          '</td>' +
        '</tr>' +

        '<!-- Content -->' +
        '<tr>' +
          '<td style="padding: 32px 28px; line-height: 1.6; font-size: 14px; color: #334155;">' +
            '<p style="margin: 0 0 16px 0; font-size: 15px; font-weight: 600; color: #0f172a;">Hello,</p>' +
            '<p style="margin: 0 0 20px 0; font-size: 14px; color: #334155; line-height: 1.6;">' + actionText + '</p>' +

            '<!-- OTP Code Box -->' +
            '<table align="center" border="0" cellpadding="0" cellspacing="0" style="margin: 24px auto;">' +
              '<tr>' +
                '<td align="center" style="background-color: #f0f7ff; border: 1.5px solid #0097F3; border-radius: 12px; padding: 18px 36px; text-align: center;">' +
                  '<div style="font-size: 11px; font-weight: 700; color: #017ed0; text-transform: uppercase; letter-spacing: 1.5px; margin-bottom: 6px;">' +
                    'One-Time Code' +
                  '</div>' +
                  '<div style="font-family: -apple-system, BlinkMacSystemFont, \'Courier New\', Courier, monospace; font-size: 34px; font-weight: 800; letter-spacing: 8px; color: #06121e; line-height: 1; padding: 4px 0;">' +
                    otp +
                  '</div>' +
                '</td>' +
              '</tr>' +
            '</table>' +

            '<div style="background-color: #f8fafc; border: 1px solid #e2e8f0; border-radius: 8px; padding: 12px 16px; margin: 20px 0;">' +
              '<p style="color: #475569; font-size: 12px; margin: 0; line-height: 1.5;">' +
                'This code expires in <strong>10 minutes</strong>. For your security, do not share this code with anyone.' +
              '</p>' +
            '</div>' +

            '<p style="color: #94a3b8; font-size: 12px; margin: 16px 0 0 0;">' +
              'If you did not request this verification code, you can safely disregard this message.' +
            '</p>' +
          '</td>' +
        '</tr>' +

        '<!-- Footer -->' +
        '<tr>' +
          '<td style="background-color: #f8fafc; border-top: 1px solid #e2e8f0; padding: 22px 24px; text-align: center; font-size: 11px; color: #64748b; line-height: 1.6;">' +
            '<p style="margin: 0 0 3px 0; font-weight: 700; color: #334155;">Kochuvila Agencies</p>' +
            '<p style="margin: 0 0 3px 0;">Near Pangode Junction, Trivandrum 695609 | Kallara 695608, Kerala, India</p>' +
            '<p style="margin: 0 0 8px 0;">Helpline: +91 97451 11141 | Support: kochuvilapgd1141@gmail.com</p>' +
            '<p style="margin: 0; color: #94a3b8; font-size: 10px;">' +
              'This is an automated account security notification sent to ' + recipientEmail + '.' +
            '</p>' +
          '</td>' +
        '</tr>' +

      '</table>' +
    '</body>' +
    '</html>';
}

/**
 * Standardized JSON response helper
 */
function createJsonResponse(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj))
    .setMimeType(ContentService.MimeType.JSON);
}
