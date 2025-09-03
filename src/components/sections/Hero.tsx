import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { ArrowRight, Bot, Zap, Film, Users } from 'lucide-react';

export default function Hero() {
  return (
    <section id="home" className="relative overflow-hidden bg-primary/5 py-20 md:py-32 lg:py-40">
      <div className="absolute inset-0 z-0 h-full w-full bg-background [perspective:1000px]">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_10%,hsl(var(--background))_80%)]"></div>
        <div className="absolute inset-0 h-full w-full bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:3rem_3rem] [transform:rotateX(75deg)] scale-150 -translate-y-1/3"></div>
      </div>
      <div className="container mx-auto">
        <div className="relative z-10 text-center">
          <div className="mx-auto mb-6 inline-block rounded-full bg-primary/10 p-3 shadow-lg ring-1 ring-primary/20 backdrop-blur-sm transform transition-all duration-500 hover:scale-110 hover:shadow-primary/30">
            <Bot className="h-8 w-8 text-primary animate-pulse" />
          </div>
          <h1 className="font-headline text-4xl font-bold tracking-tighter sm:text-5xl md:text-6xl lg:text-7xl bg-clip-text text-transparent bg-gradient-to-b from-foreground/90 to-foreground">
            The Open Dream Machine
          </h1>
          <p className="mx-auto mt-6 max-w-3xl text-lg text-muted-foreground md:text-xl">
            Welcome to Lyn, the world’s first open-source foundational video model and agential ecosystem. We are building the ultimate creative toolkit to empower you to generate, interact with, and scale hyper-realistic video content. This is where your imagination comes to life.
          </p>
          <div className="mt-10 flex flex-wrap justify-center gap-4">
            <Button asChild size="lg" className="shadow-lg shadow-primary/30 transition-all duration-300 hover:shadow-xl hover:shadow-primary/50 hover:-translate-y-2">
              <Link href="#about">
                Explore Our Vision <ArrowRight className="ml-2 transition-transform group-hover:translate-x-1" />
              </Link>
            </Button>
            <Button asChild size="lg" variant="outline" className="shadow-lg shadow-black/5 bg-background/50 backdrop-blur-sm transition-all duration-300 hover:shadow-xl hover:-translate-y-2">
              <Link href="#contact">
                Start Creating Now
              </Link>
            </Button>
          </div>
           <div className="mt-16 grid grid-cols-1 sm:grid-cols-3 gap-8 max-w-4xl mx-auto">
            <div className="flex flex-col items-center gap-2">
              <Zap className="w-8 h-8 text-primary" />
              <p className="font-semibold">Real-Time Generation</p>
              <p className="text-sm text-muted-foreground">Produce high-quality video in seconds, not hours.</p>
            </div>
            <div className="flex flex-col items-center gap-2">
              <Film className="w-8 h-8 text-primary" />
              <p className="font-semibold">Interactive Agential AI</p>
              <p className="text-sm text-muted-foreground">Create video agents that respond and adapt to users.</p>
            </div>
            <div className="flex flex-col items-center gap-2">
              <Users className="w-8 h-8 text-primary" />
              <p className="font-semibold">Open Source & Decentralized</p>
              <p className="text-sm text-muted-foreground">Join a community-driven, transparent ecosystem.</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
