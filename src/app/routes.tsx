import { createBrowserRouter, Navigate } from "react-router";
import { LoginPage } from "./pages/LoginPage";
import { EmployeeDashboard } from "./pages/EmployeeDashboard";
import { ManagerDashboard } from "./pages/ManagerDashboard";
import { CommunicationPage } from "./pages/CommunicationPage";
import { TasksPage } from "./pages/TasksPage";
import { ProjectsPage } from "./pages/ProjectsPage";
import { ProjectDetailPage } from "./pages/ProjectDetailPage";
import { HRPage } from "./pages/HRPage";
import { AttendancePage } from "./pages/AttendancePage";
import { LeavePage } from "./pages/LeavePage";
import { MeetingsPage } from "./pages/MeetingsPage";
import { DocumentsPage } from "./pages/DocumentsPage";
import { ReportsPage } from "./pages/ReportsPage";
import { EmployeeReportsPage } from "./pages/EmployeeReportsPage";
import { WorkloadPage } from "./pages/WorkloadPage";
import { MainLayout } from "./components/MainLayout";

export const router = createBrowserRouter([
  {
    path: "/",
    element: <Navigate to="/login" replace />,
  },
  {
    path: "/login",
    element: <LoginPage />,
  },
  {
    path: "/dashboard",
    element: <MainLayout />,
    children: [
      {
        index: true,
        element: <EmployeeDashboard />,
      },
      {
        path: "manager",
        element: <ManagerDashboard />,
      },
      {
        path: "communication",
        element: <CommunicationPage />,
      },
      {
        path: "tasks",
        element: <TasksPage />,
      },
      {
        path: "projects",
        element: <ProjectsPage />,
      },
      {
        path: "projects/:projectId",
        element: <ProjectDetailPage />,
      },
      {
        path: "workload",
        element: <WorkloadPage />,
      },
      {
        path: "hr",
        element: <HRPage />,
      },
      {
        path: "attendance",
        element: <AttendancePage />,
      },
      {
        path: "leave",
        element: <LeavePage />,
      },
      {
        path: "meetings",
        element: <MeetingsPage />,
      },
      {
        path: "documents",
        element: <DocumentsPage />,
      },
      {
        path: "reports",
        element: <ReportsPage />,
      },
      {
        path: "employee-reports",
        element: <EmployeeReportsPage />,
      },
    ],
  },
  {
    path: "*",
    element: <Navigate to="/dashboard" replace />,
  },
]);
