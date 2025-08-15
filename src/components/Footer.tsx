
import { Gamepad2, Twitter, Youtube, Instagram, Mail } from "lucide-react";

const Footer = () => {
  const socialLinks = [
    { icon: Twitter, href: "#", label: "Twitter" },
    { icon: Youtube, href: "#", label: "YouTube" },
    { icon: Instagram, href: "#", label: "Instagram" },
    { icon: Mail, href: "#", label: "Email" }
  ];

  const footerLinks = {
    Product: ["Features", "Specifications", "Games", "Accessories"],
    Company: ["About HCET", "Careers", "Press", "Investors"],
    Support: ["Help Center", "Warranty", "Contact", "Developer Portal"],
    Legal: ["Privacy Policy", "Terms of Service", "Cookie Policy", "Compliance"]
  };

  return (
    <footer className="bg-gaming-darker border-t border-gaming-cyan/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid lg:grid-cols-2 gap-12 mb-12">
          {/* Brand Section */}
          <div className="space-y-6">
            <div className="flex items-center gap-3">
              <Gamepad2 className="w-8 h-8 text-gaming-cyan" />
              <span className="text-2xl font-bold">
                <span className="hologram-text">HCET</span>
                <span className="text-white"> NEXUS</span>
              </span>
            </div>
            <p className="text-gray-400 text-lg leading-relaxed max-w-md">
              Revolutionizing gaming with cutting-edge technology and 
              innovative experiences that push the boundaries of interactive entertainment.
            </p>
            <div className="flex gap-4">
              {socialLinks.map((social, index) => (
                <a
                  key={index}
                  href={social.href}
                  className="w-12 h-12 bg-slate-800/50 border border-gaming-cyan/30 rounded-lg flex items-center justify-center text-gray-400 hover:text-gaming-cyan hover:border-gaming-cyan/50 transition-all duration-300 hover:scale-110"
                  aria-label={social.label}
                >
                  <social.icon className="w-5 h-5" />
                </a>
              ))}
            </div>
          </div>

          {/* Links Grid */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {Object.entries(footerLinks).map(([category, links]) => (
              <div key={category} className="space-y-4">
                <h4 className="text-white font-semibold text-lg">{category}</h4>
                <ul className="space-y-2">
                  {links.map((link, index) => (
                    <li key={index}>
                      <a
                        href="#"
                        className="text-gray-400 hover:text-gaming-cyan transition-colors duration-200"
                      >
                        {link}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom Section */}
        <div className="border-t border-gaming-cyan/20 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <div className="text-gray-400">
              <p>&copy; 2024 HCET Limited. All rights reserved.</p>
            </div>
            <div className="flex items-center gap-2 text-sm text-gray-500">
              <span>Powered by</span>
              <span className="hologram-text font-semibold">Quantum Technology</span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
