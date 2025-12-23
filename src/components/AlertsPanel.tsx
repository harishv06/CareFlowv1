'use client';

import { useState } from 'react';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { useToast } from '@/hooks/use-toast';
import { Send } from 'lucide-react';

const AlertsPanel = () => {
  const [message, setMessage] = useState('');
  const { toast } = useToast();

  const handleSendAlert = () => {
    if (message.trim() === '') {
      toast({
        title: 'Error',
        description: 'Message cannot be empty.',
        variant: 'destructive',
      });
      return;
    }

    // In a real app, this would trigger a backend service to send SMS
    console.log('Sending SMS:', message);

    toast({
      title: 'Success',
      description: 'SMS alert has been sent to patients.',
    });
    setMessage('');
  };
  
  const handleTemplateClick = (template: string) => {
    setMessage(template);
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>Alerts & Notifications</CardTitle>
        <CardDescription>Send SMS alerts to patients in the queue.</CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
            <Button variant="outline" size="sm" onClick={() => handleTemplateClick("The doctor is running late. We appreciate your patience.")}>Doctor Delayed</Button>
            <Button variant="outline" size="sm" onClick={() => handleTemplateClick("The lab is temporarily closed. We will notify you when it reopens.")}>Lab Closed</Button>
            <Button variant="outline" size="sm" onClick={() => handleTemplateClick("The system is experiencing technical difficulties. Please bear with us.")}>System Issue</Button>
            <Button variant="outline" size="sm" onClick={() => handleTemplateClick("The OPD is experiencing high patient volume. Expect longer wait times.")}>High Volume</Button>
        </div>
        <Textarea
          placeholder="Type your custom message here..."
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          rows={4}
        />
      </CardContent>
      <CardFooter>
        <Button onClick={handleSendAlert} size="lg" className="w-full">
          <Send className="mr-2 h-4 w-4" />
          Send SMS Alert
        </Button>
      </CardFooter>
    </Card>
  );
};

export default AlertsPanel;
