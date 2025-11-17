import React, { useState, useEffect } from "react";
import { Heart, ChevronLeft, ChevronRight, Volume2, VolumeX } from "lucide-react";

const RomanticBirthdayWebpage = () => {
  const [currentImage, setCurrentImage] = useState(0);
  const [hearts, setHearts] = useState<any>([]);
  const [isMusicPlaying, setIsMusicPlaying] = useState(false);

  const coupleImages = [
    "https://images.unsplash.com/photo-1516589178581-6cd7833ae3b2?w=800&q=80",
    "https://images.unsplash.com/photo-1522673607200-164d1b6ce486?w=800&q=80",
    "https://images.unsplash.com/photo-1518568814500-bf0f8d125f46?w=800&q=80",
    "https://images.unsplash.com/photo-1529333166437-7750a6dd5a70?w=800&q=80",
    "https://images.unsplash.com/photo-1524503033411-c9566986fc8f?w=800&q=80",
  ];

  const romanticQuotes = [
    "You are my forever, my always, my everything",
    "Every moment with you is my favorite memory",
    "With you, every day feels like a celebration",
    "You make my heart smile in ways I never knew possible",
    "Loving you is the best decision I ever made",
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      const newHeart = {
        id: Date.now() + Math.random(),
        left: Math.random() * 100,
        duration: 3 + Math.random() * 2,
        size: 15 + Math.random() * 15,
        delay: 0,
      };
      setHearts((prev: any) => [...prev, newHeart]);

      setTimeout(() => {
        setHearts((prev: any) => prev.filter((h: any) => h.id !== newHeart.id));
      }, 5000);
    }, 800);

    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentImage((prev) => (prev + 1) % coupleImages.length);
    }, 5000);

    return () => clearInterval(interval);
  }, []);

  const nextImage = () => setCurrentImage((prev) => (prev + 1) % coupleImages.length);
  const prevImage = () => setCurrentImage((prev) => (prev - 1 + coupleImages.length) % coupleImages.length);

  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-50 via-purple-50 to-cream-50 overflow-hidden relative">
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Great+Vibes&family=Cormorant+Garamond:ital,wght@0,400;0,600;1,400&family=Playfair+Display:wght@400;600&display=swap');
        
        @keyframes floatUp {
          0% { transform: translateY(0) rotate(0deg); opacity: 0.7; }
          100% { transform: translateY(-100vh) rotate(360deg); opacity: 0; }
        }
        
        @keyframes fadeInDown {
          0% { opacity: 0; transform: translateY(-50px); }
          100% { opacity: 1; transform: translateY(0); }
        }
        
        @keyframes fadeIn {
          0% { opacity: 0; }
          100% { opacity: 1; }
        }
        
        @keyframes pulse {
          0%, 100% { transform: scale(1); opacity: 1; }
          50% { transform: scale(1.2); opacity: 0.8; }
        }
        
        @keyframes bounce {
          0%, 100% { transform: translate(-50%, 0); }
          50% { transform: translate(-50%, 10px); }
        }
        
        @keyframes scrollDown {
          0% { transform: translateY(0); opacity: 1; }
          100% { transform: translateY(20px); opacity: 0; }
        }
        
        @keyframes zoomIn {
          0% { transform: scale(1); }
          100% { transform: scale(1.1); }
        }
        
        @keyframes heartbeat {
          0%, 100% { transform: scale(1); }
          25% { transform: scale(1.3); }
          50% { transform: scale(1); }
        }
        
        .float-heart {
          animation: floatUp var(--duration) ease-in;
        }
        
        .fade-in-down {
          animation: fadeInDown 1.5s ease-out;
        }
        
        .fade-in {
          animation: fadeIn 2s ease-out;
        }
        
        .fade-in-delayed {
          animation: fadeIn 2s ease-out 0.5s backwards;
        }
        
        .fade-in-late {
          animation: fadeIn 2s ease-out 1s backwards;
        }
        
        .fade-in-later {
          animation: fadeIn 2s ease-out 1.5s backwards;
        }
        
        .zoom-bg {
          animation: zoomIn 20s ease-in-out infinite alternate;
        }
        
        .great-vibes {
          font-family: 'Great Vibes', cursive;
        }
        
        .cormorant {
          font-family: 'Cormorant Garamond', serif;
        }
      `}</style>

      {/* Floating Hearts */}
      {hearts.map((heart: any) => (
        <div
          key={heart.id}
          className="fixed bottom-0 z-10 float-heart"
          style={{
            left: `${heart.left}%`,
            "--duration": `${heart.duration}s`,
          }}
        >
          <Heart fill="#ff6b9d" color="#ff6b9d" size={heart.size} />
        </div>
      ))}

      {/* Music Toggle */}

      {/* Header with I Love You Message */}
      <header className="fixed top-0 left-0 right-0 z-40 bg-gradient-to-r from-pink-500/90 via-rose-400/90 to-purple-500/90 backdrop-blur-sm shadow-lg">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Heart fill="#fff" color="#fff" size={28} className="animate-pulse" />
            <h1 className="great-vibes text-3xl md:text-4xl text-white drop-shadow-lg">I Love You, Tayyaba</h1>
            <Heart fill="#fff" color="#fff" size={28} className="animate-pulse" style={{ animationDelay: "0.5s" }} />
          </div>

          {/* Music Toggle */}
          <button
            onClick={() => setIsMusicPlaying(!isMusicPlaying)}
            className="bg-white bg-opacity-90 hover:bg-opacity-100 p-3 rounded-full shadow-lg transition-all"
          >
            {isMusicPlaying ? <Volume2 size={24} color="#ff6b9d" /> : <VolumeX size={24} color="#ff6b9d" />}
          </button>
        </div>
      </header>

      {/* Banner Section */}
      <div className="relative h-screen flex items-center justify-center overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center brightness-75 zoom-bg"
          style={{
            backgroundImage: "url(https://images.unsplash.com/photo-1522673607200-164d1b6ce486?w=1600&q=80)",
          }}
        />

        <div className="absolute inset-0 bg-gradient-to-br from-pink-400/40 to-rose-300/40" />

        <div className="relative z-10 text-center text-white px-4">
          <h1 className="great-vibes text-6xl md:text-8xl font-normal mb-4 drop-shadow-lg fade-in-down">Happy Birthday, Tayyaba ❤️</h1>

          <p className="cormorant text-xl md:text-3xl italic max-w-3xl mx-auto drop-shadow-md fade-in-delayed">{romanticQuotes[0]}</p>

          <div className="flex justify-center gap-4 mt-8 fade-in-late">
            {[...Array(5)].map((_, i) => (
              <Heart key={i} fill="#ff6b9d" color="#ff6b9d" size={30} className="animate-pulse" style={{ animationDelay: `${i * 0.2}s` }} />
            ))}
          </div>

          <p className="mt-12 text-lg md:text-2xl cormorant fade-in-later">December 2nd, 2025</p>
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2" style={{ animation: "bounce 2s infinite" }}>
          <p className="text-white text-sm mb-2">Scroll Down</p>
          <div className="w-8 h-12 border-2 border-white rounded-full flex justify-center pt-2 mx-auto">
            <div className="w-1.5 h-3 bg-white rounded-full" style={{ animation: "scrollDown 1.5s infinite" }} />
          </div>
        </div>
      </div>

      {/* Memories Gallery Section */}
      <div className="min-h-screen flex items-center justify-center py-16 px-4">
        <div className="max-w-6xl w-full">
          <h2 className="great-vibes text-5xl md:text-7xl text-pink-600 text-center mb-12 drop-shadow-sm">Our Beautiful Memories</h2>

          {/* Image Slider */}
          <div className="relative max-w-4xl mx-auto rounded-2xl overflow-hidden shadow-2xl shadow-pink-300/50">
            <div className="relative pt-[66.67%] bg-white">
              {coupleImages.map((img, index) => (
                <div
                  key={index}
                  className="absolute inset-0 bg-cover bg-center transition-all duration-1000"
                  style={{
                    backgroundImage: `url(${img})`,
                    opacity: currentImage === index ? 1 : 0,
                    transform: currentImage === index ? "scale(1)" : "scale(1.1)",
                  }}
                />
              ))}

              {/* Quote Overlay */}
              <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/70 to-transparent text-white p-8 text-center">
                <p className="cormorant text-lg md:text-2xl italic">{romanticQuotes[currentImage]}</p>
              </div>
            </div>

            {/* Navigation Buttons */}
            <button
              onClick={prevImage}
              className="absolute left-5 top-1/2 -translate-y-1/2 bg-white bg-opacity-90 hover:bg-opacity-100 p-3 rounded-full shadow-lg transition-all"
            >
              <ChevronLeft size={24} />
            </button>

            <button
              onClick={nextImage}
              className="absolute right-5 top-1/2 -translate-y-1/2 bg-white bg-opacity-90 hover:bg-opacity-100 p-3 rounded-full shadow-lg transition-all"
            >
              <ChevronRight size={24} />
            </button>

            {/* Dot Indicators */}
            <div className="absolute bottom-5 left-1/2 -translate-x-1/2 flex gap-2 z-20">
              {coupleImages.map((_, index) => (
                <div
                  key={index}
                  onClick={() => setCurrentImage(index)}
                  className="rounded-full cursor-pointer transition-all"
                  style={{
                    width: currentImage === index ? "30px" : "10px",
                    height: "10px",
                    backgroundColor: currentImage === index ? "#ff6b9d" : "rgba(255, 255, 255, 0.5)",
                  }}
                />
              ))}
            </div>
          </div>

          {/* Final Message */}
          <div className="mt-20 text-center max-w-3xl mx-auto">
            <h3 className="cormorant text-3xl md:text-4xl text-pink-600 mb-6 font-semibold">To My Beautiful Tayyaba</h3>
            <p className="cormorant text-lg md:text-xl leading-relaxed text-purple-700">
              On this special day, I want you to know that you are the most precious gift in my life. Every moment with you is a treasure, every smile
              you share lights up my world. You make ordinary days extraordinary, and life with you is the greatest adventure. Happy Birthday, my
              love. Here's to many more beautiful memories together! ❤️
            </p>

            <div className="flex justify-center gap-2 mt-8">
              {[...Array(7)].map((_, i) => (
                <Heart key={i} fill="#ff6b9d" color="#ff6b9d" size={25} style={{ animation: `heartbeat 1.5s ease-in-out ${i * 0.1}s infinite` }} />
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default RomanticBirthdayWebpage;
