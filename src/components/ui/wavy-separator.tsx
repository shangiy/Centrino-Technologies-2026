export function WavySeparator() {
  return (
    <div className="absolute top-0 left-0 w-full overflow-hidden leading-[0]">
      <svg
        viewBox="0 0 1440 120"
        xmlns="http://www.w3.org/2000/svg"
        className="relative block w-full h-[120px]"
      >
        <path
          d="M0,80 C150,20 250,150 480,80 S750,-20 960,80 S1250,180 1440,80"
          stroke="#962562"
          strokeWidth="6"
          fill="none"
        />
      </svg>
    </div>
  );
}
