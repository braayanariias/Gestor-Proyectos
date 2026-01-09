import {AfterViewInit, Component, inject} from '@angular/core';
import {ProjectService} from "../../data-access/project.service";
import {FormBuilder, ReactiveFormsModule, Validators} from "@angular/forms";
import Swal from "sweetalert2";
import { Router } from '@angular/router';
import { Project } from '../../interfaces/project.model';
import { ProjectForm } from '../../interfaces/projectform.model';
import { ModalService } from '../../../modal/modal.service';


@Component({
  selector: 'app-project-list',
  standalone: true,
  imports: [
    ReactiveFormsModule
  ],
  templateUrl: './project-list.component.html',
  styles: ``
})
export default class ProjectListComponent implements AfterViewInit {

  projectService = inject(ProjectService);
  modal = inject(ModalService);
  private _formBuilder = inject(FormBuilder);
  private _Router = inject(Router);

  isFormOpen = false;
  projectSelected: Project | null = null;

  form = this._formBuilder.group<ProjectForm>({
    name: this._formBuilder.control(null, Validators.required),
    description: this._formBuilder.control(null),
  });

  ngAfterViewInit() {
    this.projectService.getAllProjects();
  }


  toggleForm() {
    this.isFormOpen = !this.isFormOpen;
  }

  newProject() {
    if (this.form.invalid) return;

    if (this.projectSelected) {
      //editar
      this.projectService.updateProject({
        name: this.form.value.name ?? '',
        description: this.form.value.description!,
        id: this.projectSelected.id,
      });
      this.modal.showAlert('exito', 'Proyecto actualizado con éxito', 'success');
    } else {
      this.projectService.insertProject({
        name: this.form.value.name ?? '',
        description: this.form.value.description!,
      });
      this.modal.showAlert('exito', 'Proyecto creado con éxito', 'success');
    }

    this.form.reset();
    this.projectSelected = null;
  }

  editProject(project: Project) {
    this.projectSelected = project;

    this.form.setValue({
      name: this.projectSelected.name,
      description: this.projectSelected.description,
    });
  }

  deleteProject(project: Project) {
    this.projectService.deleteProject(project.id);
    this.form.reset();
    this.modal.showAlert('Exito', 'Proyecto eliminado con éxito', 'success');
  }

  goToTasks(project_id: string) {
    this._Router.navigateByUrl('/tasks/'+project_id);
  }

}
