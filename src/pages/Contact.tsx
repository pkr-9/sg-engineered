import ContactForm from "@/components/sections/ContactForm";

export default function Contact() {
  return (
    <div className="flex flex-col w-full min-h-screen bg-transparent pt-32 pb-16">
      <div className="container max-w-4xl">
        <div className="bg-card border border-border rounded-2xl p-8 md:p-12 shadow-sm">
          <ContactForm />
        </div>
      </div>
    </div>
  );
}
