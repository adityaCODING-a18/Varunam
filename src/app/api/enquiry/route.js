import { NextResponse } from 'next/server';
import nodemailer from 'nodemailer';

const admissionsEmail = 'varunamforvictory@gmail.com';
const validClasses = new Set([
  'Class 6',
  'Class 7',
  'Class 8',
  'Class 9',
  'Class 10',
  'Class 11',
  'Class 12',
]);

export async function POST(request) {
  let enquiry;
  try {
    enquiry = await request.json();
  } catch {
    return NextResponse.json(
      { success: false, message: 'Please submit a valid enquiry.' },
      { status: 400 },
    );
  }

  if (!enquiry || typeof enquiry !== 'object' || Array.isArray(enquiry)) {
    return NextResponse.json(
      { success: false, message: 'Please submit a valid enquiry.' },
      { status: 400 },
    );
  }

  const parentName =
    typeof enquiry.parentName === 'string' ? enquiry.parentName.trim() : '';
  const parentPhone =
    typeof enquiry.parentPhone === 'string'
      ? enquiry.parentPhone.replace(/[\s-]/g, '')
      : '';
  const studentClass =
    typeof enquiry.studentClass === 'string' ? enquiry.studentClass : '';
  const requestType =
    typeof enquiry.requestType === 'string' ? enquiry.requestType : '';
  const email =
    typeof enquiry.email === 'string' ? enquiry.email.trim() : '';
  const message =
    typeof enquiry.message === 'string' ? enquiry.message.trim() : '';

  if (
    parentName.length < 2 ||
    parentName.length > 100 ||
    /[\r\n\u0000-\u001f]/.test(parentName) ||
    !/^[6-9]\d{9}$/.test(parentPhone) ||
    !validClasses.has(studentClass) ||
    !['demo', 'counselling'].includes(requestType) ||
    (email && (email.length > 254 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email))) ||
    message.length > 3000
  ) {
    return NextResponse.json(
      { success: false, message: 'Please check the enquiry details and try again.' },
      { status: 400 },
    );
  }

  const gmailUser = process.env.GMAIL_USER;
  const gmailAppPassword = process.env.GMAIL_APP_PASSWORD;

  if (!gmailUser || !gmailAppPassword) {
    return NextResponse.json(
      { success: false, message: 'Enquiry email is not configured yet. Please call Varunam directly.' },
      { status: 503 },
    );
  }

  const sessionName =
    requestType === 'demo' ? 'Free Demo Session' : 'Academic Counselling';

  try {
    const transporter = nodemailer.createTransport({
      host: 'smtp.gmail.com',
      port: 465,
      secure: true,
      auth: {
        user: gmailUser,
        pass: gmailAppPassword.replace(/\s/g, ''),
      },
    });

    await transporter.sendMail({
      from: `Varunam Website Enquiry <${gmailUser}>`,
      to: admissionsEmail,
      replyTo: email || undefined,
      subject: `${sessionName} request — ${studentClass}`,
      text: [
        'A new enquiry was submitted on the Varunam for Victory website.',
        '',
        `Request: ${sessionName}`,
        `Parent / Guardian: ${parentName}`,
        `Phone: ${parentPhone}`,
        `Student class: ${studentClass}`,
        `Email: ${email || 'Not provided'}`,
        '',
        'Message from parent:',
        message || 'No additional message provided.',
      ].join('\n'),
    });

    return NextResponse.json({
      success: true,
      message: 'Your request has been sent to the Varunam team.',
    });
  } catch (error) {
    console.error('Failed to send Varunam enquiry email:', error);
    return NextResponse.json(
      { success: false, message: 'We could not send your request. Please try again or call Varunam.' },
      { status: 500 },
    );
  }
}
