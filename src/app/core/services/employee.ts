import { Service } from '@angular/core';
import { Observable, of } from 'rxjs';

@Service()
export class Employee {
    getEmployees() {
  return of([
    { id: 1, name: 'Sumit', department: 'IT', salary: 50000 },
    { id: 2, name: 'John', department: 'HR', salary: 40000 },
    { id: 3, name: 'Amit', department: 'Finance', salary: 55000 },
    { id: 4, name: 'Rahul', department: 'IT', salary: 60000 },
    { id: 5, name: 'Priya', department: 'HR', salary: 45000 },
    { id: 6, name: 'Neha', department: 'Finance', salary: 52000 },
    { id: 7, name: 'Rohit', department: 'IT', salary: 58000 },
    { id: 8, name: 'Karan', department: 'HR', salary: 47000 },
    { id: 9, name: 'Pooja', department: 'Finance', salary: 62000 },
    { id: 10, name: 'Anjali', department: 'IT', salary: 51000 },

    { id: 11, name: 'Vikas', department: 'HR', salary: 48000 },
    { id: 12, name: 'Sneha', department: 'Finance', salary: 53000 },
    { id: 13, name: 'Arjun', department: 'IT', salary: 64000 },
    { id: 14, name: 'Meera', department: 'HR', salary: 49000 },
    { id: 15, name: 'Akash', department: 'Finance', salary: 56000 },
    { id: 16, name: 'Ritika', department: 'IT', salary: 61000 },
    { id: 17, name: 'Deepak', department: 'HR', salary: 42000 },
    { id: 18, name: 'Nisha', department: 'Finance', salary: 57000 },
    { id: 19, name: 'Saurabh', department: 'IT', salary: 65000 },
    { id: 20, name: 'Komal', department: 'HR', salary: 46000 },

    { id: 21, name: 'Yash', department: 'Finance', salary: 54000 },
    { id: 22, name: 'Aarti', department: 'IT', salary: 62000 },
    { id: 23, name: 'Manish', department: 'HR', salary: 43000 },
    { id: 24, name: 'Shweta', department: 'Finance', salary: 58000 },
    { id: 25, name: 'Nitin', department: 'IT', salary: 66000 },
    { id: 26, name: 'Kavita', department: 'HR', salary: 47000 },
    { id: 27, name: 'Varun', department: 'Finance', salary: 55000 },
    { id: 28, name: 'Divya', department: 'IT', salary: 63000 },
    { id: 29, name: 'Mohit', department: 'HR', salary: 44000 },
    { id: 30, name: 'Payal', department: 'Finance', salary: 59000 },

    { id: 31, name: 'Abhishek', department: 'IT', salary: 67000 },
    { id: 32, name: 'Sonali', department: 'HR', salary: 48000 },
    { id: 33, name: 'Harsh', department: 'Finance', salary: 56000 },
    { id: 34, name: 'Pallavi', department: 'IT', salary: 64000 },
    { id: 35, name: 'Naveen', department: 'HR', salary: 45000 },
    { id: 36, name: 'Isha', department: 'Finance', salary: 60000 },
    { id: 37, name: 'Rakesh', department: 'IT', salary: 68000 },
    { id: 38, name: 'Tina', department: 'HR', salary: 49000 },
    { id: 39, name: 'Gaurav', department: 'Finance', salary: 57000 },
    { id: 40, name: 'Simran', department: 'IT', salary: 65000 },

    { id: 41, name: 'Prakash', department: 'HR', salary: 46000 },
    { id: 42, name: 'Bhavna', department: 'Finance', salary: 61000 },
    { id: 43, name: 'Aditya', department: 'IT', salary: 69000 },
    { id: 44, name: 'Ruchi', department: 'HR', salary: 47000 },
    { id: 45, name: 'Kishore', department: 'Finance', salary: 58000 },
    { id: 46, name: 'Monika', department: 'IT', salary: 66000 },
    { id: 47, name: 'Ashish', department: 'HR', salary: 50000 },
    { id: 48, name: 'Jyoti', department: 'Finance', salary: 62000 },
    { id: 49, name: 'Vivek', department: 'IT', salary: 70000 },
    { id: 50, name: 'Reena', department: 'HR', salary: 51000 }
  ]);
}
}
