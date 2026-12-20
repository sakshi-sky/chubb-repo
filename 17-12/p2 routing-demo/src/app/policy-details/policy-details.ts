import { Component, inject } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';

@Component({
  selector: 'app-policy-details',
  imports: [RouterLink],
  templateUrl: './policy-details.html',
  styleUrl: './policy-details.css'
})
export class PolicyDetails {
  private route = inject(ActivatedRoute);

  id = this.route.snapshot.paramMap.get('id');

  private all: Record<string, { name: string; premium: number; cover: number }> = {
    '1': { name: 'Health Shield', premium: 12000, cover: 500000 },
    '2': { name: 'Life Secure', premium: 25000, cover: 5000000 },
    '3': { name: 'Motor Protect', premium: 8000, cover: 800000 },
    '4': { name: 'Travel Safe', premium: 2500, cover: 300000 },
  };

  policy = this.all[this.id ?? ''];
}
