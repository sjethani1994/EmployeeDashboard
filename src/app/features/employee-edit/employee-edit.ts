import {
  Component,
  EventEmitter,
  Input,
  OnChanges,
  OnInit,
  Output,
  SimpleChanges
} from '@angular/core';

import {
  FormBuilder,
  FormGroup,
  ReactiveFormsModule,
  Validators
} from '@angular/forms';

@Component({
  selector: 'app-employee-edit',
  imports: [ReactiveFormsModule],
  templateUrl: './employee-edit.html',
  styleUrl: './employee-edit.css',
})
export class EmployeeEdit implements OnInit, OnChanges {

  @Input() employee: any;

  employeeForm!: FormGroup;

  @Output() closeDialog = new EventEmitter<void>();

  @Output() saveEmployee = new EventEmitter<any>();
  constructor(private fb: FormBuilder) {}

  ngOnInit(): void {

    this.employeeForm = this.fb.group({
      id: [''],
      name: ['', Validators.required],
      department: ['', Validators.required],
      salary: ['']
    });

  }

  ngOnChanges(changes: SimpleChanges): void {

    if (this.employee && this.employeeForm) {

      this.employeeForm.patchValue({
        id: this.employee.id,
        name: this.employee.name,
        department: this.employee.department,
        salary: this.employee.salary
      });

    }

  }

  onSubmit() {
    if (this.employeeForm.valid) {
      console.log('Form Submitted', this.employeeForm.value);

      this.saveEmployee.emit(this.employeeForm.value);
      this.closeDialog.emit();
    } else {
      console.error('Form is invalid');
    }
  }

  cancelEdit() {
    console.log('Edit cancelled');
    this.closeDialog.emit();
  }
}