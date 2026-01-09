import {Component, inject} from '@angular/core';
import {AuthService} from "../../auth/data-access/auth.service";
import {Router} from "@angular/router";
import {NgClass} from "@angular/common";

@Component({
  selector: 'app-nav-bar',
  standalone: true,
  imports: [
    NgClass
  ],
  templateUrl: './nav-bar.component.html',
  styles: ``
})
export class NavBarComponent {

  private _router = inject(Router);
  private _authService = inject(AuthService);
  activeLink = '';

  async logOut() {
    await this._authService.signOut();
    await this._router.navigateByUrl('/auth/log-in');
  }

  redirectTo(path: string) {
    this._router.navigateByUrl(path);
  }

  isNavbarOpen = false;
  isDropdownOpen = false;

  toggleNavbar() {
    this.isNavbarOpen = !this.isNavbarOpen;
  }

  toggleDropdown() {
    this.isDropdownOpen = !this.isDropdownOpen;
  }

}
