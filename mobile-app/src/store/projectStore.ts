import AsyncStorage from '@react-native-async-storage/async-storage';
import { create } from 'zustand';

const PROJECTS_STORAGE_KEY = 'taskflow-projects-v1';

export type ProjectStatus = 'planning' | 'active' | 'on_hold' | 'completed';
export type TaskStatus = 'todo' | 'inprogress' | 'review' | 'done';
export type DocumentType = 'pdf' | 'doc' | 'xls' | 'ppt' | 'zip' | 'other';
export type ActorRole = 'admin' | 'user';

export type ProjectActor = {
  name: string;
  role: ActorRole;
};

export type ProjectTask = {
  id: string;
  title: string;
  status: TaskStatus;
  assignee: string;
  dueDate: string;
  progress: number;
};

export type ProjectDocument = {
  id: string;
  name: string;
  type: DocumentType;
  size: string;
  updatedAt: string;
};

export type ProjectActivity = {
  id: string;
  at: string;
  actor: string;
  action: 'create_project' | 'add_task' | 'update_task_status' | 'update_task_progress' | 'add_member';
  detail: string;
};

export type ProjectItem = {
  id: string;
  name: string;
  progress: number;
  status: ProjectStatus;
  manager: string;
  deadline?: string;
  team: string[];
  tasks: ProjectTask[];
  documents: ProjectDocument[];
  activities: ProjectActivity[];
};

type NewProjectInput = {
  name: string;
  manager: string;
  deadline?: string;
  status: ProjectStatus;
};

type NewTaskInput = {
  title: string;
  assignee: string;
  dueDate: string;
};

type ProjectState = {
  projects: ProjectItem[];
  initialized: boolean;
  initializeProjects: () => Promise<void>;
  createProject: (actor: ProjectActor, input: NewProjectInput) => Promise<{ ok: boolean; reason?: string }>;
  addTaskToProject: (actor: ProjectActor, projectId: string, input: NewTaskInput) => Promise<{ ok: boolean; reason?: string }>;
  updateTaskStatus: (actor: ProjectActor, projectId: string, taskId: string, status: TaskStatus) => Promise<{ ok: boolean; reason?: string }>;
  updateTaskProgress: (actor: ProjectActor, projectId: string, taskId: string, progress: number) => Promise<{ ok: boolean; reason?: string }>;
  addProjectMember: (actor: ProjectActor, projectId: string, memberName: string) => Promise<{ ok: boolean; reason?: string }>;
};

function toActivity(actor: ProjectActor, action: ProjectActivity['action'], detail: string): ProjectActivity {
  return {
    id: `a${Date.now()}-${Math.random().toString(16).slice(2, 8)}`,
    at: new Date().toISOString(),
    actor: actor.name,
    action,
    detail
  };
}

function withActivity(project: ProjectItem, activity: ProjectActivity) {
  return {
    ...project,
    activities: [activity, ...(project.activities ?? [])].slice(0, 100)
  };
}

function normalizeProject(project: ProjectItem): ProjectItem {
  return {
    ...project,
    activities: Array.isArray((project as { activities?: ProjectActivity[] }).activities)
      ? (project as { activities?: ProjectActivity[] }).activities!
      : []
  };
}

function canManage(actor: ProjectActor) {
  return actor.role === 'admin';
}

