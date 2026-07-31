"use client";

import { motion } from "framer-motion";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { toast } from "sonner";
import { Send } from "lucide-react";
import { contactSchema, type ContactInput } from "@/lib/validations";
import { Button } from "@/components/ui/button";
import { Input, Textarea, Label } from "@/components/ui/input";

const fieldVariants = {
  hidden: { opacity: 0, y: 24 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { delay: 0.08 * i, duration: 0.7, ease: [0.22, 1, 0.36, 1] as const },
  }),
};

export function ContactForm() {
  const form = useForm<ContactInput>({
    resolver: zodResolver(contactSchema),
    defaultValues: { name: "", email: "", subject: "", message: "" },
  });

  const onSubmit = form.handleSubmit(async (values) => {
    const res = await fetch("/api/contact", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(values),
    });
    if (!res.ok) {
      toast.error("Message could not be sent. Please try again.");
      return;
    }
    toast.success("Message sent — I'll be in touch soon.");
    form.reset();
  });

  const { errors, isSubmitting } = form.formState;

  return (
    <motion.form
      onSubmit={onSubmit}
      noValidate
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-10%" }}
      className="space-y-6"
    >
      <div className="grid gap-6 sm:grid-cols-2">
        <motion.div custom={0} variants={fieldVariants}>
          <Label htmlFor="contact-name">Name</Label>
          <Input id="contact-name" placeholder="Your name" {...form.register("name")} />
          {errors.name && <p className="mt-1.5 text-xs text-red-500">{errors.name.message}</p>}
        </motion.div>
        <motion.div custom={1} variants={fieldVariants}>
          <Label htmlFor="contact-email">Email</Label>
          <Input
            id="contact-email"
            type="email"
            placeholder="you@example.com"
            {...form.register("email")}
          />
          {errors.email && <p className="mt-1.5 text-xs text-red-500">{errors.email.message}</p>}
        </motion.div>
      </div>

      <motion.div custom={2} variants={fieldVariants}>
        <Label htmlFor="contact-subject">Subject (optional)</Label>
        <Input
          id="contact-subject"
          placeholder="Wedding enquiry, campaign brief…"
          {...form.register("subject")}
        />
      </motion.div>

      <motion.div custom={3} variants={fieldVariants}>
        <Label htmlFor="contact-message">Message</Label>
        <Textarea
          id="contact-message"
          rows={6}
          placeholder="Tell me about your project, dates, and vision…"
          {...form.register("message")}
        />
        {errors.message && <p className="mt-1.5 text-xs text-red-500">{errors.message.message}</p>}
      </motion.div>

      <motion.div custom={4} variants={fieldVariants}>
        <Button type="submit" variant="gold" size="lg" disabled={isSubmitting}>
          {isSubmitting ? "Sending…" : "Send Message"} <Send className="h-4 w-4" />
        </Button>
      </motion.div>
    </motion.form>
  );
}
