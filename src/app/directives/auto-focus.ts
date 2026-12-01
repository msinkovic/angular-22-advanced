import { afterNextRender, DestroyRef, Directive, ElementRef, inject, input, numberAttribute } from "@angular/core";

@Directive({ selector: "[appAutoFocus]" })
export class AutoFocus {
  private readonly el = inject<ElementRef<HTMLElement>>(ElementRef);
  private readonly destroyRef = inject(DestroyRef);

  readonly appAutoFocus = input(0, { transform: numberAttribute });

  constructor() {
    // afterNextRender se izvršava samo u pregledniku (SSR-sigurno)
    afterNextRender(() => {
      const timer = setTimeout(() => this.el.nativeElement.focus(), this.appAutoFocus());
      this.destroyRef.onDestroy(() => clearTimeout(timer));
    });
  }
}