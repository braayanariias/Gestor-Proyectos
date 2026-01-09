import {Component, inject, OnInit} from '@angular/core';
import {FormBuilder, FormControl, ReactiveFormsModule, Validators} from "@angular/forms";
import {AuthService} from "../../../auth/data-access/auth.service";
import Swal from "sweetalert2";

interface changePasswordForm {
    newPassword: FormControl<null | string>;
    confirmPassword: FormControl<null | string>;
}

@Component({
    selector: 'app-account',
    standalone: true,
    imports: [
        ReactiveFormsModule
    ],
    templateUrl: './account.component.html',
    styles: ``
})
export default class AccountComponent {

    private _formBuilder = inject(FormBuilder);
    private _authService = inject(AuthService);

    form = this._formBuilder.group<changePasswordForm>({
        newPassword: this._formBuilder.control(null, [Validators.required]),
        confirmPassword: this._formBuilder.control(null, [Validators.required]),
    });

    async changePassword() {
            if (this.form.invalid) return;

            if (this.form.value.newPassword !== this.form.value.confirmPassword) {
                console.log('Las contraseñas no coinciden');
                return;
            }

            try {
                // Cambiar la contraseña
                const {error: changeError} = await this._authService.changePassword(this.form.value.newPassword ?? '');
                if (changeError) {
                    if (changeError.message === 'New password should be different from the old password.') {

                        return;
                    }
                }

                console.log('Contraseña cambiada con éxito');
            } catch (error) {
                console.log(error)
            }
    }


}
