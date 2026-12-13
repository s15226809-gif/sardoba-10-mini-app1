export type Category = 'sharlar' | 'bezaklar' | 'yangi';

export interface Product {
  id: string;
  name: string;
  category: Category;
  price: number; // so'mda
  inStock: boolean;
}

// Narxlar namunaviy. Haqiqiy narxlar kelgach shu faylda o'zgartiriladi.
export const categories: { id: Category; label: string }[] = [
  { id: 'sharlar', label: 'Sharlar' },
  { id: 'bezaklar', label: 'Bezaklar' },
  { id: 'yangi', label: 'Yangi mahsulotlar' },
];

export const products: Product[] = [
  { id: 'p1', name: "Happy Birthday yozuvli fol shar", category: 'sharlar', price: 15000, inStock: true },
  { id: 'p2', name: "Lateks sharlar to'plami (71 dona)", category: 'sharlar', price: 120000, inStock: true },
  { id: 'p3', name: 'Qalb shaklidagi fol sharlar', category: 'sharlar', price: 18000, inStock: true },
  { id: 'p4', name: 'Raqamli fol sharlar', category: 'sharlar', price: 12000, inStock: true },
  { id: 'p5', name: 'Harfli fol sharlar (A–Z)', category: 'sharlar', price: 12000, inStock: true },
  { id: 'p6', name: "Oltin tojli fol shar", category: 'sharlar', price: 16000, inStock: true },
  { id: 'p7', name: "Bayram shari (LED, Bluetooth disko shar)", category: 'yangi', price: 180000, inStock: true },
  { id: 'p8', name: 'Atirgul shaklidagi sham', category: 'bezaklar', price: 25000, inStock: true },
  { id: 'p9', name: "Kapalak shaklidagi atirgul sham", category: 'bezaklar', price: 30000, inStock: true },
  { id: 'p10', name: "Yurak shaklidagi sham (gulbarglar bilan)", category: 'bezaklar', price: 22000, inStock: true },
  { id: 'p11', name: "Asalari (kub) sham", category: 'bezaklar', price: 20000, inStock: true },
  { id: 'p12', name: "Shisha stakanli xushbo'y sham", category: 'bezaklar', price: 18000, inStock: true },
  { id: 'p13', name: 'LED chirog\' (sham ko\'rinishida)', category: 'bezaklar', price: 9000, inStock: true },
  { id: 'p14', name: "Suratli ramka (kumush, shisha)", category: 'bezaklar', price: 45000, inStock: true },
  { id: 'p15', name: "Oltin shamdon (to'plam)", category: 'bezaklar', price: 90000, inStock: true },
  { id: 'p16', name: "Lateks sharlar (turli ranglar, dona)", category: 'bezaklar', price: 2000, inStock: true },
  { id: 'p17', name: 'Oltin rangli bayroqcha va lenta', category: 'bezaklar', price: 35000, inStock: true },
  { id: 'p18', name: "Yangi kelgan: tadbir to'plami", category: 'yangi', price: 0, inStock: false },
];

export const formatPrice = (n: number) =>
  n === 0 ? "Narxi so'rang" : `${n.toLocaleString('uz-UZ')} so'm`;
