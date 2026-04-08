"use client";

import Link from "next/link";
import Image from "next/image";
import { Container } from "@/components/ui/container";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

export default function LoginPage() {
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
            <h1 className="text-2xl font-bold tracking-tight">Welcome Back</h1>
            <p className="text-sm text-text-secondary mt-2">
              Sign in to your account
            </p>
          </div>

          <form className="space-y-4">
            <Input
              label="Email"
              type="email"
              placeholder="you@example.com"
              required
            />
            <Input
              label="Password"
              type="password"
              placeholder="Enter your password"
              required
            />
            <Button type="submit" variant="gradient" className="w-full">
              Sign In
            </Button>
          </form>

          <div className="mt-6 text-center text-sm text-text-secondary">
            Don&apos;t have an account?{" "}
            <Link
              href="/register"
              className="text-brand-teal hover:text-brand-teal/80 font-medium"
            >
              Create one
            </Link>
          </div>
        </div>
      </Container>
    </section>
  );
}
