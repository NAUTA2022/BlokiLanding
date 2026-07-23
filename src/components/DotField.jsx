export default function DotField({ variant = 'light' }) {
  return <div className={`dot-field dot-field-${variant}`} aria-hidden="true" />;
}
