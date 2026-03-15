"use client";

import Link from "next/link";

export default function TermsPage() {
  return (
    <div className="min-h-screen flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-3xl w-full space-y-8 bg-sidebar hover:bg-sidebar-hover p-8 rounded-lg shadow text-foreground">
        <div className="space-y-2">
          <h1 className="text-3xl font-bold">Terms of Service</h1>
          <p className="text-muted-foreground text-sm">
            Last updated: {new Date().toLocaleDateString()}
          </p>
        </div>

        <div className="prose prose-invert max-w-none space-y-6">
          <section>
            <h2 className="text-xl font-semibold">1. Acceptance of Terms</h2>
            <p>
              By creating an account or using this application, you agree to be
              bound by these Terms of Service. If you do not agree to these
              terms, please do not use the service.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold">2. Accounts and Security</h2>
            <p>
              You are responsible for maintaining the confidentiality of your
              account and password and for restricting access to your device.
              You agree to accept responsibility for all activities that occur
              under your account.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold">3. Acceptable Use</h2>
            <p>
              You agree not to misuse the service, including but not limited to
              attempting to gain unauthorized access, interfering with service
              operations, or violating applicable laws.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold">4. Privacy</h2>
            <p>
              Your use of the service is also governed by our Privacy Policy.
              Please review it to understand our practices. If a dedicated
              privacy page exists, it will be linked alongside these terms.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold">5. Modifications</h2>
            <p>
              We may update these Terms from time to time. Continued use of the
              service after changes constitutes acceptance of the updated terms.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold">6. Contact</h2>
            <p>
              If you have questions about these Terms, please contact support.
            </p>
          </section>

          <div className="pt-4">
            <Link
              href="/auth/signup"
              className="text-primary underline hover:no-underline"
            >
              Return to Sign up
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}

