import { Container } from "@/components/ui/container";
import { Mail, MessageSquare } from "lucide-react";

export const metadata = {
  title: "Contact Us",
  description: "Have a question about Phocus products, orders, or lab results? Get in touch with our team.",
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  return (
    <section className="py-16 lg:py-24">
      <Container size="md">
        <div className="flex items-center gap-3 mb-3">
          <MessageSquare size={28} className="text-brand-teal" />
          <h1 className="text-3xl lg:text-4xl font-bold tracking-tight">
            Contact Us
          </h1>
        </div>
        <p className="text-text-secondary mb-10">
          Have a question? We&apos;re here to help.
        </p>

        <div className="grid md:grid-cols-2 gap-12">
          <form className="space-y-5">
            <div className="space-y-1.5">
              <label className="block text-sm font-medium text-text-secondary">
                Name
              </label>
              <input
                type="text"
                className="w-full rounded-input bg-bg-surface border border-border-default px-4 py-2.5 text-sm text-text-primary focus:border-brand-teal focus:outline-none"
                required
              />
            </div>
            <div className="space-y-1.5">
              <label className="block text-sm font-medium text-text-secondary">
                Email
              </label>
              <input
                type="email"
                className="w-full rounded-input bg-bg-surface border border-border-default px-4 py-2.5 text-sm text-text-primary focus:border-brand-teal focus:outline-none"
                required
              />
            </div>
            <div className="space-y-1.5">
              <label className="block text-sm font-medium text-text-secondary">
                Message
              </label>
              <textarea
                rows={5}
                className="w-full rounded-input bg-bg-surface border border-border-default px-4 py-2.5 text-sm text-text-primary focus:border-brand-teal focus:outline-none resize-none"
                required
              />
            </div>
            <button
              type="submit"
              className="rounded-pill brand-gradient-bg px-7 py-2.5 text-sm font-semibold text-white hover:opacity-90 transition-opacity"
            >
              Send Message
            </button>
          </form>

          <div className="space-y-6">
            <div className="flex items-start gap-4">
              <div className="w-10 h-10 rounded-lg bg-brand-teal/10 flex items-center justify-center shrink-0">
                <Mail size={18} className="text-brand-teal" />
              </div>
              <div>
                <h3 className="text-sm font-bold text-text-primary">Email</h3>
                <p className="text-sm text-text-secondary mt-1">
                  support@phocusplus.com
                </p>
              </div>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
