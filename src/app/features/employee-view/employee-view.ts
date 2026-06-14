import { Component, Input } from '@angular/core';
import { PRIMENG_IMPORTS } from '../../shared/primeng.imports';
import { CommonModule, DecimalPipe } from '@angular/common';

@Component({
  selector: 'app-employee-view',
  imports: [...PRIMENG_IMPORTS, DecimalPipe, CommonModule],
  templateUrl: './employee-view.html',
  styleUrl: './employee-view.css',
})
export class EmployeeView {
  @Input() employee: any;

  ngOnChanges() {
    console.log('EmployeeView ngOnChanges', this.employee);
  }
}
