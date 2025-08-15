
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Cpu, Gamepad2, Wifi, Zap, Eye, Shield } from "lucide-react";

const ProductShowcase = () => {
  const features = [
    {
      icon: Cpu,
      title: "16-Core Quantum Processor",
      description: "Unprecedented processing power with our custom quantum-enhanced chipset delivering 4x the performance of leading consoles.",
      badge: "Exclusive Tech"
    },
    {
      icon: Eye,
      title: "8K Ultra Reality",
      description: "Native 8K gaming at 120fps with ray tracing that brings photorealistic visuals to every game.",
      badge: "Visual Pioneer"
    },
    {
      icon: Gamepad2,
      title: "Neural Haptic Controllers",
      description: "Controllers that adapt to your playing style with AI-powered haptic feedback and gesture recognition.",
      badge: "Innovation"
    },
    {
      icon: Wifi,
      title: "Zero-Latency Cloud Gaming",
      description: "Seamless cloud integration with our proprietary network technology for instant game streaming.",
      badge: "Cloud First"
    },
    {
      icon: Zap,
      title: "Lightning Load Times",
      description: "Custom NVMe storage with compression technology loads games in under 2 seconds.",
      badge: "Speed Demon"
    },
    {
      icon: Shield,
      title: "Quantum Security",
      description: "Military-grade encryption and blockchain-based achievement system protects your gaming identity.",
      badge: "Secure"
    }
  ];

  const specs = [
    { label: "CPU", value: "16-Core Quantum @ 4.2GHz" },
    { label: "GPU", value: "Custom RDNA 4 - 32 TFLOPS" },
    { label: "Memory", value: "32GB GDDR7" },
    { label: "Storage", value: "2TB Custom NVMe SSD" },
    { label: "Display", value: "8K@120fps, 4K@240fps" },
    { label: "Audio", value: "3D Spatial Audio Engine" }
  ];

  return (
    <section className="section-padding bg-gaming-darker relative overflow-hidden">
      {/* Background pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute inset-0 bg-gradient-to-r from-gaming-cyan via-transparent to-gaming-purple" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            <span className="hologram-text">Revolutionary</span> Technology
          </h2>
          <p className="text-xl text-gray-400 max-w-3xl mx-auto">
            Every component engineered from the ground up to deliver an unparalleled gaming experience
          </p>
          <div className="w-24 h-1 bg-gaming-gradient mx-auto mt-6 rounded-full" />
        </div>

        {/* Features Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-20">
          {features.map((feature, index) => (
            <Card key={index} className="card-gaming group hover:scale-105 transition-all duration-300">
              <CardHeader className="text-center">
                <div className="relative mb-4">
                  <feature.icon className="w-12 h-12 text-gaming-cyan mx-auto group-hover:scale-110 transition-transform duration-300" />
                  <div className="absolute -top-2 -right-2">
                    <Badge variant="secondary" className="bg-gaming-purple/20 text-gaming-purple border-gaming-purple/30">
                      {feature.badge}
                    </Badge>
                  </div>
                </div>
                <CardTitle className="text-xl text-white group-hover:text-gaming-cyan transition-colors">
                  {feature.title}
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-400 leading-relaxed text-center">
                  {feature.description}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Tech Specs */}
        <div className="max-w-4xl mx-auto">
          <h3 className="text-3xl font-bold text-center mb-8">
            <span className="hologram-text">Technical</span> Specifications
          </h3>
          <div className="card-gaming p-8">
            <div className="grid md:grid-cols-2 gap-6">
              {specs.map((spec, index) => (
                <div key={index} className="flex justify-between items-center p-4 rounded-lg bg-slate-800/30 border border-gaming-cyan/10">
                  <span className="text-gray-400 font-medium">{spec.label}</span>
                  <span className="text-white font-semibold">{spec.value}</span>
                </div>
              ))}
            </div>
            <div className="mt-8 text-center">
              <div className="inline-flex items-center gap-2 px-6 py-3 bg-gaming-gradient rounded-full text-white font-semibold">
                <Zap className="w-5 h-5" />
                Industry Leading Performance
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ProductShowcase;
