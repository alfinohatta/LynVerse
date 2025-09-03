import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Calendar, MapPin, Ticket, Cpu, Mic, Users } from 'lucide-react';

const events = [
  {
    icon: <Cpu className="w-6 h-6 text-primary" />,
    title: 'Everlyn-1: The Genesis Launch',
    date: 'October 26, 2024',
    location: 'Virtual Event | Live on YouTube',
    description: 'Witness the official open-sourcing of Everlyn-1. This landmark event includes deep-dive technical presentations, live demos, and an interactive Q&A with our founding research team. Discover the model\'s architecture and its potential to reshape digital media.',
    tags: ['Launch', 'AI', 'Open Source'],
  },
  {
    icon: <Mic className="w-6 h-6 text-primary" />,
    title: 'Keynote at AI in Motion Summit',
    date: 'November 15, 2024',
    location: 'Metreon, San Francisco, CA',
    description: 'Our CEO will take the main stage to unveil the roadmap for the Lyn ecosystem and the future of agential AI. Be the first to see demos of our next-generation interactive features and the AAPI protocol in action.',
    tags: ['Conference', 'Keynote', 'Future Tech'],
  },
  {
    icon: <Users className="w-6 h-6 text-primary" />,
    title: 'Decentralized Creators Meetup',
    date: 'December 5, 2024',
    location: 'Virtual / Lyn Community Discord',
    description: 'Join our first official community meetup. This is a casual, collaborative space for developers and artists to showcase their Lyn-powered projects, share insights, find collaborators, and directly influence our development priorities.',
    tags: ['Community', 'Workshop', 'Networking'],
  },
];

export default function Events() {
  return (
    <section id="events" className="py-16 md:py-24 bg-secondary/50">
      <div className="container mx-auto">
        <div className="text-center space-y-4 mb-12">
          <h2 className="font-headline text-3xl md:text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-b from-foreground to-foreground/70">Where aI Meets World</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">Join us at the forefront of the AI revolution. Connect with our team, engage with our community, and experience the future of digital creation at these upcoming events.</p>
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 [perspective:1000px]">
          {events.map((event) => (
            <Card key={event.title} className="flex flex-col transform transition-all duration-300 hover:scale-105 hover:shadow-2xl bg-background/50 backdrop-blur-sm border-white/10 hover:[transform:rotateX(5deg)_translateY(-0.5rem)]">
              <CardHeader>
                <div className="mb-4">{event.icon}</div>
                <CardTitle className="font-headline text-xl">
                  {event.title}
                </CardTitle>
                <div className="flex flex-wrap gap-2 pt-2">
                  {event.tags.map(tag => (
                    <div key={tag} className="text-xs font-semibold uppercase tracking-wider text-primary bg-primary/10 px-2 py-1 rounded-full">{tag}</div>
                  ))}
                </div>
              </CardHeader>
              <CardContent className="flex-grow space-y-4">
                 <div className="flex items-center gap-2 text-sm text-muted-foreground">
                  <Calendar className="w-4 h-4" />
                  <span>{event.date}</span>
                </div>
                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                  <MapPin className="w-4 h-4" />
                  <span>{event.location}</span>
                </div>
                <CardDescription>{event.description}</CardDescription>
              </CardContent>
              <CardFooter>
                <Button variant="outline" className="w-full">
                  <Ticket className="w-4 h-4 mr-2" />
                  Learn More & Register
                </Button>
              </CardFooter>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
