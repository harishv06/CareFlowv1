'use client';

import { useState } from 'react';
import { doctorsData, labsData, type Doctor, type Lab } from '@/lib/data';
import DoctorStatusPanel from './DoctorStatusPanel';
import LabStatusPanel from './LabStatusPanel';
import OPDQueuePanel from './OPDQueuePanel';
import AlertsPanel from './AlertsPanel';

const Dashboard = () => {
  const [doctors, setDoctors] = useState<Doctor[]>(doctorsData);
  const [labs, setLabs] = useState<Lab[]>(labsData);

  return (
    <div className="grid gap-4 md:grid-cols-2 md:gap-8 lg:grid-cols-3">
      <div className="lg:col-span-2">
        <DoctorStatusPanel doctors={doctors} setDoctors={setDoctors} />
      </div>
      <OPDQueuePanel />
      <div className="lg:col-span-3">
        <LabStatusPanel labs={labs} setLabs={setLabs} />
      </div>
       <div className="lg:col-span-3">
        <AlertsPanel />
       </div>
    </div>
  );
};

export default Dashboard;
