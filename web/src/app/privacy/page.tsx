"use client";

import Link from "next/link";
import { PageWrapper, Section } from "@/components/layout";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { ArrowLeft, ShieldAlert, Lock, Trash2, Eye } from "lucide-react";

export default function PrivacyPolicyPage() {
  return (
    <Section as="main" className="min-h-screen bg-slate-50 dark:bg-slate-900 py-12 px-4 transition-colors duration-300">
      <PageWrapper className="max-w-4xl mx-auto">
        {/* Back Link */}
        <div className="mb-8">
          <Link
            href="/"
            className="inline-flex items-center text-sm font-medium text-primary hover:underline gap-2 transition-colors"
          >
            <ArrowLeft className="size-4" />
            Back to Home
          </Link>
        </div>

        {/* Content Card */}
        <Card className="shadow-lg border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-800 rounded-xl overflow-hidden">
          <CardHeader className="border-b border-slate-100 dark:border-slate-700 bg-slate-50/50 dark:bg-slate-800/50 p-6 md:p-8">
            <div className="flex items-center gap-3 mb-2 text-primary">
              <ShieldAlert className="size-8" />
            </div>
            <CardTitle className="text-3xl font-extrabold tracking-tight text-slate-900 dark:text-white">
              Privacy Policy
            </CardTitle>
            <CardDescription className="text-sm text-slate-500 dark:text-slate-400">
              Last updated: June 2026
            </CardDescription>
          </CardHeader>

          <CardContent className="p-6 md:p-8 space-y-8 text-slate-700 dark:text-slate-300 leading-relaxed">
            <p>
              Welcome to <span className="font-semibold text-primary">UltimateHealth</span>. Your privacy is of paramount importance to us. This Privacy Policy outlines how we collect, store, use, and protect your information when you use our mobile application and web services.
            </p>

            {/* Section 1 */}
            <div className="space-y-3">
              <h2 className="text-xl font-bold text-slate-900 dark:text-white flex items-center gap-2">
                <Eye className="size-5 text-primary" />
                1. What Information We Collect
              </h2>
              <p>
                To provide you with a personalized and secure health-tracking and wellness experience, we may collect the following types of information:
              </p>
              <ul className="list-disc pl-6 space-y-2">
                <li>
                  <strong className="text-slate-900 dark:text-white">Personal Identification Details:</strong> Such as your name, email address, and profile picture when you register an account.
                </li>
                <li>
                  <strong className="text-slate-900 dark:text-white">Health & Wellness Data:</strong> Optional personal health data, daily tracking details, metrics, preferences, and user-generated articles or wellness logs.
                </li>
                <li>
                  <strong className="text-slate-900 dark:text-white">Usage Information:</strong> Device model, operating system, push notification tokens (FCM token), and application performance logs.
                </li>
              </ul>
            </div>

            {/* Section 2 */}
            <div className="space-y-3">
              <h2 className="text-xl font-bold text-slate-900 dark:text-white flex items-center gap-2">
                <Lock className="size-5 text-primary" />
                2. How Your Data is Stored and Used
              </h2>
              <p>
                We process your information in accordance with international security practices to provide, improve, and secure our platform:
              </p>
              <ul className="list-disc pl-6 space-y-2">
                <li>
                  <strong className="text-slate-900 dark:text-white">Secure Storage:</strong> All health data and credentials are encrypted during transmission (via SSL/HTTPS) and stored securely in our MongoDB databases. Sensitive keys are encrypted using specialized secure storage APIs.
                </li>
                <li>
                  <strong className="text-slate-900 dark:text-white">Platform Services:</strong> To power the AI Health Chat, load health articles, play podcast content, send push notifications about likes/comments, and manage community interactions.
                </li>
                <li>
                  <strong className="text-slate-900 dark:text-white">Personalization:</strong> To remember your language preferences and provide customized health dashboards.
                </li>
              </ul>
            </div>

            {/* Section 3 */}
            <div className="space-y-3">
              <h2 className="text-xl font-bold text-slate-900 dark:text-white flex items-center gap-2">
                <ShieldAlert className="size-5 text-primary" />
                3. Sharing with Third Parties
              </h2>
              <p>
                We do not sell, rent, or trade your personal or health data. Sharing only occurs under the following circumstances:
              </p>
              <ul className="list-disc pl-6 space-y-2">
                <li>
                  <strong className="text-slate-900 dark:text-white">Service Providers:</strong> We use trusted third-party services (such as Firebase for push notifications and Sentry for error tracking) to facilitate core application features.
                </li>
                <li>
                  <strong className="text-slate-900 dark:text-white">Legal Obligations:</strong> We may disclose information if required by law, subpoena, or to protect the safety of our users and community.
                </li>
              </ul>
            </div>

            {/* Section 4 */}
            <div className="space-y-3">
              <h2 className="text-xl font-bold text-slate-900 dark:text-white flex items-center gap-2">
                <Trash2 className="size-5 text-primary" />
                4. Data Control and Deletion Requests
              </h2>
              <p>
                We believe in complete data transparency and ownership. You have the full right to access, export, or delete your account at any time:
              </p>
              <ul className="list-disc pl-6 space-y-2">
                <li>
                  <strong className="text-slate-900 dark:text-white">In-App Deletion:</strong> You can navigate to your profile settings in the app or use our web portal deletion page at <Link href="/delete-account" className="text-primary hover:underline">/delete-account</Link> to permanently delete your data.
                </li>
                <li>
                  <strong className="text-slate-900 dark:text-white">Email Requests:</strong> You can send an email directly to <a href="mailto:ultimate.health25@gmail.com" className="text-primary hover:underline">ultimate.health25@gmail.com</a> with the subject "Data Deletion Request". We will verify your identity and process your deletion request within 7 business days.
                </li>
              </ul>
            </div>

            <div className="pt-6 border-t border-slate-100 dark:border-slate-700 text-center text-sm text-slate-500 dark:text-slate-400">
              © 2026 UltimateHealth. Empowering wellness through open-source collaboration.
            </div>
          </CardContent>
        </Card>
      </PageWrapper>
    </Section>
  );
}
