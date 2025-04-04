'use client';
import { Gift, Trophy, Star, Coins, Gem, Zap, Sparkles, Award, TrendingUp } from "lucide-react";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { motion } from "framer-motion";
import { useEffect, useState } from "react";

export default function RewardsPage() {
  const [animatedPoints, setAnimatedPoints] = useState(0);
  const [animatedLevel, setAnimatedLevel] = useState(0);

  const rewards = [
    {
      icon: <Gem className="h-10 w-10" />,
      title: "Eco Warrior Badge",
      points: 500,
      description: "Exclusive NFT badge for top contributors",
      status: "locked"
    },
    {
      icon: <Coins className="h-10 w-10" />,
      title: "$100 Gift Card",
      points: 1000,
      description: "Redeemable at eco-friendly stores",
      status: "unlocked"
    },
    {
      icon: <Zap className="h-10 w-10" />,
      title: "Solar Charger",
      points: 2000,
      description: "Portable solar-powered device",
      status: "locked"
    },
    {
      icon: <Trophy className="h-10 w-10" />,
      title: "Community Leader",
      points: 5000,
      description: "Featured on our leaderboard",
      status: "locked"
    },
    {
      icon: <Star className="h-10 w-10" />,
      title: "VIP Event Access",
      points: 7500,
      description: "Invitation to annual sustainability summit",
      status: "locked"
    },
    {
      icon: <Gift className="h-10 w-10" />,
      title: "Custom Reward",
      points: 10000,
      description: "Design your own eco-friendly reward",
      status: "locked"
    }
  ];

  const milestones = [
    { points: 100, reward: "Starter Pack" },
    { points: 500, reward: "Eco Warrior Status" },
    { points: 1000, reward: "First Gift Card" },
    { points: 5000, reward: "Leaderboard Feature" }
  ];

  useEffect(() => {
    // Animate points counter
    const targetPoints = 870;
    const duration = 1500;
    const step = targetPoints / (duration / 16);
    let current = 0;
    
    const pointsTimer = setInterval(() => {
      current += step;
      if (current >= targetPoints) {
        current = targetPoints;
        clearInterval(pointsTimer);
      }
      setAnimatedPoints(Math.floor(current));
    }, 16);

    // Animate level counter
    const targetLevel = 4;
    const levelDuration = 1000;
    const levelStep = targetLevel / (levelDuration / 16);
    let currentLevel = 0;
    
    const levelTimer = setInterval(() => {
      currentLevel += levelStep;
      if (currentLevel >= targetLevel) {
        currentLevel = targetLevel;
        clearInterval(levelTimer);
      }
      setAnimatedLevel(Math.floor(currentLevel));
    }, 16);

    return () => {
      clearInterval(pointsTimer);
      clearInterval(levelTimer);
    };
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-b from-white to-[#f0fdf9]">
      {/* Animated Hero Section */}
      <section className="relative py-24 px-6 text-center overflow-hidden isolate">
        <div className="absolute inset-0 opacity-15 pointer-events-none">
          <motion.div 
            initial={{ x: -100, y: -100 }}
            animate={{ x: 0, y: 0 }}
            transition={{ duration: 1.5 }}
            className="absolute top-20 left-10%"
          >
            <Sparkles className="h-16 w-16 text-yellow-400" />
          </motion.div>
          <motion.div 
            initial={{ x: 100, y: 100 }}
            animate={{ x: 0, y: 0 }}
            transition={{ duration: 1.5, delay: 0.3 }}
            className="absolute bottom-1/4 right-15%"
          >
            <Coins className="h-20 w-20 text-green-300" />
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
            Earn Rewards • Save the Planet
          </motion.span>
          
          <h1 className="text-5xl md:text-6xl font-bold text-gray-900 mb-6 leading-tight">
            <motion.span 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6 }}
              className="bg-gradient-to-r from-green-600 to-yellow-500 bg-clip-text text-transparent"
            >
              Rewards That Matter
            </motion.span>
          </h1>
          
          <motion.p 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.6 }}
            className="text-xl text-gray-600 mb-10 max-w-2xl mx-auto"
          >
            Turn your eco-friendly actions into exciting rewards and recognition
          </motion.p>
        </motion.div>
      </section>

      {/* User Progress Section */}
      <section className="py-12 px-6 bg-white">
        <div className="max-w-4xl mx-auto">
          <motion.div 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="bg-gradient-to-r from-green-50 to-yellow-50 rounded-3xl p-8 shadow-sm border border-green-100"
          >
            <div className="flex flex-col md:flex-row justify-between items-center gap-8">
              <div className="text-center md:text-left">
                <h2 className="text-2xl font-bold text-gray-900 mb-2">Your Eco Progress</h2>
                <p className="text-gray-600">Keep going! You're making a difference</p>
              </div>
              
              <div className="grid grid-cols-2 gap-6">
                <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 text-center">
                  <div className="text-4xl font-bold text-green-600 mb-2">
                    {animatedPoints}
                  </div>
                  <p className="text-gray-600">Points Earned</p>
                </div>
                
                <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 text-center">
                  <div className="text-4xl font-bold text-yellow-600 mb-2">
                    {animatedLevel}
                  </div>
                  <p className="text-gray-600">Level</p>
                </div>
              </div>
            </div>
            
            <div className="mt-8">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Milestones</h3>
              <div className="relative pt-4">
                <div className="absolute top-1/2 h-1.5 w-full bg-gray-200 rounded-full -translate-y-1/2"></div>
                <div 
                  className="absolute top-1/2 h-1.5 bg-gradient-to-r from-green-400 to-yellow-400 rounded-full -translate-y-1/2" 
                  style={{ width: `${(animatedPoints / 5000) * 100}%`, maxWidth: '100%' }}
                ></div>
                
                <div className="relative flex justify-between">
                  {milestones.map((milestone, index) => (
                    <div key={index} className="flex flex-col items-center">
                      <div className={`h-6 w-6 rounded-full ${animatedPoints >= milestone.points ? 'bg-yellow-500 ring-4 ring-yellow-200' : 'bg-gray-300'} mb-2 transition-all`}></div>
                      <div className="text-center">
                        <p className="text-sm font-medium text-gray-700">{milestone.points}</p>
                        <p className="text-xs text-gray-500 mt-1">{milestone.reward}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Rewards Gallery */}
      <section className="py-20 px-6 bg-gray-50">
        <div className="max-w-7xl mx-auto">
          <motion.div 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Unlock <span className="text-green-600">Exclusive</span> Rewards</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Earn points for your eco-actions and redeem these exciting rewards
            </p>
          </motion.div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {rewards.map((reward, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
                whileHover={{ y: -5 }}
                className={`bg-white rounded-2xl p-8 border-2 ${reward.status === 'unlocked' ? 'border-green-300 shadow-lg' : 'border-gray-100'} hover:shadow-xl transition-all duration-300 group relative overflow-hidden`}
              >
                {reward.status === 'unlocked' && (
                  <div className="absolute top-4 right-4 bg-green-100 text-green-800 px-3 py-1 rounded-full text-xs font-medium">
                    Unlocked!
                  </div>
                )}
                
                <div className={`flex items-center justify-center h-16 w-16 rounded-2xl mb-6 ${reward.status === 'unlocked' ? 'bg-gradient-to-br from-green-100 to-yellow-50 text-green-600' : 'bg-gray-100 text-gray-400'}`}>
                  {reward.icon}
                </div>
                
                <h3 className="text-2xl font-semibold text-gray-900 mb-2">{reward.title}</h3>
                <p className="text-gray-600 mb-4">{reward.description}</p>
                
                <div className="flex items-center justify-between mt-6">
                  <span className={`inline-flex items-center px-3 py-1 rounded-full text-sm font-medium ${reward.status === 'unlocked' ? 'bg-green-100 text-green-800' : 'bg-gray-100 text-gray-800'}`}>
                    {reward.points} pts
                  </span>
                  
                  <Button 
                    size="sm" 
                    className={reward.status === 'unlocked' ? 'bg-green-600 hover:bg-green-700' : 'bg-gray-200 text-gray-600 hover:bg-gray-300'}
                    disabled={reward.status !== 'unlocked'}
                  >
                    {reward.status === 'unlocked' ? 'Redeem Now' : 'Locked'}
                  </Button>
                </div>
                
                {reward.status === 'unlocked' && (
                  <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-green-400 to-yellow-400"></div>
                )}
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-24 px-6 bg-gradient-to-r from-green-600 to-emerald-500 text-white">
        <div className="max-w-5xl mx-auto">
          <motion.div 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl font-bold mb-4">How It <span className="text-yellow-300">Works</span></h2>
            <p className="text-xl text-green-100 max-w-3xl mx-auto">
              Simple steps to earn rewards while making the planet cleaner
            </p>
          </motion.div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5 }}
              viewport={{ once: true }}
              className="bg-white/10 backdrop-blur-sm p-8 rounded-2xl border border-white/20"
            >
              <div className="flex items-center justify-center h-12 w-12 bg-white/20 rounded-full text-white mb-6 text-xl font-bold">1</div>
              <h3 className="text-xl font-semibold mb-3">Report Waste</h3>
              <p className="text-green-100">Earn 10 points for each verified waste report</p>
            </motion.div>
            
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              viewport={{ once: true }}
              className="bg-white/10 backdrop-blur-sm p-8 rounded-2xl border border-white/20"
            >
              <div className="flex items-center justify-center h-12 w-12 bg-white/20 rounded-full text-white mb-6 text-xl font-bold">2</div>
              <h3 className="text-xl font-semibold mb-3">Collect Waste</h3>
              <p className="text-green-100">Get 25 points for each cleanup activity</p>
            </motion.div>
            
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, delay: 0.4 }}
              viewport={{ once: true }}
              className="bg-white/10 backdrop-blur-sm p-8 rounded-2xl border border-white/20"
            >
              <div className="flex items-center justify-center h-12 w-12 bg-white/20 rounded-full text-white mb-6 text-xl font-bold">3</div>
              <h3 className="text-xl font-semibold mb-3">Redeem Rewards</h3>
              <p className="text-green-100">Exchange points for exclusive rewards</p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-28 px-6 text-center bg-white">
        <div className="max-w-4xl mx-auto">
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="inline-block px-6 py-3 bg-green-100 text-green-700 rounded-full text-sm font-medium mb-8 shadow-sm"
          >
            Start Earning Today
          </motion.div>
          
          <motion.h2 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            viewport={{ once: true }}
            className="text-4xl font-bold text-gray-900 mb-6"
          >
            Ready to <span className="text-green-600">Earn While You Clean</span>?
          </motion.h2>
          
          <motion.p 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            viewport={{ once: true }}
            className="text-xl text-gray-600 mb-10 max-w-2xl mx-auto"
          >
            Join thousands of eco-conscious users turning their environmental actions into rewards.
          </motion.p>
          
          <motion.div 
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.6 }}
            viewport={{ once: true }}
            className="flex flex-col sm:flex-row gap-4 justify-center"
          >
            <Button asChild className="px-10 py-7 text-lg bg-gradient-to-r from-green-600 to-yellow-500 hover:from-green-700 hover:to-yellow-600 shadow-xl hover:shadow-2xl transition-all">
              <Link href="/report">
                Start Earning Points
              </Link>
            </Button>
            <Button variant="outline" asChild className="px-10 py-7 text-lg border-2 border-gray-300 hover:border-green-500 group">
              <Link href="/leaderboard">
                <span className="text-gray-700 group-hover:text-green-700 transition-colors">View Leaderboard</span>
              </Link>
            </Button>
          </motion.div>
        </div>
      </section>
    </div>
  );
}