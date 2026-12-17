"use client"

import type React from "react"

import { useState, useEffect } from "react"
import { motion, useScroll, useTransform, AnimatePresence } from "framer-motion"
import {
  Play,
  Pause,
  RotateCcw,
  Trophy,
  Heart,
  Coins,
  Settings,
  Volume2,
  VolumeX,
  Github,
  Linkedin,
  Mail,
  Phone,
  ExternalLink,
  MessageSquare,
  Zap,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import Image from "next/image"

export default function Racing3DPortfolio() {
  const [gameState, setGameState] = useState<"menu" | "playing" | "paused" | "completed">("menu")
  const [currentTrack, setCurrentTrack] = useState(0)
  const [playerStats, setPlayerStats] = useState({
    health: 100,
    speed: 0,
    coins: 0,
    level: 1,
    achievements: [] as string[],
  })
  const [soundEnabled, setSoundEnabled] = useState(true)
  const [showAchievement, setShowAchievement] = useState<string | null>(null)
  const { scrollYProgress } = useScroll()
  const carPosition = useTransform(scrollYProgress, [0, 1], [0, 100])

  const racingTracks = [
    {
      id: "start",
      title: "🏁 STARTING GRID",
      subtitle: "Meet Disha - The Developer Racer",
      bgColor: "linear-gradient(135deg, #00C9FF 0%, #92FE9D 100%)",
      trackColor: "#FFD700",
      car: "🏎️",
      barriers: true,
    },
    {
      id: "projects",
      title: "🚗 PROJECT SPEEDWAY",
      subtitle: "Race through my coding projects",
      bgColor: "linear-gradient(135deg, #FF6B6B 0%, #FFE66D 100%)",
      trackColor: "#FF4757",
      car: "🏎️",
      barriers: true,
    },
    {
      id: "skills",
      title: "⚡ SKILL CIRCUIT",
      subtitle: "Master the technical tracks",
      bgColor: "linear-gradient(135deg, #4ECDC4 0%, #44A08D 100%)",
      trackColor: "#2ED573",
      car: "🚙",
      barriers: true,
    },
    {
      id: "education",
      title: "🎓 LEARNING LOOP",
      subtitle: "Educational achievements track",
      bgColor: "linear-gradient(135deg, #A8EDEA 0%, #FED6E3 100%)",
      trackColor: "#5352ED",
      car: "🚐",
      barriers: true,
    },
    {
      id: "contact",
      title: "🏆 VICTORY LAP",
      subtitle: "Connect and win the race!",
      bgColor: "linear-gradient(135deg, #FFD700 0%, #FF6B35 100%)",
      trackColor: "#FF3838",
      car: "🏎️",
      barriers: true,
    },
  ]

  const achievements = [
    { id: "start_race", title: "🏁 Race Started!", description: "Welcome to the track!" },
    { id: "project_racer", title: "🚗 Project Racer", description: "Explored all projects" },
    { id: "skill_master", title: "⚡ Skill Master", description: "Mastered all skills" },
    { id: "education_champion", title: "🎓 Education Champion", description: "Completed learning track" },
    { id: "victory_winner", title: "🏆 Victory Winner", description: "Finished the race!" },
  ]

  const unlockAchievement = (achievementId: string) => {
    if (!playerStats.achievements.includes(achievementId)) {
      const achievement = achievements.find((a) => a.id === achievementId)
      if (achievement) {
        setPlayerStats((prev) => ({
          ...prev,
          achievements: [...prev.achievements, achievementId],
          speed: prev.speed + 20,
          coins: prev.coins + 100,
        }))
        setShowAchievement(achievement.title)
        setTimeout(() => setShowAchievement(null), 3000)
      }
    }
  }

  const startRace = () => {
    setGameState("playing")
    setCurrentTrack(0)
    unlockAchievement("start_race")
  }

  const nextTrack = () => {
    if (currentTrack < racingTracks.length - 1) {
      setCurrentTrack(currentTrack + 1)
      setPlayerStats((prev) => ({
        ...prev,
        speed: prev.speed + 25,
        coins: prev.coins + 150,
      }))
    } else {
      setGameState("completed")
      unlockAchievement("victory_winner")
    }
  }

  // Animated Disha Character Component
  const AnimatedDisha = ({ className = "", size = "w-40 h-40" }: { className?: string; size?: string }) => (
    <motion.div
      className={`${size} relative ${className}`}
      animate={{
        y: [0, -10, 0],
        rotate: [0, 2, -2, 0],
      }}
      transition={{
        duration: 4,
        repeat: Number.POSITIVE_INFINITY,
        ease: "easeInOut",
      }}
    >
      <div className="relative w-full h-full rounded-full overflow-hidden border-4 border-yellow-400 shadow-2xl">
        <Image
          src="/disha-photo.jpg"
          alt="Disha Soni"
          fill
          className="object-cover"
          style={{ objectPosition: "center" }}
        />
        {/* Animated glow effect */}
        <motion.div
          className="absolute inset-0 rounded-full"
          animate={{
            boxShadow: [
              "0 0 20px rgba(255, 215, 0, 0.5)",
              "0 0 40px rgba(255, 215, 0, 0.8)",
              "0 0 20px rgba(255, 215, 0, 0.5)",
            ],
          }}
          transition={{
            duration: 2,
            repeat: Number.POSITIVE_INFINITY,
            ease: "easeInOut",
          }}
        />
      </div>
      {/* Floating sparkles around Disha */}
      {[...Array(6)].map((_, i) => (
        <motion.div
          key={i}
          className="absolute w-2 h-2 bg-yellow-400 rounded-full"
          style={{
            left: `${20 + Math.cos((i * Math.PI) / 3) * 60}%`,
            top: `${20 + Math.sin((i * Math.PI) / 3) * 60}%`,
          }}
          animate={{
            scale: [0, 1, 0],
            opacity: [0, 1, 0],
          }}
          transition={{
            duration: 2,
            repeat: Number.POSITIVE_INFINITY,
            delay: i * 0.3,
          }}
        />
      ))}
    </motion.div>
  )

  // 3D Racing Track Component
  const Racing3DTrack = ({
    children,
    trackColor,
    barriers = true,
  }: { children: React.ReactNode; trackColor: string; barriers?: boolean }) => (
    <div className="relative min-h-screen overflow-hidden">
      {/* Sophisticated track surface */}
      <div
        className="absolute inset-0 opacity-20"
        style={{
          background: `linear-gradient(90deg, transparent 0%, ${trackColor}40 20%, ${trackColor}40 80%, transparent 100%)`,
          transform: "perspective(1000px) rotateX(60deg)",
        }}
      />

      {/* Neon center line */}
      <div className="absolute left-1/2 top-0 w-1 h-full transform -translate-x-1/2 opacity-60">
        {[...Array(30)].map((_, i) => (
          <motion.div
            key={i}
            className="w-full h-12 bg-gradient-to-b from-amber-400 to-transparent mb-8 rounded-full"
            animate={{ y: [0, 150], opacity: [1, 0] }}
            transition={{
              duration: 3,
              repeat: Number.POSITIVE_INFINITY,
              ease: "linear",
              delay: i * 0.2,
            }}
          />
        ))}
      </div>

      {/* Sophisticated barriers */}
      {barriers && (
        <div className="absolute inset-0 pointer-events-none overflow-hidden">
          {[...Array(15)].map((_, i) => (
            <motion.div
              key={`barrier-${i}`}
              className="absolute w-1 h-20 bg-gradient-to-b from-amber-400/60 to-orange-400/60 shadow-lg"
              style={{
                left: `${5 + (i % 2) * 90}%`,
                top: `${i * 6}%`,
                transform: "perspective(500px) rotateY(45deg)",
                filter: "blur(0.5px)",
              }}
              animate={{
                opacity: [0.6, 1, 0.6],
                scale: [1, 1.1, 1],
              }}
              transition={{
                duration: 2,
                repeat: Number.POSITIVE_INFINITY,
                delay: i * 0.1,
              }}
            />
          ))}
        </div>
      )}

      {children}
    </div>
  )

  const GameStartMenu = () => (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="min-h-screen relative overflow-hidden"
      style={{
        background:
          "linear-gradient(135deg, #8B4513 0%, #D2691E 20%, #F4A460 40%, #DEB887 60%, #F5DEB3 80%, #FFF8DC 100%)",
      }}
    >
      {/* Sophisticated 3D racing elements */}
      <div className="absolute inset-0">
        {/* Neon racing lines */}
        {[...Array(6)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute h-px bg-gradient-to-r from-transparent via-amber-400 to-transparent opacity-60"
            style={{
              width: "100%",
              top: `${20 + i * 15}%`,
              left: 0,
            }}
            animate={{
              x: ["-100%", "100%"],
              opacity: [0, 0.8, 0],
            }}
            transition={{
              duration: 4 + i * 0.5,
              repeat: Number.POSITIVE_INFINITY,
              ease: "linear",
              delay: i * 0.8,
            }}
          />
        ))}

        {/* Floating geometric shapes */}
        {[...Array(8)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-2 h-2 bg-gradient-to-r from-amber-400 to-orange-400 rounded-full opacity-40"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
            }}
            animate={{
              y: [0, -100, 0],
              x: [0, Math.random() * 50 - 25, 0],
              scale: [1, 1.5, 1],
              opacity: [0.4, 0.8, 0.4],
            }}
            transition={{
              duration: 8 + Math.random() * 4,
              repeat: Number.POSITIVE_INFINITY,
              ease: "easeInOut",
              delay: Math.random() * 4,
            }}
          />
        ))}
      </div>

      <div className="relative z-20 min-h-screen flex items-center justify-center px-6">
        <div className="text-center max-w-6xl mx-auto">
          <motion.div
            initial={{ scale: 0, rotate: -180 }}
            animate={{ scale: 1, rotate: 0 }}
            transition={{ duration: 2, type: "spring", bounce: 0.3 }}
          >
            {/* Main character display */}
            <div className="flex justify-center items-center mb-8">
              <AnimatedDisha size="w-48 h-48" />
            </div>

            <h1
              className="text-7xl md:text-8xl font-bold mb-8 bg-gradient-to-r from-amber-200 via-yellow-200 to-orange-200 bg-clip-text text-transparent drop-shadow-2xl"
              style={{
                textShadow: "0 0 30px rgba(245, 158, 11, 0.5)",
                fontFamily: "system-ui, -apple-system, sans-serif",
                fontWeight: 900,
              }}
            >
              DISHA SONI
            </h1>
            <h2
              className="text-4xl md:text-5xl font-bold mb-8 bg-gradient-to-r from-amber-400 via-yellow-400 to-orange-400 bg-clip-text text-transparent"
              style={{
                fontFamily: "system-ui, -apple-system, sans-serif",
                fontWeight: 700,
              }}
            >
              RACING PORTFOLIO
            </h2>
            <p className="text-xl text-gray-300 mb-6 font-medium">Computer Science Student • AI & Web Developer</p>
            <p className="text-lg text-gray-400 mb-16 font-light">
              Experience the journey through cutting-edge technology
            </p>
          </motion.div>

          <motion.div
            initial={{ y: 100, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 1.2, type: "spring" }}
            className="space-y-8"
          >
            <Button
              size="lg"
              onClick={startRace}
              className="bg-gradient-to-r from-cyan-500 via-purple-500 to-pink-500 hover:from-cyan-600 hover:via-purple-600 hover:to-pink-600 text-white font-bold py-6 px-16 rounded-xl text-xl transform hover:scale-105 transition-all duration-300 shadow-2xl border border-white/20 backdrop-blur-sm"
              style={{ fontFamily: "system-ui, -apple-system, sans-serif" }}
            >
              <Play className="w-6 h-6 mr-3" />
              START EXPERIENCE
            </Button>

            <div className="flex justify-center gap-6">
              <Button
                variant="outline"
                size="lg"
                className="border-2 border-cyan-400/50 text-cyan-300 hover:bg-cyan-400/10 hover:text-cyan-200 bg-transparent backdrop-blur-sm font-medium py-4 px-8 rounded-xl text-lg transition-all duration-300"
              >
                <Settings className="w-5 h-5 mr-2" />
                Settings
              </Button>
              <Button
                variant="outline"
                size="lg"
                className="border-2 border-purple-400/50 text-purple-300 hover:bg-purple-400/10 hover:text-purple-200 bg-transparent backdrop-blur-sm font-medium py-4 px-8 rounded-xl text-lg transition-all duration-300"
              >
                <Trophy className="w-5 h-5 mr-2" />
                Achievements
              </Button>
            </div>
          </motion.div>
        </div>
      </div>
    </motion.div>
  )

  const RacingHUD = () => (
    <div className="fixed top-0 left-0 right-0 z-50 bg-gradient-to-r from-amber-600/95 to-orange-600/95 backdrop-blur-sm border-b-4 border-yellow-400 p-6 shadow-2xl">
      <div className="flex items-center justify-between max-w-7xl mx-auto">
        <div className="flex items-center gap-10">
          {/* Disha in HUD */}
          <AnimatedDisha size="w-16 h-16" />

          {/* Health/Energy */}
          <div className="flex items-center gap-4">
            <Heart className="w-8 h-8 text-red-400" />
            <div className="w-48 h-6 bg-red-900 rounded-full overflow-hidden border-3 border-white shadow-lg">
              <motion.div
                className="h-full bg-gradient-to-r from-red-400 via-pink-400 to-red-400"
                initial={{ width: 0 }}
                animate={{ width: `${playerStats.health}%` }}
                transition={{ duration: 0.5 }}
              />
            </div>
            <span className="text-white text-xl font-black">{playerStats.health}</span>
          </div>

          {/* Speed */}
          <div className="flex items-center gap-4">
            <Zap className="w-8 h-8 text-yellow-400" />
            <div className="w-48 h-6 bg-yellow-900 rounded-full overflow-hidden border-3 border-white shadow-lg">
              <motion.div
                className="h-full bg-gradient-to-r from-yellow-400 via-orange-400 to-yellow-400"
                initial={{ width: 0 }}
                animate={{ width: `${Math.min(playerStats.speed, 100)}%` }}
                transition={{ duration: 0.5 }}
              />
            </div>
            <span className="text-white text-xl font-black">{playerStats.speed} KM/H</span>
          </div>

          {/* Coins */}
          <div className="flex items-center gap-4">
            <Coins className="w-8 h-8 text-yellow-300" />
            <span className="text-yellow-300 font-black text-2xl">{playerStats.coins}</span>
          </div>
        </div>

        <div className="flex items-center gap-6">
          <Button
            variant="outline"
            size="lg"
            onClick={() => setSoundEnabled(!soundEnabled)}
            className="border-3 border-white text-white hover:bg-white hover:text-blue-600 bg-transparent font-bold"
          >
            {soundEnabled ? <Volume2 className="w-6 h-6" /> : <VolumeX className="w-6 h-6" />}
          </Button>
          <Button
            variant="outline"
            size="lg"
            onClick={() => setGameState("paused")}
            className="border-3 border-white text-white hover:bg-white hover:text-blue-600 bg-transparent font-bold"
          >
            <Pause className="w-6 h-6" />
          </Button>
        </div>
      </div>
    </div>
  )

  const TrackIntro = ({ track }: { track: (typeof racingTracks)[0] }) => (
    <motion.div
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 1.2 }}
      className="min-h-screen relative overflow-hidden"
      style={{ background: track.bgColor }}
    >
      <Racing3DTrack trackColor={track.trackColor} barriers={track.barriers}>
        <div className="relative z-30 min-h-screen flex items-center justify-center px-6">
          <div className="text-center max-w-5xl mx-auto">
            <motion.div
              initial={{ y: -150, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.3, type: "spring" }}
            >
              <div className="flex justify-center items-center mb-8">
                <AnimatedDisha size="w-32 h-32" />
              </div>
              <div className="text-9xl mb-12 drop-shadow-2xl">{track.car}</div>
              <h1
                className="text-7xl md:text-8xl font-black mb-8 text-white drop-shadow-2xl"
                style={{
                  textShadow: "6px 6px 12px rgba(0,0,0,0.8)",
                  fontFamily: "Impact, Arial Black, sans-serif",
                }}
              >
                {track.title}
              </h1>
              <p className="text-3xl text-white/95 mb-16 drop-shadow-lg font-bold">{track.subtitle}</p>
            </motion.div>

            <motion.div
              initial={{ y: 150, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.6, type: "spring" }}
            >
              <Button
                size="lg"
                onClick={nextTrack}
                className="bg-white/20 hover:bg-white/30 text-white font-black py-8 px-20 rounded-full text-3xl backdrop-blur-sm border-4 border-white transform hover:scale-110 transition-all duration-300 shadow-2xl"
                style={{ fontFamily: "Impact, Arial Black, sans-serif" }}
              >
                🏁 ENTER TRACK!
              </Button>
            </motion.div>
          </div>
        </div>
      </Racing3DTrack>
    </motion.div>
  )

  const ProjectSpeedway = () => {
    const projects = [
      {
        title: "FitBuddy Voice Assistant",
        description: "AI-powered fitness companion with voice interaction capabilities",
        tech: ["Python", "Streamlit", "NLP", "Speech Recognition"],
        features: ["🎤 Voice Commands", "💪 Workout Planning", "📊 Progress Tracking"],
        difficulty: "EXPERT LEVEL",
        reward: "1000 COINS",
        car: "🏎️",
        color: "from-red-500 to-orange-500",
      },
      {
        title: "AI Skincare Analyzer",
        description: "Real-time skin analysis with ML-powered recommendations",
        tech: ["OpenCV", "TensorFlow", "Python", "Computer Vision"],
        features: ["📸 Real-time Analysis", "🌿 Natural Remedies", "📈 Progress Tracking"],
        difficulty: "MASTER LEVEL",
        reward: "1500 COINS",
        car: "🚗",
        color: "from-blue-500 to-purple-500",
      },
    ]

    useEffect(() => {
      unlockAchievement("project_racer")
    }, [])

    return (
      <div
        className="min-h-screen relative overflow-hidden"
        style={{
          background:
            "linear-gradient(135deg, #8B4513 0%, #D2691E 20%, #F4A460 40%, #DEB887 60%, #F5DEB3 80%, #FFF8DC 100%)",
        }}
      >
        <Racing3DTrack trackColor="#06b6d4" barriers={true}>
          <div className="relative z-30 pt-32 pb-16 px-6">
            <div className="max-w-7xl mx-auto">
              <motion.div initial={{ opacity: 0, y: 50 }} animate={{ opacity: 1, y: 0 }} className="text-center mb-20">
                <div className="flex justify-center items-center mb-8">
                  <AnimatedDisha size="w-32 h-32" />
                </div>
                <h2
                  className="text-7xl font-black mb-8 text-white drop-shadow-2xl"
                  style={{
                    textShadow: "6px 6px 12px rgba(0,0,0,0.8)",
                    fontFamily: "Impact, Arial Black, sans-serif",
                  }}
                >
                  🚗 PROJECT SPEEDWAY
                </h2>
                <p className="text-3xl text-white/95 drop-shadow-lg font-bold">
                  Race through these high-speed coding projects!
                </p>
              </motion.div>

              <div className="grid md:grid-cols-2 gap-16">
                {projects.map((project, index) => (
                  <motion.div
                    key={project.title}
                    initial={{ opacity: 0, x: index % 2 === 0 ? -300 : 300 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.4, type: "spring", bounce: 0.4 }}
                    whileHover={{ scale: 1.05, rotateY: 10 }}
                    className="perspective-1000 relative"
                  >
                    <Card className="bg-gradient-to-br from-white/95 to-white/80 border-4 border-yellow-400 hover:border-cyan-400 transition-all duration-300 backdrop-blur-sm relative overflow-hidden shadow-2xl">
                      <div className="absolute top-6 right-6 text-6xl">{project.car}</div>
                      <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-yellow-400/20 to-orange-400/20 rounded-bl-full"></div>

                      <CardContent className="p-10">
                        <div className="flex items-center justify-between mb-8">
                          <h3 className="text-4xl font-black text-red-600">{project.title}</h3>
                          <Badge
                            className={`bg-gradient-to-r ${project.color} text-white text-lg px-6 py-3 font-black shadow-lg`}
                          >
                            {project.difficulty}
                          </Badge>
                        </div>

                        <p className="text-gray-700 mb-8 text-xl font-semibold">{project.description}</p>

                        <div className="mb-8">
                          <h4 className="text-orange-600 font-black mb-4 text-2xl">🛠️ Tech Stack:</h4>
                          <div className="flex flex-wrap gap-4">
                            {project.tech.map((tech) => (
                              <Badge
                                key={tech}
                                className="bg-blue-500 text-white text-lg px-4 py-2 font-bold shadow-md"
                              >
                                {tech}
                              </Badge>
                            ))}
                          </div>
                        </div>

                        <div className="mb-8">
                          <h4 className="text-green-600 font-black mb-4 text-2xl">⚡ Features:</h4>
                          <ul className="text-gray-700 space-y-3">
                            {project.features.map((feature) => (
                              <li key={feature} className="flex items-center gap-4 text-lg font-semibold">
                                <span className="w-4 h-4 bg-green-500 rounded-full shadow-md"></span>
                                {feature}
                              </li>
                            ))}
                          </ul>
                        </div>

                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-3 text-yellow-600">
                            <Coins className="w-6 h-6" />
                            <span className="font-black text-2xl">{project.reward}</span>
                          </div>
                          <div className="flex gap-4">
                            <Button
                              className="bg-green-500 hover:bg-green-600 text-white font-bold py-3 px-6 text-lg shadow-lg"
                              onClick={() => window.open("https://github.com/disha689", "_blank")}
                            >
                              <Github className="w-5 h-5 mr-2" />
                              CODE
                            </Button>
                            <Button
                              className="bg-blue-500 hover:bg-blue-600 text-white font-bold py-3 px-6 text-lg shadow-lg"
                              onClick={() =>
                                window.open(
                                  "https://www.linkedin.com/posts/disha-soni-a5219330b_fitbuddy-voice-assistant-fitbuddy-is-an-ai-powered-activity-7342951323627085824-ONJ0?utm_source=share&utm_medium=member_desktop&rcm=ACoAAE7e7x4BuTFQpE22_0FMPZ9CZOUS7iryfHI",
                                  "_blank",
                                )
                              }
                            >
                              <ExternalLink className="w-5 h-5 mr-2" />
                              DEMO
                            </Button>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  </motion.div>
                ))}
              </div>

              <motion.div
                initial={{ opacity: 0, y: 50 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 1.2 }}
                className="text-center mt-20"
              >
                <Button
                  size="lg"
                  onClick={nextTrack}
                  className="bg-gradient-to-r from-yellow-400 via-orange-500 to-red-500 hover:from-yellow-500 hover:via-orange-600 hover:to-red-600 text-white font-black py-8 px-20 rounded-full text-3xl border-4 border-white transform hover:scale-110 transition-all duration-300 shadow-2xl"
                  style={{ fontFamily: "Impact, Arial Black, sans-serif" }}
                >
                  🏎️ NEXT TRACK!
                </Button>
              </motion.div>
            </div>
          </div>
        </Racing3DTrack>
      </div>
    )
  }

  const SkillCircuit = () => {
    const skillCategories = [
      {
        title: "🚀 SPEED SKILLS",
        subtitle: "Programming Languages",
        skills: ["Python", "C++", "HTML/CSS", "JavaScript", "TypeScript"],
        color: "from-blue-400 via-cyan-400 to-blue-400",
        car: "🏎️",
        bgColor: "from-blue-500/20 to-cyan-500/20",
      },
      {
        title: "⚡ TURBO TOOLS",
        subtitle: "Frameworks & Platforms",
        skills: ["Docker", "DevOps", "Streamlit", "Git", "MongoDB", "Oracle"],
        color: "from-purple-400 via-pink-400 to-purple-400",
        car: "🚗",
        bgColor: "from-purple-500/20 to-pink-500/20",
      },
      {
        title: "🔥 NITRO POWERS",
        subtitle: "Soft Skills",
        skills: ["Communication", "Problem-Solving", "Team Leadership", "Creative Thinking"],
        color: "from-green-400 via-teal-400 to-green-400",
        car: "🚙",
        bgColor: "from-green-500/20 to-teal-500/20",
      },
    ]

    useEffect(() => {
      unlockAchievement("skill_master")
    }, [])

    return (
      <div
        className="min-h-screen relative overflow-hidden"
        style={{
          background:
            "linear-gradient(135deg, #8B4513 0%, #D2691E 20%, #F4A460 40%, #DEB887 60%, #F5DEB3 80%, #FFF8DC 100%)",
        }}
      >
        <Racing3DTrack trackColor="#8b5cf6" barriers={true}>
          <div className="relative z-30 pt-32 pb-16 px-6">
            <div className="max-w-7xl mx-auto">
              <motion.div initial={{ opacity: 0, y: 50 }} animate={{ opacity: 1, y: 0 }} className="text-center mb-20">
                <div className="flex justify-center items-center mb-8">
                  <AnimatedDisha size="w-32 h-32" />
                </div>
                <h2
                  className="text-7xl font-black mb-8 text-white drop-shadow-2xl"
                  style={{
                    textShadow: "6px 6px 12px rgba(0,0,0,0.8)",
                    fontFamily: "Impact, Arial Black, sans-serif",
                  }}
                >
                  ⚡ SKILL CIRCUIT
                </h2>
                <p className="text-3xl text-white/95 drop-shadow-lg font-bold">
                  Master these racing skills to dominate every track!
                </p>
              </motion.div>

              <div className="grid md:grid-cols-3 gap-12">
                {skillCategories.map((category, index) => (
                  <motion.div
                    key={category.title}
                    initial={{ opacity: 0, y: 150 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.3, type: "spring", bounce: 0.4 }}
                    whileHover={{ scale: 1.05, rotateY: 10 }}
                    className="perspective-1000 relative"
                  >
                    <Card
                      className={`bg-gradient-to-br ${category.color} border-4 border-white text-white h-full relative overflow-hidden shadow-2xl`}
                    >
                      <div className="absolute top-6 right-6 text-6xl">{category.car}</div>
                      <div
                        className={`absolute top-0 right-0 w-32 h-32 bg-gradient-to-br ${category.bgColor} rounded-bl-full`}
                      ></div>

                      <CardContent className="p-10">
                        <div className="text-center mb-10">
                          <h3
                            className="text-3xl font-black mb-4"
                            style={{ fontFamily: "Impact, Arial Black, sans-serif" }}
                          >
                            {category.title}
                          </h3>
                          <p className="text-white/90 text-xl font-bold">{category.subtitle}</p>
                        </div>

                        <div className="space-y-5">
                          {category.skills.map((skill, skillIndex) => (
                            <motion.div
                              key={skill}
                              initial={{ opacity: 0, x: -100 }}
                              animate={{ opacity: 1, x: 0 }}
                              transition={{ delay: index * 0.3 + skillIndex * 0.1 }}
                              className="flex items-center gap-5 p-5 rounded-2xl bg-white/20 backdrop-blur-sm hover:bg-white/30 transition-all duration-300 shadow-lg"
                              whileHover={{ x: 15, scale: 1.02 }}
                            >
                              <div className="w-5 h-5 bg-white rounded-full shadow-md"></div>
                              <span className="font-black text-xl">{skill}</span>
                              <div className="ml-auto">
                                <Badge className="bg-white/30 text-white border-white/50 font-black px-4 py-2">
                                  MAX
                                </Badge>
                              </div>
                            </motion.div>
                          ))}
                        </div>
                      </CardContent>
                    </Card>
                  </motion.div>
                ))}
              </div>

              <motion.div
                initial={{ opacity: 0, y: 50 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 1.5 }}
                className="text-center mt-20"
              >
                <Button
                  size="lg"
                  onClick={nextTrack}
                  className="bg-gradient-to-r from-teal-400 via-green-500 to-emerald-500 hover:from-teal-500 hover:via-green-600 hover:to-emerald-600 text-white font-black py-8 px-20 rounded-full text-3xl border-4 border-white transform hover:scale-110 transition-all duration-300 shadow-2xl"
                  style={{ fontFamily: "Impact, Arial Black, sans-serif" }}
                >
                  🏁 SPEED BOOST!
                </Button>
              </motion.div>
            </div>
          </div>
        </Racing3DTrack>
      </div>
    )
  }

  const LearningLoop = () => {
    useEffect(() => {
      unlockAchievement("education_champion")
    }, [])

    return (
      <div
        className="min-h-screen relative overflow-hidden"
        style={{
          background:
            "linear-gradient(135deg, #8B4513 0%, #D2691E 20%, #F4A460 40%, #DEB887 60%, #F5DEB3 80%, #FFF8DC 100%)",
        }}
      >
        <Racing3DTrack trackColor="#ec4899" barriers={true}>
          <div className="relative z-30 pt-32 pb-16 px-6">
            <div className="max-w-7xl mx-auto">
              <motion.div initial={{ opacity: 0, y: 50 }} animate={{ opacity: 1, y: 0 }} className="text-center mb-20">
                <div className="flex justify-center items-center mb-8">
                  <AnimatedDisha size="w-32 h-32" />
                </div>
                <h2
                  className="text-7xl font-black mb-8 text-white drop-shadow-2xl"
                  style={{
                    textShadow: "6px 6px 12px rgba(0,0,0,0.8)",
                    fontFamily: "Impact, Arial Black, sans-serif",
                  }}
                >
                  🎓 LEARNING LOOP
                </h2>
                <p className="text-3xl text-white/95 drop-shadow-lg font-bold">
                  Educational achievements and certification victories!
                </p>
              </motion.div>

              <div className="grid md:grid-cols-2 gap-16">
                <motion.div
                  initial={{ opacity: 0, x: -300 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.3, type: "spring", bounce: 0.4 }}
                  whileHover={{ scale: 1.05, rotateY: 10 }}
                  className="perspective-1000 relative"
                >
                  <Card className="bg-gradient-to-br from-white/95 to-white/80 border-4 border-blue-400 text-gray-800 h-full relative overflow-hidden shadow-2xl">
                    <div className="absolute top-6 right-6 text-6xl">🎓</div>
                    <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-blue-400/20 to-indigo-400/20 rounded-bl-full"></div>

                    <CardContent className="p-10">
                      <div className="text-center mb-10">
                        <h3
                          className="text-4xl font-black mb-6 text-blue-600"
                          style={{ fontFamily: "Impact, Arial Black, sans-serif" }}
                        >
                          🏫 EDUCATION TRACK
                        </h3>
                      </div>

                      <div className="space-y-8">
                        <div className="p-8 rounded-2xl bg-blue-50 border-3 border-blue-200 shadow-lg">
                          <h4 className="text-3xl font-black text-blue-700 mb-4">Computer Science</h4>
                          <p className="text-blue-600 text-xl mb-3 font-bold">Arya College</p>
                          <p className="text-blue-500 mb-6 text-lg font-semibold">Expected Graduation: 2026</p>
                          <div className="mt-6">
                            <Progress value={75} className="h-4 mb-3" />
                            <p className="text-blue-600 font-black text-lg">Progress: 75% Complete 🏁</p>
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, x: 300 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.5, type: "spring", bounce: 0.4 }}
                  whileHover={{ scale: 1.05, rotateY: -10 }}
                  className="perspective-1000 relative"
                >
                  <Card className="bg-gradient-to-br from-white/95 to-white/80 border-4 border-yellow-400 text-gray-800 h-full relative overflow-hidden shadow-2xl">
                    <div className="absolute top-6 right-6 text-6xl">🏆</div>
                    <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-yellow-400/20 to-orange-400/20 rounded-bl-full"></div>

                    <CardContent className="p-10">
                      <div className="text-center mb-10">
                        <h3
                          className="text-4xl font-black mb-6 text-yellow-600"
                          style={{ fontFamily: "Impact, Arial Black, sans-serif" }}
                        >
                          🏆 TROPHY COLLECTION
                        </h3>
                      </div>

                      <div className="space-y-5">
                        {[
                          { name: "Oracle Database Master", icon: "🛡️", color: "orange" },
                          { name: "MongoDB Champion", icon: "⚔️", color: "green" },
                          { name: "Hackathon Winner", icon: "👑", color: "purple" },
                          { name: "DevOps Specialist", icon: "🔧", color: "blue" },
                        ].map((cert, index) => (
                          <motion.div
                            key={cert.name}
                            initial={{ opacity: 0, y: 50 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.7 + index * 0.1 }}
                            className={`flex items-center gap-5 p-5 rounded-2xl bg-${cert.color}-50 border-3 border-${cert.color}-200 hover:bg-${cert.color}-100 transition-all duration-300 shadow-lg`}
                            whileHover={{ x: 15, scale: 1.02 }}
                          >
                            <div className="text-4xl">{cert.icon}</div>
                            <span className={`font-black text-xl text-${cert.color}-700`}>{cert.name}</span>
                            <div className="ml-auto">
                              <Badge className={`bg-${cert.color}-500 text-white font-black px-4 py-2`}>EARNED</Badge>
                            </div>
                          </motion.div>
                        ))}
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              </div>

              <motion.div
                initial={{ opacity: 0, y: 50 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 1.2 }}
                className="text-center mt-20"
              >
                <Button
                  size="lg"
                  onClick={nextTrack}
                  className="bg-gradient-to-r from-purple-400 via-pink-500 to-red-500 hover:from-purple-500 hover:via-pink-600 hover:to-red-600 text-white font-black py-8 px-20 rounded-full text-3xl border-4 border-white transform hover:scale-110 transition-all duration-300 shadow-2xl"
                  style={{ fontFamily: "Impact, Arial Black, sans-serif" }}
                >
                  🚀 FINAL LAP!
                </Button>
              </motion.div>
            </div>
          </div>
        </Racing3DTrack>
      </div>
    )
  }

  const VictoryLap = () => {
    useEffect(() => {
      unlockAchievement("victory_winner")
    }, [])

    return (
      <div
        className="min-h-screen relative overflow-hidden"
        style={{
          background:
            "linear-gradient(135deg, #8B4513 0%, #D2691E 20%, #F4A460 40%, #DEB887 60%, #F5DEB3 80%, #FFF8DC 100%)",
        }}
      >
        <Racing3DTrack trackColor="#06b6d4" barriers={true}>
          {/* Checkered flag pattern */}
          <div className="absolute inset-0 opacity-10">
            {[...Array(10)].map((_, i) => (
              <motion.div
                key={i}
                className="absolute w-full h-16 bg-gradient-to-r from-black via-white to-black"
                style={{ top: `${i * 10}%` }}
                animate={{ x: ["-100%", "100%"] }}
                transition={{
                  duration: 4 + i * 0.5,
                  repeat: Number.POSITIVE_INFINITY,
                  ease: "linear",
                }}
              />
            ))}
          </div>

          <div className="relative z-30 pt-32 pb-16 px-6">
            <div className="max-w-5xl mx-auto">
              <motion.div initial={{ opacity: 0, y: 50 }} animate={{ opacity: 1, y: 0 }} className="text-center mb-20">
                <div className="flex justify-center items-center mb-8">
                  <AnimatedDisha size="w-40 h-40" />
                </div>
                <h2
                  className="text-7xl font-black mb-8 text-white drop-shadow-2xl"
                  style={{
                    textShadow: "6px 6px 12px rgba(0,0,0,0.8)",
                    fontFamily: "Impact, Arial Black, sans-serif",
                  }}
                >
                  🏁 VICTORY LAP
                </h2>
                <p className="text-3xl text-white/95 drop-shadow-lg font-bold">
                  Connect with me to complete your racing journey!
                </p>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.4, type: "spring", bounce: 0.4 }}
              >
                <Card className="bg-gradient-to-br from-white/95 to-white/85 border-4 border-yellow-400 text-gray-800 backdrop-blur-sm relative overflow-hidden shadow-2xl">
                  <div className="absolute top-6 right-6 text-6xl">🏆</div>
                  <div className="absolute top-0 right-0 w-40 h-40 bg-gradient-to-br from-yellow-400/20 to-orange-400/20 rounded-bl-full"></div>

                  <CardContent className="p-12">
                    <div className="grid md:grid-cols-2 gap-12">
                      <div className="space-y-10">
                        <h3
                          className="text-5xl font-black text-red-600 mb-10"
                          style={{ fontFamily: "Impact, Arial Black, sans-serif" }}
                        >
                          🏁 VICTORY CONNECTION!
                        </h3>

                        <motion.div
                          className="flex items-center gap-6 p-8 rounded-2xl bg-cyan-50 border-4 border-cyan-200 hover:bg-cyan-100 transition-all duration-300 cursor-pointer shadow-lg"
                          whileHover={{ scale: 1.05, x: 15 }}
                        >
                          <div className="w-20 h-20 bg-gradient-to-r from-cyan-400 to-blue-500 rounded-full flex items-center justify-center shadow-lg">
                            <Mail className="w-10 h-10 text-white" />
                          </div>
                          <div>
                            <p className="text-gray-600 text-xl font-bold">Email Champion</p>
                            <p className="text-cyan-600 font-black text-2xl">dishasoni689@gmail.com</p>
                          </div>
                        </motion.div>

                        <motion.div
                          className="flex items-center gap-6 p-8 rounded-2xl bg-green-50 border-4 border-green-200 hover:bg-green-100 transition-all duration-300 cursor-pointer shadow-lg"
                          whileHover={{ scale: 1.05, x: 15 }}
                        >
                          <div className="w-20 h-20 bg-gradient-to-r from-green-400 to-teal-500 rounded-full flex items-center justify-center shadow-lg">
                            <Phone className="w-10 h-10 text-white" />
                          </div>
                          <div>
                            <p className="text-gray-600 text-xl font-bold">Speed Dial</p>
                            <p className="text-green-600 font-black text-2xl">8118840713</p>
                          </div>
                        </motion.div>

                        <div className="flex gap-6">
                          <Button
                            className="bg-gradient-to-r from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700 flex-1 py-6 text-xl font-black shadow-lg"
                            onClick={() =>
                              window.open(
                                "https://www.linkedin.com/in/disha-soni-a5219330b?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=android_app",
                                "_blank",
                              )
                            }
                          >
                            <Linkedin className="w-6 h-6 mr-3" />
                            LINKEDIN RACE
                          </Button>
                          <Button
                            className="bg-gradient-to-r from-purple-500 to-purple-600 hover:from-purple-600 hover:to-purple-700 flex-1 py-6 text-xl font-black shadow-lg"
                            onClick={() => window.open("https://github.com/disha689", "_blank")}
                          >
                            <Github className="w-6 h-6 mr-3" />
                            GITHUB TRACK
                          </Button>
                        </div>
                      </div>

                      <div className="space-y-8">
                        <h3
                          className="text-4xl font-black text-orange-600 mb-10"
                          style={{ fontFamily: "Impact, Arial Black, sans-serif" }}
                        >
                          🚀 TURBO MESSAGE
                        </h3>
                        <input
                          type="text"
                          placeholder="Your Name"
                          className="w-full p-6 rounded-2xl bg-gray-50 border-4 border-gray-200 text-gray-800 placeholder-gray-500 focus:border-yellow-400 focus:outline-none text-xl font-semibold shadow-lg"
                        />
                        <input
                          type="email"
                          placeholder="Your Email"
                          className="w-full p-6 rounded-2xl bg-gray-50 border-4 border-gray-200 text-gray-800 placeholder-gray-500 focus:border-yellow-400 focus:outline-none text-xl font-semibold shadow-lg"
                        />
                        <textarea
                          placeholder="Your Message"
                          rows={4}
                          className="w-full p-6 rounded-2xl bg-gray-50 border-4 border-gray-200 text-gray-800 placeholder-gray-500 focus:border-yellow-400 focus:outline-none resize-none text-xl font-semibold shadow-lg"
                        />
                        <Button className="w-full bg-gradient-to-r from-yellow-400 via-orange-500 to-red-500 hover:from-yellow-500 hover:via-orange-600 hover:to-red-600 text-white font-black py-6 rounded-2xl text-xl shadow-lg">
                          <MessageSquare className="w-6 h-6 mr-3" />
                          SEND TURBO MESSAGE!
                        </Button>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 50 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.8 }}
                className="text-center mt-20"
              >
                <Button
                  size="lg"
                  onClick={() => setGameState("completed")}
                  className="bg-gradient-to-r from-green-400 via-emerald-500 to-teal-500 hover:from-green-500 hover:via-emerald-600 hover:to-teal-600 text-white font-black py-8 px-20 rounded-full text-3xl border-4 border-white transform hover:scale-110 transition-all duration-300 shadow-2xl animate-pulse"
                  style={{ fontFamily: "Impact, Arial Black, sans-serif" }}
                >
                  🏆 CROSS FINISH LINE!
                </Button>
              </motion.div>
            </div>
          </div>
        </Racing3DTrack>
      </div>
    )
  }

  const RaceCompleted = () => (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="min-h-screen flex items-center justify-center relative overflow-hidden"
      style={{
        background:
          "linear-gradient(135deg, #8B4513 0%, #D2691E 20%, #F4A460 40%, #DEB887 60%, #F5DEB3 80%, #FFF8DC 100%)",
      }}
    >
      {/* Floating golden particles */}
      <div className="absolute inset-0">
        {[...Array(25)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-3 h-3 bg-gradient-to-r from-yellow-400 to-orange-400 rounded-full opacity-70"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
            }}
            animate={{
              y: [0, -100, 0],
              x: [0, Math.random() * 100 - 50, 0],
              scale: [1, 1.5, 1],
              opacity: [0.7, 1, 0.7],
            }}
            transition={{
              duration: 6 + Math.random() * 4,
              repeat: Number.POSITIVE_INFINITY,
              ease: "easeInOut",
              delay: Math.random() * 4,
            }}
          />
        ))}
      </div>

      {/* Warm light rays */}
      <div className="absolute inset-0">
        {[...Array(8)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute h-px bg-gradient-to-r from-transparent via-yellow-300/40 to-transparent"
            style={{
              width: "120%",
              top: `${15 + i * 12}%`,
              left: "-10%",
              transformOrigin: "center",
            }}
            animate={{
              rotate: [0, 2, 0],
              opacity: [0.3, 0.6, 0.3],
            }}
            transition={{
              duration: 8 + i * 0.5,
              repeat: Number.POSITIVE_INFINITY,
              ease: "easeInOut",
              delay: i * 0.5,
            }}
          />
        ))}
      </div>

      <div className="text-center z-10 max-w-6xl mx-auto px-6">
        <motion.div
          initial={{ scale: 0, rotate: -180 }}
          animate={{ scale: 1, rotate: 0 }}
          transition={{ duration: 2, type: "spring", bounce: 0.4 }}
        >
          {/* Main character celebration */}
          <div className="flex justify-center items-center mb-12">
            <AnimatedDisha size="w-48 h-48" />
          </div>

          <h1
            className="text-6xl md:text-7xl font-bold mb-8 bg-gradient-to-r from-amber-800 via-yellow-600 to-orange-600 bg-clip-text text-transparent drop-shadow-2xl"
            style={{
              textShadow: "0 0 30px rgba(245, 158, 11, 0.5)",
              fontFamily: "system-ui, -apple-system, sans-serif",
              fontWeight: 900,
            }}
          >
            MISSION ACCOMPLISHED
          </h1>
          <p className="text-2xl text-amber-800 mb-4 font-bold">Portfolio Journey Complete!</p>
          <p className="text-lg text-amber-700 mb-16 font-medium">
            Thank you for racing through my professional journey ✨
          </p>

          {/* Warm-themed stats */}
          <div className="grid md:grid-cols-3 gap-8 mb-16">
            <motion.div
              className="bg-gradient-to-br from-amber-100/90 to-yellow-100/90 backdrop-blur-sm rounded-2xl p-8 border-2 border-amber-300 shadow-2xl"
              whileHover={{ scale: 1.05, rotateY: 5 }}
            >
              <div className="text-4xl mb-4">⚡</div>
              <h3 className="text-xl font-bold text-amber-700 mb-2">Performance</h3>
              <p className="text-3xl font-black text-amber-800">{playerStats.speed} KM/H</p>
              <p className="text-sm text-amber-600 mt-2">Execution Speed</p>
            </motion.div>
            <motion.div
              className="bg-gradient-to-br from-orange-100/90 to-amber-100/90 backdrop-blur-sm rounded-2xl p-8 border-2 border-orange-300 shadow-2xl"
              whileHover={{ scale: 1.05, rotateY: 5 }}
            >
              <div className="text-4xl mb-4">🔧</div>
              <h3 className="text-xl font-bold text-orange-700 mb-2">Resources</h3>
              <p className="text-3xl font-black text-orange-800">{playerStats.coins}</p>
              <p className="text-sm text-orange-600 mt-2">Points Earned</p>
            </motion.div>
            <motion.div
              className="bg-gradient-to-br from-yellow-100/90 to-orange-100/90 backdrop-blur-sm rounded-2xl p-8 border-2 border-yellow-300 shadow-2xl"
              whileHover={{ scale: 1.05, rotateY: 5 }}
            >
              <div className="text-4xl mb-4">🎯</div>
              <h3 className="text-xl font-bold text-yellow-700 mb-2">Achievements</h3>
              <p className="text-3xl font-black text-yellow-800">{playerStats.achievements.length}/5</p>
              <p className="text-sm text-yellow-600 mt-2">Milestones Reached</p>
            </motion.div>
          </div>

          {/* Success message */}
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1 }}
            className="bg-gradient-to-r from-amber-200/80 to-yellow-200/80 backdrop-blur-sm rounded-2xl p-8 border-2 border-amber-400 mb-12 max-w-3xl mx-auto"
          >
            <div className="flex items-center justify-center gap-4 mb-4">
              <div className="text-3xl">🎉</div>
              <h3 className="text-2xl font-bold text-amber-800">Congratulations!</h3>
              <div className="text-3xl">🎉</div>
            </div>
            <p className="text-lg text-amber-700 leading-relaxed">
              You've successfully navigated through my professional portfolio! From coding projects to technical skills,
              you've experienced my journey as a Computer Science student and developer. Ready to connect and
              collaborate?
            </p>
          </motion.div>

          <div className="flex gap-6 justify-center">
            <Button
              size="lg"
              onClick={() => {
                setGameState("menu")
                setCurrentTrack(0)
                setPlayerStats({
                  health: 100,
                  speed: 0,
                  coins: 0,
                  level: 1,
                  achievements: [],
                })
              }}
              className="bg-gradient-to-r from-amber-600 via-yellow-600 to-orange-600 hover:from-amber-700 hover:via-yellow-700 hover:to-orange-700 text-white font-bold py-6 px-12 rounded-xl text-xl border-2 border-amber-300 backdrop-blur-sm transform hover:scale-105 transition-all duration-300 shadow-2xl"
              style={{ fontFamily: "system-ui, -apple-system, sans-serif" }}
            >
              <RotateCcw className="w-6 h-6 mr-3" />
              Restart Journey
            </Button>
          </div>
        </motion.div>
      </div>
    </motion.div>
  )

  const renderCurrentTrack = () => {
    const track = racingTracks[currentTrack]
    if (!track) return null

    switch (track.id) {
      case "start":
        return <TrackIntro track={track} />
      case "projects":
        return <ProjectSpeedway />
      case "skills":
        return <SkillCircuit />
      case "education":
        return <LearningLoop />
      case "contact":
        return <VictoryLap />
      default:
        return <TrackIntro track={track} />
    }
  }

  return (
    <div className="min-h-screen bg-slate-900 text-white">
      <AnimatePresence mode="wait">
        {gameState === "menu" && <GameStartMenu />}
        {gameState === "playing" && (
          <>
            <RacingHUD />
            {renderCurrentTrack()}
          </>
        )}
        {gameState === "completed" && <RaceCompleted />}
      </AnimatePresence>

      {/* Achievement Notification */}
      <AnimatePresence>
        {showAchievement && (
          <motion.div
            initial={{ opacity: 0, y: -150, x: "-50%" }}
            animate={{ opacity: 1, y: 30, x: "-50%" }}
            exit={{ opacity: 0, y: -150, x: "-50%" }}
            className="fixed top-0 left-1/2 z-50 bg-gradient-to-r from-yellow-400 via-orange-500 to-red-500 text-white px-10 py-6 rounded-3xl shadow-2xl border-4 border-white"
          >
            <div className="flex items-center gap-6">
              <Trophy className="w-10 h-10" />
              <div>
                <p className="font-black text-2xl" style={{ fontFamily: "Impact, Arial Black, sans-serif" }}>
                  ACHIEVEMENT UNLOCKED!
                </p>
                <p className="text-lg font-bold">{showAchievement}</p>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
