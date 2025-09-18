'use client';

import * as Yup from 'yup';
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import { useState } from 'react';
import {
  Form,
  FormField,
  FormItem,
  FormLabel,
  FormControl,
  FormMessage,
} from '@components/ui/form';
import { Input } from '@components/ui/input';
import { Button } from '@components/ui/button';
import { Eye, EyeOff } from 'lucide-react';
import { toast } from 'sonner';
import { useRouter } from 'next/navigation';
import { signIn } from 'next-auth/react';
import Link from 'next/link';

const schema = Yup.object().shape({
  username: Yup.string().required('Username is required'),
  password: Yup.string()
    .min(6, 'Password must be at least 6 characters')
    .required('Password is required'),
});

const defaultValues = {
  username: '',
  password: '',
};

export function AdminSigninForm() {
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

  const submit = async (data) => {
    try {
    const response = await signIn('credentials', {
  username: data.username,
  password: data.password,
  isAdmin: 'true', // required for admin login
  redirect: false,
});


      if (response.ok) {
        toast.success('Super Admin login successful');
        await new Promise((r) => setTimeout(r, 1000));
        router.replace('/admin/dashboard');
        router.refresh();
      } else {
        toast.error(response.error || 'Login failed');
      }
    } catch (error) {
      toast.error(error?.message || 'Login failed. Please try again.');
    }
  };

  return (
    <Form {...form}>
      <form onSubmit={handleSubmit(submit)} className="p-6 md:p-8 bg-white">
        <div className="flex flex-col gap-6">
          <div className="flex flex-col items-center text-center">
            <h1 className="text-2xl font-bold">Super Admin Login</h1>
            <p className="text-muted-foreground">Sign in to your admin dashboard</p>
          </div>

          <FormField
            control={control}
            name="username"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Username</FormLabel>
                <FormControl>
                  <Input type="text" placeholder="Enter username" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          <FormField
            control={control}
            name="password"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Password</FormLabel>
                <FormControl>
                  <div className="relative">
                    <Input type={showPassword ? 'text' : 'password'} {...field} />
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

          <Button
            type="submit"
            className="w-full bg-[#f6881f] hover:bg-[#e67a12]"
            disabled={isSubmitting}
          >
            {isSubmitting ? 'Logging in...' : 'Login'}
          </Button>

          <div className="text-center text-sm">
            Not an admin?{' '}
            <Link href="/" className="underline underline-offset-4">
              Go back
            </Link>
          </div>
        </div>
      </form>
    </Form>
  );
}
