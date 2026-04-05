"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { ChevronLeft } from "lucide-react";
import { useEffect, useState, useTransition } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { Link, useRouter } from "@/i18n/navigation";
import { createChama } from "@/lib/api/chamas";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Switch } from "@/components/ui/switch";
import { toast } from "sonner";
import { cn } from "@/lib/utils";

const schema = z.object({
  name: z.string().min(2),
  description: z.string().min(10),
  type: z.enum(["table_banking", "sacco", "merry_go_round"]),
  frequency: z.enum(["weekly", "biweekly", "monthly"]),
  minAmount: z.coerce.number().positive(),
  maxMembers: z.coerce.number().positive(),
  isPrivate: z.boolean(),
  penalty: z.coerce.number().min(0),
  paymentMethod: z.enum(["mpesa_paybill", "mpesa_till", "bank"]),
  paybill: z.string().optional(),
  accountName: z.string().optional(),
  autoReminder: z.boolean(),
  whatsapp: z.string().optional(),
  facebook: z.string().optional(),
  meetingDay: z.string(),
  meetingTime: z.string(),
  venue: z.string(),
  inviteEmails: z.string().optional(),
  invitePhone: z.string().optional(),
});

type FormValues = z.infer<typeof schema>;

const steps = [
  { title: "Basic Info", sub: "Name, type, logo" },
  { title: "Group Settings", sub: "Frequency, amounts" },
  { title: "Payments", sub: "M-Pesa / bank" },
  { title: "Communication", sub: "Links & meetings" },
  { title: "Members", sub: "Invites" },
];

