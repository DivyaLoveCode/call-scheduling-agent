"use client";

import * as Yup from "yup";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import { useRouter } from "next/navigation";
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

// Schema
const validationSchema = Yup.object().shape({
  new_password: Yup.string().required("Password is required."),
  confirm_password: Yup.string()
    .required("Confirm Password is required")
    .oneOf([Yup.ref("new_password"), null], "Passwords must match"),
});

// Default values
const defaultValues = {
  new_password: "",
  confirm_password: "",
};

const ResetPassword = ({ user_id }) => {
  const router = useRouter();
  const [isSubmitting, setIsSubmitting] = useState(false);

  const form = useForm({
    resolver: yupResolver(validationSchema),
    defaultValues,
  });

  const { handleSubmit, control } = form;

  const onSubmit = async (values) => {
    setIsSubmitting(true);
    // Commented out API section as requested
    /*
    var params = { ...values, user_id: user_id };
    const response = await ForgotPassword(params);
    if (response.status) {
      alert(
        "Password reset successful.Now you can sign in using your new password."
      );
      router.replace("/signin");
      setIsSubmitting(false);
    } else {
      alert(response.msg);
      setIsSubmitting(false);
    }
    */
  };

  return (
    <div className="flex flex-col gap-8 bg-white p-6 md:p-8 ">
      <div className="text-2xl font-bold">Reset Password</div>
      <Form {...form}>
        <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-6">
          <div className="flex flex-col gap-6">
            <FormField
              control={control}
              name="new_password"
              render={({ field }) => (
                <FormItem>
                  <FormLabel className={"!text-current"}>New Password</FormLabel>
                  <FormControl>
                    <Input
                      type="password"
                      placeholder="Enter your New Password"
                      {...field}
                      className="w-full"
                    />
                  </FormControl>
                  <FormMessage className="text-red-500 text-sm" />
                </FormItem>
              )}
            />
            <FormField
              control={control}
              name="confirm_password"
              render={({ field }) => (
                <FormItem>
                  <FormLabel className={"!text-current"}>Confirm Password</FormLabel>
                  <FormControl>
                    <Input
                      type="password"
                      placeholder="Enter your Confirm Password"
                      {...field}
                      className="w-full"
                    />
                  </FormControl>
                  <FormMessage className="text-red-500 text-sm" />
                </FormItem>
              )}
            />
            <div className="w-full">
              <Button
                type="submit"
                disabled={isSubmitting}
                className="w-full font-bold "
              >
                {isSubmitting ? "Processing..." : "Reset"}
              </Button>
            </div>
          </div>
        </form>
      </Form>
    </div>
  );
};

export default ResetPassword;