import { CommonModule } from '@angular/common';
import { Component, inject, OnInit } from '@angular/core';
import { FormBuilder, Validators, ReactiveFormsModule, AbstractControl } from '@angular/forms';
import { Router } from '@angular/router';
import { CountryService } from '../../services/country.service';
import { Country } from '../../models/country.model';

@Component({
  selector: 'app-registration',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './registration.component.html',
  styleUrls: ['./registration.component.css']
})
export class RegistrationComponent implements OnInit {
  fb = inject(FormBuilder);
  router = inject(Router);
  countryService = inject(CountryService)
  // cities = ['Cairo', 'Alexandria', 'Giza', 'Aswan'];
  countries: Country[] = [];


  form = this.fb.group({
    fullName: ['', [Validators.required, Validators.minLength(2)]],
    email: ['', [Validators.required, Validators.email, Validators.pattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/)]],
    address: this.fb.group({
      currentAddress: ['', Validators.required],
      country: ['', Validators.required],
    }),
    password: ['', [
      Validators.required,
      Validators.minLength(6),
    ]],
    confirmPassword: ['', Validators.required]
  }, {
    validators: this.passwordMatchValidator
  });
  passwordRules = [
    { error: 'At least 6 characters', validator: (value: string) => value?.length >= 6 },
    { error: 'Contains lowercase', validator: (value: string) => /[a-z]/.test(value) },
    { error: 'Contains uppercase', validator: (value: string) => /[A-Z]/.test(value) },
    { error: 'Contains number', validator: (value: string) => /\d/.test(value) },
    { error: 'Contains special character', validator: (value: string) => /[\W_]/.test(value) },
  ];

  get passwordControl() {
    return this.form.controls.password;
  }
  get passwordValue(): string {
    return this.passwordControl.value || '';
  }
  get showPasswordRules(): boolean {
    return this.passwordControl.dirty || this.passwordControl.touched;

  }
  isInvalid(controlName: string) {
    const control = this.form.get(controlName);
    return control && control.invalid && (control.touched || control.dirty);
  }


  passwordMatchValidator(group: AbstractControl) {
    const password = group.get('password')?.value;
    const confirm = group.get('confirmPassword')?.value;
    return password === confirm ? null : { notMatching: true };
  }
  ngOnInit(): void {
    this.countryService.getCountries().subscribe(res => {
      this.countries = Object.values(res.data);
      console.log(res, 'res')
    });

  }
  submit() {
    if (this.form.valid) {
      console.log('Form submitted!', this.form.value);
      this.router.navigate(['/chart']);

    } else {
      console.log('Form is invalid');
      this.form.markAllAsTouched();
    }
  }
}
