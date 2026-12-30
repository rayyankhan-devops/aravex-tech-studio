import { NextRequest, NextResponse } from 'next/server';
import { appendTrainingEnrollment } from '@/lib/googleSheets';
import {
  NOT_DELIVERED_MESSAGE,
  escapeHtml,
  receiptAttachment,
  saveReceiptPrivately,
  sendEmail,
} from '@/lib/submissions';

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const {
      fullName,
      email,
      phoneWhatsApp,
      courseId,
      courseTitle,
      courseFee,
      courseDuration,
      experienceLevel,
      transactionId,
      screenshotBase64,
      screenshotName,
    } = body;

    // Strict validation
    if (!fullName || !email || !phoneWhatsApp || !courseTitle) {
      return NextResponse.json(
        { error: 'Please provide full name, email, WhatsApp number, and course details.' },
        { status: 400 }
      );
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return NextResponse.json(
        { error: 'Please provide a valid email address.' },
        { status: 400 }
      );
    }

    const enrollmentId = `ARVX-TRN-2026-${Math.floor(1000 + Math.random() * 9000)}`;
    saveReceiptPrivately(enrollmentId, screenshotBase64);

    // Append to Google Sheets ("Training Enrollments" tab in the shared spreadsheet)
    const sheetResult = await appendTrainingEnrollment({
      enrollmentId,
      fullName,
      email,
      phoneWhatsApp,
      courseId: courseId || 'unknown',
      courseTitle,
      courseFee: courseFee || 'Not specified',
      courseDuration: courseDuration || '1 Month',
      experienceLevel: experienceLevel || 'Beginner',
      transactionId: transactionId || 'Pending Verification',
      screenshotUrl: 'Attached in system',
      screenshotBase64: screenshotBase64 || '',
      screenshotName: screenshotName || `${enrollmentId}-receipt.png`,
      status: 'Pending Verification',
    });

    // Optional email notification if Resend is configured
    const apiKey = process.env.RESEND_API_KEY;
    let emailed = false;
    const receiver = process.env.CONTACT_RECEIVER_EMAIL || 'info@aravextechstudio.com';
    if (apiKey) {
      try {
        emailed = await sendEmail({
            attachments: receiptAttachment(enrollmentId, screenshotBase64),
            from: 'ARAVEX Tech Studio <info@aravextechstudio.com>',
            to: [receiver],
            subject: `New Training Enrollment: ${fullName} — ${courseTitle} (${enrollmentId})`,
            html: `
              <h2>ARAVEX Training Enrollment & Payment Proof</h2>
              <p><strong>Registration ID:</strong> ${enrollmentId}</p>
              <p><strong>Candidate Name:</strong> ${escapeHtml(fullName)}</p>
              <p><strong>Email:</strong> ${escapeHtml(email)}</p>
              <p><strong>WhatsApp:</strong> ${escapeHtml(phoneWhatsApp)}</p>
              <p><strong>Course:</strong> ${escapeHtml(courseTitle)} (${escapeHtml(courseDuration)})</p>
              <p><strong>Fee:</strong> ${escapeHtml(courseFee)}</p>
              <p><strong>Experience Level:</strong> ${escapeHtml(experienceLevel)}</p>
              <p><strong>Transaction / Ref ID:</strong> ${escapeHtml(transactionId || 'None provided')}</p>
              <p><strong>Receipt:</strong> attached to this email</p>
            `,
        });
      } catch (emailErr) {
        console.error('[Training API] Resend email dispatch failed:', emailErr);
      }
    }

    if (!sheetResult.success && !emailed) {
      return NextResponse.json({ error: NOT_DELIVERED_MESSAGE }, { status: 502 });
    }

    return NextResponse.json({
      success: true,
      enrollmentId,
      message: 'Enrollment submitted successfully.',
    });
  } catch (err) {
    console.error('[Training API] Error processing enrollment:', err);
    return NextResponse.json(
      { error: NOT_DELIVERED_MESSAGE },
      { status: 500 }
    );
  }
}
