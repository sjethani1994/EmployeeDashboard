import { Component } from '@angular/core';
import { PRIMENG_IMPORTS } from '../../shared/primeng.imports';

@Component({
  selector: 'app-header',
  imports: [...PRIMENG_IMPORTS],
  templateUrl: './header.html',
  styleUrl: './header.css',
})
export class Header {}
