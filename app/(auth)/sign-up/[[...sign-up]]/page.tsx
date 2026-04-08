import Navbar from "../../../components/Navbar";
import Footer from "../../../components/Footer";
import { SignUp } from "@clerk/nextjs";

export default function Page() {
  return (
    <div className="min-h-screen bg-[#1c1c1c] text-white flex flex-col">
      <Navbar />
      <main className="flex-1 w-full relative flex items-center justify-center py-14 md:py-20 px-4 sm:px-6 lg:px-8">
        <SignUp 
          appearance={{
            elements: {
              formButtonPrimary: "bg-white hover:bg-gray-200 text-black rounded-xl",
              card: "shadow-2xl rounded-2xl p-8 bg-[#2a2a2a] border border-[#333] text-white",
              headerTitle: "text-2xl font-bold text-white",
              headerSubtitle: "text-gray-400",
              socialButtonsBlockButton: "border border-[#444] hover:bg-[#333] text-white",
              socialButtonsBlockButtonText: "text-white font-medium",
              formFieldInput: "rounded-lg bg-[#1c1c1c] border-[#444] text-white focus:border-white focus:ring-white",
              formFieldLabel: "text-gray-300",
              footerActionText: "text-gray-400",
              footerActionLink: "text-white hover:text-gray-300",
              identityPreviewText: "text-white",
              identityPreviewEditButtonIcon: "text-gray-400 hover:text-white",
              formFieldInputShowPasswordButton: "text-gray-400 hover:text-white",
              dividerLine: "bg-[#444]",
              dividerText: "text-gray-400"
            },
          }}
        />
      </main>
      <Footer />
    </div>
  );
}
