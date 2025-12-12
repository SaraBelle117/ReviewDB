import "./BlobBackgroundWrapper.css";

export default function BlobBackgroundWrapper({ children }) {
  return (
    <div className="relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute top-[...whatever...] pointer-events-none"></div>
      <div className="absolute top-[...whatever...] pointer-events-none"></div>

      {children}
    </div>
  );
}
