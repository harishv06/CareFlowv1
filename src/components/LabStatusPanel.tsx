'use client';

import type { Dispatch, SetStateAction } from 'react';
import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import type { Lab, LabTestStatus } from '@/lib/data';
import { cn } from '@/lib/utils';
import LabAvailabilityDialog from './LabAvailabilityDialog';

interface LabStatusPanelProps {
  labs: Lab[];
  setLabs: Dispatch<SetStateAction<Lab[]>>;
}

const LabStatusPanel = ({ labs, setLabs }: LabStatusPanelProps) => {
  const [editingLab, setEditingLab] = useState<Lab | null>(null);

  const getStatusColor = (status: LabTestStatus) => {
    switch (status) {
      case 'Open':
        return 'bg-green-500';
      case 'Busy':
        return 'bg-yellow-500';
      case 'Closed':
        return 'bg-red-500';
    }
  };

  const getEquipmentStatusVariant = (status: Lab['equipmentStatus']): 'default' | 'secondary' | 'destructive' => {
      switch (status) {
          case 'Operational': return 'default';
          case 'Maintenance': return 'secondary';
          case 'Out of Order': return 'destructive';
      }
  }

  const handleUpdateLab = (labId: number, newAvailability: LabTestStatus) => {
    setLabs(prevLabs => 
      prevLabs.map(lab => 
        lab.id === labId ? { ...lab, currentAvailability: newAvailability } : lab
      )
    );
  };

  return (
    <>
      <Card>
        <CardHeader>
          <CardTitle>Lab Status Management</CardTitle>
          <CardDescription>Monitor and manage lab test and equipment availability.</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b">
                  <th className="p-2 text-left font-semibold">Lab / Test</th>
                  <th className="p-2 text-left font-semibold">Equipment Status</th>
                  <th className="p-2 text-left font-semibold">AI Prediction</th>
                  <th className="p-2 text-left font-semibold">Current Status</th>
                  <th className="p-2 text-left font-semibold">Action</th>
                </tr>
              </thead>
              <tbody>
                {labs.map((lab) => (
                  <tr key={lab.id} className="border-b">
                    <td className="p-2">
                      <div className="font-medium">{lab.name}</div>
                      <div className="text-muted-foreground">{lab.testName}</div>
                    </td>
                    <td className="p-2">
                      <Badge variant={getEquipmentStatusVariant(lab.equipmentStatus)}>{lab.equipmentStatus}</Badge>
                    </td>
                    <td className="p-2">
                      <div className="flex items-center gap-2">
                        <span className={cn('h-3 w-3 rounded-full', getStatusColor(lab.aiPredictedAvailability))} />
                        <span>{lab.aiPredictedAvailability}</span>
                      </div>
                    </td>
                    <td className="p-2">
                      <div className="flex items-center gap-2">
                        <span className={cn('h-3 w-3 rounded-full', getStatusColor(lab.currentAvailability))} />
                        <span className="font-semibold">{lab.currentAvailability}</span>
                      </div>
                    </td>
                    <td className="p-2">
                      <Button variant="outline" size="sm" onClick={() => setEditingLab(lab)}>
                        Adjust
                      </Button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>
      {editingLab && (
        <LabAvailabilityDialog
          lab={editingLab}
          isOpen={!!editingLab}
          onClose={() => setEditingLab(null)}
          onUpdate={handleUpdateLab}
        />
      )}
    </>
  );
};

export default LabStatusPanel;
