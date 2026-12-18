import { Component, input, model } from '@angular/core';

@Component({
  selector: 'app-base-input',
  imports: [],
  templateUrl: './base-input.html',
  styleUrl: './base-input.scss',
})
export class BaseInput {
  type = input<'text' | 'password' | 'email'>('text');
  placeholder = input('');
  disabled = input(false);
  text = model('');
  onInput(event: Event) {
    const target = event.target as HTMLInputElement;
    this.text.set(target.value);
  }
}
