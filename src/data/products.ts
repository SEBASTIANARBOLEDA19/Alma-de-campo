export type JamCategory = 'todas' | 'disponibles' | 'desarrollo';

export interface JamSizeOption {
  label: string;
  weight: string;
  price: number;
}

export interface JamProduct {
  id: string;
  name: string;
  subtitle: string;
  benefitFocus: string;
  category: 'frutales' | 'cafe';
  categoryLabel: string;
  description: string;
  ingredients: string[];
  benefits: string[];
  pairing: string;
  originNote: string;
  stockLabel: string;
  inDevelopment?: boolean;
  imageUrl?: string;
  artworkTheme: {
    jamColor: string;
    jamHighlight: string;
    jamDeep: string;
    bgTint: string;
    botanical: 'banana-coffee' | 'mango-ginger' | 'pineapple-rosemary';
  };
  sizes: JamSizeOption[];
}

export const JAM_PRODUCTS: JamProduct[] = [
  {
    id: 'mango-jengibre',
    name: 'Mango & Jengibre',
    subtitle: 'Inmunidad y digestión · Endulzada con panela',
    benefitFocus: 'Vitaminas A y C con poder antiinflamatorio',
    category: 'frutales',
    categoryLabel: 'Frutal & Especiada',
    description:
      'Mango maduro de cosecha cocinado lentamente con jengibre fresco rallado y panela colombiana. Una mezcla vibrante, tropical y reconfortante sin conservantes ni azúcares refinados.',
    ingredients: ['Mango fresco maduro', 'Raíz de jengibre natural', 'Panela tradicional colombiana', 'Limón mandarino'],
    benefits: [
      'Mango: excelente fuente de vitaminas A y C que fortalece el sistema inmunológico.',
      'Jengibre: propiedades antiinflamatorias naturales que ayudan a la digestión.',
    ],
    pairing: 'Deliciosa con tostadas integrales, queso crema, yogur natural o tablas de quesos maduros.',
    originNote: 'Endulzada con panela · 250 g',
    stockLabel: 'Disponible',
    inDevelopment: false,
    imageUrl: '/assets/aistudio/WhatsApp_Image_2026-12-04_at_11.52.15_PM_ae5689b8.jpeg',
    artworkTheme: {
      jamColor: '#D97B1E',
      jamHighlight: '#F4A940',
      jamDeep: '#9E4D08',
      bgTint: '#F6EFE3',
      botanical: 'mango-ginger',
    },
    sizes: [{ label: 'Frasco 250 g', weight: '250 g', price: 29000 }],
  },
  {
    id: 'pina-romero',
    name: 'Piña & Romero',
    subtitle: 'Hidratación y vitalidad · Endulzada con panela',
    benefitFocus: 'Bromelina digestiva y frescura herbal',
    category: 'frutales',
    categoryLabel: 'Frutal & Herbal',
    description:
      'Piña miel jugosa cortada en trozos finos, caramelizada en paila con panela y perfumada con hojas frescas de romero de huerta. Fresca, luminosa y sorprendente.',
    ingredients: ['Piña miel en trozos', 'Romero fresco de huerta', 'Panela tradicional (sin azúcar refinada)', 'Limón tahití'],
    benefits: [
      'Piña: contiene bromelina, enzima digestiva natural, y es rica en vitamina C.',
      'Romero: favorece la circulación, ayuda a reducir el estrés y aporta propiedades antimicrobianas.',
    ],
    pairing: 'Extraordinaria sobre croissants, galletas artesanales con queso fresco o glaseados salados.',
    originNote: 'Endulzada con panela · 250 g',
    stockLabel: 'Disponible',
    inDevelopment: false,
    imageUrl: '/assets/aistudio/WhatsApp_Image_2026-12-04_at_11.52.15_PM__1__61d1b7af.jpeg',
    artworkTheme: {
      jamColor: '#E2A829',
      jamHighlight: '#F6CC5B',
      jamDeep: '#A87410',
      bgTint: '#F5F1E4',
      botanical: 'pineapple-rosemary',
    },
    sizes: [{ label: 'Frasco 250 g', weight: '250 g', price: 29000 }],
  },
  {
    id: 'banano-cafe',
    name: 'Banano & Café',
    subtitle: 'Energía y antioxidantes · Endulzada con panela',
    benefitFocus: 'Energía sostenida y concentración natural',
    category: 'cafe',
    categoryLabel: 'Con Café',
    description:
      'Nuestra próxima receta que unirá la dulzura natural del banano maduro con granos de café colombiano recién tostado y panela tradicional. Actualmente estamos afinando su lote final.',
    ingredients: ['Banano maduro seleccionado', 'Café colombiano tostado', 'Panela tradicional (sin azúcar refinada)', 'Zumo de limón'],
    benefits: [
      'Banano: rico en potasio, aporta energía sostenida y favorece la digestión.',
      'Café: alto en antioxidantes, estimula la concentración y el rendimiento físico.',
    ],
    pairing: 'Ideal sobre pan de masa madre tibio, arepas dulces, waffles o con queso campesino.',
    originNote: 'Endulzada con panela · 250 g',
    stockLabel: 'Producto en desarrollo',
    inDevelopment: true,
    artworkTheme: {
      jamColor: '#7C4523',
      jamHighlight: '#A46437',
      jamDeep: '#4B2711',
      bgTint: '#EFE9DE',
      botanical: 'banana-coffee',
    },
    sizes: [{ label: 'Frasco 250 g', weight: '250 g', price: 29000 }],
  },
];

export function formatCOP(amount: number): string {
  return new Intl.NumberFormat('es-CO', {
    style: 'currency',
    currency: 'COP',
    maximumFractionDigits: 0,
  }).format(amount);
}
