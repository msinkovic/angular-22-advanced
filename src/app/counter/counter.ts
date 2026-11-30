import { Component, signal, ChangeDetectionStrategy } from "@angular/core";

@Component({
  selector: "app-counter",
  imports: [],
  template: `
    <div>
      <button (click)="decrement()">-</button>
      <span> {{ count() }} </span>
      <button (click)="increment()">+</button>
    </div>
  `,
  changeDetection: ChangeDetectionStrategy.Eager,
  styleUrl: "./counter.css",
})
export class Counter {
  count = signal(0);

  increment() {
    this.count.update((c) => c + 1);
  }

  decrement() {
    this.count.update((c) => c - 1);
  }
}
