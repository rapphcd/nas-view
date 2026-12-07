import { Component, inject, signal } from '@angular/core';
import { form, FormField } from '@angular/forms/signals';
import { HttpClient } from '@angular/common/http';
import { Router } from '@angular/router';
import {API_URL} from '../utils/environement';

@Component({
  selector: 'login',
  template: `
    <div class="h-screen w-full bg-base-200 flex justify-center items-center">
      <form
        (submit)="handleSubmit($event)"
        class="bg-base-100 flex flex-col gap-4 rounded-2xl p-8 max-w-100 w-full"
      >
        <div class="flex justify-center items-center gap-2 h-full">
          <img src="nasview.webp" alt="nasview" class="h-15" />
          <h1 class="font-bold text-4xl">NAS-view</h1>
        </div>
        <label for="username">Username</label>
        <input [formField]="loginForm.username" class="input" type="text" id="username" />
        <label for="password">Password</label>
        <input [formField]="loginForm.password" class="input" type="password" id="password" />

        @if (errMessage() != " ") {
          <p class="text-center text-error">{{ errMessage() }}</p>
        }

        <button class="btn btn-primary">Test</button>
      </form>

      {{ loginForm }}
    </div>
  `,
  styleUrl: '../../styles.css',
  imports: [FormField],
})
export default class Login {
  private router = inject(Router);
  loginModel = signal({
    username: '',
    password: '',
  });
  errMessage = signal(" ")

  httpClient = inject(HttpClient);

  loginForm = form(this.loginModel);

  handleSubmit = (event: SubmitEvent) => {
    event.preventDefault();

    this.httpClient
      .post(
        `${API_URL}/login`,
        {
          username: this.loginForm.username().value(),
          password: this.loginForm.password().value(),
        },
        {
          withCredentials: true,
        },
      )
      .subscribe({
        next: (data) => {
          this.router.navigate(['/nasview']);
        },
        error: (err) => {
          console.error(err);
          this.errMessage.set(err.error.message)
          setTimeout(() => {
            this.errMessage.set(" ")
          }, 5000)
        },
      });
  };
}
