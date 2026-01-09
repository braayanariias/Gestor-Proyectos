import { Injectable, computed, inject, signal } from '@angular/core';

import { SupabaseService } from '../../shared/data-access/supabase.service';
import { AuthService } from '../../auth/data-access/auth.service';
import { Project } from '../interfaces/project.model';

interface ProjectState {
  projects: Project[];
  loading: boolean;
  error: boolean;
}

@Injectable({ providedIn: 'root' })
export class ProjectService {
  private _supabaseClient = inject(SupabaseService).supabaseClient;
  private _authService = inject(AuthService);

  private _state = signal<ProjectState>({
    projects: [],
    loading: false,
    error: false,
  });

  // selectors
  projects = computed(() => this._state().projects);
  loading = computed(() => this._state().loading);
  error = computed(() => this._state().error);

  async getAllProjects() {
    try {
      this._state.update((state) => ({
        ...state,
        loading: true,
      }));
      const {
        data: { session },
      } = await this._authService.session();
      const { data } = await this._supabaseClient
        .from('Projects')
        .select()
        .eq('user_id', session?.user.id)
        .returns<Project[]>();

      if (data) {
        this._state.update((state) => ({
          ...state,
          projects: data,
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

  async insertProject(project: { name: string; description: null | string }) {
    try {
      const {
        data: { session },
      } = await this._authService.session();
      await this._supabaseClient.from('Projects').insert({
        user_id: session?.user.id,
        name: project.name,
        description: project.description,
      });
      await this.getAllProjects();
    } catch (error) {
      this._state.update((state) => ({
        ...state,
        error: true,
      }));
    }
  }

  async updateProject(project: {
    name: string;
    description: null | string;
    id: string;
  }) {
    try {
      await this._supabaseClient
        .from('Projects')
        .update({
          ...project,
        })
        .eq('id', project.id);
      await this.getAllProjects();
    } catch (error) {
      this._state.update((state) => ({
        ...state,
        error: true,
      }));
    }
  }

  async deleteProject(id: string) {
    try {
      await this._supabaseClient.from('Projects').delete().eq('id', id);
      await this.getAllProjects();
    } catch (error) {
      this._state.update((state) => ({
        ...state,
        error: true,
      }));
    }
  }

}
