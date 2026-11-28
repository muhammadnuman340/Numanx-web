// REAL testimonials only. The Testimonials section stays hidden while this list is empty.
// Add one only with the client's permission. Example shape:
// { quote: 'Exact words from the client.', name: 'Client name', business: 'Business name, Area', url: 'https://their-site.com' }

export interface Testimonial {
  quote: string;
  quoteUr?: string;
  name: string;
  business: string;
  url?: string;
}

export const testimonials: Testimonial[] = [];
