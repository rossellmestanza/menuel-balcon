/** Carta de El Balcón. Las imágenes son referenciales. */
export const CATEGORIES = [
  { id: 'pollo-brasa', name: 'Pollo a la brasa', icon: '🍗' },
  { id: 'parrilla', name: 'A la parrilla', icon: '🔥' },
  { id: 'picar', name: 'Para picar', icon: '🍟' },
  { id: 'combos', name: 'Combos', icon: '🥡' },
  { id: 'hamburguesas', name: 'Hamburguesas', icon: '🍔' },
  { id: 'extras', name: 'Extras', icon: '🍽️' },
  { id: 'bebidas-frias', name: 'Bebidas frías', icon: '🥤' },
  { id: 'bebidas-calientes', name: 'Bebidas calientes', icon: '☕' },
  { id: 'bebidas-alcohol', name: 'Bebidas con alcohol', icon: '🍹' },
  { id: 'cocteles', name: 'Cócteles', icon: '🍸' },
]

const product = (id, category, name, description, price, image, featured = false) => ({
  id, category, name, description, price, image, available: true, featured, extras: [],
})

const IMAGES = {
  chicken: '/images/products/pollo-brasa.jpg',
  grill: '/images/products/parrilla.jpg',
  snacks: '/images/products/piqueos.jpg',
  combo: '/images/products/combo.jpg',
  burger: '/images/products/hamburguesa.jpg',
  soda: '/images/products/gaseosa.png',
  lemonade: '/images/products/limonada.png',
}

