import { services } from '@/lib/data';
import { notFound } from 'next/navigation';
import Image from 'next/image';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Globe } from 'lucide-react';
import { Button } from '@/components/ui/button';
import Link from 'next/link';

export default function ServicePage({ params }: { params: { slug: string } }) {
  const service = services.find((s) => s.slug === params.slug);

  if (!service) {
    notFound();
  }

  const serviceImage = PlaceHolderImages.find((img) => img.id === (service.imageUrl || service.slug));

  const renderFeatures = () => {
    if (service.slug === 'mobile-banking' && service.mobileBankingFeatures) {
      return (
        <>
          <div className="grid md:grid-cols-3 gap-8 text-foreground">
            {service.mobileBankingFeatures.map((feature, index) => (
              <Card key={index} className="bg-card shadow-lg rounded-lg overflow-hidden flex flex-col"
                style={{
                  backgroundColor: index === 1 ? '#982461' : '#4c0c30'
                }}
              >
                <CardHeader>
                  <div className="relative h-40 w-full">
                    <Image src={feature.imageUrl} alt={feature.title} layout="fill" objectFit="cover" />
                  </div>
                </CardHeader>
                <CardContent className="p-6 flex-grow">
                  <h3 className="text-xl font-bold mb-2">{feature.title}</h3>
                  <p className="text-sm opacity-80">{feature.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
          <div 
            className="relative bg-cover bg-center bg-fixed py-20 my-12 rounded-lg"
            style={{ backgroundImage: "url('/pepe-sms.png')" }}
          >
            <div className="absolute inset-0 bg-black/60 rounded-lg" />
            <div className="relative text-center text-white">
              <h3 className="text-3xl font-bold mb-4">PesaPepe</h3>
              <p className="text-white/90 max-w-3xl mx-auto mb-6 px-4">
                PesaPepe is our premier mobile banking platform, available on USSD, Android, and iOS, providing a comprehensive and secure banking experience on the go. It empowers your members with instant access to their accounts, seamless transactions, and valuable financial tools, right at their fingertips.
              </p>
              <div className="mt-8">
                  <Image 
                      src="/PesaPepe-features.png"
                      alt="PesaPepe Features"
                      width={800}
                      height={600}
                      className="mx-auto"
                  />
              </div>
            </div>
          </div>
        </>
      );
    }
    
    if (service.slug === 'agency-banking' && service.agencyBankingFeatures) {
       return (
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {service.agencyBankingFeatures.map((feature, index) => {
            const Icon = feature.icon;
            return (
            <Card key={index} className="bg-card shadow-lg rounded-lg p-6 flex items-start gap-4">
               <div className="bg-primary/10 p-3 rounded-full">
                  <Icon className="h-6 w-6 text-primary" />
               </div>
               <div>
                  <h3 className="text-xl font-bold mb-1">{feature.title}</h3>
                  <p className="text-sm text-muted-foreground">{feature.description}</p>
              </div>
            </Card>
          )})}
        </div>
      );
    }

    if (service.slug === 'sms-communication' && service.smsCommunicationFeatures) {
       return (
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {service.smsCommunicationFeatures.map((feature, index) => {
            const Icon = feature.icon;
            return (
            <Card key={index} className="bg-card shadow-lg rounded-lg p-6 text-center flex flex-col items-center">
               <div className="bg-primary/10 p-4 rounded-full mb-4">
                  <Icon className="h-8 w-8 text-primary" />
               </div>
               <h3 className="text-xl font-bold mb-2">{feature.title}</h3>
               <p className="text-sm text-muted-foreground">{feature.description}</p>
            </Card>
          )})}
        </div>
      );
    }

    if (service.slug === 'online-loan-form-submission' && service.onlineLoanSubmissionFeatures) {
       return (
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {service.onlineLoanSubmissionFeatures.map((feature, index) => {
            const Icon = feature.icon;
            return (
            <Card key={index} className="bg-card shadow-lg rounded-lg p-6">
                <div className="flex items-center gap-4 mb-4">
                    <div className="bg-primary/10 p-3 rounded-full">
                        <Icon className="h-6 w-6 text-primary" />
                    </div>
                    <h3 className="text-xl font-bold">{feature.title}</h3>
                </div>
                <p className="text-sm text-muted-foreground">{feature.description}</p>
            </Card>
          )})}
        </div>
      );
    }

     if (service.slug === 'members-portal' && service.membersPortalFeatures) {
       return (
        <div className="space-y-4">
          {service.membersPortalFeatures.map((feature, index) => (
            <Card key={index} className="bg-card shadow-lg rounded-lg p-6">
               <h3 className="text-xl font-bold mb-1">{feature.title}</h3>
               <p className="text-sm text-muted-foreground">{feature.description}</p>
            </Card>
          ))}
        </div>
      );
    }

    return (
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {service.features.map((feature, index) => (
                <Card key={index} className="bg-card p-6 rounded-lg shadow-md">
                    <p className="text-foreground">{typeof feature === 'string' ? feature : feature.title}</p>
                </Card>
            ))}
        </div>
    );
  };

  return (
    <div className="bg-background text-foreground">
      <header className="relative h-[50vh] min-h-[300px]">
        {serviceImage && (
          <Image
            src={serviceImage.imageUrl}
            alt={service.title}
            layout="fill"
            objectFit="cover"
            className="opacity-40"
          />
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
        <div className="absolute inset-0 flex flex-col justify-center items-center text-center text-white p-4">
          <h1 className="text-5xl md:text-7xl font-bold">{service.title}</h1>
          {service.subTitle ? (
            <p className="mt-2 text-lg md:text-xl max-w-2xl">{service.subTitle}</p>
          ) : (
            <p className="mt-2 text-lg md:text-xl max-w-2xl">Centrino Technologies Core Banking System</p>
          )}
        </div>
      </header>
      <main className="container mx-auto py-16 px-4 space-y-16">
        <section className="text-center max-w-4xl mx-auto">
            {service.subDescription ? (
                <>
                  <h2 className="text-3xl md:text-4xl font-bold mb-4" style={{color: '#982461'}}>
                    {service.subTitle || service.title}
                  </h2>
                  <p className="text-muted-foreground text-lg">{service.subDescription}</p>
                </>
            ) : (
                <p className="text-muted-foreground text-lg">{service.fullDescription}</p>
            )}
        </section>

        <section>
          {renderFeatures()}
        </section>
      </main>
    </div>
  );
}
