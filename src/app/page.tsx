"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, ShoppingBag, Globe, Code, Layers, Shield, Zap, Rocket } from "lucide-react";
import { Container } from "@/components/ui/container";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";

export default function Home() {
  return (
    <div className="flex flex-col gap-24 pb-24">
      {/* Hero Section */}
      <section className="relative min-h-[90vh] flex items-center pt-10 overflow-hidden">
        <div className="absolute inset-0 z-0">
          <div className="absolute top-1/4 -left-20 w-96 h-96 bg-blue-600/20 rounded-full blur-[120px] animate-pulse" />
          <div className="absolute bottom-1/4 -right-20 w-96 h-96 bg-cyan-600/20 rounded-full blur-[120px] animate-pulse" />
        </div>

        <Container className="relative z-10">
          <div className="max-w-4xl">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              <span className="inline-block py-1 px-3 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-400 text-sm font-medium mb-6">
                Next-Gen Digital Agency
              </span>
              <h1 className="text-5xl md:text-7xl lg:text-8xl font-extrabold tracking-tight mb-8 leading-[1.1]">
                Elevating Brands through <span className="text-gradient">Technical Excellence.</span>
              </h1>
              <p className="text-xl md:text-2xl text-slate-400 mb-10 max-w-2xl leading-relaxed">
                Nexify Concepts crafts high-end digital solutions that blend cinematic design with world-class engineering.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Link href="/contact">
                  <Button size="lg" glow className="w-full sm:w-auto">
                    Start Your Project <ArrowRight className="ml-2 w-5 h-5" />
                  </Button>
                </Link>
                <Link href="/services">
                  <Button variant="outline" size="lg" className="w-full sm:w-auto">
                    View Our Services
                  </Button>
                </Link>
              </div>
            </motion.div>
          </div>
        </Container>
      </section>

      {/* Stats/Social Proof */}
      <section className="py-12 border-y border-white/5 bg-white/5">
        <Container>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {[
              { label: "Projects Completed", value: "150+" },
              { label: "Happy Clients", value: "80+" },
              { label: "Experience", value: "10 Years" },
              { label: "Success Rate", value: "99%" },
            ].map((stat, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="text-center"
              >
                <div className="text-3xl font-bold text-white mb-1">{stat.value}</div>
                <div className="text-sm text-slate-500 uppercase tracking-widest">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </Container>
      </section>

      {/* Featured Services Section */}
      <section className="py-12">
        <Container>
          <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
            <div className="max-w-2xl">
              <h2 className="text-4xl md:text-5xl font-bold mb-6">Expertise that <span className="text-gradient">Drives Growth.</span></h2>
              <p className="text-slate-400 text-lg">
                We specialize in modern web technologies to provide you with a competitive edge in the digital landscape.
              </p>
            </div>
            <Link href="/services">
              <Button variant="ghost" className="group">
                See all services <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </Button>
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <Card className="flex flex-col h-full">
              <div className="w-12 h-12 bg-blue-600/20 rounded-lg flex items-center justify-center mb-6">
                <ShoppingBag className="text-blue-500 w-6 h-6" />
              </div>
              <h3 className="text-2xl font-bold mb-4">Shopify Development</h3>
              <p className="text-slate-400 mb-8 flex-grow">
                High-converting e-commerce stores tailored for your brand's unique needs and scalable growth.
              </p>
              <ul className="space-y-3 text-sm text-slate-300">
                <li className="flex items-center gap-2"><Zap size={14} className="text-blue-500" /> Custom Themes</li>
                <li className="flex items-center gap-2"><Zap size={14} className="text-blue-500" /> App Integration</li>
              </ul>
            </Card>

            <Card className="flex flex-col h-full">
              <div className="w-12 h-12 bg-cyan-600/20 rounded-lg flex items-center justify-center mb-6">
                <Globe className="text-cyan-500 w-6 h-6" />
              </div>
              <h3 className="text-2xl font-bold mb-4">WordPress Experts</h3>
              <p className="text-slate-400 mb-8 flex-grow">
                Robust, secure, and fast WordPress websites that are easy to manage and built for performance.
              </p>
              <ul className="space-y-3 text-sm text-slate-300">
                <li className="flex items-center gap-2"><Zap size={14} className="text-cyan-500" /> Headless WP</li>
                <li className="flex items-center gap-2"><Zap size={14} className="text-cyan-500" /> Performance Optimization</li>
              </ul>
            </Card>

            <Card className="flex flex-col h-full">
              <div className="w-12 h-12 bg-indigo-600/20 rounded-lg flex items-center justify-center mb-6">
                <Code className="text-indigo-500 w-6 h-6" />
              </div>
              <h3 className="text-2xl font-bold mb-4">Full-Stack Apps</h3>
              <p className="text-slate-400 mb-8 flex-grow">
                Custom web applications built with modern stacks like Next.js, React, and Node.js.
              </p>
              <ul className="space-y-3 text-sm text-slate-300">
                <li className="flex items-center gap-2"><Zap size={14} className="text-indigo-500" /> Scalable Backend</li>
                <li className="flex items-center gap-2"><Zap size={14} className="text-indigo-500" /> Real-time Features</li>
              </ul>
            </Card>
          </div>
        </Container>
      </section>

      {/* Why Choose Us */}
      <section className="py-12 bg-blue-600/5">
        <Container>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <h2 className="text-4xl md:text-5xl font-bold mb-8">Built for the <br /><span className="text-gradient">Modern Web.</span></h2>
              <div className="space-y-8">
                {[
                  {
                    title: "Premium Design",
                    desc: "Cinematic UI/UX that captures attention and builds immediate credibility.",
                    icon: Layers
                  },
                  {
                    title: "Rock-Solid Security",
                    desc: "Industry-standard security protocols to keep your data and users safe.",
                    icon: Shield
                  },
                  {
                    title: "Extreme Performance",
                    desc: "Lightweight, optimized code that ensures lightning-fast loading speeds.",
                    icon: Zap
                  }
                ].map((item, i) => (
                  <div key={i} className="flex gap-6">
                    <div className="flex-shrink-0 w-12 h-12 glass flex items-center justify-center rounded-xl text-blue-400">
                      <item.icon size={24} />
                    </div>
                    <div>
                      <h4 className="text-xl font-bold mb-2">{item.title}</h4>
                      <p className="text-slate-400">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
            
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className="relative"
            >
              <div className="aspect-square glass-dark rounded-3xl overflow-hidden flex items-center justify-center border border-white/10 relative">
                <div className="absolute inset-0 bg-gradient-to-tr from-blue-600/20 to-transparent" />
                <Rocket size={120} className="text-blue-500 animate-bounce" />
                
                {/* Decorative floating elements */}
                <div className="absolute top-10 right-10 glass p-4 rounded-xl animate-float">
                  <div className="w-12 h-2 bg-blue-500 rounded-full mb-2" />
                  <div className="w-8 h-2 bg-slate-700 rounded-full" />
                </div>
                <div className="absolute bottom-20 left-10 glass p-4 rounded-xl animate-float" style={{ animationDelay: "1s" }}>
                  <div className="flex gap-2">
                    <div className="w-3 h-3 rounded-full bg-red-500" />
                    <div className="w-3 h-3 rounded-full bg-yellow-500" />
                    <div className="w-3 h-3 rounded-full bg-green-500" />
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </Container>
      </section>

      {/* CTA Section */}
      <section>
        <Container>
          <div className="glass-dark rounded-[2rem] p-12 md:p-20 text-center relative overflow-hidden border border-white/10">
            <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-b from-blue-600/10 to-transparent pointer-events-none" />
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="relative z-10"
            >
              <h2 className="text-4xl md:text-6xl font-bold mb-8">Ready to transform your <br />digital presence?</h2>
              <p className="text-xl text-slate-400 mb-12 max-w-2xl mx-auto">
                Let's build something extraordinary together. Our team is ready to turn your vision into a reality.
              </p>
              <Link href="/contact">
                <Button size="lg" glow className="px-12">
                  Get Started Now
                </Button>
              </Link>
            </motion.div>
          </div>
        </Container>
      </section>
    </div>
  );
}
