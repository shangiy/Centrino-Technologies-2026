export function WavySeparator() {
  return (
    <div className="absolute top-0 left-0 w-full overflow-hidden leading-none">
      <svg
        viewBox="0 0 1440 220"
        xmlns="http://www.w3.org/2000/svg"
        className="relative block w-full h-[80px] sm:h-[120px] md:h-[150px]"
      >
        <path
          fill="transparent"
          stroke="#962562"
          strokeWidth="4"
          // Adjusted path to end smoothly at the right edge (x=1440)
          d="M0,160 C150,250 300,100 450,160 C600,220 750,100 900,140 C1050,180 1200,80 1440,160"
        ></path>
      </svg>
    </div>
  );
}