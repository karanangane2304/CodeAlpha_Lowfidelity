// Mock data for service providers
export interface ServiceProvider {
  id: string;
  name: string;
  category: string;
  rating: number;
  experience: string;
  location: string;
  phone: string;
  availability: string;
  hourlyRate: string;
  description: string;
}

export const categories = [
  { id: 'electrician', name: 'Electrician', icon: '⚡' },
  { id: 'plumber', name: 'Plumber', icon: '🔧' },
  { id: 'carpenter', name: 'Carpenter', icon: '🔨' },
  { id: 'painter', name: 'Painter', icon: '🎨' },
  { id: 'cleaner', name: 'Cleaner', icon: '🧹' },
  { id: 'technician', name: 'Technician', icon: '⚙️' },
];

export const serviceProviders: ServiceProvider[] = [
  {
    id: '1',
    name: 'Raj Kumar',
    category: 'electrician',
    rating: 4.8,
    experience: '8 years',
    location: '2.5 km away',
    phone: '+91 98765 43210',
    availability: 'Available today',
    hourlyRate: '₹350/hr',
    description: 'Experienced electrician specializing in home wiring, repairs, and installation of electrical fixtures.',
  },
  {
    id: '2',
    name: 'Amit Sharma',
    category: 'electrician',
    rating: 4.5,
    experience: '5 years',
    location: '3.8 km away',
    phone: '+91 98765 43211',
    availability: 'Available tomorrow',
    hourlyRate: '₹300/hr',
    description: 'Certified electrician with expertise in residential and commercial electrical work.',
  },
  {
    id: '3',
    name: 'Suresh Patel',
    category: 'plumber',
    rating: 4.9,
    experience: '12 years',
    location: '1.8 km away',
    phone: '+91 98765 43212',
    availability: 'Available today',
    hourlyRate: '₹400/hr',
    description: 'Professional plumber for all types of pipe repairs, leakage fixes, and bathroom fittings.',
  },
  {
    id: '4',
    name: 'Vikram Singh',
    category: 'plumber',
    rating: 4.6,
    experience: '7 years',
    location: '4.2 km away',
    phone: '+91 98765 43213',
    availability: 'Available today',
    hourlyRate: '₹350/hr',
    description: 'Skilled plumber with experience in kitchen and bathroom installations.',
  },
  {
    id: '5',
    name: 'Ramesh Gupta',
    category: 'carpenter',
    rating: 4.7,
    experience: '10 years',
    location: '3.0 km away',
    phone: '+91 98765 43214',
    availability: 'Available tomorrow',
    hourlyRate: '₹450/hr',
    description: 'Expert carpenter specializing in furniture making, door/window repairs, and custom woodwork.',
  },
  {
    id: '6',
    name: 'Manoj Kumar',
    category: 'painter',
    rating: 4.4,
    experience: '6 years',
    location: '5.0 km away',
    phone: '+91 98765 43215',
    availability: 'Available today',
    hourlyRate: '₹280/hr',
    description: 'Professional painter for interior and exterior painting services.',
  },
  {
    id: '7',
    name: 'Deepak Yadav',
    category: 'technician',
    rating: 4.8,
    experience: '9 years',
    location: '2.2 km away',
    phone: '+91 98765 43216',
    availability: 'Available today',
    hourlyRate: '₹500/hr',
    description: 'AC and appliance repair technician with expertise in all major brands.',
  },
  {
    id: '8',
    name: 'Anil Verma',
    category: 'cleaner',
    rating: 4.6,
    experience: '4 years',
    location: '1.5 km away',
    phone: '+91 98765 43217',
    availability: 'Available today',
    hourlyRate: '₹250/hr',
    description: 'Professional cleaning services for homes and offices.',
  },
];
