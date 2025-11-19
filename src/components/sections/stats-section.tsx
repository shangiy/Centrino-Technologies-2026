
'use client';

import { useInView } from 'react-intersection-observer';
import CountUp from 'react-countup';
import { WavySeparator } from '../ui/wavy-separator';

const stats = [
  { value: 100, label: 'Projects', suffix: '+' },
  { value: 50, label: 'Clients', suffix: '+' },
  { value: 30, label: 'Team Members', suffix: '+' },
  { value: 10, label: 'Awards', suffix: '+' },
];

export function StatsSection() {
  const { ref, inView } = useInView({
    threshold: 0.3,
    triggerOnce: true,
  });

  return (
    <section
      ref={ref}
      className="py-20 bg-cover bg-fixed bg-center relative pt-44"
      style={{ backgroundImage: "url('/stat_counter.png')" }}
    >
      <WavySeparator />
      <div className="container mx-auto">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center text-white">
          {stats.map((stat) => (
            <div key={stat.label}>
              <h3 className="text-5xl font-bold">
                {inView ? (
                  <CountUp
                    start={0}
                    end={stat.value}
                    duration={2.5}
                    suffix={stat.suffix}
                  />
                ) : (
                  `0${stat.suffix}`
                )}
              </h3>
              <p className="text-lg mt-2 text-white/80">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
