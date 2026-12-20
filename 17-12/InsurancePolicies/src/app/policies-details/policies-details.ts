import { Component } from '@angular/core';
import { ActivatedRoute } from '@angular/router';

@Component({
  selector: 'app-policy-details',
  standalone: true,
  imports: [],
  templateUrl: './policies-details.html',
  styleUrl: './policies-details.css'
})
export class PolicyDetails {

  policyId: string | null;

  constructor(private route: ActivatedRoute) {

    this.policyId = this.route.snapshot.paramMap.get('id');

  }

  getPolicyName(): string {

    switch (this.policyId) {

      case '101':
        return 'Life Insurance';

      case '102':
        return 'Health Insurance';

      case '103':
        return 'Vehicle Insurance';

      default:
        return 'Policy Not Found';

    }

  }

}