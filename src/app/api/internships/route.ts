import { NextResponse } from 'next/server';
import { appendInternshipApplication } from '@/lib/googleSheets';
import {
  NOT_DELIVERED_MESSAGE,
  escapeHtml,
  receiptAttachment,
  saveReceiptPrivately,
  sendEmail,
} from '@/lib/submissions';

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const {
      internshipType = 'Unpaid',
      name,
      email,
      phone,
      city,
      education,
      portfolioUrl,
      resumeUrl,
      trackId,
      trackTitle,
      category,
      experienceLevel,
      availability,
      motivation,
      monthlyFee,
      fee,
      duration,
      transactionId,
      screenshotBase64,
      screenshotName,
    } = body;

    if (!name || !email || !phone || !portfolioUrl || !trackTitle) {
      return NextResponse.json(
        { success: false, message: 'Please fill in all required fields (Name, Email, Phone, Portfolio, Track).' },
        { status: 400 }
      );
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return NextResponse.json(
        { success: false, message: 'Please provide a valid email address.' },
        { status: 400 }
      );
    }

    const isPaid = internshipType === 'Paid';
    const applicationId = isPaid
      ? `ARVX-PAID-2026-${Math.floor(1000 + Math.random() * 9000)}`
      : `ARVX-UNP-2026-${Math.floor(1000 + Math.random() * 9000)}`;

    if (isPaid) saveReceiptPrivately(applicationId, screenshotBase64);

    // Append to Google Sheets ("Internship Applications" tab in the shared spreadsheet)
    const sheetResult = await appendInternshipApplication({
      applicationId,
      internshipType,
      name,
      email,
      phone,
      city: city || 'Not specified',
      education: education || 'Not specified',
      trackTitle,
      trackId: trackId || 'general',
      category: category || 'Tech',
      portfolioUrl,
      resumeUrl: resumeUrl || 'Not provided',
      experienceLevel: experienceLevel || 'Student / Intermediate Projects',
      availability: availability || 'Immediate',
      motivation: motivation || '',
      fee: isPaid ? (monthlyFee || 'Rs. 5,000 / Month') : 'Free (Merit-Based)',
      duration: duration || '3 Months',
      transactionId: transactionId || 'N/A',
      screenshotUrl: isPaid ? 'Attached in system' : '',
      screenshotBase64: screenshotBase64 || '',
      screenshotName: screenshotName || `${applicationId}-receipt.png`,
      status: isPaid ? 'Pending Payment Verification' : 'Under Portfolio Review',
    });

    // Optional email notification if Resend is configured
    const apiKey = process.env.RESEND_API_KEY;
    let emailed = false;
    const receiver = process.env.CONTACT_RECEIVER_EMAIL || 'info@aravextechstudio.com';
    if (apiKey) {
      try {
        emailed = await sendEmail({
            attachments: isPaid ? receiptAttachment(applicationId, screenshotBase64) : undefined,
            from: 'ARAVEX Talent Accelerator <info@aravextechstudio.com>',
            to: [receiver],
            subject: `New [${internshipType.toUpperCase()}] Application: ${name} — ${trackTitle} (${applicationId})`,
            html: `
              <h2>ARAVEX Talent Accelerator Application [${internshipType.toUpperCase()}]</h2>
              <p><strong>Application ID:</strong> ${applicationId}</p>
              <p><strong>Track Type:</strong> ${isPaid ? 'Paid Internship (3 Months, Rs. 5,000/mo)' : 'Unpaid Merit Track'}</p>
              <p><strong>Candidate Name:</strong> ${escapeHtml(name)}</p>
              <p><strong>Email:</strong> ${escapeHtml(email)}</p>
              <p><strong>Phone / WhatsApp:</strong> ${escapeHtml(phone)}</p>
              <p><strong>Track:</strong> ${escapeHtml(trackTitle)}</p>
              <p><strong>City:</strong> ${escapeHtml(city || 'N/A')}</p>
              <p><strong>Education:</strong> ${escapeHtml(education || 'N/A')}</p>
              <p><strong>Portfolio / GitHub:</strong> <a href="${escapeHtml(portfolioUrl)}">${escapeHtml(portfolioUrl)}</a></p>
              ${resumeUrl ? `<p><strong>Resume URL:</strong> <a href="${escapeHtml(resumeUrl)}">${escapeHtml(resumeUrl)}</a></p>` : ''}
              ${
                isPaid
                  ? `
                  <h3>Payment Verification Details:</h3>
                  <p><strong>Monthly Fee:</strong> Rs. 5,000 / Month</p>
                  <p><strong>Duration:</strong> 3 Months Cohort</p>
                  <p><strong>Transaction Ref ID:</strong> ${escapeHtml(transactionId || 'Pending')}</p>
                  <p><strong>Receipt:</strong> attached to this email</p>
                `
                  : ''
              }
              <p><strong>Motivation Statement:</strong> ${escapeHtml(motivation || 'N/A')}</p>
            `,
        });
      } catch (emailErr) {
        console.error('[Internship API] Resend email dispatch failed:', emailErr);
      }
    }

    if (!sheetResult.success && !emailed) {
      return NextResponse.json({ success: false, message: NOT_DELIVERED_MESSAGE }, { status: 502 });
    }

    return NextResponse.json(
      {
        success: true,
        applicationId,
        internshipType,
        message: isPaid
          ? 'Your Paid Internship application and payment receipt have been recorded. Our admissions team will verify your transaction and issue your credentials within 24 hours.'
          : 'Your Unpaid Internship application has been submitted for merit portfolio review.',
      },
      { status: 200 }
    );
  } catch (error) {
    console.error('Internship application error:', error);
    return NextResponse.json(
      { success: false, message: NOT_DELIVERED_MESSAGE },
      { status: 500 }
    );
  }
}
