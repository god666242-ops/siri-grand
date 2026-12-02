// Siri Grand logo (supplied by the hotel). public/logo.png is the gold logo on a transparent background,
// so it works on both the white header and the dark footer.
export default function Logo({ className = "", height = 56 }) {
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src="/logo.png"
      alt="Siri Grand"
      width={Math.round(height * 1.472)}
      height={height}
      className={"block w-auto " + className}
      style={{ height }}
    />
  );
}
