"use client";

import { useActionState, useEffect, useRef } from "react";
import { useFormStatus } from "react-dom";
import { submitApplication, type FormState } from "@/app/actions";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useToast } from "@/hooks/use-toast";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Textarea } from "./ui/textarea";

function SubmitButton() {
  const { pending } = useFormStatus();
  return (
    <Button
      type="submit"
      disabled={pending}
      className="w-full"
      style={{ backgroundColor: "#982461" }}
    >
      {pending ? "Submitting..." : "Submit Application"}
    </Button>
  );
}

export function ApplicationForm({ position }: { position: string }) {
  const initialState: FormState = { message: "", success: false };
  const submitApplicationWithPosition = submitApplication.bind(null);
  const [state, formAction] = useActionState(
    submitApplicationWithPosition,
    initialState
  );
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
    <Card className="max-w-2xl mx-auto">
      <CardHeader>
        <CardTitle>Apply for {position}</CardTitle>
      </CardHeader>
      <CardContent>
        <form ref={formRef} action={formAction} className="space-y-6">
          <input type="hidden" name="position" value={position} />
          <div className="space-y-2">
            <Label htmlFor="fullName">Full Name</Label>
            <Input id="fullName" name="fullName" required />
          </div>
          <div className="space-y-2">
            <Label htmlFor="email">Email Address</Label>
            <Input id="email" name="email" type="email" required />
          </div>
          <div className="space-y-2">
            <Label htmlFor="cv">CV/Resume</Label>
            <Input id="cv" name="cv" type="file" required accept=".pdf,.doc,.docx" />
            <p className="text-xs text-muted-foreground">PDF, DOC, or DOCX formats accepted.</p>
          </div>
          <div className="space-y-2">
            <Label htmlFor="coverLetter">Application Letter (Optional)</Label>
            <Input id="coverLetter" name="coverLetter" type="file" accept=".pdf,.doc,.docx" />
             <p className="text-xs text-muted-foreground">PDF, DOC, or DOCX formats accepted.</p>
          </div>
           <div className="space-y-2">
            <Label htmlFor="otherDocs">Other Relevant Documents (Optional)</Label>
            <Textarea id="otherDocs" name="otherDocs" placeholder="You can add links to your portfolio, GitHub, or other relevant documents here." />
          </div>
          <SubmitButton />
        </form>
      </CardContent>
    </Card>
  );
}