export default function CreateChamaPage() {
  const router = useRouter();
  const [navPending, startNav] = useTransition();
  const [step, setStep] = useState(0);

  useEffect(() => {
    router.prefetch("/chamas");
  }, [router]);
  const {
    register,
    handleSubmit,
    setValue,
    watch,
    trigger,
    formState: { errors, isSubmitting },
  } = useForm<FormValues>({
    resolver: zodResolver(schema),
    defaultValues: {
      type: "table_banking",
      frequency: "monthly",
      paymentMethod: "mpesa_paybill",
      isPrivate: false,
      autoReminder: true,
      meetingDay: "Saturday",
      meetingTime: "10:00",
      venue: "Nairobi",
    },
  });

  const type = watch("type");
  const isPrivate = watch("isPrivate");
  const autoReminder = watch("autoReminder");

  const next = async () => {
    const fields: (keyof FormValues)[][] = [
      ["name", "description", "type"],
      ["frequency", "minAmount", "maxMembers", "penalty"],
      ["paymentMethod"],
      ["meetingDay", "meetingTime", "venue"],
      ["inviteEmails", "invitePhone"],
    ];
    const ok = await trigger(fields[step] ?? []);
    if (ok) setStep((s) => Math.min(s + 1, steps.length - 1));
  };

  const onSubmit = async (data: FormValues) => {
    try {
      await createChama({
        ...data,
        name: data.name,
        description: data.description,
        type: data.type,
      });
      toast.success("Chama created");
      startNav(() => {
        router.replace("/chamas");
      });
    } catch (e) {
      toast.error(e instanceof Error ? e.message : "Failed");
    }
  };

  return (
    <div className="mx-auto max-w-4xl space-y-8">
      <Button variant="ghost" asChild className="gap-2 px-0">
        <Link href="/chamas">
          <ChevronLeft className="h-4 w-4" /> Back to My Chamas
        </Link>
      </Button>

      <div>
        <h1 className="text-2xl font-bold md:text-3xl">Create New Chama</h1>
        <p className="text-[#a1a1aa]">Complete all steps</p>
      </div>

      <div className="hidden md:block">
        <div className="flex items-center gap-2">
          {steps.map((s, i) => (
            <div key={s.title} className="flex flex-1 items-center gap-2">
              <div
                className={cn(
                  "flex h-10 w-10 items-center justify-center rounded-full border text-sm font-bold",
                  i < step && "border-green-500 bg-green-500 text-black",
                  i === step && "border-green-500 bg-green-500 text-black",
                  i > step && "border-[#2a2a2a] bg-[#1a1a1a] text-zinc-500"
                )}
              >
                {i < step ? "✓" : i + 1}
              </div>
              <div className="min-w-0 flex-1">
                <p className="truncate text-sm font-semibold">{s.title}</p>
                <p className="truncate text-xs text-[#52525b]">{s.sub}</p>
              </div>
              {i < steps.length - 1 && (
                <div
                  className={cn(
                    "mx-2 h-[2px] flex-1 rounded",
                    i < step ? "bg-green-500" : "bg-[#2a2a2a]"
                  )}
                />
              )}
            </div>
          ))}
        </div>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>{steps[step]?.title}</CardTitle>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
            {step === 0 && (
              <>
                <div className="space-y-2">
                  <Label htmlFor="name">
                    Group Name <span className="text-green-400">*</span>
                  </Label>
                  <Input id="name" {...register("name")} />
                  {errors.name && (
                    <p className="text-sm text-red-500">{errors.name.message}</p>
                  )}
                </div>
                <div className="space-y-2">
                  <Label htmlFor="description">
                    Description <span className="text-green-400">*</span>
                  </Label>
                  <Textarea id="description" {...register("description")} />
                  {errors.description && (
                    <p className="text-sm text-red-500">
                      {errors.description.message}
                    </p>
                  )}
                </div>
                <div className="space-y-2">
                  <Label>Group Type</Label>
                  <Select
                    value={type}
                    onValueChange={(v) =>
                      setValue("type", v as FormValues["type"])
                    }
                  >
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="table_banking">Table Banking</SelectItem>
                      <SelectItem value="sacco">Sacco</SelectItem>
                      <SelectItem value="merry_go_round">Merry-Go-Round</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </>
            )}

            {step === 1 && (
              <>
                <div className="grid gap-4 md:grid-cols-2">
                  <div className="space-y-2">
                    <Label>Contribution frequency</Label>
                    <Select
                      value={watch("frequency")}
                      onValueChange={(v) =>
                        setValue("frequency", v as FormValues["frequency"])
                      }
                    >
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="weekly">Weekly</SelectItem>
                        <SelectItem value="biweekly">Biweekly</SelectItem>
                        <SelectItem value="monthly">Monthly</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="minAmount">Minimum contribution (Ksh)</Label>
                    <Input id="minAmount" type="number" {...register("minAmount")} />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="maxMembers">Maximum members</Label>
                    <Input id="maxMembers" type="number" {...register("maxMembers")} />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="penalty">Late penalty (Ksh)</Label>
                    <Input id="penalty" type="number" {...register("penalty")} />
                  </div>
                </div>
                <div className="flex items-center justify-between rounded-xl border border-[#2a2a2a] p-4">
                  <div>
                    <p className="font-medium">Private group</p>
                    <p className="text-xs text-[#52525b]">Invite-only visibility</p>
                  </div>
                  <Switch
                    checked={isPrivate}
                    onCheckedChange={(v) => setValue("isPrivate", v)}
                  />
                </div>
              </>
            )}

            {step === 2 && (
              <div className="grid gap-4 md:grid-cols-2">
                <div className="space-y-2">
                  <Label>Collection method</Label>
                  <Select
                    value={watch("paymentMethod")}
                    onValueChange={(v) =>
                      setValue("paymentMethod", v as FormValues["paymentMethod"])
                    }
                  >
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="mpesa_paybill">M-Pesa Paybill</SelectItem>
                      <SelectItem value="mpesa_till">M-Pesa Till</SelectItem>
                      <SelectItem value="bank">Bank</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="paybill">Paybill / Till</Label>
                  <Input id="paybill" {...register("paybill")} />
                </div>
                <div className="space-y-2 md:col-span-2">
                  <Label htmlFor="accountName">Account name</Label>
                  <Input id="accountName" {...register("accountName")} />
                </div>
                <div className="flex items-center justify-between md:col-span-2">
                  <p className="text-sm">Auto-reminder before due date</p>
                  <Switch
                    checked={autoReminder}
                    onCheckedChange={(v) => setValue("autoReminder", v)}
                  />
                </div>
              </div>
            )}

            {step === 3 && (
              <div className="grid gap-4 md:grid-cols-2">
                <div className="space-y-2">
                  <Label htmlFor="whatsapp">WhatsApp group link</Label>
                  <Input id="whatsapp" {...register("whatsapp")} />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="facebook">Facebook group link</Label>
                  <Input id="facebook" {...register("facebook")} />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="meetingDay">Meeting day</Label>
                  <Input id="meetingDay" {...register("meetingDay")} />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="meetingTime">Meeting time</Label>
                  <Input id="meetingTime" type="time" {...register("meetingTime")} />
                </div>
                <div className="space-y-2 md:col-span-2">
                  <Label htmlFor="venue">Venue</Label>
                  <Input id="venue" {...register("venue")} />
                </div>
              </div>
            )}

            {step === 4 && (
              <div className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="inviteEmails">Invite emails (comma separated)</Label>
                  <Textarea id="inviteEmails" {...register("inviteEmails")} />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="invitePhone">Invite phone</Label>
                  <Input id="invitePhone" {...register("invitePhone")} />
                </div>
                <Button
                  type="button"
                  variant="secondary"
                  onClick={async () => {
                    await navigator.clipboard.writeText(
                      `${window.location.origin}/join/demo`
                    );
                    toast.success("Invite link copied");
                  }}
                >
                  Copy invite link
                </Button>
              </div>
            )}

            <div className="flex flex-col gap-3 pt-4 sm:flex-row sm:justify-between">
              <Button
                type="button"
                variant="secondary"
                disabled={step === 0}
                onClick={() => setStep((s) => Math.max(0, s - 1))}
              >
                Back
              </Button>
              {step < steps.length - 1 ? (
                <Button type="button" onClick={() => void next()}>
                  Continue
                </Button>
              ) : (
                <Button type="submit" disabled={isSubmitting || navPending}>
                  {isSubmitting || navPending ? "Creating..." : "Create Group"}
                </Button>
              )}
            </div>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}
