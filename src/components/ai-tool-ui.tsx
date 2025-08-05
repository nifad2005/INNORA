"use client";

import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Textarea } from '@/components/ui/textarea';
import { Button } from '@/components/ui/button';
import { useToast } from '@/hooks/use-toast';
import { Loader2, Wand2 } from 'lucide-react';

interface AiToolUiProps<TInput extends z.ZodType<any, any>, TOutput> {
  formSchema: TInput;
  formFields: {
    name: keyof z.infer<TInput>;
    label: string;
    placeholder: string;
  }[];
  action: (input: z.infer<TInput>) => Promise<{ data?: TOutput; error?: string }>;
  renderOutput: (output: TOutput) => React.ReactNode;
  title: string;
  description: string;
}

export function AiToolUi<TInput extends z.ZodType<any, any>, TOutput>({
  formSchema,
  formFields,
  action,
  renderOutput,
  title,
  description,
}: AiToolUiProps<TInput, TOutput>) {
  const [output, setOutput] = useState<TOutput | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const { toast } = useToast();

  const form = useForm<z.infer<TInput>>({
    resolver: zodResolver(formSchema),
    defaultValues: formFields.reduce((acc, field) => ({ ...acc, [field.name]: '' }), {}),
  });

  async function onSubmit(values: z.infer<TInput>) {
    setIsLoading(true);
    setOutput(null);
    const result = await action(values);
    setIsLoading(false);

    if (result.error) {
      toast({
        variant: 'destructive',
        title: 'An error occurred',
        description: result.error,
      });
    } else if (result.data) {
      setOutput(result.data);
    }
  }

  return (
    <div className="space-y-8 max-w-4xl mx-auto">
      <header>
        <h1 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">{title}</h1>
        <p className="mt-2 text-lg text-muted-foreground">{description}</p>
      </header>

      <Card>
        <CardContent className="p-6">
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
              {formFields.map((field) => (
                <FormField
                  key={field.name.toString()}
                  control={form.control}
                  name={field.name as any}
                  render={({ field: formField }) => (
                    <FormItem>
                      <FormLabel className="text-lg font-semibold">{field.label}</FormLabel>
                      <FormControl>
                        <Textarea
                          placeholder={field.placeholder}
                          className="min-h-[150px] text-base"
                          {...formField}
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              ))}
              <Button size="lg" type="submit" disabled={isLoading} className="w-full sm:w-auto">
                {isLoading ? (
                  <>
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                    Generating...
                  </>
                ) : (
                  <>
                    <Wand2 className="mr-2 h-4 w-4" />
                    Generate Solution
                  </>
                )}
              </Button>
            </form>
          </Form>
        </CardContent>
      </Card>

      {isLoading && (
        <Card className="animate-pulse">
          <CardHeader>
            <CardTitle>Generating your solution...</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center space-x-4">
              <Loader2 className="h-8 w-8 animate-spin text-primary" />
              <p>The AI is working its magic. Please wait a moment.</p>
            </div>
          </CardContent>
        </Card>
      )}

      {output && (
        <Card className="border-primary border-2 shadow-lg">
          <CardHeader>
            <CardTitle className="text-2xl text-primary">AI-Generated Solution</CardTitle>
          </CardHeader>
          <CardContent>
            {renderOutput(output)}
          </CardContent>
        </Card>
      )}
    </div>
  );
}
