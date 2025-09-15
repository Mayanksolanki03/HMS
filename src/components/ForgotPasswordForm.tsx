import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Mail, ArrowLeft } from "lucide-react";
import { Link } from "react-router-dom";

export const ForgotPasswordForm = () => {
  const [email, setEmail] = useState("");
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Handle forgot password logic here
    console.log("Reset password requested for:", email);
    setIsSubmitted(true);
  };

  const handleSendResetLink = () => {
    // Handle sending reset link again
    console.log("Resending reset link to:", email);
  };

  return (
    <div className="min-h-screen bg-background flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-5xl font-bold text-foreground mb-2">Clinic Management</h1>
          <p className="text-lg text-muted-foreground">Reset your password</p>
        </div>

        {/* Forgot Password Form */}
        <div className="bg-gradient-to-br from-healthcare-gradient-start to-healthcare-gradient-end rounded-3xl p-8 shadow-lg">
          <div className="mb-6">
            <h2 className="text-2xl font-semibold text-foreground mb-2">Forgot password</h2>
            <p className="text-muted-foreground">
              Enter your email address and we'll send you a link to reset your password
            </p>
          </div>

          {!isSubmitted ? (
            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Email Field */}
              <div>
                <label htmlFor="email" className="block text-sm font-medium text-foreground mb-2">
                  Email
                </label>
                <div className="relative">
                  <Mail className="absolute left-4 top-1/2 transform -translate-y-1/2 text-muted-foreground h-5 w-5" />
                  <Input
                    id="email"
                    type="email"
                    placeholder="name@clinic.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="pl-12 h-14 bg-healthcare-light border-2 border-border rounded-2xl placeholder:text-muted-foreground focus:ring-2 focus:ring-primary"
                    required
                  />
                </div>
              </div>

              {/* Send Reset Link Button */}
              <Button
                type="submit"
                className="w-full h-14 bg-primary hover:bg-primary/90 text-primary-foreground font-medium text-lg rounded-2xl"
              >
                Send reset link
              </Button>
            </form>
          ) : (
            <div className="space-y-6">
              {/* Success Message */}
              <div className="bg-success-background border border-success/20 rounded-2xl p-4">
                <div className="text-success">
                  <h3 className="font-semibold mb-2">Check your email</h3>
                  <p className="text-sm">
                    We've sent a password reset link to {email}.
                  </p>
                  <p className="text-sm">
                    Please check your inbox and follow the instructions.
                  </p>
                </div>
              </div>

              {/* Send Again Button */}
              <Button
                onClick={handleSendResetLink}
                className="w-full h-14 bg-primary hover:bg-primary/90 text-primary-foreground font-medium text-lg rounded-2xl"
              >
                Send reset link
              </Button>
            </div>
          )}

          {/* Back to Login Button */}
          <div className="mt-6">
            <Link to="/">
              <Button
                variant="secondary"
                className="w-full h-14 bg-primary/80 hover:bg-primary/70 text-primary-foreground font-medium text-lg rounded-2xl flex items-center justify-center gap-2"
              >
                <ArrowLeft className="h-5 w-5" />
                Back to login
              </Button>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};