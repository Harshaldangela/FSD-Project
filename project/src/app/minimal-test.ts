// Minimal test to reproduce the import issue
import { CompanyListingComponent } from './auth/component/auth/company-listing/company-listing.component';

// This should trigger the TypeScript error if there's an issue with the import
// We're just testing if the import works, so we won't instantiate the component
console.log('Import successful if no errors above');