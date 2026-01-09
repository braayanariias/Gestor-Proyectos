import { FormControl } from "@angular/forms";

export interface ProjectForm {
    name: FormControl<string | null>;
    description: FormControl<string | null>;
}