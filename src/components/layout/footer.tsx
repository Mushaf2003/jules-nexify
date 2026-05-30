import Link from "next/link";
import { Container } from "@/components/ui/container";
import { Rocket, Mail, Globe, Share2, MessageCircle } from "lucide-react";

const Footer = () => {
  return (
    <footer className="border-t border-white/10 pt-20 pb-10 bg-mesh">
      <Container>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
          <div className="col-span-1 md:col-span-2">
            <Link href="/" className="flex items-center gap-2 mb-6">
              <Rocket className="text-blue-500 w-8 h-8" />
              <span className="text-2xl font-bold text-gradient">Nexify Concepts</span>
            </Link>
            <p className="text-slate-400 max-w-sm mb-6">
              Building premium digital experiences for forward-thinking brands. 
              Specializing in Shopify, WordPress, and custom full-stack solutions.
            </p>
            <div className="flex gap-4">
              <Link href="#" className="p-2 glass-dark rounded-lg hover:text-blue-400 transition-colors">
                <Globe size={20} />
              </Link>
              <Link href="#" className="p-2 glass-dark rounded-lg hover:text-blue-400 transition-colors">
                <Share2 size={20} />
              </Link>
              <Link href="#" className="p-2 glass-dark rounded-lg hover:text-blue-400 transition-colors">
                <MessageCircle size={20} />
              </Link>
            </div>
          </div>

          <div>
            <h4 className="font-bold mb-6">Quick Links</h4>
            <ul className="space-y-4 text-slate-400">
              <li><Link href="/" className="hover:text-blue-400 transition-colors">Home</Link></li>
              <li><Link href="/services" className="hover:text-blue-400 transition-colors">Services</Link></li>
              <li><Link href="/about" className="hover:text-blue-400 transition-colors">About</Link></li>
              <li><Link href="/contact" className="hover:text-blue-400 transition-colors">Contact</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold mb-6">Contact</h4>
            <ul className="space-y-4 text-slate-400">
              <li className="flex items-center gap-2">
                <Mail size={16} />
                <span>hello@nexifyconcepts.com</span>
              </li>
              <li>San Francisco, CA</li>
              <li>Remote Worldwide</li>
            </ul>
          </div>
        </div>

        <div className="pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-4 text-slate-500 text-sm">
          <p>© {new Date().getFullYear()} Nexify Concepts. All rights reserved.</p>
          <div className="flex gap-8">
            <Link href="#" className="hover:text-slate-300">Privacy Policy</Link>
            <Link href="#" className="hover:text-slate-300">Terms of Service</Link>
          </div>
        </div>
      </Container>
    </footer>
  );
};

export { Footer };
