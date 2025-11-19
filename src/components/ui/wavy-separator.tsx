export function WavySeparator() {
  return (
    <div className="absolute top-0 left-0 w-full overflow-hidden leading-[0]">
      <svg
        viewBox="0 0 1440 200"
        xmlns="http://www.w3.org/2000/svg"
        className="relative block w-full h-[200px]"
      >
        <path
          d="
            M0,120 
            C120,40  260,200  420,100
            S700,0    900,140
            S1180,240 1440,100
          "
          stroke="#962562"
          strokeWidth="6"
          fill="none"
          strokeLinecap="round"
        />
      </svg>
    </div>
  );
}
