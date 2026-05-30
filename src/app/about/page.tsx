"use client";

import { motion } from "framer-motion";
import { Users, Target, Shield, Award } from "lucide-react";
import { Container } from "@/components/ui/container";
import { Card } from "@/components/ui/card";

export default function AboutPage() {
  return (
    <div className="pb-24">
      <section className="py-20 bg-blue-600/5">
        <Container>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center max-w-3xl mx-auto"
          >
            <h1 className="text-5xl md:text-6xl font-bold mb-6">About <span className="text-gradient">Nexify.</span></h1>
            <p className="text-xl text-slate-400">
              We are a team of passionate developers and designers dedicated to pushing the boundaries of what's possible on the web.
            </p>
          </motion.div>
        </Container>
      </section>

      <section className="py-24">
        <Container>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
            <div>
              <h2 className="text-4xl font-bold mb-8">Our Mission</h2>
              <p className="text-slate-400 text-lg leading-relaxed mb-6">
                At Nexify Concepts, our mission is to empower businesses with cutting-edge digital solutions that drive real results. We believe that technology should be an enabler, not a barrier.
              </p>
              <p className="text-slate-400 text-lg leading-relaxed">
                By combining technical expertise with a deep understanding of our clients' needs, we create digital experiences that are not only beautiful but also highly functional and scalable.
              </p>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <Card className="p-6 text-center">
                <Users className="w-10 h-10 text-blue-500 mx-auto mb-4" />
                <h4 className="font-bold">Team of Experts</h4>
              </Card>
              <Card className="p-6 text-center">
                <Target className="w-10 h-10 text-cyan-500 mx-auto mb-4" />
                <h4 className="font-bold">Goal Oriented</h4>
              </Card>
              <Card className="p-6 text-center">
                <Shield className="w-10 h-10 text-indigo-500 mx-auto mb-4" />
                <h4 className="font-bold">Trust First</h4>
              </Card>
              <Card className="p-6 text-center">
                <Award className="w-10 h-10 text-blue-400 mx-auto mb-4" />
                <h4 className="font-bold">Quality Driven</h4>
              </Card>
            </div>
          </div>
        </Container>
      </section>

      <section className="py-24 border-y border-white/5 bg-white/5">
        <Container>
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-4xl font-bold mb-12">Our Core Values</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
              <div>
                <h3 className="text-2xl font-bold mb-4 text-blue-400">Innovation</h3>
                <p className="text-slate-400">We stay at the forefront of technology, constantly exploring new ways to solve problems and deliver value.</p>
              </div>
              <div>
                <h3 className="text-2xl font-bold mb-4 text-blue-400">Integrity</h3>
                <p className="text-slate-400">We believe in transparent communication and building long-term relationships based on honesty and trust.</p>
              </div>
              <div>
                <h3 className="text-2xl font-bold mb-4 text-blue-400">Excellence</h3>
                <p className="text-slate-400">We don't settle for "good enough." We strive for excellence in everything we do, from code to customer service.</p>
              </div>
            </div>
          </div>
        </Container>
      </section>
    </div>
  );
}
