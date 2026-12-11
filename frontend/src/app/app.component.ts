import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Employee } from './employee.model';
import { EmployeeService } from './employee.service';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <main class="shell">
      <aside class="sidebar">
        <div class="brand"><span class="brand-mark">E</span><span>Elevate<span class="muted">HR</span></span></div>
        <p class="nav-label">WORKSPACE</p>
        <a class="nav-item active">▦ &nbsp; Employees</a>
        <a class="nav-item" aria-disabled="true">◷ &nbsp; Attendance <small>Coming soon</small></a>
        <a class="nav-item" aria-disabled="true">▤ &nbsp; Reports <small>Coming soon</small></a>
        <div class="sidebar-bottom">Employee Management<br><span class="muted">Portfolio demo</span></div>
      </aside>

      <section class="content">
        <header class="topbar">
          <div><span class="eyebrow">WORKSPACE / PEOPLE</span><h1>Employees</h1></div>
          <div class="avatar" aria-label="Demo user">HR</div>
        </header>

        <section class="welcome">
          <div><p class="eyebrow light">PEOPLE DIRECTORY</p><h2>Build a stronger team.</h2><p>Manage your employee information in one place.</p></div>
          <div class="welcome-icon" aria-hidden="true">✦</div>
        </section>

        <section class="stats" aria-label="Employee summary">
          <article class="stat"><span>Total employees</span><strong>{{ employees.length }}</strong><small>In your directory</small></article>
          <article class="stat"><span>Departments</span><strong>{{ departmentCount }}</strong><small>Across the team</small></article>
          <article class="stat"><span>Search results</span><strong>{{ employees.length }}</strong><small>Current view</small></article>
        </section>

        <section class="panel">
          <div class="panel-head">
            <div><h2>Team directory</h2><p>View and manage employee records.</p></div>
            <button class="primary" (click)="openForm()">＋ Add employee</button>
          </div>
          <label class="search-label" for="employee-search">Search employees</label>
          <input id="employee-search" class="search" [(ngModel)]="search" (ngModelChange)="load()" placeholder="Search by name, email or department">
          <p class="notice" *ngIf="message" role="status">{{ message }}</p>
          <div class="table-wrap">
            <table>
              <thead><tr><th>EMPLOYEE</th><th>DEPARTMENT</th><th>JOB TITLE</th><th>EMAIL</th><th>ACTIONS</th></tr></thead>
              <tbody>
                <tr *ngFor="let employee of employees">
                  <td><strong>{{ employee.firstName }} {{ employee.lastName }}</strong><small class="mobile-email">{{ employee.email }}</small></td>
                  <td>{{ employee.department }}</td><td>{{ employee.jobTitle }}</td><td>{{ employee.email }}</td>
                  <td class="actions"><button class="text-btn" (click)="edit(employee)">Edit</button><button class="text-btn danger" (click)="remove(employee)">Delete</button></td>
                </tr>
                <tr *ngIf="employees.length === 0"><td colspan="5" class="empty">No employees found. Add your first employee.</td></tr>
              </tbody>
            </table>
          </div>
        </section>

        <section class="panel form-panel" *ngIf="showForm">
          <div class="panel-head"><div><h2>{{ editingId ? 'Edit employee' : 'Add employee' }}</h2><p>Enter the employee details below.</p></div></div>
          <form #employeeForm="ngForm" (ngSubmit)="save()" class="form-grid">
            <label>First name<input name="firstName" [(ngModel)]="form.firstName" required maxlength="60"></label>
            <label>Last name<input name="lastName" [(ngModel)]="form.lastName" required maxlength="60"></label>
            <label>Email<input name="email" type="email" [(ngModel)]="form.email" required email></label>
            <label>Department<input name="department" [(ngModel)]="form.department" required maxlength="80"></label>
            <label class="wide">Job title<input name="jobTitle" [(ngModel)]="form.jobTitle" required maxlength="80"></label>
            <div class="form-actions wide"><button type="button" class="secondary" (click)="closeForm()">Cancel</button><button class="primary" type="submit" [disabled]="employeeForm.invalid">Save employee</button></div>
          </form>
        </section>
        <footer>ElevateHR · Employee Management System · Portfolio project</footer>
      </section>
    </main>
  `
})
export class AppComponent implements OnInit {
  private readonly service = inject(EmployeeService);
  employees: Employee[] = [];
  search = '';
  showForm = false;
  editingId?: number;
  message = '';
  form: Employee = this.emptyForm();

  ngOnInit(): void { this.load(); }

  get departmentCount(): number {
    return new Set(this.employees.map(e => e.department)).size;
  }

  load(): void {
    this.service.getAll(this.search).subscribe({
      next: data => this.employees = data,
      error: () => this.message = 'Could not load employees. Check that the backend is running.'
    });
  }

  openForm(): void { this.form = this.emptyForm(); this.editingId = undefined; this.showForm = true; }
  edit(employee: Employee): void {
    this.editingId = employee.id;
    this.form = { ...employee };
    this.showForm = true;
  }
  closeForm(): void { this.showForm = false; }

  save(): void {
    const request = this.editingId
      ? this.service.update(this.editingId, this.form)
      : this.service.create(this.form);
    request.subscribe({
      next: () => {
        this.message = this.editingId ? 'Employee updated.' : 'Employee created.';
        this.closeForm();
        this.load();
      },
      error: err => this.message = err?.error?.detail || err?.error?.message || 'Unable to save employee. Check the details and try again.'
    });
  }

  remove(employee: Employee): void {
    if (!employee.id || !confirm(`Delete ${employee.firstName} ${employee.lastName}?`)) return;
    this.service.delete(employee.id).subscribe({
      next: () => { this.message = 'Employee deleted.'; this.load(); },
      error: () => this.message = 'Unable to delete employee.'
    });
  }

  private emptyForm(): Employee {
    return { firstName: '', lastName: '', email: '', department: '', jobTitle: '' };
  }
}
