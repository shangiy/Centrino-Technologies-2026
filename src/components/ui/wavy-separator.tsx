export function WavySeparator() {
  return (
    <div className="absolute top-0 left-0 w-full overflow-hidden leading-none">
      <svg
        viewBox="0 0 1440 320"
        xmlns="http://www.w3.org/2000/svg"
        className="relative block w-full h-[120px] sm:h-[180px] md:h-[250px]"
      >
        <path
          fill="transparent"
          stroke="#962562"
          strokeWidth="4"
          d="M0,160 C150,300 300,100 450,180 C600,260 750,120 900,160 C1050,200 1200,100 1350,150 L1440,120"
        ></path>
      </svg>
    </div>
  );
}
