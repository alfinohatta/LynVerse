import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '@/components/ui/card';
import { Bot, Code, Globe, Zap, Film, BrainCircuit } from 'lucide-react';

const services = [
  {
    icon: <Bot className="w-10 h-10 text-primary" />,
    title: 'Customizable Video Agents',
    description: 'Design and launch photorealistic AI agents trained on your specific data. These agents can automate customer interactions, deliver dynamic sales presentations, or provide personalized, interactive content at scale, becoming a unique extension of your brand.',
  },
  {
    icon: <Code className="w-10 h-10 text-primary" />,
    title: 'Unified Agent API (AAPI)',
    description: 'Leverage our powerful yet simple AAPI to integrate advanced video AI into any application. With comprehensive documentation, open-source SDKs for major languages, and a dedicated developer community, you can build and deploy faster than ever before.',
  },
  {
    icon: <Globe className="w-10 h-10 text-primary" />,
    title: 'Decentralized AI Network',
    description: 'Join a groundbreaking, community-owned protocol for distributed agential intelligence. By participating, you can contribute compute resources, share data securely, and help build a global, censorship-resistant network for AI collaboration.',
  },
  {
    icon: <Zap className="w-10 h-10 text-primary" />,
    title: 'Real-Time Hyper-Realism',
    description: 'Harness the full potential of Everlyn-1, our flagship model, to generate breathtakingly realistic video content. Experience ultra-low latency, extended output lengths, and fine-grained control, enabling true real-time creative workflows.',
  },
  {
    icon: <Film className="w-10 h-10 text-primary" />,
    title: 'Dynamic Interactive Narratives',
    description: 'Go beyond passive viewing. Construct immersive, choice-driven stories, adaptive educational modules, or procedural game content that responds intelligently to user actions, creating deeply engaging and personalized experiences.',
  },
  {
    icon: <BrainCircuit className="w-10 h-10 text-primary" />,
    title: 'Advanced Model Fine-Tuning',
    description: 'For enterprise needs, we offer bespoke fine-tuning services. Adapt our foundational models to your proprietary datasets to create highly specialized agents, unique visual styles, or domain-specific video intelligence that gives you a competitive edge.',
  },
];

export default function Services() {
  return (
    <section id="services" className="py-16 md:py-24 bg-secondary/50">
      <div className="container mx-auto">
        <div className="text-center space-y-4 mb-12">
          <h2 className="font-headline text-3xl md:text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-b from-foreground to-foreground/70">A Universe of Creative Tools</h2>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto">The Lyn ecosystem is an integrated suite of services designed to unlock the full potential of video AI. From foundational models to decentralized networks, we provide everything you need to build the future of digital media.</p>
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 [perspective:2000px]">
          {services.map((service, index) => (
            <Card 
              key={service.title} 
              className="text-center transition-all duration-500 transform-gpu hover:shadow-2xl hover:-translate-y-4 hover:[transform:rotateX(10deg)_rotateY(3deg)] will-change-transform bg-background/50 backdrop-blur-sm border-white/10"
              style={{ transformStyle: 'preserve-3d' }}
            >
              <CardHeader>
                <div className="mx-auto bg-primary/10 p-4 rounded-full w-fit shadow-inner ring-1 ring-primary/20">
                  {service.icon}
                </div>
              </CardHeader>
              <CardContent className="space-y-2">
                <CardTitle className="font-headline text-xl">{service.title}</CardTitle>
                <CardDescription>{service.description}</CardDescription>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
