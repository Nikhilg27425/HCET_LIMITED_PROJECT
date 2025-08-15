
import { Button } from "@/components/ui/button";
import { ChevronDown, Play, Zap } from "lucide-react";

const Hero = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-gaming-dark">
      {/* Background gradient */}
      <div className="absolute inset-0 bg-gaming-dark opacity-90" />
      
      {/* Animated background elements */}
      <div className="absolute inset-0">
        <div className="absolute top-20 left-10 w-2 h-2 bg-gaming-cyan rounded-full animate-pulse" />
        <div className="absolute top-40 right-20 w-1 h-1 bg-gaming-purple rounded-full animate-pulse delay-300" />
        <div className="absolute bottom-40 left-20 w-1.5 h-1.5 bg-gaming-cyan rounded-full animate-pulse delay-700" />
        <div className="absolute bottom-20 right-10 w-2 h-2 bg-gaming-purple rounded-full animate-pulse delay-1000" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto section-padding text-center">
        <div className="animate-slide-up">
          {/* Logo/Brand */}
          <div className="mb-8">
            <h1 className="text-4xl md:text-6xl lg:text-8xl font-bold mb-4">
              <span className="hologram-text">HCET</span>
              <span className="text-white"> NEXUS</span>
            </h1>
            <div className="w-32 h-1 bg-gaming-gradient mx-auto rounded-full" />
          </div>

          {/* Tagline */}
          <p className="text-xl md:text-2xl lg:text-3xl text-gray-300 mb-8 max-w-4xl mx-auto">
            The next generation gaming console that redefines 
            <span className="hologram-text font-semibold"> interactive entertainment</span>
          </p>

          {/* Console mockup placeholder */}
          <div className="relative mb-12">
            <div className="card-gaming p-8 max-w-3xl mx-auto animate-float">
              <div className="aspect-video bg-gradient-to-br from-slate-700/50 to-slate-800/50 rounded-lg border border-gaming-cyan/30 flex items-center justify-center">
                <div className="text-center">
                  <Zap className="w-16 h-16 text-gaming-cyan mx-auto mb-4 animate-pulse" />
                  <p className="text-gray-400">Console Render Coming Soon</p>
                </div>
              </div>
              <div className="absolute -top-4 -right-4 w-8 h-8 bg-gaming-purple rounded-full animate-pulse" />
              <div className="absolute -bottom-4 -left-4 w-6 h-6 bg-gaming-cyan rounded-full animate-pulse delay-500" />
            </div>
          </div>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-6 justify-center items-center mb-16">
            <Button className="btn-gaming group">
              <Play className="w-5 h-5 mr-2 group-hover:scale-110 transition-transform" />
              Watch Reveal Trailer
            </Button>
            <Button variant="outline" className="border-gaming-cyan/50 text-gaming-cyan hover:bg-gaming-cyan/10 hover:border-gaming-cyan">
              Explore Features
            </Button>
          </div>

          {/* Mission Statement */}
          <div className="max-w-3xl mx-auto">
            <p className="text-lg text-gray-400 leading-relaxed">
              Disrupting the console market with revolutionary hardware, innovative gameplay mechanics, 
              and a platform built for the future of gaming. Join the revolution.
            </p>
          </div>
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
          <ChevronDown className="w-8 h-8 text-gaming-cyan" />
        </div>
      </div>
    </section>
  );
};

export default Hero;
