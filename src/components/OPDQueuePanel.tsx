'use client';

import { useState } from 'react';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Play, Pause, SkipForward, RotateCcw } from 'lucide-react';

const OPDQueuePanel = () => {
  const [currentToken, setCurrentToken] = useState(0);
  const [isQueueActive, setIsQueueActive] = useState(false);

  const handleNext = () => {
    if (isQueueActive) {
      setCurrentToken((prev) => prev + 1);
    }
  };

  const handleToggleQueue = () => {
    setIsQueueActive((prev) => !prev);
    if(currentToken === 0 && !isQueueActive) {
      setCurrentToken(1);
    }
  };
  
  const handleReset = () => {
    setCurrentToken(0);
    setIsQueueActive(false);
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>OPD Queue Management</CardTitle>
        <CardDescription>Control the patient queue for the main OPD.</CardDescription>
      </CardHeader>
      <CardContent className="grid grid-cols-2 gap-4 text-center">
        <div>
          <p className="text-sm font-medium text-muted-foreground">Current Token</p>
          <p className="text-5xl font-bold">{currentToken > 0 ? currentToken : '-'}</p>
        </div>
        <div>
          <p className="text-sm font-medium text-muted-foreground">Next Token</p>
          <p className="text-5xl font-bold text-muted-foreground">
            {currentToken > 0 ? currentToken + 1 : '-'}
          </p>
        </div>
      </CardContent>
      <CardFooter className="grid grid-cols-3 gap-2">
        <Button onClick={handleToggleQueue} variant="outline" size="lg">
          {isQueueActive ? <Pause /> : <Play />}
          <span className="ml-2">{isQueueActive ? 'Pause' : 'Start'}</span>
        </Button>
        <Button onClick={handleNext} disabled={!isQueueActive} size="lg">
          <SkipForward />
          <span className="ml-2">Next</span>
        </Button>
         <Button onClick={handleReset} variant="destructive" size="lg">
          <RotateCcw />
          <span className="ml-2">Reset</span>
        </Button>
      </CardFooter>
    </Card>
  );
};

export default OPDQueuePanel;
