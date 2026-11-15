import { connection } from "next/server";
import { Logo } from "../../components/Navbar";
import LoginForm from "./LoginForm";
import { authConfigured } from "../../lib/auth";

export const instant = false;

export default async function LoginPage() {
  await connection(); // read env at request time, not build time
  return (
    <main className="flex min-h-screen items-center justify-center bg-[#f8fafc] px-5 py-12">
      <div className="w-full max-w-[400px]">
        <div className="flex justify-center pb-6">
          <Logo />
        </div>
        <div className="rounded-2xl border-[0.8px] border-[#e2e8f0] bg-white p-7 shadow-[0_20px_40px_rgba(15,23,43,0.08)]">
          <h1 className="font-outfit text-xl font-bold text-[#0f172b]">Staff sign in</h1>
          <p className="pt-1 text-sm text-[#62748e]">Access the SyntexFlow dashboard.</p>
          <LoginForm configured={authConfigured()} />
        </div>
      </div>
    </main>
  );
}
