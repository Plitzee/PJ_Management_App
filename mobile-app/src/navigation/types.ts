export type AuthStackParamList = {
  Login: undefined;
  Register: undefined;
};

export type MainTabParamList = {
  Home: undefined;
  Modules: undefined;
  Profile: undefined;
  Settings: undefined;
};

export type RootStackParamList = {
  MainTabs: undefined;
  Detail: { taskId: string };
  ProjectDetail: {
    projectId: string;
  };
  Feature: {
    feature:
      | 'communication'
      | 'projects'
      | 'workload'
      | 'hr'
      | 'attendance'
      | 'leave'
      | 'meetings'
      | 'documents'
      | 'reports'
      | 'employeeReports'
      | 'managerDashboard';
  };
};
