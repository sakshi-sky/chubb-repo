import { Service } from '@angular/core';

@Service()
export class Employee {

    getEmployees() {
        return ['Rahul', 'Priya', 'David', 'Sneha']; // api call -- database
    }

}
