"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useTranslations } from "next-intl";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { Link, useRouter } from "@/i18n/navigation";
import { register as registerApi } from "@/lib/api/auth";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { toast } from "sonner";
import { cn } from "@/lib/utils";

const baseSchema = z
  .object({
    firstName: z.string().min(1),
    lastName: z.string().min(1),
    email: z.string().email(),
    phone: z.string().min(8),
    password: z.string().min(8),
    confirm: z.string(),
    intent: z.enum(["create", "join"]),
  })
  .refine((d) => d.password === d.confirm, {
    path: ["confirm"],
    message: "Passwords must match",
  });

type Form = z.infer<typeof baseSchema>;

export default function RegisterPage() {
  const t = useTranslations("auth");
  const router = useRouter();
  const [step, setStep] = useState(1);
  const {
    register,
    handleSubmit,
    trigger,
    watch,
    formState: { errors, isSubmitting },
  } = useForm<Form>({
    resolver: zodResolver(baseSchema),
    defaultValues: { intent: "create" },
  });

  const intent = watch("intent");

  const next = async () => {
    if (step === 1) {
      const ok = await trigger(["firstName", "lastName", "email", "phone"]);
      if (ok) setStep(2);
    } else if (step === 2) {
      const ok = await trigger(["password", "confirm"]);
      if (ok) setStep(3);
    }
  };

  const onSubmit = async (data: Form) => {
    try {
      await registerApi({
        firstName: data.firstName,
        lastName: data.lastName,
        email: data.email,
        phone: data.phone,
        password: data.password,
        intent: data.intent,
      });
      toast.success("Account created");
      router.replace("/dashboard");
    } catch (e) {
      toast.error(e instanceof Error ? e.message : "Registration failed");
    }
  };

  return (
    <div className="grid min-h-screen lg:grid-cols-2">
      <div className="hidden flex-col justify-between bg-[#0d0d0d] p-10 lg:flex">
        <div className="text-xl font-bold">ChamaConnect</div>
        <p className="text-lg text-[#a1a1aa]">
          Join thousands of Kenyans running transparent chamas.
        </p>
        <div />
      </div>
      <div className="flex items-center justify-center p-6">
        <div className="w-full max-w-lg space-y-8">
          <h1 className="text-2xl font-bold">{t("register")}</h1>
          <div className="flex gap-2">
            {[1, 2, 3].map((s) => (
              <div
                key={s}
                className={cn(
                  "h-2 flex-1 rounded-full",
                  step >= s ? "bg-green-500" : "bg-[#2a2a2a]"
                )}
              />
            ))}
          </div>
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
            {step === 1 && (
              <>
                <div className="grid gap-4 sm:grid-cols-2">
                  <div className="space-y-2">
                    <Label htmlFor="firstName">First name *</Label>
                    <Input id="firstName" {...register("firstName")} />
                    {errors.firstName && (
                      <p className="text-sm text-red-500">
                        {errors.firstName.message}
                      </p>
                    )}
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="lastName">Last name *</Label>
                    <Input id="lastName" {...register("lastName")} />
                    {errors.lastName && (
                      <p className="text-sm text-red-500">
                        {errors.lastName.message}
                      </p>
                    )}
                  </div>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="email">Email *</Label>
                  <Input id="email" type="email" {...register("email")} />
                  {errors.email && (
                    <p className="text-sm text-red-500">{errors.email.message}</p>
                  )}
                </div>
                <div className="space-y-2">
                  <Label htmlFor="phone">Phone (+254) *</Label>
                  <Input id="phone" placeholder="+254..." {...register("phone")} />
                  {errors.phone && (
                    <p className="text-sm text-red-500">{errors.phone.message}</p>
                  )}
                </div>
              </>
            )}
            {step === 2 && (
              <>
                <div className="space-y-2">
                  <Label htmlFor="password">Password *</Label>
                  <Input
                    id="password"
                    type="password"
                    {...register("password")}
                  />
                  {errors.password && (
                    <p className="text-sm text-red-500">
                      {errors.password.message}
                    </p>
                  )}
                </div>
                <div className="space-y-2">
                  <Label htmlFor="confirm">Confirm *</Label>
                  <Input
                    id="confirm"
                    type="password"
                    {...register("confirm")}
                  />
                  {errors.confirm && (
                    <p className="text-sm text-red-500">
                      {errors.confirm.message}
                    </p>
                  )}
                </div>
              </>
            )}
            {step === 3 && (
              <div className="grid gap-3 sm:grid-cols-2">
                <label
                  className={cn(
                    "cursor-pointer rounded-2xl border p-4 transition-all",
                    intent === "create"
                      ? "border-green-500 bg-green-500/10"
                      : "border-[#2a2a2a]"
                  )}
                >
                  <input
                    type="radio"
                    value="create"
                    className="sr-only"
                    {...register("intent")}
                  />
                  <p className="font-semibold">Create a chama</p>
                  <p className="text-sm text-[#a1a1aa]">
                    Start a new savings group
                  </p>
                </label>
                <label
                  className={cn(
                    "cursor-pointer rounded-2xl border p-4 transition-all",
                    intent === "join"
                      ? "border-green-500 bg-green-500/10"
                      : "border-[#2a2a2a]"
                  )}
                >
                  <input
                    type="radio"
                    value="join"
                    className="sr-only"
                    {...register("intent")}
                  />
                  <p className="font-semibold">Join a chama</p>
                  <p className="text-sm text-[#a1a1aa]">
                    Enter an existing group
                  </p>
                </label>
              </div>
            )}
            <div className="flex flex-col gap-3 sm:flex-row">
              {step > 1 && (
                <Button
                  type="button"
                  variant="secondary"
                  className="sm:flex-1"
                  onClick={() => setStep((s) => s - 1)}
                >
                  Back
                </Button>
              )}
              {step < 3 ? (
                <Button
                  type="button"
                  className="sm:flex-1"
                  onClick={() => void next()}
                >
                  Continue
                </Button>
              ) : (
                <Button
                  type="submit"
                  className="w-full sm:flex-1"
                  disabled={isSubmitting}
                >
                  Create account
                </Button>
              )}
            </div>
          </form>
          <p className="text-center text-sm text-[#a1a1aa]">
            {t("hasAccount")}{" "}
            <Link href="/login" className="text-green-400 hover:underline">
              {t("login")}
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}