const initialProjects: ProjectItem[] = [
  {
    id: 'p1',
    name: 'Website Redesign',
    progress: 75,
    status: 'active',
    manager: 'Trần Thị B',
    deadline: '30/03/2026',
    team: ['Trần Thị B', 'Phạm Thị D', 'Ngô Thị Hương', 'Đặng Văn Giang'],
    tasks: [
      { id: 't1', title: 'Thiết kế hero section', status: 'done', assignee: 'Phạm Thị D', dueDate: '12/03/2026', progress: 100 },
      { id: 't2', title: 'Build landing components', status: 'inprogress', assignee: 'Đặng Văn Giang', dueDate: '20/03/2026', progress: 70 },
      { id: 't3', title: 'QA responsive layout', status: 'review', assignee: 'Ngô Thị Hương', dueDate: '22/03/2026', progress: 85 }
    ],
    documents: [
      { id: 'd1', name: 'UI Guidelines.pdf', type: 'pdf', size: '2.4 MB', updatedAt: '10/03/2026' },
      { id: 'd2', name: 'Brand Assets.zip', type: 'zip', size: '14.2 MB', updatedAt: '11/03/2026' }
    ],
    activities: [
      { id: 'a-seed-1', at: '2026-03-11T09:30:00.000Z', actor: 'System', action: 'create_project', detail: 'Khởi tạo dự án Website Redesign' }
    ]
  },
  {
    id: 'p2',
    name: 'Mobile App v2.0',
    progress: 45,
    status: 'active',
    manager: 'Nguyễn Văn A',
    deadline: '15/04/2026',
    team: ['Nguyễn Văn A', 'Lê Văn C', 'Hoàng Văn Em'],
    tasks: [
      { id: 't4', title: 'Implement auth flow', status: 'inprogress', assignee: 'Hoàng Văn Em', dueDate: '19/03/2026', progress: 60 },
      { id: 't5', title: 'Push notification setup', status: 'todo', assignee: 'Lê Văn C', dueDate: '25/03/2026', progress: 0 }
    ],
    documents: [{ id: 'd3', name: 'API Contract.doc', type: 'doc', size: '1.1 MB', updatedAt: '09/03/2026' }],
    activities: [
      { id: 'a-seed-2', at: '2026-03-12T08:00:00.000Z', actor: 'System', action: 'create_project', detail: 'Khởi tạo dự án Mobile App v2.0' }
    ]
  },
  {
    id: 'p3',
    name: 'API Integration',
    progress: 90,
    status: 'completed',
    manager: 'Phạm Thị D',
    deadline: '05/03/2026',
    team: ['Phạm Thị D', 'Hoàng Văn Em'],
    tasks: [{ id: 't6', title: 'Map external endpoints', status: 'done', assignee: 'Hoàng Văn Em', dueDate: '03/03/2026', progress: 100 }],
    documents: [{ id: 'd4', name: 'Integration Checklist.xlsx', type: 'xls', size: '0.4 MB', updatedAt: '05/03/2026' }],
    activities: [
      { id: 'a-seed-3', at: '2026-03-05T16:00:00.000Z', actor: 'System', action: 'create_project', detail: 'Khởi tạo dự án API Integration' }
    ]
  },
  {
    id: 'p4',
    name: 'Data Migration',
    progress: 25,
    status: 'planning',
    manager: 'Lê Văn C',
    deadline: '28/04/2026',
    team: ['Lê Văn C', 'Đỗ Thị F'],
    tasks: [{ id: 't7', title: 'Audit data schema', status: 'todo', assignee: 'Lê Văn C', dueDate: '24/03/2026', progress: 0 }],
    documents: [],
    activities: [
      { id: 'a-seed-4', at: '2026-03-13T10:00:00.000Z', actor: 'System', action: 'create_project', detail: 'Khởi tạo dự án Data Migration' }
    ]
  },
  {
    id: 'p5',
    name: 'CRM Rollout',
    progress: 52,
    status: 'on_hold',
    manager: 'Đỗ Thị F',
    deadline: '10/05/2026',
    team: ['Đỗ Thị F', 'Trần Thị B'],
    tasks: [{ id: 't8', title: 'Finalize rollout plan', status: 'inprogress', assignee: 'Trần Thị B', dueDate: '30/03/2026', progress: 52 }],
    documents: [{ id: 'd5', name: 'Rollout Plan.ppt', type: 'ppt', size: '3.8 MB', updatedAt: '12/03/2026' }],
    activities: [
      { id: 'a-seed-5', at: '2026-03-12T14:30:00.000Z', actor: 'System', action: 'create_project', detail: 'Khởi tạo dự án CRM Rollout' }
    ]
  }
];

function computeProjectProgress(tasks: ProjectTask[], fallback = 0) {
  if (tasks.length === 0) return fallback;
  const total = tasks.reduce((sum, task) => sum + task.progress, 0);
  return Math.max(0, Math.min(100, Math.round(total / tasks.length)));
}

async function persistProjects(projects: ProjectItem[]) {
  await AsyncStorage.setItem(PROJECTS_STORAGE_KEY, JSON.stringify(projects));
}

