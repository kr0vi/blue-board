import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export default function ContactPage() {
  return (
    <div className="min-h-screen bg-[#1c1c1c] text-white flex flex-col py-24 px-6 md:px-10">
      <div className="max-w-3xl mx-auto w-full">
        <Link href="/" className="inline-flex items-center gap-2 text-sm text-white/50 hover:text-white mb-16 transition-colors">
          <ArrowLeft className="w-4 h-4" />
          Back to Home
        </Link>
        <h1 className="text-4xl md:text-5xl font-medium tracking-tight mb-8">Contact.</h1>
        <p className="text-lg text-white/60 mb-12">
          Have an inquiry, a business proposal, or just want to say hi? Get in touch with the developer.
        </p>

        <div className="flex flex-col gap-4 text-lg">
          <div className="flex bg-white/5 border border-white/10 p-6 rounded-xl">
             <span className="text-white/50 w-32">Email</span>
             <span className="font-medium text-white/90">hello@blueboard.dev</span>
          </div>
          <div className="flex bg-white/5 border border-white/10 p-6 rounded-xl">
             <span className="text-white/50 w-32">Twitter/X</span>
             <Link href="#" className="font-medium text-white/90 hover:underline">@krovi_dev</Link>
          </div>
        </div>
      </div>
    </div>
  );
}
