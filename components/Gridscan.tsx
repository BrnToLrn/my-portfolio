"use client";

export default function GridScan() {
  return (
    <div className="fixed inset-0 -z-20 overflow-hidden pointer-events-none bg-black">
      {/* The Static Grid */}
      <div 
        className="absolute inset-0 opacity-[0.15]" 
        style={{
          backgroundImage: `linear-gradient(to right, #333 1px, transparent 1px), 
                            linear-gradient(to bottom, #333 1px, transparent 1px)`,
          backgroundSize: '40px 40px'
        }}
      />
      
      {/* The Scanning Beam */}
      <div className="absolute inset-0 animate-scan pointer-events-none">
        <div 
          className="w-full h-75 bg-linear-to-b from-transparent via-emerald-500/20 to-transparent"
          style={{ transform: 'translateY(-100%)' }}
        />
      </div>

      {/* Radial Vignette to focus the center */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_0%,black_90%)]" />

      <style jsx>{`
        @keyframes scan {
          0% { transform: translateY(-100%); }
          100% { transform: translateY(200%); }
        }
        .animate-scan {
          animation: scan 8s linear infinite;
        }
      `}</style>
    </div>
  );
}