"use client";

import { useActionState } from "react";
import { useFormStatus } from "react-dom";
import { submitContactForm, type FormState } from "@/app/actions";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { useEffect, useRef } from "react";
import { useToast } from "@/hooks/use-toast";
import Link from 'next/link';

function SubmitButton() {
  const { pending } = useFormStatus();
  return (
    <Button type="submit" disabled={pending} className="w-full">
      {pending ? "Sending..." : "Send Message"}
    </Button>
  );
}

export function ContactSection() {
  const initialState: FormState = { message: "", success: false };
  const [state, formAction] = useActionState(submitContactForm, initialState);
  const formRef = useRef<HTMLFormElement>(null);
  const { toast } = useToast();

  useEffect(() => {
    if (state.message) {
      if (state.success) {
        toast({
          title: "Success!",
          description: state.message,
        });
        formRef.current?.reset();
      } else {
        toast({
          title: "Error",
          description: state.message,
          variant: "destructive",
        });
      }
    }
  }, [state, toast]);

  return (
    <section id="contact" className="scroll-mt-20 relative w-full">
      <div
        className="relative bg-cover bg-center text-white py-20 px-4 sm:px-6 lg:px-8"
        style={{ backgroundImage: "url('/Sacco_Conference.png')" }}
      >
        <div className="absolute inset-0 bg-black/60" />
        <div className="relative container mx-auto flex flex-col md:flex-row items-center justify-between gap-8">
          <div className="md:w-2/3 space-y-4">
            <h2 className="text-4xl md:text-5xl font-bold">
              Ready to Transform Your
              <br />
              Financial Institution?
            </h2>
            <p className="text-lg text-white/80 max-w-2xl">
              Contact us today for a free consultation and discover how our
              innovative technology solutions can help you achieve your goals.
            </p>
          </div>
          <div className="md:w-1/3 text-center md:text-right">
            <Button
              asChild
              size="lg"
              className="rounded-full bg-[#982461] hover:bg-[#982461]/90 text-white px-8 py-6 text-lg"
            >
              <Link href="#contact-form">Let's Get Started</Link>
            </Button>
          </div>
        </div>
      </div>
      
      <div id="contact-form" className="container py-24 sm:py-32">
        <div className="grid gap-12 md:grid-cols-2">
          <div className="space-y-4 md:pl-12">
            <h2 className="font-headline text-3xl font-bold tracking-tight sm:text-4xl">
              Let's Build Something
              <br />
              <span className="text-accent">Extraordinary</span> Together.
            </h2>
            <p className="text-muted-foreground">
              Have a project in mind or just want to say hello? Drop us a line. We're
              excited to hear from you and explore how we can turn your ideas into
              reality.
            </p>
            <div className="text-sm text-muted-foreground">
              <p>Email: contact@centrino.tech</p>
              <p>Phone: +1 (555) 123-4567</p>
            </div>
          </div>
          <form ref={formRef} action={formAction} className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="name">Name</Label>
              <Input id="name" name="name" placeholder="Your Name" required />
            </div>
            <div className="space-y-2">
              <Label htmlFor="email">Email</Label>
              <Input
                id="email"
                name="email"
                type="email"
                placeholder="your@email.com"
                required
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="message">Message</Label>
              <Textarea
                id="message"
                name="message"
                placeholder="Tell us about your project..."
                required
                className="min-h-[150px]"
              />
            </div>
            <SubmitButton />
          </form>
        </div>
      </div>
    </section>
  );
}