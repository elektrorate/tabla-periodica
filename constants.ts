import type { ElementData, ElementCategory } from './types';

export const ELEMENTS_DATA: ElementData[] = [
  { atomicNumber: 14, symbol: 'Si', name: 'Silicio', atomicMass: 28.085, category: 'Metaloide', description: `Descripción del elemento:
El silicio es un metaloide duro y quebradizo, el segundo elemento más abundante en la corteza terrestre, presente en casi todos los silicatos.
Como materia prima en la cerámica:
Se incorpora como sílice (SiO2) en forma de cuarzo, arena silícea o fritas ricas en sílice. Es el formador de red principal del vidrio: aumenta dureza y resistencia, pero hace el esmalte más refractario y menos fluido.`, xpos: 14, ypos: 3 },
  { atomicNumber: 13, symbol: 'Al', name: 'Aluminio', atomicMass: 26.982, category: 'Otro metal', description: `Descripción del metal:
El aluminio es un metal ligero, blando y resistente a la corrosión por su capa protectora de óxido, muy abundante en la corteza terrestre.
Como materia prima en la cerámica:
Llega como Al2O3 en caolín, arcillas, feldespatos y alúmina calcinada. Refuerza la red vítrea, aumenta viscosidad, dureza y resistencia química del esmalte, y ayuda a controlar el escurrido y la estabilidad de color.`, xpos: 13, ypos: 3, imageUrl: 'https://images.periodictable.com/images/1380,0,1,1/13.JPG' },
  { atomicNumber: 5, symbol: 'B', name: 'Boro', atomicMass: 10.81, category: 'Metaloide', description: `Descripción del elemento:
El boro es un semimetal, no un metal propiamente dicho. Es duro, frágil y aparece en minerales como bórax y colemanita.
Como materia prima en la cerámica:
Se incorpora como B2O3 mediante fritas, boratos naturales y ácido bórico. Actúa como vitrificante de baja temperatura, baja el punto de fusión, amplía el rango de maduración y mejora la homogeneidad del vidrio.`, xpos: 13, ypos: 2, imageUrl: 'https://images.periodictable.com/images/1380,0,1,1/5.JPG' },
  { atomicNumber: 3, symbol: 'Li', name: 'Litio', atomicMass: 6.94, category: 'Alcalino', description: `Descripción del metal:
El litio es un metal alcalino muy ligero, blando y reactivo, de baja densidad y punto de fusión relativamente bajo. Reacciona con facilidad con el agua y el oxígeno del aire.
Como materia prima en la cerámica:
Se incorpora sobre todo como espodumena, petalita y carbonato de litio. Aporta Li2O como fundente muy potente, baja la temperatura de fusión y da esmaltes muy fluidos, brillantes o mates sedosos, elevando la expansión térmica.`, xpos: 1, ypos: 2 },
  { atomicNumber: 11, symbol: 'Na', name: 'Sodio', atomicMass: 22.990, category: 'Alcalino', description: `Descripción del metal:
El sodio es un metal alcalino blando, muy reactivo, que no se encuentra libre en la naturaleza, sino en sales como la halita (NaCl).
Como materia prima en la cerámica:
Llega a través de feldespato sódico, nefelina sienita, fritas sódicas o carbonato de sodio. Su óxido (Na2O) es un fundente fuerte que genera esmaltes fusibles, brillantes y con alta expansión térmica.`, xpos: 1, ypos: 3 },
  { atomicNumber: 19, symbol: 'K', name: 'Potasio', atomicMass: 39.098, category: 'Alcalino', description: `Descripción del metal:
El potasio es otro metal alcalino blando y muy reactivo, similar al sodio pero algo más pesado. Se encuentra en minerales como la silvina y los feldespatos potásicos.
Como materia prima en la cerámica:
Se introduce principalmente mediante feldespato potásico y fritas alcalinas. K2O actúa como fundente, favorece esmaltes brillantes y cristalizaciones suaves y contribuye de forma importante a la expansión del esmalte.`, xpos: 1, ypos: 4 },
  { atomicNumber: 12, symbol: 'Mg', name: 'Magnesio', atomicMass: 24.305, category: 'Alcalinotérreo', description: `Descripción del metal:
El magnesio es un metal ligero, plateado y relativamente reactivo, presente en minerales como dolomita, magnesita y talco.
Como materia prima en la cerámica:
Entra en la formulación como talco, dolomita o carbonato de magnesio. MgO tiene baja dilatación, aumenta la viscosidad del fundido y genera mates sedosos u opacos de magnesio, mejorando la estabilidad pero pudiendo producir pinholes si se usa en exceso.`, xpos: 2, ypos: 3 },
  { atomicNumber: 20, symbol: 'Ca', name: 'Calcio', atomicMass: 40.078, category: 'Alcalinotérreo', description: `Descripción del metal:
El calcio es un metal alcalinotérreo blando y reactivo, muy abundante en la corteza terrestre en forma de carbonatos y silicatos.
Como materia prima en la cerámica:
Llega como carbonato de calcio, wollastonita, yeso o feldespatos cálcicos. CaO es un fundente clave que da esmaltes duros, estables y relativamente brillantes, controla la fluidez y puede favorecer cristalizaciones.`, xpos: 2, ypos: 4 },
  { atomicNumber: 38, symbol: 'Sr', name: 'Estroncio', atomicMass: 87.62, category: 'Alcalinotérreo', description: `Descripción del metal:
El estroncio es un metal alcalinotérreo blando y plateado, químicamente similar al calcio y al bario, presente en minerales como la celestina.
Como materia prima en la cerámica:
Se introduce casi siempre como carbonato de estroncio. SrO actúa como fundente, genera esmaltes brillantes y cristalinos y se utiliza a menudo como sustituto menos tóxico del bario en formulaciones baríticas.`, xpos: 2, ypos: 5 },
  { atomicNumber: 56, symbol: 'Ba', name: 'Bario', atomicMass: 137.33, category: 'Alcalinotérreo', description: `Descripción del metal:
El bario es un metal alcalinotérreo pesado, muy reactivo y tóxico en estado soluble. Se encuentra en minerales como la barita.
Como materia prima en la cerámica:
Entra como carbonato de bario o fritas baríticas. BaO aporta un índice de refracción alto, produciendo esmaltes muy brillantes y mates cristalinos profundos, pero con problemas de toxicidad y alta expansión térmica.`, xpos: 2, ypos: 6 },
  { atomicNumber: 30, symbol: 'Zn', name: 'Zinc', atomicMass: 65.38, category: 'Metal de transición', description: `Descripción del metal:
El zinc es un metal de transición pobre, de color gris azulado, relativamente reactivo y muy usado en galvanizado.
Como materia prima en la cerámica:
Se introduce como óxido de zinc o fritas con ZnO. Funciona como fundente bivalente, da esmaltes brillantes y, a ciertas proporciones, mates cristalinos. También influye en el desarrollo de algunos pigmentos y puede aumentar la dureza del vidriado.`, xpos: 12, ypos: 4 },
  { atomicNumber: 82, symbol: 'Pb', name: 'Plomo', atomicMass: 207.2, category: 'Otro metal', description: `Descripción del metal:
El plomo es un metal pesado, muy denso y maleable, de bajo punto de fusión y alta toxicidad, especialmente en compuestos solubles.
Como materia prima en la cerámica:
Históricamente se ha introducido como óxido de plomo; hoy casi siempre en fritas plúmbicas. PbO es un fundente muy potente para baja temperatura, da esmaltes extremadamente brillantes y con gran desarrollo de color, pero su uso está muy restringido en piezas en contacto con alimentos por la posible liberación de plomo.`, xpos: 14, ypos: 6 },
  { atomicNumber: 40, symbol: 'Zr', name: 'Circonio', atomicMass: 91.224, category: 'Metal de transición', description: `Descripción del metal:
El circonio es un metal de transición resistente a la corrosión y de alto punto de fusión, presente en minerales como el circón. Su punto de fusión (circonio metálico) es aproximadamente 1855 °C (2128 K).
Como materia prima en la cerámica:
Para qué se usa en cerámica (uso principal)
Se usa sobre todo como opacificante en esmaltes y engobes. En cristiano: lo añades para que un esmalte deje de ser transparente y se vuelva más “leche”, más blanco, más cubriente. Es el estándar cuando quieres blanco estable a alta temperatura sin jugarte el color.

Funciona como opacificante muy estable, produce blancos limpios y aumenta la resistencia mecánica y química del esmalte.

Qué hace técnicamente en un esmalte
Aporta una fase muy refractaria (relacionada con ZrO2 en el sistema), así que suele:
Aumentar la opacidad y el poder cubriente.
Subir la viscosidad del fundido (el esmalte “corre” menos).
Bajar un poco el brillo si te pasas de carga (puede tender a satinar o “apagar” el brillo).
Puede aclarar colores y suavizar manchas, pero también “ensucia” algunos tonos si la carga es alta (por simple dispersión/velado).

Materiales donde lo encuentras
Circón / Zircon (ZrSiO4): la forma más común en cerámica de taller para opacificar esmaltes y engobes.
Zirconia / Óxido de circonio (ZrO2): más frecuente en cerámica técnica y refractarios; se usa por su alta resistencia y refractariedad.
Fritas y esmaltes comerciales opacificados: muchos productos industriales ya lo incorporan para dar blanco y cobertura.`, xpos: 4, ypos: 5 },
  { atomicNumber: 22, symbol: 'Ti', name: 'Titanio', atomicMass: 47.867, category: 'Metal de transición', description: `Descripción del metal:
El titanio es un metal de transición ligero, resistente a la corrosión y de alta relación resistencia/peso. En la naturaleza aparece como óxidos y titanatos.
Como materia prima en la cerámica:
Se incorpora como dióxido de titanio o rutilo. TiO2 actúa como opacificante y texturante, favorece mates, efectos quebrados en bordes y cristalizaciones, y modifica el tono de muchos colorantes.`, xpos: 4, ypos: 4 },
  { atomicNumber: 50, symbol: 'Sn', name: 'Estaño', atomicMass: 118.71, category: 'Otro metal', description: `Descripción del metal:
El estaño es un metal blando, maleable y de bajo punto de fusión, resistente a la corrosión en muchas condiciones.
Como materia prima en la cerámica:
Se usa como óxido de estaño (SnO2). Es un opacificante clásico para blancos estanníferos y participa en ciertos pigmentos rosas y amarillos. Aumenta la opacidad y la viscosidad del esmalte.`, xpos: 14, ypos: 5 },
  { atomicNumber: 26, symbol: 'Fe', name: 'Hierro', atomicMass: 55.845, category: 'Metal de transición', description: `Descripción del metal:
El hierro es un metal de transición abundante, base de los aceros, con varios estados de oxidación y fuerte tendencia a oxidarse.
Como materia prima en la cerámica:
Entra como óxidos de hierro y como impureza natural de arcillas y feldespatos. Es el colorante más común: en oxidación produce amarillos, ocres y marrones; en reducción, celadones, tenmokus y negros. Además, actúa como fundente moderado a alta temperatura.`, xpos: 8, ypos: 4 },
  { atomicNumber: 29, symbol: 'Cu', name: 'Cobre', atomicMass: 63.546, category: 'Metal de transición', description: `Descripción del metal:
El cobre es un metal de transición de color rojo anaranjado, buen conductor eléctrico y térmico, muy conocido en aleaciones como el bronce.
Como materia prima en la cerámica:
Llega como óxido o carbonato de cobre. En atmósfera oxidante da verdes y turquesas; en reducción, rojos y sangrados. Es muy sensible a la atmósfera del horno y a la composición del esmalte.`, xpos: 11, ypos: 4 },
  { atomicNumber: 27, symbol: 'Co', name: 'Cobalto', atomicMass: 58.933, category: 'Metal de transición', description: `Descripción del metal:
El cobalto es un metal de transición duro, magnético y de color gris azulado, presente en sulfuros y óxidos.
Como materia prima en la cerámica:
Se utiliza como óxido o carbonato de cobalto. Es el colorante azul más intenso, responsable de azules fuertes, violetas y casi negros con muy bajas dosis, estable en amplios rangos de temperatura.`, xpos: 9, ypos: 4 },
  { atomicNumber: 24, symbol: 'Cr', name: 'Cromo', atomicMass: 51.996, category: 'Metal de transición', description: `Descripción del metal:
El cromo es un metal de transición duro y brillante, muy resistente a la corrosión y con varios estados de oxidación.
Como materia prima en la cerámica:
Se introduce como óxido de cromo o en pigmentos tipo espinela. Es un colorante potente que produce verdes, pardos y, combinado con estaño o circonio, rosas y rojos específicos, muy estables a alta temperatura.`, xpos: 6, ypos: 4 },
  { atomicNumber: 25, symbol: 'Mn', name: 'Manganeso', atomicMass: 54.938, category: 'Metal de transición', description: `Descripción del metal:
El manganeso es un metal de transición duro y frágil, presente en numerosos minerales óxidos.
Como materia prima en la cerámica:
Llega como óxidos de manganeso. Genera marrones, violetas y negros, tanto en esmaltes como en pastas, y puede dar efectos metálicos o moteados. También se usa como matizador para romper colores demasiado limpios.`, xpos: 7, ypos: 4 },
  { atomicNumber: 28, symbol: 'Ni', name: 'Níquel', atomicMass: 58.693, category: 'Metal de transición', description: `Descripción del metal:
El níquel es un metal de transición duro, tenaz y resistente a la corrosión, de aspecto plateado.
Como materia prima en la cerámica:
Se incorpora como óxido de níquel. Produce grises, marrones y verdes apagados y se emplea para matizar otros colores y generar gamas sobrias o complejas.`, xpos: 10, ypos: 4, imageUrl: 'https://images.periodictable.com/images/1380,0,1,1/28.JPG' },
];

