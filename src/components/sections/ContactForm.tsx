import { type FormEvent, useState } from "react";
import { zodResolver } from "@hookform/resolvers/zod";
import { motion } from "framer-motion";
import { Mail, MapPin, MessageSquare, Send } from "lucide-react";
import { useForm } from "react-hook-form";
import { toast } from "sonner";
import { z } from "zod";

import { Button } from "@/components/ui/button";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { sendContactMessage } from "@/lib/emailjs";

const formSchema = z.object({
  username: z
    .string()
    .trim()
    .min(2, { message: "Name must be at least 2 characters." })
    .max(80, { message: "Name must be 80 characters or fewer." }),
  email: z
    .string()
    .trim()
    .email({ message: "Please enter a valid email address." })
    .max(254, { message: "Email must be 254 characters or fewer." }),
  message: z
    .string()
    .trim()
    .min(20, { message: "Message must be at least 20 characters long." })
    .max(2000, { message: "Message must be 2000 characters or fewer." }),
  botField: z.string().max(0).optional(),
});

export default function ContactForm() {
  const [isSubmitting, setIsSubmitting] = useState(false);

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    mode: "onTouched",
    defaultValues: { username: "", email: "", message: "", botField: "" },
  });

  async function onSubmit(values: z.infer<typeof formSchema>) {
    if (values.botField) {
      return;
    }

    setIsSubmitting(true);
    try {
      await sendContactMessage({
        username: values.username,
        email: values.email,
        message: values.message,
      });

      toast.success(
        "Message transmitted successfully! I will be in touch soon.",
      );
      form.reset();
    } catch (error) {
      console.error("Contact form submission failed:", error);
      toast.error(
        error instanceof Error
          ? error.message
          : "Failed to send message. Please try again or email me directly.",
      );
    } finally {
      setIsSubmitting(false);
    }
  }

  function handleFormSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    event.stopPropagation();
    void form.handleSubmit(onSubmit)(event);
  }

  return (
    <div className="grid w-full min-w-0 grid-cols-1 gap-8 md:grid-cols-2 md:gap-8 lg:gap-16">
      <motion.div
        initial={{ opacity: 0, x: -20 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
        className="flex min-w-0 flex-col justify-center space-y-6 text-center md:space-y-8 md:text-left"
      >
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
            I am open to full-stack software engineering opportunities,
            production web application development roles, and technical
            collaboration where React, Next.js, Node.js, PostgreSQL, Docker,
            AWS, or CMS workflows are relevant.
          </p>
        </div>

        <div className="space-y-4 pt-2 md:pt-4">
          <div className="flex min-w-0 items-center gap-3 text-muted-foreground transition-colors hover:text-foreground sm:gap-4">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-secondary text-primary">
              <Mail className="h-5 w-5" />
            </div>
            <span className="break-all text-sm font-medium md:text-base">
              kmr.gpt.primary@gmail.com
            </span>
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
      </motion.div>

      <motion.div
        initial={{ opacity: 0, x: 20 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5, delay: 0.2 }}
        className="min-w-0"
      >
        <Form {...form}>
          <form
            onSubmit={handleFormSubmit}
            className="space-y-5"
            noValidate
          >
            <FormField
              control={form.control}
              name="username"
              render={({ field }) => (
                <FormItem>
                  <FormLabel className="font-semibold text-foreground/80">
                    Full Name
                  </FormLabel>
                  <FormControl>
                    <Input
                      placeholder="Your name"
                      autoComplete="name"
                      className="h-12 min-w-0 bg-background text-base focus-visible:ring-primary/50"
                      {...field}
                    />
                  </FormControl>
                  <FormMessage className="text-xs" />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="email"
              render={({ field }) => (
                <FormItem>
                  <FormLabel className="font-semibold text-foreground/80">
                    Email Address
                  </FormLabel>
                  <FormControl>
                    <Input
                      type="email"
                      inputMode="email"
                      autoComplete="email"
                      placeholder="email@company.com"
                      className="h-12 min-w-0 bg-background text-base focus-visible:ring-primary/50"
                      {...field}
                    />
                  </FormControl>
                  <FormMessage className="text-xs" />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="message"
              render={({ field }) => (
                <FormItem>
                  <FormLabel className="font-semibold text-foreground/80">
                    Message
                  </FormLabel>
                  <FormControl>
                    <Textarea
                      placeholder="Tell me about the role, team, technical requirements, or collaboration context..."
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
              disabled={isSubmitting}
            >
              {isSubmitting ? (
                <span className="flex items-center gap-2">
                  <span className="h-4 w-4 animate-spin rounded-full border-2 border-primary-foreground/20 border-t-primary-foreground" />
                  Transmitting...
                </span>
              ) : (
                <span className="flex items-center gap-2">
                  Send Message <Send className="h-4 w-4" />
                </span>
              )}
            </Button>
          </form>
        </Form>
      </motion.div>
    </div>
  );
}
