'use client';

import type { Dispatch, SetStateAction } from 'react';
import { CheckCircle2, Clock, XCircle } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Label } from '@/components/ui/label';
import { cn } from '@/lib/utils';
import type { Doctor, DoctorStatus } from '@/lib/data';

interface DoctorStatusPanelProps {
  doctors: Doctor[];
  setDoctors: Dispatch<SetStateAction<Doctor[]>>;
}

const statusOptions: { value: DoctorStatus; icon: React.ReactNode; label: string }[] = [
  { value: 'Available', icon: <CheckCircle2 className="text-green-500" />, label: 'Available' },
  { value: 'Busy', icon: <Clock className="text-yellow-500" />, label: 'Busy' },
  { value: 'Not Available', icon: <XCircle className="text-red-500" />, label: 'Not Available' },
];

const DoctorStatusPanel = ({ doctors, setDoctors }: DoctorStatusPanelProps) => {
  const handleStatusChange = (doctorId: number, newStatus: DoctorStatus) => {
    setDoctors((prevDoctors) =>
      prevDoctors.map((doc) => (doc.id === doctorId ? { ...doc, status: newStatus } : doc))
    );
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle>Doctor Status</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="grid gap-6">
          {doctors.map((doctor) => (
            <div key={doctor.id} className="grid grid-cols-[1fr_auto] items-center gap-4">
              <div>
                <p className="font-semibold">{doctor.name}</p>
                <p className="text-sm text-muted-foreground">{doctor.department}</p>
              </div>
              <RadioGroup
                value={doctor.status}
                onValueChange={(value: DoctorStatus) => handleStatusChange(doctor.id, value)}
                className="flex items-center space-x-2"
              >
                {statusOptions.map(({ value, icon, label }) => {
                  const isActive = doctor.status === value;
                  return (
                    <div key={value}>
                      <RadioGroupItem value={value} id={`${doctor.id}-${value}`} className="sr-only" />
                      <Label
                        htmlFor={`${doctor.id}-${value}`}
                        className={cn(
                          'flex flex-col items-center justify-center rounded-md border-2 border-muted bg-popover p-2 hover:bg-accent hover:text-accent-foreground cursor-pointer w-24 h-16',
                          isActive ? 'border-primary' : ''
                        )}
                      >
                        {icon}
                        <span className="mt-1 text-xs font-normal">{label}</span>
                      </Label>
                    </div>
                  );
                })}
              </RadioGroup>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
};

export default DoctorStatusPanel;
