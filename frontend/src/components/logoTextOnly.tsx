// components/Logo.tsx
export default function LogoTextOnly({ size = 25 }: { size?: number }) {
  return (
    <span className="logo" style={{ ["--logo-size" as string]: `${size}px` }}>
      <span className="logo-name">
        Trace
        <i className="logo-dot" />
      </span>
    </span>
  );
}