import { Component } from '@angular/core';
import { ApiService } from '../../../services/api.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-customer-panel',
  templateUrl: './customer-panel.component.html',
  styleUrl: './customer-panel.component.scss'
})
export class CustomerPanelComponent {

  user = {
    firstName: '',
    lastName: '',
    phoneNumber: ''
  };

  showPopup = false;

  constructor(private api: ApiService, private router: Router) {}
  
  onSubmit() {
    this.api.createUser(this.user).subscribe({
      next: (res: any) => {
        console.log('User created:', res);
        

        localStorage.setItem('customer', JSON.stringify(this.user));
        this.showPopup = true; 
        
        setTimeout(() => {
          console.log('Redirecting to order-food page...');
          this.showPopup = false;  
          this.router.navigate(['/order-food']);
        }, 2000); // 2000 milliseconds = 2 seconds
 
        // this.router.navigate(['/order-food']);
      },
      error: (err) => { 
        console.error('Error creating user:', err);  
        alert('Failed to save user');
      }
    });
  }
}
