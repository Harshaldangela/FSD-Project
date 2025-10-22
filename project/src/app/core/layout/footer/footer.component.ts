import { Component } from '@angular/core';

@Component({
  selector: 'app-footer',
  standalone: false,
  templateUrl: './footer.component.html',
  styleUrls: ['./footer.component.css'],
})
export class FooterComponent {
  quickLinks = [
    { name: 'Home', path: '/' },
    { name: 'About Us', path: '/about' },
    { name: 'Why TCET', path: '/why-tcet' },
    { name: 'Admission', path: '/admission' },
    { name: 'Training & Placement', path: '/placement' },
    { name: 'HOC Cell', path: '/hoc-cell' },
    { name: 'Examination Cell', path: '/examination' },
    { name: 'LRC', path: '/lrc' },
    { name: 'Life @ TCET', path: '/campus-life' },
    { name: 'Career', path: '/career' },
    { name: 'Contact Us', path: '/contact' },
    { name: 'TCET Blogs', path: '/blogs' },
    { name: 'ERP Portal', path: '/erp', external: true },
  ];

  currentYear = new Date().getFullYear();
}
