"use client";

import { useState } from 'react';
import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Loader2, Wand2 } from 'lucide-react';

interface Scene {
  id: number;
  prompt: string;
  imageSrc: string;
}

const initialScenes: Scene[] = [
  { id: 1, prompt: 'A futuristic cityscape at dusk', imageSrc: 'https://picsum.photos/600/400?random=1' },
  { id: 2, prompt: 'An enchanted forest with glowing flora', imageSrc: 'https://picsum.photos/600/400?random=2' },
  { id: 3, prompt: 'A serene alien planet with two suns', imageSrc: 'https://picsum.photos/600/400?random=3' },
];

export default function CategoryExploration() {
  const [prompt, setPrompt] = useState('');
  const [scenes, setScenes] = useState<Scene[]>(initialScenes);
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!prompt.trim() || isLoading) return;

    setIsLoading(true);
    try {
      // Simulating an async operation
      await new Promise(resolve => setTimeout(resolve, 1000));

      const newScene: Scene = {
        id: Date.now(),
        prompt,
        imageSrc: `https://picsum.photos/600/400?random=${Date.now()}`,
      };
      setScenes(prevScenes => [newScene, ...prevScenes]);
      setPrompt('');
    } catch (error) {
      console.error('Failed to generate scene:', error);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <section id="category-exploration" className="py-16 md:py-24">
      <div className="container mx-auto">
        <div className="text-center space-y-4 mb-12">
          <h2 className="font-headline text-3xl md:text-4xl font-bold">Explore Everlyn's Capabilities</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Use our tool to generate new scenes. Enter a prompt to see what Everlyn can create.
          </p>
        </div>
        <form onSubmit={handleSubmit} className="flex gap-2 max-w-xl mx-auto mb-12">
          <Input
            type="text"
            value={prompt}
            onChange={(e) => setPrompt(e.target.value)}
            placeholder="e.g., A robot walking a dog on Mars"
            disabled={isLoading}
          />
          <Button type="submit" disabled={isLoading}>
            {isLoading ? <Loader2 className="animate-spin" /> : <Wand2 />}
            <span className="ml-2 hidden md:inline">Generate</span>
          </Button>
        </form>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {scenes.map((scene) => (
            <Card key={scene.id} className="overflow-hidden group">
              <CardHeader className="p-0">
                <Image
                  src={scene.imageSrc}
                  alt={scene.prompt}
                  width={600}
                  height={400}
                  className="w-full h-auto object-cover transition-transform duration-300 group-hover:scale-105"
                  data-ai-hint="futuristic scene"
                />
              </CardHeader>
              <CardContent>
                <CardFooter className="pt-4">
                  <p className="text-sm text-muted-foreground">{scene.prompt}</p>
                </CardFooter>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
