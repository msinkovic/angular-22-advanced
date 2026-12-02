import { ClickOutside } from "./click-outside";
import {TestBed} from "@angular/core/testing";
import {ElementRef} from "@angular/core";
import {AutoFocus} from "./auto-focus";

describe("ClickOutside", () => {
  it("should create an instance", () => {
    TestBed.configureTestingModule({
      providers: [{ provide: ElementRef, useValue: new ElementRef(document.createElement("div")) }],
    });
    const directive = TestBed.runInInjectionContext(() => new ClickOutside());
    expect(directive).toBeTruthy();
  });
});
