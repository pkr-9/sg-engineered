import { useState } from "react";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { toast } from "sonner";
import { motion } from "framer-motion";
import { Send, Mail, MapPin, MessageSquare } from "lucide-react";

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

const formSchema = z.object({
  username: z
    .string()
    .min(2, { message: "Name must be at least 2 characters." }),
  email: z.string().email({ message: "Please enter a valid email address." }),
  message: z
    .string()
    .min(10, { message: "Message must be at least 10 characters long." }),
});

export default function Contact() {
  const [isSubmitting, setIsSubmitting] = useState(false);

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: { username: "", email: "", message: "" },
  });

  // Simulate a network request for a better UX
  async function onSubmit(values: z.infer<typeof formSchema>) {
    setIsSubmitting(true);

    // Simulate API call delay
    await new Promise((resolve) => setTimeout(resolve, 1000));

    console.log(values);
    toast.success("Message transmitted successfully! I will be in touch soon.");
    form.reset();
    setIsSubmitting(false);
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-8 lg:gap-16 w-full">
      {/* Left Column: Contact Info & Copy */}
      <motion.div
        initial={{ opacity: 0, x: -20 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
        className="flex flex-col justify-center space-y-8"
      >
        <div className="space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 text-primary text-sm font-semibold tracking-wide border border-primary/20">
            <MessageSquare className="w-4 h-4" />
            <span>Connection Portal</span>
          </div>
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-foreground">
            Let's build something <br className="hidden lg:block" />
            <span className="text-primary">exceptional.</span>
          </h2>
          <p className="text-muted-foreground leading-relaxed max-w-md">
            Whether you have a question, a project proposal, or just want to
            connect about software architecture, my inbox is always open.
          </p>
        </div>

        <div className="space-y-4 pt-4">
          <div className="flex items-center gap-4 text-muted-foreground hover:text-foreground transition-colors">
            <div className="w-10 h-10 rounded-full bg-secondary flex items-center justify-center text-primary shrink-0">
              <Mail className="w-5 h-5" />
            </div>
            <span className="font-medium text-sm md:text-base">
              pappukumar9999@yahoo.com
            </span>
          </div>
          <div className="flex items-center gap-4 text-muted-foreground">
            <div className="w-10 h-10 rounded-full bg-secondary flex items-center justify-center text-primary shrink-0">
              <MapPin className="w-5 h-5" />
            </div>
            <span className="font-medium text-sm md:text-base">
              Pune, Maharashtra, India
            </span>
          </div>
        </div>
      </motion.div>

      {/* Right Column: The Form */}
      <motion.div
        initial={{ opacity: 0, x: 20 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5, delay: 0.2 }}
      >
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-5">
            <FormField
              control={form.control}
              name="username"
              render={({ field }) => (
                <FormItem>
                  <FormLabel className="text-foreground/80 font-semibold">
                    Full Name
                  </FormLabel>
                  <FormControl>
                    <Input
                      placeholder="..........."
                      className="bg-background focus-visible:ring-primary/50 h-12"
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
                  <FormLabel className="text-foreground/80 font-semibold">
                    Email Address
                  </FormLabel>
                  <FormControl>
                    <Input
                      placeholder="email@company.com"
                      className="bg-background focus-visible:ring-primary/50 h-12"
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
                  <FormLabel className="text-foreground/80 font-semibold">
                    Project Details
                  </FormLabel>
                  <FormControl>
                    <Textarea
                      placeholder="Tell me about your system requirements, timeline, and goals..."
                      className="min-h-[140px] bg-background focus-visible:ring-primary/50 resize-y"
                      {...field}
                    />
                  </FormControl>
                  <FormMessage className="text-xs" />
                </FormItem>
              )}
            />

            <Button
              type="submit"
              className="w-full h-12 text-base font-bold tracking-wide shadow-md hover:shadow-lg transition-all"
              disabled={isSubmitting}
            >
              {isSubmitting ? (
                <span className="flex items-center gap-2">
                  <span className="w-4 h-4 border-2 border-white/20 border-t-white rounded-full animate-spin" />
                  Transmitting...
                </span>
              ) : (
                <span className="flex items-center gap-2">
                  Send Message <Send className="w-4 h-4" />
                </span>
              )}
            </Button>
          </form>
        </Form>
      </motion.div>
    </div>
  );
}
