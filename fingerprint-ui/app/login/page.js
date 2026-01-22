"use client";

import { useState, useRef, useEffect } from "react";
import axios from "axios";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Eye, EyeOff } from "lucide-react";

export default function Login() {
  const router = useRouter();
  const canvasRef = useRef(null);

  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");

  // 3D Background Animation
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    let animationId;
    const particles = [];
    const particleCount = 100;

    class Particle {
      constructor() {
        this.x = Math.random() * canvas.width;
        this.y = Math.random() * canvas.height;
        this.z = Math.random() * 200;
        this.vx = (Math.random() - 0.5) * 2;
        this.vy = (Math.random() - 0.5) * 2;
        this.vz = (Math.random() - 0.5) * 2;
        this.size = Math.random() * 2 + 1;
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
        const opacity = 0.3 + (this.z / 200) * 0.4;

        ctx.fillStyle = `rgba(6, 182, 212, ${opacity})`;
        ctx.beginPath();
        ctx.arc(screenX, screenY, this.size * scale, 0, Math.PI * 2);
        ctx.fill();
      }
    }

    for (let i = 0; i < particleCount; i++) {
      particles.push(new Particle());
    }

    const animate = () => {
      ctx.fillStyle = "rgba(15, 23, 42, 0.1)";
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

          if (distance < 150) {
            const opacity = (1 - distance / 150) * 0.2;
            ctx.strokeStyle = `rgba(6, 182, 212, ${opacity})`;
            ctx.lineWidth = 1;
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

const handleLogin = async () => {
  try {
    const res = await axios.post("http://127.0.0.1:5000/login", {
      username,
      password,
    });

    localStorage.setItem("token", res.data.access_token);
    localStorage.setItem("username", res.data.username);

    // 🔥 FORCE NAVBAR UPDATE
    window.dispatchEvent(new Event("storage"));

    router.push("/");
  } catch {
    setError("Invalid username or password");
  }
};


  return (
    <div className="min-h-screen w-screen flex items-center justify-center bg-gradient-to-br from-slate-950 via-blue-950 to-slate-950 relative overflow-hidden">
      
      {/* 3D Background Canvas */}
      <canvas
        ref={canvasRef}
        className="absolute top-0 left-0 w-full h-full opacity-40 pointer-events-none"
      />

      {/* Glass Card */}
      <div className="w-full max-w-md bg-white/10 backdrop-blur-2xl rounded-3xl shadow-2xl p-8 border border-cyan-400/20 hover:border-cyan-400/50 transition-all duration-300 relative z-10">

        {/* Title */}
        <h1 className="text-4xl font-bold text-center text-white mb-2">
          Welcome Back
        </h1>
        <p className="text-center text-cyan-200 mb-8 text-sm">Sign in to your account</p>

        {/* Error */}
        {error && (
          <p className="text-red-400 text-center mb-4 bg-red-500/10 p-3 rounded-lg border border-red-500/30 text-sm font-medium">{error}</p>
        )}

        {/* Username */}
        <input
          type="text"
          placeholder="Username"
          className="w-full mb-4 px-4 py-3 rounded-xl border border-cyan-400/30 bg-blue-950/20 focus:ring-2 focus:ring-cyan-400 focus:outline-none text-white placeholder-cyan-300/50 backdrop-blur-sm transition-all"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
        />

        {/* Password with Eye */}
        <div className="relative mb-6">
          <input
            type={showPassword ? "text" : "password"}
            placeholder="Password"
            className="w-full px-4 py-3 rounded-xl border border-cyan-400/30 bg-blue-950/20 focus:ring-2 focus:ring-cyan-400 focus:outline-none text-white placeholder-cyan-300/50 backdrop-blur-sm transition-all"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />

          <button
            type="button"
            onClick={() => setShowPassword(!showPassword)}
            className="absolute right-3 top-1/2 -translate-y-1/2 text-cyan-300 hover:text-cyan-200 transition-colors"
          >
            {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
          </button>
        </div>

        {/* Login Button */}
        <button
          onClick={handleLogin}
          className="w-full bg-gradient-to-r from-cyan-500 to-blue-500 text-white py-3 rounded-xl font-semibold hover:from-cyan-600 hover:to-blue-600 transition-all duration-300 shadow-lg hover:shadow-xl transform hover:scale-105"
        >
          Login
        </button>

        {/* Register Link */}
        <p className="text-center text-cyan-200 mt-6">
          Don't have an account?{" "}
          <Link
            href="/register"
            className="text-cyan-300 font-semibold hover:text-cyan-200 hover:underline transition-colors"
          >
            Register
          </Link>
        </p>
      </div>
    </div>
  );
}
