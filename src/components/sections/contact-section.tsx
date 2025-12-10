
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
import Image from "next/image";
import { TestimonialsSection } from "./testimonials-section";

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
        className="relative bg-cover bg-center bg-fixed text-white py-20 px-4 sm:px-6 lg:px-8"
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

      <TestimonialsSection />
      
      <div id="contact-form" className="container py-24 sm:py-32 relative px-4 md:px-8">
        <div className="grid gap-12 md:grid-cols-2 items-center">
          <div className="space-y-6 md:pl-12">
            <h2 className="font-headline text-4xl font-bold tracking-tight">
              Building the Future of Finance, Together
            </h2>
            <p className="text-muted-foreground">
              At Centrino Technologies, we don’t just build software, we build lasting partnerships. Our commitment to quality, innovation, and your success is at the heart of everything we do.
            </p>
            <p className="text-muted-foreground">
              When you partner with Centrino Technologies, you’re gaining a dedicated team committed to your long-term success.
            </p>
            <div>
              <h3 className="font-semibold text-lg mb-2">What sets us apart?</h3>
              <ul className="list-disc list-inside text-muted-foreground space-y-1">
                <li>A Passion for Excellence</li>
                <li>Client-Focused Approach</li>
                <li>Future-Proof Technology</li>
              </ul>
            </div>
            <Button
              asChild
              size="lg"
              className="rounded-full px-8 py-6 text-lg"
              style={{ backgroundColor: '#982461', color: 'white' }}
            >
              <Link href="#">Start A Project</Link>
            </Button>
          </div>
          <div>
            <Image 
              src="/Finance-Workforce.png"
              alt="Finance workforce"
              width={600}
              height={400}
              className="rounded-lg shadow-lg"
            />
          </div>
        </div>
        <div className="absolute bottom-0 right-0 w-48 h-24">
            <svg viewBox="0 0 200 100" className="w-full h-full">
              <path d="M0 100 Q 50 100, 50 50 Q 50 0, 100 0" stroke="#982461" strokeWidth="2" fill="none"/>
              <path d="M100 0 Q 150 0, 150 50" stroke="#982461" strokeWidth="2" fill="none"/>
              <circle cx="150" cy="50" r="5" fill="#982461" />
              <path d="M150 50 L 200 50" stroke="#982461" strokeWidth="2" fill="none"/>
              <circle cx="200" cy="50" r="5" fill="#982461" />
            </svg>
        </div>
      </div>
    </section>
  );
}
