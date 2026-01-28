"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Typewriter } from "@/components/typewriter"
import { ChevronLeft, ChevronRight, Sparkles, BookOpen, Zap } from "lucide-react"
import { useModal } from "@/components/modal-provider"

const slides = [
  {
    icon: BookOpen,
    title: "Conversational Learning",
    description: "Students engage with course material through natural dialogue",
  },
  {
    icon: Sparkles,
    title: "AI-Powered Insights",
    description: "Get intelligent suggestions and automated content creation",
  },
  {
    icon: Zap,
    title: "Seamless Integration",
    description: "Works with any LTI-compliant learning management system",
  },
]

const rotatingWords = ["Intelligent", "Interactive", "Personalized", "Engaging"]

export function HeroSection() {
  const [currentSlide, setCurrentSlide] = useState(0)
  const [isVisible, setIsVisible] = useState(false)
  const { openModal } = useModal()

  useEffect(() => {
    setIsVisible(true)
  }, [])

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length)
    }, 5000)
    return () => clearInterval(timer)
  }, [])

  const CurrentIcon = slides[currentSlide].icon

  return (
    <section className="relative py-20 md:py-28 lg:py-36 overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute top-20 left-10 size-72 bg-blue-500/10 dark:bg-blue-400/10 rounded-full blur-3xl" />
        <div className="absolute bottom-20 right-10 size-96 bg-sky-500/10 dark:bg-sky-400/10 rounded-full blur-3xl" />
      </div>

      <div className="container mx-auto px-4 md:px-6">
        <div className="grid gap-12 lg:grid-cols-2 lg:gap-20 items-center">
          {/* Content */}
          <div 
            className={`flex flex-col gap-6 transition-all duration-1000 ${
              isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
            }`}
          >
            <div className="inline-flex items-center gap-2 text-sm font-medium text-blue-600 dark:text-blue-400 bg-blue-50 dark:bg-blue-950/50 px-4 py-2 rounded-full w-fit border border-blue-100 dark:border-blue-900">
              <Sparkles className="size-4" />
              AI-Powered Education Platform
            </div>
            
            <h1 className="text-4xl font-bold tracking-tight sm:text-5xl md:text-6xl lg:text-7xl">
              <span className="block text-balance">Transform Static</span>
              <span className="block text-balance">Textbooks Into</span>
              <span className="block">
                <Typewriter
                  words={rotatingWords}
                  className="text-blue-600 dark:text-blue-400"
                  typingSpeed={120}
                  deletingSpeed={80}
                  delayBetweenWords={2500}
                />
              </span>
              <span className="block text-balance">Courses</span>
            </h1>
            
            <p className="text-lg md:text-xl text-muted-foreground leading-relaxed max-w-xl">
              Medhavy turns any textbook into a personalized, AI-curated conversational 
              learning experience inside any LTI-compliant LMS.
            </p>
            
            <p className="text-sm text-muted-foreground border-l-2 border-blue-500/30 pl-4">
              <span className="font-medium text-foreground">Sanskrit meaning:</span>{" "}
              <span className="italic">मेधावी (Maydhavee)</span> means {'"intellectually brilliant"'}
              —the perfect name for our AI-powered intelligent textbook system.
            </p>
            
            <div className="flex flex-wrap gap-4 mt-4">
              <Button 
                size="lg" 
                className="rounded-full px-8 h-12 text-base shadow-lg shadow-blue-500/25 hover:shadow-xl hover:shadow-blue-500/30 transition-all bg-blue-600 hover:bg-blue-700 dark:bg-blue-500 dark:hover:bg-blue-600"
                onClick={() => openModal("demo")}
              >
                Request a Demo
              </Button>
              <Button 
                size="lg" 
                variant="outline" 
                className="rounded-full px-8 h-12 text-base bg-transparent hover:bg-blue-50 dark:hover:bg-blue-950/50 border-blue-200 dark:border-blue-800 text-blue-600 dark:text-blue-400 transition-all"
                onClick={() => openModal("learn-more")}
              >
                Learn More
              </Button>
            </div>
          </div>

          {/* Carousel */}
          <div 
            className={`relative transition-all duration-1000 delay-300 ${
              isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
            }`}
          >
            <div className="relative aspect-[4/3] rounded-2xl bg-gradient-to-br from-blue-50 to-sky-50 dark:from-blue-950/50 dark:to-sky-950/50 border border-blue-100 dark:border-blue-900 shadow-2xl overflow-hidden">
              {/* Pagination dots */}
              <div className="absolute top-5 left-5 flex gap-2 z-10">
                {slides.map((_, index) => (
                  <button
                    key={index}
                    onClick={() => setCurrentSlide(index)}
                    className={`size-2.5 rounded-full transition-all duration-300 ${
                      currentSlide === index 
                        ? "bg-blue-600 dark:bg-blue-400 w-8" 
                        : "bg-blue-300 dark:bg-blue-700 hover:bg-blue-400 dark:hover:bg-blue-600"
                    }`}
                    aria-label={`Go to slide ${index + 1}`}
                  />
                ))}
              </div>

              {/* Slide Content */}
              <div className="absolute inset-0 flex flex-col items-center justify-center p-8 text-center">
                <div
                  key={currentSlide}
                  className="animate-in fade-in zoom-in-95 duration-500 flex flex-col items-center"
                >
                  <div className="size-16 rounded-2xl bg-blue-100 dark:bg-blue-900/50 flex items-center justify-center mb-6">
                    <CurrentIcon className="size-8 text-blue-600 dark:text-blue-400" />
                  </div>
                  <h3 className="text-2xl font-bold mb-3">{slides[currentSlide].title}</h3>
                  <p className="text-muted-foreground max-w-sm">{slides[currentSlide].description}</p>
                </div>
              </div>

              {/* Navigation arrows */}
              <button
                onClick={() => setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length)}
                className="absolute left-4 top-1/2 -translate-y-1/2 size-10 rounded-full bg-background/90 backdrop-blur flex items-center justify-center hover:bg-background shadow-lg transition-all hover:scale-105"
                aria-label="Previous slide"
              >
                <ChevronLeft className="size-5" />
              </button>
              <button
                onClick={() => setCurrentSlide((prev) => (prev + 1) % slides.length)}
                className="absolute right-4 top-1/2 -translate-y-1/2 size-10 rounded-full bg-background/90 backdrop-blur flex items-center justify-center hover:bg-background shadow-lg transition-all hover:scale-105"
                aria-label="Next slide"
              >
                <ChevronRight className="size-5" />
              </button>

              {/* Decorative grid */}
              <div className="absolute inset-0 opacity-[0.03]" style={{
                backgroundImage: `linear-gradient(to right, currentColor 1px, transparent 1px),
                                  linear-gradient(to bottom, currentColor 1px, transparent 1px)`,
                backgroundSize: '40px 40px'
              }} />
            </div>

            {/* Floating badges */}
            <div className="absolute -top-4 -right-4 bg-background rounded-full px-4 py-2 shadow-lg border border-blue-100 dark:border-blue-900 animate-in fade-in slide-in-from-top-4 duration-700 delay-500">
              <span className="text-sm font-medium">Built for Educators</span>
            </div>
            <div className="absolute -bottom-4 -left-4 bg-blue-600 dark:bg-blue-500 text-white rounded-full px-4 py-2 shadow-lg animate-in fade-in slide-in-from-bottom-4 duration-700 delay-700">
              <span className="text-sm font-medium">LTI Compliant</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
