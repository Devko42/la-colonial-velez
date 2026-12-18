export interface MenuVariant {
  label: string;
  price: number;
}

export interface MenuItem {
  id: string;
  name: string;
  price?: number;
  priceDisplay: string;
  variants?: MenuVariant[];
  desc?: string;
  featured?: boolean;
}

export interface MenuCategory {
  id: string;
  title: string;
  group: "principal" | "brunch" | "postres" | "bebidas";
  note?: string;
  items: MenuItem[];
}

export const formatCOP = (value: number): string =>
  value > 0 ? `$${value.toLocaleString("es-CO")}` : "Consultar";

export const highlightedDishes = [
  {
    id: "burger-embejucada",
    name: "Burger Embejucada",
    category: "Burgers",
    price: 38000,
    priceDisplay: "$38.000",
    desc: "Carne de la casa, queso cheddar, pollo desmechado con tártara, res desmechada en guiso y BBQ, cuajada apanada, chorizo bañado en miel y papita ripio.",
    img: "/images/burger.jpg",
  },
  {
    id: "pizza-velena",
    name: "Pizza o Calzone Veleña(o)",
    category: "Horno de Piedra",
    price: 19000,
    priceDisplay: "$19.000",
    desc: "Masa madre en horno de piedra con salsa napolitana, queso mozzarella fundido y cubos de bocadillo veleño. Disponible desde las 5:00 p.m.",
    img: "https://images.unsplash.com/photo-1574071318508-1cdbab80d002?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: "pasta-camarones",
    name: "Pasta",
    category: "Pastas",
    price: 35000,
    priceDisplay: "$35.000",
    desc: "Fetuccini con camarones salteados al ajillo en nuestra cremosa salsa de la casa, terminada con parmesano y tostadas de pan.",
    img: "/images/pasta.jpg",
  },
  {
    id: "waffle-hash-brown",
    name: "Waffle Hash Brown",
    category: "Brunch & Salados",
    price: 25000,
    priceDisplay: "$25.000",
    desc: "Delicioso waffle de papa, trozos de pechuga, cebolla caramelizada y champiñones frescos salteados en nuestra salsa blanca de la casa.",
    img: "/images/jummm.jpg",
  },
  {
    id: "punta-de-anca",
    name: "Calzone",
    category: "Carnes & Pescados",
    price: 35000,
    priceDisplay: "$35.000",
    desc: "300 gramos de punta de anca de res con chimichurri, acompañada de papas a la francesa o arepa y ensalada de la casa.",
    img: "/images/calzone.jpg",
  },
  {
    id: "chocowaffle",
    name: "Chocowaffle",
    category: "Postres",
    price: 20000,
    priceDisplay: "$20.000",
    desc: "Base artesanal de chocolate, fresas picadas, topping de crema de avellanas, crema chantilly y azúcar glass.",
    img: "https://images.unsplash.com/photo-1562376552-0d160a2f238d?auto=format&fit=crop&w=800&q=80",
  },
];

