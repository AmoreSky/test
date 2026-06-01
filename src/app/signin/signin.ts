import { HttpClient } from '@angular/common/http';
import { Component, ChangeDetectionStrategy, signal, inject } from '@angular/core';
import { ReactiveFormsModule, FormBuilder, Validators } from '@angular/forms';

@Component({
  selector: 'app-signin',
  imports: [ReactiveFormsModule],
  templateUrl: './signin.html',
  styleUrl: './signin.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Signin {
  private fb = new FormBuilder();
  userdetails: undefined | {};
  private http = inject(HttpClient);

  signinForm = this.fb.group({
    email: ['', [Validators.required, Validators.email]],
    password: ['', [Validators.required, Validators.minLength(6)]],
  });

  submitted = signal(false);

  onSubmit() {
    this.submitted.set(true);
    if (this.signinForm.valid) {
      this.userdetails = this.signinForm.value
      console.log(this.userdetails);

      this.http.post('http://localhost/testphp/auth/signin', this.signinForm.value)
        .subscribe({
          next: (response: any) => {
            if (response.status === 200) {
              console.log('successful');
            } else {
              console.log(response.message);
            }
          },
          error: (error) => {
            console.log(error);
          }
        })
    }
  }

  getFieldError(fieldName: string): string {
    const field = this.signinForm.get(fieldName);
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
