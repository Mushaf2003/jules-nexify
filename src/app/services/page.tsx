"use client";

import { motion } from "framer-motion";
import { ShoppingBag, Globe, Code, Cpu, Smartphone, BarChart, CheckCircle2 } from "lucide-react";
import { Container } from "@/components/ui/container";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

const services = [
  {
    title: "Shopify Development",
    icon: ShoppingBag,
    description: "Custom e-commerce solutions built for conversion and scalability.",
    features: ["Custom Theme Design", "App Development", "Migration Services", "SEO Optimization"],
    color: "blue"
  },
  {
    title: "WordPress Development",
    icon: Globe,
    description: "Premium WordPress sites with a focus on speed, security, and ease of use.",
    features: ["Headless WordPress", "Custom Plugins", "Performance Tuning", "Security Audits"],
    color: "cyan"
  },
  {
    title: "Full-Stack Development",
    icon: Code,
    description: "End-to-end web applications using modern technology stacks.",
    features: ["Next.js/React", "Node.js Backends", "API Integration", "Cloud Architecture"],
    color: "indigo"
  },
  {
    title: "Custom Web Solutions",
    icon: Cpu,
    description: "Tailored software solutions to solve complex business challenges.",
    features: ["SaaS Development", "Internal Tools", "Legacy Modernization", "Technical Consulting"],
    color: "blue"
  }
];

export default function ServicesPage() {
  return (
    <div className="pb-24">
      <section className="py-20 bg-blue-600/5">
        <Container>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center max-w-3xl mx-auto"
          >
            <h1 className="text-5xl md:text-6xl font-bold mb-6">Our <span className="text-gradient">Expertise.</span></h1>
            <p className="text-xl text-slate-400">
              We leverage the latest technologies to build high-performance digital products that help your business scale.
            </p>
          </motion.div>
        </Container>
      </section>

      <section className="py-24">
        <Container>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {services.map((service, i) => (
              <Card key={i} className="p-8 md:p-12 flex flex-col gap-6">
                <div className={`w-16 h-16 rounded-2xl flex items-center justify-center bg-${service.color}-600/20`}>
                  <service.icon className={`text-${service.color}-500 w-8 h-8`} />
                </div>
                <div>
                  <h3 className="text-3xl font-bold mb-4">{service.title}</h3>
                  <p className="text-slate-400 text-lg mb-8">{service.description}</p>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {service.features.map((feature, idx) => (
                      <div key={idx} className="flex items-center gap-2 text-slate-300">
                        <CheckCircle2 size={18} className="text-blue-500" />
                        <span>{feature}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </Container>
      </section>

      <section className="py-24 border-t border-white/5">
        <Container>
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-4">Our Process</h2>
            <p className="text-slate-400">How we bring your vision to life.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {[
              { step: "01", title: "Discovery", desc: "Understanding your goals and target audience." },
              { step: "02", title: "Strategy", desc: "Planning the architecture and user experience." },
              { step: "03", title: "Execution", desc: "Development with continuous feedback loops." },
              { step: "04", title: "Launch", desc: "Deployment and ongoing performance support." }
            ].map((step, i) => (
              <div key={i} className="relative">
                <div className="text-5xl font-black text-white/5 absolute -top-8 left-0">{step.step}</div>
                <h4 className="text-xl font-bold mb-3 relative z-10">{step.title}</h4>
                <p className="text-slate-400 relative z-10">{step.desc}</p>
              </div>
            ))}
          </div>
        </Container>
      </section>
    </div>
  );
}
