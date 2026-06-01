import { HttpClient } from '@angular/common/http';
import { Component, ChangeDetectionStrategy, signal, inject } from '@angular/core';
import { ReactiveFormsModule, FormBuilder, Validators } from '@angular/forms';

@Component({
  selector: 'app-signup',
  imports: [ReactiveFormsModule],
  templateUrl: './signup.html',
  styleUrl: './signup.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})

export class Signup {
  private fb = new FormBuilder();
  userdetails: undefined | {};
  private http = inject(HttpClient);

  signupForm = this.fb.group({
    username: ['', [Validators.required, Validators.minLength(3)]],
    email: ['', [Validators.required, Validators.email]],
    password: ['', [Validators.required, Validators.minLength(6)]],
  });

  submitted = signal(false);

  onSubmit() {
    this.submitted.set(true);
    if (this.signupForm.valid) {
      // console.log('Form Value:', this.signupForm.value);
      this.userdetails = this.signupForm.value
      console.log(this.userdetails);

      this.http.post('http://localhost/testphp/auth/signup', this.signupForm.value)
      .subscribe({
        next: (response: any) => {
          if(response.status === 200){
            console.log('successful');
          } else{
            console.log(response.message);
          }
        },
        error: (error) => {
          console.log(error);

        }
      })
      // Handle form submission here
    }
  }

  getFieldError(fieldName: string): string {
    const field = this.signupForm.get(fieldName);
    if (field?.hasError('required')) {
      return `${fieldName.charAt(0).toUpperCase() + fieldName.slice(1)} is required`;
    }
    if (field?.hasError('minlength')) {
      return `${fieldName} must be at least ${field.errors?.['minlength'].requiredLength} characters`;
    }
    if (field?.hasError('email')) {
      return 'Please enter a valid email';
    }
    return '';
  }


}
