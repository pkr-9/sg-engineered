import ContactForm from "@/components/sections/ContactForm";

export default function Contact() {
  return (
    <div className="flex min-h-screen w-full flex-col bg-transparent pb-16 pt-28 sm:pt-32 md:pt-36">
      <div className="container max-w-5xl">
        <div className="rounded-2xl border border-border bg-card p-5 shadow-sm sm:p-8 lg:p-12">
          <ContactForm />
        </div>
      </div>
    </div>
  );
}
