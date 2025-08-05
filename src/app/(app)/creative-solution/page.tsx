"use client";

import { z } from 'zod';
import { AiToolUi } from '@/components/ai-tool-ui';
import { creativeSolutionBrainstormerAction } from '@/app/actions';
import { type CreativeSolutionBrainstormerOutput } from '@/ai/flows/creative-solution-brainstormer';

const formSchema = z.object({
  projectDetails: z.string().min(20, {
    message: "Please describe your project or challenge in at least 20 characters.",
  }),
});

export default function CreativeSolutionPage() {
  const renderOutput = (output: CreativeSolutionBrainstormerOutput) => (
    <div className="space-y-4">
      <h3 className="text-xl font-semibold">Innovative Ideas:</h3>
      <ul className="list-disc pl-6 space-y-2">
        {output.solutions.map((solution, index) => (
          <li key={index} className="text-base">{solution}</li>
        ))}
      </ul>
    </div>
  );

  return (
    <AiToolUi
      formSchema={formSchema}
      formFields={[{ name: 'projectDetails', label: 'Creative Project or Challenge', placeholder: 'e.g., "I need a unique marketing campaign for a new eco-friendly coffee brand."' }]}
      action={creativeSolutionBrainstormerAction}
      renderOutput={renderOutput}
      title="Creative Solution Brainstormer"
      description="Feeling stuck? Describe your creative challenge, and let our AI brainstorm innovative solutions for you."
    />
  );
}
