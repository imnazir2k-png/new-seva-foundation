// lib/email.js
import nodemailer from 'nodemailer';

const transporter = nodemailer.createTransport({
  host: process.env.SMTP_HOST,
  port: process.env.SMTP_PORT,
  secure: true,
  auth: {
    user: process.env.SMTP_USER,
    pass: process.env.SMTP_PASS,
  },
});

export async function sendDonationReceipt(donorEmail, donationDetails) {
  const mailOptions = {
    from: '"New Seva Foundation" <donations@newseva.org>',
    to: donorEmail,
    subject: 'Thank you for your donation | New Seva Foundation',
    html: `
      <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
        <div style="background: linear-gradient(135deg, #10B981 0%, #059669 100%); padding: 40px; text-align: center; color: white;">
          <h1 style="margin: 0; font-size: 28px;">Thank You!</h1>
          <p style="font-size: 16px; opacity: 0.9;">Your donation is making a difference</p>
        </div>
        
        <div style="padding: 30px; background: white; border: 1px solid #e5e7eb;">
          <p>Dear ${donationDetails.donorName},</p>
          
          <p>Thank you for your generous donation of <strong>₹${donationDetails.amount}</strong> 
          to New Seva Foundation. Your support helps us continue our mission of serving humanity.</p>
          
          <div style="background: #f9fafb; padding: 20px; border-radius: 8px; margin: 20px 0;">
            <h3 style="color: #059669; margin-top: 0;">Donation Details</h3>
            <table style="width: 100%;">
              <tr>
                <td style="padding: 8px 0; color: #6b7280;">Donation ID:</td>
                <td style="padding: 8px 0; font-weight: bold;">${donationDetails.id}</td>
              </tr>
              <tr>
                <td style="padding: 8px 0; color: #6b7280;">Amount:</td>
                <td style="padding: 8px 0; font-weight: bold;">₹${donationDetails.amount}</td>
              </tr>
              <tr>
                <td style="padding: 8px 0; color: #6b7280;">Date:</td>
                <td style="padding: 8px 0; font-weight: bold;">${new Date(donationDetails.date).toLocaleDateString()}</td>
              </tr>
              <tr>
                <td style="padding: 8px 0; color: #6b7280;">Payment Method:</td>
                <td style="padding: 8px 0; font-weight: bold;">Online Payment</td>
              </tr>
            </table>
          </div>
          
          <p>Your contribution will be used for:</p>
          <ul>
            <li>Providing education to underprivileged children</li>
            <li>Healthcare services for rural communities</li>
            <li>Disaster relief and rehabilitation</li>
            <li>Women empowerment programs</li>
          </ul>
          
          <p>With gratitude,<br>
          <strong>The New Seva Foundation Team</strong></p>
          
          <hr style="border: none; border-top: 1px solid #e5e7eb; margin: 30px 0;">
          
          <p style="font-size: 12px; color: #6b7280; text-align: center;">
            This is an automated receipt for your donation. For 80G tax exemption certificate, 
            please contact us at donations@newseva.org
          </p>
        </div>
      </div>
    `,
  };

  return transporter.sendMail(mailOptions);
}

export async function sendVolunteerConfirmation(volunteerEmail, volunteerName) {
  // Similar template for volunteer confirmation
}

export async function sendContactNotification(adminEmail, contactMessage) {
  // Send notification to admin about new contact message
}