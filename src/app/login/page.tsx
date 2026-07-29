"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";

const MOCK_PASSWORD = "admin123";
const MOCK_MFA_CODE = "123456";

/**
 * Screen Inventory: "Admin Login (MFA-enforced)". Mocked here with a fixed
 * password/code — a real implementation delegates to an internal SSO/IdP
 * with hardware-key or authenticator-app MFA, not a password at all.
 */
export default function LoginPage() {
  const router = useRouter();
  const [step, setStep] = useState<"password" | "mfa">("password");
  const [password, setPassword] = useState("");
  const [code, setCode] = useState("");
  const [error, setError] = useState("");

  const handlePasswordSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (password !== MOCK_PASSWORD) {
      setError("Incorrect credentials");
      return;
    }
    setError("");
    setStep("mfa");
  };

  const handleMfaSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (code !== MOCK_MFA_CODE) {
      setError("Incorrect verification code");
      return;
    }
    router.push("/dashboard");
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-navy">
      <div className="w-full max-w-sm bg-surfaceCard rounded-card p-8">
        <div className="flex items-center gap-2 mb-8 justify-center">
          <div className="w-7 h-7 rounded bg-tealDark" />
          <span className="font-semibold text-navy tracking-wide">LEBMONEY Admin</span>
        </div>

        {step === "password" ? (
          <form onSubmit={handlePasswordSubmit} className="flex flex-col gap-4">
            <input
              type="email"
              placeholder="Work email"
              className="border border-borderSoft rounded-lg px-3 py-2.5 text-sm"
              required
            />
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Password"
              className="border border-borderSoft rounded-lg px-3 py-2.5 text-sm"
              required
            />
            {error && <p className="text-danger text-xs">{error}</p>}
            <button type="submit" className="bg-teal text-white rounded-lg py-2.5 text-sm font-medium">
              Continue
            </button>
          </form>
        ) : (
          <form onSubmit={handleMfaSubmit} className="flex flex-col gap-4">
            <p className="text-sm text-textSecondary text-center">
              Enter the 6-digit code from your authenticator app
            </p>
            <input
              value={code}
              onChange={(e) => setCode(e.target.value)}
              placeholder="123456"
              maxLength={6}
              className="border border-borderSoft rounded-lg px-3 py-2.5 text-sm text-center tracking-[0.3em]"
              required
            />
            {error && <p className="text-danger text-xs text-center">{error}</p>}
            <button type="submit" className="bg-teal text-white rounded-lg py-2.5 text-sm font-medium">
              Verify & sign in
            </button>
          </form>
        )}
      </div>
    </div>
  );
}
