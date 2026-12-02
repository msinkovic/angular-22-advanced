import { TestBed } from "@angular/core/testing";
import { provideHttpClient } from "@angular/common/http";
import { HttpTestingController, provideHttpClientTesting } from "@angular/common/http/testing";
import { API_URL } from "../app.config";
import { TaskService } from "./task-service";

describe("TaskService", () => {
    let service: TaskService;
    let http: HttpTestingController;

    beforeEach(() => {
        TestBed.configureTestingModule({
            providers: [
                provideHttpClient(),
                provideHttpClientTesting(),
                { provide: API_URL, useValue: "/api" },
            ],
        });
        service = TestBed.inject(TaskService);
        http = TestBed.inject(HttpTestingController);
    });

    afterEach(() => http.verify());

    it("loads tasks on success", () => {
        service.loadTasks();
        http.expectOne("/api/tasks").flush([{ id: "1", title: "Test", status: "pending" }]);
        expect(service.tasks()).toHaveLength(1);
        expect(service.loading()).toBe(false);
    });

    it("clears loading on error", () => {
        service.loadTasks();
        http.expectOne("/api/tasks").error(new ProgressEvent("error"));
        expect(service.error()).not.toBeNull();
        expect(service.loading()).toBe(false);
    });
});