import { Component, inject } from '@angular/core';
import { TaskService } from '../../data-access/task.service';
import { Task } from '../../interfaces/task.model';
import { ActivatedRoute } from '@angular/router';
import { FormBuilder, FormControl, ReactiveFormsModule, Validators } from '@angular/forms';
import { ModalService } from '../../../modal/modal.service';
declare var Datepicker: any;

interface TaskForm {
  title: FormControl<string | null>;
  description: FormControl<string | null>;
  state: FormControl<string | null>;
  priority: FormControl<string | null>;
  due_date: FormControl<string | null>;
}

@Component({
  selector: 'app-task-list',
  standalone: true,
  imports: [
    ReactiveFormsModule
  ],
  templateUrl: './task-list.component.html',
  styles: ``
})

export default class TaskListComponent {

  modal = inject(ModalService);
  taskService = inject(TaskService);
  private _route = inject(ActivatedRoute);
  private _formBuilder = inject(FormBuilder);
  private _project_id: string | null = null;
  taskSelected: Task | null = null;
  isFormOpen = false;

  form = this._formBuilder.group<TaskForm>({
    title: this._formBuilder.control(null, Validators.required),
    description: this._formBuilder.control(null),
    state: this._formBuilder.control('por hacer', Validators.required),
    priority: this._formBuilder.control('baja', Validators.required),
    due_date: this._formBuilder.control(null),
  });

  ngAfterViewInit() {
    const datepickerEl = document.getElementById('due_date');
    if (datepickerEl) {
      const datepicker = new Datepicker(datepickerEl, {
        autohide: true,
        format: 'yyyy-mm-dd', // Define el formato esperado
      });

      // Escucha el evento 'changeDate'
      datepickerEl.addEventListener('changeDate', (event: any) => {
        console.log(event.detail); // Revisa qué datos se emiten
        const selectedDate = event.detail.date; // Asegúrate de acceder correctamente
        if (selectedDate) {
          this.form.get('due_date')?.setValue(selectedDate.toISOString().split('T')[0]); // Formatea y asigna
        }
      });
    }

    this._route.paramMap.subscribe(params => {
      this._project_id = params.get('project_id');
    });
    this.taskService.getAllTasks(this._project_id!);
  }

  newTask() {
    if (this.form.invalid) {
      return console.log('Formulario inválido');
    };

    if (this.taskSelected) {
      //editar
      this.taskService.updateTask(this.taskSelected.project_id, {
        id: this.taskSelected.id,
        title: this.form.value.title ?? '',
        description: this.form.value.description ?? '',
        priority: this.form.value.priority as 'baja' | 'media' | 'alta',
        state: this.form.value.state as 'por hacer' | 'en proceso' | 'realizada',
        due_date: this.form.value.due_date ?? null,
      });
      this.modal.showAlert('exito', 'Tarea actualizada con éxito', 'success');
    } else {
      this.taskService.insertTask(this._project_id!, {
        title: this.form.value.title ?? '',
        description: this.form.value.description ?? '',
        priority: this.form.value.priority as 'baja' | 'media' | 'alta',
        state: this.form.value.state as 'por hacer' | 'en proceso' | 'realizada',
        due_date: this.form.value.due_date ?? null,
      });
      this.modal.showAlert('exito', 'Tarea creada con éxito', 'success');
      console.log(this.form.value.due_date);
    }

    this.form.reset();
    this.taskSelected = null;
  }

  deleteTask(task: Task) {
    this.taskService.deleteTask(this._project_id!, task.id);
    this.form.reset();
    this.modal.showAlert('Exito', 'Tarea eliminada con éxito', 'success');
  }

  toggleForm() {
    this.isFormOpen = !this.isFormOpen;
  }

  editTask(task: Task) {
    this.taskSelected = task;
    this.form.patchValue({
      title: task.title,
      description: task.description,
      state: task.state,
      priority: task.priority,
      due_date: task.due_date,
    });
    this.isFormOpen = true; // Abre el formulario automáticamente
  }

}
