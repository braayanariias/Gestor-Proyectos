export interface Task {
    id: string;
    created_at: string;
    title: string;
    description: string | null;
    priority: string | null;
    state: string | null;
    due_date: string | null;
    project_id: string;
    user_id: string;
}