export const DEFAULT_PRODUCTS = [
  product('cuarto-pollo', 'pollo-brasa', '1/4 de pollo', 'Papas y ensalada.', 19, IMAGES.chicken, true),
  product('octavo-pollo', 'pollo-brasa', '1/8 de pollo', 'Papas y ensalada.', 9.5, IMAGES.chicken, true),
  product('octavo-pollo-mixto', 'pollo-brasa', '1/8 de pollo mixto', 'Papas, ensalada y arroz chaufa.', 10, IMAGES.chicken, true),
  product('medio-pollo', 'pollo-brasa', '1/2 pollo', 'Papas y ensalada.', 38, IMAGES.chicken, true),
  product('pollo-entero', 'pollo-brasa', '1 pollo', 'Papas y ensalada.', 75, IMAGES.chicken, true),
  product('octavo-monstrito-brasa', 'pollo-brasa', '1/8 Monstrito a la brasa', 'Papas, ensalada, arroz chaufa y salchicha.', 13, IMAGES.combo, true),

  product('chuleta-cerdo', 'parrilla', 'Chuleta de cerdo', 'Papas, ensalada y arroz.', 18, IMAGES.grill),
  product('bistec-parrilla', 'parrilla', 'Bistec a la parrilla', 'Papas, ensalada y arroz.', 18, IMAGES.grill),
  product('pechuga-pollo', 'parrilla', 'Pechuga de pollo', 'Papas, ensalada y arroz.', 18, IMAGES.grill),
  product('anticucho-pollo', 'parrilla', 'Anticucho de pollo', 'Papas, ensalada y 2 brochetas.', 15, IMAGES.grill),
  product('anticucho-corazon', 'parrilla', 'Anticucho de corazón', 'Papas, ensalada y 2 brochetas.', 15, IMAGES.grill),
  product('anticucho-mixto', 'parrilla', 'Anticucho mixto', 'Papas, ensalada, 1 brocheta de carne y 1 brocheta de res.', 15, IMAGES.grill),
  product('parrilla-personal', 'parrilla', 'Parrilla personal', 'Papas, ensalada, chuleta, bistec, pechuga, chorizo y perro caliente.', 30, IMAGES.grill, true),
  product('parrilla-balcon', 'parrilla', 'Parrilla Balcón', 'Papas, ensalada, 200 g de chuleta, 200 g de bistec, 200 g de pechuga, chorizo y salchicha.', 55, IMAGES.grill, true),

  product('alitas-bbq', 'picar', 'Alitas BBQ', 'Papas y 6 alitas en salsa BBQ.', 15, IMAGES.snacks),
  product('alitas-acevichadas', 'picar', 'Alitas acevichadas', 'Papas y 6 alitas con salsa acevichada.', 15, IMAGES.snacks),
  product('alitas-diableras', 'picar', 'Alitas diableras', 'Papas y 6 alitas en salsa picante.', 15, IMAGES.snacks),
  product('alitas-crocantes', 'picar', 'Alitas crocantes', 'Papas y 6 alitas.', 15, IMAGES.snacks),
  product('salchipapa-clasica', 'picar', 'Salchipapa clásica', 'Papas y salchicha.', 8, IMAGES.snacks),
  product('salchipapa-mixta', 'picar', 'Salchipapa mixta', 'Papas, salchicha y chorizo.', 10, IMAGES.snacks),
  product('salchipapon', 'picar', 'Salchipapón', 'Papas, salchicha mixta, pollo deshilachado y huevo.', 12, IMAGES.snacks),
  product('salchibroaster', 'picar', 'Salchibroaster', 'Papas, salchicha y broaster.', 13, IMAGES.combo),
  product('octavo-monstrito-broaster', 'picar', '1/8 Monstrito broaster', 'Papas, ensalada, arroz chaufa y broaster.', 14, IMAGES.combo),
  product('cuarto-monstrito-broaster', 'picar', '1/4 Monstrito broaster', 'Papas, ensalada, arroz chaufa y broaster.', 20, IMAGES.combo),
  product('octavo-broaster', 'picar', '1/8 Broaster', 'Papas, ensalada y broaster.', 13, IMAGES.combo),

  product('combo-monstrito', 'combos', 'Combo Monstrito', 'Papas, ensalada, arroz chaufa, broaster y bebida.', 14.9, IMAGES.combo, true),
  product('combo-hamburguesa', 'combos', 'Combo Hamburguesa', 'Papas, tomate, lechuga, pepino, huevo, salchicha, queso Edam y bebida.', 10.9, IMAGES.burger, true),

  product('hamburguesa-carne', 'hamburguesas', 'Hamburguesa de carne', 'Papas, tomate, lechuga, pepino, huevo, salchicha y queso Edam.', 10, IMAGES.burger),
  product('hamburguesa-pollo', 'hamburguesas', 'Hamburguesa de pollo', 'Papas, tomate, lechuga, pepino, huevo, salchicha y queso Edam.', 10, IMAGES.burger),
  product('hamburguesa-cerdo', 'hamburguesas', 'Hamburguesa de cerdo', 'Papas, tomate, lechuga, pepino, huevo, salchicha y queso Edam.', 10, IMAGES.burger),
  product('hamburguesa-queso-tocino', 'hamburguesas', 'Hamburguesa queso tocino', 'Papas, tomate, lechuga, pepino, huevo, salchicha, queso Edam y tocino.', 15, IMAGES.burger),

  product('lomo-saltado', 'extras', 'Lomo saltado', 'Sin descripción indicada.', 20, IMAGES.grill),
  product('pollo-saltado', 'extras', 'Pollo saltado', 'Sin descripción indicada.', 20, IMAGES.grill),
  product('bistec-pobre', 'extras', 'Bistec a lo pobre', 'Sin descripción indicada.', 20, IMAGES.grill),
  product('chaufa-pollo', 'extras', 'Chaufa de pollo', 'Sin descripción indicada.', 18, IMAGES.combo),

  product('gaseosa-personal', 'bebidas-frias', 'Gaseosa personal', 'Coca-Cola o Inca Kola.', 2.5, IMAGES.soda),
  product('gaseosa-litro', 'bebidas-frias', 'Gaseosa de 1 litro', 'Coca-Cola o Inca Kola.', 8, IMAGES.soda),
  product('limonada', 'bebidas-frias', 'Limonada', 'Sin descripción indicada.', 8, IMAGES.lemonade),
  product('chicha-morada', 'bebidas-frias', 'Chicha morada', 'Sin descripción indicada.', 8, IMAGES.lemonade),
  product('cerveza-cusquena', 'bebidas-frias', 'Cerveza Cusqueña', 'Sin descripción indicada.', 10, IMAGES.soda),

  product('cafe', 'bebidas-calientes', 'Café', 'Sin descripción indicada.', 3, IMAGES.soda),
  product('infusion-emoliente', 'bebidas-calientes', 'Infusión (emoliente)', 'Sin descripción adicional.', 2, IMAGES.lemonade),
  product('emoliente', 'bebidas-calientes', 'Emoliente', 'Sabores: maracuyá, clásico o naranja.', 8, IMAGES.lemonade),

  product('alcohol-jamaica', 'bebidas-alcohol', 'Jamaica', 'Sin descripción indicada.', 15, IMAGES.lemonade),
  product('alcohol-maracuya', 'bebidas-alcohol', 'Maracuyá', 'Sin descripción indicada.', 15, IMAGES.lemonade),
  product('alcohol-naranja', 'bebidas-alcohol', 'Naranja', 'Sin descripción indicada.', 15, IMAGES.lemonade),

  product('pina-colada', 'cocteles', 'Piña colada', 'Sin descripción indicada.', 15, IMAGES.lemonade),
  product('pisco-sour', 'cocteles', 'Pisco sour', 'Sin descripción indicada.', 15, IMAGES.lemonade),
  product('machupicchu', 'cocteles', 'Machupicchu', 'Sin descripción indicada.', 15, IMAGES.lemonade),
]

export function loadProducts() {
  try {
    const raw = localStorage.getItem('elbalcon_products')
    if (raw) {
      const parsed = JSON.parse(raw)
      if (Array.isArray(parsed) && parsed.length) return parsed
    }
  } catch {
    /* ignore */
  }
  return DEFAULT_PRODUCTS
}

export function saveProducts(products) {
  localStorage.setItem('elbalcon_products', JSON.stringify(products))
}