export const menuCategories: MenuCategory[] = [
  // ================= CARTA PRINCIPAL =================
  {
    id: "burgers",
    title: "Burgers",
    group: "principal",
    items: [
      { id: "burger-clasica", name: "Burger Clásica", price: 20000, priceDisplay: "$20.000", desc: "Carne de res, tocineta, queso mozzarella, tomate, lechuga y cebolla caramelizada." },
      { id: "burger-mexicana", name: "Burger Mexicana", price: 29000, priceDisplay: "$29.000", desc: "Carne de res, carne de birria en sus jugos, mozzarella, tocineta, aguacate, tomate, lechuga y jalapeños." },
      { id: "burger-colonial", name: "Burger Colonial", price: 27000, priceDisplay: "$27.000", desc: "Carne de res, cubos de pechuga, mozzarella, tocineta, tomate, lechuga y cebolla caramelizada." },
      { id: "burger-criolla", name: "Burger Criolla", price: 27000, priceDisplay: "$27.000", desc: "Carne de res, mozzarella, mix de maíz tierno, tocineta y guiso campesino, huevo frito, tomate, lechuga y cebolla caramelizada." },
      { id: "burger-sin-pingadas", name: "Burger Sin Pingadas", price: 34000, priceDisplay: "$34.000", desc: "Doble carne de res, doble queso mozzarella y cheddar, doble tocineta ahumada, tomate, lechuga y cebolla caramelizada." },
      { id: "burger-argentina", name: "Burger Argentina", price: 27000, priceDisplay: "$27.000", desc: "Carne de res, chorizo en chimichurri, mozzarella, tomate, lechuga y cebolla caramelizada." },
      { id: "burger-vegetariana", name: "Burger Vegetariana", price: 27000, priceDisplay: "$27.000", desc: "Carne vegetal, champiñones, mozzarella, aguacate, tomate, lechuga y cebolla caramelizada." },
      { id: "burger-porky", name: "Burger Porky", price: 32000, priceDisplay: "$32.000", featured: true, desc: "Carne de res, lomo de cerdo con chimichurri, tocineta y chorizo con melao, queso mozzarella, tomate y lechuga." },
      { id: "burger-atravesada", name: "Burger Atravesada", price: 31000, priceDisplay: "$31.000", desc: "Carne de la casa, mix de pollo desmechado con salsas de la casa y rodajas de chorizo, tajadas de maduro, tocineta, papita ripio, queso, tomate y lechuga." },
      { id: "burger-embejucada", name: "Burger Embejucada", price: 38000, priceDisplay: "$38.000", desc: "Carne de la casa, queso cheddar, pollo desmechado con tártara, res desmechada en guiso y BBQ, cuajada apanada, chorizo bañado en miel, papita ripio, tomate y lechuga." },
    ],
  },
  {
    id: "pizzas",
    title: "Pizza o Calzone",
    group: "principal",
    note: "Disponibles desde las 5:00 p.m. · Masa madre en horno de piedra",
    items: [
      { id: "pizza-margarita", name: "Pizza/Calzone Margarita", price: 20000, priceDisplay: "$20.000", desc: "Napolitana, mix de quesos, tomates confitados y albahaca fresca." },
      { id: "pizza-pepperoni", name: "Pizza/Calzone Pepperoni", price: 24000, priceDisplay: "$24.000", desc: "Napolitana, pepperoni, trozos de tocineta y mix de quesos." },
      { id: "pizza-pollo-pesto", name: "Pizza/Calzone Pollo Pesto", price: 26000, priceDisplay: "$26.000", desc: "Pesto, cubos de pechuga salteados, tomates confitados, mix de quesos y rúgula." },
      { id: "pizza-pollo-funghi", name: "Pizza/Calzone Pollo Funghi", price: 27000, priceDisplay: "$27.000", desc: "Salsa blanca, cubos de pechuga, champiñones, queso parmesano, tomate cherry y rúgula." },
      { id: "pizza-hawaiana", name: "Pizza/Calzone Hawaiana(o)", price: 25000, priceDisplay: "$25.000", desc: "Napolitana, piña caramelizada, tocineta y queso." },
      { id: "pizza-colonial", name: "Pizza/Calzone Colonial", price: 27000, priceDisplay: "$27.000", desc: "Napolitana, tocineta crujiente, cubos de pechuga y mix de quesos." },
      { id: "pizza-camarones", name: "Pizza/Calzone Camarones", price: 31000, priceDisplay: "$31.000", desc: "Napolitana, mix de quesos, camarones al ajillo, pimientos confitados y cebolla." },
      { id: "pizza-velena", name: "Pizza/Calzone Veleña(o)", price: 19000, priceDisplay: "$19.000", desc: "Napolitana, queso mozzarella fundido, coronada con cubos de bocadillo." },
      { id: "pizza-colombiana", name: "Pizza/Calzone Colombiana(o)", price: 30000, priceDisplay: "$30.000", desc: "Napolitana, queso mozzarella, res desmechada en guiso criollo, chorizo, maíz tierno y maduro." },
      { id: "pizza-italiana", name: "Pizza/Calzone Italiana(o)", price: 26000, priceDisplay: "$26.000", desc: "Pesto, burrata de búfala, tomates confitados, queso parmesano, aceite de oliva y rúgula fresca." },
      { id: "pizza-carnivora", name: "Pizza/Calzone Carnívora(o)", price: 34000, priceDisplay: "$34.000", featured: true, desc: "Napolitana, carne molida, tocineta ahumada, trozos de cabano premium, julianas de cebolla roja y pimentón, mix de quesos." },
      { id: "pizza-mexicana", name: "Pizza/Calzone Mexicana(o)", price: 29000, priceDisplay: "$29.000", desc: "Napolitana, res desmechada, pico de gallo, mozzarella, guacamole y jalapeños en rodajas." },
      { id: "pizza-vegetariana", name: "Pizza/Calzone Vegetariana(o)", price: 24000, priceDisplay: "$24.000", desc: "Napolitana, champiñones frescos, mix de quesos, tomates y pimientos confitados y rúgula fresca." },
    ],
  },
  {
    id: "carnes",
    title: "Carnes & Pescados",
    group: "principal",
    items: [
      { id: "picada-colonial", name: "Picada Colonial (Para 2)", price: 45000, priceDisplay: "$45.000", desc: "Tiras de pechuga de pollo, lomo de cerdo, churrasco de res, chorizo, arepa santandereana, chimichurri, guacamole, papas a la francesa y cebollitas rojas." },
      { id: "alitas", name: "Alitas (8 piezas)", price: 28000, priceDisplay: "$28.000", desc: "Crocantes alitas apanadas o sin apanar en salsa BBQ y/o miel mostaza, acompañadas de papas a la francesa y tártara." },
      {
        id: "trucha-ajillo",
        name: "Trucha al Ajillo (350 g)",
        priceDisplay: "$28.000 / $41.000",
        desc: "Trucha fresca al ajillo con papas a la francesa o arepa y ensalada.",
        variants: [
          { label: "Solo al ajillo", price: 28000 },
          { label: "Con camarones", price: 41000 },
        ],
      },
      {
        id: "salmon",
        name: "Salmón (250 g)",
        priceDisplay: "$46.000 / $59.000",
        featured: true,
        desc: "Filete a la plancha con papas a la francesa o arepa y ensalada. Al ajillo, Chimichurri o Maracuyá.",
        variants: [
          { label: "Clásico", price: 46000 },
          { label: "Con camarones", price: 59000 },
        ],
      },
      { id: "punta-de-anca", name: "Punta de Anca (300 g)", price: 35000, priceDisplay: "$35.000", featured: true, desc: "Punta de anca de res con chimichurri, acompañada con papas a la francesa o arepa y ensalada de la casa." },
      { id: "churrasco", name: "Churrasco (300 g)", price: 34000, priceDisplay: "$34.000", desc: "Chatas de res asadas al término de tu gusto con chimichurri, papas a la francesa o arepa y ensalada." },
      {
        id: "pechuga-grill",
        name: "Pechuga al Grill (300 g)",
        priceDisplay: "$27.000 / $32.000",
        desc: "Jugosa pechuga de pollo con papas a la francesa o arepa y ensalada de la casa.",
        variants: [
          { label: "Chimichurri", price: 27000 },
          { label: "Salsa tocineta y champiñones", price: 32000 },
        ],
      },
      { id: "cerdito-napolitano", name: "Cerdito Napolitano (300 g)", price: 31000, priceDisplay: "$31.000", desc: "Lomito de cerdo, tomate fresco, chimichurri de cilantro, mozzarella y parmesano, con papas a la francesa o arepa y ensalada." },
    ],
  },
  {
    id: "pastas",
    title: "Pastas",
    group: "principal",
    note: "Todas las pastas se acompañan con tostadas de pan",
    items: [
      { id: "pasta-colonial", name: "Pasta Colonial", price: 28000, priceDisplay: "$28.000", desc: "Fetuccini en nuestra cremosa salsa de la casa, tocineta crocante y cubos de pollo salteados, coronada con parmesano." },
      { id: "pasta-oriental", name: "Pasta Oriental", price: 27000, priceDisplay: "$27.000", desc: "Fetuccini con cubos de pechuga, champiñones y vegetales al wok en salsa de soya y teriyaki." },
      { id: "pasta-camarones", name: "Pasta Camarones", price: 35000, priceDisplay: "$35.000", featured: true, desc: "Fetuccini con camarones salteados al ajillo en nuestra cremosa salsa de la casa y lluvia de queso parmesano." },
      { id: "pasta-bolognesa", name: "Pasta Bolognesa", price: 27000, priceDisplay: "$27.000", desc: "Fetuccini en salsa bolognesa con carne molida y tomates, coronada con queso parmesano." },
      { id: "pasta-pesto", name: "Pasta Pesto", price: 28000, priceDisplay: "$28.000", desc: "Fetuccini en deliciosa salsa pesto de la casa, coronada con ensalada caprese y parmesano." },
    ],
  },
  {
    id: "sandwiches",
    title: "Sándwiches",
    group: "principal",
    items: [
      { id: "sand-mixto", name: "Sándwich Mixto", price: 28000, priceDisplay: "$28.000", desc: "Pan artesanal con cubos de pechuga, res desmechada en salsa de la casa, queso mozzarella, mix de verdes y salsas." },
      { id: "sand-vegetariano", name: "Sándwich Vegetariano", price: 24000, priceDisplay: "$24.000", desc: "Pan artesanal con champiñones frescos y vegetales salteados en teriyaki, mozzarella, tomate, mix de verdes y salsas." },
      { id: "sand-colonial", name: "Sándwich Colonial", price: 27000, priceDisplay: "$27.000", desc: "Pan artesanal con cubos de pechuga salteados en salsa de queso, tocineta ahumada, tomate, mix de verdes y salsas." },
      { id: "sand-jamon-pavo", name: "Sándwich Jamón de Pavo", price: 19000, priceDisplay: "$19.000", desc: "Pan artesanal con lonjas de jamón de pavo, queso mozzarella, tomate, mix de verdes y salsas de la casa." },
      { id: "sand-colombiano", name: "Sándwich Colombiano", price: 28000, priceDisplay: "$28.000", featured: true, desc: "Pan artesanal con res desmechada en hogao criollo, BBQ y tártara, mozzarella, tomate, mix de verdes y salsas." },
      { id: "sand-birria", name: "Sándwich Birria", price: 30000, priceDisplay: "$30.000", desc: "Pan artesanal con carne de birria en sus jugos, cebolla blanca, cilantro, mozzarella, tomate, mix de verdes y puré de aguacate." },
    ],
  },
  {
    id: "crepes-waffles",
    title: "Crepes & Waffles Salados",
    group: "principal",
    items: [
      { id: "crepe-colonial", name: "Crepe Colonial", price: 25000, priceDisplay: "$25.000", desc: "Pechuga en cubos y champiñones salteados en salsa de la casa, coronado con tocineta." },
      { id: "crepe-pollo-camaron", name: "Crepe Pollo-Camarón", price: 29000, priceDisplay: "$29.000", featured: true, desc: "Cubos de pollo y camarones al wok, cebolla en cascos en salsa de la casa, coronado con aguacate." },
      { id: "crepe-camarones", name: "Crepe Camarones", price: 31000, priceDisplay: "$31.000", desc: "Relleno de camarones al wok y cascos de cebolla en salsa de la casa, coronado con aguacate." },
      { id: "crepe-colombiano", name: "Crepe Colombiano", price: 26000, priceDisplay: "$26.000", desc: "Res desmechada, chorizo, cubos de maduro, tártara, guiso y BBQ." },
      { id: "waffle-colonial", name: "Waffle Colonial", price: 25000, priceDisplay: "$25.000", desc: "Cubos de pollo y champiñones en salsa de la casa y tocineta." },
      { id: "waffle-camarones", name: "Waffle Camarones", price: 31000, priceDisplay: "$31.000", desc: "Camarones al wok, cascos de cebolla, salsa de la casa y aguacate." },
      { id: "waffle-pollo-camaron", name: "Waffle Pollo-Camarón", price: 29000, priceDisplay: "$29.000", desc: "Cubos de pechuga y camarones salteados, cascos de cebolla en salsa de la casa y aguacate." },
      { id: "waffle-colombiano", name: "Waffle Colombiano", price: 26000, priceDisplay: "$26.000", desc: "Res desmechada, chorizo artesanal, cubitos de maduro, hogao criollo, tártara y BBQ." },
      { id: "waffle-vegetariano", name: "Waffle Vegetariano", price: 23000, priceDisplay: "$23.000", desc: "Cebolla salteada, zucchini, champiñones al wok en salsa teriyaki con soya y tomates cherry." },
      { id: "waffle-hash-brown", name: "Waffle Hash Brown", price: 25000, priceDisplay: "$25.000", featured: true, desc: "Waffle de papa, trozos de pechuga, cebolla caramelizada y champiñones en salsa de la casa." },
    ],
  },
  {
    id: "texmex-entradas",
    title: "Entradas, Tex-Mex & Menú Kids",
    group: "principal",
    items: [
      { id: "chorizos-casa", name: "Chorizos de la Casa", price: 15000, priceDisplay: "$15.000", featured: true, desc: "Chorizos caramelizados en reducción de panela, servidos con arepa santandereana." },
      { id: "empanaditas", name: "Empanaditas (5 und)", price: 18000, priceDisplay: "$18.000", desc: "Crujientes empanadas rellenas de carne, servidas con salsa tártara y ají de la casa." },
      { id: "aros-cebolla", name: "Aros de Cebolla (7 und)", price: 16000, priceDisplay: "$16.000", desc: "Crocantes aros de cebolla apanados servidos con salsa tártara." },
      { id: "nachos-clasicos", name: "Nachos Clásicos", price: 10000, priceDisplay: "$10.000", desc: "Nachos de maíz con guacamole fresco preparado al momento." },
      { id: "nachos-colonial", name: "Nachos La Colonial", price: 21000, priceDisplay: "$21.000", desc: "Nachos con res molida o cubos de pechuga salteados, queso fundido, pico de gallo, guacamole y jalapeños." },
      { id: "tacos-vaqueros", name: "Tacos Vaqueros (3 und)", price: 25000, priceDisplay: "$25.000", featured: true, desc: "Tortilla de maíz con guacamole, lechuga, pico de gallo, jalapeños, salsa roja mexicana y churrasco de res salteado." },
      { id: "tacos-birria", name: "Tacos de Birria (3 und)", price: 26000, priceDisplay: "$26.000", desc: "Tortillas de maíz con birria de res en sus jugos, mozzarella fundido, cebolla, cilantro, caldo de birria y limón." },
      { id: "salchipapa-kids", name: "Salchipapa Infantil (Kids)", price: 11000, priceDisplay: "$11.000", desc: "Salchicha americana en trozos, papas a la francesa y salsas." },
      { id: "nuggets-kids", name: "Nuggets de Pollo (Kids)", price: 15000, priceDisplay: "$15.000", featured: true, desc: "Crocantes nuggets de pollo apanados con papas a la francesa y salsas de la casa." },
    ],
  },
  {
    id: "rapidas",
    title: "Hot Dogs, Papa Loca & Desgranado",
    group: "principal",
    items: [
      { id: "hotdog-clasico", name: "Hot Dog Clásico", price: 19000, priceDisplay: "$19.000", desc: "Salchicha americana, tártara, mozzarella, papita fosforito, cebolla caramelizada y tocineta." },
      { id: "hotdog-criollo", name: "Hot Dog Criollo", price: 27000, priceDisplay: "$27.000", featured: true, desc: "Salchicha americana, tártara, mozzarella, papita fosforito, cebolla caramelizada, res desmechada en guiso criollo y maíz tierno." },
      { id: "hotdog-colonial", name: "Hot Dog Colonial", price: 25000, priceDisplay: "$25.000", desc: "Salchicha americana, tártara, mozzarella, papita fosforito, cebolla caramelizada, pollo desmechado en salsa de la casa y tocineta." },
      { id: "papaloca-mixta", name: "Papa Loca Mixta (Personal)", price: 30000, priceDisplay: "$30.000", featured: true, desc: "Papas a la francesa, chorizo, res desmechada con hogao, cubos de pollo salteados, salsa de la casa y tocineta." },
      { id: "papaloca-criolla", name: "Papa Loca Criolla (Personal)", price: 31000, priceDisplay: "$31.000", desc: "Papas a la francesa, chorizo, res desmechada con hogao criollo, salsa de la casa y tocineta." },
      { id: "papaloca-colonial", name: "Papa Loca Colonial (Personal)", price: 29000, priceDisplay: "$29.000", desc: "Papas a la francesa, chorizo, cubos de pollo salteados, salsa de la casa y tocineta." },
      { id: "papaloca-casa", name: "Papa Loca de la Casa (Para 2)", price: 41000, priceDisplay: "$41.000", desc: "Papas a la francesa, tártara, mozzarella, cubos de pollo, res desmechada con hogao, salchicha y tocineta." },
      { id: "desgranado-mixto", name: "Desgranado Mixto", price: 28000, priceDisplay: "$28.000", desc: "Maíz tierno al wok, res desmechada con guiso y cubos de pollo salteados, salsa de la casa y tocineta." },
      { id: "desgranado-criollo", name: "Desgranado Criollo", price: 29000, priceDisplay: "$29.000", desc: "Maíz tierno al wok, res desmechada con guiso, salsas y tocineta." },
      { id: "desgranado-colonial", name: "Desgranado Colonial", price: 27000, priceDisplay: "$27.000", featured: true, desc: "Maíz tierno al wok, cubos de pollo salteados, salsas y tocineta." },
    ],
  },
  {
    id: "adiciones",
    title: "Adiciones",
    group: "principal",
    items: [
      { id: "adicion-queso", name: "Adición Queso tajado", price: 2000, priceDisplay: "$2.000" },
      { id: "adicion-maiz", name: "Adición Maíz tierno (50 g)", price: 2000, priceDisplay: "$2.000" },
      { id: "adicion-aro", name: "Adición Aro de cebolla (und)", price: 2500, priceDisplay: "$2.500" },
      { id: "adicion-tocineta-arepa", name: "Adición Tocineta o Arepa (und)", price: 3000, priceDisplay: "$3.000" },
      { id: "adicion-aguacate", name: "Adición Aguacate", price: 4000, priceDisplay: "$4.000" },
      { id: "adicion-champinones", name: "Adición Champiñones", price: 4500, priceDisplay: "$4.500" },
      { id: "adicion-papas", name: "Adición Papas a la francesa", price: 5000, priceDisplay: "$5.000" },
      { id: "adicion-chorizo", name: "Adición Chorizo", price: 5500, priceDisplay: "$5.500" },
      { id: "adicion-salchicha", name: "Adición Salchicha (und)", price: 6500, priceDisplay: "$6.500" },
      { id: "adicion-carne", name: "Adición Carne Burger (und)", price: 9000, priceDisplay: "$9.000" },
      { id: "adicion-camarones", name: "Adición Camarones", price: 15000, priceDisplay: "$15.000" },
    ],
  },

  // ================= BRUNCH & DESAYUNOS =================
  {
    id: "brunch-especiales",
    title: "Brunch Especial",
    group: "brunch",
    note: "Disponibles de 8:00 a.m. a 11:00 a.m.",
    items: [
      { id: "brunch-hash-brown", name: "Hash Brown (Brunch)", price: 25000, priceDisplay: "$25.000", desc: "Waffle de papa, trozos de pechuga, cebolla caramelizada y champiñones frescos salteados en salsa blanca de la casa." },
      { id: "waffle-americano", name: "Waffle Americano", price: 18000, priceDisplay: "$18.000", desc: "Waffle artesanal con queso fundido, jamón de pavo, rúgula fresca, aguacate, huevo frito, tocineta crujiente y salsa de la casa." },
      { id: "huevos-napolitanos", name: "Huevos Napolitanos", price: 13000, priceDisplay: "$13.000", desc: "Huevos fritos bañados en salsa napolitana, servidos en cacerola y gratinados con parmesano. Con pan artesanal o arepa." },
      { id: "tostadas-colonial", name: "Tostadas Colonial", price: 17000, priceDisplay: "$17.000", desc: "Pan artesanal crunchy con guacamole fresco, huevos revueltos y topping a elección: champiñones salteados, tocineta crocante o jamón de pavo." },
      { id: "tostadas-francesas", name: "Tostadas Francesas de Fruta", price: 14000, priceDisplay: "$14.000", desc: "Pan artesanal rebozado en canela y mantequilla, con salsa de chocolate, banano, fresas y salsa de moras." },
    ],
  },
  {
    id: "desayunos-tradicionales",
    title: "Desayunos Tradicionales",
    group: "brunch",
    note: "Disponibles de 8:00 a.m. a 11:00 a.m.",
    items: [
      { id: "desayuno-americano", name: "Desayuno Americano", price: 13000, priceDisplay: "$13.000", desc: "Huevos al gusto (fritos, revueltos o pericos), mermelada artesanal, fruta, pan o arepa santandereana y bebida caliente (Americano, Latte o Chocolate)." },
      { id: "desayuno-colonial", name: "Desayuno Colonial", price: 15000, priceDisplay: "$15.000", desc: "Chorizo premium caramelizado, rodajas de aguacate, arepa a elección, huevos revueltos y ensalada de fruta." },
      { id: "caldo-colonial", name: "Caldo Colonial", price: 11000, priceDisplay: "$11.000", desc: "Caldo de papa en leche con dos huevos, arepa santandereana y bebida caliente (Americano, Latte o Chocolate)." },
      { id: "caldo-carne", name: "Caldo de Carne", price: 17000, priceDisplay: "$17.000", desc: "Caldo de papa con falda de costilla sin hueso, arepa santandereana y bebida caliente (Americano, Latte o Chocolate)." },
    ],
  },
  {
    id: "omelettes",
    title: "Omelettes",
    group: "brunch",
    note: "Acompañados de pan artesanal o arepa · 8:00 a.m. a 11:00 a.m.",
    items: [
      { id: "omelette-tradicional", name: "Omelette Tradicional", price: 13000, priceDisplay: "$13.000", desc: "Esponjoso omelette al sartén con jamón de pavo y queso mozzarella fundido." },
      { id: "omelette-colombiano", name: "Omelette Colombiano", price: 18000, priceDisplay: "$18.000", desc: "Relleno de carne desmechada con maíz tierno, tocineta ahumada, hogao criollo, BBQ y plátano maduro." },
      { id: "omelette-champinones", name: "Omelette Champiñones", price: 18000, priceDisplay: "$18.000", featured: true, desc: "Relleno de champiñones frescos, espinacas y cremosa salsa de la casa." },
      { id: "omelette-colonial", name: "Omelette Colonial", price: 16000, priceDisplay: "$16.000", desc: "Relleno de cubos de pechuga salteados, tocineta crujiente y salsa de la casa." },
    ],
  },

  // ================= POSTRES & HELADOS =================
  {
    id: "postres-waffles",
    title: "Postres",
    group: "postres",
    items: [
      { id: "chocowaffle", name: "Chocowaffle", price: 20000, priceDisplay: "$20.000", desc: "Base artesanal de chocolate, fresas picadas, crema de avellanas, crema chantilly y azúcar glass." },
      { id: "waffle-fruta-helado", name: "Waffle Fruta & Helado", price: 19000, priceDisplay: "$19.000", desc: "Base artesanal de waffle con crema de avellanas, fresa, banano, helado, cerezas, salsa de chocolate y azúcar glass." },
      { id: "trozos-waffle", name: "Trozos de Waffle", price: 16000, priceDisplay: "$16.000", desc: "Waffle en trozos, tres bolas de helado, cereza, salsa de chocolate y azúcar glass." },
      { id: "brownie-helado", name: "Brownie con Helado", price: 13000, priceDisplay: "$13.000", desc: "Cremoso brownie de chocolate, salsa de chocolate, crema chantilly y helado de vainilla." },
      { id: "fresas-crema", name: "Fresas con Crema", price: 14000, priceDisplay: "$14.000", desc: "Fresas en rodajas con capas de crema chantilly artesanal." },
      {
        id: "ensalada-frutas",
        name: "Ensalada de Frutas",
        priceDisplay: "$11.000 / $13.000",
        desc: "Banano, fresa y papaya con granola natural de cereales y frutos secos.",
        variants: [
          { label: "Sola", price: 11000 },
          { label: "Con helado", price: 13000 },
        ],
      },
    ],
  },
  {
    id: "helados",
    title: "Helados Con Arándanos",
    group: "postres",
    note: "Paletas artesanales · Consulta disponibilidad de sabores",
    items: [
      {
        id: "helado-don-arandano",
        name: "Paleta Helados Con Arándanos",
        price: 0,
        priceDisplay: "Consultar",
        desc: "Arándanos en Agua · Arándanos en Leche · Arequipe con arándanos · Chocolate con arándanos · Guanábana con arándanos · Maracuyá con arándanos · Oreo · Fresas con Crema · Limonada de Coco · Limonada de Hierbabuena · Bocadillo con queso.",
      },
    ],
  },

  // ================= BEBIDAS & CÓCTELES =================
  {
    id: "cocteles",
    title: "Cócteles",
    group: "bebidas",
    items: [
      { id: "coctel-cantarito", name: "Cantarito", price: 16000, priceDisplay: "$16.000", desc: "Tequila blanco, miel, limón y soda de toronja." },
      { id: "coctel-mojito", name: "Mojito", price: 16000, priceDisplay: "$16.000", desc: "Ron blanco, hierbabuena, limón, sirope y soda. Clásico, Frutos Amarillos o Arándanos." },
      { id: "coctel-margarita", name: "Margarita", price: 17000, priceDisplay: "$17.000", desc: "Tequila blanco, limón y triple sec. Clásico o Blue." },
      { id: "coctel-pina-colada", name: "Piña Colada", price: 18000, priceDisplay: "$18.000", desc: "Ron blanco, piña, leche y crema de coco." },
      { id: "coctel-tinto-verano", name: "Tinto de Verano", price: 15000, priceDisplay: "$15.000", desc: "Vino tinto, limón y ginger ale." },
    ],
  },
  {
    id: "naturales-sodas",
    title: "Bebidas Naturales, Sodas & Batidos",
    group: "bebidas",
    items: [
      { id: "limonada-natural", name: "Limonada Natural", price: 6000, priceDisplay: "$6.000" },
      { id: "limonada-hierbabuena", name: "Limonada de Hierbabuena", price: 7000, priceDisplay: "$7.000" },
      { id: "limonada-cerezada-uva", name: "Limonada Cerezada o Uva", price: 8000, priceDisplay: "$8.000" },
      { id: "limonada-verona", name: "Limonada Verona (Limón, fresa y albahaca)", price: 8000, priceDisplay: "$8.000" },
      { id: "limonada-coco", name: "Limonada de Coco", price: 10000, priceDisplay: "$10.000" },
      { id: "mandarinada-naranjada", name: "Mandarinada o Naranjada", price: 7000, priceDisplay: "$7.000" },
      { id: "maracumango", name: "Maracumango", price: 8000, priceDisplay: "$8.000" },
      {
        id: "jugo-natural",
        name: "Jugo Natural",
        priceDisplay: "$6.000 / $7.000",
        desc: "Consulta las frutas disponibles.",
        variants: [
          { label: "En agua", price: 6000 },
          { label: "En leche", price: 7000 },
        ],
      },
      {
        id: "batido-arandanos",
        name: "Batido de Arándanos",
        priceDisplay: "$10.000 / $11.000",
        variants: [
          { label: "En agua", price: 10000 },
          { label: "En leche", price: 11000 },
        ],
      },
      { id: "soda-frutos", name: "Soda Frutos Amarillos o Rojos", price: 10000, priceDisplay: "$10.000", desc: "Frutos frescos, zumo de limón, hielo y soda de tu preferencia." },
    ],
  },
  {
    id: "cafe-frappes",
    title: "Café, Frappés & Embotelladas",
    group: "bebidas",
    items: [
      { id: "cafe-tinto", name: "Café Campesino (Tinto) / Espresso", price: 3000, priceDisplay: "$3.000" },
      { id: "cafe-latte", name: "Latte / Capuccino", price: 5000, priceDisplay: "$5.000" },
      { id: "aromatica-frutal", name: "Aromática Frutal (Rojos o Amarillos)", price: 4500, priceDisplay: "$4.500" },
      { id: "milo-frio", name: "Milo Frío", price: 9000, priceDisplay: "$9.000" },
      { id: "frappe-sencillo", name: "Frappé con Chantilly o con Helado", price: 11000, priceDisplay: "$11.000" },
      { id: "frappe-completo", name: "Frappé con Helado y Chantilly", price: 12000, priceDisplay: "$12.000" },
      { id: "agua-pet", name: "Agua Pet 600 ml", price: 3000, priceDisplay: "$3.000" },
      { id: "soda-gaseosa", name: "Soda Bretaña / Ginger / Agua Mineral / Gaseosa Pet", price: 5000, priceDisplay: "$5.000" },
      { id: "soda-hatsu", name: "Soda Hatsu 300 ml", price: 5500, priceDisplay: "$5.500" },
      { id: "te-hatsu", name: "Té Hatsu 400 ml", price: 6000, priceDisplay: "$6.000" },
    ],
  },
  {
    id: "cervezas",
    title: "Cervezas",
    group: "bebidas",
    items: [
      { id: "cerveza-nacional", name: "Budweiser, Póker o Águila", price: 4500, priceDisplay: "$4.500" },
      { id: "cerveza-premium", name: "Coronita o Club Colombia", price: 5000, priceDisplay: "$5.000" },
      { id: "cerveza-importada", name: "Stella Artois, 3 Cordilleras o Corona Extra", price: 8000, priceDisplay: "$8.000" },
    ],
  },
];
