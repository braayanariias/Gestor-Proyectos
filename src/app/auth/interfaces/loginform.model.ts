import { FormControl } from "@angular/forms";

export interface LogInForm {
    email: FormControl<null | string>;
    password: FormControl<null | string>;
}