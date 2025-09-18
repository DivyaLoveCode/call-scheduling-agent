"use client";
import * as Yup from "yup";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import { useState } from "react";
import {
  Form,
  FormField,
  FormItem,
  FormLabel,
  FormControl,
  FormMessage,
} from "@components/ui/form";
import { Input } from "@components/ui/input";
import { Button } from "@components/ui/button";
import { Eye, EyeOff } from "lucide-react";
import Link from "next/link";
import { toast } from "sonner";
import { useRouter } from "next/navigation";
import { signIn } from "next-auth/react";

/* ------------------------------------------------------------------ */
/* 1. Yup schema (NO otp_token)                                        */
/* ------------------------------------------------------------------ */
const schema = Yup.object().shape({
  username: Yup.string().required("Username is required"),
  password: Yup.string()
    .min(6, "Password must be at least 6 characters")
    .required("Password is required"),
});

/* ------------------------------------------------------------------ */
/* 2. Default values (NO otp_token)                                    */
/* ------------------------------------------------------------------ */
const defaultValues = {
  username: "",
  password: "",
};

export function SigninForm() {
  const [showPassword, setShowPassword] = useState(false);
  const router = useRouter();

  const form = useForm({
    resolver: yupResolver(schema),
    defaultValues,
  });

  const {
    handleSubmit,
    control,
    formState: { isSubmitting },
  } = form;

  /* ---------------------------------------------------------------- */
  /* 3. Submit WITHOUT otp_token                                       */
  /* ---------------------------------------------------------------- */
  const submit = async (data) => {
  try {
    const response = await signIn("credentials", {
      username: data.username,
      password: data.password,
      redirect: false,
    });

    if (response.ok) {
      toast.success("Login successful");

      await new Promise((r) => setTimeout(r, 1000));
      router.replace("/dashboard");
      router.refresh();           // optional—keeps session state fresh
    } else {
      toast.error(response.error || "Login failed");
    }
  } catch (error) {
    console.error("Login failed:", error);
    toast.error(error?.message || "Login failed. Please try again.");
  }
};


  return (
    <Form {...form}>
      <form
        onSubmit={handleSubmit(submit)}
        className="p-6 md:p-8 bg-white "
      >
        <div className="flex flex-col gap-6">
          {/* --- Heading ------------------------------------------------ */}
          <div className="flex flex-col items-center text-center">
            <h1 className="text-2xl font-bold">Welcome back</h1>
            <p className="text-balance text-muted-foreground">
              Sign in to your dashboard account
            </p>
          </div>

          {/* --- Username ---------------------------------------------- */}
          <FormField
            control={control}
            name="username"
            render={({ field }) => (
              <FormItem>
                <FormLabel className="!text-current">Username</FormLabel>
                <FormControl>
                  <Input type="text" placeholder="Enter username" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          {/* --- Password ---------------------------------------------- */}
          <FormField
            control={control}
            name="password"
            render={({ field }) => (
              <FormItem>
                <FormLabel className="!text-current">Password</FormLabel>
                <FormControl>
                  <div className="relative">
                    <Input
                      type={showPassword ? "text" : "password"}
                      {...field}
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute right-2 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-primary"
                    >
                      {showPassword ? (
                        <EyeOff className="w-5 h-5" />
                      ) : (
                        <Eye className="w-5 h-5" />
                      )}
                    </button>
                  </div>
                </FormControl>
                {/*<Link
                  href={`${process.env.SITE_URL}/forgot-password`}
                  className="ml-auto text-sm underline-offset-2 hover:underline"
                >
                  Forgot your password?
                </Link>*/}
                <FormMessage />
              </FormItem>
            )}
          />

          {/* --- Submit ----------------------------------------------- */}
          <Button type="submit" className="w-full bg-[#f6881f] hover:bg-[#e67a12] " disabled={isSubmitting}>
            {isSubmitting ? "Logging in..." : "Login"}
          </Button>

          {/* --- Link to Signup --------------------------------------- */}
          <div className="text-center text-sm">
            Don&apos;t have an account?{" "}
            <Link
              href={'/auth/signup'}
              className="underline underline-offset-4"
            >
              Sign up
            </Link>
          </div>
        </div>
      </form>
    </Form>
  );
}
