"use client";

import { z } from 'zod';
import { AiToolUi } from '@/components/ai-tool-ui';
import { futurePlanningForecasterAction } from '@/app/actions';
import { type FuturePlanningForecasterOutput } from '@/ai/flows/future-planning-forecaster';

const formSchema = z.object({
  plans: z.string().min(10, { message: "Please describe your plans in at least 10 characters." }),
  concerns: z.string().min(10, { message: "Please describe your concerns in at least 10 characters." }),
});

export default function FuturePlanningPage() {
  const renderOutput = (output: FuturePlanningForecasterOutput) => (
    <div className="space-y-6">
      <div>
        <h3 className="text-xl font-semibold">Predicted Challenges:</h3>
        <p className="mt-2 text-base">{output.predictions}</p>
      </div>
      <div>
        <h3 className="text-xl font-semibold">Suggested Solutions:</h3>
        <p className="mt-2 text-base">{output.solutions}</p>
      </div>
    </div>
  );

  return (
    <AiToolUi
      formSchema={formSchema}
      formFields={[
        { name: 'plans', label: 'Your Future Plans', placeholder: 'e.g., "I plan to start my own tech company in 5 years, focusing on AI-driven education tools."' },
        { name: 'concerns', label: 'Your Concerns', placeholder: 'e.g., "I am worried about securing initial funding and competing with established companies."' },
      ]}
      action={futurePlanningForecasterAction}
      renderOutput={renderOutput}
      title="Future Planning Forecaster"
      description="Outline your future plans and concerns. Our AI will forecast potential challenges and suggest proactive solutions."
    />
  );
}
