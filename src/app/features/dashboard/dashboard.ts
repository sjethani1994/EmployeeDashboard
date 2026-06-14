import { Component } from '@angular/core';
import { PRIMENG_IMPORTS } from '../../shared/primeng.imports';
import { Employee } from '../../core/services/employee';
import { EmployeeList } from '../employee-list/employee-list';
import { EmployeeView } from '../employee-view/employee-view';
import { EmployeeEdit } from '../employee-edit/employee-edit';

@Component({
  selector: 'app-dashboard',
  imports: [...PRIMENG_IMPORTS, EmployeeList, EmployeeView, EmployeeEdit],
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.css',
})
export class Dashboard {

  constructor(private employeeService: Employee) { }
  employees: any[] = [];
  selectedEmployee: any = null;
  displayDialog: boolean = false;
  displayEditDialog: boolean = false;
  ngOnInit() {
    this.employeeService.getEmployees()
      .subscribe({
        next: (data: any) => {
          this.employees = data;
          console.log('Employees fetched successfully:', this.employees);
        },
        error: (error: any) => {
          console.error('Error fetching employees:', error);
        }
      });
  }

  viewEmployee(employee: Employee) {
    console.log('View', employee);
    this.displayDialog = true;
    this.selectedEmployee = employee;
  }

  editEmployee(employee: Employee) {
    console.log('Edit', employee);
    this.displayEditDialog = true;
    this.selectedEmployee = employee;
  }

  deleteEmployee(employee: Employee) {
    console.log('Delete', employee);
    this.displayDialog = true;
    this.selectedEmployee = employee;
  }

  closeEditDialog() {
    this.displayEditDialog = false;
    this.selectedEmployee = null;
  }

  saveEmployee(updatedEmployee: any) {

    const index = this.employees.findIndex(
      emp => emp.id === updatedEmployee.id
    );

    if (index !== -1) {

      this.employees[index] = {
        ...this.employees[index],
        ...updatedEmployee
      };

      // Refresh reference
      this.employees = [...this.employees];
    }

    this.displayEditDialog = false;
    this.selectedEmployee = null;

  }
}
