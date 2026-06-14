"use client";

import Link from "next/link";
import { PageWrapper, Section } from "@/components/layout";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { ArrowLeft, BookOpen, AlertTriangle, FileText, Gavel, UserCheck } from "lucide-react";

export default function TermsOfUsePage() {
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
              <FileText className="size-8" />
            </div>
            <CardTitle className="text-3xl font-extrabold tracking-tight text-slate-900 dark:text-white">
              Terms of Use
            </CardTitle>
            <CardDescription className="text-sm text-slate-500 dark:text-slate-400">
              Last updated: June 2026
            </CardDescription>
          </CardHeader>

          <CardContent className="p-6 md:p-8 space-y-8 text-slate-700 dark:text-slate-300 leading-relaxed">
            <p>
              Welcome to <span className="font-semibold text-primary">UltimateHealth</span>. By using our website or mobile application, you agree to comply with and be bound by the following Terms of Use. Please review these terms carefully.
            </p>

            {/* Section 1 */}
            <div className="space-y-3">
              <h2 className="text-xl font-bold text-slate-900 dark:text-white flex items-center gap-2">
                <AlertTriangle className="size-5 text-red-500" />
                1. Medical Disclaimer (Not Medical Advice)
              </h2>
              <div className="p-4 bg-amber-50 dark:bg-amber-950/20 border-l-4 border-amber-500 text-amber-900 dark:text-amber-200 rounded-r-lg text-sm">
                <strong className="block mb-1">CRITICAL NOTICE:</strong>
                All content on UltimateHealth, including articles, podcasts, graphics, and replies from the AI Health Chat assistant, is provided for general informational and educational purposes only. It is <strong>NOT</strong> a substitute for professional medical advice, diagnosis, or treatment. Always consult a qualified physician or healthcare provider regarding any medical condition. Never disregard professional medical advice because of something you read on this platform.
              </div>
            </div>

            {/* Section 2 */}
            <div className="space-y-3">
              <h2 className="text-xl font-bold text-slate-900 dark:text-white flex items-center gap-2">
                <UserCheck className="size-5 text-primary" />
                2. Rules for Using the Platform
              </h2>
              <p>
                To maintain a safe and supportive community, all users must adhere to the following rules:
              </p>
              <ul className="list-disc pl-6 space-y-2">
                <li>
                  You must provide accurate information when registering an account.
                </li>
                <li>
                  You may not upload or distribute inaccurate, misleading, harmful, offensive, or copyrighted medical information.
                </li>
                <li>
                  You may not attempt to scrape, reverse-engineer, disrupt, or bypass security features on the platform.
                </li>
              </ul>
            </div>

            {/* Section 3 */}
            <div className="space-y-3">
              <h2 className="text-xl font-bold text-slate-900 dark:text-white flex items-center gap-2">
                <BookOpen className="size-5 text-primary" />
                3. Content Ownership and Contributions
              </h2>
              <p>
                When you publish articles, podcasts, or review content on UltimateHealth:
              </p>
              <ul className="list-disc pl-6 space-y-2">
                <li>
                  <strong className="text-slate-900 dark:text-white">User Responsibility:</strong> You retain ownership of your contributions, but you warrant that your content does not violate any third-party copyright, privacy, or health regulation.
                </li>
                <li>
                  <strong className="text-slate-900 dark:text-white">Open Source License:</strong> By publishing, you grant UltimateHealth a worldwide, royalty-free, non-exclusive license to host, translate, and distribute your content across our platforms.
                </li>
              </ul>
            </div>

            {/* Section 4 */}
            <div className="space-y-3">
              <h2 className="text-xl font-bold text-slate-900 dark:text-white flex items-center gap-2">
                <Gavel className="size-5 text-primary" />
                4. Violations and Account Actions
              </h2>
              <p>
                We maintain active moderation controls. Violating these Terms of Use or publishing verified plagiarism or dangerous health advice may result in immediate actions:
              </p>
              <ul className="list-disc pl-6 space-y-2">
                <li>
                  Temporary or permanent removal of the violating article or podcast.
                </li>
                <li>
                  Suspension or permanent termination of your platform account.
                </li>
                <li>
                  Reporting illegal activities to the appropriate law enforcement authorities when necessary.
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
