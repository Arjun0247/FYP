"use client";
import { useState, useEffect, useRef } from "react";
import axios from "axios";

export default function Predict() {
  const [file, setFile] = useState(null);
  const [preview, setPreview] = useState(null);
  const [result, setResult] = useState(null);
  const canvasRef = useRef(null);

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

  const handleFileChange = (e) => {
    const selected = e.target.files[0];
    if (!selected) return;
    setFile(selected);
    setPreview(URL.createObjectURL(selected));
    setResult(null);
  };

 const handlePredict = async () => {
  if (!file) {
    alert("Please upload a fingerprint image");
    return;
  }

  const formData = new FormData();
  formData.append("file", file);

  try {
    const token = localStorage.getItem("token");

    const headers = token
      ? { Authorization: `Bearer ${token}` }
      : {};

    const res = await axios.post(
      "http://127.0.0.1:5000/predict",
      formData,
      { headers }
    );

    setResult(res.data.blood_group);
  } catch (err) {
    console.error(err);
    alert("Prediction failed");
  }
}


  const logout = () => {
    localStorage.clear();
    window.location.reload();
  };

  return (
    <main className="min-h-screen w-screen flex flex-col bg-gradient-to-br from-slate-950 via-blue-950 to-slate-950 relative overflow-hidden">
      
      {/* 3D Background Canvas */}
      <canvas
        ref={canvasRef}
        className="absolute top-0 left-0 w-full h-full opacity-40 pointer-events-none"
      />

      {/* 🔹 Main Card */}
      <div className="flex flex-1 items-center justify-center px-4 relative z-10 mt-16">
        <div className="bg-white/10 backdrop-blur-2xl shadow-2xl rounded-3xl p-8 w-full max-w-md border border-cyan-400/20 hover:border-cyan-400/50 transition-all duration-300">

          {/* Header */}
          <div className="flex items-center gap-3 mb-6">
            <div className="w-14 h-14 bg-gradient-to-br from-cyan-400 to-blue-500 flex items-center justify-center rounded-full shadow-lg">
              🧬
            </div>
            <div>
              <h1 className="text-2xl font-bold text-white">
                Blood Group Predictor
              </h1>
              <p className="text-sm text-cyan-200">
                AI Medical System
              </p>
            </div>
          </div>

          <p className="text-sm text-cyan-100 mb-6">
            Upload a clear fingerprint image. Secure biometric processing.
          </p>

          {/* File Upload */}
          <input
            type="file"
            accept="image/*"
            onChange={handleFileChange}
            className="w-full mb-6 file:mr-4 file:py-2 file:px-4
                       file:rounded-lg file:border-0
                       file:text-sm file:font-semibold
                       file:bg-gradient-to-r file:from-cyan-500 file:to-blue-500 file:text-white
                       hover:file:from-cyan-600 hover:file:to-blue-600
                       cursor-pointer"
          />

          {/* Preview */}
          {preview && (
            <div className="mb-6 text-center">
              <p className="text-sm text-cyan-200 mb-3 font-semibold">Fingerprint Preview</p>
              <img
                src={preview}
                alt="Fingerprint Preview"
                className="mx-auto w-40 h-40 object-contain border-2 border-cyan-400/30 rounded-2xl bg-blue-950/30 backdrop-blur-sm p-2"
              />
            </div>
          )}

          {/* Predict Button */}
          <button
            onClick={handlePredict}
            className="w-full bg-gradient-to-r from-cyan-500 to-blue-500 text-white py-3 rounded-xl font-semibold hover:from-cyan-600 hover:to-blue-600 transition-all duration-300 shadow-lg hover:shadow-xl transform hover:scale-105"
          >
            Predict Blood Group
          </button>

          {/* Result */}
          {result && (
            <div className="mt-6 p-4 bg-gradient-to-r from-cyan-400/20 to-blue-400/20 border border-cyan-400/50 rounded-2xl text-center backdrop-blur-sm">
              <p className="text-cyan-200 text-sm font-semibold">
                Predicted Blood Group
              </p>
              <h2 className="text-4xl font-bold text-cyan-300 mt-2">
                {result}
              </h2>
            </div>
          )}

          <p className="text-xs text-cyan-300/70 text-center mt-6">
            For educational and research purposes only.
          </p>
        </div>
      </div>
    </main>
  );
}
