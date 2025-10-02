import { useEffect, useState } from 'react';
import { Camera, MessageSquare, ChevronRight } from 'lucide-react';


const Hero = () => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  return (
  <section id="hero" className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background with gradient and animated elements */}
      <div className="absolute inset-0 bg-gradient-to-br from-amber-100 via-amber-50 to-amber-100">
        <div className="absolute inset-0 bg-[url('data:image/svg+xml,%3Csvg width=%2260%22 height=%2260%22 viewBox=%220 0 60 60%22 xmlns=%22http://www.w3.org/2000/svg%22%3E%3Cg fill=%22none%22 fill-rule=%22evenodd%22%3E%3Cg fill=%22%23f7fafc%22 fill-opacity=%220.1%22%3E%3Ccircle cx=%2230%22 cy=%2230%22 r=%222%22/%3E%3C/g%3E%3C/g%3E%3C/svg%3E')] opacity-50"></div>
      </div>

      

      <div className={`text-center z-10 px-6 transition-all duration-1000 transform ${
        isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
      }`}>

        {/* Thank you header */}
        <h1 className="font-dancing text-5xl md:text-6xl text-[#b18339] mb-2">Thank You</h1>
        <p className="font-dancing text-4xl md:text-5xl text-[#b18339] mb-6">for Being Here!</p>

        <div className="flex items-center justify-center gap-2 text-[#b18339] mb-8">
          <span className="font-medium">Celebrating the love of</span>
        </div>
        <p className="font-dancing text-4xl md:text-5xl text-[#b18339] mb-8">Hasini &amp; Sachin</p>

        {/* Quote card */}
        <div className="max-w-3xl mx-auto bg-white/70 backdrop-blur rounded-2xl border border-amber-200 shadow-lg p-6 md:p-8 text-gray-700">
          <p className="italic text-center text-gray-600 mb-4">"Love is not just looking at each other, it's looking in the same direction together"</p>
          <p className="text-center text-gray-600">Your presence means the world to us! We would love for you to share your cherished memories, heartfelt messages, and beautiful moments from our special day.</p>
          <div className="mt-6 flex items-center justify-center gap-8 text-[#b18339]">
            <div className="inline-flex items-center gap-2"><Camera size={18} /> <span className="text-sm font-medium">Share Photos</span></div>
            <div className="inline-flex items-center gap-2"><MessageSquare size={18} /> <span className="text-sm font-medium">Leave Messages</span></div>
          </div>
        </div>

        {/* CTA */}
        <div className="mt-10">
          <button onClick={() => document.getElementById('share')?.scrollIntoView({ behavior: 'smooth', block: 'start' })} className="inline-flex items-center gap-2 px-8 py-4 rounded-full text-white font-semibold bg-gradient-to-r from-[#9f7433] to-[#b18339] hover:from-[#b18339] hover:to-[#8d652d] shadow-lg">
            Continue to Share <ChevronRight size={18} />
          </button>
        </div>
      </div>
    </section>
  );
};

export default Hero;