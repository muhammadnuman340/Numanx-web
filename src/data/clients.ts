// REAL clients only. The client strip stays hidden while this list is empty.
// Logo files go in src/assets/clients/. Example shape:
// { name: 'Business name', url: 'https://their-site.com', logo: 'business-name.svg' }

export interface Client {
  name: string;
  url?: string;
  logo?: string;
}

export const clients: Client[] = [];
