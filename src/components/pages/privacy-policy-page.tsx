import { SiteHeader } from "@/components/ui/site-header";
import { SiteFooter } from "@/components/ui/site-footer";
import type { Language } from "@/lib/language";

export function PrivacyPolicyPage({ lang }: { lang: Language }) {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <SiteHeader active="privacy-policy" lang={lang} />

      <main>
        <section className="relative overflow-hidden bg-background pt-32 md:py-20 md:pt-40">
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <div className="mx-auto max-w-3xl">
              <p className="mb-4 text-xs font-semibold uppercase tracking-[0.2em] text-accent">
                Legal
              </p>
              <h1 className="text-4xl font-bold leading-tight tracking-tight text-foreground md:text-5xl">
                Privacy Policy
              </h1>

              <div className="mt-10 space-y-10 text-sm leading-relaxed text-muted-foreground md:text-base">
                <p>
                  We provide you with the Guru App and are committed to protecting the privacy and
                  security of your personal information. This policy describes how we collect, use,
                  and disclose data when you use the Guru App for the recitation of the Guru
                  mantra.
                </p>

                <div className="space-y-4">
                  <h2 className="text-xl font-semibold tracking-tight text-foreground md:text-2xl">
                    1. Personal Information
                  </h2>
                  <p>
                    We may collect personal information that you voluntarily provide when using our
                    App. This may include, but is not limited to:
                  </p>
                  <ul className="list-disc space-y-2 pl-5 text-foreground/85">
                    <li>
                      <strong className="font-medium text-foreground">Name</strong>
                    </li>
                    <li>
                      <strong className="font-medium text-foreground">Email Address</strong>
                    </li>
                    <li>
                      <strong className="font-medium text-foreground">Phone Number</strong>
                    </li>
                  </ul>
                </div>

                <div className="space-y-4">
                  <h2 className="text-xl font-semibold tracking-tight text-foreground md:text-2xl">
                    2. How We Use Your Information
                  </h2>
                  <p>We use the collected information for various purposes, including:</p>
                  <ul className="list-disc space-y-2 pl-5 text-foreground/85">
                    <li>
                      <strong className="font-medium text-foreground">
                        Providing and Maintaining the app
                      </strong>
                    </li>
                    <li>
                      <strong className="font-medium text-foreground">
                        Personalizing your experience
                      </strong>
                    </li>
                    <li>
                      <strong className="font-medium text-foreground">
                        Responding to your requests
                      </strong>
                    </li>
                    <li>
                      <strong className="font-medium text-foreground">
                        Improving our services and addressing technical issues
                      </strong>
                    </li>
                  </ul>
                </div>

                <div className="space-y-4">
                  <h2 className="text-xl font-semibold tracking-tight text-foreground md:text-2xl">
                    3. Data Sharing and Disclosure
                  </h2>
                  <p>We do not share your data with any third parties.</p>
                </div>

                <div className="space-y-4">
                  <h2 className="text-xl font-semibold tracking-tight text-foreground md:text-2xl">
                    4. Security
                  </h2>
                  <p>
                    We take reasonable measures to protect our information from unauthorized access
                    or disclosure.
                  </p>
                </div>

                <div className="space-y-4">
                  <h2 className="text-xl font-semibold tracking-tight text-foreground md:text-2xl">
                    5. Your Choices
                  </h2>
                  <p>You have the right to:</p>
                  <ul className="list-disc space-y-2 pl-5 text-foreground/85">
                    <li>
                      <strong className="font-medium text-foreground">
                        Access, Correct, Or Update your personal information maintained by us.
                      </strong>
                    </li>
                  </ul>
                </div>

                <div className="space-y-4">
                  <h2 className="text-xl font-semibold tracking-tight text-foreground md:text-2xl">
                    6. Changes to this Policy
                  </h2>
                  <p>
                    We may update this policy from time to time. We will notify you of any changes
                    by posting the updated policy on this page.
                  </p>
                </div>

                <div className="space-y-4">
                  <h2 className="text-xl font-semibold tracking-tight text-foreground md:text-2xl">
                    7. Contact Us
                  </h2>
                  <p>If you have any questions or concerns about this policy, please contact us at:</p>
                  <p>
                    <a
                      href="mailto:support@guruapp.bt"
                      className="font-medium text-foreground underline decoration-accent/60 underline-offset-4 transition-colors hover:text-accent"
                    >
                      support@guruapp.bt
                    </a>
                  </p>
                </div>

                <p>By using the App, you agree to the collection and use of information as outlined in this policy.</p>

                <div className="border-t border-border pt-8">
                  <a
                    href="https://www.guruapp.bt/"
                    className="inline-flex items-center text-sm font-medium text-foreground underline decoration-accent/60 underline-offset-4 transition-colors hover:text-accent"
                  >
                    Back to Home
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      <SiteFooter lang={lang} />
    </div>
  );
}
