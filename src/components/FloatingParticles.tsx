import { motion } from "motion/react";
import { useEffect, useState } from "react";

interface Particle {
  id: number;
  size: number;
  x: number;
  y: number;
  duration: number;
  delay: number;
}

export default function FloatingParticles() {
  const [particles, setParticles] = useState<Particle[]>([]);

  useEffect(() => {
    // Generate static/dynamic random numbers on client to prevent SSR hydration mismatches
    const generated: Particle[] = Array.from({ length: 24 }).map((_, i) => ({
      id: i,
      size: Math.random() * 180 + 40, // 40px to 220px blurry blobs
      x: Math.random() * 100,
      y: Math.random() * 100,
      duration: Math.random() * 20 + 20, // 20s to 40s loops
      delay: Math.random() * -20, // Negative delay to start immediately mid-animation
    }));
    setParticles(generated);
  }, []);

  return (
    <div className="fixed inset-0 overflow-hidden pointer-events-none z-0">
      {/* Dark Ambient Backdrop Gradients */}
      <div className="absolute inset-0 bg-[#0A0413] bg-[radial-gradient(circle_at_top_right,#1A0B2E_0%,#020105_100%)]" />
      <div className="absolute top-1/4 left-1/4 w-[500px] h-[500px] bg-purple-900/10 rounded-full blur-[160px] pointer-events-none" />
      <div className="absolute bottom-1/3 right-1/4 w-[600px] h-[600px] bg-violet-900/10 rounded-full blur-[200px] pointer-events-none" />

      {/* Floating Blobs */}
      {particles.map((particle) => (
        <motion.div
          key={particle.id}
          className="absolute rounded-full bg-violet-500/10 blur-[80px]"
          style={{
            width: particle.size,
            height: particle.size,
            left: `${particle.x}%`,
            top: `${particle.y}%`,
          }}
          animate={{
            x: [0, 50, -30, 0],
            y: [0, -50, 40, 0],
            scale: [1, 1.15, 0.9, 1],
            opacity: [0.15, 0.25, 0.15, 0.15],
          }}
          transition={{
            duration: particle.duration,
            repeat: Infinity,
            delay: particle.delay,
            ease: "easeInOut",
          }}
        />
      ))}

      {/* Grid Pattern overlay for tech aesthetic */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.015)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.015)_1px,transparent_1px)] bg-[size:40px_40px] opacity-40" />
    </div>
  );
}
