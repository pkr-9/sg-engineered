import { type FormEvent, useRef, useState } from "react";
import { zodResolver } from "@hookform/resolvers/zod";
import { CheckCircle2, Mail, MapPin, MessageSquare, Send } from "lucide-react";
import { useForm } from "react-hook-form";

import { Button } from "@/components/ui/button";
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { useInteractive } from "@/hooks/use-interactive";
import { siteConfig } from "@/data/portfolio-data";
import { contactSchema, type ContactFields } from "@/lib/contact";
import { sendContactMessage } from "@/lib/emailjs";

export default function ContactForm() {
  return (
    <div className="grid w-full min-w-0 grid-cols-1 gap-8 md:grid-cols-2 lg:gap-16">
      <div className="flex min-w-0 flex-col justify-center space-y-6 text-center md:space-y-8 md:text-left">
        <div className="space-y-4">
          <div className="mx-auto inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/10 px-3 py-1 text-sm font-semibold tracking-wide text-primary md:mx-0">
            <MessageSquare className="h-4 w-4 shrink-0" />
            <span>Engineering Contact</span>
          </div>
          <h2 className="text-balance text-2xl font-bold tracking-tight text-foreground sm:text-3xl md:text-4xl">
            Contact Me for <br className="hidden lg:block" />
            <span className="text-primary">Engineering Roles</span>
          </h2>
          <p className="mx-auto max-w-md text-sm leading-relaxed text-muted-foreground sm:text-base md:mx-0">
            I am open to Java full-stack and backend engineering opportunities,
            production web application development, and technical collaboration
            using Java, Spring Boot, Spring Security, React, PostgreSQL,
            Docker, and AWS.
          </p>
        </div>

        <div className="space-y-4 pt-2 md:pt-4">
          <div className="flex min-w-0 items-center gap-3 text-muted-foreground transition-colors hover:text-foreground sm:gap-4">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-secondary text-primary">
              <Mail className="h-5 w-5" />
            </div>
            <a href={`mailto:${siteConfig.email}`} className="break-all text-sm font-medium hover:underline md:text-base">
              {siteConfig.email}
            </a>
          </div>
          <div className="flex min-w-0 items-center gap-3 text-muted-foreground sm:gap-4">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-secondary text-primary">
              <MapPin className="h-5 w-5" />
            </div>
            <span className="text-sm font-medium md:text-base">
              Pune, Maharashtra, India
            </span>
          </div>
        </div>
      </div>
      <div className="min-w-0">
        <MessageForm />
      </div>
    </div>
  );
}

export function MessageForm() {
  const interactive = useInteractive();
  const submitting = useRef(false);
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "failed">("idle");
  const pending = status === "sending";
  const form = useForm<ContactFields>({
    resolver: zodResolver(contactSchema),
    mode: "onTouched",
    defaultValues: { username: "", email: "", message: "", botField: "" },
  });

  async function send({ username, email, message }: ContactFields) {
    setStatus("sending");
    try {
      await sendContactMessage({ username, email, message });
      form.reset();
      setStatus("sent");
    } catch {
      setStatus("failed");
    }
  }

  async function handleFormSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    event.stopPropagation();
    if (!interactive || submitting.current) return;

    // Lock before async validation so two events in one render cannot both send.
    submitting.current = true;
    setStatus("idle");
    try {
      await form.handleSubmit(send)(event);
    } finally {
      submitting.current = false;
    }
  }

  return (
    <Form {...form}>
      {!interactive && (
        <p className="static-only text-muted-foreground">
          You can reach me directly by email. The message form requires JavaScript.
        </p>
      )}
      <form
        onSubmit={handleFormSubmit}
        onChange={() => { if (!pending) setStatus("idle"); }}
        className="interactive-only space-y-5"
        aria-label="Contact form"
        aria-busy={pending}
        method="post"
        noValidate
      >
        <FormField
          control={form.control}
          name="username"
          render={({ field }) => (
            <FormItem>
              <FormLabel className="font-semibold">Full Name</FormLabel>
              <FormControl>
                <Input
                  required
                  readOnly={pending}
                  placeholder="Your name"
                  autoComplete="name"
                  className="h-12 min-w-0 bg-background text-base focus-visible:ring-primary/50"
                  {...field}
                />
              </FormControl>
              <FormDescription className="sr-only">2–80 characters</FormDescription>
              <FormMessage className="text-xs" />
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="email"
          render={({ field }) => (
            <FormItem>
              <FormLabel className="font-semibold">Email Address</FormLabel>
              <FormControl>
                <Input
                  required
                  readOnly={pending}
                  type="email"
                  inputMode="email"
                  autoComplete="email"
                  placeholder="email@company.com"
                  className="h-12 min-w-0 bg-background text-base focus-visible:ring-primary/50"
                  {...field}
                />
              </FormControl>
              <FormDescription className="sr-only">Where I can reply to you.</FormDescription>
              <FormMessage className="text-xs" />
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="message"
          render={({ field }) => (
            <FormItem>
              <div className="flex flex-wrap items-baseline justify-between gap-x-2 gap-y-1">
                <FormLabel className="font-semibold">Message</FormLabel>
                <FormDescription className="text-xs">20–2,000 characters</FormDescription>
              </div>
              <FormControl>
                <Textarea
                  required
                  readOnly={pending}
                  placeholder="Tell me about the role or project you have in mind…"
                  className="min-h-[140px] min-w-0 resize-y bg-background text-base focus-visible:ring-primary/50"
                  {...field}
                />
              </FormControl>
              <FormMessage className="text-xs" />
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="botField"
          render={({ field }) => (
            <FormItem className="hidden" aria-hidden="true">
              <FormLabel>Leave this field empty</FormLabel>
              <FormControl>
                <Input tabIndex={-1} autoComplete="off" {...field} />
              </FormControl>
            </FormItem>
          )}
        />

        <Button
          type="submit"
          className="h-12 w-full text-base font-bold tracking-wide shadow-md transition-all hover:shadow-lg"
          disabled={!interactive || pending}
        >
          {pending ? (
            <>
              <span aria-hidden="true" className="h-4 w-4 motion-safe:animate-spin rounded-full border-2 border-primary-foreground/20 border-t-primary-foreground" />
              Sending…
            </>
          ) : (
            <>
              {status === "failed" ? "Try again" : "Send Message"} <Send aria-hidden="true" />
            </>
          )}
        </Button>
      </form>
      <div role="status" aria-atomic="true" className="text-sm leading-relaxed">
        {pending && <span className="sr-only">Sending your message…</span>}
        {status === "sent" && (
          <p className="mt-4 flex items-start gap-2 text-success">
            <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0" aria-hidden="true" />
            Message sent. Thanks for getting in touch!
          </p>
        )}
        {status === "failed" && (
          <p className="mt-4 text-destructive">
            Failed to send message. Please try again or{" "}
            <a className="font-semibold underline underline-offset-2" href={`mailto:${siteConfig.email}`}>
              email me directly
            </a>.
          </p>
        )}
      </div>
    </Form>
  );
}
