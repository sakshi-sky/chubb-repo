import { Service, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';

// Same fields as the Employee class in the API
export interface Employee {
  id: number;
  name: string;
  email: string;
  department: string;
  designation: string;
  salary: number;
  city: string;
}

@Service()
export class EmployeeService {

  private http = inject(HttpClient);

  private apiUrl = 'http://localhost:5200/api/employees';

  getEmployees() {
    return this.http.get<Employee[]>(this.apiUrl);
  }

  getEmployeeById(id: number) {
    return this.http.get<Employee>(`${this.apiUrl}/${id}`);
  }

}
