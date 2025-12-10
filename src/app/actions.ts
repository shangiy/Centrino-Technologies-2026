"use server";

import { z } from "zod";

const contactSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters."),
  email: z.string().email("Invalid email address."),
  message: z.string().min(10, "Message must be at least 10 characters."),
});

const applicationSchema = z.object({
  fullName: z.string().min(2, "Full name must be at least 2 characters."),
  email: z.string().email("Invalid email address."),
  position: z.string(),
  cv: z.any(),
  coverLetter: z.any(),
});


export type FormState = {
  message: string;
  success: boolean;
};

export async function submitContactForm(
  prevState: FormState,
  formData: FormData
): Promise<FormState> {
  const validatedFields = contactSchema.safeParse({
    name: formData.get("name"),
    email: formData.get("email"),
    message: formData.get("message"),
  });

  if (!validatedFields.success) {
    return {
      message: "There was an error with your submission.",
      success: false,
    };
  }

  // Here you would typically send an email, save to a database, etc.
  // For this demo, we'll just log it and simulate a success response.
  console.log("New contact form submission:", validatedFields.data);

  return {
    message: "Thank you for your message! We will get back to you soon.",
    success: true,
  };
}


export async function submitApplication(
  prevState: FormState,
  formData: FormData
): Promise<FormState> {
  const validatedFields = applicationSchema.safeParse({
    fullName: formData.get("fullName"),
    email: formData.get("email"),
    position: formData.get("position"),
    cv: formData.get("cv"),
    coverLetter: formData.get("coverLetter"),
  });

  if (!validatedFields.success) {
    console.error(validatedFields.error.flatten().fieldErrors);
    return {
      message: "There was an error with your submission. Please check the form.",
      success: false,
    };
  }

  // TODO: Implement email sending with attachments
  // This requires an email service provider like Resend, SendGrid, etc.
  console.log("New application received:", {
    ...validatedFields.data,
    cv: validatedFields.data.cv.name,
    coverLetter: validatedFields.data.coverLetter.name,
  });
  console.log("Recipient email: mushangip0@gmail.com");

  return {
    message: "Thank you for your application! We have received it and will be in touch if you are shortlisted.",
    success: true,
  };
}