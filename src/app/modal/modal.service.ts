import { Injectable } from '@angular/core';
import Swal from 'sweetalert2';

@Injectable({
  providedIn: 'root'
})
export class ModalService {


  showAlert(title: string, text: string, icon: 'success' | 'error' | 'warning' | 'info') {
    Swal.fire({
      title: title,
      text: text,
      icon: icon,
      confirmButtonText: 'OK',
      customClass: {
        popup: 'bg-white dark:bg-gray-800 rounded-xl shadow-lg',
        title: 'text-xl font-semibold text-gray-900 dark:text-white',
        htmlContainer: 'text-base text-gray-800 dark:text-gray-100',
        confirmButton: 'w-full sm:w-auto text-white bg-blue-600 hover:bg-blue-700 focus:ring-4 focus:outline-none focus:ring-blue-800 font-medium rounded-lg text-sm px-5 py-2.5 text-center transition-colors duration-200',
      },
    });
  }


}
