
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent } from "@/components/ui/card";
import { Bell, Mail, CheckCircle } from "lucide-react";
import { toast } from "sonner";

const Newsletter = () => {
  const [email, setEmail] = useState("");
  const [isSubscribed, setIsSubscribed] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      setIsSubscribed(true);
      toast.success("Successfully subscribed to HCET Nexus updates!");
      setEmail("");
    }
  };

  return (
    <section className="section-padding bg-gaming-darker relative overflow-hidden">
      {/* Background effects */}
      <div className="absolute inset-0">
        <div className="absolute top-0 left-0 w-96 h-96 bg-gaming-cyan/5 rounded-full blur-3xl" />
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-gaming-purple/5 rounded-full blur-3xl" />
      </div>

      <div className="relative z-10 max-w-4xl mx-auto text-center">
        <div className="mb-8">
          <Bell className="w-16 h-16 text-gaming-cyan mx-auto mb-6 animate-pulse" />
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            Stay <span className="hologram-text">Connected</span>
          </h2>
          <p className="text-xl text-gray-400 max-w-2xl mx-auto leading-relaxed">
            Be the first to know about launch dates, exclusive previews, 
            and early access opportunities for the HCET Nexus
          </p>
        </div>

        <Card className="card-gaming max-w-2xl mx-auto">
          <CardContent className="p-8">
            {!isSubscribed ? (
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="flex flex-col sm:flex-row gap-4">
                  <div className="flex-1 relative">
                    <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                    <Input
                      type="email"
                      placeholder="Enter your email address"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="pl-12 bg-slate-800/50 border-gaming-cyan/30 text-white placeholder:text-gray-500 focus:border-gaming-cyan"
                      required
                    />
                  </div>
                  <Button type="submit" className="btn-gaming whitespace-nowrap">
                    Get Early Access
                  </Button>
                </div>
                
                <div className="text-sm text-gray-400 space-y-2">
                  <p>🎮 Exclusive gameplay previews</p>
                  <p>🚀 Launch event invitations</p>
                  <p>💎 Early bird pricing & limited editions</p>
                </div>
              </form>
            ) : (
              <div className="text-center space-y-4">
                <CheckCircle className="w-16 h-16 text-green-400 mx-auto animate-pulse" />
                <h3 className="text-2xl font-bold text-white">Welcome to the Future!</h3>
                <p className="text-gray-400">
                  You're now part of the HCET Nexus early access program. 
                  Expect amazing updates coming your way soon.
                </p>
                <div className="inline-flex items-center gap-2 px-6 py-3 bg-green-500/20 border border-green-500/30 rounded-full text-green-400">
                  <CheckCircle className="w-5 h-5" />
                  Subscription Confirmed
                </div>
              </div>
            )}
          </CardContent>
        </Card>

        <div className="mt-12 text-center">
          <p className="text-gray-500 text-sm">
            Join over <span className="text-gaming-cyan font-semibold">50,000</span> gaming enthusiasts 
            already signed up for updates
          </p>
        </div>
      </div>
    </section>
  );
};

export default Newsletter;
