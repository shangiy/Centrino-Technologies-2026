import Image from 'next/image';

export default function AboutPage() {
  const stats = [
    { value: '100+', label: 'Projects' },
    { value: '50+', label: 'Clients' },
    { value: '30+', label: 'Team Members' },
    { value: '10+', label: 'Awards' },
  ];

  return (
    <div className="bg-white text-gray-800">
      <header className="py-12 bg-gray-50">
        <h1 className="text-5xl font-bold text-center">About Us</h1>
      </header>
      <main className="container mx-auto py-16 px-4">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div className="space-y-6">
            <h2 className="text-3xl font-bold">
              Welcome To Centrino Technologies
            </h2>
            <p className="text-gray-600 leading-relaxed">
              Centrino Technologies Ltd, with over a decade of experience in the
              financial technology landscape, stands as a beacon of
              technological innovation, offering tailored solutions to
              financial institutions. Our unwavering commitment to excellence
              has positioned us as a trusted partner for institutions seeking
              advanced and customized technology solutions.
            </p>
            <p className="text-gray-600 leading-relaxed">
              With a primary focus on empowering Microfinance Institutions
              (MFIs), Savings and Credit Cooperatives (SACCOs), and various
              financial institutions, Centrino Technologies has consistently
              delivered state-of-the-art products and services that redefine the
              way financial institutions operate and interact with their
              customers.
            </p>
          </div>
          <div>
            <Image
              src="/about.png"
              alt="Centrino Technologies Team"
              width={600}
              height={400}
              className="rounded-lg shadow-lg w-full h-auto"
            />
          </div>
        </div>
      </main>

      <section className="py-16 bg-primary text-primary-foreground">
        <div className="container mx-auto">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            {stats.map((stat) => (
              <div key={stat.label}>
                <h3 className="text-5xl font-bold">{stat.value}</h3>
                <p className="text-lg mt-2 text-primary-foreground/80">
                  {stat.label}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
