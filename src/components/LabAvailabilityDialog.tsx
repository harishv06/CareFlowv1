'use client';

import { useEffect, useState } from 'react';
import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { zodResolver } from '@hookform/resolvers/zod';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { Loader2, Lightbulb } from 'lucide-react';
import type { Lab, LabTestStatus } from '@/lib/data';
import { getAIAdjustment } from '@/app/actions';

interface LabAvailabilityDialogProps {
  lab: Lab;
  isOpen: boolean;
  onClose: () => void;
  onUpdate: (labId: number, newAvailability: LabTestStatus) => void;
}

const formSchema = z.object({
  technicianOverrideReason: z.string().optional(),
  adjustedAvailability: z.enum(['Open', 'Busy', 'Closed']),
});

const LabAvailabilityDialog = ({ lab, isOpen, onClose, onUpdate }: LabAvailabilityDialogProps) => {
  const [aiExplanation, setAiExplanation] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      technicianOverrideReason: '',
      adjustedAvailability: lab.currentAvailability,
    },
  });

  useEffect(() => {
    if (isOpen) {
      setIsLoading(true);
      setAiExplanation('');
      form.reset({
        technicianOverrideReason: '',
        adjustedAvailability: lab.currentAvailability,
      });

      const fetchInitialExplanation = async () => {
        const result = await getAIAdjustment({
          labName: lab.name,
          testName: lab.testName,
          aiPredictedAvailability: lab.aiPredictedAvailability,
        });
        setAiExplanation(result.aiExplanation);
        setIsLoading(false);
      };
      fetchInitialExplanation();
    }
  }, [isOpen, lab, form]);

  const onSubmit = async (values: z.infer<typeof formSchema>) => {
    setIsLoading(true);
    const result = await getAIAdjustment({
      labName: lab.name,
      testName: lab.testName,
      aiPredictedAvailability: lab.aiPredictedAvailability,
      technicianOverrideReason: values.technicianOverrideReason,
    });
    setAiExplanation(result.aiExplanation);
    onUpdate(lab.id, values.adjustedAvailability);
    setIsLoading(false);
    onClose();
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-[425px]">
        <DialogHeader>
          <DialogTitle>Adjust Availability: {lab.testName}</DialogTitle>
          <DialogDescription>
            Override the AI prediction for the {lab.name}. Your changes will be reflected instantly.
          </DialogDescription>
        </DialogHeader>

        <Alert>
          <Lightbulb className="h-4 w-4" />
          <AlertTitle>AI Explanation</AlertTitle>
          <AlertDescription>
            {isLoading && !aiExplanation ? (
              <div className="flex items-center gap-2">
                <Loader2 className="h-4 w-4 animate-spin" />
                <span>Fetching explanation...</span>
              </div>
            ) : (
              aiExplanation || 'No explanation available.'
            )}
          </AlertDescription>
        </Alert>

        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
            <FormField
              control={form.control}
              name="adjustedAvailability"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Manual Status</FormLabel>
                  <Select onValueChange={field.onChange} defaultValue={field.value}>
                    <FormControl>
                      <SelectTrigger>
                        <SelectValue placeholder="Select new status" />
                      </SelectTrigger>
                    </FormControl>
                    <SelectContent>
                      <SelectItem value="Open">Open</SelectItem>
                      <SelectItem value="Busy">Busy</SelectItem>
                      <SelectItem value="Closed">Closed</SelectItem>
                    </SelectContent>
                  </Select>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="technicianOverrideReason"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Reason for Override (Optional)</FormLabel>
                  <FormControl>
                    <Textarea placeholder="e.g., Key equipment just failed, expect delays." {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <DialogFooter>
              <Button type="button" variant="ghost" onClick={onClose}>
                Cancel
              </Button>
              <Button type="submit" disabled={isLoading}>
                {isLoading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                Save Changes
              </Button>
            </DialogFooter>
          </form>
        </Form>
      </DialogContent>
    </Dialog>
  );
};

export default LabAvailabilityDialog;
