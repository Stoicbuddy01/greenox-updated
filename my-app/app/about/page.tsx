'use client';
import { Leaf, Recycle, Users, ShieldCheck, BarChart2, Globe, Sparkles, Award, TrendingUp } from "lucide-react";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { motion } from "framer-motion";
import { useEffect, useState } from "react";

export default function AboutPage() {
  const [animatedStats, setAnimatedStats] = useState([0, 0, 0, 0]);
  const features = [
    {
      icon: <Recycle className="h-10 w-10" />,
      title: "Smart Waste Reporting",
      description: "AI-powered waste detection with geolocation precision"
    },
    {
      icon: <Leaf className="h-10 w-10" />,
      title: "Environmental Impact",
      description: "Real-time CO2 reduction tracking with blockchain verification"
    },
    {
      icon: <Users className="h-10 w-10" />,
      title: "Community Engagement",
      description: "Gamified challenges with NFT rewards for top contributors"
    },
    {
      icon: <ShieldCheck className="h-10 w-10" />,
      title: "Verified Cleanups",
      description: "Computer vision validation for all cleanup submissions"
    },
    {
      icon: <BarChart2 className="h-10 w-10" />,
      title: "Data Insights",
      description: "Predictive analytics for waste pattern identification"
    },
    {
      icon: <Globe className="h-10 w-10" />,
      title: "Global Network",
      description: "Connected to UN Sustainable Development Goals platform"
    }
  ];

  const stats = [
    { value: 10876, label: "Active Users", suffix: "+" },
    { value: 52341, label: "Waste Reports", suffix: "+" },
    { value: 142, label: "Communities", suffix: "+" },
    { value: 587, label: "Tons Collected", suffix: "+" }
  ];

  useEffect(() => {
    const animate = () => {
      stats.forEach((stat, i) => {
        const target = stat.value;
        const duration = 2000;
        const step = target / (duration / 16);
        let current = 0;
        
        const timer = setInterval(() => {
          current += step;
          if (current >= target) {
            current = target;
            clearInterval(timer);
          }
          setAnimatedStats(prev => {
            const newStats = [...prev];
            newStats[i] = Math.floor(current);
            return newStats;
          });
        }, 16);
      });
    };

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          animate();
        }
      },
      { threshold: 0.1 }
    );

    observer.observe(document.querySelector("#stats-section")!);
    return () => observer.disconnect();
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-b from-white to-[#f0fdf9]">
      {/* Animated Hero Section */}
      <section className="relative py-28 px-6 text-center overflow-hidden isolate">
        <div className="absolute inset-0 opacity-15 pointer-events-none">
          <motion.div 
            initial={{ x: -100, y: -100 }}
            animate={{ x: 0, y: 0 }}
            transition={{ duration: 1.5 }}
            className="absolute top-20 left-10%"
          >
            <Sparkles className="h-16 w-16 text-green-400" />
          </motion.div>
          <motion.div 
            initial={{ x: 100, y: 100 }}
            animate={{ x: 0, y: 0 }}
            transition={{ duration: 1.5, delay: 0.3 }}
            className="absolute bottom-1/4 right-15%"
          >
            <Leaf className="h-20 w-20 text-green-300" />
          </motion.div>
        </div>
        
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="max-w-5xl mx-auto relative"
        >
          <motion.span 
            initial={{ scale: 0.8 }}
            animate={{ scale: 1 }}
            transition={{ duration: 0.5, delay: 0.4 }}
            className="inline-flex items-center px-4 py-2 bg-green-100/80 backdrop-blur-sm text-green-700 rounded-full text-sm font-medium mb-6 border border-green-200 shadow-sm"
          >
            <TrendingUp className="mr-2 h-4 w-4" />
            2024 Environmental Tech Award Winner
          </motion.span>
          
          <h1 className="text-5xl md:text-6xl font-bold text-gray-900 mb-6 leading-tight">
            <motion.span 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6 }}
            >
              The Future of{" "}
            </motion.span>
            <motion.span 
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="bg-gradient-to-r from-green-600 to-emerald-500 bg-clip-text text-transparent"
            >
              Sustainable Waste Management
            </motion.span>
          </h1>
          
          <motion.p 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.6 }}
            className="text-xl text-gray-600 mb-10 max-w-2xl mx-auto"
          >
            Harnessing AI and community power to create cleaner, smarter cities worldwide.
          </motion.p>
          
          <motion.div 
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.9 }}
            className="flex flex-col sm:flex-row gap-4 justify-center"
          >
            <Button asChild className="relative overflow-hidden group px-8 py-6 text-lg shadow-lg hover:shadow-xl transition-all">
              <Link href="/report">
                <span className="relative z-10">Report Waste Now</span>
                <span className="absolute inset-0 bg-gradient-to-r from-green-600 to-emerald-500 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></span>
              </Link>
            </Button>
            <Button variant="outline" asChild className="px-8 py-6 text-lg border-2 border-gray-300 hover:border-green-500 group">
              <Link href="/leaderboard">
                <span className="text-gray-700 group-hover:text-green-700 transition-colors">View Leaderboard</span>
              </Link>
            </Button>
          </motion.div>
        </motion.div>
      </section>

      {/* 3D Card Features */}
      <section className="py-20 px-6 bg-white">
        <div className="max-w-7xl mx-auto">
          <motion.div 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center mb-20"
          >
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Our <span className="text-green-600">Cutting-Edge</span> Technology</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Combining advanced tech with community action for measurable environmental impact
            </p>
          </motion.div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
                whileHover={{ y: -10 }}
                className="bg-white rounded-2xl p-8 border border-gray-100 hover:shadow-2xl transition-all duration-300 group relative overflow-hidden"
              >
                <div className="absolute inset-0 bg-gradient-to-br from-green-50 to-white opacity-0 group-hover:opacity-100 transition-opacity duration-300 -z-10"></div>
                <div className="flex items-center justify-center h-16 w-16 bg-gradient-to-br from-green-100 to-green-50 rounded-2xl text-green-600 mb-6 shadow-sm">
                  {feature.icon}
                </div>
                <h3 className="text-2xl font-semibold text-gray-900 mb-3">{feature.title}</h3>
                <p className="text-gray-600">{feature.description}</p>
                <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-green-400 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Animated Stats Section */}
      <section id="stats-section" className="py-24 px-6 bg-gradient-to-r from-green-700 to-emerald-600 text-white">
        <div className="max-w-7xl mx-auto">
          <motion.div 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center mb-20"
          >
            <h2 className="text-4xl font-bold mb-4">Proven <span className="text-green-200">Impact</span></h2>
            <p className="text-xl text-green-100 max-w-3xl mx-auto">
              Quantifiable results that demonstrate our platform's effectiveness
            </p>
          </motion.div>
          
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
            {stats.map((stat, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="p-8 rounded-2xl bg-white/10 backdrop-blur-md border border-white/20 hover:border-white/40 transition-colors"
              >
                <p className="text-5xl font-bold mb-2 text-white">
                  {animatedStats[index].toLocaleString()}{stat.suffix}
                </p>
                <p className="text-green-100 font-medium">{stat.label}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials Carousel */}
      <section className="py-24 px-6 bg-gray-50">
        <div className="max-w-6xl mx-auto">
          <motion.div 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Trusted by <span className="text-green-600">Communities</span> Worldwide</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Hear from those who are making a tangible difference
            </p>
          </motion.div>
          
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
              className="bg-white p-10 rounded-3xl shadow-lg border border-gray-100 relative"
            >
              <div className="absolute top-6 right-6 text-yellow-500">
                <Award className="h-8 w-8" />
              </div>
              <p className="text-xl text-gray-700 mb-6">
                "This platform reduced our neighborhood's waste by 72% in 6 months. The gamification features got everyone involved - from kids to seniors."
              </p>
              <div>
                <p className="font-bold text-green-700">Maria Gonzalez</p>
                <p className="text-gray-500">Community Leader, Green Valley Initiative</p>
              </div>
            </motion.div>
            
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              viewport={{ once: true }}
              className="bg-white p-10 rounded-3xl shadow-lg border border-gray-100 relative"
            >
              <div className="absolute top-6 right-6 text-green-500">
                <Leaf className="h-8 w-8" />
              </div>
              <p className="text-xl text-gray-700 mb-6">
                "As a city official, I've never seen a tool that so effectively bridges technology and community action. Our cleanup costs dropped by 40% since adoption."
              </p>
              <div>
                <p className="font-bold text-green-700">David Chen</p>
                <p className="text-gray-500">Sustainability Director, Metro City Council</p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-28 px-6 text-center bg-gradient-to-b from-white to-green-50">
        <div className="max-w-4xl mx-auto">
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="inline-block px-6 py-3 bg-green-100 text-green-700 rounded-full text-sm font-medium mb-8 shadow-sm"
          >
            Join the Revolution
          </motion.div>
          
          <motion.h2 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            viewport={{ once: true }}
            className="text-4xl font-bold text-gray-900 mb-6"
          >
            Ready to Transform <span className="text-green-600">Your Community</span>?
          </motion.h2>
          
          <motion.p 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            viewport={{ once: true }}
            className="text-xl text-gray-600 mb-10 max-w-2xl mx-auto"
          >
            Be part of the most innovative waste management movement on the planet.
          </motion.p>
          
          <motion.div 
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.6 }}
            viewport={{ once: true }}
            className="flex flex-col sm:flex-row gap-4 justify-center"
          >
            <Button asChild className="px-10 py-7 text-lg bg-gradient-to-r from-green-600 to-emerald-500 hover:from-green-700 hover:to-emerald-600 shadow-xl hover:shadow-2xl transition-all">
              <Link href="/report">
                Get Started - It's Free
              </Link>
            </Button>
            <Button variant="outline" asChild className="px-10 py-7 text-lg border-2 border-gray-300 hover:border-green-500 group">
              <Link href="/demo">
                <span className="text-gray-700 group-hover:text-green-700 transition-colors">Watch Demo</span>
              </Link>
            </Button>
          </motion.div>
        </div>
      </section>
    </div>
  );
}