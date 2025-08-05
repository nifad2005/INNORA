"use client";

import { z } from 'zod';
import { AiToolUi } from '@/components/ai-tool-ui';
import { generateBusinessSolutionAction } from '@/app/actions';
import { type BusinessSolutionOutput } from '@/ai/flows/business-solution-generator';

const formSchema = z.object({
  problemDescription: z.string().min(20, {
    message: "Please describe your business problem in at least 20 characters.",
  }),
});

export default function BusinessSolutionPage() {
  const renderOutput = (output: BusinessSolutionOutput) => (
    <div className="space-y-4">
      <h3 className="text-xl font-semibold">Suggested Solutions:</h3>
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
      formFields={[{ name: 'problemDescription', label: 'Business Problem', placeholder: 'e.g., "We are struggling with customer retention and our marketing campaigns are not effective."' }]}
      action={generateBusinessSolutionAction}
      renderOutput={renderOutput}
      title="Business Solution Generator"
      description="Describe your business challenge, and our AI will generate potential solutions to help you move forward."
    />
  );
}
