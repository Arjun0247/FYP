"use client";
import { useState, useEffect, useRef } from "react";
import { Search, Zap, Brain, Shield } from "lucide-react";
import { useRouter } from "next/navigation";

export default function Landing() {
  const router = useRouter();
  const canvasRef = useRef(null);
  const [searchFocused, setSearchFocused] = useState(false);

  // 3D Background Animation (similar to current app)
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    let animationId;
    const particles = [];
    const particleCount = 80;

    class Particle {
      constructor() {
        this.x = Math.random() * canvas.width;
        this.y = Math.random() * canvas.height;
        this.z = Math.random() * 200;
        this.vx = (Math.random() - 0.5) * 1.5;
        this.vy = (Math.random() - 0.5) * 1.5;
        this.vz = (Math.random() - 0.5) * 1.5;
        this.size = Math.random() * 2 + 0.5;
      }

      update() {
        this.x += this.vx;
        this.y += this.vy;
        this.z += this.vz;

        if (this.x < 0 || this.x > canvas.width) this.vx *= -1;
        if (this.y < 0 || this.y > canvas.height) this.vy *= -1;
        if (this.z < 0 || this.z > 200) this.vz *= -1;
      }

      draw() {
        const scale = 200 / (200 + this.z);
        const screenX = this.x * scale;
        const screenY = this.y * scale;
        const opacity = 0.2 + (this.z / 200) * 0.3;

        ctx.fillStyle = `rgba(100, 200, 255, ${opacity})`;
        ctx.beginPath();
        ctx.arc(screenX, screenY, this.size * scale, 0, Math.PI * 2);
        ctx.fill();
      }
    }

    for (let i = 0; i < particleCount; i++) {
      particles.push(new Particle());
    }

    const animate = () => {
      ctx.fillStyle = "rgba(10, 10, 25, 0.05)";
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      particles.forEach((particle) => {
        particle.update();
        particle.draw();
      });

      // Draw connecting lines
      for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {
          const dx = particles[i].x - particles[j].x;
          const dy = particles[i].y - particles[j].y;
          const distance = Math.sqrt(dx * dx + dy * dy);

          if (distance < 120) {
            const opacity = (1 - distance / 120) * 0.15;
            ctx.strokeStyle = `rgba(100, 200, 255, ${opacity})`;
            ctx.lineWidth = 0.5;
            ctx.beginPath();
            ctx.moveTo(particles[i].x, particles[i].y);
            ctx.lineTo(particles[j].x, particles[j].y);
            ctx.stroke();
          }
        }
      }

      animationId = requestAnimationFrame(animate);
    };

    animate();

    const handleResize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };

    window.addEventListener("resize", handleResize);

    return () => {
      cancelAnimationFrame(animationId);
      window.removeEventListener("resize", handleResize);
    };
  }, []);

  const navigateTo = (path) => {
    router.push(path);
  };

  return (
    <main className="min-h-screen w-screen bg-gradient-to-b from-slate-950 via-blue-950 to-slate-950 relative overflow-hidden">
      {/* Background Canvas */}
      <canvas
        ref={canvasRef}
        className="absolute top-0 left-0 w-full h-full pointer-events-none"
      />

      {/* Main Content */}
      <div className="relative z-10 min-h-screen flex flex-col items-center justify-center px-4 py-6">
        {/* Hero Section */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h1 className="text-5xl md:text-6xl font-bold mb-6">
            <span className="bg-gradient-to-r from-cyan-300 via-blue-300 to-purple-300 bg-clip-text text-transparent">
              BioPredictor
            </span>
          </h1>
          <p className="text-xl text-gray-300 mb-4">
            Your cosmic guide to biometric analysis, now accessible on bio.ai and mobile. Explore the universe with AI.
          </p>
          <p className="text-sm text-gray-400">
            Advanced fingerprint analysis powered by cutting-edge deep learning
          </p>
        </div>

        {/* Search-like Input Section
        <div className="w-full max-w-2xl mx-auto mb-20">
          <div
            className={`relative transition-all duration-300 ${
              searchFocused
                ? "scale-105"
                : "scale-100"
            }`}
          >
            <div className="relative">
              <input
                type="text"
                placeholder="What do you want to predict?"
                onFocus={() => setSearchFocused(true)}
                onBlur={() => setSearchFocused(false)}
                className="w-full px-6 py-4 bg-white/10 backdrop-blur-xl border border-cyan-500/30 rounded-2xl text-white placeholder-gray-400 focus:outline-none focus:border-cyan-500/60 focus:bg-white/20 transition-all"
              />
              <button className="absolute right-4 top-1/2 transform -translate-y-1/2 bg-gradient-to-r from-cyan-500 to-blue-500 p-2 rounded-lg hover:from-cyan-600 hover:to-blue-600 transition-all">
                <Search size={20} className="text-white" />
              </button>
            </div>
          </div>
        </div> */}

        {/* Feature Grid */}
        <div className="grid md:grid-cols-3 gap-6 w-full max-w-4xl mx-auto mb-16">
          {/* Feature 1 */}
          <div className="group bg-white/5 backdrop-blur-lg border border-cyan-500/20 rounded-2xl p-6 hover:border-cyan-500/50 hover:bg-white/10 transition-all duration-300 cursor-pointer hover:scale-105">
            <div className="mb-4 inline-block p-3 bg-cyan-500/20 rounded-lg group-hover:bg-cyan-500/40 transition-all">
              <Brain size={24} className="text-cyan-400" />
            </div>
            <h3 className="text-lg font-semibold text-white mb-2">AI Powered</h3>
            <p className="text-sm text-gray-400">
              Advanced deep learning models trained on extensive biometric datasets
            </p>
          </div>

          {/* Feature 2 */}
          <div className="group bg-white/5 backdrop-blur-lg border border-cyan-500/20 rounded-2xl p-6 hover:border-cyan-500/50 hover:bg-white/10 transition-all duration-300 cursor-pointer hover:scale-105">
            <div className="mb-4 inline-block p-3 bg-blue-500/20 rounded-lg group-hover:bg-blue-500/40 transition-all">
              <Shield size={24} className="text-blue-400" />
            </div>
            <h3 className="text-lg font-semibold text-white mb-2">Secure</h3>
            <p className="text-sm text-gray-400">
              Enterprise-grade encryption for your biometric data protection
            </p>
          </div>

          {/* Feature 3 */}
          <div className="group bg-white/5 backdrop-blur-lg border border-cyan-500/20 rounded-2xl p-6 hover:border-cyan-500/50 hover:bg-white/10 transition-all duration-300 cursor-pointer hover:scale-105">
            <div className="mb-4 inline-block p-3 bg-purple-500/20 rounded-lg group-hover:bg-purple-500/40 transition-all">
              <Zap size={24} className="text-purple-400" />
            </div>
            <h3 className="text-lg font-semibold text-white mb-2">Fast</h3>
            <p className="text-sm text-gray-400">
              Real-time analysis with instant predictions
            </p>
          </div>
        </div>

        {/* CTA Buttons */}
        <div className="flex flex-col md:flex-row gap-4 justify-center">
          <button
            onClick={() => navigateTo("/predict")}
            className="px-8 py-3 bg-gradient-to-r from-cyan-500 to-blue-500 text-white font-semibold rounded-xl hover:from-cyan-600 hover:to-blue-600 transition-all duration-300 shadow-lg hover:shadow-xl hover:scale-105"
          >
            Get Started
          </button>
          <button className="px-8 py-3 bg-white/10 backdrop-blur-lg border border-cyan-500/30 text-cyan-300 font-semibold rounded-xl hover:bg-white/20 hover:border-cyan-500/60 transition-all duration-300">
            Learn More
          </button>
        </div>

        {/* Announcement */}
        <div className="mt-20 max-w-2xl mx-auto bg-gradient-to-r from-blue-500/10 to-purple-500/10 border border-cyan-500/20 rounded-xl p-4 backdrop-blur-lg">
          <p className="text-sm text-gray-300 text-center">
            <span className="font-semibold text-cyan-300">xAI BioPredictor:</span> Advanced blood group prediction using fingerprint analysis
          </p>
        </div>
      </div>

      {/* Gradient Orb Effects */}
      <div className="absolute top-20 right-0 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl pointer-events-none animate-pulse" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-purple-500/10 rounded-full blur-3xl pointer-events-none animate-pulse" />
    </main>
  );
}
