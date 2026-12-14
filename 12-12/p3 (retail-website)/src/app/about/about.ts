import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { ProductService } from '../services/product-service';

@Component({
  selector: 'app-about',
  imports: [RouterLink],
  templateUrl: './about.html',
  styleUrl: './about.css'
})
export class About {

  private products = inject(ProductService);

  // photos for the picture blocks, taken from our own catalogue
  heroPhotos = [123, 78, 94, 90].map(id => this.products.byId(id)!);
  storyPhotos = [190, 172, 12].map(id => this.products.byId(id)!);

  facts = [
    { value: '2019', label: 'Year we started' },
    { value: '77+', label: 'Products on the shelf' },
    { value: '9', label: 'Product categories' },
    { value: '3 days', label: 'Typical delivery time' },
    { value: '7 days', label: 'Easy returns' }
  ];

  pillars = [
    { title: 'Our mission', text: 'To make everyday shopping simple, honest and quick, so that anyone can find a good product at a fair price without hunting for it.' },
    { title: 'Our vision', text: 'To be the first store people think of for phones, fashion and home needs, in every city and small town we can deliver to.' },
    { title: 'Our promise', text: 'The price you see is the price you pay. Delivery is free, taxes are included and returns are easy for 7 days.' }
  ];

  milestones = [
    { year: '2019', title: 'The first shelf', text: 'Shopzy starts as a two person team selling phone accessories from a small office in Pune.' },
    { year: '2021', title: 'Laptops and watches', text: 'We add computers, tablets and watches and open a second warehouse in Hyderabad.' },
    { year: '2023', title: 'Fashion and home', text: 'Clothing, footwear, bags, beauty and home and kitchen join the catalogue.' },
    { year: '2026', title: 'Shopping online, made easy', text: 'A faster website with search suggestions, a simple cart and card or UPI payment.' }
  ];

  steps = [
    { title: 'We pick', text: 'Our buying team chooses every product. If we would not buy it ourselves, it does not get listed.' },
    { title: 'We check', text: 'Photos, prices and descriptions are checked twice before a product goes live.' },
    { title: 'We pack', text: 'Orders are packed in our own warehouses, with the invoice inside.' },
    { title: 'We deliver', text: 'Most parcels arrive in about three days, with free delivery on every order.' }
  ];

  team = [
    { name: 'Ananya Rao', role: 'Founder and CEO', about: 'Started Shopzy in 2019 after years in retail operations.' },
    { name: 'Rohan Mehta', role: 'Head of Buying', about: 'Chooses what goes on the shelf, from phones to kitchen tools.' },
    { name: 'Kavya Nair', role: 'Head of Technology', about: 'Builds the website, the search and the checkout.' },
    { name: 'Imran Sheikh', role: 'Customer Care Lead', about: 'Leads the team that answers every message within a working day.' }
  ];

  initials(name: string): string {
    return name.split(' ').map(w => w.charAt(0)).join('');
  }
}
