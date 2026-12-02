import { Component, inject } from "@angular/core";
import { toSignal } from "@angular/core/rxjs-interop";
import { TranslocoService } from "@jsverse/transloco";

@Component({
    selector: "app-language-switcher",
    template: `
    <select (change)="changeLang($event)">
      @for (lang of availableLangs; track lang) {
        <option [value]="lang" [selected]="lang === activeLang()">
          {{ lang.toUpperCase() }}
        </option>
      }
    </select>
  `,
})
export class LanguageSwitcher {
    private transloco = inject(TranslocoService);

    availableLangs = this.transloco.getAvailableLangs() as string[];
    activeLang = toSignal(this.transloco.langChanges$, {
        initialValue: this.transloco.getActiveLang(),
    });

    changeLang(event: Event): void {
        const lang = (event.target as HTMLSelectElement).value;
        this.transloco.setActiveLang(lang);
    }
}