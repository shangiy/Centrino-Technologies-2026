import { ApplicationForm } from '@/components/application-form';

export default function CareerPage() {
  return (
    <div className="bg-background text-foreground">
      <header className="py-12 bg-muted/20">
        <h1 className="text-5xl font-bold text-center">Careers</h1>
        <p className="mt-4 text-center text-lg text-muted-foreground">
          Join our mission to build the future of financial technology.
        </p>
      </header>
      <main className="container mx-auto py-16 px-4 space-y-24">
        <div id="internship" className="scroll-mt-20">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold">Internship Program</h2>
            <p className="mt-2 text-muted-foreground max-w-2xl mx-auto">
              Our internship program is designed for ambitious students and
              recent graduates who are passionate about technology and finance.
              Gain hands-on experience, work on real-world projects, and learn
              from industry experts.
            </p>
          </div>
          <ApplicationForm position="Internship" />
        </div>

        <div
          id="attachment"
          className="scroll-mt-20 pt-16 border-t border-border"
        >
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold">Attachment Opportunities</h2>
            <p className="mt-2 text-muted-foreground max-w-2xl mx-auto">
              We offer industrial attachment placements for students pursuing
              diploma or degree courses in relevant fields. This is a great
              opportunity to apply your academic knowledge in a practical,
              fast-paced environment.
            </p>
          </div>
          <ApplicationForm position="Attachment" />
        </div>
      </main>
    </div>
  );
}