export const CATEGORY_COLORS: Record<ElementCategory, { bg: string; border: string; text: string; shadow: string }> = {
  'Alcalino': { bg: 'bg-orange-200', border: 'border-orange-300', text: 'text-orange-900', shadow: 'hover:shadow-orange-300/50' },
  'Alcalinotérreo': { bg: 'bg-yellow-200', border: 'border-yellow-300', text: 'text-yellow-900', shadow: 'hover:shadow-yellow-300/50' },
  'Metaloide': { bg: 'bg-teal-200', border: 'border-teal-300', text: 'text-teal-900', shadow: 'hover:shadow-teal-300/50' },
  'Metal de transición': { bg: 'bg-red-200', border: 'border-red-300', text: 'text-red-900', shadow: 'hover:shadow-red-300/50' },
  'Otro metal': { bg: 'bg-green-200', border: 'border-green-300', text: 'text-green-900', shadow: 'hover:shadow-green-300/50' },
};

export const CATEGORY_DESCRIPTIONS: Record<string, string> = {
  'Alcalino': 'En cerámica, los óxidos alcalinos (como Na₂O y K₂O, provenientes de feldespatos, cenizas o carbonatos) actúan como fundentes. Bajan la temperatura de fusión de las mezclas de esmaltes y cuerpos cerámicos, facilitando la vitrificación durante la cocción. Son esenciales en esmaltes brillantes y transparentes, pero en exceso pueden causar deformación o pérdida de resistencia. El sodio y el potasio también influyen en la expansión térmica del esmalte, afectando su ajuste al cuerpo cerámico. Se usan en cerámica utilitaria y artística, aunque deben dosificarse con cuidado para evitar defectos como craquelado o escamado.',
  'Alcalinotérreo': 'Los óxidos alcalinotérreos (como CaO, MgO, provenientes de calcita, dolomita o talco) también funcionan como fundentes, pero más moderados que los alcalinos. Aportan dureza, estabilidad y resistencia química a los esmaltes y cuerpos cerámicos. El óxido de calcio (cal) es común en esmaltes tradicionales y en cuerpos de gres; el óxido de magnesio puede generar acabados satinados o mates. Estos óxidos mejoran la durabilidad del esmalte frente a ácidos y choques térmicos. Son clave en cerámicas de alta temperatura y en formulaciones que buscan un equilibrio entre fusión y resistencia mecánica, como en baldosas o lozas sanitarias.',
  'Metaloide': 'En cerámica, los metaloides —especialmente el silicio y el boro— son fundamentales. El sílice (SiO₂), presente en cuarzo y arcillas, es el esqueleto estructural de cuerpos cerámicos y esmaltes, aportando rigidez, alta temperatura de fusión y resistencia al choque térmico. El boro (como B₂O₃, en boratos) actúa como fundente suave, usado en esmaltes de baja temperatura (como en cerámica raku o artística). Ambos influyen en la expansión térmica y la transparencia del vidriado. Aunque no son metales, su comportamiento químico permite que los esmaltes se fundan de forma controlada, formando vidrios estables y duraderos sobre la pieza cerámica durante la cocción.',
  'Metal de transición': 'Los metales de transición (como hierro, cobre, cobalto, manganeso, cromo) son colorantes clave en cerámica. Sus iones generan una amplia gama de colores en esmaltes y cuerpos arcillosos, dependiendo del ambiente de cocción (oxidación o reducción). Por ejemplo, el cobalto da azules intensos, el hierro varía de ámbar a verde o negro, y el cobre puede dar verdes o rojos metalizados (sangre de buey). Además, algunos (como el cromo) estabilizan colores o modifican la textura del esmalte. Su versatilidad y estabilidad a altas temperaturas los hacen indispensables en la cerámica artística, decorativa e industrial.',
  'Otro metal': 'En cerámica, los “otros metales” —como aluminio, plomo, estaño y zinc— desempeñan roles técnicos distintos. El aluminio (como Al₂O₃ de caolín o feldespato) aporta plasticidad a las arcillas y estabilidad a los esmaltes, evitando su corrida en cocción. El plomo, aunque menos usado hoy por su toxicidad, fue histórico como fundente potente en esmaltes vítreos brillantes. El estaño da opacidad blanca (óxido de estaño como opacificante), y el zinc puede inducir cristalización o tonos amarillentos. Estos metales influyen en la textura, brillo, opacidad y comportamiento térmico, siendo esenciales en formulaciones cerámicas tradicionales y contemporáneas.'
};
