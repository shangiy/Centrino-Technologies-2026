"use server";

import { z } from "zod";

const contactSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters."),
  email: z.string().email("Invalid email address."),
  message: z.string().min(10, "Message must be at least 10 characters."),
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
