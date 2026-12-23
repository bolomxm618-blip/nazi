export type ProductPlan = {
  id: string;
  name: string;
  description?: string;
  price: number;
};

export type Product = {
  slug: string;
  tag?: string;
  name: string;
  desc?: string;
  label?: string;
  tone: string;
  image?: string;
  plans: ProductPlan[];
};

export const products: Product[] = [
  {
    "slug": "nazis-panel-ios",
    "tag": "FREE FIRE",
    "name": "NAZIS PANEL IOS",
    "desc": "Panel iOS optimizado para Free Fire, con diseño fluido y configuración rápida desde tu dispositivo Apple. Ofrece personalización avanzada y rendimiento estable para una experiencia de juego más cómoda y eficiente",
    "label": "MÁS VENDIDO",
    "tone": "red",
    "image": "/productos/panelIOS.png",
    "plans": [
      {
        "id": "nazis-panel-ios-weekly-gbox",
        "name": "Semanal",
        "description": "Con GBOX",
        "price": 14
      },
      {
        "id": "nazis-panel-ios-monthly-gbox",
        "name": "Mensual",
        "description": "Con GBOX",
        "price": 21
      },
      {
        "id": "nazis-panel-ios-quarterly-gbox",
        "name": "Trimestral",
        "description": "Con GBOX",
        "price": 45
      },
      {
        "id": "nazis-panel-ios-annual-gbox",
        "name": "Anual",
        "description": "Con GBOX",
        "price": 65
      },
      {
        "id": "nazis-panel-ios-weekly-no-gbox",
        "name": "Semanal",
        "description": "Sin GBOX",
        "price": 7.99
      },
      {
        "id": "nazis-panel-ios-monthly-no-gbox",
        "name": "Mensual",
        "description": "Sin GBOX",
        "price": 15.99
      },
      {
        "id": "nazis-panel-ios-quarterly-no-gbox",
        "name": "Trimestral",
        "description": "Sin GBOX",
        "price": 39.99
      },
      {
        "id": "nazis-panel-ios-annual-no-gbox",
        "name": "Anual",
        "description": "Sin GBOX",
        "price": 58.99
      }
    ]
  },
  {
    "slug": "bypass-uid",
    "tag": "FREE FIRE",
    "name": "NAZIS BYPASS",
    "desc": "Empareja con jugadores de celular usando el ID de tu cuenta, en partidas de hasta 50 jugadores. Compatible con Free Fire MAX y Free Fire normal",
    "label": "OFERTA",
    "tone": "dark",
    "image": "/productos/bypass.png",
    "plans": [
      {
        "id": "nazis-bypass-day-1",
        "name": "1 día",
        "price": 3
      },
      {
        "id": "nazis-bypass-weekly",
        "name": "Semanal",
        "price": 8
      },
      {
        "id": "nazis-bypass-monthly",
        "name": "Mensual",
        "price": 25
      },
      {
        "id": "nazis-bypass-quarterly",
        "name": "Trimestral",
        "price": 40
      },
      {
        "id": "nazis-bypass-lifetime",
        "name": "LifeTime",
        "price": 50
      }
    ]
  },
  {
    "slug": "menuvisual",
    "tag": "FREE FIRE",
    "name": "NAZIS MENU VISUAL",
    "desc": "Un menú chams para Free Fire permite resaltar a los enemigos con colores visibles a través de paredes y obstáculos, facilitando su localización y dando una ventaja visual durante las partidas. Ideal para mejorar la detección y reacción en combate",
    "label": "PREMIUM",
    "tone": "silver",
    "image": "/productos/MENUVISUAL.png",
    "plans": [
      {
        "id": "nazis-menu-visual-weekly",
        "name": "Semanal",
        "price": 5
      },
      {
        "id": "nazis-menu-visual-monthly",
        "name": "Mensual",
        "price": 15
      },
      {
        "id": "nazis-menu-visual-quarterly",
        "name": "Trimestral",
        "price": 20
      }
    ]
  },
  {
    "slug": "nazis-panel-supreme",
    "name": "NAZIS PANEL SUPREME",
    "tone": "dark",
    "plans": [
      {
        "id": "nazis-panel-supreme-days-7",
        "name": "7 días",
        "price": 5
      },
      {
        "id": "nazis-panel-supreme-days-30",
        "name": "30 días",
        "price": 20
      }
    ]
  },
  {
    "slug": "nazis-panel-complex",
    "name": "NAZIS PANEL COMPLEX",
    "tone": "dark",
    "plans": [
      {
        "id": "nazis-panel-complex-days-7",
        "name": "7 días",
        "price": 5
      },
      {
        "id": "nazis-panel-complex-days-30",
        "name": "30 días",
        "price": 20
      }
    ]
  },
  {
    "slug": "android-olograma",
    "tag": "FREE FIRE",
    "name": "NAZIS ANDROID",
    "desc": "Android Premium es una licencia digital para Android que optimiza tu experiencia de juego",
    "label": "ENTREGA RÁPIDA",
    "tone": "red",
    "image": "/productos/Olograma Android.png",
    "plans": [
      {
        "id": "nazis-android-weekly",
        "name": "Semanal",
        "price": 10
      },
      {
        "id": "nazis-android-monthly",
        "name": "Mensual",
        "price": 25
      },
      {
        "id": "nazis-android-quarterly",
        "name": "Trimestral",
        "price": 40
      }
    ]
  },
  {
    "slug": "movilador-ios-android",
    "tag": "FREE FIRE",
    "name": "NAZIS MOVILADOR",
    "desc": "Optimiza el rendimiento de tu dispositivo iOS y Android con nuestro movilador FPS más estables y mejor fluidez con solo conectar tu cable USB",
    "label": "NUEVO",
    "tone": "dark",
    "image": "/productos/mobilador.png",
    "plans": [
      {
        "id": "nazis-movilador-days-7",
        "name": "7 días",
        "price": 6
      },
      {
        "id": "nazis-movilador-month-1",
        "name": "1 mes",
        "price": 15
      },
      {
        "id": "nazis-movilador-permanent",
        "name": "Permanente",
        "price": 50
      }
    ]
  },
  {
    "slug": "opti-nazis",
    "tag": "OPTIMIZACIÓN",
    "name": "OPTI NAZIS",
    "desc": "Un panel limpio para optimizar tu PC sin tocar configuraciones raras. Escanea tu PC, aplica el perfil correcto y deja el sistema listo para jugar con menos procesos y mejor respuesta",
    "label": "POPULAR",
    "tone": "silver",
    "image": "/productos/Optimización.png",
    "plans": [
      {
        "id": "opti-nazis-standard",
        "name": "Acceso estándar",
        "description": "Modalidad base del producto",
        "price": 15
      }
    ]
  },
];
