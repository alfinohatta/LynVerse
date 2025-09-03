import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Briefcase, ArrowRight, BrainCircuit, PenTool, BarChart, Code, LifeBuoy } from 'lucide-react';

const jobOpenings = [
  {
    icon: <BrainCircuit className="w-5 h-5 mr-3 text-primary" />,
    title: 'Senior Research Scientist, Foundational Models',
    location: 'Remote (Global)',
    department: 'Research & Development',
  },
  {
    icon: <Code className="w-5 h-5 mr-3 text-primary" />,
    title: 'Lead Protocol Engineer (Decentralized Systems)',
    location: 'Remote (EU/US Timezones)',
    department: 'Engineering',
  },
  {
    icon: <PenTool className="w-5 h-5 mr-3 text-primary" />,
    title: 'Creative Technologist & Developer Advocate',
    location: 'Remote (Global)',
    department: 'Community & Growth',
  },
  {
    icon: <BarChart className="w-5 h-5 mr-3 text-primary" />,
    title: 'Product Manager, Agential Ecosystem',
    location: 'Palo Alto, CA / Remote',
    department: 'Product',
  },
  {
    icon: <Briefcase className="w-5 h-5 mr-3 text-primary" />,
    title: 'MLOps & Inference Optimization Engineer',
    location: 'Remote (Global)',
    department: 'Engineering',
  },
  {
    icon: <LifeBuoy className="w-5 h-5 mr-3 text-primary" />,
    title: 'Community & Support Lead (Discord & GitHub)',
    location: 'Remote (US Timezones)',
    department: 'Community & Growth',
  },
];

export default function Careers() {
  return (
    <section id="careers" className="py-16 md:py-24">
      <div className="container mx-auto">
        <div className="text-center space-y-4 mb-12">
          <h2 className="font-headline text-3xl md:text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-b from-foreground to-foreground/70">Build the Immersive Future With Us</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            We are a deeply passionate, globally-distributed team of researchers, engineers, and artists united by a single mission: to build open, benevolent AI. If you are driven by hard problems and radical innovation, your journey starts here.
          </p>
        </div>
        <div className="max-w-4xl mx-auto space-y-4">
          {jobOpenings.map((job) => (
            <Card key={job.title} className="transition-all duration-300 hover:shadow-lg hover:bg-secondary/50 bg-background/50 backdrop-blur-sm border-white/10">
              <CardContent className="p-6 flex items-center justify-between">
                <div className="flex items-center">
                  {job.icon}
                  <div>
                    <h3 className="font-headline text-xl font-semibold">{job.title}</h3>
                    <p className="text-muted-foreground">{job.department} &middot; {job.location}</p>
                  </div>
                </div>
                <Button variant="ghost" className="group">
                  View Details <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>
         <div className="text-center mt-12">
          <p className="text-muted-foreground">We believe talent is not confined to a job description. If you're passionate about our mission, we want to hear from you.</p>
          <Button variant="link" className="text-lg">
            Introduce Yourself <ArrowRight className="w-4 h-4 ml-2" />
          </Button>
        </div>
      </div>
    </section>
  );
}
