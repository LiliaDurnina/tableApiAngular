import { Component, input, output } from '@angular/core';

@Component({
  selector: 'app-base-button',
  imports: [],
  template: `
    <button [type]="type()" [disabled]="disabled()" (click)="clicked.emit()">
      <ng-content />
    </button>
  `,
  styleUrl: './base-button.scss',
})
export class BaseButton {
  type = input<'button' | 'submit'>('button');
  disabled = input(false);
  clicked = output<void>();
}
