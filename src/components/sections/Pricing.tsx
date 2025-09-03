import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Check, Star } from 'lucide-react';

const tiers = [
  {
    name: 'Explorer',
    price: 'Free Forever',
    description: 'Perfect for individuals, students, and open-source contributors ready to explore the future of video AI.',
    features: ['2,500 API calls/month', 'Access to Everlyn-1 standard model', 'Community Discord & forum support', 'Watermarked video outputs (720p)', 'Basic project analytics', 'Access to core SDKs'],
  },
  {
    name: 'Creator',
    price: '$99',
    priceSuffix: '/ month',
    description: 'For professional creators, startups, and small businesses building next-generation applications.',
    features: ['100,000 API calls/month', 'Access to Everlyn-1 premium models', 'No watermarks, 1080p outputs', 'Priority email & chat support', 'Advanced analytics & usage dashboard', 'Early access to new features & models', '4 hours of model fine-tuning compute'],
    isFeatured: true,
  },
  {
    name: 'Enterprise',
    price: 'Let\'s Talk',
    description: 'Custom-built solutions for large-scale deployment, mission-critical applications, and dedicated support.',
    features: ['Unlimited API calls & volume discounts', 'Bespoke model fine-tuning & development', 'On-premise or private cloud deployment', '24/7 dedicated engineering support & SLAs', 'Dedicated, scalable infrastructure', 'Full data ownership & advanced security', 'Custom integrations & consulting'],
  },
];

export default function Pricing() {
  return (
    <section id="pricing" className="py-16 md:py-24 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-t from-background to-secondary/30 -z-10"></div>
        <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_800px_at_100%_200px,#a855f722,transparent)] -z-10"></div>
      <div className="container mx-auto">
        <div className="text-center space-y-4 mb-12">
          <h2 className="font-headline text-3xl md:text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-b from-foreground to-foreground/70">Pricing That Scales With You</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">Our plans are designed to be fair, transparent, and flexible. Start for free, grow your usage as you succeed, and never pay for more than you need. The revolution will be affordable.</p>
        </div>
        <div className="grid lg:grid-cols-3 gap-8 [perspective:1500px]">
          {tiers.map((tier) => (
            <Card key={tier.name} className={`flex flex-col transition-all duration-500 transform-gpu hover:shadow-2xl hover:-translate-y-4 hover:[transform:rotateX(5deg)] bg-background/80 backdrop-blur-sm border-white/10 ${tier.isFeatured ? 'border-primary ring-2 ring-primary shadow-lg shadow-primary/20 hover:shadow-primary/40 relative' : 'hover:shadow-xl'}`}>
              {tier.isFeatured && (
                <div className="absolute top-0 right-4 -mt-4 bg-primary text-primary-foreground px-4 py-1 rounded-full text-sm font-bold flex items-center gap-1 shadow-lg">
                  <Star className="w-4 h-4" />
                  Most Popular
                </div>
              )}
              <CardHeader>
                <CardTitle className="font-headline text-2xl">{tier.name}</CardTitle>
                <div className="text-4xl font-bold font-headline">
                  {tier.price}
                  {tier.priceSuffix && <span className="text-lg font-normal text-muted-foreground">{tier.priceSuffix}</span>}
                </div>
                <CardDescription>{tier.description}</CardDescription>
              </CardHeader>
              <CardContent className="flex-grow space-y-6">
                
                <ul className="space-y-3">
                  {tier.features.map((feature) => (
                    <li key={feature} className="flex items-start gap-3">
                      <Check className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
              <CardFooter>
                <Button className="w-full transform hover:scale-105 transition-transform" variant={tier.isFeatured ? 'default' : 'outline'} size="lg">
                  {tier.name === 'Enterprise' ? 'Contact Sales' : 'Get Started'}
                </Button>
              </CardFooter>
            </Card>
          ))}
        </div>
        <div className="text-center mt-16 text-muted-foreground">
          <p>All plans come with access to our comprehensive documentation and developer community.</p>
          <p>Need more resources? <a href="#contact" className="text-primary hover:underline">Contact us</a> for custom solutions.</p>
        </div>
      </div>
    </section>
  );
}
