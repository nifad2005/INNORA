import Link from 'next/link';
import { Card, CardContent, CardHeader, CardTitle, CardFooter } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { ArrowRight, Briefcase, BrainCircuit, Lightbulb, CalendarClock, Sparkles } from 'lucide-react';

const features = [
  {
    title: 'Business Solution Generator',
    description: 'Get AI-powered solutions for your complex business problems.',
    icon: Briefcase,
    href: '/business-solution',
    cta: 'Solve a Problem',
  },
  {
    title: 'Mindset Coaching Tool',
    description: 'Receive personalized strategies to overcome challenges and achieve your goals.',
    icon: BrainCircuit,
    href: '/mindset-coaching',
    cta: 'Coach Me',
  },
  {
    title: 'Creative Solution Brainstormer',
    description: 'Break through creative blocks with innovative ideas from our AI.',
    icon: Lightbulb,
    href: '/creative-solution',
    cta: 'Brainstorm Ideas',
  },
  {
    title: 'Future Planning Forecaster',
    description: 'Predict future hurdles and get advice on how to navigate them successfully.',
    icon: CalendarClock,
    href: '/future-planning',
    cta: 'Forecast Future',
  },
];

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen bg-background">
      <header className="container mx-auto px-4 sm:px-6 lg:px-8 py-6">
        <div className="flex items-center gap-2">
          <Sparkles className="w-8 h-8 text-primary" />
          <h1 className="text-2xl font-bold">Innora Solutions Hub</h1>
        </div>
      </header>

      <main className="flex-grow container mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-20">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="text-4xl font-extrabold tracking-tight sm:text-5xl md:text-6xl">
            AI-Powered Consultancy for Modern Challenges
          </h2>
          <p className="mt-6 text-xl text-muted-foreground">
            Innora provides tailored solutions for your business, mindset, creativity, and future plans. Let our AI be your guide to success.
          </p>
          <div className="mt-8">
            <Button size="lg" asChild>
              <Link href="/business-solution">
                Get Started for Free <ArrowRight className="ml-2 h-5 w-5" />
              </Link>
            </Button>
          </div>
        </div>

        <div className="mt-20 grid gap-8 md:grid-cols-2 lg:grid-cols-4">
          {features.map((feature) => (
            <Card key={feature.title} className="flex flex-col hover:shadow-lg transition-shadow duration-300">
              <CardHeader>
                <div className="bg-primary/10 p-4 rounded-lg w-16 h-16 flex items-center justify-center">
                  <feature.icon className="w-8 h-8 text-primary" />
                </div>
              </CardHeader>
              <CardContent className="flex-grow">
                <CardTitle className="text-xl mb-2">{feature.title}</CardTitle>
                <p className="text-muted-foreground">{feature.description}</p>
              </CardContent>
              <CardFooter>
                <Button variant="outline" className="w-full" asChild>
                  <Link href={feature.href}>
                    {feature.cta}
                  </Link>
                </Button>
              </CardFooter>
            </Card>
          ))}
        </div>
      </main>

      <footer className="container mx-auto px-4 sm:px-6 lg:px-8 py-6 text-center text-muted-foreground">
        <p>&copy; {new Date().getFullYear()} Innora Solutions Hub. All rights reserved.</p>
      </footer>
    </div>
  );
}
