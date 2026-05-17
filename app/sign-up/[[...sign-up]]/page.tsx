import { SignUp } from "@clerk/nextjs";

export default function Page() {
  if (!process.env.NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY) {
    return <div className="grid min-h-screen place-items-center bg-[#05060a] p-5 text-center text-white"><div className="max-w-md rounded-lg border border-white/10 bg-white/5 p-6"><h1 className="text-2xl font-semibold">Connect Clerk to sign up</h1><p className="mt-3 text-slate-300">Add Clerk keys to `.env.local`, restart the app, and this page will render the production authentication flow.</p></div></div>;
  }
  return <div className="grid min-h-screen place-items-center bg-[#05060a] p-5"><SignUp /></div>;
}
