"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useEffect, useMemo, useState } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { useRouter } from "@/i18n/navigation";
import {
  deleteAccount,
  changePassword,
  getProfile,
  updateProfile,
  uploadAvatar,
} from "@/lib/api/profile";
import { logout } from "@/lib/api/auth";
import type { UserProfile } from "@/lib/types";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Separator } from "@/components/ui/separator";
import { Skeleton } from "@/components/ui/skeleton";
import {
  AlertTriangle,
  Bell,
  CreditCard,
  Lock,
  User as UserIcon,
} from "lucide-react";
import { toast } from "sonner";
import { cn } from "@/lib/utils";

const profileSchema = z.object({
  firstName: z.string().min(1),
  lastName: z.string().min(1),
  phone: z.string().optional(),
  country: z.string().optional(),
  city: z.string().optional(),
  nationalId: z.string().optional(),
});

type TabKey = "personal" | "security" | "notifications" | "billing" | "delete";

export default function SettingsPage() {
  const router = useRouter();
  const [tab, setTab] = useState<TabKey>("personal");
  const [profile, setProfile] = useState<UserProfile | null>(null);
  const [loading, setLoading] = useState(true);
  const [deleteText, setDeleteText] = useState("");

  const form = useForm<z.infer<typeof profileSchema>>({
    resolver: zodResolver(profileSchema),
  });

  useEffect(() => {
    let cancelled = false;
    (async () => {
      try {
        const p = await getProfile();
        if (!cancelled) {
          setProfile(p);
          form.reset({
            firstName: p.firstName,
            lastName: p.lastName,
            phone: p.phone,
            country: p.country,
            city: p.city,
            nationalId: p.nationalId,
          });
        }
      } finally {
        if (!cancelled) setLoading(false);
      }
    })();
    return () => {
      cancelled = true;
    };
  }, [form]);

  const pwd = useForm({
    defaultValues: { current: "", next: "", confirm: "" },
  });

  const strength = useMemo(() => {
    const v = pwd.watch("next") ?? "";
    if (v.length < 6) return 0;
    if (v.length < 10) return 1;
    return 2;
  }, [pwd]);

  if (loading || !profile) {
    return (
      <div className="grid gap-6 lg:grid-cols-[220px_1fr]">
        <Skeleton className="h-64 rounded-2xl" />
        <Skeleton className="h-96 rounded-2xl" />
      </div>
    );
  }

  const NavButton = ({
    k,
    icon: Icon,
    label,
    danger,
  }: {
    k: TabKey;
    icon: React.ElementType;
    label: string;
    danger?: boolean;
  }) => (
    <button
      type="button"
      onClick={() => setTab(k)}
      className={cn(
        "flex w-full items-center gap-2 rounded-xl px-3 py-2.5 text-left text-sm transition-all",
        tab === k ? "bg-green-500/15 text-green-400" : "hover:bg-white/5",
        danger && "text-red-400"
      )}
    >
      <Icon className="h-4 w-4" />
      {label}
    </button>
  );

  return (
    <div className="grid gap-8 lg:grid-cols-[220px_1fr]">
      <nav className="space-y-1 rounded-2xl border border-[#2a2a2a] bg-[#111] p-2">
        <NavButton k="personal" icon={UserIcon} label="Personal" />
        <NavButton k="security" icon={Lock} label="Security" />
        <NavButton k="notifications" icon={Bell} label="Notifications" />
        <NavButton k="billing" icon={CreditCard} label="Billing" />
        <NavButton k="delete" icon={AlertTriangle} label="Delete account" danger />
      </nav>

      <div>
        {tab === "personal" && (
          <Card>
            <CardHeader>
              <CardTitle>Personal information</CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="flex items-center gap-4">
                <Avatar className="h-16 w-16">
                  {profile.avatarUrl ? (
                    <AvatarImage src={profile.avatarUrl} alt="" />
                  ) : null}
                  <AvatarFallback>
                    {profile.firstName[0]}
                    {profile.lastName[0]}
                  </AvatarFallback>
                </Avatar>
                <div>
                  <Label htmlFor="avatar" className="cursor-pointer">
                    <span className="rounded-xl border border-[#2a2a2a] px-4 py-2 text-sm hover:bg-white/5">
                      Upload photo
                    </span>
                    <input
                      id="avatar"
                      type="file"
                      accept="image/*"
                      className="hidden"
                      onChange={async (e) => {
                        const f = e.target.files?.[0];
                        if (!f) return;
                        try {
                          const res = await uploadAvatar(f);
                          setProfile({ ...profile, avatarUrl: res.avatarUrl });
                          toast.success("Avatar updated");
                        } catch (err) {
                          toast.error(
                            err instanceof Error ? err.message : "Upload failed"
                          );
                        }
                      }}
                    />
                  </Label>
                </div>
              </div>

              <form
                className="grid gap-4 md:grid-cols-2"
                onSubmit={form.handleSubmit(async (values) => {
                  try {
                    const p = await updateProfile(values);
                    setProfile(p);
                    toast.success("Saved");
                  } catch (err) {
                    toast.error(err instanceof Error ? err.message : "Failed");
                  }
                })}
              >
                <div className="space-y-2">
                  <Label htmlFor="firstName">First name</Label>
                  <Input id="firstName" {...form.register("firstName")} />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="lastName">Last name</Label>
                  <Input id="lastName" {...form.register("lastName")} />
                </div>
                <div className="space-y-2 md:col-span-2">
                  <Label>Email</Label>
                  <div className="flex items-center gap-2">
                    <Input value={profile.email} readOnly />
                    {profile.emailVerified ? (
                      <span className="text-xs text-green-400">Verified</span>
                    ) : (
                      <Button type="button" size="sm" variant="secondary">
                        Verify
                      </Button>
                    )}
                  </div>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="phone">Phone (+254)</Label>
                  <Input id="phone" {...form.register("phone")} />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="country">Country</Label>
                  <Input id="country" {...form.register("country")} />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="city">City</Label>
                  <Input id="city" {...form.register("city")} />
                </div>
                <div className="space-y-2 md:col-span-2">
                  <Label htmlFor="nationalId">National ID / Passport</Label>
                  <Input id="nationalId" {...form.register("nationalId")} />
                </div>
                <div className="md:col-span-2">
                  <Button type="submit">Save changes</Button>
                </div>
              </form>
            </CardContent>
          </Card>
        )}

        {tab === "security" && (
          <Card>
            <CardHeader>
              <CardTitle>Security</CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <form
                className="space-y-3"
                onSubmit={pwd.handleSubmit(async (v) => {
                  if (v.next !== v.confirm) {
                    toast.error("Passwords do not match");
                    return;
                  }
                  try {
                    await changePassword({
                      currentPassword: v.current,
                      newPassword: v.next,
                    });
                    toast.success("Password updated");
                  } catch (err) {
                    toast.error(err instanceof Error ? err.message : "Failed");
                  }
                })}
              >
                <div className="space-y-2">
                  <Label>Current password</Label>
                  <Input type="password" {...pwd.register("current")} />
                </div>
                <div className="space-y-2">
                  <Label>New password</Label>
                  <Input type="password" {...pwd.register("next")} />
                  <div className="h-2 w-full overflow-hidden rounded-full bg-[#1a1a1a]">
                    <div
                      className={cn(
                        "h-full rounded-full",
                        strength === 0 && "w-1/3 bg-red-500",
                        strength === 1 && "w-2/3 bg-amber-400",
                        strength === 2 && "w-full bg-green-500"
                      )}
                    />
                  </div>
                </div>
                <div className="space-y-2">
                  <Label>Confirm password</Label>
                  <Input type="password" {...pwd.register("confirm")} />
                </div>
                <Button type="submit">Update password</Button>
              </form>

              <Separator />

              <div className="flex items-center justify-between">
                <div>
                  <p className="font-medium">Two-factor authentication</p>
                  <p className="text-sm text-[#52525b]">Add an extra layer</p>
                </div>
                <Switch disabled />
              </div>

              <div className="rounded-xl border border-[#2a2a2a] p-4">
                <p className="font-medium">Active sessions</p>
                <div className="mt-3 flex items-center justify-between text-sm">
                  <span>Chrome • Nairobi</span>
                  <Button size="sm" variant="ghost">
                    Remove
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        )}

        {tab === "notifications" && (
          <Card>
            <CardHeader>
              <CardTitle>Notifications</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              {[
                "Email reminders",
                "SMS alerts",
                "Loan due reminders",
                "Member activity",
                "Weekly digest",
                "Marketing",
              ].map((label) => (
                <div
                  key={label}
                  className="flex items-center justify-between gap-4 rounded-xl border border-[#2a2a2a] p-4"
                >
                  <div>
                    <p className="font-medium">{label}</p>
                    <p className="text-sm text-[#52525b]">
                      Toggle how you want to be notified
                    </p>
                  </div>
                  <Switch defaultChecked={label !== "Marketing"} />
                </div>
              ))}
            </CardContent>
          </Card>
        )}

        {tab === "billing" && (
          <Card>
            <CardHeader>
              <CardTitle>Billing</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="rounded-2xl border border-[#2a2a2a] p-6">
                <p className="text-sm text-[#a1a1aa]">Current plan</p>
                <p className="text-2xl font-bold capitalize">{profile.plan}</p>
                <ul className="mt-4 list-disc space-y-1 pl-5 text-sm text-[#a1a1aa]">
                  <li>Up to 15 members</li>
                  <li>Core dashboards</li>
                  <li>CSV exports</li>
                </ul>
                <Button className="mt-4">Upgrade</Button>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full min-w-[520px] text-left text-sm">
                  <thead className="text-[#a1a1aa]">
                    <tr>
                      <th className="p-2">Invoice</th>
                      <th className="p-2">Date</th>
                      <th className="p-2">Amount</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr className="border-t border-[#1a1a1a]">
                      <td className="p-2">—</td>
                      <td className="p-2">—</td>
                      <td className="p-2">—</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </CardContent>
          </Card>
        )}

        {tab === "delete" && (
          <Card className="border-red-500/30">
            <CardHeader>
              <CardTitle className="text-red-400">Delete account</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <p className="text-sm text-[#a1a1aa]">
                This action is permanent. Type DELETE to confirm.
              </p>
              <Input
                value={deleteText}
                onChange={(e) => setDeleteText(e.target.value)}
                placeholder="DELETE"
              />
              <Button
                variant="danger"
                disabled={deleteText !== "DELETE"}
                onClick={async () => {
                  try {
                    await deleteAccount();
                    await logout();
                    router.replace("/");
                  } catch (err) {
                    toast.error(err instanceof Error ? err.message : "Failed");
                  }
                }}
              >
                Delete account
              </Button>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  );
}
