import { Component, signal } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Button, Input, Select } from '@monok-ui/sculpted-solid/angular';

@Component({
  selector: 'app-example',
  standalone: true,
  imports: [Button, Input, Select, ReactiveFormsModule],
  template: `
    <form style="display: grid; gap: 16px" [formGroup]="form" (ngSubmit)="join(email.element, team.element)">
      <mk-solid-input
        #email
        label="Email"
        type="email"
        formControlName="email"
        [error]="submitted() && form.controls.email.invalid ? 'Enter an email address' : ''"
      />
      <mk-solid-select
        #team
        label="Team"
        [items]="teams"
        formControlName="team"
        [error]="submitted() && form.controls.team.invalid ? 'Choose a team' : ''"
      />
      <mk-solid-button type="submit">Join</mk-solid-button>
      <span role="status">{{ joined() ? 'Joined' : '' }}</span>
    </form>
  `,
})
export class ExampleComponent {
  readonly submitted = signal(false);
  readonly joined = signal(false);
  readonly teams = [
    { value: 'design', label: 'Design' },
    { value: 'sales', label: 'Sales' },
  ];
  readonly form = new FormGroup({
    email: new FormControl('', { nonNullable: true, validators: Validators.required }),
    team: new FormControl('', { nonNullable: true, validators: Validators.required }),
  });

  join(email: HTMLElement, team: HTMLElement): void {
    this.submitted.set(true);
    this.joined.set(this.form.valid);
    if (this.form.controls.email.invalid) email.focus();
    else if (this.form.controls.team.invalid) team.focus();
  }
}
