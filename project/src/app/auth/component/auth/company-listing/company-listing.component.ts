import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-company-listing',
  standalone: false,
  templateUrl: './company-listing.component.html',
  styleUrl: './company-listing.component.css',
})
export class CompanyListingComponent implements OnInit {
  companies = [
    {
      id: 1,
      name: 'Microsoft',
      logo: 'MSFT',
      industry: 'Technology',
      location: 'Bangalore, India',
      package: '₹12-20 LPA',
      positions: ['Software Engineer', 'Data Analyst', 'Product Manager'],
      description: 'Microsoft Corporation is an American multinational technology corporation which produces computer software, consumer electronics, personal computers, and related services.',
      website: 'https://www.microsoft.com',
      postedDate: '2025-10-15',
      deadline: '2025-11-15'
    },
    {
      id: 2,
      name: 'Google',
      logo: 'GOOGL',
      industry: 'Technology',
      location: 'Mumbai, India',
      package: '₹15-25 LPA',
      positions: ['Software Engineer', 'UX Designer', 'Data Scientist'],
      description: 'Google LLC is an American multinational technology company that specializes in Internet-related services and products, which include online advertising, search engine, cloud computing, software, and hardware.',
      website: 'https://www.google.com',
      postedDate: '2025-10-10',
      deadline: '2025-11-10'
    },
    {
      id: 3,
      name: 'Amazon',
      logo: 'AMZN',
      industry: 'E-commerce',
      location: 'Hyderabad, India',
      package: '₹8-18 LPA',
      positions: ['Software Development Engineer', 'Business Analyst', 'Cloud Support Associate'],
      description: 'Amazon.com, Inc. is an American multinational technology company which focuses on e-commerce, cloud computing, digital streaming, and artificial intelligence.',
      website: 'https://www.amazon.com',
      postedDate: '2025-10-05',
      deadline: '2025-11-05'
    },
    {
      id: 4,
      name: 'Infosys',
      logo: 'INFY',
      industry: 'IT Services',
      location: 'Pune, India',
      package: '₹3.5-8 LPA',
      positions: ['Systems Engineer', 'Power Programmer', 'Business Analyst'],
      description: 'Infosys Limited is an Indian multinational information technology company that provides business consulting, information technology and outsourcing services.',
      website: 'https://www.infosys.com',
      postedDate: '2025-10-01',
      deadline: '2025-10-31'
    },
    {
      id: 5,
      name: 'TCS',
      logo: 'TCS',
      industry: 'IT Services',
      location: 'Mumbai, India',
      package: '₹3.2-7 LPA',
      positions: ['Assistant System Engineer', 'System Engineer', 'IT Analyst'],
      description: 'Tata Consultancy Services Limited is an Indian multinational information technology services and consulting company headquartered in Mumbai.',
      website: 'https://www.tcs.com',
      postedDate: '2025-09-28',
      deadline: '2025-10-28'
    },
    {
      id: 6,
      name: 'Accenture',
      logo: 'ACN',
      industry: 'Consulting',
      location: 'Bangalore, India',
      package: '₹4-9 LPA',
      positions: ['Associate Software Engineer', 'Consultant', 'Data Analyst'],
      description: 'Accenture plc is an Irish-American professional services company that provides services in strategy, consulting, digital, technology and operations.',
      website: 'https://www.accenture.com',
      postedDate: '2025-09-25',
      deadline: '2025-10-25'
    }
  ];

  filteredCompanies = [...this.companies];
  searchTerm = '';
  selectedIndustry = '';
  selectedLocation = '';
  sortBy = 'postedDate';

  industries = ['Technology', 'E-commerce', 'IT Services', 'Consulting', 'Finance', 'Healthcare'];
  locations = ['Bangalore, India', 'Mumbai, India', 'Hyderabad, India', 'Pune, India', 'Chennai, India', 'Delhi, India'];

  constructor(private router: Router) {}

  ngOnInit(): void {
    this.applyFilters();
  }

  applyFilters(): void {
    this.filteredCompanies = this.companies.filter(company => {
      const matchesSearch = company.name.toLowerCase().includes(this.searchTerm.toLowerCase()) ||
                           company.industry.toLowerCase().includes(this.searchTerm.toLowerCase()) ||
                           company.positions.some(pos => pos.toLowerCase().includes(this.searchTerm.toLowerCase()));
      
      const matchesIndustry = !this.selectedIndustry || company.industry === this.selectedIndustry;
      const matchesLocation = !this.selectedLocation || company.location === this.selectedLocation;
      
      return matchesSearch && matchesIndustry && matchesLocation;
    });

    this.sortCompanies();
  }

  sortCompanies(): void {
    this.filteredCompanies.sort((a, b) => {
      if (this.sortBy === 'postedDate') {
        return new Date(b.postedDate).getTime() - new Date(a.postedDate).getTime();
      } else if (this.sortBy === 'package') {
        const aPackage = parseInt(a.package.replace(/[^\d]/g, ''));
        const bPackage = parseInt(b.package.replace(/[^\d]/g, ''));
        return bPackage - aPackage;
      } else if (this.sortBy === 'name') {
        return a.name.localeCompare(b.name);
      }
      return 0;
    });
  }

  clearFilters(): void {
    this.searchTerm = '';
    this.selectedIndustry = '';
    this.selectedLocation = '';
    this.sortBy = 'postedDate';
    this.applyFilters();
  }

  viewCompanyDetails(companyId: number): void {
    // Navigate to company details page
    console.log('Viewing company details for ID:', companyId);
  }

  applyToCompany(companyId: number): void {
    // Apply to company
    console.log('Applying to company ID:', companyId);
    alert('Application submitted successfully!');
  }
}