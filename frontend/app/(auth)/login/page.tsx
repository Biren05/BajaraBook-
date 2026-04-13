"use client"

import { useState } from "react"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { Eye, EyeOff, Mail, Lock, BookOpen, ArrowRight, Github, Chrome } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Checkbox } from "@/components/ui/checkbox"
import { cn } from "@/lib/utils"

export default function LoginPage() {
  const router = useRouter()
  const [showPassword, setShowPassword] = useState(false)
  const [isLoading, setIsLoading] = useState(false)
  const [formData, setFormData] = useState({
    email: "",
    password: "",
    rememberMe: false,
  })
  const [errors, setErrors] = useState<{ email?: string; password?: string }>({})

  const validateForm = () => {
    const newErrors: { email?: string; password?: string } = {}
    if (!formData.email) {
      newErrors.email = "Email is required"
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = "Please enter a valid email"
    }
    if (!formData.password) {
      newErrors.password = "Password is required"
    } else if (formData.password.length < 6) {
      newErrors.password = "Password must be at least 6 characters"
    }
    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!validateForm()) return

    setIsLoading(true)
    // Simulate login
    await new Promise((resolve) => setTimeout(resolve, 1500))
    setIsLoading(false)
    router.push("/")
  }

  return (
    <div className="min-h-screen flex">
      {/* Left Side - Decorative */}
      <div className="hidden lg:flex lg:w-1/2 bg-primary relative overflow-hidden">
        {/* Background Pattern */}
        <div className="absolute inset-0 opacity-10">
          <div className="absolute inset-0" style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23C9A962' fill-opacity='0.4'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
          }} />
        </div>

        {/* Floating Books Animation */}
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="relative w-full max-w-lg">
            {/* Animated Book Stack */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">
              <div className="animate-float">
                <div className="w-48 h-64 bg-gold/20 rounded-lg transform rotate-[-8deg] absolute -left-8 -top-4 backdrop-blur-sm border border-gold/30" />
                <div className="w-48 h-64 bg-gold/30 rounded-lg transform rotate-[-4deg] absolute -left-4 -top-2 backdrop-blur-sm border border-gold/40" />
                <div className="w-48 h-64 bg-gradient-to-br from-gold to-gold-dark rounded-lg shadow-2xl flex items-center justify-center backdrop-blur-sm">
                  <BookOpen className="w-20 h-20 text-primary" />
                </div>
              </div>
            </div>

            {/* Floating Elements */}
            <div className="absolute top-10 right-10 w-16 h-16 bg-gold/20 rounded-full animate-pulse" />
            <div className="absolute bottom-20 left-10 w-12 h-12 bg-gold/30 rounded-full animate-bounce" style={{ animationDelay: "0.5s" }} />
            <div className="absolute top-40 left-20 w-8 h-8 bg-gold/40 rounded-full animate-ping" style={{ animationDuration: "2s" }} />
          </div>
        </div>

        {/* Content */}
        <div className="relative z-10 flex flex-col justify-between p-12 text-primary-foreground">
          <Link href="/" className="flex items-center gap-2">
            <span className="text-3xl font-serif font-bold tracking-tight">
              <span className="text-primary-foreground">Bajar</span>
              <span className="text-gold">Book</span>
            </span>
          </Link>

          <div className="max-w-md">
            <h1 className="text-4xl font-serif font-bold mb-4">
              Welcome back, <span className="text-gold">Book Lover!</span>
            </h1>
            <p className="text-primary-foreground/80 text-lg leading-relaxed">
              Sign in to access your reading list, track orders, and discover personalized recommendations from our curated collection.
            </p>

            <div className="mt-8 flex items-center gap-6">
              <div className="text-center">
                <p className="text-3xl font-bold text-gold">50K+</p>
                <p className="text-sm text-primary-foreground/70">Books</p>
              </div>
              <div className="h-12 w-px bg-primary-foreground/20" />
              <div className="text-center">
                <p className="text-3xl font-bold text-gold">10K+</p>
                <p className="text-sm text-primary-foreground/70">Authors</p>
              </div>
              <div className="h-12 w-px bg-primary-foreground/20" />
              <div className="text-center">
                <p className="text-3xl font-bold text-gold">100K+</p>
                <p className="text-sm text-primary-foreground/70">Readers</p>
              </div>
            </div>
          </div>

          <p className="text-primary-foreground/60 text-sm">
            2024 BajarBook. All rights reserved.
          </p>
        </div>
      </div>

      {/* Right Side - Login Form */}
      <div className="w-full lg:w-1/2 flex items-center justify-center p-8 bg-background">
        <div className="w-full max-w-md">
          {/* Mobile Logo */}
          <div className="lg:hidden text-center mb-8">
            <Link href="/" className="inline-flex items-center gap-2">
              <span className="text-3xl font-serif font-bold tracking-tight">
                <span className="text-primary">Bajar</span>
                <span className="text-gold">Book</span>
              </span>
            </Link>
          </div>

          <div className="text-center mb-8">
            <h2 className="text-3xl font-serif font-bold text-foreground mb-2">Sign In</h2>
            <p className="text-muted-foreground">
              Enter your credentials to access your account
            </p>
          </div>

          {/* Social Login */}
          <div className="flex gap-4 mb-6">
            <Button
              variant="outline"
              className="flex-1 border-border hover:border-gold hover:bg-gold/5 transition-all duration-300"
            >
              <Chrome className="w-5 h-5 mr-2" />
              Google
            </Button>
          </div>

          <div className="relative my-6">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-border" />
            </div>
            <div className="relative flex justify-center text-sm">
              <span className="bg-background px-4 text-muted-foreground">or continue with email</span>
            </div>
          </div>

          {/* Login Form */}
          <form onSubmit={handleSubmit} className="space-y-5">
            <div className="space-y-2">
              <label htmlFor="email" className="text-sm font-medium text-foreground">
                Email Address
              </label>
              <div className="relative">
                <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                <Input
                  id="email"
                  type="email"
                  placeholder="Enter your email"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  className={cn(
                    "pl-10 h-12 border-border focus:border-gold focus:ring-gold/20 transition-all",
                    errors.email && "border-destructive focus:border-destructive"
                  )}
                />
              </div>
              {errors.email && (
                <p className="text-sm text-destructive animate-fade-in">{errors.email}</p>
              )}
            </div>

            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <label htmlFor="password" className="text-sm font-medium text-foreground">
                  Password
                </label>
                <Link
                  href="/forgot-password"
                  className="text-sm text-gold hover:text-gold-dark transition-colors"
                >
                  Forgot Password?
                </Link>
              </div>
              <div className="relative">
                <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                <Input
                  id="password"
                  type={showPassword ? "text" : "password"}
                  placeholder="Enter your password"
                  value={formData.password}
                  onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                  className={cn(
                    "pl-10 pr-10 h-12 border-border focus:border-gold focus:ring-gold/20 transition-all",
                    errors.password && "border-destructive focus:border-destructive"
                  )}
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground transition-colors"
                >
                  {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                </button>
              </div>
              {errors.password && (
                <p className="text-sm text-destructive animate-fade-in">{errors.password}</p>
              )}
            </div>

            <div className="flex items-center gap-2">
              <Checkbox
                id="remember"
                checked={formData.rememberMe}
                onCheckedChange={(checked) =>
                  setFormData({ ...formData, rememberMe: checked as boolean })
                }
                className="border-border data-[state=checked]:bg-gold data-[state=checked]:border-gold"
              />
              <label htmlFor="remember" className="text-sm text-muted-foreground cursor-pointer">
                Remember me for 30 days
              </label>
            </div>

            <Button
              type="submit"
              disabled={isLoading}
              className="w-full h-12 bg-gold text-primary hover:bg-gold-dark transition-all duration-300 font-semibold group"
            >
              {isLoading ? (
                <div className="flex items-center gap-2">
                  <div className="w-5 h-5 border-2 border-primary/30 border-t-primary rounded-full animate-spin" />
                  Signing In...
                </div>
              ) : (
                <span className="flex items-center gap-2">
                  Sign In
                  <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </span>
              )}
            </Button>
          </form>

          <p className="mt-8 text-center text-muted-foreground">
            Don&apos;t have an account?{" "}
            <Link href="/signup" className="text-gold hover:text-gold-dark font-semibold transition-colors">
              Create Account
            </Link>
          </p>

          {/* Trust Badges */}
          <div className="mt-8 pt-8 border-t border-border">
            <div className="flex items-center justify-center gap-8 text-muted-foreground">
              <div className="flex items-center gap-2 text-sm">
                <div className="w-8 h-8 rounded-full bg-gold/10 flex items-center justify-center">
                  <Lock className="w-4 h-4 text-gold" />
                </div>
                <span>Secure Login</span>
              </div>
              <div className="flex items-center gap-2 text-sm">
                <div className="w-8 h-8 rounded-full bg-gold/10 flex items-center justify-center">
                  <BookOpen className="w-4 h-4 text-gold" />
                </div>
                <span>50K+ Books</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
