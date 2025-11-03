import {
  Card,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { BrainCircuit, CloudCog, Code2, ServerCog } from 'lucide-react';

const services = [
  {
    icon: <Code2 className="h-10 w-10 text-accent" />,
    title: 'Web Development',
    description:
      'We build fast, responsive, and scalable web applications using modern frameworks like React and Next.js.',
  },
  {
    icon: <BrainCircuit className="h-10 w-10 text-accent" />,
    title: 'UI/UX & 3D Design',
    description:
      'Our design team specializes in creating intuitive user interfaces and immersive 3D experiences with tools like Spline.',
  },
  {
    icon: <ServerCog className="h-10 w-10 text-accent" />,
    title: 'Backend Solutions',
    description:
      'Robust and secure backend systems tailored to your needs, ensuring your application runs smoothly.',
  },
  {
    icon: <CloudCog className="h-10 w-10 text-accent" />,
    title: 'Cloud & DevOps',
    description:
      'Streamline your development and deployment processes with our expert cloud infrastructure and DevOps services.',
  },
];

export function ServicesSection() {
  return (
    <section
      id="services"
      className="container py-24 sm:py-32 scroll-mt-20"
    >
      <div className="mb-12 text-center">
        <h2 className="font-headline text-3xl font-bold tracking-tight sm:text-4xl">
          Our Services
        </h2>
        <p className="mx-auto mt-4 max-w-2xl text-muted-foreground">
          We offer a comprehensive suite of services to bring your digital
          vision to life.
        </p>
      </div>
      <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
        {services.map((service) => (
          <Card
            key={service.title}
            className="transform-gpu border-2 border-transparent bg-secondary/50 transition-all duration-300 hover:-translate-y-2 hover:border-accent"
          >
            <CardHeader className="items-center text-center">
              <div className="rounded-full bg-primary p-4">{service.icon}</div>
              <CardTitle className="pt-4 font-headline">
                {service.title}
              </CardTitle>
              <CardDescription>{service.description}</CardDescription>
            </CardHeader>
          </Card>
        ))}
      </div>
    </section>
  );
}
