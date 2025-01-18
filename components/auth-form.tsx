"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Checkbox } from "@/components/ui/checkbox";
import { Github, Twitter } from "lucide-react";
import { signIn, SignInResponse } from "next-auth/react";
import { register } from "@/actions/register";

interface AuthFormProps {
  type: "login" | "signup";
}

export default function AuthForm({ type }: AuthFormProps) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [acceptTerms, setAcceptTerms] = useState(false);
  const [rememberMe, setRememberMe] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const searchParams = useSearchParams();
  const router = useRouter();
  // get the parameters from the URL
  const message = searchParams.get("message");
  var callbackUrl = searchParams.get("callbackUrl") ?? "/dashboard";
  const [alert, setAlert] = useState<string | null>(null);

  useEffect(() => {
    if (message) {
      switch (message) {
        case "verify":
          setAlert("Check your email to verify your account");
          break;
        case "reset":
          setAlert("Check your email to reset your password");
          break;
        default:
          break;
      }
    }
  }, [message]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    if (email === "") {
      setError("Email is required");
      setLoading(false);
      return;
    }

    if (password === "") {
      setError("Password is required");
      setLoading(false);
      return;
    }

    if (type === "login") {
      // Sign in
      try {
        const resp: SignInResponse | undefined = await signIn("credentials", {
          email,
          password,
          callbackUrl,
        });
      } catch (error) {
        setError("An error occurred");
        setLoading(false);
      }
    } else {
      // Sign up
      if (name === "") {
        setError("Name is required");
        setLoading(false);
        return;
      }

      if (password !== confirmPassword) {
        setError("Passwords do not match");
        setLoading(false);
        return;
      }
      if (!acceptTerms) {
        setError("You must accept the terms and conditions");
        setLoading(false);
        return;
      }

      // const resp = await fetch("/api/auth/signup", {
      //   method: "POST",
      //   headers: { "Content-Type": "application/json" },
      //   body: JSON.stringify({
      //     name,
      //     email,
      //     password,
      //   }),
      // });

      // setLoading(false);

      // if (resp.ok) {
      //   router.push("/login?message=verify");
      // } else {
      //   const data = await resp.json();
      //   setError(data.message || "An error occurred");
      // }


      const resp = await register({ name, email, password });

      setLoading(false);

      if (resp?.error) {
        setError(resp.error);
      } else {
        router.push("/login?message=verify");
      }


    }
  };

  const handleGoogleLogin = () => {
    setLoading(true);
    signIn("google", { callbackUrl });
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-4">
      {alert && (
        <div className="bg-primary text-white p-4 mb-4 rounded-lg">
          {alert}
          <button onClick={() => setAlert(null)} className="top-0 right-0 p-2">
            <svg
              className="w-4 h-4"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M6 18L18 6M6 6l12 12"
              />
            </svg>
          </button>
        </div>
      )}
      <div className="w-full max-w-md space-y-8">
        <div className="bg-white rounded-lg shadow-lg p-8">
          <h1 className="text-2xl font-semibold text-center mb-8">
            {type === "login" ? "Sign in to our platform" : "Create an account"}
          </h1>

          <form onSubmit={handleSubmit} className="space-y-6">
            {/* TODO: Make this look better and invisible when there is no error */}
            <div className={"text-red-500 text-sm" + (error ? "" : " hidden")}>
              {error}
            </div>
            {type === "signup" && (
              <div className="space-y-2">
                <Label htmlFor="name">Your Name</Label>
                <Input
                  id="name"
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  required
                />
              </div>
            )}
            <div className="space-y-2">
              <Label htmlFor="email">Your Email</Label>
              <Input
                id="email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="password">Your Password</Label>
              <Input
                id="password"
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
            </div>

            {type === "signup" && (
              <div className="space-y-2">
                <Label htmlFor="confirm-password">Confirm Password</Label>
                <Input
                  id="confirm-password"
                  type="password"
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  required
                />
              </div>
            )}

            <div className="flex items-center justify-between">
              {type === "login" ? (
                <>
                  <div className="flex items-center space-x-2">
                    <Checkbox
                      id="remember"
                      checked={rememberMe}
                      onCheckedChange={(checked) =>
                        setRememberMe(checked as boolean)
                      }
                    />
                    <Label htmlFor="remember" className="text-sm">
                      Remember me
                    </Label>
                  </div>
                  <Link
                    href={"/forgot-password?email=" + email}
                    className="text-sm text-primary hover:underline"
                  >
                    Forgot password?
                  </Link>
                </>
              ) : (
                <div className="flex items-center space-x-2">
                  <Checkbox
                    id="terms"
                    checked={acceptTerms}
                    onCheckedChange={(checked) =>
                      setAcceptTerms(checked as boolean)
                    }
                    required
                  />
                  <Label htmlFor="terms" className="text-sm">
                    I agree to the terms and conditions
                  </Label>
                </div>
              )}
            </div>

            <Button type="submit" className="w-full" disabled={loading}>
              {type === "login" ? "Sign in" : "Sign up"}
            </Button>

            <div className="relative">
              
              <div className="absolute inset-0 flex items-center">
                <div className="w-full border-t" />
              </div>
              <div className="relative flex justify-center text-xs uppercase">
                <span className="bg-white px-2 text-muted-foreground">
                  or continue with
                </span>
              </div>
            </div>

            <div className="grid grid-cols-3 gap-3">
              <Button
                variant="outline"
                type="button"
                onClick={handleGoogleLogin}
                className="w-full"
                disabled={loading}
              >
                <svg className="w-4 h-4 mr-2" viewBox="0 0 24 24">
                  <path
                    d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
                    fill="#4285F4"
                  />
                  <path
                    d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                    fill="#34A853"
                  />
                  <path
                    d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
                    fill="#FBBC05"
                  />
                  <path
                    d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
                    fill="#EA4335"
                  />
                </svg>
                Google
              </Button>
              <Button
                variant="outline"
                type="button"
                className="w-full"
                disabled={loading}
              >
                <Twitter className="w-4 h-4 mr-2" />
                Twitter
              </Button>
              <Button
                variant="outline"
                type="button"
                className="w-full"
                disabled={loading}
              >
                <Github className="w-4 h-4 mr-2" />
                GitHub
              </Button>
            </div>

            <div className="text-center text-sm">
              {type === "login" ? (
                <>
                  Not registered?{" "}
                  <Link href="/signup" className="text-primary hover:underline">
                    Create account
                  </Link>
                </>
              ) : (
                <>
                  Already have an account?{" "}
                  <Link href="/login" className="text-primary hover:underline">
                    Login here
                  </Link>
                </>
              )}
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
