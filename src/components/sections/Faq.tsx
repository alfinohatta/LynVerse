"use client";

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';

const predefinedFaqs = [
  {
    question: 'What is Lyn, and why is it called an "open dream machine"?',
    answer: 'Lyn is the world\'s first open-source foundational video model and multimodal agential ecosystem. We call it an "open dream machine" because it provides universally accessible, state-of-the-art tools for anyone to create, interact with, and build upon hyper-realistic video content, turning imagination into digital reality.',
  },
  {
    question: 'How does the Everlyn-1 model differ from other video AI models?',
    answer: 'Everlyn-1 excels in three key areas: 1) Hyper-realism and coherence over extended durations (up to a minute or more). 2) Low-latency generation, making real-time applications feasible. 3) Native interactivity, enabling the creation of responsive AI agents rather than just static video clips.',
  },
  {
    question: 'What are Agent APIs (AAPIs) and how do they work?',
    answer: 'AAPIs are our open-source protocol for AI-to-AI and human-to-AI communication. They allow developers to create, deploy, and manage intelligent video agents that can perform tasks, interact with users, and even collaborate with other agents across a decentralized network, creating a true ecosystem of intelligence.',
  },
  {
    question: 'Can I fine-tune a model on my own data?',
    answer: 'Yes! Our "Creator" and "Enterprise" plans offer compute resources and dedicated support for fine-tuning our foundational models on your proprietary datasets. This allows you to create specialized agents, unique artistic styles, or video analysis tools tailored to your specific needs.',
  },
  {
    question: 'What does "building in public" mean for Lyn?',
    answer: 'It means we are committed to radical transparency. Our code is open-source, our development roadmap is public, and our decision-making processes are community-driven. We believe this approach fosters trust, accelerates innovation, and ensures the technology we build is aligned with the collective good.',
  },
  {
    question: 'How does the decentralized protocol ensure fairness and security?',
    answer: 'Our protocol uses cryptographic principles and distributed consensus mechanisms to create a trustless network. This ensures that data ownership is respected, computation is verifiable, and value created within the ecosystem is distributed equitably among participants, from data contributors to model developers.',
  },
  {
    question: 'What are the hardware requirements for using Lyn?',
    answer: 'While training and fine-tuning models require significant computational power (which we provide via our cloud), generating video through our API is highly accessible. If you have a standard internet connection, you can generate and interact with video content from almost any device, from a laptop to a smartphone.',
  },
  {
    question: 'How can I contribute to the Lyn open-source project?',
    answer: 'There are many ways to contribute! You can contribute code to our repositories on GitHub, help improve our documentation, train and share your own fine-tuned models, or participate in governance discussions on our community Discord. We welcome all who share our vision.',
  },
];

export default function Faq() {
  return (
    <section id="faq" className="py-16 md:py-24 relative">
       <div className="absolute inset-0 bg-gradient-to-b from-background to-secondary/30 -z-10"></div>
      <div className="container mx-auto max-w-4xl">
        <div className="text-center space-y-4 mb-12">
          <h2 className="font-headline text-3xl md:text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-b from-foreground to-foreground/70">Clearing the Picture</h2>
          <p className="text-lg text-muted-foreground">Your questions answered. Here’s everything you need to know about our technology, our mission, and how you can be part of the open video revolution.</p>
        </div>
        <Accordion type="single" collapsible className="w-full space-y-4">
          {predefinedFaqs.map((faq, index) => (
            <AccordionItem key={index} value={`item-${index}`} className="border-b-0 rounded-lg shadow-md hover:shadow-lg transition-all duration-300 bg-background/50 backdrop-blur-sm border-white/10 hover:border-primary/20 hover:bg-background/80 hover:-translate-y-1">
              <AccordionTrigger className="text-lg px-6 py-4 text-left font-semibold">{faq.question}</AccordionTrigger>
              <AccordionContent className="text-base text-muted-foreground px-6 pb-6">{faq.answer}</AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </section>
  );
}