export const useProjectStore = create<ProjectState>((set, get) => ({
  projects: initialProjects,
  initialized: false,

  initializeProjects: async () => {
    if (get().initialized) return;
    try {
      const raw = await AsyncStorage.getItem(PROJECTS_STORAGE_KEY);
      if (!raw) {
        await persistProjects(initialProjects);
        set({ projects: initialProjects, initialized: true });
        return;
      }
      const parsed = JSON.parse(raw) as ProjectItem[];
      if (!Array.isArray(parsed)) {
        await persistProjects(initialProjects);
        set({ projects: initialProjects, initialized: true });
        return;
      }
      set({ projects: parsed.map(normalizeProject), initialized: true });
    } catch {
      set({ projects: initialProjects, initialized: true });
    }
  },

  createProject: async (actor, { name, manager, deadline, status }) => {
    if (!canManage(actor)) {
      return { ok: false, reason: 'Bạn không có quyền tạo dự án.' };
    }

    const nextName = name.trim();
    const nextManager = manager.trim();
    if (!nextName || !nextManager) {
      return { ok: false, reason: 'Tên dự án và quản lý không được để trống.' };
    }

    const duplicated = get().projects.some((project) => project.name.toLowerCase() === nextName.toLowerCase());
    if (duplicated) {
      return { ok: false, reason: 'Tên dự án đã tồn tại.' };
    }

    const nextProject: ProjectItem = {
      id: `p${Date.now()}`,
      name: nextName,
      progress: 0,
      status,
      manager: nextManager,
      deadline: deadline?.trim() || undefined,
      team: [nextManager],
      tasks: [],
      documents: [],
      activities: [
        toActivity(actor, 'create_project', `Tạo dự án ${nextName}`)
      ]
    };

    const projects = [nextProject, ...get().projects];
    set({ projects });
    await persistProjects(projects);
    return { ok: true };
  },

  addTaskToProject: async (actor, projectId, { title, assignee, dueDate }) => {
    if (!canManage(actor)) {
      return { ok: false, reason: 'Bạn không có quyền tạo task.' };
    }

    const nextTitle = title.trim();
    const nextAssignee = assignee.trim();
    const nextDueDate = dueDate.trim();
    if (!nextTitle || !nextAssignee || !nextDueDate) {
      return { ok: false, reason: 'Thông tin task chưa đầy đủ.' };
    }

    const projects = get().projects.map((project) => {
      if (project.id !== projectId) return project;
      const nextTasks: ProjectTask[] = [
        {
          id: `t${Date.now()}`,
          title: nextTitle,
          assignee: nextAssignee,
          dueDate: nextDueDate,
          status: 'todo',
          progress: 0
        },
        ...project.tasks
      ];
      const nextTeam = project.team.includes(nextAssignee) ? project.team : [...project.team, nextAssignee];
      const nextProject = {
        ...project,
        tasks: nextTasks,
        team: nextTeam,
        progress: computeProjectProgress(nextTasks, project.progress)
      };
      return withActivity(nextProject, toActivity(actor, 'add_task', `Tạo task ${nextTitle}`));
    });

    set({ projects });
    await persistProjects(projects);
    return { ok: true };
  },

  updateTaskStatus: async (actor, projectId, taskId, status) => {
    let denied = false;

    const projects = get().projects.map((project) => {
      if (project.id !== projectId) return project;

      const currentTask = project.tasks.find((task) => task.id === taskId);
      if (!currentTask) return project;

      const canEdit = canManage(actor) || currentTask.assignee.toLowerCase() === actor.name.toLowerCase();
      if (!canEdit) {
        denied = true;
        return project;
      }

      const nextTasks = project.tasks.map((task) => {
        if (task.id !== taskId) return task;
        const nextProgress = status === 'done' ? 100 : status === 'todo' ? 0 : Math.min(Math.max(task.progress, 10), 90);
        return { ...task, status, progress: nextProgress };
      });
      const nextProject = { ...project, tasks: nextTasks, progress: computeProjectProgress(nextTasks, project.progress) };
      return withActivity(nextProject, toActivity(actor, 'update_task_status', `Đổi trạng thái task ${currentTask.title} -> ${status}`));
    });

    if (denied) {
      return { ok: false, reason: 'Bạn không có quyền đổi trạng thái task này.' };
    }

    set({ projects });
    await persistProjects(projects);
    return { ok: true };
  },

  updateTaskProgress: async (actor, projectId, taskId, progress) => {
    const safeProgress = Math.max(0, Math.min(100, Math.round(progress)));
    let denied = false;

    const projects = get().projects.map((project) => {
      if (project.id !== projectId) return project;
      const currentTask = project.tasks.find((task) => task.id === taskId);
      if (!currentTask) return project;

      const canEdit = canManage(actor) || currentTask.assignee.toLowerCase() === actor.name.toLowerCase();
      if (!canEdit) {
        denied = true;
        return project;
      }

      const nextTasks = project.tasks.map((task) => {
        if (task.id !== taskId) return task;
        const nextStatus: TaskStatus = safeProgress >= 100 ? 'done' : task.status === 'done' ? 'inprogress' : task.status;
        return { ...task, progress: safeProgress, status: nextStatus };
      });
      const nextProject = { ...project, tasks: nextTasks, progress: computeProjectProgress(nextTasks, project.progress) };
      return withActivity(nextProject, toActivity(actor, 'update_task_progress', `Cập nhật tiến độ task ${currentTask.title} -> ${safeProgress}%`));
    });

    if (denied) {
      return { ok: false, reason: 'Bạn không có quyền cập nhật tiến độ task này.' };
    }

    set({ projects });
    await persistProjects(projects);
    return { ok: true };
  },

  addProjectMember: async (actor, projectId, memberName) => {
    if (!canManage(actor)) {
      return { ok: false, reason: 'Bạn không có quyền thêm thành viên.' };
    }

    const nextMember = memberName.trim();
    if (!nextMember) return { ok: false, reason: 'Tên thành viên không hợp lệ.' };

    const projects = get().projects.map((project) => {
      if (project.id !== projectId) return project;
      if (project.team.some((member) => member.toLowerCase() === nextMember.toLowerCase())) return project;
      const nextProject = { ...project, team: [...project.team, nextMember] };
      return withActivity(nextProject, toActivity(actor, 'add_member', `Thêm thành viên ${nextMember}`));
    });

    set({ projects });
    await persistProjects(projects);
    return { ok: true };
  }
}));
