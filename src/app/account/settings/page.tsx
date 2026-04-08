import { Container } from "@/components/ui/container";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

export const metadata = {
  title: "Settings",
  description: "Update your profile and account settings.",
};

export default function SettingsPage() {
  return (
    <section className="py-16 lg:py-24">
      <Container size="md">
        <h1 className="text-3xl font-bold tracking-tight mb-2">Settings</h1>
        <p className="text-text-secondary text-sm mb-10">
          Update your profile information and password.
        </p>

        <div className="space-y-8">
          <Card hover={false} glow="none">
            <h2 className="text-lg font-bold mb-4">Profile Information</h2>
            <form className="space-y-4">
              <div className="grid sm:grid-cols-2 gap-4">
                <Input label="First Name" placeholder="John" />
                <Input label="Last Name" placeholder="Doe" />
              </div>
              <Input
                label="Email"
                type="email"
                placeholder="you@example.com"
              />
              <Input label="Phone" type="tel" placeholder="(555) 123-4567" />
              <Button variant="primary" size="sm">
                Save Changes
              </Button>
            </form>
          </Card>

          <Card hover={false} glow="none">
            <h2 className="text-lg font-bold mb-4">Change Password</h2>
            <form className="space-y-4">
              <Input
                label="Current Password"
                type="password"
                placeholder="Enter current password"
              />
              <Input
                label="New Password"
                type="password"
                placeholder="Enter new password"
              />
              <Input
                label="Confirm New Password"
                type="password"
                placeholder="Confirm new password"
              />
              <Button variant="primary" size="sm">
                Update Password
              </Button>
            </form>
          </Card>
        </div>
      </Container>
    </section>
  );
}
