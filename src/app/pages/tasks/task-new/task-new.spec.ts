import { TestBed } from "@angular/core/testing";
import { TestbedHarnessEnvironment } from "@angular/cdk/testing/testbed";
import { MenuHarness } from "@angular/aria/menu/testing";
import { TaskCard } from "../../../features/task-card/task-card";
import { UserService } from "../../../services/user-service";

describe("TaskCard – meni akcija", () => {
  it("Obriši emitira deleteClicked s id-jem zadatka", async () => {
    TestBed.inject(UserService).login("Ana");
    const fixture = TestBed.createComponent(TaskCard);
    fixture.componentRef.setInput("task", { id: "1", title: "Test", status: "pending" });

    let deletedId: string | undefined;
    fixture.componentInstance.deleteClicked.subscribe((id) => (deletedId = id));

    // Meni je u overlayu: ne postoji dok se ne otvori, a u testu (jsdom, bez
    // Popover API-ja) overlay ide u <body> – zato documentRootLoader
    fixture.nativeElement.querySelector("[ngMenuTrigger]").click();
    await fixture.whenStable();

    const loader = TestbedHarnessEnvironment.documentRootLoader(fixture);
    const menu = await loader.getHarness(MenuHarness.with({ triggerText: /Akcije/ }));
    expect(await menu.isOpen()).toBe(true);

    const items = await menu.getItems({ text: "Obriši" });
    await items[0].click();
    expect(deletedId).toBe("1");
  });
});