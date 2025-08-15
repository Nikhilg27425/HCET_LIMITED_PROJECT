
import { useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Home, Settings, Gamepad2, Users, Trophy, Play } from "lucide-react";

const ConsoleSimulator = () => {
  const [activeMenu, setActiveMenu] = useState("home");

  const menuItems = [
    { id: "home", icon: Home, label: "Home", color: "text-gaming-cyan" },
    { id: "games", icon: Gamepad2, label: "Games", color: "text-gaming-purple" },
    { id: "social", icon: Users, label: "Social", color: "text-blue-400" },
    { id: "achievements", icon: Trophy, label: "Achievements", color: "text-yellow-400" },
    { id: "settings", icon: Settings, label: "Settings", color: "text-gray-400" }
  ];

  const gameLibrary = [
    "Cyberpunk Nexus", "Quantum Racing", "Neural Combat", "Space Odyssey VR",
    "Mystic Realms", "Tech Warrior", "Digital Dreams", "Future Sports"
  ];

  const renderContent = () => {
    switch (activeMenu) {
      case "home":
        return (
          <div className="space-y-6">
            <div className="text-center">
              <h3 className="text-2xl font-bold text-white mb-2">Welcome back, Player</h3>
              <p className="text-gray-400">Ready to continue your adventure?</p>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="card-gaming p-4 text-center">
                <Play className="w-8 h-8 text-gaming-cyan mx-auto mb-2" />
                <p className="text-white font-semibold">Continue Playing</p>
                <p className="text-gray-400 text-sm">Cyberpunk Nexus</p>
              </div>
              <div className="card-gaming p-4 text-center">
                <Trophy className="w-8 h-8 text-yellow-400 mx-auto mb-2" />
                <p className="text-white font-semibold">New Achievement</p>
                <p className="text-gray-400 text-sm">Speed Demon</p>
              </div>
            </div>
          </div>
        );
      case "games":
        return (
          <div className="space-y-4">
            <h3 className="text-xl font-bold text-white">Game Library</h3>
            <div className="grid grid-cols-1 gap-2 max-h-64 overflow-y-auto">
              {gameLibrary.map((game, index) => (
                <div key={index} className="flex items-center gap-3 p-3 rounded-lg bg-slate-800/30 hover:bg-slate-700/30 transition-colors">
                  <div className="w-8 h-8 bg-gaming-gradient rounded flex items-center justify-center">
                    <Gamepad2 className="w-4 h-4 text-white" />
                  </div>
                  <span className="text-white">{game}</span>
                </div>
              ))}
            </div>
          </div>
        );
      case "social":
        return (
          <div className="space-y-4">
            <h3 className="text-xl font-bold text-white">Social Hub</h3>
            <div className="space-y-3">
              <div className="p-3 rounded-lg bg-slate-800/30">
                <p className="text-white font-semibold">GamerPro_2024</p>
                <p className="text-gray-400 text-sm">Just achieved a new high score!</p>
              </div>
              <div className="p-3 rounded-lg bg-slate-800/30">
                <p className="text-white font-semibold">TechNinja</p>
                <p className="text-gray-400 text-sm">Looking for co-op partners</p>
              </div>
              <div className="p-3 rounded-lg bg-slate-800/30">
                <p className="text-white font-semibold">QuantumGamer</p>
                <p className="text-gray-400 text-sm">Streaming now on HCET Live</p>
              </div>
            </div>
          </div>
        );
      case "achievements":
        return (
          <div className="space-y-4">
            <h3 className="text-xl font-bold text-white">Achievements</h3>
            <div className="space-y-3">
              <div className="flex items-center gap-3 p-3 rounded-lg bg-slate-800/30">
                <Trophy className="w-6 h-6 text-yellow-400" />
                <div>
                  <p className="text-white font-semibold">Speed Demon</p>
                  <p className="text-gray-400 text-sm">Complete a race in under 2 minutes</p>
                </div>
              </div>
              <div className="flex items-center gap-3 p-3 rounded-lg bg-slate-800/30">
                <Trophy className="w-6 h-6 text-gaming-cyan" />
                <div>
                  <p className="text-white font-semibold">Neural Master</p>
                  <p className="text-gray-400 text-sm">Master all neural combat techniques</p>
                </div>
              </div>
              <div className="flex items-center gap-3 p-3 rounded-lg bg-slate-800/30 opacity-50">
                <Trophy className="w-6 h-6 text-gray-500" />
                <div>
                  <p className="text-gray-500 font-semibold">Quantum Explorer</p>
                  <p className="text-gray-500 text-sm">Discover all quantum realms</p>
                </div>
              </div>
            </div>
          </div>
        );
      case "settings":
        return (
          <div className="space-y-4">
            <h3 className="text-xl font-bold text-white">Settings</h3>
            <div className="space-y-3">
              <div className="p-3 rounded-lg bg-slate-800/30 flex justify-between items-center">
                <span className="text-white">Display Mode</span>
                <span className="text-gaming-cyan">8K Ultra</span>
              </div>
              <div className="p-3 rounded-lg bg-slate-800/30 flex justify-between items-center">
                <span className="text-white">Audio</span>
                <span className="text-gaming-cyan">3D Spatial</span>
              </div>
              <div className="p-3 rounded-lg bg-slate-800/30 flex justify-between items-center">
                <span className="text-white">Haptic Feedback</span>
                <span className="text-gaming-cyan">Enhanced</span>
              </div>
              <div className="p-3 rounded-lg bg-slate-800/30 flex justify-between items-center">
                <span className="text-white">Cloud Sync</span>
                <span className="text-green-400">Enabled</span>
              </div>
            </div>
          </div>
        );
      default:
        return <div className="text-white">Select a menu item</div>;
    }
  };

  return (
    <section className="section-padding bg-gaming-dark">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            <span className="hologram-text">Experience</span> the Interface
          </h2>
          <p className="text-xl text-gray-400 max-w-3xl mx-auto">
            Navigate through the HCET Nexus UI - designed for intuitive gaming and seamless interaction
          </p>
        </div>

        <div className="max-w-4xl mx-auto">
          <Card className="card-gaming overflow-hidden">
            <CardContent className="p-0">
              {/* Console Screen Header */}
              <div className="bg-gradient-to-r from-gaming-cyan/20 to-gaming-purple/20 p-4 border-b border-gaming-cyan/20">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-3 bg-green-400 rounded-full animate-pulse" />
                    <span className="text-white font-semibold">HCET NEXUS</span>
                  </div>
                  <div className="text-gaming-cyan text-sm font-mono">
                    {new Date().toLocaleTimeString()}
                  </div>
                </div>
              </div>

              <div className="flex">
                {/* Side Navigation */}
                <div className="w-64 bg-slate-900/50 p-4 border-r border-gaming-cyan/20">
                  <div className="space-y-2">
                    {menuItems.map((item) => (
                      <Button
                        key={item.id}
                        variant="ghost"
                        className={`w-full justify-start gap-3 p-3 rounded-lg transition-all duration-200 ${
                          activeMenu === item.id
                            ? 'bg-gaming-cyan/20 text-gaming-cyan border border-gaming-cyan/30'
                            : 'text-gray-400 hover:text-white hover:bg-slate-800/50'
                        }`}
                        onClick={() => setActiveMenu(item.id)}
                      >
                        <item.icon className={`w-5 h-5 ${activeMenu === item.id ? 'text-gaming-cyan' : item.color}`} />
                        {item.label}
                      </Button>
                    ))}
                  </div>
                </div>

                {/* Main Content Area */}
                <div className="flex-1 p-6 min-h-[400px]">
                  {renderContent()}
                </div>
              </div>
            </CardContent>
          </Card>

          <div className="text-center mt-8">
            <p className="text-gray-400">
              <span className="hologram-text font-semibold">Interactive Demo:</span> Click the menu items to explore different sections
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ConsoleSimulator;
