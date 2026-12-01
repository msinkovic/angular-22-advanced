import { DOCUMENT, Directive, ElementRef, inject, output } from "@angular/core";
import { takeUntilDestroyed } from "@angular/core/rxjs-interop";
import { fromEvent } from "rxjs";

@Directive({ selector: "[appClickOutside]" })
export class ClickOutside {
  readonly clickOutside = output<void>();

  private readonly el = inject<ElementRef<HTMLElement>>(ElementRef);
  private readonly document = inject(DOCUMENT);

  constructor() {
    // takeUntilDestroyed = unsubscribe kad se direktiva uništi
    fromEvent<MouseEvent>(this.document, "click")
        .pipe(takeUntilDestroyed())
        .subscribe((event) => {
          const target = event.target;
          if (!(target instanceof Node && this.el.nativeElement.contains(target))) {
            this.clickOutside.emit();
          }
        });
  }
}