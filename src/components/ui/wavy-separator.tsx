export function WavySeparator() {
  return (
    <div className="absolute top-0 left-0 w-full overflow-hidden leading-[0]">
      <svg
        viewBox="0 0 1440 120"
        xmlns="http://www.w3.org/2000/svg"
        className="relative block w-full h-[120px]"
      >
        <path
          d="M0,50 C150,-100 300,150 450,50 C600,-50 750,150 900,50 C1050,-50 1200,150 1350,50 C1400,20 1440,80 1440,50"
          stroke="#962562"
          strokeWidth="6"
          fill="none"
        />
      </svg>
    </div>
  );
}
