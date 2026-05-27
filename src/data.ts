import { Category, Product, Service } from './types';

export const categories: Category[] = [
  { id: '1', name: 'School Books', iconName: 'Book' },
  { id: '2', name: 'College Books', iconName: 'GraduationCap' },
  { id: '3', name: 'Competitive Exam Books', iconName: 'NotebookPen' },
  { id: '4', name: 'Novels', iconName: 'BookOpen' },
  { id: '5', name: 'Story Books', iconName: 'Library' },
  { id: '6', name: "Children's Books", iconName: 'Baby' },
  { id: '7', name: 'Religious Books', iconName: 'Church' }, // Using available lucide icons
  { id: '8', name: 'Stationery', iconName: 'PencilRuler' },
  { id: '9', name: 'Gift Items', iconName: 'Gift' },
];

export const featuredProducts: Product[] = [
  {
    id: 'p1',
    name: 'OPSC General Studies Complete Guide',
    category: 'Competitive Exam Books',
    imageUrl: 'https://images.unsplash.com/photo-1544947950-fa07a98d237f?auto=format&fit=crop&q=80&w=600&h=800',
    isBestseller: true,
  },
  {
    id: 'p2',
    name: 'Premium Geometry Box & Stationery Kit',
    category: 'Stationery',
    imageUrl: 'https://images.unsplash.com/photo-1510127034890-ba27508e9f1c?auto=format&fit=crop&q=80&w=600&h=800',
    isBestseller: true,
  },
  {
    id: 'p3',
    name: 'Class 10 NCERT Science Textbook',
    category: 'School Books',
    imageUrl: 'https://images.unsplash.com/photo-1532153955177-f59af40d6472?auto=format&fit=crop&q=80&w=600&h=800',
  },
  {
    id: 'p4',
    name: 'Elegant Birthday Gift Combo',
    category: 'Gift Items',
    imageUrl: 'https://images.unsplash.com/photo-1549465220-1a8b9238cd48?auto=format&fit=crop&q=80&w=600&h=800',
  },
];

export const services: Service[] = [
  { id: 's1', title: 'All Types of Books', iconName: 'Library', description: 'From school textbooks to novels.' },
  { id: 's2', title: 'School Supplies', iconName: 'Backpack', description: 'Complete kits for students.' },
  { id: 's3', title: 'Stationery Items', iconName: 'PenTool', description: 'Pens, notebooks, and art supplies.' },
  { id: 's4', title: 'Gift Collections', iconName: 'Gift', description: 'Unique gifts for every occasion.' },
  { id: 's5', title: 'WhatsApp Orders', iconName: 'MessageSquare', description: 'Order directly via WhatsApp.' },
  { id: 's6', title: 'Friendly Service', iconName: 'Smile', description: 'We are here to help you find what you need.' },
];
