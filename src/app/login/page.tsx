
"use client";

import { useState, useEffect } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { Button } from "@/components/ui/button";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Loader2, ArrowRight } from "lucide-react";
import Link from "next/link";
import { authenticate } from "@/app/actions";
import { useToast } from "@/hooks/use-toast";
import { Skeleton } from "@/components/ui/skeleton";
import { Logo } from "@/components/logo";
import { Separator } from "@/components/ui/separator";
import { signInWithGoogle, signInWithGithub } from "@/lib/firebase/auth";

const loginSchema = z.object({
  email: z.string().email({ message: "Invalid email address." }),
  password: z
    .string()
    .min(1, { message: "Password tidak boleh kosong." }),
});

type LoginFormValues = z.infer<typeof loginSchema>;

function LoginPageContent() {
  const [isLoading, setIsLoading] = useState(false);
  const { toast } = useToast();

  const form = useForm<LoginFormValues>({
    resolver: zodResolver(loginSchema),
    defaultValues: {
      email: "",
      password: "",
    },
  });

  useEffect(() => {
    if (typeof window !== 'undefined') {
      localStorage.removeItem('loggedInUser');
    }
  }, [])

  const onSubmit = async (data: LoginFormValues) => {
    setIsLoading(true);
    if (typeof window !== 'undefined') {
      localStorage.setItem('loggedInUser', data.email);
    }

    try {
      await authenticate(data);
    } catch (error) {
      if (error instanceof Error && error.message === 'NEXT_REDIRECT') {
          throw error;
      }
      
      if (error instanceof Error) {
        toast({
          variant: "destructive",
          title: "Login Gagal",
          description: error.message,
        });
      }
      if (typeof window !== 'undefined') {
        localStorage.removeItem('loggedInUser');
      }
    } finally {
      setIsLoading(false);
    }
  };
  
  const handleSocialLogin = async (provider: 'google' | 'github') => {
      setIsLoading(true);
      try {
        if (provider === 'google') await signInWithGoogle();
        if (provider === 'github') await signInWithGithub();
      } catch (error) {
         if (error instanceof Error && error.message !== 'NEXT_REDIRECT') {
            toast({
                variant: "destructive",
                title: "Login Gagal",
                description: error.message,
            });
         }
      } finally {
        setIsLoading(false);
      }
  };

  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-slate-50 p-4 font-body">
      <div className="w-full max-w-md rounded-xl bg-white p-8 shadow-xl border">
         <div className="text-center mb-8">
            <Link href="/" className="flex justify-center items-center gap-3 mb-4">
              <Logo />
            </Link>
             <h1 className="text-2xl font-bold text-foreground">Login Akun</h1>
             <p className="text-md text-muted-foreground">Sistem Informasi Akademik TKJ</p>
          </div>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
            <FormField
              control={form.control}
              name="email"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Email</FormLabel>
                  <FormControl>
                    <Input
                      placeholder="you@gmail.com"
                      {...field}
                      disabled={isLoading}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="password"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Password</FormLabel>
                  <FormControl>
                    <Input
                      type="password"
                      placeholder="••••••••"
                      {...field}
                      disabled={isLoading}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <Button type="submit" className="w-full" disabled={isLoading}>
              {isLoading ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : 'Login'}
              {!isLoading && <ArrowRight className="ml-2 h-4 w-4" />}
            </Button>
          </form>
        </Form>
        <div className="relative my-6">
            <div className="absolute inset-0 flex items-center">
                <span className="w-full border-t" />
            </div>
            <div className="relative flex justify-center text-xs uppercase">
                <span className="bg-white px-2 text-muted-foreground">
                Or continue with
                </span>
            </div>
        </div>

        <div className="grid grid-cols-3 gap-3">
            <Button variant="outline" disabled={isLoading} onClick={() => handleSocialLogin('google')}>
                <svg className="mr-2 h-4 w-4" viewBox="0 0 24 24">
                    <path fill="currentColor" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" />
                    <path fill="currentColor" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.8 0-5.18-1.89-6.03-4.43H2.39v2.84C4.18 20.83 7.82 23 12 23z" />
                    <path fill="currentColor" d="M5.97 14.25c-.21-.66-.33-1.35-.33-2.05s.12-1.39.33-2.05V7.31H2.39c-.75 1.48-1.19 3.1-1.19 4.84s.44 3.36 1.19 4.84l3.58-2.74z" />
                    <path fill="currentColor" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.82 1 4.18 3.17 2.39 6.22l3.58 2.74c.85-2.54 3.23-4.43 6.03-4.43z" />
                </svg>
                Google
            </Button>
            <Button variant="outline" disabled={isLoading} onClick={() => handleSocialLogin('github')}>
                <svg className="mr-2 h-4 w-4" viewBox="0 0 24 24">
                    <path fill="currentColor" d="M12 1.27a11 11 0 00-3.48 21.46c.55.1.73-.24.73-.53v-1.84c-3.03.66-3.67-1.46-3.67-1.46-.5-1.27-1.22-1.61-1.22-1.61-1-.68.08-.67.08-.67 1.1.08 1.68 1.13 1.68 1.13.98 1.68 2.56 1.2 3.18.92.1-.72.38-1.2.7-1.48-2.43-.28-4.98-1.22-4.98-5.42 0-1.2.43-2.18 1.13-2.95-.11-.28-.49-1.4.11-2.91 0 0 .92-.3 3 1.12a10.4 10.4 0 012.73-.37c.91 0 1.83.12 2.73.37 2.08-1.42 3-1.12 3-1.12.6 1.51.22 2.63.11 2.91.7.77 1.13 1.75 1.13 2.95 0 4.21-2.55 5.14-5 5.42.39.34.73.98.73 1.98v2.93c0 .29.18.63.73.53A11 11 0 0012 1.27" />
                </svg>
                GitHub
            </Button>
            <Button variant="outline" disabled={true}>
                 <svg className="mr-2 h-4 w-4" viewBox="0 0 24 24">
                    <path fill="currentColor" d="M12.032 0L6.24 9.117v10.51h4.087V14.81h3.426v4.817h4.086V9.117L12.032 0zm.01 5.96L15.348 9.1H8.715l3.327-3.14zm-4.142 5.093h8.283v2.164H7.9v-2.164z"/>
                </svg>
                Yahoo
            </Button>
        </div>
        <div className="text-center text-sm text-muted-foreground pt-6 mt-6 border-t">
            Belum punya akun?{" "}
            <Link href="/signup" className="text-primary hover:underline font-medium">
              Daftar di sini
            </Link>
        </div>
      </div>
       <footer className="mt-8 text-center text-sm text-muted-foreground">
          <p>&copy; {new Date().getFullYear()} SIAKAD TKJ. Dibuat untuk SMKN 1 Karawang.</p>
        </footer>
    </main>
  );
}


export default function Page() {
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    setIsMounted(true);
  }, []);

  if (!isMounted) {
    return (
      <main className="flex min-h-screen flex-col items-center justify-center bg-slate-50 p-4">
        <Skeleton className="h-[580px] w-full max-w-md rounded-xl bg-white" />
      </main>
    )
  }

  return <LoginPageContent />;
}
