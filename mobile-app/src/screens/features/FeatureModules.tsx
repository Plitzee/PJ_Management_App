import React from 'react';
import { RootStackParamList } from '@/navigation/types';
import { AttendanceModule } from '@/screens/features/modules/AttendanceModule';
import { CommunicationModule } from '@/screens/features/modules/CommunicationModule';
import { DocumentsModule } from '@/screens/features/modules/DocumentsModule';
import { EmployeeReportsModule } from '@/screens/features/modules/EmployeeReportsModule';
import { HRModule } from '@/screens/features/modules/HRModule';
import { LeaveModule } from '@/screens/features/modules/LeaveModule';
import { ManagerDashboardModule } from '@/screens/features/modules/ManagerDashboardModule';
import { MeetingsModule } from '@/screens/features/modules/MeetingsModule';
import { ProjectsModule } from '@/screens/features/modules/ProjectsModule';
import { ReportsModule } from '@/screens/features/modules/ReportsModule';
import { WorkloadModule } from '@/screens/features/modules/WorkloadModule';

type FeatureKey = RootStackParamList['Feature']['feature'];

export function FeatureModules({ feature }: { feature: FeatureKey }) {
  const map: Record<FeatureKey, React.ReactElement> = {
    communication: <CommunicationModule />,
    projects: <ProjectsModule />,
    workload: <WorkloadModule />,
    hr: <HRModule />,
    attendance: <AttendanceModule />,
    leave: <LeaveModule />,
    meetings: <MeetingsModule />,
    documents: <DocumentsModule />,
    reports: <ReportsModule />,
    employeeReports: <EmployeeReportsModule />,
    managerDashboard: <ManagerDashboardModule />
  };

  return map[feature];
}
