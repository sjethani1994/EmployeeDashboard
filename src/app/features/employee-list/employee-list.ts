import { Component, EventEmitter, Input, Output } from '@angular/core';
import { PRIMENG_IMPORTS } from '../../shared/primeng.imports';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-employee-list',
  imports: [...PRIMENG_IMPORTS, CommonModule],
  templateUrl: './employee-list.html',
  styleUrl: './employee-list.css',
})
export class EmployeeList {
  @Input() employees: any[] = [];
  @Output() edit = new EventEmitter<any>();
  @Output() delete = new EventEmitter<any>();
  @Output() view = new EventEmitter<any>();
  cols: any[] = [];
  selectedEmployees: any[] = [];
  first: number = 0;
  rows: number = 25;

  ngOnInit() {

    this.cols = [
      { field: 'id', header: 'ID' },
      { field: 'name', header: 'Name' },
      { field: 'department', header: 'Department' },
      { field: 'salary', header: 'Salary' }
    ];
  }

  next() {
    this.first = this.first + this.rows;
  }

  prev() {
    this.first = this.first - this.rows;
  }

  reset() {
    this.first = 0;
  }

  pageChange(event: any) {
    this.first = event.first;
    this.rows = event.rows;
  }

  isLastPage(): boolean {
    return this.employees ? this.first + this.rows >= this.employees.length : true;
  }

  isFirstPage(): boolean {
    return this.employees ? this.first === 0 : true;
  }

  editEmployee(employee: any) {
    this.edit.emit(employee);
  }

  deleteEmployee(employee: any) {
    this.delete.emit(employee);
  }

  viewEmployee(employee: any) {
    this.view.emit(employee);
  }
}
