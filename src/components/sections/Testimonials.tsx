import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Card, CardContent } from '@/components/ui/card';
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from '@/components/ui/carousel';

const testimonials = [
  {
    name: 'Aria Chen',
    title: 'Lead AI Researcher, Axiom AI',
    avatar: 'https://i.pravatar.cc/150?u=a042581f4e29026704d',
    quote: 'Everlyn-1 is a paradigm shift. Its ability to maintain coherence over long sequences while preserving photorealism is something we thought was years away. The Lyn team has built a masterpiece of engineering.',
  },
  {
    name: 'Kenji Tanaka',
    title: 'Indie Game Director, Pixel-Forge Studios',
    avatar: 'https://i.pravatar.cc/150?u=a042581f4e29026705d',
    quote: 'For a small studio like ours, Lyn is a force multiplier. We can now generate cinematic-quality assets and interactive NPC dialogue in a fraction of the time. The open-source model is a gift to the creative community.',
  },
  {
    name: 'Dr. Evelyn Reed',
    title: 'Digital Humanist & Artist',
    avatar: 'https://i.pravatar.cc/150?u=a042581f4e29026706d',
    quote: 'The concept of an "open dream machine" is profound. Lyn provides a new canvas for digital art, one that is dynamic, interactive, and deeply collaborative. It challenges our very definition of creation.',
  },
  {
    name: 'Marcus Holloway',
    title: 'Founder, LearnSphere EdTech',
    avatar: 'https://i.pravatar.cc/150?u=a042581f4e29026707d',
    quote: 'Integrating Lyn\'s agential tutors into our platform has been transformative. Student engagement has increased by over 200%. It’s the most effective, scalable, and personalized learning tool I’ve ever seen.',
  },
   {
    name: 'Fatima Al-Jamil',
    title: 'VFX Supervisor, Eidolon Pictures',
    avatar: 'https://i.pravatar.cc/150?u=a042581f4e29026708d',
    quote: 'The fine-tuning capabilities of Everlyn-1 are extraordinary. We trained it on our archival footage, and it now generates historically accurate scenes with incredible detail. It has saved us thousands of production hours.',
  },
  {
    name: 'Javier "Hex" Morales',
    title: 'Lead Protocol Architect, CypherDAO',
    avatar: 'https://i.pravatar.cc/150?u=a042581f4e29026709d',
    quote: 'The decentralized AAPI is not just an API; it\'s a blueprint for a more equitable digital future. It provides the secure, transparent, and composable infrastructure needed for true human-AI co-creation on the open web.',
  },
];

export default function Testimonials() {
  return (
    <section id="testimonials" className="py-16 md:py-24 bg-secondary/50">
      <div className="container mx-auto">
        <div className="text-center space-y-4 mb-12">
          <h2 className="font-headline text-3xl md:text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-b from-foreground to-foreground/70">Voices of the Vanguard</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">Our technology is already empowering the world\'s leading innovators. Hear from the pioneers who are building the future, one frame at a time, with the LynVerse ecosystem.</p>
        </div>
        <Carousel
          opts={{
            align: 'start',
            loop: true,
          }}
          className="w-full max-w-5xl mx-auto"
        >
          <CarouselContent>
            {testimonials.map((testimonial, index) => (
              <CarouselItem key={index} className="md:basis-1/2 lg:basis-1/3">
                <div className="p-2 [perspective:1000px]">
                  <Card className="h-full flex flex-col transition-all duration-300 hover:shadow-xl bg-background/50 backdrop-blur-sm border-white/10 hover:-translate-y-2 transform hover:[transform:rotateX(5deg)]">
                    <CardContent className="p-6 flex flex-col items-center text-center flex-grow">
                      <Avatar className="w-16 h-16 mb-4 ring-2 ring-primary ring-offset-4 ring-offset-background shadow-lg">
                        <AvatarImage src={testimonial.avatar} alt={testimonial.name} />
                        <AvatarFallback>{testimonial.name.split(' ').map(n => n[0]).join('')}</AvatarFallback>
                      </Avatar>
                       <p className="italic text-lg mb-4 text-foreground/80 flex-grow">"{testimonial.quote}"</p>
                      <div className="mt-auto">
                        <p className="font-semibold font-headline">{testimonial.name}</p>
                        <p className="text-sm text-muted-foreground">{testimonial.title}</p>
                      </div>
                    </CardContent>
                  </Card>
                </div>
              </CarouselItem>
            ))}
          </CarouselContent>
          <CarouselPrevious className="transform hover:scale-110 transition-transform -left-4" />
          <CarouselNext className="transform hover:scale-110 transition-transform -right-4" />
        </Carousel>
      </div>
    </section>
  );
}
