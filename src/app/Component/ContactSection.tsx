import React, { useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import {
  Compass,
  MapPin,
  Phone,
  Mail,
  AlertCircle,
  RotateCcw,
  Info,
  ShieldCheck,
  PhoneCall,
  Send,
} from 'lucide-react';
import { Badge, Button } from './ui';

export interface ContactFormData {
  parentName: string;
  parentPhone: string;
  studentClass: string;
  requestType: 'demo' | 'counselling';
  email?: string;
  message?: string;
}

interface FormErrors {
  parentName?: string;
  parentPhone?: string;
  studentClass?: string;
  email?: string;
  message?: string;
}

export const ContactSection: React.FC = () => {
  const shouldReduceMotion = useReducedMotion();

  const [formData, setFormData] = useState<ContactFormData>({
    parentName: '',
    parentPhone: '',
    studentClass: '',
    requestType: 'demo',
    email: '',
    message: '',
  });

  const [errors, setErrors] = useState<FormErrors>({});
  const [submitted, setSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submissionError, setSubmissionError] = useState('');

  // Validate form fields according to parent-friendly rules
  const validate = (): boolean => {
    const newErrors: FormErrors = {};

    // Parent name: required, min 2 chars
    if (!formData.parentName.trim()) {
      newErrors.parentName = 'Parent or guardian name is required.';
    } else if (formData.parentName.trim().length < 2) {
      newErrors.parentName = 'Please enter at least 2 characters for the parent name.';
    }

    // Phone number: required, 10-digit Indian mobile number
    const cleanPhone = formData.parentPhone.replace(/[\s-]/g, '');
    if (!cleanPhone) {
      newErrors.parentPhone = 'Parent phone number is required.';
    } else if (!/^[6-9]\d{9}$/.test(cleanPhone)) {
      newErrors.parentPhone = 'Please enter a valid 10-digit Indian mobile number (e.g. 7004221123).';
    }

    // Student class: required
    if (!formData.studentClass) {
      newErrors.studentClass = 'Please select the student’s class.';
    }

    // Optional email: validate format if provided
    if (formData.email && formData.email.trim()) {
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(formData.email.trim())) {
        newErrors.email = 'Please enter a valid email address (e.g. name@example.com).';
      }
    }

    if (formData.message && formData.message.length > 3000) {
      newErrors.message = 'Please keep your message under 3000 characters.';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate() || isSubmitting) return;

    setIsSubmitting(true);
    setSubmissionError('');

    try {
      const response = await fetch('/api/enquiry', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });
      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.message || 'We could not send your request. Please try again.');
      }

      setSubmitted(true);
    } catch (error) {
      setSubmissionError(
        error instanceof Error
          ? error.message
          : 'We could not send your request. Please try again or call Varunam.',
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleReset = () => {
    setFormData({
      parentName: '',
      parentPhone: '',
      studentClass: '',
      requestType: 'demo',
      email: '',
      message: '',
    });
    setErrors({});
    setSubmitted(false);
    setSubmissionError('');
  };

  return (
    <section
      id="contact"
      className="py-16 sm:py-20 lg:py-24 bg-warm-100 border-t border-warm-200/90 relative scroll-mt-20"
      aria-labelledby="contact-heading"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12 sm:space-y-14">
        {/* Section Heading */}
        <div className="max-w-3xl space-y-3.5">
          <Badge variant="gold" size="md">
            <Compass className="w-3.5 h-3.5 text-gold-600" />
            <span>Connect with Varunam</span>
          </Badge>

          <h2
            id="contact-heading"
            className="font-display font-black text-2xl sm:text-3xl lg:text-4xl text-navy-950 tracking-tight leading-tight"
          >
            Book a Demo or Academic Counselling
          </h2>

          <p className="text-base sm:text-lg text-navy-700 leading-relaxed font-normal">
            Visit our center at Mallahchak More in Jehanabad, call our desk directly, or submit a request below for a free demo session.
          </p>
        </div>

        {/* Two-Column Grid: Contact Information & Form */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          {/* Left Column: Verified Institute Contact Card */}
          <div className="lg:col-span-5 space-y-6">
            <div className="rounded-3xl bg-white border border-warm-200/90 shadow-card p-6 sm:p-8 space-y-6">
              <div className="space-y-1 border-b border-warm-200/80 pb-4">
                <span className="text-[11px] font-mono uppercase tracking-widest text-gold-700 font-bold block">
                  Institute Campus
                </span>
                <h3 className="font-display font-extrabold text-xl text-navy-950">
                  Varunam for Victory
                </h3>
                <p className="text-xs text-navy-600">
                  Classroom Coaching for Classes 6th to 12th
                </p>
              </div>

              {/* Contact List */}
              <div className="space-y-5 text-sm">
                {/* Address */}
                <div className="flex items-start gap-3.5">
                  <div className="w-9 h-9 rounded-xl bg-navy-900 text-gold-400 flex items-center justify-center shrink-0 mt-0.5 shadow-2xs">
                    <MapPin className="w-4 h-4" />
                  </div>
                  <div className="space-y-0.5">
                    <span className="text-xs font-bold uppercase tracking-wider text-navy-500 block">
                      Centre Location
                    </span>
                    <p className="text-navy-900 font-semibold leading-snug">
                      Mallahchak More, Jehanabad, Bihar
                    </p>
                    <span className="text-[11px] font-mono text-navy-500">
                      Station: 25° 13&apos; N • 84° 59&apos; E
                    </span>
                  </div>
                </div>

                {/* Primary Phone */}
                <div className="flex items-start gap-3.5">
                  <div className="w-9 h-9 rounded-xl bg-navy-900 text-gold-400 flex items-center justify-center shrink-0 mt-0.5 shadow-2xs">
                    <Phone className="w-4 h-4" />
                  </div>
                  <div className="space-y-0.5">
                    <span className="text-xs font-bold uppercase tracking-wider text-navy-500 block">
                      Phone Line 1
                    </span>
                    <a
                      href="tel:+917004221123"
                      className="text-navy-900 font-bold hover:text-gold-700 transition-colors inline-block focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-500 rounded"
                      aria-label="Call primary phone line: 70042 21123"
                    >
                      +91 70042 21123
                    </a>
                  </div>
                </div>

                {/* Secondary Phone */}
                <div className="flex items-start gap-3.5">
                  <div className="w-9 h-9 rounded-xl bg-navy-900 text-gold-400 flex items-center justify-center shrink-0 mt-0.5 shadow-2xs">
                    <Phone className="w-4 h-4" />
                  </div>
                  <div className="space-y-0.5">
                    <span className="text-xs font-bold uppercase tracking-wider text-navy-500 block">
                      Phone Line 2
                    </span>
                    <a
                      href="tel:+919128847256"
                      className="text-navy-900 font-bold hover:text-gold-700 transition-colors inline-block focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-500 rounded"
                      aria-label="Call secondary phone line: 91288 47256"
                    >
                      +91 91288 47256
                    </a>
                  </div>
                </div>

                {/* Email */}
                <div className="flex items-start gap-3.5">
                  <div className="w-9 h-9 rounded-xl bg-navy-900 text-gold-400 flex items-center justify-center shrink-0 mt-0.5 shadow-2xs">
                    <Mail className="w-4 h-4" />
                  </div>
                  <div className="space-y-0.5">
                    <span className="text-xs font-bold uppercase tracking-wider text-navy-500 block">
                      Email Address
                    </span>
                    <a
                      href="mailto:varunamforvictory@gmail.com"
                      className="text-navy-900 font-medium hover:text-gold-700 transition-colors inline-block underline decoration-warm-300 break-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-500 rounded"
                    >
                      varunamforvictory@gmail.com
                    </a>
                  </div>
                </div>
              </div>

              {/* Director leadership badge */}
              <div className="pt-4 border-t border-warm-200/80">
                <div className="p-3.5 rounded-2xl bg-warm-100 border border-warm-200 text-xs text-navy-800 space-y-1">
                  <p className="font-semibold text-navy-950 flex items-center gap-1.5">
                    <Compass className="w-3.5 h-3.5 text-gold-600" />
                    Director: Abhishek Kumar
                  </p>
                  <p className="text-[11px] text-navy-600 leading-snug">
                    Former Navy Officer bringing disciplined focus and clarity to classroom coaching in Jehanabad.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Demo / Counselling Request Form */}
          <div className="lg:col-span-7">
            <div className="rounded-3xl bg-white border border-warm-200/90 shadow-elevated p-6 sm:p-9 space-y-6">
              {!submitted ? (
                <form
                  onSubmit={handleSubmit}
                  noValidate
                  className="space-y-5"
                  aria-label="Demo and academic counselling request form"
                >
                  {/* Form header */}
                  <div className="space-y-3 border-b border-warm-200/80 pb-4">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <h3 className="font-display font-extrabold text-xl text-navy-950">
                        Request Session Details
                      </h3>
                      <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-gold-50 text-gold-700 border border-gold-300">
                        <Info className="w-3 h-3 text-gold-700" />
                        Team follow-up
                      </span>
                    </div>

                    <p className="text-xs text-navy-600">
                      Select a session and share your contact details and message for the Varunam team.
                    </p>

                    {/* Explain what happens after an enquiry is sent */}
                    <div className="flex items-start gap-2.5 p-3 rounded-xl bg-warm-50 border border-warm-300/80 text-xs text-navy-700 leading-relaxed">
                      <Info className="w-4 h-4 text-gold-600 shrink-0 mt-0.5" />
                      <div>
                        <span className="font-semibold text-navy-900">What happens next: </span>
                        <span>Your request and message will be emailed to Varunam. The team will review it and follow up with you manually.</span>
                      </div>
                    </div>
                  </div>

                  {/* Request Type Selector (Radio pills) */}
                  <fieldset className="space-y-2">
                    <legend className="text-xs font-bold uppercase tracking-wider text-navy-700">
                      Select Session Preference <span className="text-gold-700" aria-hidden="true">*</span>
                    </legend>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                      <label
                        className={`flex items-center gap-3 p-3 rounded-xl border cursor-pointer transition-all focus-within:ring-2 focus-within:ring-gold-500 focus-within:ring-offset-2 ${
                          formData.requestType === 'demo'
                            ? 'bg-navy-950 text-white border-navy-950 shadow-xs'
                            : 'bg-warm-50 text-navy-900 border-warm-300 hover:bg-warm-100'
                        }`}
                      >
                        <input
                          type="radio"
                          name="requestType"
                          value="demo"
                          checked={formData.requestType === 'demo'}
                          onChange={() => setFormData({ ...formData, requestType: 'demo' })}
                          className="sr-only"
                        />
                        <div
                          className={`w-4 h-4 rounded-full border flex items-center justify-center ${
                            formData.requestType === 'demo'
                              ? 'border-gold-400 bg-navy-950'
                              : 'border-navy-400 bg-white'
                          }`}
                        >
                          {formData.requestType === 'demo' && (
                            <div className="w-2 h-2 rounded-full bg-gold-400" />
                          )}
                        </div>
                        <span className="text-xs font-bold">
                          Free Demo Session
                        </span>
                      </label>

                      <label
                        className={`flex items-center gap-3 p-3 rounded-xl border cursor-pointer transition-all focus-within:ring-2 focus-within:ring-gold-500 focus-within:ring-offset-2 ${
                          formData.requestType === 'counselling'
                            ? 'bg-navy-950 text-white border-navy-950 shadow-xs'
                            : 'bg-warm-50 text-navy-900 border-warm-300 hover:bg-warm-100'
                        }`}
                      >
                        <input
                          type="radio"
                          name="requestType"
                          value="counselling"
                          checked={formData.requestType === 'counselling'}
                          onChange={() => setFormData({ ...formData, requestType: 'counselling' })}
                          className="sr-only"
                        />
                        <div
                          className={`w-4 h-4 rounded-full border flex items-center justify-center ${
                            formData.requestType === 'counselling'
                              ? 'border-gold-400 bg-navy-950'
                              : 'border-navy-400 bg-white'
                          }`}
                        >
                          {formData.requestType === 'counselling' && (
                            <div className="w-2 h-2 rounded-full bg-gold-400" />
                          )}
                        </div>
                        <span className="text-xs font-bold">
                          Academic Counselling
                        </span>
                      </label>
                    </div>
                  </fieldset>

                  {/* Parent / Guardian Name */}
                  <div className="space-y-1.5">
                    <label
                      htmlFor="parentName"
                      className="block text-xs font-bold uppercase tracking-wider text-navy-700"
                    >
                      Parent / Guardian Name <span className="text-gold-700" aria-hidden="true">*</span>
                    </label>
                    <input
                      id="parentName"
                      name="parentName"
                      type="text"
                      autoComplete="name"
                      value={formData.parentName}
                      onChange={(e) => {
                        setFormData({ ...formData, parentName: e.target.value });
                        if (errors.parentName) setErrors({ ...errors, parentName: undefined });
                      }}
                      placeholder="e.g. Rakesh Sharma"
                      aria-required="true"
                      aria-invalid={Boolean(errors.parentName)}
                      aria-describedby={errors.parentName ? 'parentName-error' : 'parentName-hint'}
                      className={`w-full px-4 py-2.5 rounded-xl border text-sm text-navy-950 bg-warm-50/50 transition-colors focus:bg-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-500 ${
                        errors.parentName
                          ? 'border-red-400 bg-red-50/30'
                          : 'border-warm-300 hover:border-warm-400'
                      }`}
                    />
                    <p id="parentName-hint" className="text-[11px] text-navy-500">
                      Enter the name of the parent or guardian requesting information.
                    </p>
                    {errors.parentName && (
                      <p id="parentName-error" role="alert" className="text-xs text-red-600 flex items-center gap-1 mt-1">
                        <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                        <span>{errors.parentName}</span>
                      </p>
                    )}
                  </div>

                  {/* Two columns: Parent Phone & Class */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {/* Parent Phone */}
                    <div className="space-y-1.5">
                      <label
                        htmlFor="parentPhone"
                        className="block text-xs font-bold uppercase tracking-wider text-navy-700"
                      >
                        Phone Number <span className="text-gold-700" aria-hidden="true">*</span>
                      </label>
                      <input
                        id="parentPhone"
                        name="parentPhone"
                        type="tel"
                        autoComplete="tel"
                        value={formData.parentPhone}
                        onChange={(e) => {
                          setFormData({ ...formData, parentPhone: e.target.value });
                          if (errors.parentPhone) setErrors({ ...errors, parentPhone: undefined });
                        }}
                        placeholder="10-digit mobile number"
                        aria-required="true"
                        aria-invalid={Boolean(errors.parentPhone)}
                        aria-describedby={errors.parentPhone ? 'parentPhone-error' : 'parentPhone-hint'}
                        className={`w-full px-4 py-2.5 rounded-xl border text-sm text-navy-950 bg-warm-50/50 transition-colors focus:bg-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-500 ${
                          errors.parentPhone
                            ? 'border-red-400 bg-red-50/30'
                            : 'border-warm-300 hover:border-warm-400'
                        }`}
                      />
                      <p id="parentPhone-hint" className="text-[11px] text-navy-500">
                        Used solely to respond to this enquiry.
                      </p>
                      {errors.parentPhone && (
                        <p id="parentPhone-error" role="alert" className="text-xs text-red-600 flex items-center gap-1 mt-1">
                          <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                          <span>{errors.parentPhone}</span>
                        </p>
                      )}
                    </div>

                    {/* Class Selector */}
                    <div className="space-y-1.5">
                      <label
                        htmlFor="studentClass"
                        className="block text-xs font-bold uppercase tracking-wider text-navy-700"
                      >
                        Student&apos;s Class <span className="text-gold-700" aria-hidden="true">*</span>
                      </label>
                      <select
                        id="studentClass"
                        name="studentClass"
                        value={formData.studentClass}
                        onChange={(e) => {
                          setFormData({ ...formData, studentClass: e.target.value });
                          if (errors.studentClass) setErrors({ ...errors, studentClass: undefined });
                        }}
                        aria-required="true"
                        aria-invalid={Boolean(errors.studentClass)}
                        aria-describedby={errors.studentClass ? 'studentClass-error' : 'studentClass-hint'}
                        className={`w-full px-4 py-2.5 rounded-xl border text-sm text-navy-950 bg-warm-50/50 transition-colors focus:bg-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-500 ${
                          errors.studentClass
                            ? 'border-red-400 bg-red-50/30'
                            : 'border-warm-300 hover:border-warm-400'
                        }`}
                      >
                        <option value="">Select student class (6–12)</option>
                        <option value="Class 6">Class 6 (Pre-Foundation)</option>
                        <option value="Class 7">Class 7 (Pre-Foundation)</option>
                        <option value="Class 8">Class 8 (Foundation)</option>
                        <option value="Class 9">Class 9 (Foundation)</option>
                        <option value="Class 10">Class 10 (Foundation)</option>
                        <option value="Class 11">Class 11 (Senior Physics)</option>
                        <option value="Class 12">Class 12 (Senior Physics)</option>
                      </select>
                      <p id="studentClass-hint" className="text-[11px] text-navy-500">
                        Matches your child to the right batch curriculum.
                      </p>
                      {errors.studentClass && (
                        <p id="studentClass-error" role="alert" className="text-xs text-red-600 flex items-center gap-1 mt-1">
                          <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                          <span>{errors.studentClass}</span>
                        </p>
                      )}
                    </div>
                  </div>

                  {/* Optional Email */}
                  <div className="space-y-1.5">
                    <label
                      htmlFor="email"
                      className="block text-xs font-bold uppercase tracking-wider text-navy-700"
                    >
                      Email Address <span className="text-navy-400 font-normal lowercase">(optional)</span>
                    </label>
                    <input
                      id="email"
                      name="email"
                      type="email"
                      autoComplete="email"
                      value={formData.email}
                      onChange={(e) => {
                        setFormData({ ...formData, email: e.target.value });
                        if (errors.email) setErrors({ ...errors, email: undefined });
                      }}
                      placeholder="parent.email@example.com"
                      aria-invalid={Boolean(errors.email)}
                      aria-describedby={errors.email ? 'email-error' : 'email-hint'}
                      className={`w-full px-4 py-2.5 rounded-xl border text-sm text-navy-950 bg-warm-50/50 transition-colors focus:bg-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-500 ${
                        errors.email
                          ? 'border-red-400 bg-red-50/30'
                          : 'border-warm-300 hover:border-warm-400'
                      }`}
                    />
                    <p id="email-hint" className="text-[11px] text-navy-500">
                      Optional: Provide an email if you prefer written confirmation.
                    </p>
                    {errors.email && (
                      <p id="email-error" role="alert" className="text-xs text-red-600 flex items-center gap-1 mt-1">
                        <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                        <span>{errors.email}</span>
                      </p>
                    )}
                  </div>

                  {/* Optional message for the Varunam team */}
                  <div className="space-y-1.5">
                    <label
                      htmlFor="message"
                      className="block text-xs font-bold uppercase tracking-wider text-navy-700"
                    >
                      Message to the Varunam team <span className="text-navy-400 font-normal lowercase">(optional)</span>
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      value={formData.message}
                      onChange={(e) => {
                        setFormData({ ...formData, message: e.target.value });
                        if (errors.message) setErrors({ ...errors, message: undefined });
                      }}
                      maxLength={3000}
                      rows={4}
                      placeholder="Tell us what you would like to know or any preferred time to contact you."
                      aria-invalid={Boolean(errors.message)}
                      aria-describedby={errors.message ? 'message-error' : 'message-hint'}
                      className={`w-full px-4 py-2.5 rounded-xl border text-sm text-navy-950 bg-warm-50/50 transition-colors focus:bg-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-500 ${
                        errors.message
                          ? 'border-red-400 bg-red-50/30'
                          : 'border-warm-300 hover:border-warm-400'
                      }`}
                    />
                    <p id="message-hint" className="text-[11px] text-navy-500">
                      {formData.message?.length || 0}/3000 characters
                    </p>
                    {errors.message && (
                      <p id="message-error" role="alert" className="text-xs text-red-600 flex items-center gap-1 mt-1">
                        <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                        <span>{errors.message}</span>
                      </p>
                    )}
                  </div>

                  {/* Purpose statement & Privacy Guarantee */}
                  <div className="rounded-xl bg-warm-100 border border-warm-200/90 p-3.5 text-xs text-navy-700 space-y-1 leading-relaxed">
                    <p className="font-semibold text-navy-900 flex items-center gap-1.5">
                      <ShieldCheck className="w-4 h-4 text-gold-600 shrink-0" />
                      <span>Purpose of Enquiry Details</span>
                    </p>
                    <p className="text-[11px] text-navy-600">
                      Your details are requested solely to respond to your enquiry regarding batch admissions, demo sessions, or counselling. Varunam does not share or sell your information.
                    </p>
                  </div>

                  {/* Submit Button */}
                  <div className="pt-2">
                    {submissionError && (
                      <p role="alert" className="mb-3 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
                        {submissionError}
                      </p>
                    )}
                    <Button
                      type="submit"
                      variant="primary"
                      size="lg"
                      fullWidth
                      className="group"
                      disabled={isSubmitting}
                    >
                      <span>
                        {isSubmitting
                          ? 'Sending your request...'
                          : formData.requestType === 'demo'
                            ? 'Send Free Demo Request'
                            : 'Send Counselling Request'}
                      </span>
                      <Send className="w-4 h-4 text-gold-400 transition-transform duration-200 motion-safe:group-hover:translate-x-1" />
                    </Button>
                  </div>
                </form>
              ) : (
                /* Honest Frontend Demonstration State (Does not falsely claim Varunam received request) */
                <motion.div
                  initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, scale: 0.98 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.3 }}
                  className="py-6 px-2 sm:px-4 space-y-6"
                  role="status"
                  aria-live="polite"
                >
                  {/* Status header */}
                  <div className="text-center space-y-2">
                    <div className="w-14 h-14 rounded-2xl bg-gold-100 text-gold-700 border border-gold-300 flex items-center justify-center mx-auto shadow-subtle">
                      <ShieldCheck className="w-7 h-7 text-gold-700" />
                    </div>

                    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-navy-950 text-gold-400">
                      <Info className="w-3.5 h-3.5 text-gold-400" />
                      Request sent to Varunam
                    </span>

                    <h3 className="font-display font-extrabold text-2xl text-navy-950 tracking-tight">
                      Thank you. Your request has been sent.
                    </h3>

                    <p className="text-sm text-navy-700 leading-relaxed max-w-lg mx-auto">
                      The Varunam team has received your request and message. A team member will follow up using the contact details you provided.
                    </p>
                  </div>

                  {/* Structured Summary of what was entered */}
                  <div className="rounded-2xl bg-warm-50 border border-warm-300 p-4 sm:p-5 space-y-3 text-xs">
                    <span className="font-bold text-navy-950 uppercase tracking-wider text-[11px] block border-b border-warm-200 pb-2">
                      Summary of Your Request
                    </span>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-navy-800">
                      <div>
                        <span className="text-navy-500 block text-[11px]">Parent / Guardian</span>
                        <strong className="text-navy-950 text-sm">{formData.parentName}</strong>
                      </div>
                      <div>
                        <span className="text-navy-500 block text-[11px]">Phone Number</span>
                        <strong className="text-navy-950 text-sm">{formData.parentPhone}</strong>
                      </div>
                      <div>
                        <span className="text-navy-500 block text-[11px]">Student Class</span>
                        <strong className="text-navy-950 text-sm">{formData.studentClass}</strong>
                      </div>
                      <div>
                        <span className="text-navy-500 block text-[11px]">Requested Session</span>
                        <strong className="text-navy-950 text-sm">
                          {formData.requestType === 'demo' ? 'Free Demo Session' : 'Academic Counselling'}
                        </strong>
                      </div>
                      {formData.email && (
                        <div className="sm:col-span-2">
                          <span className="text-navy-500 block text-[11px]">Email Address</span>
                          <strong className="text-navy-950 text-sm">{formData.email}</strong>
                        </div>
                      )}
                      {formData.message && (
                        <div className="sm:col-span-2">
                          <span className="text-navy-500 block text-[11px]">Your message</span>
                          <p className="mt-1 whitespace-pre-wrap text-sm text-navy-950">{formData.message}</p>
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Immediate Working Channels for Parents */}
                  <div className="p-5 rounded-2xl bg-navy-950 text-white space-y-4 shadow-card">
                    <div className="space-y-1">
                      <h4 className="font-display font-bold text-base text-gold-300 flex items-center gap-2">
                        <PhoneCall className="w-4 h-4 text-gold-400" />
                        Need to reach Varunam now?
                      </h4>
                      <p className="text-xs text-navy-200 leading-relaxed">
                        Your request is sent to the team for manual follow-up. You can also call the centre directly:
                      </p>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
                      <a
                        href="tel:+917004221123"
                        className="flex items-center justify-center gap-2 px-4 py-3 rounded-xl bg-gold-500 hover:bg-gold-400 text-navy-950 font-bold text-xs transition-colors shadow-2xs focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
                      >
                        <Phone className="w-3.5 h-3.5 shrink-0" />
                        <span>Call +91 70042 21123</span>
                      </a>

                      <a
                        href="tel:+919128847256"
                        className="flex items-center justify-center gap-2 px-4 py-3 rounded-xl bg-navy-800 hover:bg-navy-700 text-gold-300 border border-gold-500/30 font-bold text-xs transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-400"
                      >
                        <Phone className="w-3.5 h-3.5 shrink-0" />
                        <span>Call +91 91288 47256</span>
                      </a>

                    </div>
                  </div>

                  {/* Reset/Edit Action */}
                  <div className="text-center pt-2">
                    <Button
                      type="button"
                      variant="secondary"
                      size="sm"
                      onClick={handleReset}
                      className="gap-2"
                    >
                      <RotateCcw className="w-3.5 h-3.5" />
                      <span>Edit Details or Try Again</span>
                    </Button>
                  </div>
                </motion.div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
