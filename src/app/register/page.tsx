"use client";

import Link from "next/link";
import Image from "next/image";
import { Container } from "@/components/ui/container";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Gift } from "lucide-react";

export default function RegisterPage() {
  return (
    <section className="py-16 lg:py-24 flex items-center min-h-[70vh]">
      <Container size="sm">
        <div className="max-w-sm mx-auto">
          <div className="text-center mb-8">
            <Image
              src="/images/logo/phocus-logo.svg"
              alt="Phocus"
              width={48}
              height={48}
              className="mx-auto mb-4"
            />
            <h1 className="text-2xl font-bold tracking-tight">Create Account</h1>
            <p className="text-sm text-text-secondary mt-2">
              Join Phocus and start earning rewards
            </p>
          </div>

          <div className="mb-6 p-4 rounded-card bg-success/5 border border-success/10">
            <div className="flex items-center gap-2 text-sm">
              <Gift size={16} className="text-success" />
              <span className="font-medium text-success">
                Earn 100 bonus points on signup
              </span>
            </div>
          </div>

          <form className="space-y-4">
            <div className="grid grid-cols-2 gap-3">
              <Input label="First Name" placeholder="John" required />
              <Input label="Last Name" placeholder="Doe" required />
            </div>
            <Input label="Email" type="email" placeholder="you@example.com" required />
            <Input label="Password" type="password" placeholder="Min. 8 characters" required />
            <Button type="submit" variant="primary" className="w-full">
              Create Account
            </Button>
          </form>

          <div className="mt-6 text-center text-sm text-text-secondary">
            Already have an account?{" "}
            <Link href="/login" className="text-accent-primary hover:text-accent-hover font-medium">
              Sign in
            </Link>
          </div>
        </div>
      </Container>
    </section>
  );
}
