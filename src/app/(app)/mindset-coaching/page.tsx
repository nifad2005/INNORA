"use client";

import { z } from 'zod';
import { AiToolUi } from '@/components/ai-tool-ui';
import { generateMindsetCoachingAction } from '@/app/actions';
import { type GenerateMindsetOutput } from '@/ai/flows/mindset-coaching';

const formSchema = z.object({
  goals: z.string().min(10, { message: "Please describe your goals in at least 10 characters." }),
  challenges: z.string().min(10, { message: "Please describe your challenges in at least 10 characters." }),
});

export default function MindsetCoachingPage() {
  const renderOutput = (output: GenerateMindsetOutput) => (
    <div className="space-y-4">
      <h3 className="text-xl font-semibold">Personalized Mindset Strategies:</h3>
      <ul className="list-disc pl-6 space-y-2">
        {output.strategies.map((strategy, index) => (
          <li key={index} className="text-base">{strategy}</li>
        ))}
      </ul>
    </div>
  );

  return (
    <AiToolUi
      formSchema={formSchema}
      formFields={[
        { name: 'goals', label: 'Your Goals', placeholder: 'e.g., "I want to be more confident in presentations and lead my team more effectively."' },
        { name: 'challenges', label: 'Your Challenges', placeholder: 'e.g., "I get nervous when public speaking and often procrastinate on big projects."' },
      ]}
      action={generateMindsetCoachingAction}
      renderOutput={renderOutput}
      title="Mindset Coaching Tool"
      description="Share your goals and challenges to receive personalized mindset coaching strategies from our AI."
    />
  );
}
