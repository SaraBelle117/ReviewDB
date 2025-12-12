export default function BlobBackgroundWrapper({ children }) {
  return (
    <div className="relative overflow-hidden min-h-[80vh] w-full flex items-center justify-center">
      <div className="absolute top-[-10%] left-[-5%] w-96 h-96 bg-[#A3EBB1] rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-blob pointer-events-none"></div>
      <div className="absolute top-[-10%] right-[-5%] w-96 h-96 bg-[#21B6A8] rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-blob animation-delay-2000 pointer-events-none"></div>
      {children}
    </div>
  );
}