import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Eye, Rocket, Users, Milestone } from 'lucide-react';

export default function About() {
  return (
    <section id="about" className="py-16 md:py-24 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-secondary via-background to-background -z-10"></div>
       <div className="absolute -bottom-1/4 -left-1/4 w-1/2 h-1/2 bg-primary/10 rounded-full filter blur-3xl animate-pulse"></div>
      <div className="absolute -top-1/4 -right-1/4 w-1/2 h-1/2 bg-accent/10 rounded-full filter blur-3xl animate-pulse [animation-delay:2s]"></div>
      <div className="container mx-auto">
        <Card className="max-w-4xl mx-auto shadow-2xl transition-all duration-500 hover:shadow-[0_0_80px_-20px_rgba(0,0,0,0.5)] bg-background/80 backdrop-blur-sm border-white/20 transform hover:-translate-y-4 [perspective:1500px] hover:[transform:rotateX(5deg)_translateY(-1rem)]">
          <CardContent className="p-8 md:p-12">
            <div className="space-y-6 text-center">
              <h2 className="font-headline text-3xl md:text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-b from-foreground to-foreground/70">Pioneering the Future of Digital Creation</h2>
              <p className="text-lg text-muted-foreground">
                Lyn is not merely a technological advancement; it's a paradigm shift in digital interaction. Our core innovation, the Everlyn-1 model, achieves unprecedented realism and interactivity, enabling creators to build entire worlds from scratch. This technology is the foundation for Everworld, our platform for creating photorealistic, AI-driven agents that can autonomously perform tasks, transforming industries from entertainment to education.
              </p>
              <p className="text-lg text-muted-foreground">
                We are architecting a decentralized future through our Agent API (AAPI) protocol. This open standard will foster a collaborative ecosystem where human and AI capabilities merge, creating a new digital economy built on shared innovation and programmable intelligence. Our vision is to cultivate an open, accessible, and powerful "dream machine" that serves as the bedrock for the next generation of digital experiences.
              </p>
            </div>
             <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
              <div className="flex flex-col items-center">
                <Rocket className="w-10 h-10 text-primary mb-2" />
                <h3 className="font-headline text-xl font-semibold">Our Mission</h3>
                <p className="text-muted-foreground">To build and distribute open-source, foundational AI models that are safe, powerful, and universally accessible, empowering global creativity and innovation.</p>
              </div>
              <div className="flex flex-col items-center">
                <Eye className="w-10 h-10 text-primary mb-2" />
                <h3 className="font-headline text-xl font-semibold">Our Philosophy</h3>
                <p className="text-muted-foreground">We champion radical transparency, ethical AI development, and community ownership. We build in public to ensure our technology serves humanity's collective interests.</p>
              </div>
              <div className="flex flex-col items-center">
                <Users className="w-10 h-10 text-primary mb-2" />
                <h3 className="font-headline text-xl font-semibold">Our Community</h3>
                <p className="text-muted-foreground">Become part of a diverse, global network of innovators, artists, and engineers dedicated to building a more imaginative and intelligent digital world, together.</p>
              </div>
            </div>
            <div className="mt-16 text-center">
              <h3 className="font-headline text-2xl font-bold mb-6">Our Journey So Far</h3>
              <div className="relative flex justify-center">
                <div className="absolute left-1/2 top-0 h-full w-0.5 bg-border -translate-x-1/2"></div>
                <div className="space-y-12">
                  <div className="flex items-center gap-8">
                    <div className="w-1/2 text-right">
                      <p className="font-bold">Q4 2023</p>
                      <p className="text-muted-foreground">Project Inception & Team Formation</p>
                    </div>
                    <div className="bg-primary rounded-full p-2 ring-4 ring-background z-10">
                      <Milestone className="w-5 h-5 text-primary-foreground" />
                    </div>
                    <div className="w-1/2"></div>
                  </div>
                   <div className="flex items-center gap-8">
                    <div className="w-1/2"></div>
                    <div className="bg-primary rounded-full p-2 ring-4 ring-background z-10">
                      <Milestone className="w-5 h-5 text-primary-foreground" />
                    </div>
                    <div className="w-1/2 text-left">
                       <p className="font-bold">Q2 2024</p>
                      <p className="text-muted-foreground">Release of Everlyn-1 Alpha to Early Partners</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-8">
                    <div className="w-1/2 text-right">
                       <p className="font-bold">Q3 2024</p>
                      <p className="text-muted-foreground">Public Launch of Open-Source Model & AAPI Protocol</p>
                    </div>
                    <div className="bg-primary rounded-full p-2 ring-4 ring-background z-10">
                      <Milestone className="w-5 h-5 text-primary-foreground" />
                    </div>
                    <div className="w-1/2"></div>
                  </div>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </section>
  );
}
