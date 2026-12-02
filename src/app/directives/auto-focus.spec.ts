import { ElementRef } from "@angular/core";
import { TestBed } from "@angular/core/testing";
import { AutoFocus } from "./auto-focus";

describe("AutoFocus", () => {
  it("should create an instance", () => {
    TestBed.configureTestingModule({
      providers: [{ provide: ElementRef, useValue: new ElementRef(document.createElement("div")) }],
    });
    const directive = TestBed.runInInjectionContext(() => new AutoFocus());
    expect(directive).toBeTruthy();
  });
});