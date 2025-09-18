"use client";
import * as Yup from "yup";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import { useState } from "react";
import { useRouter } from "next/navigation";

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


// ✅ Yup schema
const schema = Yup.object().shape({
  username: Yup.string().required("Username is required"),
  email: Yup.string().email("Invalid email").required("Email is required"),
  password: Yup.string()
    .min(6, "Password must be at least 6 characters")
    .required("Password is required"),
  confirmPassword: Yup.string()
    .oneOf([Yup.ref("password"), null], "Passwords must match")
    .required("Confirm Password is required"),
});

const defaultValues = {
  username: "",
  email: "",
  password: "",
  confirmPassword: "",
};

export function SignUpForm() {
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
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
  
// 🔄 REPLACE the existing submit handler with this:
const submit = async (data) => {
  try {
    const result = await fetch("/api/register", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    });

    const resData = await result.json();

    if (!result.ok) throw new Error(resData.message || "Signup failed");

    toast.success(resData.message || "Registered successfully!");

    // 🍰 Give the toast a moment to show, then navigate
    await new Promise((r) => setTimeout(r, 1000));  // 1 s delay
    router.push("/auth/signin");

  } catch (err) {
    toast.error(err.message || "Signup failed. Please try again.");
  }
};


 /* const submit = async (data) => {
    try {
      const result = await signup(data);

      if (result?.message) {
        toast.success(result.message);
        // Optionally redirect to sign-in:
        // router.push(process.env.SITE_URL + "/signin");
      } else {
        toast.error("Signup succeeded but no confirmation message received.");
      }
    } catch (error) {
      console.error("Signup failed:", error);
      toast.error(error?.message || "Signup failed. Please try again.");
    }
  };*/

  return (
    <Form {...form}>
      <form
        onSubmit={handleSubmit(submit)}
        className="p-6 md:p-8 bg-white "
      >
        <div className="flex flex-col gap-6">
          {/* Heading */}
          <div className="flex flex-col items-center text-center">
            <h1 className="text-2xl font-bold">Create an account</h1>
            <p className="text-balance text-muted-foreground">
              Sign up to your Dashboard account
            </p>
          </div>

          {/* Username */}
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

          {/* Email */}
          <FormField
            control={control}
            name="email"
            render={({ field }) => (
              <FormItem>
                <FormLabel className="!text-current">Email</FormLabel>
                <FormControl>
                  <Input type="email" placeholder="you@example.com" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          {/* Password */}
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
                      {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                    </button>
                  </div>
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          {/* Confirm Password */}
          <FormField
            control={control}
            name="confirmPassword"
            render={({ field }) => (
              <FormItem>
                <FormLabel className="!text-current">Confirm Password</FormLabel>
                <FormControl>
                  <div className="relative">
                    <Input
                      type={showConfirmPassword ? "text" : "password"}
                      {...field}
                    />
                    <button
                      type="button"
                      onClick={() =>
                        setShowConfirmPassword(!showConfirmPassword)
                      }
                      className="absolute right-2 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-primary"
                    >
                      {showConfirmPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                    </button>
                  </div>
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          {/* Submit */}
          <Button type="submit" className="w-full bg-[#f6881f] hover:bg-[#e67a12] " disabled={isSubmitting}>
            {isSubmitting ? "Registering..." : "Register"}
          </Button>

          {/* Link to Sign In */}
          <div className="text-center text-sm">
            Already have an account?{" "}
            <Link
              href={'/auth/signin'}
              className="underline underline-offset-4"
            >
              Sign In
            </Link>
          </div>
        </div>
      </form>
    </Form>
  );
}
