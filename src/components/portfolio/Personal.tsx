//Personal.tsx
import React from "react";
import { motion } from "framer-motion";
import {
  ArrowLeft,
  Heart,
  Music,
  Camera,
  Coffee,
  Book,
  Gamepad2,
  Bike,
  Code,
  Sparkles,
  Trophy,
  Plane,
  Dumbbell,
  UtensilsCrossed,
  Palette,
} from "lucide-react";
import { useNavigate, useLocation } from "react-router-dom";
import code from "../../assets/personal/hobby-code.jpg";
import music from "../../assets/personal/hobby-music.jpg";
import food from "../../assets/personal/hobby-food.jpg";
import travel from "../../assets/personal/hobby-travel.jpg";
import game from "../../assets/personal/hobby-game.jpg";
import coffee from "../../assets/personal/hobby-coffee.jpg";
import read from "../../assets/personal/hobby-read.jpg";
import movie from "../../assets/personal/hobby-movies.jpg";


//Img
import developer from '../../assets/developer.png'

const Personal = () => {
  const navigate = useNavigate();
  const location = useLocation();

  const showBackButton = location.pathname === "/personal";

  // Your real data - Update these with your actual information
  const personalInfo = {
    name: "KALAI YARASAN . S",
    role: "Full Stack Developer",
  };

  const hobbies = [
    {
      id: 1,
      name: "Coding",
      icon: Code,
      description: "Building amazing web applications and solving problems",
      image: code,
      color: "from-blue-500 to-cyan-500",
      stats: "100+ hours",
      funFact: "I love solving problems in Coding",
    },
    {
      id: 2,
      name: "Music",
      icon: Music,
      description: "Listening to beats and playing instruments",
      image: music,
      color: "from-purple-500 to-pink-500",
      stats: "All genres",
      funFact: "Play guitar & keyboard",
    },
    {
      id: 3,
      name: "Foodie",
      icon: UtensilsCrossed,
      description: "Exploring delicious foods and trying new cuisines",
      image: food,
      color: "from-orange-500 to-red-500",
      stats: "Food lover",
      funFact: "Pizza & biryani fan 🍕🍛",
    },
    {
      id: 4,
      name: "Travel",
      icon: Plane,
      description: "Exploring new places and cultures",
      image: travel,
      color: "from-green-500 to-emerald-500",
      stats: "10+ places",
      funFact: "Beach lover",
    },
    {
      id: 5,
      name: "Gaming",
      icon: Gamepad2,
      description: "Playing video games and competitive gaming",
      image: game,
      color: "from-red-500 to-rose-500",
      stats: "Pro player",
      funFact: "BGMI & Valorant player",
    },
    {
      id: 6,
      name: "Coffee",
      icon: Coffee,
      description: "Enjoying different coffee blends",
      image: coffee,
      color: "from-amber-700 to-brown-500",
      stats: "Coffee lover",
      funFact: "Start day with coffee",
    },
    {
      id: 7,
      name: "Reading",
      icon: Book,
      description: "Books and tech articles",
      image: read,
      color: "from-indigo-500 to-blue-500",
      stats: "50+ books",
      funFact: "Reads 2hrs daily",
    },
    {
      id: 8,
      name: "Movies",
      icon: Camera,
      description: "Watching movies and enjoying storytelling",
      image: movie,
      color: "from-slate-500 to-gray-500",
      stats: "Movie buff",
      funFact: "Thriller & sci-fi fan 🎬",
    },
  ];

  // What you like/love
  const likes = [
    { emoji: "💻", item: "Building Projects" },
    { emoji: "🎵", item: "Listening to Music" },
    { emoji: "📸", item: "Traveller" },
    { emoji: "🍕", item: "Big fan of Foodie" },
    { emoji: "🎮", item: "Video Games" },
    { emoji: "🏍️", item: "Bike Riding" },
    { emoji: "🌅", item: "Sunset Views" },
    { emoji: "☕", item: "Coffee" },
    { emoji: "📚", item: "Learning New Things" },
    { emoji: "🎬", item: "Watching Movies" },
  ];

  const fadeUp = {
    hidden: { opacity: 0, y: 30 },
    show: (i: number) => ({
      opacity: 1,
      y: 0,
      transition: { duration: 0.7, delay: i * 0.1 },
    }),
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 dark:from-gray-900 dark:to-gray-800 overflow-hidden">
      {/* Hero Section Theme - Glow Orbs */}
      <div
        className="glow-orb w-[400px] h-[400px] -top-20 -left-20 fixed"
        style={{ background: "hsl(239 95% 67% / 0.4)" }}
      />
      <div
        className="glow-orb w-[500px] h-[500px] top-40 -right-40 fixed"
        style={{ background: "hsl(258 91% 67% / 0.35)" }}
      />
      <div
        className="glow-orb w-[300px] h-[300px] bottom-20 left-1/2 fixed"
        style={{ background: "hsl(280 95% 67% / 0.3)" }}
      />

      {/* Back Button - Only on this page */}
      {showBackButton && (
        <motion.button
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.4 }}
          onClick={() => navigate("/")}
          className="fixed top-24 left-4 md:left-8 z-50 inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-white/80 dark:bg-gray-800/80 backdrop-blur-md border border-primary/20 text-primary hover:bg-primary hover:text-white transition-all shadow-lg group"
          whileHover={{ scale: 1.05, x: -5 }}
          whileTap={{ scale: 0.95 }}
        >
          <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
          <span className="text-sm font-medium">Back to Home</span>
        </motion.button>
      )}

      <div className="relative max-w-7xl mx-auto pt-28 pb-12 px-4">
        {/* Header Section */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          {/* Animated Avatar */}
          <motion.div
            initial={{ scale: 0, rotate: -180 }}
            animate={{ scale: 1, rotate: 0 }}
            transition={{ duration: 0.8, type: "spring" }}
            className="relative w-32 h-32 mx-auto mb-6"
          >
            <div className="absolute inset-0 rounded-full bg-gradient-to-r from-primary to-primary/60 animate-pulse-glow" />
            <div className="absolute inset-[3px] rounded-full bg-white dark:bg-gray-800 flex items-center justify-center overflow-hidden">
              {/* Replace with your image */}
              <div className="w-full h-full bg-gradient-to-br from-primary/20 to-primary/5 flex items-center justify-center">
                <span className="text-4xl font-bold text-primary">KY</span>
                {/* <img src={developer}/> */}
              </div>
            </div>
            <motion.div
              className="absolute -bottom-2 -right-2 w-8 h-8 rounded-full bg-primary flex items-center justify-center shadow-lg"
              animate={{ rotate: [0, 360] }}
              transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
            >
              <Heart className="w-4 h-4 text-white" />
            </motion.div>
          </motion.div>

          <motion.h1
            custom={0}
            variants={fadeUp}
            initial="hidden"
            animate="show"
            className="text-4xl md:text-6xl font-extrabold gradient-text mb-3"
          >
            {personalInfo.name}
          </motion.h1>
          <motion.p
            custom={1}
            variants={fadeUp}
            initial="hidden"
            animate="show"
            className="text-primary font-semibold text-lg mb-2"
          >
            {personalInfo.role}
          </motion.p>

          {/* Quote badges */}
          <motion.div
            custom={2}
            variants={fadeUp}
            initial="hidden"
            animate="show"
            className="flex flex-wrap justify-center gap-3 mt-4"
          >
            {[
              "Code. Create. Innovate.",
              "Keep learning, keep growing",
              "Passion drives perfection",
            ].map((quote, idx) => (
              <motion.span
                key={idx}
                className="pill-badge"
                whileHover={{ scale: 1.05, y: -2 }}
              >
                {quote}
              </motion.span>
            ))}
          </motion.div>
        </motion.div>

        {/* What I Love Section - Glass Card */}
        <motion.div
          custom={3}
          variants={fadeUp}
          initial="hidden"
          animate="show"
          className="mb-12"
        >
          <div className="glass-card rounded-3xl p-8">
            <div className="flex items-center justify-center gap-3 mb-6">
              <Heart className="w-8 h-8 text-primary fill-primary/20 animate-pulse" />
              <h2 className="text-2xl md:text-3xl font-bold text-gray-800 dark:text-white">
                What I Love
              </h2>
              <Sparkles className="w-8 h-8 text-primary" />
            </div>

            <div className="flex flex-wrap justify-center gap-3">
              {likes.map((like, idx) => (
                <motion.span
                  key={idx}
                  initial={{ opacity: 0, scale: 0 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: idx * 0.03 }}
                  whileHover={{ scale: 1.1, y: -5, rotate: [0, -5, 5, 0] }}
                  className="inline-flex items-center gap-2 px-5 py-2.5 bg-white dark:bg-gray-800 rounded-full shadow-md hover:shadow-xl transition-all cursor-pointer border border-primary/20"
                >
                  <span className="text-xl">{like.emoji}</span>
                  <span className="text-gray-700 dark:text-gray-300 font-medium">
                    {like.item}
                  </span>
                </motion.span>
              ))}
            </div>
          </div>
        </motion.div>

        {/* My Hobbies & Passions - Enhanced Cards with Super Animations */}
        <motion.div
          custom={4}
          variants={fadeUp}
          initial="hidden"
          animate="show"
        >
          <div className="text-center mb-8">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-800 dark:text-white mb-3">
              My Hobbies & Passions
            </h2>
            <p className="text-gray-600 dark:text-gray-400">
              Things that make me happy and keep me inspired
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {hobbies.map((hobby, idx) => (
              <motion.div
                key={hobby.id}
                initial={{ opacity: 0, y: 50 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  delay: idx * 0.1,
                  type: "spring",
                  stiffness: 100,
                }}
                whileHover={{
                  y: -12,
                  scale: 1.02,
                  transition: { duration: 0.3 },
                }}
                className="group cursor-pointer"
              >
                <div className="relative h-full rounded-2xl bg-white dark:bg-gray-800 shadow-lg overflow-hidden">
                  {/* Animated Gradient Border Effect */}
                  <div
                    className={`absolute inset-0 bg-gradient-to-r ${hobby.color} opacity-0 group-hover:opacity-100 transition-opacity duration-500`}
                    style={{
                      padding: "2px",
                      borderRadius: "1rem",
                      mask: "linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)",
                      WebkitMask:
                        "linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)",
                      WebkitMaskComposite: "xor",
                      maskComposite: "exclude",
                    }}
                  />

                  {/* Image Container with Zoom Effect */}
                  <div className="relative h-48 overflow-hidden">
                    <motion.img
                      src={hobby.image}
                      alt={hobby.name}
                      className="w-full h-full object-cover"
                      whileHover={{ scale: 1.15 }}
                      transition={{ duration: 0.5 }}
                    />
                    <div
                      className={`absolute inset-0 bg-gradient-to-t ${hobby.color} opacity-70 mix-blend-multiply`}
                    />

                    {/* Icon Overlay */}
                    <motion.div
                      className="absolute top-3 right-3 w-12 h-12 rounded-full bg-white/20 backdrop-blur-md flex items-center justify-center"
                      whileHover={{ rotate: 360, scale: 1.1 }}
                      transition={{ duration: 0.5 }}
                    >
                      <hobby.icon className="w-6 h-6 text-white" />
                    </motion.div>

                    {/* Title Overlay */}
                    <motion.div
                      className="absolute bottom-3 left-3 right-3"
                      initial={{ y: 20, opacity: 0 }}
                      animate={{ y: 0, opacity: 1 }}
                      transition={{ delay: idx * 0.1 }}
                    >
                      <h3 className="text-2xl font-bold text-white drop-shadow-lg">
                        {hobby.name}
                      </h3>
                    </motion.div>
                  </div>

                  {/* Content */}
                  <div className="p-4">
                    <motion.p
                      className="text-gray-600 dark:text-gray-400 text-sm leading-relaxed mb-3"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      transition={{ delay: idx * 0.1 + 0.2 }}
                    >
                      {hobby.description}
                    </motion.p>

                    {/* Stats Badge */}
                    <motion.div
                      className="flex justify-between items-center"
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: idx * 0.1 + 0.3 }}
                    >
                      <span
                        className={`inline-block px-3 py-1 rounded-full bg-gradient-to-r ${hobby.color} text-white text-xs font-semibold`}
                      >
                        {hobby.stats}
                      </span>

                      {/* Fun Fact Icon on Hover */}
                      <motion.div
                        className="relative group/fact"
                        whileHover={{ scale: 1.1 }}
                      >
                        <div className="w-6 h-6 rounded-full bg-primary/10 flex items-center justify-center cursor-help">
                          <span className="text-xs">💡</span>
                        </div>
                        <div className="absolute bottom-full right-0 mb-2 px-2 py-1 bg-gray-900 text-white text-xs rounded opacity-0 group-hover/fact:opacity-100 transition-opacity pointer-events-none whitespace-nowrap">
                          {hobby.funFact}
                        </div>
                      </motion.div>
                    </motion.div>
                  </div>

                  {/* Hover Overlay Effect */}
                  <div
                    className={`absolute inset-0 bg-gradient-to-t ${hobby.color} opacity-0 group-hover:opacity-10 transition-opacity duration-300 pointer-events-none`}
                  />

                  {/* Shine Effect on Hover */}
                  <motion.div
                    className="absolute -inset-full top-0 left-0 w-full h-full bg-gradient-to-r from-transparent via-white/20 to-transparent -skew-x-12"
                    initial={{ left: "-100%" }}
                    whileHover={{ left: "100%" }}
                    transition={{ duration: 0.6 }}
                  />
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Personal Motto Section - Enhanced */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mt-16 mb-8"
        >
          <div className="glass-card rounded-3xl p-10 max-w-4xl mx-auto text-center relative overflow-hidden">
            {/* Floating particles */}
            <motion.div
              className="absolute top-0 left-0 w-32 h-32 bg-primary/10 rounded-full blur-3xl"
              animate={{ x: [0, 100, 0], y: [0, 50, 0] }}
              transition={{ duration: 10, repeat: Infinity }}
            />
            <motion.div
              className="absolute bottom-0 right-0 w-32 h-32 bg-accent/10 rounded-full blur-3xl"
              animate={{ x: [0, -100, 0], y: [0, -50, 0] }}
              transition={{ duration: 8, repeat: Infinity }}
            />

            <div className="relative z-10">
              <motion.div
                animate={{
                  rotate: [0, 10, -10, 0],
                  scale: [1, 1.1, 0.9, 1],
                }}
                transition={{ duration: 3, repeat: Infinity }}
                className="w-20 h-20 mx-auto mb-6 rounded-full bg-gradient-primary flex items-center justify-center"
              >
                <Heart className="w-10 h-10 text-white fill-white/30" />
              </motion.div>
              <motion.p
                className="text-2xl md:text-3xl font-bold text-gray-800 dark:text-white italic mb-4"
                whileHover={{ scale: 1.02 }}
              >
                "Do what you love, love what you do"
              </motion.p>
              <p className="text-gray-600 dark:text-gray-400">
                Living life with passion, purpose, and a lot of code ✨
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default Personal;
