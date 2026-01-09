import { computed, inject, Injectable, signal } from '@angular/core';
import { AuthService } from '../../auth/data-access/auth.service';
import { format } from 'date-fns';
import { SupabaseService } from '../../shared/data-access/supabase.service';
import { Task } from '../interfaces/task.model';

interface TaskState {
  tasks: Task[];
  loading: boolean;
  error: boolean;
}

@Injectable({
  providedIn: 'root'
})
export class TaskService {

  private _authService = inject(AuthService);
  private _supabaseClient = inject(SupabaseService).supabaseClient;

  private _state = signal<TaskState>({
    tasks: [],
    loading: false,
    error: false,
  });

  tasks = computed(() => this._state().tasks);
  loading = computed(() => this._state().loading);
  error = computed(() => this._state().error);

  async getAllTasks(project_id: string) {
    try {
      this._state.update((state) => ({
        ...state,
        loading: true,
      }));

      const {
        data: { session },
      } = await this._authService.session();

      const { data } = await this._supabaseClient
        .from('tasks')
        .select()
        .eq('project_id', project_id)
        .eq('user_id', session?.user.id)
        .returns<Task[]>();

      if (data) {
        const formattedTasks = data.map((task) => ({
          ...task,
          created_at: format(new Date(task.created_at), 'dd-MM-yyyy h:mm a'),
        }));

        this._state.update((state) => ({
          ...state,
          tasks: formattedTasks,
        }));
      }
    } catch (error) {
      this._state.update((state) => ({
        ...state,
        error: true,
      }));
    } finally {
      this._state.update((state) => ({
        ...state,
        loading: false,
      }));
    }
  }

  async insertTask(project_id: string, task: { title: string; description: null | string; priority: string | null; state: string | null; due_date: string | null }) {
    try {
      const {
        data: { session },
      } = await this._authService.session();
      await this._supabaseClient.from('tasks').insert({
        title: task.title,
        description: task.description,
        priority: task.priority,
        state: task.state,
        due_date: task.due_date,
        project_id: project_id,
        user_id: session?.user.id,
      });
      await this.getAllTasks(project_id);
    } catch (error) {
      this._state.update((state) => ({
        ...state,
        error: true,
      }));
    }
  }

  async updateTask(project_id: string, task: {
    id: string;
    title: string;
    description: null | string;
    priority: string | null;
    state: string | null;
    due_date: string | null;
  }) {
    try {
      await this._supabaseClient
        .from('tasks')
        .update({
          ...task,
        })
        .eq('id', task.id);
      await this.getAllTasks(project_id);
    } catch (error) {
      this._state.update((state) => ({
        ...state,
        error: true,
      }));
    }
  }

  async deleteTask(project_id: string, id: string) {
    try {
      await this._supabaseClient.from('tasks').delete().eq('id', id);
      await this.getAllTasks(project_id);
    } catch (error) {
      this._state.update((state) => ({
        ...state,
        error: true,
      }));
    }
  }
}

