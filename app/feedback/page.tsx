import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export default function FeedbackPage() {
  return (
    <div className="min-h-screen bg-[#1c1c1c] text-white flex flex-col py-24 px-6 md:px-10">
      <div className="max-w-3xl mx-auto w-full">
        <Link href="/" className="inline-flex items-center gap-2 text-sm text-white/50 hover:text-white mb-16 transition-colors">
          <ArrowLeft className="w-4 h-4" />
          Back to Home
        </Link>
        <h1 className="text-4xl md:text-5xl font-medium tracking-tight mb-8">Feedback.</h1>
        <p className="text-lg text-white/60 mb-12">
          We are constantly improving Blue Board based on your feedback. Please let us know what you think, what features you are missing, or any bugs you encountered.
        </p>
        
        <form className="flex flex-col gap-6">
          <textarea 
            rows={6}
            placeholder="Your thoughts..."
            className="w-full bg-white/5 border border-white/10 rounded-lg p-4 text-white focus:outline-none focus:border-white/30 transition-colors resize-none"
          />
          <button 
            type="button"
            className="self-start bg-white text-[#1c1c1c] font-semibold px-8 py-3 rounded-md hover:bg-white/90 transition-all"
          >
            Submit Feedback
          </button>
        </form>
      </div>
    </div>
  );
}
