"use strict";
const PLANES_DEF=[{"id": "mario", "nombre": "Plan de Mario · 2100 kcal", "kcal": 2100, "prot": 165, "comidas": [{"n": "ALMUERZO", "h": "13:30", "r": "unas 850 kcal · 64 g de proteína · es la comida grande del día", "o": [["A", [["Pechuga de pollo a la plancha", "220 g crudos", 242, 50], ["Cebolla y ají salteados", "1 taza (150 g)", 45, 1.5], ["Arroz integral cocido", "250 g (1 puño grande)", 275, 5.5], ["Ensalada verde con aceite de oliva", "1 plato + 1 cda (110 g)", 145, 2], ["Naranja", "1 grande (200 g)", 85, 1.5], ["Pan integral", "1 rebanada (35 g)", 90, 3.5]]], ["B", [["Pescado al horno o atún al agua", "250 g / 2 latas y media", 250, 50], ["Quinoa o lentejas cocidas", "250 g", 300, 11], ["Tomate y pepino con aceite", "1 de cada uno + 1 cda (280 g)", 165, 2], ["Banana", "1 mediana (120 g)", 105, 1.3]]], ["C", [["Cerdo magro al horno", "200 g (1 palma grande)", 360, 56], ["Papa o boniato al horno", "250 g", 215, 5], ["Ensalada verde con aceite de oliva", "1 plato + 1 cda (110 g)", 145, 2], ["Fruta", "1 unidad (150 g)", 90, 1]]]], "d": 1, "ord": 1}, {"n": "COMIDA 2", "h": "17:00", "r": "unas 600 kcal · 53 g de proteína · es la pre-entreno", "o": [["A", [["Pechuga de pollo a la plancha", "200 g crudos", 220, 46], ["Cebolla y ají salteados", "1 taza (150 g)", 45, 1.5], ["Arroz integral cocido", "150 g (1 puño)", 165, 3], ["Ensalada verde con aceite de oliva", "1 plato + 1 cda (110 g)", 145, 2]]], ["B", [["Pescado al horno o atún al agua", "220 g / 2 latas", 220, 44], ["Quinoa o lentejas cocidas", "180 g (1 puño)", 215, 8], ["Tomate y pepino con aceite", "½ y ½ + 1 cda (140 g)", 165, 2]]], ["C", [["Cerdo magro al horno", "180 g (1 palma)", 325, 50], ["Papa o mandioca al horno", "150 g", 130, 3], ["Ensalada verde con aceite de oliva", "1 plato + 1 cda (110 g)", 145, 2]]]], "d": 0, "ord": 20}, {"n": "CENA", "h": "21:45", "r": "unas 600 kcal · 38 a 61 g de proteína · después del batido", "o": [["A", [["Pan integral", "2 rebanadas (70 g)", 180, 7], ["Pollo cocido", "150 g (1 palma)", 250, 46], ["Tomate y lechuga", "½ tomate + lechuga (110 g)", 30, 1.5], ["Queso en fetas", "1 feta (20 g)", 65, 4.5], ["Licuado verde", "1 vaso (300 ml)", 70, 2]]], ["B", [["Pan integral", "2 rebanadas (70 g)", 180, 7], ["Carne magra", "150 g (1 palma)", 290, 43], ["Vegetales en el sándwich", "lechuga y tomate (60 g)", 25, 1], ["Gelatina light", "1 porción (120 g)", 10, 1], ["Licuado verde", "1 vaso (300 ml)", 70, 2]]], ["C", [["Huevos duros", "2 unidades (110 g)", 156, 13], ["Atún al agua", "1 lata escurrida (80 g)", 90, 20], ["Aceitunas", "10 unidades (35 g)", 60, 0.5], ["Lechuga, tomate y vegetales con aceite", "1 plato + 1 cda (150 g)", 145, 3], ["Banana", "1 mediana (120 g)", 105, 1.3]]]], "d": 1, "ord": 3}, {"n": "BATIDO", "h": "21:30", "r": "solo los días que entrenás", "o": [["—", [["Proteína Integralmedica", "1 scoop (30 g)", 120, 24], ["Leche Conaprole Especial", "250 ml", 160, 8]]]], "d": 0, "ord": 13}, {"n": "LICUADO VERDE", "h": "", "r": "1 vaso, va con la comida 3", "o": [["—", [["Pepino picado", "½ taza (70 g)", 10, 0.5], ["Manzana verde picada", "½ taza (70 g)", 37, 0.2], ["Lechuga o espinaca", "2 puños (40 g)", 10, 1], ["Agua", "1 vaso (250 ml)", 0, 0], ["Edulcorante", "a gusto", 0, 0]]]], "d": 0, "ord": 14}, {"n": "MERIENDA", "h": "18:30", "d": 1, "ord": 2, "r": "unas 270 kcal · la hora es orientativa, movela como te quede", "o": [["A", [["Café con un chorrito de leche descremada", "1 taza (150 ml)", 25, 2.5], ["Tostada fina de paquete (integral)", "3 unidades (45 g)", 165, 6], ["Queso en fetas", "1 feta (20 g)", 65, 4.5], ["Tomate en rodajas", "unas rodajas (80 g)", 10, 0.5], ["Edulcorante", "1 medida o 1 sobrecito", 0, 0]]], ["B", [["Yogur descremado sin azúcar", "200 g", 70, 9], ["Banana", "1 mediana (120 g)", 105, 1.3], ["Frutos secos", "20 g (1 puño chico)", 127, 4]]], ["C", [["Fruta", "1 unidad (150 g)", 90, 1], ["Maní sin sal", "25 g (1 puño)", 145, 6.5]]], ["D", [["Café con un chorrito de leche descremada", "1 taza (150 ml)", 25, 2.5], ["Galletitas María", "4 unidades (20 g)", 88, 1.6], ["Mermelada casera", "1 cucharada (20 g)", 55, 0.2], ["Yogur descremado sin azúcar", "200 g", 70, 9], ["Edulcorante", "1 medida o 1 sobrecito", 0, 0]]]]}, {"n": "PICOTEO", "h": "", "d": 1, "ord": 9, "sin": 1, "r": "lo que picaste entre comidas", "o": [["✓", []]]}]}, {"id": "libre", "nombre": "Libre · armás tu propio día", "comidas": [{"n": "ALMUERZO", "h": "13:30", "r": "armala con el buscador de alimentos", "o": [["✓", []]], "d": 1, "ord": 1}, {"n": "COMIDA 2", "h": "17:00", "r": "armala con el buscador de alimentos", "o": [["✓", []]], "d": 0, "ord": 20}, {"n": "CENA", "h": "21:45", "r": "armala con el buscador de alimentos", "o": [["✓", []]], "d": 1, "ord": 3}, {"n": "BATIDO", "h": "21:30", "r": "solo los días que entrenás", "o": [["—", [["Proteína Integralmedica", "1 scoop (30 g)", 120, 24], ["Leche Conaprole Especial", "250 ml", 160, 8]]]], "d": 0, "ord": 13}, {"n": "LICUADO VERDE", "h": "", "r": "1 vaso, va con la comida 3", "o": [["—", [["Pepino picado", "½ taza (70 g)", 10, 0.5], ["Manzana verde picada", "½ taza (70 g)", 37, 0.2], ["Lechuga o espinaca", "2 puños (40 g)", 10, 1], ["Agua", "1 vaso (250 ml)", 0, 0], ["Edulcorante", "a gusto", 0, 0]]]], "d": 0, "ord": 14}, {"n": "MERIENDA", "h": "18:30", "d": 1, "ord": 2, "r": "armala con el buscador de alimentos", "o": [["✓", []]]}, {"n": "PICOTEO", "h": "", "d": 1, "ord": 9, "sin": 1, "r": "lo que picaste entre comidas", "o": [["✓", []]]}]}];
const ETAPAS=[
 [0 ,3 ,"🍽️","Digestión","El cuerpo está usando lo que acabás de comer. La insulina está alta y no se toca la grasa."],
 [3 ,8 ,"📉","Bajando la insulina","Terminó de absorberse la comida. La insulina cae y el cuerpo pasa al glucógeno del hígado."],
 [8 ,12,"🔋","Reservas del hígado","El glucógeno se va agotando. Empieza a soltarse grasa para cubrir el hueco."],
 [12,16,"🔥","Quema de grasa","La grasa pasa a ser el combustible principal. Acá es donde estás la mayoría de las mañanas."],
 [16,24,"⚡","Cetosis leve","El hígado empieza a fabricar cuerpos cetónicos. Mucha gente nota la cabeza más despejada."],
 [24,99,"⏳","Ayuno prolongado","Pasaste las 24 horas. Esto ya no es 16:8 y no es lo que estamos haciendo."]
];
const FASES_DEF=[{"t": "SEMANAS 1 Y 2 · SIN FERMENTABLES", "x": "Fuera cebolla, ajo, manzana, pera, pasas de uva, lentejas, garbanzos, repollo y miel. Los lácteos quedan: seguí con la leche en el batido."}, {"t": "SEMANAS 3 Y 4 · VOLVÉ A PROBAR", "x": "Metelos de a uno, dos o tres días cada uno, y mirá qué pasa. El que te hinche, ya lo encontraste. Si ninguno te hizo nada, probá sacar los lácteos esas dos semanas."}, {"t": "A PARTIR DE LA SEMANA 5", "x": "Quedate con lo que te funcionó. Si ninguna de las dos pruebas cambió nada, eso lo mira un médico antes de seguir tocando la comida."}];
const ALIMENTOS_DEF=[["Aceite de girasol", "1 cucharada (14 g)", 120, 0], ["Aceite de oliva", "1 cucharada (14 g)", 120, 0], ["Aceitunas", "1 unidad (5 g)", 6, 0.05], ["Acelga hervida", "1 taza (150 g)", 35, 3], ["Agua", "1 vaso (250 ml)", 0, 0], ["Aguja", "1 palma (150 g)", 310, 40], ["Ajo", "1 diente (3 g)", 5, 0.2], ["Ají o morrón", "1 unidad (120 g)", 30, 1.2, 0, "pimiento morron"], ["Albóndigas", "1 unidad (40 g)", 70, 6.5, 0, "albondiga carne picada sueltas al horno a la cacerola"], ["Albóndigas con salsa", "1 plato (200 g)", 320, 24, 0, "casero casera hecho en casa carne picada tuco"], ["Albóndigas de pollo", "1 unidad (40 g)", 60, 7, 0, "albondiga ave sueltas"], ["Albóndigas fritas", "1 unidad (40 g)", 95, 6.5, 0, "albondiga carne picada sueltas"], ["Alfajor chico (tipo alfajorcito)", "1 unidad (25 g)", 102, 1.8], ["Alfajor común (Portezuelo, Punta Ballena)", "1 unidad (40 g)", 150, 2], ["Alfajor de maicena casero", "1 unidad (45 g)", 180, 2, 0, "casero casera hecho en casa dulce de leche"], ["Alfajor de panadería", "1 unidad (100 g)", 390, 7], ["Alfajor triple o grande", "1 unidad (60 g)", 255, 3.5], ["Alitas de pollo", "3 unidades (120 g)", 290, 26], ["Almendras", "1 puñado (25 g)", 145, 5], ["Ananá", "1 rodaja (85 g)", 42, 0.5, 0, "piña"], ["Arroz blanco cocido", "1 puño (150 g)", 195, 4], ["Arroz con leche", "1 pote (150 g)", 220, 5], ["Arroz con pollo", "1 plato (350 g)", 480, 30, 0, "casero casera hecho en casa guiso"], ["Arroz integral cocido", "1 puño (150 g)", 165, 3.5], ["Arroz primavera", "1 plato (300 g)", 380, 10], ["Arvejas cocidas", "1 taza (160 g)", 135, 9, 0, "guisantes legumbre"], ["Asado de tira", "1 porción (200 g)", 520, 38, 0, "carne vacuna vaca res parrilla"], ["Atún al aceite escurrido", "1 lata (80 g)", 160, 22], ["Atún al agua", "1 lata escurrida (80 g)", 90, 20], ["Avena", "3 cdas (30 g)", 115, 4], ["Azúcar", "1 cucharadita (5 g)", 20, 0], ["Banana", "1 mediana (120 g)", 105, 1.3], ["Barrita de cereal", "1 unidad (25 g)", 100, 1.5], ["Barrita de proteína", "1 unidad (50 g)", 190, 15], ["Batido de proteína con agua", "1 scoop + 250 ml", 120, 24], ["Batido de proteína con leche", "1 scoop + 250 ml", 280, 32], ["Berenjena asada", "1 unidad (200 g)", 50, 2], ["Berenjenas rellenas", "2 mitades (250 g)", 290, 15, 0, "casero casera hecho en casa rellenas horno"], ["Bife ancho (ojo de bife)", "1 bife (180 g)", 430, 42], ["Bife angosto", "1 bife (180 g)", 400, 43], ["Bizcocho dulce", "1 unidad (40 g)", 180, 3, 0, "panaderia factura"], ["Bizcocho salado", "1 unidad (35 g)", 150, 2.5, 0, "panaderia salado grasa"], ["Bizcochuelo", "1 porción (60 g)", 200, 4], ["Bombón", "1 unidad (15 g)", 80, 1], ["Bondiola curada", "3 fetas (30 g)", 95, 9], ["Bondiola de cerdo", "1 porción (150 g)", 390, 36], ["Boniato", "1 mediano (150 g)", 130, 2, 0, "batata camote"], ["Boniato hervido", "1 unidad mediana (150 g)", 135, 2], ["Brownie", "1 unidad (60 g)", 270, 3.5, 0, "chocolate cuadrado"], ["Brócoli", "1 taza (150 g)", 50, 4], ["Brótola", "1 filete (150 g)", 145, 29], ["Budín de pan", "1 porción (120 g)", 250, 6], ["Budín de verduras", "1 porción (150 g)", 220, 10], ["Buseca", "1 plato (350 g)", 400, 26], ["Buñuelos de acelga", "3 unidades (90 g)", 230, 6, 0, "casero casera hecho en casa fritos espinaca"], ["Caballa en lata", "1 lata (90 g)", 180, 21], ["Café con leche descremada", "1 taza (200 ml de leche)", 68, 6.4], ["Café con leche en cápsula", "1 taza (180 ml)", 44, 2.4, 0, "cápsula capsula dolce gusto nescafe maquina monodosis au lait"], ["Café con leche entera", "1 taza (200 ml de leche)", 128, 6.4], ["Café con un chorrito de leche descremada", "1 taza (30 ml de leche)", 10, 1, 0, "chorrito poquito soluble amargo"], ["Café cortado con leche descremada", "1 pocillo (50 ml de leche)", 17, 1.6, 0, "cortado chorrito poca leche soluble"], ["Café cortado con leche entera", "1 pocillo (50 ml de leche)", 32, 1.6, 0, "cortado chorrito poca leche"], ["Café solo", "1 taza (sin leche)", 0, 0], ["Caipiriña", "1 vaso (200 ml)", 200, 0, 0, "trago coctel cachaza lima caipirinha caipirinha cocktail"], ["Calamar a la plancha", "1 porción (150 g)", 140, 25], ["Camarones", "1 porción (120 g)", 115, 24], ["Canelones", "2 unidades (200 g)", 380, 20], ["Canelones de verdura caseros", "2 unidades (200 g)", 330, 14, 0, "casero casera hecho en casa pasta horno acelga"], ["Cappuccino dulce de leche en cápsula", "1 taza (240 ml)", 73, 1.7, 0, "cápsula capsula dolce gusto nescafe maquina monodosis"], ["Cappuccino en cápsula", "1 taza (240 ml)", 82, 3.6, 0, "cápsula capsula dolce gusto nescafe maquina monodosis"], ["Cappuccino light en cápsula", "1 taza (240 ml)", 48, 3.5, 0, "cápsula capsula dolce gusto nescafe maquina monodosis skinny"], ["Carne al horno con papas", "1 plato (300 g)", 520, 38, 0, "casero casera hecho en casa asado horno guarnicion"], ["Carne guisada", "1 plato (250 g)", 390, 38], ["Carne picada común", "1 porción (150 g)", 380, 33], ["Carne picada especial", "1 porción (150 g)", 285, 42], ["Carne vacuna magra asada", "1 palma (150 g)", 300, 45], ["Castañas de cajú", "1 puñado (25 g)", 140, 5], ["Cebolla", "1 unidad (100 g)", 40, 1.1], ["Cerdo magro (carré)", "1 palma (150 g)", 270, 42], ["Cereal de desayuno", "1 taza (40 g)", 150, 3], ["Cerveza", "1 vaso (330 ml)", 140, 1.5], ["Chai latte en cápsula", "1 taza (220 ml)", 89, 2, 0, "cápsula capsula dolce gusto nescafe maquina monodosis te especias"], ["Champiñones", "1 taza (150 g)", 33, 4.6], ["Chauchas", "1 taza (150 g)", 50, 2.7, 0, "judias verdes porotos verdes judias verdes porotos verdes"], ["Chimichurri", "1 cucharada (15 g)", 45, 0.1], ["Chinchulines", "1 porción (120 g)", 320, 20], ["Chipá", "1 unidad (40 g)", 140, 4], ["Chivito al plato", "1 porción (450 g)", 950, 55], ["Chivito canadiense", "1 sándwich (420 g)", 1100, 50], ["Chizitos", "1 paquete chico (40 g)", 210, 2.5], ["Choclo", "1 unidad (100 g)", 95, 3, 0, "maiz elote"], ["Choclo en lata", "1/2 taza (80 g)", 65, 2], ["Chocolate con leche", "1 fila (25 g)", 135, 2], ["Chocolate con maní", "1 barrita (30 g)", 155, 4], ["Chocolate en cápsula (chococino)", "1 taza (210 ml)", 147, 4.9, 0, "cápsula capsula dolce gusto nescafe maquina monodosis cacao chocolatada"], ["Chocolate negro 70%", "1 cuadradito (6 g)", 33, 0.4], ["Chocotorta", "1 porción (120 g)", 400, 6, 0, "torta chocolate dulce de leche galletitas"], ["Chorizo", "1 unidad (80 g)", 280, 12], ["Chorizo de cerdo a la parrilla", "1 unidad (100 g)", 350, 15], ["Chupín de pescado", "1 plato (300 g)", 320, 30, 0, "casero casera hecho en casa guiso pescado"], ["Churrasco", "1 unidad (150 g)", 280, 43], ["Ciruela", "1 unidad (65 g)", 35, 0.5], ["Ciruelas pasas", "3 unidades (25 g)", 60, 0.6], ["Clara de huevo", "1 unidad (33 g)", 17, 3.6], ["Clericó", "1 vaso (200 ml)", 150, 0.5, 0, "trago vino fruta fiesta"], ["Clericó sin alcohol", "1 vaso (200 ml)", 90, 0.5, 0, "trago sin alcohol fruta jugo fiesta"], ["Coliflor", "1 taza (150 g)", 37, 2.8], ["Colita de cuadril", "1 palma (150 g)", 285, 42], ["Compota de manzana", "1 taza (200 g)", 140, 0.5], ["Cordero a la parrilla", "1 porción (180 g)", 430, 36], ["Cortado en cápsula", "1 taza (80 ml)", 21, 1.2, 0, "cápsula capsula dolce gusto nescafe maquina monodosis macchiato"], ["Corvina", "1 filete (150 g)", 160, 30], ["Costilla de cerdo", "1 porción (180 g)", 430, 38], ["Creatina", "5 g", 0, 0], ["Crema chantilly", "1 cda (20 g)", 60, 0.3, 0, "crema batida nata"], ["Crema de leche", "1 cucharada (15 ml)", 50, 0.4, 0, "nata"], ["Crema de verduras", "1 plato (300 ml)", 160, 5, 0, "casero casera hecho en casa sopa"], ["Croquetas", "3 unidades (120 g)", 290, 10], ["Cuadril", "1 palma (150 g)", 270, 43, 0, "carne vacuna vaca res"], ["Cuartirolo", "1 porción (50 g)", 130, 10], ["Cuscús cocido", "1 taza (150 g)", 170, 6], ["Daiquiri clásico", "1 copa (90 ml)", 115, 0, 0, "trago coctel ron limon daikiri daiquirí daikirí cocktail"], ["Daiquiri de frutilla", "1 copa (200 ml)", 190, 0.5, 0, "trago coctel ron frutilla fresa frozen daikiri daiquirí daikirí cocktail"], ["Daiquiri de frutilla sin alcohol", "1 copa (200 ml)", 110, 0.5, 0, "trago virgen sin alcohol frutilla fresa frozen daikiri daiquirí daikirí cocktail virgen"], ["Dulce de batata", "1 porción (40 g)", 105, 0.3], ["Dulce de leche", "1 cucharada (20 g)", 65, 1, 0, "postre"], ["Dulce de membrillo", "1 porción (40 g)", 110, 0.2], ["Durazno", "1 unidad (150 g)", 60, 1.4, 0, "melocoton"], ["Dátiles", "2 unidades (20 g)", 55, 0.4], ["Edulcorante", "1 medida o 1 sobrecito", 0, 0], ["Empanada de carne al horno", "1 unidad (100 g)", 290, 11], ["Empanada de carne frita", "1 unidad (100 g)", 290, 10, 0, "casero casera hecho en casa frita"], ["Empanada de jamón y queso", "1 unidad (100 g)", 300, 12], ["Empanada de pollo al horno", "1 unidad (100 g)", 230, 11, 0, "casero casera hecho en casa"], ["Ensalada de frutas", "1 taza (200 g)", 110, 1.2], ["Ensalada mixta con aceite", "1 plato (200 g)", 140, 3], ["Ensalada rusa", "1 taza (200 g)", 290, 4], ["Ensalada verde", "1 plato (100 g)", 25, 2], ["Ensalada verde con aceite", "1 plato (110 g)", 110, 2], ["Entraña", "1 palma (150 g)", 330, 37], ["Espinaca cruda", "1 plato (80 g)", 18, 2.3], ["Espinaca salteada", "1 taza (150 g)", 60, 4], ["Espresso o americano en cápsula", "1 taza", 2, 0, 0, "cápsula capsula dolce gusto nescafe maquina monodosis negro solo"], ["Espumante o champán", "1 copa (120 ml)", 90, 0, 0, "champagne brindis fiesta sidra"], ["Estofado de carne", "1 plato (250 g)", 380, 28, 0, "casero casera hecho en casa cacerola guiso"], ["Factura rellena", "1 unidad (60 g)", 250, 4], ["Fainá", "1 porción (80 g)", 200, 5], ["Falda", "1 porción (150 g)", 390, 33], ["Fernet con cola", "1 vaso (300 ml)", 230, 0, 0, "trago"], ["Fideos cocidos", "1 plato (200 g)", 260, 9], ["Fideos con salsa", "1 plato (300 g)", 390, 12], ["Fideos con tuco y carne", "1 plato (350 g)", 520, 26], ["Fideos integrales cocidos", "1 plato (200 g)", 240, 10], ["Flan casero", "1 porción (120 g)", 180, 6], ["Flauta", "1 porción (60 g)", 165, 5], ["Frutilla", "1 taza (150 g)", 50, 1, 0, "fresa fresa"], ["Frutos secos", "1 puño (20 g)", 120, 4], ["Frutos secos (nuez, almendra)", "1 puño (30 g)", 190, 6], ["Galleta de aceite", "1 unidad (10 g)", 44, 1, 0, "salada salado panaderia fina finita inflada hueca tapa tapas chata galletita lucana clasica paquete"], ["Galleta de aceite con semillas", "1 unidad (11 g)", 50, 1.3, 0, "salada salado panaderia fina finita inflada hueca tapa tapas chata galletita lucana clasica paquete chia lino sesamo girasol semilla semillas integral"], ["Galleta de campaña", "1 unidad (50 g)", 160, 4.5, 0, "salada salado panaderia inflada hueca redonda campera criolla"], ["Galletitas de agua", "1 unidad (7 g)", 22, 0.5, 0, "saladas crackers paquete finas"], ["Galletitas de arroz", "3 unidades (18 g)", 70, 1.5], ["Galletitas de salvado", "1 unidad (8 g)", 25, 0.6, 0, "saladas integrales fibra paquete"], ["Galletitas dulces", "4 unidades (28 g)", 110, 1.5], ["Galletitas dulces rellenas", "1 unidad (15 g)", 70, 0.7], ["Galletitas María", "1 unidad (7 g)", 22, 0.4, 0, "dulces paquete"], ["Garbanzos cocidos", "1 taza (200 g)", 330, 19], ["Gelatina light", "1 porción (120 g)", 10, 1], ["Gin tonic", "1 vaso (250 ml)", 180, 0, 0, "trago gin tonica"], ["Granola", "1/2 taza (45 g)", 200, 5], ["Grisines", "3 unidades (20 g)", 80, 2.5, 0, "palitos salados"], ["Guiso de arroz con carne", "1 plato (350 g)", 520, 28], ["Guiso de fideos", "1 plato (350 g)", 450, 20, 0, "casero casera hecho en casa cacerola"], ["Guiso de lentejas", "1 plato (350 g)", 430, 22], ["Guiso de porotos", "1 plato (350 g)", 400, 20, 0, "casero casera hecho en casa frijoles cacerola legumbre"], ["Hamburguesa casera de carne", "1 medallón (120 g)", 290, 24], ["Hamburguesa completa", "1 unidad (280 g)", 650, 30], ["Hamburguesa de lentejas", "1 medallón (110 g)", 170, 8], ["Hamburguesa de pollo", "1 medallón (110 g)", 190, 22], ["Harina de trigo", "1 taza (120 g)", 440, 12], ["Helado", "1 bocha (50 g)", 140, 2.5], ["Helado de agua", "1 palito (70 g)", 85, 0.5], ["Helado de crema", "2 bochas (100 g)", 220, 4], ["Higo", "1 unidad (50 g)", 37, 0.4], ["Huevo", "1 unidad (55 g)", 78, 6.5], ["Huevo duro", "1 unidad (55 g)", 78, 6.5], ["Huevo frito", "1 unidad (60 g)", 110, 6.5], ["Huevo revuelto", "2 huevos (120 g)", 180, 13], ["Hígado a la plancha", "1 porción (150 g)", 220, 30], ["Jamón cocido", "2 fetas (40 g)", 50, 7], ["Jamón crudo", "2 fetas (30 g)", 80, 8], ["Jugo de fruta en caja", "1 vaso (250 ml)", 120, 0.5], ["Jugo de naranja exprimido", "1 vaso (250 ml)", 110, 1.7], ["Jugo light en polvo preparado", "1 vaso (250 ml)", 3, 0], ["Ketchup", "1 cucharada (15 g)", 20, 0.2], ["Kiwi", "1 unidad (75 g)", 45, 0.9], ["Lasaña casera", "1 porción (250 g)", 430, 24, 0, "casero casera hecho en casa pasta horno"], ["Latte macchiato de vainilla en cápsula", "1 taza (220 ml)", 84, 3.8, 0, "cápsula capsula dolce gusto nescafe maquina monodosis"], ["Latte macchiato en cápsula", "1 taza (220 ml)", 88, 4.3, 0, "cápsula capsula dolce gusto nescafe maquina monodosis"], ["Leberwurst", "1 cucharada (20 g)", 65, 2], ["Leche chocolatada", "1 vaso (250 ml)", 190, 8], ["Leche con cacao en cápsula (nesquik)", "1 taza (150 ml)", 69, 2.5, 0, "cápsula capsula dolce gusto nescafe maquina monodosis chocolatada"], ["Leche descremada", "1 vaso (250 ml)", 85, 8], ["Leche deslactosada", "1 vaso (250 ml)", 85, 8], ["Leche entera", "1 vaso (250 ml)", 160, 8], ["Lechuga", "1 plato (80 g)", 12, 1], ["Lechón", "1 porción (180 g)", 480, 36], ["Lentejas cocidas", "1 taza (200 g)", 230, 18], ["Licuado de banana con leche", "1 vaso (300 ml)", 230, 9], ["Licuado de frutilla sin azúcar", "1 vaso (300 ml)", 90, 1.5, 0, "fresa batido sin alcohol"], ["Licuado verde", "1 vaso (300 ml)", 120, 2], ["Limonada con menta", "1 vaso (300 ml)", 60, 0.3, 0, "sin alcohol refresco casero"], ["Lomo", "1 palma (150 g)", 270, 44], ["Mandarina", "1 mediana (90 g)", 45, 0.7], ["Mandioca cocida", "1 porción (150 g)", 240, 2], ["Mandioca hervida", "1 porción (150 g)", 240, 2], ["Manteca", "1 cucharadita (10 g)", 72, 0.1, 0, "mantequilla"], ["Manteca de maní", "1 cucharada (16 g)", 95, 4], ["Manzana", "1 mediana (180 g)", 95, 0.5], ["Manzana verde", "1 mediana (175 g)", 90, 0.5], ["Maní", "1 puño (25 g)", 145, 6.5], ["Maní salado", "1 puñado (30 g)", 175, 7], ["Maní sin sal", "1 puñado (30 g)", 170, 7], ["Marquise de chocolate", "1 porción (120 g)", 420, 6, 0, "postre chocolate"], ["Masitas", "2 unidades (40 g)", 180, 2.5], ["Matambre", "1 porción (150 g)", 420, 33], ["Matambre a la pizza", "1 porción (180 g)", 420, 30, 0, "casero casera hecho en casa parrilla queso"], ["Matambrito de cerdo", "1 porción (150 g)", 330, 38], ["Mate", "1 termo", 0, 0], ["Mayonesa", "1 cucharada (15 g)", 100, 0.2], ["Mayonesa light", "1 cucharada (15 g)", 45, 0.2], ["Mazamorra", "1 porción (200 g)", 180, 3, 0, "casero casera hecho en casa maiz postre"], ["Medialuna", "1 unidad (45 g)", 190, 3.5], ["Mejillones", "1 porción (120 g)", 100, 16], ["Melón", "1 taza (160 g)", 55, 1.3], ["Merluza al horno", "1 filete (180 g)", 185, 36], ["Mermelada casera", "1 cucharada (20 g)", 55, 0.1], ["Mermelada común", "1 cucharada (20 g)", 50, 0.1], ["Mermelada light", "1 cucharada (20 g)", 15, 0], ["Miel", "1 cucharada (21 g)", 64, 0.1], ["Milanesa con ensalada", "1 plato (280 g)", 420, 27], ["Milanesa con puré", "1 plato (350 g)", 520, 28], ["Milanesa de carne al horno", "1 unidad (120 g)", 240, 24], ["Milanesa de carne frita", "1 unidad (120 g)", 330, 22], ["Milanesa de pescado", "1 unidad (120 g)", 250, 20], ["Milanesa de pollo al horno", "1 unidad (120 g)", 215, 27], ["Milanesa de pollo frita", "1 unidad (120 g)", 300, 25], ["Milanesa napolitana", "1 unidad (180 g)", 480, 32], ["Mochaccino en cápsula", "1 taza (220 ml)", 77, 2, 0, "cápsula capsula dolce gusto nescafe maquina monodosis moca chocolate"], ["Mojito", "1 vaso (200 ml)", 160, 0, 0, "trago coctel ron menta cocktail"], ["Mojito sin alcohol", "1 vaso (200 ml)", 70, 0, 0, "trago virgen sin alcohol menta limonada cocktail virgen"], ["Mollejas", "1 porción (120 g)", 280, 22], ["Morcilla", "1 unidad (80 g)", 250, 10], ["Morcilla dulce", "1 unidad (80 g)", 270, 8], ["Morrones rellenos", "2 unidades (250 g)", 310, 16, 0, "casero casera hecho en casa pimientos rellenos arroz"], ["Mortadela", "2 fetas (40 g)", 120, 5], ["Mostaza", "1 cucharadita (5 g)", 3, 0.2], ["Muslo de pollo con piel", "1 unidad (120 g)", 250, 24], ["Muslo de pollo sin piel", "1 unidad (100 g)", 150, 25], ["Muzzarella", "1 porción (60 g)", 170, 13, 0, "mozzarella queso pizza"], ["Nalga", "1 palma (150 g)", 255, 45, 0, "carne vacuna vaca res magra"], ["Naranja", "1 mediana (150 g)", 65, 1.2], ["Niños envueltos", "2 unidades (180 g)", 300, 20, 0, "casero casera hecho en casa repollo carne"], ["Nueces", "1 puñado (25 g)", 165, 4], ["Obleas", "1 paquete chico (30 g)", 150, 1.5], ["Osobuco", "1 porción con hueso (250 g)", 330, 38], ["Paleta", "1 palma (150 g)", 290, 42], ["Palitos salados", "1 puñado (30 g)", 140, 3], ["Palmitos", "1/2 lata (100 g)", 30, 2.5], ["Palta", "1/2 unidad (100 g)", 160, 2, 0, "aguacate"], ["Pan casero", "1 rebanada (50 g)", 135, 4, 0, "casero casera hecho en casa amasado"], ["Pan de hamburguesa", "1 unidad (70 g)", 200, 6], ["Pan de molde blanco", "1 rebanada (30 g)", 80, 2.5, 0, "lactal sandwich"], ["Pan de pancho", "1 unidad (55 g)", 155, 5], ["Pan francés", "1 unidad (60 g)", 165, 5, 0, "flauta marsellesa panaderia blanco felipe"], ["Pan integral en rebanadas", "1 rebanada (35 g)", 90, 3.5, 0, "lactal integral sandwich semillas"], ["Pan negro", "1 rebanada (35 g)", 85, 3.5, 0, "centeno integral"], ["Pan pita o árabe", "1 unidad (60 g)", 165, 5.5, 0, "inflado hueco"], ["Pan rallado", "2 cdas (20 g)", 75, 2.5], ["Panceta", "2 fetas (30 g)", 160, 6], ["Pancho", "1 unidad (110 g)", 330, 11], ["Panqueque solo", "1 unidad (50 g)", 110, 3, 0, "crepe sin relleno"], ["Panqueques con dulce de leche", "2 unidades (150 g)", 380, 9, 0, "casero casera hecho en casa crepes"], ["Papa al horno", "1 unidad mediana (150 g)", 145, 3], ["Papa hervida", "1 unidad mediana (150 g)", 130, 3], ["Papa hervida o al horno", "1 mediana (150 g)", 130, 3], ["Papas chips", "1 paquete chico (45 g)", 240, 3], ["Papas fritas", "1 porción (150 g)", 470, 5], ["Pasas de uva", "1 puñado (30 g)", 90, 1], ["Pascualina", "1 porción (150 g)", 350, 12, 0, "casera tarta acelga espinaca huevo masa"], ["Pastafrola", "1 porción (80 g)", 270, 4, 0, "casero casera hecho en casa membrillo masa"], ["Pastel de carne casero", "1 porción (250 g)", 400, 24, 0, "casero casera hecho en casa pastel papa carne picada"], ["Pastel de choclo casero", "1 porción (250 g)", 380, 16, 0, "casero casera hecho en casa maiz humita"], ["Pastel de papa", "1 porción (250 g)", 420, 22], ["Pata de pollo con piel", "1 unidad (150 g)", 290, 28], ["Paté", "1 cucharada (20 g)", 60, 2], ["Peceto", "1 palma (150 g)", 250, 45, 0, "carne vacuna vaca res magra"], ["Pechuga de pollo", "1 palma (150 g)", 250, 46, 0, "suprema blanco ave"], ["Pechuga de pollo a la plancha", "1 palma (150 g)", 240, 46], ["Pepino", "1 unidad (150 g)", 20, 1], ["Pera", "1 mediana (180 g)", 100, 0.6], ["Pescado al horno", "1 porción (200 g)", 260, 38, 0, "casero casera hecho en casa merluza horno"], ["Pescado blanco (merluza)", "1 palma (150 g)", 150, 30], ["Picaña", "1 palma (150 g)", 380, 38], ["Pizza de muzzarella", "2 porciones (220 g)", 560, 24], ["Piña colada", "1 vaso (200 ml)", 290, 1, 0, "trago coctel ron coco ananá pinacolada cocktail"], ["Piña colada sin alcohol", "1 vaso (200 ml)", 180, 1, 0, "trago virgen sin alcohol coco ananá pinacolada cocktail virgen"], ["Pochoclo sin manteca", "1 taza (15 g)", 60, 2], ["Polenta cocida", "1 plato (200 g)", 180, 4], ["Polenta con tuco", "1 plato (300 g)", 350, 12, 0, "casero casera hecho en casa maiz salsa"], ["Pollo al horno con papas", "1 plato (300 g)", 480, 36, 0, "casero casera hecho en casa horno guarnicion"], ["Pollo al horno con piel", "1 presa (180 g)", 340, 38], ["Pollo guisado", "1 plato (250 g)", 330, 35], ["Porotos cocidos", "1 taza (200 g)", 260, 17, 0, "frijoles alubias judias legumbre"], ["Port salut", "1 porción (40 g)", 130, 9], ["Postre de chocolate", "1 pote (120 g)", 180, 4], ["Postre de vainilla", "1 pote (120 g)", 160, 3.5], ["Proteína en polvo", "1 scoop (30 g)", 120, 24], ["Puchero", "1 plato (400 g)", 480, 35], ["Puchero de carne", "1 porción (200 g)", 330, 40], ["Puré de papa", "1 taza (200 g)", 180, 4], ["Puré de zapallo", "1 taza (200 g)", 120, 3], ["Queso colonia", "1 porción (40 g)", 150, 10], ["Queso dambo", "1 porción (40 g)", 140, 10], ["Queso en cubitos", "30 g", 100, 7], ["Queso en fetas", "1 feta (20 g)", 65, 4.5], ["Queso en fetas tipo sándwich", "1 feta (20 g)", 65, 5], ["Queso magro", "1 porción (40 g)", 95, 11], ["Queso magro light", "1 feta (20 g)", 50, 4], ["Queso rallado", "1 cda (15 g)", 55, 4, 0, "rallado parmesano sobre la pasta"], ["Queso sardo o parmesano rallado", "1 cucharada (10 g)", 40, 3.5], ["Queso untable entero", "2 cdas (30 g)", 90, 3], ["Queso untable light", "2 cdas (30 g)", 55, 5], ["Quinoa cocida", "1 taza (150 g)", 180, 6.5], ["Ravioles", "1 plato (200 g)", 350, 15], ["Refresco común", "1 vaso (250 ml)", 105, 0, 0, "gaseosa coca cola sprite fanta"], ["Refresco light o agua saborizada", "1 vaso", 2, 0, 0, "gaseosa coca cola sprite fanta diet zero"], ["Remolacha", "1 unidad (100 g)", 43, 1.6, 0, "betabel"], ["Repollo", "1 taza (150 g)", 37, 1.9], ["Revuelto de zapallitos", "1 plato (250 g)", 260, 14, 0, "calabacin zucchini"], ["Ricota", "2 cdas (50 g)", 85, 6, 0, "requeson"], ["Riñón", "1 porción (120 g)", 140, 22], ["Rúcula", "1 plato (60 g)", 15, 1.5], ["Salame", "4 fetas (30 g)", 120, 6], ["Salchicha", "1 unidad (50 g)", 150, 6], ["Salmón", "1 porción (150 g)", 310, 34], ["Salpicón de ave", "1 plato (250 g)", 330, 22], ["Salsa de tomate", "1/2 taza (120 g)", 50, 2, 0, "tuco portuguesa casera"], ["Salsa golf", "1 cucharada (15 g)", 75, 0.3], ["Sandía", "1 taza (150 g)", 45, 0.9], ["Sardinas en lata", "1 lata (90 g)", 190, 22], ["Selva negra", "1 porción (120 g)", 390, 5, 0, "torta chocolate crema cereza"], ["Semillas de chía", "1 cda (12 g)", 60, 2], ["Semillas de girasol o zapallo", "1 cda (15 g)", 85, 3], ["Semillas de lino", "1 cda (12 g)", 65, 2.2], ["Sidra", "1 copa (150 ml)", 70, 0, 0, "brindis fiesta"], ["Soja texturizada hidratada", "1 taza (150 g)", 160, 20], ["Sopa de verduras", "1 plato (300 ml)", 90, 3], ["Sopa de zapallo", "1 plato (300 ml)", 150, 4, 0, "casero casera hecho en casa crema calabaza"], ["Surubí", "1 porción (150 g)", 190, 30], ["Sándwich de jamón y queso", "1 unidad (140 g)", 330, 18], ["Sándwich de milanesa", "1 unidad (300 g)", 620, 32], ["Tallarines caseros con tuco", "1 plato (300 g)", 430, 15, 0, "casero casera hecho en casa pasta fideos salsa"], ["Tarta de atún casera", "1 porción (150 g)", 300, 17, 0, "casero casera hecho en casa tarta pascualina conserva"], ["Tarta de calabaza casera", "1 porción (150 g)", 285, 9, 0, "casero casera hecho en casa tarta zapallo"], ["Tarta de cebolla y queso casera", "1 porción (150 g)", 350, 13, 0, "casero casera hecho en casa tarta"], ["Tarta de choclo casera", "1 porción (150 g)", 310, 10, 0, "casero casera hecho en casa tarta maiz humita"], ["Tarta de espinaca y ricota casera", "1 porción (150 g)", 300, 13, 0, "casero casera hecho en casa tarta pascualina"], ["Tarta de jamón y queso casera", "1 porción (150 g)", 360, 16, 0, "casera tarta pascualina masa"], ["Tarta de pollo casera", "1 porción (150 g)", 320, 19, 0, "casera tarta pascualina relleno masa"], ["Tarta de puerro casera", "1 porción (150 g)", 300, 10, 0, "casero casera hecho en casa tarta"], ["Tarta de verdura", "1 porción (150 g)", 330, 11, 0, "casera tarta pascualina acelga espinaca masa"], ["Tarta de zapallitos casera", "1 porción (150 g)", 280, 10, 0, "casero casera hecho en casa tarta calabacin"], ["Tofu", "1 porción (150 g)", 220, 24], ["Tomate", "1 unidad (120 g)", 25, 1], ["Tomate cherry", "6 unidades (90 g)", 16, 0.8], ["Torta con crema", "1 porción (120 g)", 380, 5], ["Torta de chocolate", "1 porción (100 g)", 370, 5, 0, "bizcochuelo cacao cumpleaños"], ["Torta de chocolate con dulce de leche", "1 porción (120 g)", 450, 6, 0, "cumpleaños relleno"], ["Torta de manzana casera", "1 porción (100 g)", 280, 4, 0, "casero casera hecho en casa bizcochuelo"], ["Torta frita", "1 unidad (70 g)", 250, 4], ["Tortilla de 2 huevos", "1 porción (140 g)", 190, 13], ["Tortilla de acelga", "1 porción (150 g)", 230, 12, 0, "casero casera hecho en casa espinaca huevo"], ["Tortilla de papa", "1 porción (150 g)", 250, 9], ["Tortilla de zapallitos", "1 porción (150 g)", 210, 10, 0, "casero casera hecho en casa calabacin huevo"], ["Tostada de pan integral (rebanada)", "1 unidad (30 g)", 85, 3.3], ["Tostada fina de paquete (integral)", "1 unidad (15 g)", 55, 2], ["Té", "1 taza", 0, 0], ["Té con leche descremada", "1 taza (100 ml de leche)", 34, 3.2, 0, "infusion"], ["Uva", "1 taza (150 g)", 105, 1.1], ["Vacío", "1 palma (150 g)", 340, 36], ["Verduras al horno", "1 plato (250 g)", 180, 5], ["Verduras salteadas", "1 taza (150 g)", 60, 2], ["Vino", "1 copa (150 ml)", 125, 0], ["Waffle casero", "1 unidad (70 g)", 200, 5, 0, "casero gofre masa"], ["Waffle de paquete", "1 unidad (35 g)", 105, 2.5, 0, "gofre congelado"], ["Whisky o grapa", "1 medida (45 ml)", 100, 0], ["Yogur bebible", "1 botellita (200 ml)", 150, 6, 0, "yoghurt"], ["Yogur descremado sin azúcar", "1 pote (200 g)", 70, 9, 0, "yoghurt light diet"], ["Yogur deslactosado", "1 pote (200 g)", 75, 8, 0, "yoghurt sin lactosa"], ["Yogur entero con azúcar", "1 pote (200 g)", 170, 7], ["Yogur griego natural", "1 pote (150 g)", 130, 15], ["Zanahoria cruda", "1 unidad (80 g)", 33, 0.7], ["Zanahoria o apio en bastones", "1 taza (120 g)", 30, 1], ["Zapallito", "1 unidad (150 g)", 25, 1.8, 0, "calabacin zucchini calabacin zucchini"], ["Zapallitos rellenos", "2 unidades (250 g)", 300, 18, 0, "casero casera hecho en casa rellenos horno"], ["Zapallo o calabaza", "1 taza (150 g)", 70, 2], ["Zucchini", "1 unidad (180 g)", 30, 2], ["Ñoquis", "1 plato (200 g)", 270, 7]];
const EVITAR_DEF=[["Lácteos", "Leche común", "Probado: no te cae mal", "ok"], ["Lácteos", "Yogur común", "", "ok"], ["Lácteos", "Queso untable y ricota", "", "ok"], ["Lácteos", "Muzzarella y quesos blandos", "", "ok"], ["Lácteos", "Dulce de leche, flan y postres de leche", "", "ok"], ["Lácteos", "Helado de crema", "", "ok"], ["Endulzantes", "Stevia pura de tienda natural", "Probada: no tiene relleno, no hincha", "ok"], ["Endulzantes", "Miel", "Mucha fructosa: de los que más hinchan", "x"], ["Lácteos", "Queso en fetas tipo sándwich", "Queso duro: casi no tiene lactosa", "ok"], ["Lácteos", "Leche y yogur deslactosados", "", "ok"], ["Bebidas", "Café solo", "", "ok"], ["Bebidas", "Té", "", "ok"], ["Bebidas", "Mate", "", "ok"], ["Bebidas", "Jugo light en polvo (Clight)", "Sucralosa y acesulfame-K, sin polioles", "ok"], ["Proteínas", "Carne vacuna magra", "", "ok"], ["Proteínas", "Pollo", "", "ok"], ["Proteínas", "Cerdo magro", "", "ok"], ["Proteínas", "Pescado y atún al agua", "", "ok"], ["Proteínas", "Huevos", "", "ok"], ["Almidones", "Arroz blanco o integral", "", "ok"], ["Almidones", "Papa", "", "ok"], ["Almidones", "Boniato", "", "ok"], ["Almidones", "Mandioca", "", "ok"], ["Almidones", "Fideos", "", "ok"], ["Almidones", "Polenta", "", "ok"], ["Verduras", "Tomate", "", "ok"], ["Verduras", "Pepino", "", "ok"], ["Verduras", "Lechuga y espinaca", "", "ok"], ["Verduras", "Zapallito y zucchini", "", "ok"], ["Verduras", "Zanahoria", "", "ok"], ["Verduras", "Zapallo", "", "ok"], ["Verduras", "Ají o morrón", "", "ok"], ["Frutas", "Naranja y mandarina", "", "ok"], ["Frutas", "Frutilla", "", "ok"], ["Frutas", "Banana", "", "ok"], ["Frutas", "Ananá", "", "ok"], ["Grasas", "Aceite de oliva", "", "ok"], ["Grasas", "Palta", "", "ok"], ["Grasas", "Aceitunas", "", "ok"], ["Grasas", "Frutos secos y maní sin sal", "", "ok"], ["Verduras", "Cebolla", "Fuera estas dos semanas", "x"], ["Verduras", "Ajo", "Misma familia que la cebolla", "x"], ["Frutas", "Manzana verde del licuado", "Fuera estas dos semanas", "x"], ["Frutas", "Pera", "Fuera estas dos semanas", "x"], ["Frutas", "Pasas de uva", "Fuera estas dos semanas", "x"], ["Legumbres", "Lentejas", "Fuera estas dos semanas", "x"], ["Legumbres", "Garbanzos y porotos", "Misma familia que las lentejas", "x"], ["Verduras", "Repollo, coliflor y brócoli", "Misma familia", "x"], ["Panificados", "Pan francés (el blanco de panadería)", "Mucha miga y levadura", "?"], ["Panificados", "Facturas y bizcochos", "", "?"], ["Bebidas", "Cerveza y refrescos con gas", "El gas infla por sí solo", "?"]];
const ETIQ_DEF={"t": "Mirá siempre la etiqueta", "x": "Lo que más hincha no está en la lista de arriba: está escrito chico en productos que parecen sanos. Si leés alguno de estos, dejalo en la góndola.", "terminos": ["sorbitol", "maltitol", "xilitol", "eritritol", "isomalt", "manitol", "lactitol", "jarabe de maíz de alta fructosa", "inulina", "polidextrosa"], "donde": ["Chicles y caramelos sin azúcar", "Mermelada y dulces light", "Refrescos dietéticos y aguas saborizadas", "Yogur 0% con edulcorante", "Barritas y galletitas de proteína", "Helados y postres sin azúcar"]};
let EVITAR=EVITAR_DEF, ETIQ=ETIQ_DEF;
const GUIA_DEF=[{"p": "¿Qué rompe el ayuno y qué no?", "r": "<b>No rompen:</b> agua, café solo, té, mate, jugo light en polvo (3 kcal el vaso), edulcorantes de cualquier tipo y la creatina en polvo sola.<br><br><b>Sí rompen:</b> todo lo que tenga calorías de verdad. Un vaso de leche de 250 ml son 85 kcal y 8 g de proteína; el batido de proteína, 280 kcal; una cucharada de miel, 64.<br><br>La regla corta: <b>si tiene proteína o azúcar, rompe el ayuno.</b> Un chorrito de 10 o 20 ml de leche en el café son 3 a 7 calorías y no cuentan."}, {"p": "¿El café, el té y el mate cuentan como agua?", "r": "Sí. Los ensayos que compararon café contra agua no encontraron diferencias en la hidratación de quienes toman café todos los días, y con el té negro pasa lo mismo.<br><br>El efecto diurético de la cafeína recién aparece arriba de <b>6 mg por kilo de peso</b>: para 90 kg son unas 6 tazas de café de una sentada. Con 2 o 3 estás lejos.<br><br>La app los suma al agua del día. Los mililitros de cada taza los cambiás tocando el renglón verde de esa tarjeta."}, {"p": "¿Puedo endulzar? ¿Con qué?", "r": "Sí. Stevia, sucralosa, acesulfame-K y aspartamo no tienen calorías y no rompen el ayuno.<br><br><b>Cuidado con los \"sin azúcar\" y \"light\".</b> Muchos llevan polioles —sorbitol, maltitol, xilitol, eritritol— y son de los que más hinchan, bastante más que el azúcar común.<br><br>Si comprás stevia, fijate que sea pura: la de supermercado suele traer relleno. La miel y el azúcar sí rompen el ayuno."}, {"p": "Descremada no es lo mismo que deslactosada", "r": "Son dos cosas distintas y se confunden todo el tiempo.<br><br><b>Descremada:</b> le sacaron la grasa. La lactosa queda igual.<br><b>Deslactosada:</b> le agregaron la enzima lactasa, que parte la lactosa.<br><br>Si estás probando sacar lactosa, la descremada no te sirve. Buscá en el envase \"sin lactosa\", \"deslactosado\" o \"0% lactosa\".<br><br>Un vaso de 250 ml tiene unos 12 g de lactosa; un chorrito de 20 ml, 1 g. La mayoría de la gente que no la tolera recién tiene síntomas pasando los 12 g."}, {"p": "¿Cómo encuentro qué me hincha?", "r": "<b>Una cosa por vez, dos semanas cada una.</b> Si sacás cinco cosas juntas y mejorás, no vas a saber cuál era.<br><br>Sacá un grupo, esperá dos semanas y volvé a meterlo. Si la hinchazón vuelve, lo encontraste. Si no cambió nada, ese no era: devolvelo a la lista verde y probá el siguiente.<br><br>Los sospechosos habituales: lácteos, cebolla y ajo, manzana, pera, pasas de uva, lentejas y porotos, repollo y coliflor, miel, y los productos \"sin azúcar\" con polioles.<br><br>Usá las tres listas de esta pantalla para llevar la cuenta: tocá ⊘, ✓ o ? en cada alimento."}, {"p": "¿En qué orden conviene comer?", "r": "<b>Primero la proteína y las grasas buenas, después las verduras, después los carbohidratos y la fruta o el dulce al final.</b><br><br>No es un invento: comer las verduras y la proteína antes que el carbohidrato baja el pico de azúcar y de insulina después de comer. En personas con prediabetes el pico se atenúa más del 40 %, y en adultos sanos la secuencia también reduce la glucosa y la insulina y te deja más lleno.<br><br>Lo que más pesa es que <b>el carbohidrato vaya último</b>: el pan, el arroz, la papa, los fideos y la fruta. No hace falta cronometrar nada; alcanza con empezar por el plato de proteína y verdura y dejar el resto para después.<br><br>En cada comida vas a ver un número de color al lado de cada alimento, con el orden sugerido abajo."}, {"p": "¿Cómo llego a la proteína del día?", "r": "Mirá la <b>proteína por cada 100 kcal</b>, no la proteína sola. Esa columna está en la Tabla de alimentos, al final del Menú.<br><br><b>Lo que más rinde:</b> atún al agua 22 g, merluza 20, proteína en polvo 20, pollo 18, carne magra 15.<br><b>Lo que menos:</b> chorizo 4,3, arroz 2,1, ensalada rusa 1,4.<br><br>Regla simple: <b>cada comida necesita su ancla de proteína.</b> Una palma de carne, pollo o pescado, o dos huevos, o una lata de atún. La comida que no tiene ancla, no suma."}, {"p": "¿Y los dulces, los alfajores, el chocolate?", "r": "No hay alimento prohibido, hay cantidades. Un alfajorcito son 102 kcal, uno común 150, uno triple 258 y uno de panadería cerca de 390.<br><br>El problema no es el azúcar, es que no llenan: un alfajor triple son 258 kcal con 3,5 g de proteína, las mismas calorías que una merienda completa que te da 14 g. Comés lo mismo y a la hora tenés hambre.<br><br>Si vas a comer algo dulce, que sea <b>dentro de la ventana y después de una comida con proteína</b>, nunca en ayunas con el café de la mañana."}, {"p": "¿Cuánta agua tengo que tomar?", "r": "La cuenta: <b>tu peso dividido 7, en vasos de 250 ml.</b> Para 90 kg son 13 vasos, unos 3.200 ml.<br><br>Se le suman el café, el té, el mate y el jugo light. Si tomás de a sorbos, cargá la botella entera recién cuando la terminaste, así el número no te miente."}, {"p": "¿El gasto del entrenamiento se descuenta de la meta?", "r": "<b>No.</b> Tu meta de calorías ya está calculada contando los días que entrenás. El número del gasto está para que veas el esfuerzo, no para comer de más.<br><br>Es el error más común: entrenar, ver \"gasté 500 kcal\" y comérselas. Ahí el día queda empatado."}, {"p": "¿Qué pasa si un día me paso?", "r": "Nada. Lo que mueve la aguja es el promedio de la semana, no un día suelto. Un día 400 kcal arriba se compensa solo si los otros seis están en orden.<br><br>Donde sí se nota es en lo que se repite: 300 kcal de más todos los días son alrededor de 1,2 kg de grasa por mes.<br><br>Por eso conviene tener un día fijo a gusto, en vez de picotear de más todos los días sin darte cuenta."}, {"p": "¿Por qué tildar la comida mueve el reloj del ayuno?", "r": "Porque el ayuno se cuenta desde que <b>terminás</b> de comer, no desde que empezás.<br><br>Cada alimento que tildás corre la hora de esa comida, así queda la del último bocado. Si marcaste algo por error, destildalo y el reloj vuelve solo a la comida anterior.<br><br>Si comiste a otra hora de la que figura, tocá la hora al lado del nombre de la comida y ponela a mano. Esa ya no se mueve."}, {"p": "¿Cuántas veces me peso?", "r": "Una vez por semana alcanza, siempre el mismo día, a la misma hora, en ayunas y después del baño.<br><br>El peso de un día no significa casi nada: entre la sal, el agua y lo que tengas en el intestino podés variar un kilo y medio de un día para el otro.<br><br><b>Medí también la cintura.</b> Muchas veces la balanza no se mueve y la cintura sí, sobre todo si estás entrenando: ganás músculo y perdés grasa al mismo tiempo."}];
let GUIA=GUIA_DEF;

let PLANES=PLANES_DEF, FASES=FASES_DEF, ALIMENTOS=ALIMENTOS_DEF;
let COMIDAS=PLANES[0].comidas;
const DEF={abre:"13:30",cierra:"22:00",meta:2800,botella:750,kcal:2100,prot:165,plan:"mario",tipo:"16:8",mods:{creatina:true,batido:true,entreno:true},inicio:"",dias:{},pesos:[],ev:{},evp:[],ultimaM:false,ml:{cafe:100,te:250,mate:500,jugo:250}};
const fresco=()=>JSON.parse(JSON.stringify(DEF));
let S=fresco();
const $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)];
const KPERF="mm16x8perfiles", KPLAN="mm16x8plan", KALIM="mm16x8alim";
let PERF={lista:[{n:"Yo",k:"mm16x8v1"}],act:"mm16x8v1"};
try{const r=localStorage.getItem(KPERF); if(r)PERF=JSON.parse(r);}catch(e){}
function guardarPerf(){try{localStorage.setItem(KPERF,JSON.stringify(PERF));}catch(e){}}
let KEY=PERF.act||"mm16x8v1";
const nombrePerf=()=>(PERF.lista.find(x=>x.k===KEY)||{n:"Yo"}).n;
function cargar(){try{const r=localStorage.getItem(KEY);if(r)S=Object.assign(fresco(),JSON.parse(r));}catch(e){}}
function guardar(){try{localStorage.setItem(KEY,JSON.stringify(S));}catch(e){}}
const hoyK=()=>{const d=new Date();return d.getFullYear()+"-"+String(d.getMonth()+1).padStart(2,"0")+"-"+String(d.getDate()).padStart(2,"0");};
const unDec=v=>(v<10?(Math.round(v*10)/10):Math.round(v)).toString().replace(".",",");
const esc=t=>String(t).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;","\"":"&quot;"}[c]));
let VER=null;
const esHoy=()=>!VER||VER===hoyK();
const verK=()=>VER||hoyK();
const dFecha=k=>new Date(k+"T12:00");
function moverDia(n){
  const d=dFecha(verK()); d.setDate(d.getDate()+n);
  const p=x=>String(x).padStart(2,"0");
  const k=d.getFullYear()+"-"+p(d.getMonth()+1)+"-"+p(d.getDate());
  if(k>hoyK())return;
  VER=(k===hoyK())?null:k;
  pintar();
}
function dia(){const k=verK();if(!S.dias[k])S.dias[k]={agua:0,cafe:0,te:0,mate:0,jugo:0,dulce:0,creatina:false,batido:false,entreno:false,com:{},items:{},hora:{},horaM:{}};if(!S.mods)S.mods={creatina:true,batido:true,entreno:true};
  const d=S.dias[k];if(!d.items)d.items={};if(!d.com)d.com={};if(!d.hora)d.hora={};return d;}
const min=t=>{const[a,b]=t.split(":").map(Number);return a*60+b;};
const hm=m=>{m=Math.max(0,Math.round(m));return Math.floor(m/60)+" h "+String(m%60).padStart(2,"0")+" min";};

function pintarNav(){
  const k=verK(), d=dFecha(k), hoy=esHoy();
  $("#d-fecha").childNodes[0].nodeValue =
    d.toLocaleDateString("es-UY",{weekday:"long",day:"numeric",month:"long"});
  $("#d-sub").classList.toggle("hide",hoy);
  $("#d-sig").disabled=hoy;
  $("#b-hoy").classList.toggle("hide",hoy);
  ["#estado","#c-etapas","#c-sin-ult","#c-ultima","#t-ultima"].forEach(x=>{
    const el=$(x); if(el)el.classList.toggle("hide-dia",!hoy);
  });
  $("#t-llevas").textContent = hoy ? "LO QUE LLEVÁS HOY" : "LO QUE COMISTE ESE DÍA";
  $("#c-pizza").classList.toggle("hide", d.getDay()!==6);
}
function pintarEstado(){
  if(!esHoy())return;
  const n=new Date(), ahora=n.getHours()*60+n.getMinutes();
  const A=min(S.abre), C=min(S.cierra), ab=ahora>=A&&ahora<C;
  const c=$("#estado"); c.classList.toggle("abierta",ab);
  if(ab){
    $("#est-txt").textContent="VENTANA ABIERTA";
    $("#est-ico").firstElementChild.setAttribute("href","#i-comer");
    $("#est-big").textContent=hm(C-ahora);
    $("#est-sub").textContent="para que cierre, a las "+S.cierra;
    $("#est-barra").style.width=((ahora-A)/(C-A)*100).toFixed(1)+"%";
    $("#est-a").textContent="Abrió "+S.abre; $("#est-b").textContent="Cierra "+S.cierra;
  }else{
    const falta=ahora<A?A-ahora:(1440-ahora)+A;
    $("#est-txt").textContent="EN AYUNO";
    $("#est-ico").firstElementChild.setAttribute("href","#i-luna");
    $("#est-big").textContent=hm(falta);
    $("#est-sub").textContent="para abrir, a las "+S.abre;
    const total=(1440-C)+A, pasado=total-falta;
    $("#est-barra").style.width=(pasado/total*100).toFixed(1)+"%";
    $("#est-a").textContent="Cerró "+S.cierra; $("#est-b").textContent="Abre "+S.abre;
  }
  const u=S.ultima?new Date(S.ultima):null;
  if(u&&!isNaN(u)){
    const h=String(u.getHours()).padStart(2,"0")+":"+String(u.getMinutes()).padStart(2,"0");
    const mismoDia=u.toDateString()===n.toDateString();
    $("#ult-txt").textContent=(mismoDia?"Hoy ":"Ayer ")+h;
    $("#ult-sub").textContent = u>n
      ? "Anotada para más tarde. El contador arranca a esa hora."
      : "Llevás "+hm((n-u)/60000)+" sin comer.";
  }
  $("#fecha").textContent=nombrePerf();
  const t=S.tipo||"16:8";
  $("#titulo").textContent = t==="libre" ? "Mi plan a medida" : "Mi plan "+t;
}
function aplicarDatos(p){
  if(p.planes&&p.planes.length)PLANES=p.planes;
  else if(p.comidas)PLANES=[{id:"unico",nombre:"Mi plan",comidas:p.comidas}];
  if(p.fases)FASES=p.fases;
  if(p.alimentos)ALIMENTOS=p.alimentos;
  if(p.evitar&&p.evitar.length)EVITAR=p.evitar;
  if(p.etiqueta)ETIQ=p.etiqueta;
  if(p.guia&&p.guia.length)GUIA=p.guia;
  usarPlan(S.plan,true);
}
// Las comidas que agrega la persona van siempre al final del array (para no correr
// los indices de lo ya guardado) y se ubican en pantalla con "ord".
function conExtras(comidas){
  const ex=(S.extras||[]).map(e=>({n:e.n,h:e.h||"",r:e.r||"la agregaste vos",
                                   o:[],d:1,ord:(e.ord!==undefined?e.ord:2.5),
                                   extra:1,peso:e.peso||12}));
  return ex.length? comidas.concat(ex) : comidas;
}
function usarPlan(id,callado){
  const p=PLANES.find(x=>x.id===id)||PLANES[0];
  S.plan=p.id; COMIDAS=conExtras(p.comidas);
  if(!callado){
    if(p.kcal)S.kcal=p.kcal;
    if(p.prot)S.prot=p.prot;
    const el1=$("#s-kcal"), el2=$("#s-prot");
    if(el1)el1.value=S.kcal; if(el2)el2.value=S.prot;
  }
  guardar();
}
function pintarPlanes(){
  const sel=$("#s-plan"); if(!sel)return;
  sel.innerHTML=PLANES.map(p=>'<option value="'+esc(p.id)+'"'+(p.id===S.plan?" selected":"")+'>'+esc(p.nombre)+'</option>').join("");
}
const TIPOS={"12:12":12,"14:10":14,"16:8":16,"18:6":18,"20:4":20};
function aplicarTipo(){
  const t=$("#s-tipo").value;
  $("#fila-abre").classList.toggle("hide",t!=="libre");
  if(t==="libre")return;
  const h=TIPOS[t], c=min(S.cierra), a=((c+h*60)%1440);
  S.abre=String(Math.floor(a/60)).padStart(2,"0")+":"+String(a%60).padStart(2,"0");
  $("#s-abre").value=S.abre; S.tipo=t; guardar(); pintar(); pintarListaComidas();
}
const BEBIDAS=["cafe","te","mate","jugo"];
const ML_DEF={cafe:100,te:250,mate:500,jugo:250};
const mlDe=k=>{const m=(S.ml||{})[k];return (m>0)?m:ML_DEF[k];};
const totalBeb=d=>BEBIDAS.reduce((a,k)=>a+(d[k]||0),0);
const mlBeb=d=>BEBIDAS.reduce((a,k)=>a+(d[k]||0)*mlDe(k),0);
function pintarCafe(){
  const d=dia(), tot=totalBeb(d);
  BEBIDAS.forEach(k=>{$("#n-"+k).textContent=d[k]||0;});
  $("#beb-ml").textContent=mlBeb(d)+" ml";
  $("#n-dulce").textContent=d.dulce||0;
  $("#beb-de").textContent = !tot ? "ninguna todavía" : (tot===1?"de 1 taza":"de las "+tot+" tazas");
  $("#cafe-aviso").classList.toggle("hide",(d.cafe||0)<4);
  const nom={cafe:"café",te:"té",mate:"mate",jugo:"jugo"};
  const ps=BEBIDAS.filter(k=>d[k]>0).map(k=>'<span><b>'+d[k]+'</b> '+nom[k]+'</span>');
  if(d.dulce>0)ps.push('<span><b>'+d.dulce+'</b> con stevia</span>');
  const rr=$("#beb-resu");
  if(rr)rr.innerHTML = ps.length ? ps.join(" · ")+' <span>· <b>'+mlBeb(d)+' ml</b></span>'
                                 : '<span class="nada">Todavía no registraste nada.</span>';
}
function pintarEtapas(){
  if(!esHoy())return;
  const u=S.ultima?new Date(S.ultima):null;
  const hay=u&&!isNaN(u);
  $("#c-etapas").classList.toggle("hide",!hay);
  $("#c-sin-ult").classList.toggle("hide",hay);
  if(!hay)return;
  const h=(Date.now()-u)/36e5;
  let k=ETAPAS.findIndex(e=>h<e[1]); if(k<0)k=ETAPAS.length-1;
  const e=ETAPAS[k];
  $("#et-ico").textContent=e[2];
  $("#et-nom").textContent=e[3];
  $("#et-hrs").textContent=hm(h*60)+" sin comer";
  $("#et-txt").textContent=e[4];
  $("#pista").innerHTML=ETAPAS.slice(0,5).map((x,i)=>{
    const dur=x[1]-x[0], llen=Math.max(0,Math.min(1,(h-x[0])/dur))*100;
    return '<span class="'+(i===k?"act":"")+'" style="flex:'+dur+'"><i style="width:'+llen.toFixed(1)+'%"></i></span>';
  }).join("");
}
function pintarAgua(){
  const d=dia(), meta=S.meta;
  $("#bot-ml").textContent=S.botella;
  $("#agua-ml").textContent=d.agua; $("#agua-meta").textContent=meta;
  const total=Math.ceil(meta/250), llenos=Math.min(total,Math.round(d.agua/250));
  $("#agua-vasos").textContent=llenos+" de "+total+" vasos de 250 ml";
  let h="";for(let i=0;i<total;i++)
    h+='<i class="'+(i<llenos?"on":"")+'" data-vaso="'+i+'" title="Vaso '+(i+1)+'"></i>';
  $("#vasos").innerHTML=h;
  const extra=mlBeb(d), caja=$("#agua-mas");
  if(caja){
    caja.classList.toggle("hide",extra<=0);
    if(extra>0){
      const suma=(d.agua||0)+extra;
      caja.innerHTML="Con los <b>"+extra+" ml</b> del café, el té y el jugo vas en <b>"+suma+" ml</b>"+
        (suma>=meta?" y ya pasaste los "+meta+" del día.":" de "+meta+".");
    }
  }
}
const MET_FUERZA=5.0, MET_CARDIO=7.0;
const pesoActual=()=>{
  const ult=(S.pesos||[]).filter(x=>x.kg!==undefined).sort((a,b)=>a.f<b.f?1:-1)[0];
  return ult?ult.kg:(S.peso||82);
};
// los días viejos guardaban un solo campo de minutos: eran de fuerza
const minF=d=>(d.minF!==undefined?d.minF:(d.min||0));
const minC=d=>(d.minC||0);
const gastoDe=(mins,met)=>Math.round((met-1)*pesoActual()*(mins/60));
function gastoEstim(d){ return gastoDe(minF(d),MET_FUERZA)+gastoDe(minC(d),MET_CARDIO); }
function pintarGasto(){
  const d=dia(), on=(S.mods||{}).entreno!==false && d.entreno;
  $("#gasto").classList.toggle("hide",!on);
  if(!on)return;
  const f=minF(d), c=minC(d), kf=gastoDe(f,MET_FUERZA), kc=gastoDe(c,MET_CARDIO);
  if(document.activeElement!==$("#g-fuerza"))$("#g-fuerza").value=f||"";
  if(document.activeElement!==$("#g-cardio"))$("#g-cardio").value=c||"";
  $("#g-kf").textContent=f?"~"+kf+" kcal":"—";
  $("#g-kc").textContent=c?"~"+kc+" kcal":"—";
  const tot=kf+kc;
  $("#gb-f").style.width=(tot?kf/tot*100:0)+"%";
  $("#gb-c").style.width=(tot?kc/tot*100:0)+"%";
  $("#g-kcal").textContent="~"+tot+" kcal";
}
function pintarChecks(){
  const d=dia(), m=S.mods||{};
  let algo=false;
  [["#k-creatina","creatina"],["#k-batido","batido"],["#k-entreno","entreno"]].forEach(([s,k])=>{
    const on=m[k]!==false; $(s).classList.toggle("hide",!on);
    if(on){algo=true; $(s).classList.toggle("on",!!d[k]);}
  });
  const bh=$("#k-batido-h"), ib=iBatido();
  if(bh){
    const ver=(m.batido!==false)&&d.batido&&ib>=0;
    bh.classList.toggle("hide",!ver);
    if(ver)bh.textContent=(d.hora&&d.hora[ib])||COMIDAS[ib].h||"";
  }
  $("#c-deldia").classList.toggle("hide",!algo);
  $("#t-deldia").classList.toggle("hide",!algo);
  pintarGasto();
}
function semilla(i,op){
  const d=dia(), c=COMIDAS[i];
  const base=(c.o.find(x=>x[0]===op)||["",[]])[1]
    .map(([n,m,k,p])=>({n:n,m:m,k:k,p:p,ck:false}));
  const extras=(d.items[i]||[]).filter(x=>x.ex);
  d.items[i]=base.concat(extras);
}
function refBase(i){
  const c=COMIDAS[i];
  if(c&&c.extra){                                  // colacion: una porcion chica del dia
    const f=(c.peso||12)/100;
    return [ S.kcal>0?S.kcal*f:0, S.prot>0?S.prot*f:0 ];
  }
  const r=refPlan(i);
  if(r[0]>0)return r;
  const n=idxDia().length||3;                     // plan Libre: se reparte la meta
  const bat=((S.mods||{}).batido!==false)? refBatido()[0] : 0;
  return [ (S.kcal>0? (S.kcal-bat)/n : 0), (S.prot>0? S.prot/n : 0) ];
}
// Lo que conviene comer en esta comida teniendo en cuenta lo que ya comiste hoy.
function refComida(i){
  if(COMIDAS[i]&&COMIDAS[i].sin)return [0,0];
  const base=refBase(i), d=dia();
  if(!(S.kcal>0))return base;
  const comida=j=>(d.items[j]||[]).some(x=>x.ck);
  if(comida(i))return base;                       // ya comida: se compara contra el plan
  const todas=idxDia();
  const pend=todas.filter(j=>!comida(j));
  if(!pend.length)return base;
  let gastado=0;
  todas.forEach(j=>{ if(comida(j))
    gastado+=(d.items[j]||[]).reduce((a,x)=>a+x.k*(x.q||1),0); });
  const b=batidoDia()[0] || (((S.mods||{}).batido!==false)? refBatido()[0] : 0);
  const restante=S.kcal-gastado-b;
  const suma=pend.reduce((a,j)=>a+refBase(j)[0],0)||1;
  const dado=restante*(base[0]/suma);
  return [ Math.max(base[0]*0.4, dado), base[1] ];
}
function restanteDia(){
  const d=dia();
  if(!(S.kcal>0))return null;
  return Math.round(S.kcal-armadoDia()[0]);
}
function armado(i){
  return (dia().items[i]||[]).reduce((a,x)=>[a[0]+x.k*(x.q||1),a[1]+x.p*(x.q||1)],[0,0]);
}
function delDia(){
  const con=COMIDAS.map((c,i)=>[c,i]).filter(([c])=>c.d);
  if(con.length) return con.sort((a,b)=>(a[0].ord||0)-(b[0].ord||0));
  return COMIDAS.slice(0,3).map((c,i)=>[c,i]);   // datos viejos sin orden
}
const idxDia=()=>delDia().map(x=>x[1]);
const refPlan=i=>{const c=COMIDAS[i],d=dia();
  if(!c||!c.o||!c.o.length)return [0,0];
  const it=((c.o.find(x=>x[0]===d.com[i])||c.o[0]||["",[]])[1])||[];
  return it.reduce((a,x)=>[a[0]+x[2],a[1]+x[3]],[0,0]);};
const refBatido=()=>{const c=COMIDAS.find(x=>x.n==="BATIDO");
  return c?(c.o[0][1]||[]).reduce((a,x)=>[a[0]+x[2],a[1]+x[3]],[0,0]):[0,0];};
function batidoDia(){
  const d=dia(); return (((S.mods||{}).batido!==false)&&d.batido)?refBatido():[0,0];
}
function armadoDia(){
  const d=dia(); let k=0,p=0;
  idxDia().forEach(j=>(d.items[j]||[]).forEach(x=>{k+=x.k*(x.q||1);p+=x.p*(x.q||1);}));
  const b=batidoDia(); return [k+b[0],p+b[1]];
}
function totalDia(){
  const d=dia(); let k=0,p=0;
  idxDia().forEach(j=>(d.items[j]||[]).forEach(x=>{if(x.ck){k+=x.k*(x.q||1);p+=x.p*(x.q||1);}}));
  const b=batidoDia(); return [Math.round(k+b[0]),Math.round(p+b[1])];
}
function pintarTotales(){
  const [k,p]=totalDia();
  $("#t-kcal").innerHTML=k+'<small>'+(S.kcal>0?' / '+S.kcal+' kcal':' kcal')+'</small>';
  $("#t-prot").innerHTML=p+'<small>'+(S.prot>0?' / '+S.prot+' g':' g')+'</small>';
  const bar=(el,v,m)=>{
    el.parentNode.style.visibility = m>0 ? "visible" : "hidden";
    if(!(m>0)){el.style.width="0%";return;}
    const r=v/m; el.style.width=Math.min(100,r*100).toFixed(1)+"%";
    el.className=r>1.12?"pasado":(r>=.9?"lleno":"");};
  bar($("#t-kcal-b"),k,S.kcal); bar($("#t-prot-b"),p,S.prot);
  const ag=dia().agua||0, meta=S.meta||0;
  $("#t-agua-c").style.display = meta>0?"":"none";
  if(meta>0){ $("#t-agua").innerHTML=ag+'<small> / '+meta+' ml</small>'; bar($("#t-agua-b"),ag,meta); }
  // cuanto falta de cada cosa, al lado de su barra
  const falta=(id,v,m)=>{
    const el=$(id); if(!el)return;
    if(!(m>0)){el.textContent="";return;}
    const f=Math.round(m-v);
    el.className = "fa"+(f<=0?" ok":"");
    el.textContent = f>0 ? "faltan "+f.toLocaleString("es-UY")
                         : (f<-m*0.08 ? "+"+Math.abs(f).toLocaleString("es-UY") : "✓ llegaste");
    if(f<-m*0.08)el.className="fa pasado";
  };
  falta("#t-kcal-f",k,S.kcal); falta("#t-prot-f",p,S.prot); falta("#t-agua-f",ag,meta);
  $("#sin-meta").classList.toggle("hide",S.kcal>0||S.prot>0);
  const [ak,ap]=armadoDia(), el=$("#saldo");
  if(S.kcal>0){
    const resta=S.kcal-ak, faltaP=S.prot>0?Math.max(0,S.prot-ap):0;
    el.classList.remove("hide");
    el.classList.toggle("rojo",resta<0);
    el.innerHTML = resta>=0
      ? 'Con lo que llevás armado te quedan <b>'+Math.round(resta)+' kcal</b> para el resto del día'+
        (faltaP>0?' y te faltan <b>'+Math.round(faltaP)+' g</b> de proteína.':'.')
      : 'Ya estás <b>'+Math.abs(Math.round(resta))+' kcal arriba</b> de tu meta del día. Si querés compensar, achicá las comidas que te faltan.';
  } else el.classList.add("hide");
}
let ABIERTA=-1;            // que comida esta desplegada; -1 = todas cerradas
function pintarComidasHoy(){
  const d=dia(), n=new Date(), ahora=n.getHours()*60+n.getMinutes();
  let prox=-1;
  const lista=delDia();
  if(esHoy())lista.forEach(([c,i])=>{ if(prox<0 && c.h && ahora<min(c.h)+75) prox=i; });
  let h="";
  lista.forEach(([c,i])=>{
    const sel=d.com[i]||"";
    const hr=(d.hora&&d.hora[i])||"";
    const nom=c.n.replace("COMIDA","Comida").replace("MERIENDA","Merienda").replace("ALMUERZO","Almuerzo").replace("CENA","Cena").replace("PICOTEO","Picoteo");
    const arm=armado(i);
    const its0=d.items[i]||[], tk0=its0.filter(x=>x.ck).length;
    const paso0=esHoy()&&c.h&&ahora>min(c.h)+75;      // ya se le paso el horario
    const est0=its0.length?(tk0===its0.length?"\u2713 todo":tk0+" de "+its0.length)
                          :(paso0?"sin anotar":"");
    h+='<div class="bloq'+(ABIERTA===i?" ab":"")+'" data-bloq="'+i+'">';
    h+='<div class="com'+(i===prox?" prox":"")+'"><span class="n">'+
       '<span class="tl"><svg class="ic mic"><use href="#i-'+icoComida(c.n)+'"/></svg>'+esc(nom)+'</span>'+
       '<span class="sub"><button class="h'+(hr?" real":"")+'" data-hora="'+i+'">'+esc(hr||c.h||"—")+'</button>'+
       (arm[0]>0?'<em>'+Math.round(arm[0])+' kcal · '+unDec(arm[1])+' g prot</em>':'')+
       (est0?'<i class="est">'+est0+'</i>':'')+
       '</span></span><span class="op">';
    const rkOp=refComida(i)[0];
    let mejor=null, mejorD=1e9;
    c.o.forEach(x=>{const t=(x[1]||[]).reduce((a,it)=>a+it[2],0);
      if(rkOp>0&&t>0&&Math.abs(t-rkOp)<mejorD){mejorD=Math.abs(t-rkOp);mejor=x[0];}});
    c.o.forEach(x=>{
      const o=x[0], tot=(x[1]||[]).reduce((a,it)=>a+it[2],0);
      const cls=(sel===o?"on ":"")+(rkOp>0&&o===mejor?"justo":"");
      h+='<button data-c="'+i+'" data-o="'+esc(o)+'" class="'+cls.trim()+'">'+esc(o)+
         (tot>0?'<em>'+Math.round(tot)+'</em>':'')+'</button>';});
    h+='</span><span class="chev">\u25be</span></div>';
    const items=d.items[i]||[];
    h+='<div class="detalle">';
    if(!S.pista&&(d.items[i]||[]).length)
      h+='<p class="ayuda-ti">Tocá un alimento para cambiar la cantidad'+
         '<button data-pista title="Entendido">✕</button></p>';
    if(!sel&&!items.length&&c.sin)
      h+='<p class="pista-op">Todo lo que comas fuera de las comidas: frutos secos, una fruta, un pedazo de queso. Suma al día igual.</p>';
    else if(!sel&&!items.length)
      {h+='<p class="pista-op">Tocá <b>A</b>, <b>B</b> o <b>C</b> para traer lo sugerido. Después sacá con la × lo que no tengas y agregá lo que falte.</p>';
       const [rk0]=refComida(i);
       if(rk0>0)h+='<p class="resu" style="margin:6px 0 0">Te conviene llegar a unas <b>'+Math.round(rk0)+' kcal</b> acá.</p>';}
    {
      // se muestran en el orden en que conviene comerlos; las bebidas, al final
      const pos=g=>(g===0?9:g);
      items.map((x,j)=>[x,j]).sort((a,b)=>pos(grupoDe(a[0].n))-pos(grupoDe(b[0].n)))
           .forEach(([x,j])=>{
        const gr=grupoDe(x.n);
        h+='<div class="ti'+(x.ck?" on":"")+'">'+
           '<button class="bx" data-tick="'+i+'_'+j+'" title="Ya lo comí">✓</button>'+
           '<button class="nm" data-cant="'+i+'_'+j+'" title="Tocá para cambiar la cantidad">'+
             '<span class="l1">'+(gr?'<i class="gr g'+gr+'">'+gr+'</i>':'')+esc(x.n)+'</span>'+
             '<span class="l2"><b>'+esc(medidaAjustada(x))+'</b>'+
               '<span class="kp">'+Math.round(x.k*(x.q||1))+' kcal · '+unDec(x.p*(x.q||1))+' g prot</span>'+
             '</span></button>'+
           '<span class="lap" aria-hidden="true">✎</span>'+
           '<button class="saca" data-saca="'+i+'_'+j+'" title="Sacar">×</button></div>';
      });
      if(items.length){
        const gs=[...new Set(items.map(x=>grupoDe(x.n)).filter(g=>g>0))].sort();
        if(gs.length>1&&gs.indexOf(2)<0&&!c.sin)      // el orden ya lo dicen los numeritos
          h+='<p class="orden"><span class="falta">Falta el <b class="g2">2</b>:'+
             ' esta comida no tiene verduras ni ensalada.</span></p>';
        const [ak,ap]=armado(i), [rk,rp]=refComida(i);
        if(rk>0){
          const dif=ak-rk, ya=(items||[]).some(x=>x.ck);
          if(dif>25){                                   // te pasaste: siempre se avisa
            const fuerte=dif>Math.max(80,rk*0.15);
            const resto=S.kcal>0?Math.round(S.kcal-armadoDia()[0]):null;
            h+='<p class="aviso-com'+(fuerte?'':' leve')+'">Esta comida va <b>'+Math.round(dif)+
               ' kcal arriba</b> de lo previsto ('+Math.round(ak)+' contra '+Math.round(rk)+').'+
               (resto===null?' Si no querés pasarte, sacá o achicá algo.'
                : (resto>0?' Te quedan <b>'+resto+' kcal</b> para el resto del día.'
                         : ' Con esto ya te pasaste <b>'+Math.abs(resto)+' kcal</b> del día.'))+
               ' <button class="acomodar" data-acomodar="'+i+'">Acomodar a '+Math.round(rk)+' kcal'+
               (refComida(i)[1]>0?' y '+Math.round(refComida(i)[1])+' g':'')+'</button></p>';
          }else{
            const cerca=Math.abs(dif)<=25;
            if(cerca) h+='<p class="justo">✓ Justo en lo previsto · '+Math.round(rk)+' kcal</p>';
            else if(!ya) h+='<p class="justo falta-k">Te conviene llegar a <b>'+Math.round(rk)+' kcal</b></p>';
            // también avisa si te quedás corto: el objetivo es llegar, no solo no pasarse
            if(dif < -Math.max(50,rk*0.15) && (items||[]).length)
              h+='<p class="aviso-com corta">Esta comida va <b>'+Math.round(-dif)+' kcal por debajo</b> de lo previsto'+
                 ' ('+Math.round(ak)+' contra '+Math.round(rk)+'). Comer de menos acá te deja con hambre después.'+
                 ' <button class="acomodar" data-acomodar="'+i+'">Acomodar a '+Math.round(rk)+' kcal'+
                 (rk2(i)>0?' y '+Math.round(rk2(i))+' g':'')+'</button></p>';
          }
          // la proteína también se mira, aunque las kcal estén bien
          const rp2=refComida(i)[1];
          if(rp2>0&&ap<rp2*0.75&&ak>0){
            const falta=Math.round(rp2-ap);
            // ¿alcanza con subir lo que ya hay, sin pasar del tope de cada alimento?
            const alcanza=(items||[]).filter(x=>x.k>0&&x.p/x.k*100>=7)
              .reduce((a,x)=>a+x.p*Math.max(0,topeQ(x)-(x.q||1)),0);
            const sugs=mejoresProte(i,3);
            h+='<p class="aviso-com prot">Le faltan <b>'+falta+' g de proteína</b> ('+unDec(ap)+
               ' de '+Math.round(rp2)+').';
            if(alcanza>=falta*0.9){
              h+=' Alcanza con subir lo que ya tenés.'+
                 ' <button class="acomodar" data-acomodar="'+i+'">Acomodar</button>';
            }else{
              h+=' Subir lo que ya hay no alcanza'+
                 (alcanza>1?' (daría '+unDec(alcanza)+' g más como mucho)':'')+
                 ': conviene sumar una fuente de proteína.'+
                 ' <button class="acomodar" data-acomodar="'+i+'">Acomodar igual</button>';
              if(sugs.length) h+='<span class="sum">'+sugs.map(a=>
                 '<button class="sumprot" data-sum="'+i+'|'+esc(a[0])+'">+ '+esc(a[0])+
                 ' <i>'+unDec(a[3])+' g</i></button>').join("")+'</span>';
            }
            h+='</p>';
          }
        }
        const faltan=items.filter(x=>!x.ck).length;
        if(faltan===items.length)
          h+='<p class="pista-op" style="margin-top:8px">Tocá el cuadrito de cada alimento para marcar lo que ya comiste. Solo lo tildado suma.</p>';
        h+='<button class="todos" data-todos="'+i+'">'+
           (faltan? '✓ Marcar todo como comido' : 'Desmarcar todo')+'</button>';
      }
      h+='<button class="mas" data-mas="'+i+'">+ Agregar algo que no está en la lista</button></div>';
    }
    h+='</div>';
  });
  $("#comidas-hoy").innerHTML=h;
  const pl=PLANES.find(x=>x.id===S.plan);
  $("#plan-act").textContent=pl?"· "+pl.nombre:"";
  pintarTotales();
}
function pintarListaComidas(){
  let h="";
  COMIDAS.map((c,i)=>[c,i]).sort((a,b)=>(a[0].ord||99)-(b[0].ord||99)).forEach(([c,i])=>{
    h+='<div class="card" style="padding:0;overflow:hidden"><button class="acc" data-acc="'+i+'">'+
       '<svg class="ic aic"><use href="#i-'+icoComida(c.n)+'"/></svg>'+
       '<span>'+esc(c.n)+'<p class="resu">'+esc(c.r||"")+'</p></span>'+
       '<span class="hh">'+esc(c.h||"")+' ▾</span></button><div class="cuerpo hide" id="cu'+i+'">';
    c.o.forEach(([l,items])=>{
      if(l!=="—")h+='<div class="opt">OPCIÓN '+l+'</div>';
      h+='<table>';
      items.forEach(([a,b])=>{h+='<tr><td>'+a+'</td><td class="q">'+b+'</td></tr>';});
      h+='</table>';
    });
    h+='</div></div>';
  });
  $("#lista-comidas").innerHTML=h;
  let sem=0;
  if(S.inicio){const d0=new Date(S.inicio+"T00:00");if(!isNaN(d0)){const w=Math.floor((Date.now()-d0)/6048e5);sem=w<2?0:(w<4?1:2);}}
  $("#fase-tit").textContent=FASES[sem].t; $("#fase-txt").textContent=FASES[sem].x;
  const pl2=PLANES.find(x=>x.id===S.plan);
  $("#menu-plan").textContent=pl2?"· "+pl2.nombre:"";
}
function promedio7(campo){
  const hoy=new Date(); const vals=[];
  for(let i=0;i<7;i++){
    const d2=new Date(hoy); d2.setDate(hoy.getDate()-i);
    const k=d2.getFullYear()+"-"+String(d2.getMonth()+1).padStart(2,"0")+"-"+String(d2.getDate()).padStart(2,"0");
    const d=S.dias[k]; if(!d)continue;
    if(campo==="ent"){vals.push(d.entreno?1:0);continue;}
    if(campo==="agua"){if(d.agua)vals.push(d.agua);continue;}
    let kc=0,pr=0,hay=false;
    Object.values(d.items||{}).forEach(a=>(a||[]).forEach(x=>{if(x.ck){hay=true;kc+=x.k*(x.q||1);pr+=x.p*(x.q||1);}}));
    if(hay)vals.push(campo==="kcal"?kc:pr);
  }
  if(campo==="ent")return vals.length<4?null:vals.reduce((a,b)=>a+b,0);
  if(!vals.length)return null;
  return vals.reduce((a,b)=>a+b,0)/vals.length;
}
function pintarLectura(asc){
  const kg=asc.filter(x=>x.kg!==undefined), cm=asc.filter(x=>x.cm!==undefined);
  const L=[]; let tono="neutro";
  const dias=(a,b)=>(new Date(b.f)-new Date(a.f))/864e5;

  if(kg.length<2){
    L.push("Todavía no alcanza para leer una tendencia. Cargá el peso una vez por semana: con tres semanas ya se ve para dónde va.");
  }else{
    const a=kg[0], b=kg[kg.length-1], d=dias(a,b);
    if(d<10){
      L.push("Llevás "+Math.round(d)+" días de registro. Con menos de dos semanas el número se mueve por agua y no significa nada todavía.");
    }else{
      const r=(b.kg-a.kg)/d*7;
      const rt=Math.abs(r).toFixed(2).replace(".",",");
      let dcm=null;
      if(cm.length>=2) dcm=cm[cm.length-1].cm-cm[0].cm;
      if(r<=-0.9){
        tono="aviso";
        L.push("Estás bajando "+rt+" kg por semana. Es rápido para tu peso: a este ritmo empieza a irse músculo junto con la grasa. Sumá comida, no le aprietes más.");
      }else if(r<=-0.25){
        tono="bien";
        L.push("Bajando "+rt+" kg por semana. Ese es el ritmo correcto: suficiente para que se note y lento para que el músculo se quede.");
      }else if(r<0.15){
        if(dcm!==null&&dcm<=-1){
          tono="bien";
          L.push("El peso casi no se mueve pero la cintura bajó "+Math.abs(dcm).toFixed(1).replace(".",",")+" cm. Eso es recomposición: estás cambiando grasa por músculo. Es exactamente lo que buscabas.");
        }else{
          L.push("El peso está quieto. Si la cintura tampoco se mueve y hace más de tres semanas que estás así, falta déficit.");
        }
      }else{
        if(dcm!==null&&dcm<=-0.5){
          L.push("El peso subió pero la cintura bajó. Si además la barra sube, estás ganando músculo. Seguí como venís.");
        }else{
          tono="aviso";
          L.push("El peso viene subiendo "+rt+" kg por semana. Mirá la cintura y la barra antes de sacar conclusiones, pero si la cintura también sube, sobra comida.");
        }
      }
    }
  }
  const pr=promedio7("prot"), ent=promedio7("ent");
  if(pr!==null&&pr<S.prot*0.8)
    L.push("La proteína viene en "+Math.round(pr)+" g de promedio, contra una meta de "+S.prot+". Es lo que protege el músculo cuando comés menos: es lo primero que conviene acomodar.");
  if(ent!==null&&ent<3)
    L.push("Entrenaste "+ent+" "+(ent===1?"día":"días")+" en los últimos siete. La fuerza es la mitad del asunto.");

  const c=$("#c-lectura");
  c.classList.toggle("hide",!L.length);
  c.style.borderColor = tono==="aviso" ? "var(--orange)" : (tono==="bien" ? "var(--ok)" : "var(--line)");
  $("#l-tit").style.color = tono==="aviso" ? "var(--orange)" : (tono==="bien" ? "var(--ok)" : "var(--muted)");
  $("#l-txt").innerHTML=L.map(t=>"<p style=\"margin:0 0 9px\">"+esc(t)+"</p>").join("")+
    '<p style="margin:4px 0 0;font-size:12.5px;color:var(--muted)">Es una lectura de los números que cargaste, no un diagnóstico. La fuerza en la barra manda por encima de todo esto.</p>';
}
function pintarPeso(){
  const p=S.pesos.slice().sort((a,b)=>a.f<b.f?1:-1);
  $("#p-vacio").classList.toggle("hide",p.length>0);
  const d1=(x)=>x===undefined?"":x.toFixed(1).replace(".",",");
  $("#p-lista").innerHTML=p.map((e,i)=>{
    const prev=p.slice(i+1), pk=prev.find(x=>x.kg!==undefined), pc=prev.find(x=>x.cm!==undefined);
    const dk=(e.kg!==undefined&&pk)?e.kg-pk.kg:null, dc=(e.cm!==undefined&&pc)?e.cm-pc.cm:null;
    const dt=new Date(e.f+"T12:00");
    const trozo=(v,u,d)=>v===undefined?"":'<b>'+d1(v)+' '+u+'</b> <span class="delta">'+
      (d===null?"":(d>0?"+":"")+d1(d))+'</span>';
    return '<li><span class="d">'+dt.toLocaleDateString("es-UY",{day:"numeric",month:"short"})+
      '</span><span style="text-align:right">'+trozo(e.kg,"kg",dk)+
      (e.cm!==undefined?'<br>'+trozo(e.cm,"cm",dc):'')+'</span></li>';
  }).join("");

  const asc=S.pesos.slice().sort((a,b)=>a.f<b.f?-1:1);
  const prim=k=>asc.find(x=>x[k]!==undefined), ulti=k=>asc.slice().reverse().find(x=>x[k]!==undefined);
  const partes=[];
  [["kg","kg","peso"],["cm","cm","cintura"]].forEach(([k,u,nom])=>{
    const a=prim(k), b=ulti(k);
    if(a&&b&&a!==b){const d=b[k]-a[k];
      partes.push(nom+": "+(d>0?"+":"−")+Math.abs(d).toFixed(1).replace(".",",")+" "+u);}
  });
  const r=prim("kg")||prim("cm");
  $("#c-resu").classList.toggle("hide",partes.length===0);
  if(partes.length){
    $("#r-tit").textContent="DESDE EL "+new Date(r.f+"T12:00").toLocaleDateString("es-UY",{day:"numeric",month:"long"}).toUpperCase();
    $("#r-txt").textContent=partes.join("  ·  ");
  }

  pintarLectura(asc);
  pintarGrafico(asc);
}
let GRAF="kg";
function pintarGrafico(asc){
  const g=$("#graf"), sel=$("#graf-sel"); if(!g)return;
  const hayKg=asc.filter(x=>x.kg!==undefined).length>1;
  const hayCm=asc.filter(x=>x.cm!==undefined).length>1;
  if(sel){
    sel.classList.toggle("hide",!(hayKg||hayCm));
    sel.querySelectorAll("[data-g]").forEach(b=>{
      b.classList.toggle("on",b.dataset.g===GRAF);
      b.style.display = (b.dataset.g==="cm"&&!hayCm)||(b.dataset.g==="kg"&&!hayKg) ? "none":"";
    });
  }
  if(GRAF==="cm"&&!hayCm)GRAF="kg";
  if(GRAF==="kg"&&!hayKg&&hayCm)GRAF="cm";
  const k=GRAF, st=getComputedStyle(document.body);
  const color=k==="kg"?st.getPropertyValue("--teal"):"#B25B8E";
  const pts0=asc.filter(x=>x[k]!==undefined);
  if(pts0.length<2){ g.innerHTML=""; g.style.display="none";
    const v=$("#graf-vacio"); if(v)v.classList.remove("hide"); return; }
  g.style.display="block";
  const v=$("#graf-vacio"); if(v)v.classList.add("hide");
  const vs=pts0.map(x=>x[k]), mn=Math.min(...vs), mx=Math.max(...vs), ran=(mx-mn)||1;
  const X=i=>i/(pts0.length-1)*280+10, Y=val=>104-(val-mn)/ran*84;
  const pts=pts0.map((x,i)=>[X(i),Y(x[k])]);
  const d="M"+pts.map(q=>q[0].toFixed(1)+","+q[1].toFixed(1)).join(" L");
  const area=d+" L"+pts[pts.length-1][0].toFixed(1)+",118 L"+pts[0][0].toFixed(1)+",118 Z";
  const uni=k==="kg"?"kg":"cm";
  let h='<defs><linearGradient id="gr-'+k+'" x1="0" y1="0" x2="0" y2="1">'+
    '<stop offset="0%" stop-color="'+color+'" stop-opacity=".22"/>'+
    '<stop offset="100%" stop-color="'+color+'" stop-opacity="0"/></linearGradient></defs>';
  h+='<path d="'+area+'" fill="url(#gr-'+k+')"/>';
  h+='<path d="'+d+'" fill="none" stroke="'+color+'" stroke-width="2.5" stroke-linejoin="round" stroke-linecap="round" vector-effect="non-scaling-stroke"/>';
  pts.forEach((q,i)=>{h+='<circle cx="'+q[0].toFixed(1)+'" cy="'+q[1].toFixed(1)+'" r="3.2" fill="'+color+'"/>';});
  const prim=pts0[0][k], ulti=pts0[pts0.length-1][k];
  const fmt=x=>(Math.round(x*10)/10).toString().replace(".",",");
  h+='<text x="'+X(0)+'" y="'+(Y(prim)-9)+'" font-size="11" fill="'+color+'" text-anchor="start">'+fmt(prim)+'</text>';
  h+='<text x="'+X(pts0.length-1)+'" y="'+(Y(ulti)-9)+'" font-size="11" font-weight="700" fill="'+color+'" text-anchor="end">'+fmt(ulti)+' '+uni+'</text>';
  g.innerHTML=h;
}
// ====== CÓMO FUE LA SEMANA ======
let SEM="kcal";
const SEM_DEF={
  kcal:{et:"kcal", meta:()=>S.kcal, col:"var(--teal)", nom:"energía"},
  prot:{et:"g",    meta:()=>S.prot, col:"#B25B8E",     nom:"proteína"},
  agua:{et:"ml",   meta:()=>S.meta, col:"#3E7EA8",     nom:"agua"}
};
// Los ultimos 7 dias, de mas viejo a mas nuevo, con lo que haya quedado registrado.
function semanaDatos(){
  const out=[], hoy=new Date();
  for(let n=6;n>=0;n--){
    const f=new Date(hoy); f.setDate(f.getDate()-n);
    const k=f.getFullYear()+"-"+dosP(f.getMonth()+1)+"-"+dosP(f.getDate());
    const d=S.dias[k];
    if(!d){ out.push({k:k,f:f,vacio:true,kcal:0,prot:0,agua:0}); continue; }
    const [kc,pr]=kpDe(d);
    const ay=ayunoNoche(k);
    out.push({k:k,f:f,vacio:(kc<=0&&!(d.agua>0)),kcal:kc,prot:pr,agua:d.agua||0,
              entreno:!!d.entreno,
              ayuno:(ay!==null&&ay>2&&ay<23)?ay:null,   // fuera los dias a medio cargar
              hoy:(n===0)});
  }
  return out;
}
function pintarSemana(){
  const g=$("#sem-graf"); if(!g)return;
  const dd=semanaDatos(), con=dd.filter(x=>!x.vacio);
  const vac=$("#sem-vacio");
  if(con.length<2){ g.style.display="none"; $("#sem-prom").innerHTML=""; $("#sem-txt").textContent="";
                    if(vac)vac.classList.remove("hide"); return; }
  g.style.display="block"; if(vac)vac.classList.add("hide");
  $$("#sem-sel [data-s]").forEach(b=>b.classList.toggle("on",b.dataset.s===SEM));

  const def=SEM_DEF[SEM], meta=def.meta()||0;
  const vals=dd.map(x=>x[SEM]);
  const tope=Math.max(meta*1.1, ...vals, 1);
  const W=300,H=140, base=H-22, alto=base-14;
  const anchoCol=W/dd.length, bw=Math.min(28,anchoCol*0.6);
  let h="";
  if(meta>0){                                   // la linea de la meta
    const y=base-meta/tope*alto;
    h+='<line x1="0" y1="'+y.toFixed(1)+'" x2="'+W+'" y2="'+y.toFixed(1)+
       '" stroke="var(--muted)" stroke-width="1" stroke-dasharray="4 4" opacity=".5"/>';
    h+='<text x="'+(W-2)+'" y="'+(y-4).toFixed(1)+'" font-size="9" fill="var(--muted)" text-anchor="end">meta '+meta+'</text>';
  }
  const DIAS=["D","L","M","M","J","V","S"];
  dd.forEach((x,i)=>{
    const cx=anchoCol*i+anchoCol/2, v=x[SEM];
    const alt=v>0?Math.max(2,v/tope*alto):0;
    const y=base-alt;
    const lleno = meta>0 && v>=meta*0.9;
    const pasado= meta>0 && SEM==="kcal" && v>meta*1.12;
    const col = v<=0 ? "var(--line)" : pasado ? "#B4463C" : lleno ? def.col : def.col;
    const op  = v<=0 ? "1" : (lleno||pasado) ? "1" : ".42";
    if(alt>0) h+='<rect x="'+(cx-bw/2).toFixed(1)+'" y="'+y.toFixed(1)+'" width="'+bw.toFixed(1)+
                 '" height="'+alt.toFixed(1)+'" rx="4" fill="'+col+'" opacity="'+op+'"/>';
    else      h+='<rect x="'+(cx-bw/2).toFixed(1)+'" y="'+(base-3)+'" width="'+bw.toFixed(1)+
                 '" height="3" rx="1.5" fill="var(--line)"/>';
    if(v>0) h+='<text x="'+cx.toFixed(1)+'" y="'+(y-4).toFixed(1)+'" font-size="9" font-weight="700" fill="'+
               (pasado?"#B4463C":"var(--ink)")+'" text-anchor="middle">'+Math.round(v)+'</text>';
    const esHoyB = i===dd.length-1;
    h+='<text x="'+cx.toFixed(1)+'" y="'+(H-6)+'" font-size="10" fill="'+(esHoyB?def.col:"var(--muted)")+
       '" font-weight="'+(esHoyB?"700":"500")+'" text-anchor="middle">'+DIAS[x.f.getDay()]+'</text>';
  });
  g.innerHTML=h;

  // promedios de los dias que tienen algo cargado
  const cerr=con.filter(x=>!x.hoy);              // dias terminados
  const bas=cerr.length?cerr:con;
  const prom=c=>bas.reduce((a,x)=>a+x[c],0)/bas.length;
  const cumple=(c,m)=>m>0?bas.filter(x=>x[c]>=m*0.9).length:0;
  const ays=bas.map(x=>x.ayuno).filter(x=>x!==null&&x!==undefined);
  const promAy=ays.length?ays.reduce((a,b)=>a+b,0)/ays.length:null;
  const ent=bas.filter(x=>x.entreno).length;
  const caja=(et,v,sub)=>'<div class="sbox"><div class="se">'+et+'</div><div class="sv">'+v+
                         '</div><div class="ss">'+(sub||"")+'</div></div>';
  let hp='<div class="sgrid">';
  hp+=caja("ENERGÍA",Math.round(prom("kcal"))+" <i>kcal</i>",
           S.kcal>0?"promedio · meta "+S.kcal:"promedio por día");
  hp+=caja("PROTEÍNA",Math.round(prom("prot"))+" <i>g</i>",
           S.prot>0?cumple("prot",S.prot)+" de "+bas.length+" días llegaste":"promedio por día");
  hp+=caja("AGUA",Math.round(prom("agua"))+" <i>ml</i>",
           S.meta>0?cumple("agua",S.meta)+" de "+bas.length+" días llegaste":"promedio por día");
  hp+=caja("AYUNO",promAy!==null?hhm(promAy):"—",
           promAy!==null?(ays.length+(ays.length===1?" noche medida":" noches medidas"))
                        :"faltan horarios de comida");
  if(((S.mods||{}).entreno!==false)) hp+=caja("ENTRENAMIENTOS",ent,"en "+bas.length+" días");
  hp+='</div>';
  $("#sem-prom").innerHTML=hp;

  // una conclusion corta: lo que viene bien y lo que conviene mirar
  const bien=[], mirar=[];
  if(S.kcal>0){
    const dif=prom("kcal")-S.kcal;
    if(Math.abs(dif)<=S.kcal*0.08) bien.push("venís clavado en tus calorías");
    else if(dif>0) mirar.push("estás comiendo <b>"+Math.round(dif)+" kcal de más por día</b>");
    else mirar.push("estás <b>"+Math.round(-dif)+" kcal por debajo</b> por día, y comer de menos también te juega en contra");
  }
  if(S.prot>0){
    const c=cumple("prot",S.prot);
    if(c>=bas.length-1) bien.push("la proteína la estás cumpliendo");
    else mirar.push("la proteína solo llegó <b>"+c+" de "+bas.length+" días</b> (promedio "+Math.round(prom("prot"))+" g de "+S.prot+")");
  }
  if(S.meta>0){
    const c=cumple("agua",S.meta);
    if(c>=bas.length-1) bien.push("el agua va bien");
    else if(c<=bas.length/2) mirar.push("el agua quedó corta <b>"+(bas.length-c)+" de "+bas.length+" días</b>");
  }
  if(promAy!==null&&S.tipo){
    const obj=parseInt((S.tipo||"16:8").split(":")[0],10);
    if(promAy>=obj-0.5) bien.push("el ayuno te está dando "+hhm(promAy)+" por noche");
    else mirar.push("el ayuno promedio es de <b>"+hhm(promAy)+"</b>, menos de las "+obj+" h que buscás");
  }
  let t="";
  if(cerr.length)t+='<span class="sem-base">Sobre '+cerr.length+
    (cerr.length===1?' día terminado':' días terminados')+' (hoy todavía va por la mitad). </span>';
  if(bien.length) t+='<span class="bien">✓ '+bien.join(" · ")+".</span> ";
  if(mirar.length) t+='<span class="mirar">Para la semana que viene: '+mirar.join("; ")+".</span>";
  if(!t) t="Cargá unos días más y acá te digo cómo venís.";
  $("#sem-txt").innerHTML=t;
}

// ====== QUÉ EVITAR / QUÉ COMPRAR ======
const EV_BLOQ=[["x","⊘ NO COMER AHORA","Mientras dure la prueba. No los compres."],
               ["ok","✓ PUEDO COMER","Ya probados o seguros. Esta es la lista para el super."],
               ["q","? PARA PROBAR DESPUÉS","Salen en la siguiente etapa. Por ahora comelos normal."]];
const evLista=()=>EVITAR.concat(S.evp||[]);
const evEst=(it)=>(S.ev||{})[it[1]]||it[3]||"ok";
function pintarGuia(){
  const c=$("#c-guia"); if(!c)return;
  c.innerHTML=(GUIA||[]).map(g=>'<details class="faq"><summary>'+esc(g.p)+
    '</summary><div class="rta">'+g.r+'</div></details>').join("");
}
function pintarEvitar(){
  const cont=$("#ev-listas"); if(!cont)return;
  const todos=evLista(), propios=(S.evp||[]).map(a=>a[1]);
  let h="";
  EV_BLOQ.forEach(([cl,tit,pie])=>{
    const est = cl==="q" ? "?" : cl;
    const its = todos.filter(it=>evEst(it)===est);
    h+='<div class="card ev-b '+cl+'"><div class="ev-h"><b>'+esc(tit)+'</b><span>'+its.length+'</span></div>';
    h+='<p class="resu" style="margin:0 0 2px">'+esc(pie)+'</p>';
    if(!its.length) h+='<p class="ev-vacio">Por ahora no hay nada acá.</p>';
    its.forEach(it=>{
      const nom=it[1], sub=[it[0],it[2]].filter(Boolean).join(" · ");
      const b=(c,e,t)=>'<button class="b'+c+(est===e?" on":"")+'" data-n="'+esc(nom)+'" data-e="'+e+'">'+t+'</button>';
      h+='<div class="ev"><div class="n">'+esc(nom)+(sub?'<small>'+esc(sub)+'</small>':'')+'</div>'+
         '<div class="m">'+b("x","x","⊘")+b("ok","ok","✓")+b("q","?","?")+'</div>'+
         (propios.indexOf(nom)>=0?'<button class="quitar" data-q="'+esc(nom)+'">×</button>':'<span class="quitar"></span>')+
         '</div>';
    });
    h+='</div>';
  });
  cont.innerHTML=h;
  const e=ETIQ||{}, et=$("#ev-etiqueta");
  if(et) et.innerHTML='<h3 style="font-size:17px">'+esc(e.t||"")+'</h3>'+
    '<p class="resu" style="margin:7px 0 0">'+esc(e.x||"")+'</p>'+
    '<div class="pal">'+(e.terminos||[]).map(t=>'<span>'+esc(t)+'</span>').join("")+'</div>'+
    '<p class="resu" style="margin:10px 0 0">Dónde aparecen:</p>'+
    '<ul>'+(e.donde||[]).map(t=>'<li>'+esc(t)+'</li>').join("")+'</ul>';
}
$("#ev-listas").onclick=ev=>{
  const q=ev.target.closest("[data-q]");
  if(q){ const n=q.dataset.q;
    S.evp=(S.evp||[]).filter(a=>a[1]!==n);
    if(S.ev)delete S.ev[n];
    guardar(); pintarEvitar(); return; }
  const b=ev.target.closest("[data-e]"); if(!b)return;
  S.ev=S.ev||{}; S.ev[b.dataset.n]=b.dataset.e;
  guardar(); pintarEvitar();
};
if($("#ta-bus"))$("#ta-bus").oninput=pintarTabla;
if($("#ta-ord"))$("#ta-ord").onclick=ev=>{
  const b=ev.target.closest("[data-tord]"); if(!b)return;
  TA_ORD=b.dataset.tord;
  $("#ta-ord").querySelectorAll("[data-tord]").forEach(x=>x.classList.toggle("on",x===b));
  pintarTabla();
};
$("#b-ev-nuevo").onclick=()=>hojaSimple("Agregar alimento",
  '<input type="text" placeholder="Nombre del alimento" maxlength="48">'+
  '<p class="resu" style="margin:9px 0 0">Entra en <b>No comer ahora</b>. Después movelo con ✓ o ? cuando lo pruebes.</p>',
  nom=>{
    nom=(nom||"").trim().slice(0,48); if(!nom)return;
    if(evLista().some(a=>a[1].toLowerCase()===nom.toLowerCase())){
      S.ev=S.ev||{}; S.ev[nom]="x";
    }else{
      S.evp=(S.evp||[]).concat([["Agregado por mí",nom,"",'x']]);
    }
    guardar(); pintarEvitar();
  },"Agregar");
$("#b-ev-reset").onclick=()=>hojaSimple("Volver a la lista sugerida",
  '<p style="margin:0;font-size:15.5px">Esto deja las tres listas como venían y saca los alimentos que agregaste vos.</p>',
  ()=>{S.ev={};S.evp=[];guardar();pintarEvitar();},"Volver",true);

// ====== SUGERENCIAS SEGÚN EL DÍA ANTERIOR ======
// Mira el último día con comidas registradas y propone cambios concretos para hoy.
function mejorProte(excluir){
  const l=listaAlimentos().filter(a=>a[2]>=80&&a[3]>0&&a[0]!==excluir);
  l.sort((a,b)=>(b[3]/b[2])-(a[3]/a[2]));
  return l[0]||null;
}
function diaPrevio(){
  const hoy=verK();
  const ks=Object.keys(S.dias||{}).filter(k=>k<hoy).sort();
  for(let i=ks.length-1;i>=0;i--){
    const d=S.dias[ks[i]];
    if(d&&kpDe(d)[0]>0)return [ks[i],d];
  }
  return null;
}
function sugerencias(){
  const prev=diaPrevio(); if(!prev)return [];
  const [k,d]=prev, kp=kpDe(d), kc=kp[0], pr=kp[1];
  const out=[], ayer=(()=>{const h=dFecha(verK()), a=dFecha(k);
    return Math.round((h-a)/86400000)===1 ? "Ayer" : "El "+fFecha(k);})();
  // 1. el alimento que más caro te salió en proteína
  const junta={};
  Object.keys(d.items||{}).forEach(j=>(d.items[j]||[]).forEach(x=>{
    if(!x.ck)return;
    const a=junta[x.n]||(junta[x.n]={n:x.n,k:0,p:0,v:0});
    a.k+=x.k*(x.q||1); a.p+=x.p*(x.q||1); a.v++;
  }));
  let peor=null;
  Object.keys(junta).forEach(nm=>{
    const a=junta[nm], dd=a.k>0?a.p/a.k*100:0;
    if(a.k>=150&&dd<6&&(!peor||a.k>peor.k))peor=a;
  });
  // 2. proteína del día
  if(S.prot>0&&pr<S.prot*0.85){
    const falta=Math.round(S.prot-pr), top=mejorProte();
    out.push([1,"Te faltó proteína",
      ayer+" llegaste a <b>"+unDec(pr)+" g</b> de "+S.prot+", te faltaron "+falta+" g."+
      (top?" <b>"+esc(top[0])+"</b>, "+esc(top[1])+": "+unDec(top[3])+" g de proteína por "+top[2]+" kcal.":"")]);
  }
  const faltoProte = S.prot>0 && pr<S.prot*0.85;
  if(peor&&faltoProte){
    const top=mejorProte(peor.n);
    const equiv=top?Math.round(top[3]/top[2]*peor.k):0;
    out.push([2,"Cambiá un alimento",
      "<b>"+esc(peor.n)+"</b>"+(peor.v>1?" ("+peor.v+" veces en el día)":"")+
      " te costó <b>"+Math.round(peor.k)+" kcal</b> y te dio "+unDec(peor.p)+" g de proteína."+
      (top?" Con esas mismas calorías, "+esc(top[0].toLowerCase())+" te habría dado "+equiv+" g.":"")]);
  }
  // 3. una comida que quedó muy por debajo
  let floja=null;
  idxDia().forEach(i=>{
    const arr=(d.items[i]||[]).filter(x=>x.ck);
    if(!arr.length)return;
    const kk=arr.reduce((a,x)=>a+x.k*(x.q||1),0), ref=refBase(i)[0];
    if(ref>0&&kk<ref*0.6&&(!floja||kk/ref<floja.r))floja={n:COMIDAS[i].n,k:kk,ref:ref,r:kk/ref};
  });
  if(floja)out.push([3,"Una comida quedó corta",
    "Tu "+esc(floja.n.toLowerCase())+" quedó en <b>"+Math.round(floja.k)+" kcal</b> de las "+Math.round(floja.ref)+
    " previstas. Comer de menos en una comida te deja con hambre en la siguiente."]);
  // 4. calorías del día
  if(S.kcal>0&&kc<S.kcal*0.82)
    out.push([4,"Comiste poco",
      ayer+" sumaste <b>"+Math.round(kc)+" kcal</b> de "+S.kcal+". Bajar comiendo muy poco te hace perder músculo junto con la grasa."]);
  else if(S.kcal>0&&kc>S.kcal*1.12)
    out.push([4,"Te pasaste del día",
      ayer+" sumaste <b>"+Math.round(kc)+" kcal</b> de "+S.kcal+". Un día no arruina nada, pero si se repite se nota."]);
  // 5. agua
  const liq=(d.agua||0)+mlBeb(d);
  if(S.meta>0&&liq<S.meta*0.75)
    out.push([5,"Tomá más agua",ayer+" llegaste a <b>"+liq+" ml</b> de "+S.meta+"."]);
  // 6. hace varios días que no entrena
  if((S.mods||{}).entreno!==false){
    const ks=Object.keys(S.dias||{}).sort().filter(x=>x<=verK());
    let sin=0;
    for(let i=ks.length-1;i>=0&&sin<9;i--){ if(S.dias[ks[i]].entreno)break; sin++; }
    if(sin>=3)out.push([6,"Hace "+sin+" días que no entrenás",
      "La proteína sin estímulo no construye nada. Aunque sea una rutina corta."]);
  }
  if(!(S.kcal>0))out.push([0,"Calculá tus metas",
    "Sin tus metas no te puedo decir si vas bien o te quedás corto. En Ajustes, <b>Calcular mis metas</b>: te pide peso, altura, edad y cuánto te movés, y sale en un minuto."]);
  out.sort((a,b)=>a[0]-b[0]);
  if(!out.length)out.push([9,"Vas bien",
    ayer+" cerraste en <b>"+Math.round(kc)+" kcal</b> y <b>"+unDec(pr)+" g</b> de proteína. Repetí el mismo esquema hoy."]);
  return out.slice(0,3);
}
// Ayuno real de una noche: de la última comida de ese día a la primera del siguiente.
function ayunoNoche(k){
  const d=S.dias[k]; if(!d)return null;
  let fin=null;
  Object.keys(d.items||{}).forEach(j=>{
    if((d.items[j]||[]).some(x=>x.ck)){
      const f=fechaHora(k,horaDe(d,+j)); if(f&&(!fin||f>fin))fin=f;}
  });
  if(d.batido&&(S.mods||{}).batido!==false){
    const ib=iBatido(), f=ib>=0?fechaHora(k,horaDe(d,ib)):null;
    if(f&&(!fin||f>fin))fin=f;
  }
  if(!fin)return null;
  const sig=new Date(dFecha(k)); sig.setDate(sig.getDate()+1);
  const ks=sig.getFullYear()+"-"+dosP(sig.getMonth()+1)+"-"+dosP(sig.getDate());
  const d2=S.dias[ks]; if(!d2)return null;
  let ini=null;
  Object.keys(d2.items||{}).forEach(j=>{
    if((d2.items[j]||[]).some(x=>x.ck)){
      const f=fechaHora(ks,horaDe(d2,+j)); if(f&&(!ini||f<ini))ini=f;}
  });
  if(!ini||ini<=fin)return null;
  return (ini-fin)/3600000;
}
function ayunoSemana(){
  const hoy=verK(), ks=Object.keys(S.dias||{}).filter(k=>k<hoy).sort().slice(-8);
  const hs=ks.map(ayunoNoche).filter(h=>h!==null&&h>2&&h<36);
  if(!hs.length)return null;
  return [hs.reduce((a,b)=>a+b,0)/hs.length, hs.length, Math.min(...hs), Math.max(...hs)];
}
const hhm=h=>Math.floor(h)+" h "+dosP(Math.round((h-Math.floor(h))*60));
function pintarAyunoSem(){
  const el=$("#ayuno-sem"); if(!el)return;
  const r=ayunoSemana();
  if(!r){el.classList.add("hide");return;}
  el.classList.remove("hide");
  el.innerHTML="En las últimas <b>"+r[1]+(r[1]===1?" noche":" noches")+"</b> ayunaste <b>"+hhm(r[0])+
    "</b> en promedio"+(r[1]>1?" (entre "+hhm(r[2])+" y "+hhm(r[3])+")":"")+
    ". Lo que cuenta es el promedio, no clavar 16 h todos los días.";
}
// Acomoda una comida a sus kcal y, si se puede, también a su proteína:
// sube lo que tiene proteína y baja lo que no, en vez de achicar todo por igual.
// Cuanto se puede subir un alimento sin que la comida deje de ser comible.
// Sin esto, acomodar llegaba a pedir un litro de leche para cerrar la proteína.
function topeQ(x){
  const g=grupoDe(x.n), m=medidaRef(x);
  const ml=/(\d+(?:[.,]\d+)?)\s*(ml|cc|l)\b/i.exec(m||"");
  if(ml){                                  // liquido: se mide en ml, no en gramos
    let base=parseFloat(ml[1].replace(",","."));
    if(/^l$/i.test(ml[2]))base*=1000;
    return base>0?Math.max(1,Math.min(2.5,600/base)):2;   // nunca mas de 600 ml de una cosa
  }
  let t = g===0?1.5 : g===2?3 : g===1?2 : g===3?2 : 1.5;
  const gr=gramosDe(m);
  if(gr&&g!==2){ const tope=(g===1?250:g===3?250:150); if(gr[0]>0)t=Math.min(t,tope/gr[0]); }
  return Math.max(1,t);
}
// Las mejores fuentes de proteína que puede sumar, segun su propia lista de permitidos
function enElMenu(){                      // lo que ya figura en el menú del plan: es lo que tiene en casa
  const set=new Set();
  (PLANES||[]).forEach(p=>(p.comidas||[]).forEach(c=>(c.o||[]).forEach(([,its])=>
    (its||[]).forEach(it=>set.add((it[0]||"").toLowerCase())))));
  return set;
}
function mejoresProte(i,n){
  const d=dia(), ya=new Set((d.items[i]||[]).map(x=>(x.n||"").toLowerCase()));
  const menu=enElMenu();
  return listaAlimentos()
    .filter(a=>a[2]>0&&a[3]>=8&&a[3]/a[2]*100>=11)
    .filter(a=>!ya.has(a[0].toLowerCase()))
    .filter(a=>((S.ev||{})[a[0]]||"ok")!=="x")
    .filter(a=>!/batido|proteína en polvo|suplemento/i.test(a[0]))
    .sort((a,b)=>{
      const ma=menu.has(a[0].toLowerCase())?0:1, mb=menu.has(b[0].toLowerCase())?0:1;
      return ma-mb || b[3]/b[2]-a[3]/a[2];      // primero lo del menú, despues lo mas proteico
    })
    .slice(0,n||3);
}
function acomodarComida(i){
  const d=dia(), arr=(d.items[i]||[]).filter(x=>x.k>0);
  if(!arr.length)return;
  const rk=refComida(i)[0], rp=refComida(i)[1];
  const ak=arr.reduce((a,x)=>a+x.k*(x.q||1),0);
  if(!(ak>0&&rk>0))return;
  const dens=x=>x.k>0?x.p/x.k*100:0;
  const prot=arr.filter(x=>dens(x)>=7), resto=arr.filter(x=>dens(x)<7);
  let fp=rk/ak, fr=fp;                                    // por defecto, un solo factor
  if(rp>0&&prot.length&&resto.length){
    const Kp=prot.reduce((a,x)=>a+x.k*(x.q||1),0), Pp=prot.reduce((a,x)=>a+x.p*(x.q||1),0);
    const Kr=resto.reduce((a,x)=>a+x.k*(x.q||1),0), Pr=resto.reduce((a,x)=>a+x.p*(x.q||1),0);
    const D=Kp*Pr-Pp*Kr;
    if(Math.abs(D)>1){
      let a=(rk*Pr-rp*Kr)/D, b=(rp*Kp-rk*Pp)/D;
      a=Math.min(4,Math.max(.25,a)); b=Math.min(3,Math.max(.15,b));
      // si con esos topes las kcal quedan cortas o pasadas, ajusta el resto
      if(Kr>0){
        const bb=(rk-Kp*a)/Kr;
        if(bb>=.15&&bb<=3) b=bb;
        else { b=Math.min(3,Math.max(.15,bb));
               const aa=(rk-Kr*b)/Kp; if(aa>=.25&&aa<=4) a=aa; }
      }
      fp=a; fr=b;
    }
  }
  const topados=[], qPrev=arr.map(x=>x.q||1);
  arr.forEach(x=>{
    const q0=x.q||1;
    let q=q0*(dens(x)>=7?fp:fr);
    const tq=topeQ(x);
    if(q>q0&&q>tq){ q=Math.max(q0,tq); topados.push(x.n); }   // no se infla mas alla de lo comible
    const g=gramosDe(medidaRef(x));
    if(g){ q=Math.max(5,Math.round(g[0]*q/5)*5)/g[0]; }
    else { q=Math.max(0.25,Math.round(q*4)/4); }
    x.q=Math.round(q*1000)/1000;
  });
  // si por los topes quedaron kcal libres, se reparte entre lo que todavia puede subir
  for(let v=0;v<3;v++){
    const falta=rk-arr.reduce((a,x)=>a+x.k*(x.q||1),0);
    if(falta<=20)break;
    const puede=arr.filter(x=>(x.q||1)<topeQ(x)-0.01&&x.k>0);
    if(!puede.length)break;
    const kp=puede.reduce((a,x)=>a+x.k*(x.q||1),0); if(kp<=0)break;
    const f=1+falta/kp;
    puede.forEach(x=>{
      let q=Math.min((x.q||1)*f,topeQ(x));
      const g=gramosDe(medidaRef(x));
      q=g?Math.max(5,Math.round(g[0]*q/5)*5)/g[0]:Math.max(0.25,Math.round(q*4)/4);
      x.q=Math.round(q*1000)/1000;
    });
  }
  // Red de seguridad: si el reparto dejo la comida mas lejos de la meta que antes,
  // se vuelve atras y se escala parejo solo por calorias.
  const err=()=>{
    const k=arr.reduce((a,x)=>a+x.k*(x.q||1),0), pp=arr.reduce((a,x)=>a+x.p*(x.q||1),0);
    return Math.abs(k-rk)/Math.max(1,rk)*2 + (rp>0?Math.abs(pp-rp)/rp:0);
  };
  const eNuevo=err();
  const qNuevo=arr.map(x=>x.q||1);
  arr.forEach((x,n)=>x.q=qPrev[n]);
  const ePrev=err();
  arr.forEach(x=>{                                   // candidato simple: todo por igual a kcal
    let q=(x.q||1)*(rk/ak), tq=topeQ(x), q0=x.q||1;
    if(q>q0&&q>tq)q=Math.max(q0,tq);
    const g=gramosDe(medidaRef(x));
    x.q=g?Math.max(5,Math.round(g[0]*q/5)*5)/g[0]:Math.max(0.25,Math.round(q*4)/4);
  });
  const eSimple=err(), qSimple=arr.map(x=>x.q||1);
  const mejor = (eNuevo<=eSimple&&eNuevo<=ePrev) ? qNuevo
              : (eSimple<=ePrev) ? qSimple : qPrev;
  arr.forEach((x,n)=>x.q=Math.round(mejor[n]*1000)/1000);
  d.topados=topados.length?topados:null;
  guardar(); pintarComidasHoy(); pintarEstado(); pintarEtapas();
}
const rk2=i=>refComida(i)[1];
function pintarSug(){
  const c=$("#c-sug"), t=$("#t-sug"); if(!c)return;
  const d=dia();
  const lista=(esHoy()&&!d.sugOff)?sugerencias():[];
  const hay=lista.length>0;
  c.classList.toggle("hide",!hay); t.classList.toggle("hide",!hay);
  if(!hay)return;
  c.innerHTML=lista.map(x=>'<div class="sug"><b>'+esc(x[1])+'</b><p>'+x[2]+'</p></div>').join("")+
    '<button class="sug-ok" id="b-sug-ok">Entendido</button>';
  $("#b-sug-ok").onclick=()=>{dia().sugOff=true;guardar();pintarSug();};
}

// ====== BUSCAR ALIMENTOS ======
// busca palabra por palabra, sin acentos, y mira tambien las etiquetas ocultas (a[5]):
// asi "galleta salada" o "galleta con semillas" encuentran la galleta de campaña.
const sinAc=t=>(t||"").normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase();
const VACIAS=/^(de|del|la|el|los|las|con|sin|y|o|a|al|un|una|para|mi|mis|que)$/;
function enNombre(a,q){                 // para ordenar: el nombre pesa mas que la etiqueta
  const nm=sinAc(a[0]);
  return sinAc(q).split(/[^a-z0-9ñ]+/).filter(p=>p&&!VACIAS.test(p)).every(p=>nm.includes(p))?0:1;
}
function coincide(a,q){
  if(!q)return true;
  const txt=sinAc(a[0]+" "+(a[5]||""));
  const pal=sinAc(q).split(/[^a-z0-9ñ]+/).filter(p=>p&&!VACIAS.test(p));
  if(!pal.length)return true;
  return pal.every(p=>txt.includes(p));
}

// ====== TABLA DE ALIMENTOS (para mirar qué tengo en casa) ======
let TA_ORD="prot";
function pintarTabla(){
  const cont=$("#tabla-alim"); if(!cont)return;
  const bus=$("#ta-bus"), q=bus?bus.value.trim():"";
  const dens=a=>(a[2]>0? a[3]/a[2]*100 : 0);
  let r=listaAlimentos().filter(a=>coincide(a,q));
  if(q)r=r.slice().sort((a,b)=>enNombre(a,q)-enNombre(b,q));
  if(TA_ORD==="prot") r=r.slice().sort((a,b)=>dens(b)-dens(a));
  else if(TA_ORD==="poco") r=r.slice().sort((a,b)=>a[2]-b[2]);
  const total=r.length, TOPE=150, cortada=total>TOPE;
  r=r.slice(0,TOPE);
  $("#ta-cuenta").textContent = cortada
    ? "Mostrando "+TOPE+" de "+total+" alimentos. Buscá para encontrar el resto."
    : total+(total===1?" alimento":" alimentos");
  cont.innerHTML=r.map(a=>{
    const dd=dens(a);
    const cl = dd>=12?"alta" : dd>=7?"media" : "";
    return '<div class="ta"><div class="n"><b>'+esc(a[0])+'</b><small>'+esc(a[1])+'</small></div>'+
      '<div class="v"><span>'+a[2]+'</span><small>kcal</small></div>'+
      '<div class="v"><span>'+unDec(a[3])+'</span><small>prot</small></div>'+
      '<i class="dp '+cl+'">'+unDec(dd)+'</i></div>';
  }).join("");
}

// ====== ASISTENTE DE LA PRIMERA VEZ ======
const NOCOME=[["lactosa","No me cae bien la lactosa","leche, yogur, quesos blandos"],
  ["vegetariano","Soy vegetariano","sin carne ni pescado"],
  ["vegano","Soy vegano","tampoco huevo ni lácteos"],
  ["carneroja","No como carne roja",""],
  ["pescado","No como pescado",""],
  ["cerdo","No como cerdo ni fiambres",""],
  ["huevo","No como huevo",""],
  ["gluten","No como gluten","pan, fideos, galletitas"]];
const CONDIC=[["diabetes","Diabetes"],["celiaquia","Celiaquía diagnosticada"],
  ["renal","Problema de riñón"],["embarazo","Embarazo o lactancia"]];
let W={}, WP=0;
const WPASOS=6;

function aplicarRestric(r){
  S.ev=S.ev||{};
  const marcar=(re,est)=>evLista().forEach(it=>{ if(re.test(it[1].toLowerCase()))S.ev[it[1]]=est; });
  // los fermentables: solo se sacan si hay hinchazón
  marcar(/cebolla|\bajo\b|manzana|\bpera\b|pasas|lenteja|garbanzo|poroto|repollo|coliflor|br[oó]coli|\bmiel\b/, r.hincha?"x":"ok");
  if(r.lactosa)     marcar(/leche|yogur|queso|ricota|muzzarella|dulce de leche|helado|flan/,"x");
  if(r.vegetariano||r.vegano) marcar(/\bcarne|\bpollo|\bcerdo|pescado|at[uú]n|jam[oó]n|chorizo|milanesa|merluza|ternera|\bbife/,"x");
  if(r.vegano)      marcar(/leche|yogur|queso|ricota|muzzarella|huevo|miel/,"x");
  if(r.gluten)      marcar(/pan|galletita|tostada|fideo|factura|bizcocho|empanada|pizza|avena/,"x");
  if(r.pescado)     marcar(/pescado|at[uú]n|merluza/,"x");
  if(r.huevo)       marcar(/huevo/,"x");
  if(r.cerdo)       marcar(/\bcerdo|jam[oó]n|chorizo|panceta|morcilla/,"x");
  if(r.carneroja)   marcar(/carne vacuna|ternera|asado|\bbife|nalga|cuadril|milanesa/,"x");
}
function wGuardar(){
  const r=W.no||{}, cond=W.cond||{};
  const hayCond=CONDIC.some(c=>cond[c[0]]);
  S.nombre=(W.nombre||"").trim()||"Yo";
  S.sexo=W.sexo||"h";
  S.calc={sexo:S.sexo,edad:W.edad,altura:W.altura,peso:W.peso,trab:W.trab||0,
          dias:W.dias||3,mins:W.mins||60,tipo:W.tipo||0,obj:W.obj||0};
  if(W.peso>0){
    const hoy=hoyK();
    if(!S.pesos.some(x=>x.f===hoy&&x.kg!==undefined))S.pesos.push({f:hoy,kg:W.peso});
    S.peso=W.peso;
  }
  const c=calcular(S.calc);
  S.kcal=c.kcal; S.prot=c.prot; S.meta=c.agua;
  S.mods=S.mods||{}; S.mods.entreno=true;
  S.restric=r; S.condic=cond; S.hincha=!!r.hincha;
  aplicarRestric(r);
  const libre = r.vegetariano||r.vegano||r.gluten||hayCond;
  usarPlan(libre?"libre":"mario", true);
  if(!S.inicio)S.inicio=hoyK();
  S.visto=true; guardar();
}
function wPaso(i){
  const b=(id,txt,sub,on)=>'<button class="wop'+(on?" on":"")+'" data-w="'+id+'">'+esc(txt)+
    (sub?'<small>'+esc(sub)+'</small>':'')+'</button>';
  const campo=(id,eti,val,ph,extra)=>'<label class="wc">'+eti+
    '<input id="'+id+'" type="'+(extra==="texto"?"text":"number")+'" inputmode="'+
    (extra==="texto"?"text":"decimal")+'" value="'+(val!==undefined&&val!==""?val:"")+
    '" placeholder="'+(ph||"")+'"></label>';
  if(i===0) return {t:"¿Cómo te llamás?",
    s:"Para que la app te hable a vos. Podés poner un apodo.",
    h:campo("w-nombre","Nombre",W.nombre,"Mario","texto")+
      '<div class="wfila" style="margin-top:12px">'+b("sexo:h","Hombre","",W.sexo!=="m")+b("sexo:m","Mujer","",W.sexo==="m")+'</div>'+
      '<div class="wfila" style="margin-top:12px">'+campo("w-edad","Edad",W.edad,"45")+
        campo("w-altura","Altura (cm)",W.altura,"175")+campo("w-peso","Peso (kg)",W.peso,"92.2")+'</div>'};
  if(i===1) return {t:"¿Cómo es tu día?",
    s:"Sin contar el gimnasio: cómo te movés en el trabajo y en casa.",
    h:TRABAJO.map((t,j)=>b("trab:"+j,t[0],"",(W.trab||0)===j)).join("")};
  if(i===2) return {t:"¿Cuánto entrenás?",
    s:"Si todavía no entrenás, poné 0 días y seguí.",
    h:'<div class="wfila">'+campo("w-dias","Días por semana",W.dias,"4")+campo("w-mins","Minutos por vez",W.mins,"60")+'</div>'+
      '<p class="wsub">¿Qué hacés?</p>'+TIPOENT.map((t,j)=>b("tipo:"+j,t[0],"",(W.tipo||0)===j)).join("")};
  if(i===3) return {t:"¿Qué buscás?",
    s:"De esto sale cuántas calorías y cuánta proteína te tocan por día.",
    h:OBJET.map((t,j)=>b("obj:"+j,t[0],
        j===0?"Déficit moderado, sin pasar hambre":(j===1?"Las calorías que gastás":"Un poco por encima"),
        (W.obj||0)===j)).join("")};
  if(i===4) return {t:"¿Hay algo que no comas?",
    s:"Tocá todo lo que corresponda. Si comés de todo, seguí de largo.",
    h:NOCOME.map(x=>b("no:"+x[0],x[1],x[2],(W.no||{})[x[0]])).join("")+
      '<p class="wsub">¿Alguna de estas condiciones?</p>'+
      CONDIC.map(x=>b("cond:"+x[0],x[1],"",(W.cond||{})[x[0]])).join("")+
      (CONDIC.some(c=>(W.cond||{})[c[0]])
        ? '<p class="wavi">Con esa condición el plan te lo tiene que armar tu médico o tu nutricionista. La app te va a servir igual para registrar lo que comés, el agua y el peso, pero no te va a sugerir un menú.</p>' : '')};
  return {t:"¿Te hinchás después de comer?",
    s:"Si te pasa seguido, la app te arma una prueba para encontrar qué alimento te cae mal.",
    h:[["si","Sí, bastante seguido","Arranca la prueba de alimentos"],
       ["aveces","A veces","Sin prueba por ahora"],
       ["no","No, para nada",""]].map(x=>b("hincha:"+x[0],x[1],x[2],(W.no||{}).hinchaOp===x[0])).join("")};
}
function pintarWiz(){
  const w=$("#wiz"); if(!w)return;
  const p=wPaso(WP);
  $("#wiz-barra").innerHTML=Array.from({length:WPASOS},(_,i)=>
    '<i class="'+(i<WP?"ya":(i===WP?"act":""))+'"></i>').join("");
  $("#wiz-paso").textContent="Paso "+(WP+1)+" de "+WPASOS;
  $("#wiz-tit").textContent=p.t;
  $("#wiz-sub").textContent=p.s;
  $("#wiz-cuerpo").innerHTML=p.h;
  $("#wiz-atras").classList.toggle("oculto",WP===0);
  $("#wiz-sig").textContent = WP===WPASOS-1 ? "Calcular mis metas" : "Siguiente";
}
function wLeer(){
  const v=id=>{const e=$(id); return e?e.value:undefined;};
  const num=id=>{const x=parseFloat((v(id)||"").replace(",",".")); return isNaN(x)?undefined:x;};
  if(WP===0){W.nombre=v("#w-nombre");W.edad=num("#w-edad");W.altura=num("#w-altura");W.peso=num("#w-peso");}
  if(WP===2){W.dias=num("#w-dias");W.mins=num("#w-mins");}
}
function wResultado(){
  const c=calcular(S.calc), cond=W.cond||{}, hayCond=CONDIC.some(x=>cond[x[0]]);
  const r=W.no||{}, saca=NOCOME.filter(x=>r[x[0]]).map(x=>x[1].toLowerCase());
  const w=$("#wiz");
  $("#wiz-barra").innerHTML=Array.from({length:WPASOS},()=>'<i class="ya"></i>').join("");
  $("#wiz-paso").textContent="Listo";
  $("#wiz-tit").textContent="Tus números, "+esc(S.nombre);
  $("#wiz-sub").textContent="Salen de tu peso, tu altura, tu edad y lo que te movés. Los podés cambiar cuando quieras en Ajustes.";
  $("#wiz-cuerpo").innerHTML=
    '<div class="wres"><div class="wr"><b>'+c.kcal+'</b><span>kcal por día</span></div>'+
    '<div class="wr"><b>'+c.prot+' g</b><span>de proteína</span></div>'+
    '<div class="wr"><b>'+(c.agua/1000).toFixed(1).replace(".",",")+' L</b><span>de agua</span></div></div>'+
    '<p class="wdet">Gastás alrededor de <b>'+c.tdee+' kcal</b> por día contando lo que entrenás.</p>'+
    (saca.length?'<p class="wdet">Saqué de tus listas: <b>'+esc(saca.join(", "))+'</b>.</p>':'')+
    (r.hincha?'<p class="wdet">Te dejé armada la prueba de alimentos en la pestaña <b>Evitar</b>: nueve alimentos fuera por dos semanas.</p>':'')+
    (hayCond?'<p class="wavi">Por lo que marcaste, estos números son solo de referencia. Mostráselos a tu médico o a tu nutricionista antes de seguirlos.</p>':'');
  $("#wiz-atras").classList.add("oculto");
  $("#wiz-sig").textContent="Empezar";
  $("#wiz-saltar").classList.add("oculto");
  w.dataset.fin="1";
}
function abrirWiz(){
  W={sexo:"h",trab:0,dias:4,mins:60,tipo:0,obj:0,no:{},cond:{}}; WP=0;
  const w=$("#wiz"); delete w.dataset.fin;
  $("#wiz-saltar").classList.remove("oculto");
  w.classList.remove("hide"); w.scrollTop=0; pintarWiz();
}

function pintar(){
  [pintarNav,pintarEstado,pintarEtapas,pintarAgua,pintarCafe,pintarChecks,pintarComidasHoy,pintarPeso,pintarEvitar,pintarSug,pintarGuia,pintarAyunoSem]
    .forEach(f=>{try{f();}catch(e){console.error("fallo en "+f.name,e);}});
}

// --- eventos ---
$$("nav.tabs button").forEach(b=>b.onclick=()=>{
  $$("nav.tabs button").forEach(x=>x.classList.toggle("on",x===b));
  ["hoy","comidas","evitar","peso","ajustes"].forEach(v=>$("#v-"+v).classList.toggle("hide",v!==b.dataset.v));
  const enHoy=b.dataset.v==="hoy";
  $(".nav-dia").classList.toggle("hide",!enHoy);
  if(!enHoy)$("#b-hoy").classList.add("hide"); else pintarNav();
  if(b.dataset.v==="peso")pintarSemana();
  window.scrollTo(0,0);
});
const agua=n=>{const d=dia();d.agua=Math.max(0,d.agua+n);guardar();pintarAgua();};
$("#vasos").onclick=e=>{                       // tocar el vaso n deja el agua en n vasos
  const v=e.target.closest("[data-vaso]"); if(!v)return;
  const n=+v.dataset.vaso+1, d=dia();
  d.agua=(d.agua===n*250)?(n-1)*250:n*250;     // si ya estaba justo ahi, lo vacia
  guardar(); pintarAgua(); pintarEstado();
};
$("#b-agua250").onclick=()=>agua(250);
$("#b-agua-bot").onclick=()=>agua(S.botella);
$("#b-agua-libre").onclick=()=>{const v=parseInt($("#agua-libre").value,10);if(v>0){agua(v);$("#agua-libre").value="";}};
$("#c-beb").onclick=ev=>{
  const b=ev.target.closest("button[data-beb]"); if(!b)return;
  const d=dia(), k=b.dataset.beb, p=+b.dataset.d;
  d[k]=Math.max(0,(d[k]||0)+p);
  if(k!=="dulce"){ if((d.dulce||0)>totalBeb(d))d.dulce=totalBeb(d); }
  else { d.dulce=Math.min(d.dulce,totalBeb(d)); }
  guardar(); pintarCafe(); pintarAgua();
};
function plegable(bt,caja){
  const b=$(bt), c=$(caja); if(!b||!c)return;
  b.onclick=()=>{const ab=c.classList.toggle("hide")===false;
    b.classList.toggle("on",ab); if(ab)setTimeout(()=>c.scrollIntoView({block:"nearest",behavior:"smooth"}),60);};
}
plegable("#b-agua-abrir","#agua-reg");
plegable("#b-beb-abrir","#beb-reg");
$("#b-beb-ml").onclick=()=>{
  const w=document.createElement("div"); w.className="hoja";
  const fila=(k,n)=>'<label style="display:flex;align-items:center;gap:10px;margin:9px 0">'+
    '<span style="flex:1;font-size:16px">'+n+'</span>'+
    '<input data-ml="'+k+'" type="number" inputmode="numeric" step="10" min="0" value="'+mlDe(k)+
    '" style="width:110px;text-align:right"><span style="color:var(--muted)">ml</span></label>';
  w.innerHTML='<div class="pan" style="max-height:none">'+
    '<div style="font-weight:800;font-size:18px;padding:4px 2px 2px">Mililitros por taza</div>'+
    '<p class="resu" style="margin:0 0 6px">Cuánto líquido tiene cada una. Se usa para sumarlas al agua del día.</p>'+
    fila("cafe","Café")+fila("te","Té")+fila("mate","Mate")+fila("jugo","Jugo light")+
    '<div class="btns" style="margin-top:12px"><button class="btn gris" style="flex:1" data-no>Cancelar</button>'+
    '<button class="btn" style="flex:1" data-si>Guardar</button></div></div>';
  montarHoja(w);
  w.onclick=ev=>{
    if(ev.target===w||ev.target.closest("[data-no]")){cerrarHoja(w);return;}
    if(ev.target.closest("[data-si]")){
      S.ml=S.ml||{};
      w.querySelectorAll("[data-ml]").forEach(i=>{const v=parseInt(i.value,10);
        if(v>=0&&v<3000)S.ml[i.dataset.ml]=v;});
      guardar(); pintarCafe(); pintarAgua(); cerrarHoja(w);
    }
  };
};
$("#b-agua-menos").onclick=()=>agua(-250);
[["#k-creatina","creatina"],["#k-batido","batido"],["#k-entreno","entreno"]].forEach(([s,k])=>
  $(s).onclick=ev=>{
    if(k==="batido"&&ev.target.closest("#k-batido-h")){const ib=iBatido();if(ib>=0)hojaHora(ib);return;}
    const d=dia();d[k]=!d[k];
    if(k==="batido"){ if(d[k])marcarComido(iBatido()); else recalcularUltima(); }
    guardar();pintarChecks();pintarComidasHoy();pintarEstado();pintarEtapas();});
$("#comidas-hoy").onclick=e=>{
  const d=dia();
  const op=e.target.closest("button[data-o]");
  if(op){const i=+op.dataset.c;
    if(d.com[i]===op.dataset.o){d.com[i]="";d.items[i]=(d.items[i]||[]).filter(x=>x.ex);}
    else{d.com[i]=op.dataset.o;semilla(i,op.dataset.o);}
    ABIERTA=i;
    guardar();pintarComidasHoy();return;}
  const sp=e.target.closest("[data-sum]");
  if(sp){
    const [si,nom]=sp.dataset.sum.split("|");
    const a=listaAlimentos().find(z=>z[0]===nom);
    if(a){
      const dd=dia(); dd.items[si]=dd.items[si]||[];
      dd.items[si].push({n:a[0],m:a[1],k:a[2],p:a[3],q:1,ck:false});
      guardar(); acomodarComida(+si);
    }
    return;
  }
  const ac=e.target.closest("[data-acomodar]");
  if(ac){
    const i=+ac.dataset.acomodar, arr=d.items[i]||[];
    const ak=armado(i)[0], rk=refComida(i)[0];
    acomodarComida(i);
    return;
  }
  const tk=e.target.closest("button[data-tick]");
  if(tk){const [i,j]=tk.dataset.tick.split("_").map(Number);
    const x=d.items[i][j]; x.ck=!x.ck;
    if(x.ck)marcarComido(i); else olvidarComida(i);
    guardar(); pintarComidasHoy(); pintarEstado(); pintarEtapas(); return;}
  const sa=e.target.closest("button[data-saca]");
  if(sa){const [i,j]=sa.dataset.saca.split("_").map(Number);
    d.items[i].splice(j,1); guardar(); pintarComidasHoy(); return;}
  const hr=e.target.closest("button[data-hora]");
  if(hr){hojaHora(+hr.dataset.hora);return;}
  const ct=e.target.closest("button[data-cant]");
  if(ct){const [i,j]=ct.dataset.cant.split("_").map(Number); hojaCantidad(i,j); return;}
  const td=e.target.closest("button[data-todos]");
  if(td){const i=+td.dataset.todos, arr=d.items[i]||[];
    const faltan=arr.some(x=>!x.ck);
    arr.forEach(x=>x.ck=faltan);
    if(faltan)marcarComido(i); else olvidarComida(i);
    guardar(); pintarComidasHoy(); pintarEstado(); pintarEtapas(); return;}
  if(e.target.closest("[data-pista]")){S.pista=1;guardar();pintarComidasHoy();return;}
  const ms=e.target.closest("button[data-mas]");
  if(ms){abrirHoja(+ms.dataset.mas);return;}
  if(e.target.closest("button"))return;            // cualquier otro boton: no toca el acordeon
  const bl=e.target.closest(".bloq");
  if(bl){
    const i=+bl.dataset.bloq;
    ABIERTA=(ABIERTA===i)?-1:i;
    pintarComidasHoy();
    if(ABIERTA===i)requestAnimationFrame(()=>{
      const el=document.querySelector('.bloq[data-bloq="'+i+'"]');
      if(el){const r=el.getBoundingClientRect();
        if(r.top<56||r.bottom>innerHeight)el.scrollIntoView({block:"start",behavior:"smooth"});}
    });
  }
};
const gramosDe=m=>{const r=/(\d+(?:[.,]\d+)?)\s*(g|ml)\b/i.exec(m||"");return r?[parseFloat(r[1].replace(",",".")),r[2]]:null;};
// --- contar en unidades de verdad (4 galletitas, 2 fetas) y no en porciones ---
const FRAC={"½":0.5,"¼":0.25,"¾":0.75};
const SING={unidades:"unidad",fetas:"feta",rebanadas:"rebanada",cdas:"cda",cditas:"cdita",
  cucharadas:"cucharada",cucharaditas:"cucharadita",vasos:"vaso",tazas:"taza",puños:"puño",
  porciones:"porción",bochas:"bocha",latas:"lata",copas:"copa",potes:"pote",palmas:"palma",
  barritas:"barrita",platos:"plato",galletitas:"galletita",scoops:"scoop",medianas:"mediana",
  medianos:"mediano",grandes:"grande",chicas:"chica",chicos:"chico",enteras:"entera",enteros:"entero"};
const PLUR={}; for(const k in SING)PLUR[SING[k]]=k;
const unidadDe=m=>{
  const r=/^\s*(\d+(?:[.,]\d+)?|½|¼|¾)\s*([a-záéíóúüñ]+)/i.exec(m||"");
  if(!r)return null;
  const v=(FRAC[r[1]]!==undefined)?FRAC[r[1]]:parseFloat(r[1].replace(",","."));
  const pal=r[2].toLowerCase();
  if(!(v>0)||/^(g|mg|kg|ml|l|cc|lt|kcal)$/.test(pal))return null;
  return [v,pal];
};
function cantTxt(n,pal){
  const uno=Math.abs(n-1)<0.001;
  const nom=uno?(SING[pal]||pal):(PLUR[pal]||(/s$/.test(pal)?pal:pal+"s"));
  let num;
  if(Math.abs(n-0.5)<0.001)return "½ "+(SING[pal]||pal);
  if(Math.abs(n-0.25)<0.001)return "¼ "+(SING[pal]||pal);
  num=(Math.round(n*100)/100).toString().replace(".",",");
  return num+" "+nom;
}
// --- en qué orden conviene comer: proteína y grasas, verduras, carbohidratos, fruta ---
function icoComida(nom){
  const t=(nom||"").toLowerCase();
  if(/almuerzo/.test(t))return "plato";
  if(/merienda/.test(t))return "galleta";
  if(/cena/.test(t))return "cena";
  if(/picoteo/.test(t))return "manzana";
  if(/batido/.test(t))return "vaso";
  if(/licuado/.test(t))return "jugo";
  if(/desayuno/.test(t))return "taza";
  return "plato";
}
const GRUPOS=[["",""],
  ["Proteína y grasas","var(--teal)"],
  ["Verduras","#3E8E5A"],
  ["Carbohidratos","#C98A2B"],
  ["Fruta y dulce","#B25B8E"]];
function grupoDe(nombre){
  const t=(nombre||"").toLowerCase()
    .replace(/sin az[uú]car/g,"").replace(/al agua/g,"").replace(/de agua/g,"");
  // bebidas: solo si el nombre EMPIEZA con la bebida (si no, "tomate" cae en mate)
  if(/c[aá]psula/.test(t))return 0;
  if(/^(agua|caf[eé]|t[eé]|mate|jugo|refresco|licuado|vino|cerveza|infusi[oó]n|bebida|daiquiri|mojito|caipiri[ñn]a|pi[ñn]a colada|cleric[oó]|espumante|champ[aá]n|sidra|fernet|gin tonic|whisky|limonada|trago|c[oó]ctel)([ ,]|$)/.test(t))return 0;
  if(/dulce de leche|chocolate|helado|alfajor|mermelada|miel|az[uú]car|torta|factura|bizcocho|galletita dulce|postre|flan|brownie|marquise|selva negra|pastafrola|masitas/.test(t))return 4;
  if(/manzana|banana|pera|naranja|mandarina|frutilla|anan[aá]|durazno|uva|pasas|kiwi|mel[oó]n|sand[ií]a|ciruela|higo|fruta/.test(t))return 4;
  if(/ensalada|lechuga|tomate|pepino|zapallito|zucchini|zanahoria|zapallo|calabaza|verdura|br[oó]coli|coliflor|repollo|espinaca|acelga|cebolla|aj[ií]|morr[oó]n|apio|champi|berenjena|chaucha|remolacha|palmito|pickles/.test(t))return 2;
  if(/pan|arroz|fideo|papa|boniato|mandioca|polenta|galleta|tostada|avena|cereal|quinoa|choclo|pizza|empanada|tarta|pur[eé]/.test(t))return 3;
  if(/pollo|carne|cerdo|pescado|merluza|at[uú]n|huevo|jam[oó]n|prote[ií]na|batido|yogur|queso|ricota|leche|milanesa|hamburguesa|chorizo|salchicha|lomo|peceto|bife|pavo|cordero|lenteja|garbanzo|poroto|soja|mondongo|h[ií]gado|morcilla|ternera|vacun|nalga|cuadril|asado|costilla|pechuga|pescader|salm[oó]n|surub[ií]|corvina|brotola|calamar|camar[oó]n/.test(t))return 1;
  if(/aceite|palta|aceituna|fruto seco|man[ií]|almendra|nuez|nueces|semilla|mayonesa|manteca/.test(t))return 1;
  return 3;
}
function medidaRef(x){
  if(gramosDe(x.m))return x.m;
  const nn=(x.n||"").toLowerCase();
  const a=listaAlimentos().find(z=>z[0].toLowerCase()===nn);
  return (a&&gramosDe(a[1]))?a[1]:x.m;
}
function medidaAjustada(x){
  const q=x.q||1; if(Math.abs(q-1)<0.01)return x.m;
  const mref=medidaRef(x);
  const u=unidadDe(mref), g=gramosDe(mref);
  if(u){
    const nu=u[0]*q, redondo=Math.abs(nu*2-Math.round(nu*2))<0.02;   // entero o medio
    if(g&&!redondo)return Math.round(g[0]*q)+" "+g[1];               // 110 g, no 0,73 palmas
    return cantTxt(nu,u[1])+(g?" ("+Math.round(g[0]*q)+" "+g[1]+")":"");
  }
  const nq=(Math.round(q*100)/100).toString().replace(".",",");
  return g ? Math.round(g[0]*q)+" "+g[1] : x.m+" ×"+nq;
}
function hojaCantidad(i,j){
  const d=dia(), x=d.items[i][j]; if(!x)return;
  const mref=medidaRef(x);
  const g=gramosDe(mref), u=unidadDe(mref);
  let q=x.q||1, modoG=false;
  let nu=u?Math.max(1,Math.round(u[0]*q*100)/100):0;
  if(u)q=nu/u[0];
  const w=document.createElement("div"); w.className="hoja";
  w.innerHTML='<div class="pan" style="max-height:none">'+
    '<div style="font-weight:800;font-size:18px;padding:4px 2px 2px">'+esc(x.n)+'</div>'+
    '<p class="resu" style="margin:0 0 10px">'+
      (u?'¿Cuántas te comiste? La referencia del plan es '+esc(mref)+'.'
        :'Porción de referencia: '+esc(mref))+'</p>'+
    '<div class="cant"><button data-m>−</button><div class="v"><span id="q-v"></span><small id="q-s"></small></div><button data-p>+</button></div>'+
    (g?'<label style="font-size:13.5px;color:var(--muted)">O poné los '+(g[1]==="g"?"gramos":"mililitros")+' reales<br>'+
        '<input id="q-g" type="number" inputmode="decimal" step="1" placeholder="'+g[0]+'" style="width:100%;margin-top:4px"></label>':'')+
    '<div class="btns" style="margin-top:14px"><button class="btn gris" style="flex:1" data-no>Cancelar</button>'+
    '<button class="btn" style="flex:1" data-si>Guardar</button></div></div>';
  montarHoja(w);
  const vv=w.querySelector("#q-v"), vs=w.querySelector("#q-s"), gi=w.querySelector("#q-g");
  function pinta(){
    if(u&&!modoG)      vv.textContent=cantTxt(nu,u[1]);
    else if(g)         vv.textContent=Math.round(g[0]*q)+" "+g[1];
    else               vv.textContent="×"+(Math.round(q*100)/100).toString().replace(".",",");
    let t=Math.round(x.k*q)+" kcal · "+unDec(x.p*q)+" g de proteína";
    if(u&&g&&!modoG)t=Math.round(g[0]*q)+" "+g[1]+" · "+t;
    vs.textContent=t;
  }
  pinta();
  w.onclick=ev=>{
    if(ev.target===w||ev.target.closest("[data-no]")){cerrarHoja(w);return;}
    const m=ev.target.closest("[data-m]"), p=ev.target.closest("[data-p]");
    if(m||p){
      const d2=m?-1:1;
      if(u){const paso=(nu<=1&&m)?0.5:1; nu=Math.max(0.5,Math.round((nu+d2*paso)*100)/100); q=nu/u[0];}
      else {q=Math.max(0.25,Math.round((q+d2*0.25)*100)/100);}
      modoG=false; if(gi)gi.value=""; pinta(); return;
    }
    if(ev.target.closest("[data-si]")){x.q=q;guardar();pintarComidasHoy();cerrarHoja(w);}
  };
  if(gi)gi.oninput=()=>{const v=parseFloat(gi.value);
    if(v>0){q=Math.round(v/g[0]*1000)/1000;modoG=true;if(u)nu=Math.round(u[0]*q*100)/100;pinta();}};
}
function hojaHora(i){
  const d=dia(), c=COMIDAS[i], actual=(d.hora&&d.hora[i])||c.h;
  const w=document.createElement("div"); w.className="hoja";
  w.innerHTML='<div class="pan" style="max-height:none">'+
    '<div style="font-weight:800;font-size:18px;padding:4px 2px 2px">¿A qué hora?</div>'+
    '<p class="resu" style="margin:0 0 10px"><b>'+esc(c.n)+'</b>'+(c.h?' · prevista a las '+esc(c.h):'')+
      '. Poné la hora real si fue a otra.</p>'+
    '<input id="hh" type="time" value="'+esc(actual)+'" style="font-size:20px;text-align:center">'+
    '<div class="btns" style="margin-top:12px"><button class="btn gris" style="flex:1" data-no>Cancelar</button>'+
    '<button class="btn" style="flex:1" data-si>Guardar</button></div>'+
    '<div class="btns" style="margin-top:9px"><button class="btn gris" style="flex:1;color:var(--teal);border-color:var(--teal)" data-ult>Guardar y marcar como última comida</button></div>'+
    (d.hora&&d.hora[i]?'<div class="cerrar" data-reset>Volver a la hora prevista</div>':'')+
    '</div>';
  montarHoja(w);
  const inp=w.querySelector("#hh");
  const grabar=(tambienUltima)=>{
    const v=inp.value; if(!v)return;
    d.hora=d.hora||{}; d.hora[i]=v;
    d.horaM=d.horaM||{}; d.horaM[i]=true;
    if(tambienUltima){
      const n=new Date(), [hh,mm]=v.split(":").map(Number);
      const f=new Date(n.getFullYear(),n.getMonth(),n.getDate(),hh,mm,0);
      S.ultima=f.toISOString(); S.ultimaM=true; sincroEdit();
    }
    if(!tambienUltima)recalcularUltima();
    guardar(); pintarComidasHoy(); pintarChecks(); pintarEstado(); pintarEtapas(); cerrarHoja(w);
  };
  w.onclick=ev=>{
    if(ev.target===w||ev.target.closest("[data-no]")){cerrarHoja(w);return;}
    if(ev.target.closest("[data-reset]")){delete d.hora[i];if(d.horaM)delete d.horaM[i];
      recalcularUltima();guardar();pintarComidasHoy();pintarChecks();pintarEstado();pintarEtapas();cerrarHoja(w);return;}
    if(ev.target.closest("[data-ult]")){grabar(true);return;}
    if(ev.target.closest("[data-si]")){grabar(false);}
  };
}
const TRABAJO=[["Sentado casi todo el día",1.25],
               ["De pie o caminando bastante",1.40],
               ["Trabajo físico pesado",1.60]];
const TIPOENT=[["Pesas o fuerza",5.0],["Cardio (correr, zumba, bici)",7.0],["Las dos cosas",6.0]];
const OBJET=[["Bajar grasa",-0.20,1.8],["Mantenerme",0,1.6],["Ganar músculo",0.10,1.8]];
function calcular(p){
  const bmr = 10*p.peso + 6.25*p.altura - 5*p.edad + (p.sexo==="h"?5:-161);
  const base = bmr*TRABAJO[p.trab][1];
  const porSesion = (TIPOENT[p.tipo][1]-1)*p.peso*(p.mins/60);
  const entDia = porSesion*p.dias/7;
  const tdee = base + entDia;
  const o = OBJET[p.obj];
  let kcal = tdee*(1+o[1]);
  if(o[1]<0) kcal = Math.max(tdee-750, Math.min(tdee-400, kcal));
  return { bmr:Math.round(bmr), base:Math.round(base), sesion:Math.round(porSesion),
           entDia:Math.round(entDia), tdee:Math.round(tdee),
           kcal:Math.round(kcal/10)*10,
           prot:Math.round(p.peso*o[2]/5)*5,
           agua:Math.round(p.peso/7*250/100)*100 };
}
function hojaCalc(){
  const c=S.calc||{}, ult=S.pesos.filter(x=>x.kg!==undefined).sort((a,b)=>a.f<b.f?1:-1)[0];
  const w=document.createElement("div"); w.className="hoja";
  const campo=(id,eti,val,extra)=>'<label style="flex:1;font-size:13.5px;color:var(--muted)">'+eti+
    '<br><input id="'+id+'" type="number" inputmode="numeric" value="'+(val||"")+'" '+(extra||"")+
    ' style="width:100%;margin-top:4px"></label>';
  w.innerHTML='<div class="pan"><div style="overflow:auto;flex:1;min-height:0">'+
    '<div style="font-weight:800;font-size:18px;padding:4px 2px 2px">Calcular mis metas</div>'+
    '<p class="resu" style="margin:0 0 12px">Con esto sale una estimación de cuánto gastás por día y cuánto conviene que comas.</p>'+
    '<div style="font-size:13.5px;color:var(--muted)">Sexo</div>'+
    '<div class="btns" style="margin:4px 0 12px">'+
      '<button class="btn gris sx" data-sx="h" style="flex:1">Hombre</button>'+
      '<button class="btn gris sx" data-sx="m" style="flex:1">Mujer</button></div>'+
    '<div class="pin">'+campo("c-edad","Edad (años)",c.edad,'min="14" max="100"')+
      campo("c-alt","Altura (cm)",c.altura,'min="120" max="220"')+'</div>'+
    '<div class="pin" style="margin-top:10px">'+campo("c-peso","Peso (kg)",c.peso||(ult?ult.kg:""),'step="0.1" min="30" max="250"')+'</div>'+
    '<div style="margin-top:12px;font-size:13.5px;color:var(--muted)">En el trabajo o el día a día<br>'+
      '<select id="c-trab" style="width:100%;margin-top:4px;font:inherit;padding:12px;border-radius:12px;border:1.5px solid var(--line);background:var(--card);color:var(--ink)">'+
      TRABAJO.map((a,i)=>'<option value="'+i+'">'+esc(a[0])+'</option>').join("")+'</select></div>'+
    '<div class="pin" style="margin-top:10px">'+campo("c-dias","Entrenos por semana",c.dias!==undefined?c.dias:4,'min="0" max="7"')+
      campo("c-mins","Minutos por entreno",c.mins||60,'min="10" max="240" step="5"')+'</div>'+
    '<div style="margin-top:12px;font-size:13.5px;color:var(--muted)">Qué tipo de entrenamiento<br>'+
      '<select id="c-tipo" style="width:100%;margin-top:4px;font:inherit;padding:12px;border-radius:12px;border:1.5px solid var(--line);background:var(--card);color:var(--ink)">'+
      TIPOENT.map((a,i)=>'<option value="'+i+'">'+esc(a[0])+'</option>').join("")+'</select></div>'+
    '<div style="margin-top:12px;font-size:13.5px;color:var(--muted)">Qué buscás<br>'+
      '<select id="c-obj" style="width:100%;margin-top:4px;font:inherit;padding:12px;border-radius:12px;border:1.5px solid var(--line);background:var(--card);color:var(--ink)">'+
      OBJET.map((a,i)=>'<option value="'+i+'">'+esc(a[0])+'</option>').join("")+'</select></div>'+
    '<div class="card" id="c-res" style="margin:14px 0 0;background:var(--teal2);border-color:var(--teal)">'+
      '<div id="c-res-txt" style="font-size:15.5px">Completá los datos para ver el resultado.</div></div>'+
    '<p class="resu" style="margin:10px 0 0">Es una estimación: puede errarle 10 o 15%. Lo que manda es la balanza de las próximas tres o cuatro semanas.</p>'+
    '</div>'+
    '<div class="btns" style="margin-top:12px"><button class="btn gris" style="flex:1" data-no>Cancelar</button>'+
    '<button class="btn" style="flex:1" data-si>Usar estos valores</button></div></div>';
  montarHoja(w);
  let sexo=c.sexo||"h", r=null;
  const marcarSexo=()=>w.querySelectorAll(".sx").forEach(b=>{
    const on=b.dataset.sx===sexo;
    b.style.background=on?"var(--teal)":""; b.style.color=on?"#fff":"";
    b.style.borderColor=on?"var(--teal)":"";});
  const leer=()=>({sexo:sexo,
    edad:+w.querySelector("#c-edad").value, altura:+w.querySelector("#c-alt").value,
    peso:parseFloat(w.querySelector("#c-peso").value),
    trab:+w.querySelector("#c-trab").value, dias:+w.querySelector("#c-dias").value,
    mins:+w.querySelector("#c-mins").value||60, tipo:+w.querySelector("#c-tipo").value,
    obj:+w.querySelector("#c-obj").value});
  const recalcular=()=>{
    const p=leer();
    if(!(p.edad>=14&&p.altura>=120&&p.peso>=30)){r=null;
      w.querySelector("#c-res-txt").textContent="Completá los datos para ver el resultado.";return;}
    r=calcular(p);
    w.querySelector("#c-res-txt").innerHTML=
      '<b style="font-size:13px;letter-spacing:1.2px;color:var(--teal)">GASTO ESTIMADO</b><br>'+
      '<span style="font-size:14.5px">Viviendo: <b>'+r.base+'</b> kcal por día.<br>'+
      (p.dias>0?'Entrenando: <b>'+r.sesion+'</b> kcal por sesión, que repartidos en la semana son <b>'+r.entDia+'</b> por día.<br>':'')+
      'Total: <b>'+r.tdee+' kcal</b> por día.</span>'+
      '<div style="margin-top:10px;font-size:26px;font-weight:800;color:var(--teal)">'+r.kcal+' kcal</div>'+
      '<div style="font-size:15.5px">'+r.prot+' g de proteína · '+r.agua+' ml de agua ('+
        Math.round(r.agua/250)+' vasos)</div>';
  };
  w.querySelectorAll("input,select").forEach(e=>e.oninput=recalcular);
  if(c.trab!==undefined)w.querySelector("#c-trab").value=c.trab;
  if(c.tipo!==undefined)w.querySelector("#c-tipo").value=c.tipo;
  if(c.obj!==undefined)w.querySelector("#c-obj").value=c.obj;
  marcarSexo(); recalcular();
  w.onclick=ev=>{
    const b=ev.target.closest(".sx");
    if(b){sexo=b.dataset.sx;marcarSexo();recalcular();return;}
    if(ev.target===w||ev.target.closest("[data-no]")){cerrarHoja(w);return;}
    if(ev.target.closest("[data-si]")){
      if(!r)return;
      S.calc=leer(); S.kcal=r.kcal; S.prot=r.prot; S.meta=r.agua;
      $("#s-kcal").value=r.kcal; $("#s-prot").value=r.prot; $("#s-agua").value=r.agua;
      guardar(); pintar(); cerrarHoja(w);
      $("#aviso").textContent="Metas actualizadas: "+r.kcal+" kcal y "+r.prot+" g de proteína.";
    }
  };
}
const listaAlimentos=()=>((S.mios||[]).map(a=>[a[0],a[1],a[2],a[3],true])).concat(ALIMENTOS);
function hojaNuevoAlim(i,nombre){
  const w=document.createElement("div"); w.className="hoja";
  const inp=(id,eti,val,extra)=>'<label style="flex:1;font-size:13.5px;color:var(--muted)">'+eti+
    '<br><input id="'+id+'" value="'+esc(val||"")+'" '+(extra||"")+' style="width:100%;margin-top:4px"></label>';
  w.innerHTML='<div class="pan" style="max-height:none">'+
    '<div style="font-weight:800;font-size:18px;padding:4px 2px 2px">Crear un alimento</div>'+
    '<p class="resu" style="margin:0 0 12px">Mirá el envase o calculalo a ojo. Después lo podés corregir.</p>'+
    '<div class="pin">'+inp("n-nom","Nombre",nombre,'type="text" maxlength="40"')+'</div>'+
    '<div class="pin" style="margin-top:10px">'+inp("n-med","Porción","1 unidad",'type="text" maxlength="30"')+'</div>'+
    '<div class="pin" style="margin-top:10px">'+
      inp("n-kcal","Calorías","",'type="number" inputmode="numeric" min="0" max="2000"')+
      inp("n-prot","Proteína (g)","",'type="number" inputmode="decimal" step="0.1" min="0" max="200"')+'</div>'+
    '<div class="btns" style="margin-top:14px"><button class="btn gris" style="flex:1" data-no>Cancelar</button>'+
    '<button class="btn" style="flex:1" data-si>Agregar</button></div></div>';
  montarHoja(w);
  setTimeout(()=>w.querySelector("#n-nom").focus(),80);
  w.onclick=ev=>{
    if(ev.target===w||ev.target.closest("[data-no]")){cerrarHoja(w);return;}
    if(!ev.target.closest("[data-si]"))return;
    const n=w.querySelector("#n-nom").value.trim();
    const m=w.querySelector("#n-med").value.trim()||"1 porción";
    const k=parseFloat(w.querySelector("#n-kcal").value)||0;
    const p=parseFloat(w.querySelector("#n-prot").value)||0;
    if(!n)return;
    S.mios=S.mios||[];
    if(!S.mios.some(a=>a[0]===n&&a[1]===m))S.mios.unshift([n,m,k,p]);
    const d=dia(); if(!d.items[i])d.items[i]=[];
    d.items[i].push({n:n,m:m,k:k,p:p,ck:false,ex:true,q:1});
    guardar(); pintarComidasHoy(); cerrarHoja(w);
  };
}
// Lo que suele ir ARRIBA o AL LADO de cada cosa. Un alimento se carga solo y despues
// se le suman los agregados: asi "waffle con mermelada" son dos lineas que se suman,
// y no hace falta una entrada distinta por cada combinacion.
const ACOMP=[
 [/waffle|panqueque|tostada|pan |bizcochuelo|torta frita|galleta|bizcocho|scon/,
  ["Mermelada común","Dulce de leche","Miel","Manteca","Queso untable light","Queso en fetas",
   "Palta","Crema chantilly","Dulce de membrillo","Banana"]],
 [/alb[oó]ndiga|milanesa|hamburguesa|pollo|pechuga|carne|cerdo|bife|nalga|peceto|cuadril|pescado|merluza|at[uú]n|pavita|chorizo|salchicha|matambre/,
  ["Salsa de tomate","Arroz blanco cocido","Puré de papa","Fideos cocidos","Papas fritas",
   "Ensalada verde con aceite","Ensalada rusa","Huevo frito"]],
 [/fideo|tallarin|ñoqui|ravioles|canelones|lasa|polenta|arroz|quinoa/,
  ["Salsa de tomate","Queso rallado","Manteca","Carne picada común","Verduras salteadas"]],
 [/ensalada|lechuga|tomate|rúcula|repollo|zanahoria rallada/,
  ["Aceite de oliva","Queso en fetas","Huevo duro","Atún al agua","Aceitunas","Nueces"]],
 [/yogur|licuado|avena|granola/,
  ["Avena","Frutos secos","Miel","Banana","Frutilla","Semillas de chía","Mermelada light"]],
 [/^caf[eé]|^t[eé]( |$)|^mate/,
  ["Leche descremada","Edulcorante","Azúcar","Galletitas de agua"]],
 [/papa|boniato|pur[eé]|calabaza|zapallo/,
  ["Manteca","Queso rallado","Salsa de tomate","Aceite de oliva"]],
 [/huevo|revuelto|tortilla|omelette/,
  ["Pan integral en rebanadas","Palta","Queso en fetas","Tomate","Jamón cocido"]],
 [/sopa|crema de verdura|caldo/,
  ["Pan integral en rebanadas","Queso rallado","Grisines"]],
 [/helado|torta|postre|flan|gelatina|fruta|ensalada de fruta/,
  ["Crema chantilly","Dulce de leche","Frutos secos","Mermelada común"]],
];
function acompDe(nombre){
  const t=(nombre||"").toLowerCase(), vistos=new Set(), out=[];
  ACOMP.forEach(([re,lista])=>{ if(re.test(t)) lista.forEach(n=>{ if(!vistos.has(n)){vistos.add(n);out.push(n);} }); });
  const base=listaAlimentos();
  return out.filter(n=>base.some(a=>a[0]===n));
}
// Despues de agregar algo, ofrece lo que suele ir arriba. Un toque y se suma a la misma comida.
function panelAcomp(w,i,nom,sug){
  const pan=w.querySelector(".pan"); if(!pan)return false;
  pan.classList.remove("pan-bus");
  pan.innerHTML='<div class="ac-cab">✓ Agregaste <b>'+esc(nom)+'</b></div>'+
    '<p class="ac-sub">¿Le ponés algo arriba o lo acompañás con algo? Tocá y se suma.</p>'+
    '<div class="ac-chips">'+sug.map(n=>{
      const a=listaAlimentos().find(z=>z[0]===n);
      return '<button data-ac="'+esc(n)+'"><span>'+esc(n)+'</span><i>'+a[2]+' kcal</i></button>';
    }).join("")+'</div>'+
    '<div class="btns" style="margin-top:14px"><button class="btn" style="flex:1" data-ac-fin>Listo</button></div>';
  pan.onclick=ev=>{
    if(ev.target.closest("[data-ac-fin]")){cerrarHoja(w);return;}
    const b=ev.target.closest("[data-ac]"); if(!b)return;
    const a=listaAlimentos().find(z=>z[0]===b.dataset.ac); if(!a)return;
    const d=dia(); d.items[i]=d.items[i]||[];
    const ya=d.items[i].find(x=>x.ex&&x.n===a[0]&&x.m===a[1]);
    if(ya)ya.q=(ya.q||1)+1; else d.items[i].push({n:a[0],m:a[1],k:a[2],p:a[3],ck:false,ex:true,q:1});
    guardar(); pintarComidasHoy(); pintarEstado();
    b.classList.add("puesto");
    b.querySelector("i").textContent = ya ? "×"+(ya.q) : "✓ puesto";
  };
  return true;
}
function abrirHoja(i,busca){
  const w=document.createElement("div"); w.className="hoja";
  w.innerHTML='<div class="pan pan-bus"><input id="h-bus" type="search" placeholder="Buscar alimento…" autocomplete="off">'+
              '<div class="ord"><button data-ord="az" class="on">A-Z</button>'+
              '<button data-ord="prot">Más proteína</button>'+
              '<button data-ord="poco">Menos calorías</button></div>'+
              '<p class="h-cuenta" id="h-cuenta"></p>'+
              '<ul id="h-lista"></ul><div class="cerrar">Cerrar</div></div>';
  montarHoja(w);
  const lista=w.querySelector("#h-lista"), bus=w.querySelector("#h-bus");
  let orden="az";
  const dens=a=>(a[2]>0? a[3]/a[2]*100 : 0);          // g de proteína por 100 kcal
  function render(){
    const q=bus.value.trim();
    const todos=listaAlimentos();
    let r=todos.filter(a=>coincide(a,q));
    if(q)r=r.slice().sort((a,b)=>enNombre(a,q)-enNombre(b,q));
    if(orden==="prot") r=r.slice().sort((a,b)=>dens(b)-dens(a));
    else if(orden==="poco") r=r.slice().sort((a,b)=>a[2]-b[2]);
    const hay=r.length;
    r=r.slice(0,80);
    const cu=w.querySelector("#h-cuenta");
    if(cu)cu.textContent = !q ? hay+" alimentos"
      : hay===0 ? "No encontré nada con \u201c"+q+"\u201d. Probá con una sola palabra."
      : hay===1 ? "1 resultado" : hay+" resultados"+(hay>80?" (se muestran los primeros 80)":"");
    lista.innerHTML=r.map(a=>{
      const dd=dens(a);
      const tag = dd>=12 ? '<i class="dp alta">'+unDec(dd)+' g/100 kcal</i>'
                : dd>=7 ? '<i class="dp media">'+unDec(dd)+' g/100 kcal</i>' : '';
      return '<li data-i="'+todos.indexOf(a)+'"><b>'+esc(a[0])+
      (a[4]?' <span style="color:var(--teal);font-size:12px">mío</span>':'')+
      '<em>'+esc(a[1])+tag+'</em></b><span>'+a[2]+' kcal · '+unDec(a[3])+' g</span></li>';}).join("")
      + '<li data-nuevo="1" style="border-bottom:0"><b style="color:var(--teal)">+ Crear un alimento nuevo'+
        '<em>Lo cargás vos con sus calorías y queda guardado para siempre.</em></b></li>';
  }
  if(busca){bus.value=busca;}
  render(); bus.oninput=render;
  w.querySelector(".ord").onclick=ev=>{
    const b=ev.target.closest("[data-ord]"); if(!b)return;
    orden=b.dataset.ord;
    w.querySelectorAll("[data-ord]").forEach(x=>x.classList.toggle("on",x===b));
    render(); lista.scrollTop=0;
  };
  lista.onclick=ev=>{
    if(ev.target.closest("li[data-nuevo]")){cerrarHoja(w);hojaNuevoAlim(i,bus.value.trim());return;}
    const li=ev.target.closest("li[data-i]"); if(!li)return;
    const a=listaAlimentos()[+li.dataset.i], d=dia();
    if(!d.items[i])d.items[i]=[];
    const ya=d.items[i].find(x=>x.ex&&x.n===a[0]&&x.m===a[1]);
    if(ya)ya.q=(ya.q||1)+1;
    else d.items[i].push({n:a[0],m:a[1],k:a[2],p:a[3],ck:false,ex:true,q:1});
    guardar(); pintarComidasHoy(); pintarEstado();
    const sug=acompDe(a[0]).filter(n=>!(d.items[i]||[]).some(x=>x.n===n));
    if(!sug.length || !panelAcomp(w,i,a[0],sug.slice(0,8))) cerrarHoja(w);
  };
  w.onclick=ev=>{if(ev.target===w||ev.target.className==="cerrar")cerrarHoja(w);};
  setTimeout(()=>bus.focus(),80);
}
// Tildar comida de hoy significa que comiste: el ayuno vuelve a cero desde ese momento.
const iBatido=()=>COMIDAS.findIndex(c=>c.n==="BATIDO");
const dosP=v=>String(v).padStart(2,"0");
const hhmm=d=>dosP(d.getHours())+":"+dosP(d.getMinutes());
// Hora de una comida en un día: la que puso a mano, la que quedó al tildar, o la prevista.
function horaDe(d,i){ return (d.hora&&d.hora[i])||((COMIDAS[i]||{}).h)||""; }
function fechaHora(k,h){ if(!h)return null; const [hh,mm]=h.split(":").map(Number);
  const f=dFecha(k); f.setHours(hh,mm,0,0); return f; }
// La comida tildada más tardía, de hoy hacia atrás.
function ultimaReal(){
  const ks=Object.keys(S.dias||{}).sort().reverse(), ahora=new Date();
  for(let z=0;z<ks.length;z++){
    const k=ks[z], d=S.dias[k]||{}; let mejor=null;
    Object.keys(d.items||{}).forEach(j=>{
      if((d.items[j]||[]).some(x=>x.ck)){
        const f=fechaHora(k,horaDe(d,+j));
        if(f&&f<=ahora&&(!mejor||f>mejor))mejor=f;}
    });
    if(d.batido&&(S.mods||{}).batido!==false){
      const ib=iBatido(), f=ib>=0?fechaHora(k,horaDe(d,ib)):null;
      if(f&&f<=ahora&&(!mejor||f>mejor))mejor=f;
    }
    if(mejor)return mejor;
  }
  return null;
}
// Al destildar: si no queda nada marcado en esa comida, se olvida la hora puesta sola.
function olvidarComida(i){
  if(!esHoy())return;
  const d=dia();
  const queda=(d.items[i]||[]).some(x=>x.ck);
  if(!queda && d.hora && d.hora[i] && !(d.horaM&&d.horaM[i])) delete d.hora[i];
  recalcularUltima();
}
function recalcularUltima(){
  if(S.ultimaM)return;               // la fijaste a mano: no se toca
  const f=ultimaReal();
  S.ultima = f ? f.toISOString() : "";
  sincroEdit();
}
function marcarComido(i){
  if(!esHoy())return;
  const d=dia(), ahora=new Date();
  const manual=(i>=0)&&d.horaM&&d.horaM[i];
  let t=ahora;
  if(manual){
    const [hh,mm]=(d.hora[i]||hhmm(ahora)).split(":").map(Number);
    const c=new Date(ahora.getFullYear(),ahora.getMonth(),ahora.getDate(),hh,mm,0);
    if(c<=ahora)t=c;
  }else if(i>=0){                     // sin hora propia: queda la del último tilde
    d.hora=d.hora||{}; d.hora[i]=hhmm(ahora);
  }
  S.ultimaM=false;
  const ant=S.ultima?new Date(S.ultima):null;
  if(!ant||isNaN(ant)||t>ant){S.ultima=t.toISOString();sincroEdit();}
}
function fijarUltima(d){S.ultima=d.toISOString();S.ultimaM=true;guardar();pintarEstado();pintarEtapas();sincroEdit();}
function sincroEdit(){
  const u=S.ultima?new Date(S.ultima):new Date();
  const p=n=>String(n).padStart(2,"0");
  $("#ult-edit").value=u.getFullYear()+"-"+p(u.getMonth()+1)+"-"+p(u.getDate())+"T"+p(u.getHours())+":"+p(u.getMinutes());
}
const irA=v=>$$("nav.tabs button").find(b=>b.dataset.v===v).click();
$("#b-ir-ajustes").onclick=()=>{$("#c-bienv").classList.add("hide");abrirWiz();};
$("#wiz-cuerpo").onclick=ev=>{
  const b=ev.target.closest("[data-w]"); if(!b)return;
  const [k,v]=b.dataset.w.split(":");
  wLeer();
  if(k==="no"||k==="cond"){
    const o=(k==="no"?(W.no=W.no||{}):(W.cond=W.cond||{}));
    o[v]=!o[v];
  } else if(k==="hincha"){
    W.no=W.no||{}; W.no.hinchaOp=v; W.no.hincha=(v==="si");
  } else if(k==="sexo"){ W.sexo=v; }
  else { W[k]=parseInt(v,10); }
  pintarWiz();
};
$("#wiz-sig").onclick=()=>{
  const w=$("#wiz");
  if(w.dataset.fin){ w.classList.add("hide"); pintar(); pintarListaComidas(); pintarEvitar(); return; }
  wLeer();
  if(WP===0){
    if(!(W.edad>0&&W.altura>0&&W.peso>0)){
      $("#wiz-sub").textContent="Me faltan la edad, la altura y el peso para poder calcular.";
      return;
    }
  }
  if(WP<WPASOS-1){ WP++; pintarWiz(); }
  else { wGuardar(); wResultado(); }
};
$("#wiz-atras").onclick=()=>{ wLeer(); if(WP>0){WP--;pintarWiz();} };
$("#wiz-saltar").onclick=()=>{S.visto=true;guardar();$("#wiz").classList.add("hide");$("#c-bienv").classList.add("hide");};
$("#b-cerrar-bienv").onclick=()=>{S.visto=true;guardar();$("#c-bienv").classList.add("hide");};
$("#g-fuerza").oninput=()=>{const v=parseInt($("#g-fuerza").value,10);
  if(v>=0&&v<400){dia().minF=v;guardar();pintarGasto();}};
$("#g-cardio").oninput=()=>{const v=parseInt($("#g-cardio").value,10);
  if(v>=0&&v<400){dia().minC=v;guardar();pintarGasto();}};
$("#d-ant").onclick=()=>moverDia(-1);
$("#d-sig").onclick=()=>moverDia(1);
$("#b-hoy").onclick=()=>{VER=null;pintar();window.scrollTo(0,0);};
$("#b-ult").onclick=()=>fijarUltima(new Date());
$("#b-ult-edit").onclick=()=>{const v=$("#ult-edit").value;if(!v)return;const d=new Date(v);if(!isNaN(d))fijarUltima(d);};
$("#lista-comidas").onclick=e=>{
  const b=e.target.closest("button[data-acc]"); if(!b)return;
  $("#cu"+b.dataset.acc).classList.toggle("hide");
};
if($("#graf-sel"))$("#graf-sel").onclick=ev=>{
  const b=ev.target.closest("[data-g]"); if(!b)return;
  GRAF=b.dataset.g; pintarPeso();
};
$("#b-peso").onclick=()=>{
  const v=parseFloat($("#p-kg").value), c=parseFloat($("#p-cm").value);
  const okv=v>20&&v<300, okc=c>40&&c<220;
  if(!okv&&!okc)return;
  const f=hoyK(), ant=S.pesos.find(e=>e.f===f)||{};
  S.pesos=S.pesos.filter(e=>e.f!==f);
  const reg={f:f}; const kg=okv?v:ant.kg, cm=okc?c:ant.cm;
  if(kg!==undefined)reg.kg=kg; if(cm!==undefined)reg.cm=cm;
  S.pesos.push(reg);
  $("#p-kg").value=""; $("#p-cm").value=""; guardar(); pintarPeso();
};
const aj=(id,k,num)=>{const el=$(id);el.value=S[k];el.onchange=()=>{S[k]=num?(+el.value||DEF[k]):el.value;guardar();pintar();pintarListaComidas();};};
const dosD=v=>(v<10?"0":"")+v;
function selloFecha(){const d=new Date();return d.getFullYear()+"-"+dosD(d.getMonth()+1)+"-"+dosD(d.getDate());}
// Dentro del artefacto de Claude la descarga va por su propia API; en GitHub
// Pages y en el celular, por el método normal del navegador.
let DESCARGA=null;
try{ if(window.claude&&claude.use)claude.use("downloads").then(d=>{DESCARGA=d;}).catch(()=>{}); }catch(e){}
async function bajarArchivo(nombre,texto,tipo){
  if(DESCARGA&&DESCARGA.save){
    try{ await DESCARGA.save({filename:nombre,data:texto}); return true; }catch(e){}
  }
  try{
    const b=new Blob([texto],{type:(tipo||"application/json")+";charset=utf-8"});
    const u=URL.createObjectURL(b), a=document.createElement("a");
    a.href=u; a.download=nombre; a.style.display="none";
    document.body.appendChild(a); a.click();
    setTimeout(()=>{try{URL.revokeObjectURL(u);a.remove();}catch(e){}},2000);
    return true;
  }catch(e){return false;}
}
function respaldoCompleto(){
  const datos={};
  (PERF.lista||[]).forEach(p=>{try{const r=localStorage.getItem(p.k); if(r)datos[p.k]=JSON.parse(r);}catch(e){}});
  datos[KEY]=S;
  return {app:"mi-plan-ayuno",v:1,fecha:new Date().toISOString(),perfiles:PERF,datos:datos};
}
function aplicarRespaldo(txt){
  const o=JSON.parse(txt);
  if(o&&o.app==="mi-plan-ayuno"&&o.datos&&typeof o.datos==="object"){
    let cuantos=0;
    Object.keys(o.datos).forEach(k=>{
      if(/^mm16x8v1/.test(k)){localStorage.setItem(k,JSON.stringify(o.datos[k]));cuantos++;}});
    if(!cuantos)throw new Error("vacio");
    if(o.perfiles&&o.perfiles.lista&&o.perfiles.lista.length)localStorage.setItem(KPERF,JSON.stringify(o.perfiles));
    return cuantos;
  }
  if(o&&typeof o==="object"&&(o.dias||o.pesos)){localStorage.setItem(KEY,JSON.stringify(o));return 1;}
  throw new Error("formato");
}
function contarRespaldo(o){
  let dias=0,pesos=0;
  const ds=(o&&o.app==="mi-plan-ayuno")?Object.keys(o.datos).map(k=>o.datos[k]):[o];
  ds.forEach(x=>{if(x&&x.dias)dias+=Object.keys(x.dias).length; if(x&&x.pesos)pesos+=x.pesos.length;});
  return [ds.length,dias,pesos];
}
$("#b-bajar").onclick=async()=>{
  $("#aviso").textContent="Preparando el archivo…";
  const ok=await bajarArchivo("mi-plan-"+selloFecha()+".json",JSON.stringify(respaldoCompleto()));
  $("#aviso").textContent = ok
    ? "Respaldo bajado a la carpeta de Descargas: mi-plan-"+selloFecha()+".json"
    : "Este navegador no deja bajar archivos. Usá Copiar al portapapeles.";
};
$("#b-subir").onclick=()=>$("#f-resp").click();
$("#f-resp").onchange=e=>{
  const f=e.target.files&&e.target.files[0]; e.target.value="";
  if(!f)return;
  const fr=new FileReader();
  fr.onerror=()=>{$("#aviso").textContent="No se pudo leer ese archivo.";};
  fr.onload=()=>{
    let o; try{o=JSON.parse(fr.result);}catch(err){$("#aviso").textContent="Ese archivo no es un respaldo de la app.";return;}
    let c; try{c=contarRespaldo(o);}catch(err){c=[1,0,0];}
    const fecha=(o&&o.fecha)?new Date(o.fecha).toLocaleDateString("es-UY"):"sin fecha";
    hojaSimple("Restaurar el respaldo",
      '<p style="margin:0;font-size:15.5px">Archivo del <b>'+esc(fecha)+'</b>: '+c[0]+
      (c[0]===1?" persona":" personas")+', '+c[1]+(c[1]===1?" día":" días")+' y '+c[2]+
      (c[2]===1?" pesada":" pesadas")+'.</p>'+
      '<p class="resu" style="margin:9px 0 0">Esto reemplaza lo que haya ahora en este teléfono. No se puede deshacer.</p>',
      ()=>{
        try{ aplicarRespaldo(fr.result); location.reload(); }
        catch(err){ $("#aviso").textContent="Ese archivo no es un respaldo de la app."; }
      },"Restaurar",true);
  };
  fr.readAsText(f);
};
$("#b-copiar").onclick=async()=>{
  try{await navigator.clipboard.writeText(JSON.stringify(respaldoCompleto()));$("#aviso").textContent="Respaldo copiado. Pegalo en un mail o nota para guardarlo.";}
  catch(e){$("#aviso").textContent="No se pudo copiar en este navegador.";}
};
function pintarPersonas(){
  const sel=$("#s-persona"); if(!sel)return;
  sel.innerHTML=PERF.lista.map(p=>'<option value="'+esc(p.k)+'"'+(p.k===KEY?" selected":"")+'>'+esc(p.n)+'</option>').join("");
}
function montarHoja(w){
  document.body.appendChild(w);
  const vv=window.visualViewport, pan=w.querySelector(".pan");
  const ajustar=()=>{
    const alto=vv?vv.height:window.innerHeight;
    w.style.height=alto+"px";
    w.style.top=(vv?vv.offsetTop:0)+"px";
    if(pan)pan.style.maxHeight=Math.round(alto*0.94)+"px";
  };
  ajustar();
  if(vv){
    vv.addEventListener("resize",ajustar); vv.addEventListener("scroll",ajustar);
    w._soltar=()=>{vv.removeEventListener("resize",ajustar);vv.removeEventListener("scroll",ajustar);};
  }
  return w;
}
function cerrarHoja(w){ if(w._soltar)w._soltar(); w.remove(); }
function hojaSimple(titulo,cuerpo,alAceptar,textoBoton,peligro){
  const w=document.createElement("div"); w.className="hoja";
  w.innerHTML='<div class="pan" style="max-height:none"><div style="font-weight:800;font-size:18px;padding:4px 2px 10px">'+
    esc(titulo)+'</div>'+cuerpo+
    '<div class="btns" style="margin-top:14px"><button class="btn gris" style="flex:1" data-no>Cancelar</button>'+
    '<button class="btn" style="flex:1'+(peligro?';background:#C4552F':'')+'" data-si>'+esc(textoBoton)+'</button></div></div>';
  montarHoja(w);
  w.onclick=ev=>{
    if(ev.target===w||ev.target.closest("[data-no]")){cerrarHoja(w);return;}
    if(ev.target.closest("[data-si]")){const v=(w.querySelector("input")||{}).value;cerrarHoja(w);alAceptar(v);}
  };
  const i=w.querySelector("input"); if(i)setTimeout(()=>i.focus(),80);
}
$("#b-nueva").onclick=()=>hojaSimple("Agregar persona",
  '<input type="text" placeholder="Nombre" maxlength="24">'+
  '<p class="resu" style="margin:9px 0 0">Arranca con todo vacío y con el plan Libre. Tus datos no se tocan.</p>',
  nom=>{
    nom=(nom||"").trim().slice(0,24); if(!nom)return;
    const k="mm16x8v1_"+Date.now().toString(36);
    PERF.lista.push({n:nom,k:k}); PERF.act=k; guardarPerf();
    try{localStorage.setItem(k,JSON.stringify(Object.assign(fresco(),{plan:"libre",inicio:hoyK(),mods:{creatina:false,batido:false,entreno:true},kcal:0,prot:0,meta:2000})));}catch(e){}
    location.reload();
  },"Crear");
$("#b-borrar").onclick=()=>hojaSimple("Empezar de cero",
  '<p style="margin:0;font-size:15.5px">Esto borra todos los días, el peso y la cintura de <b>'+esc(nombrePerf())+
  '</b>. No se puede deshacer.</p><p class="resu" style="margin:9px 0 0">Si querés guardarlos antes, cerrá esto y usá Copiar respaldo.</p>',
  ()=>{try{localStorage.removeItem(KEY);}catch(e){} location.reload();},"Borrar todo",true);
function pintarMods(){
  const m=S.mods||{};
  $$("button[data-mod]").forEach(b=>b.classList.toggle("on",m[b.dataset.mod]!==false));
}
$$("button[data-mod]").forEach(b=>b.onclick=()=>{
  S.mods=S.mods||{}; S.mods[b.dataset.mod]=!(S.mods[b.dataset.mod]!==false);
  guardar(); pintarMods(); pintarChecks();
});
$("#b-calc").onclick=hojaCalc;
$("#b-renom").onclick=()=>hojaSimple("Cambiar nombre",
  '<input type="text" maxlength="24" value="'+esc(nombrePerf())+'">',
  nom=>{nom=(nom||"").trim().slice(0,24); if(!nom)return;
    const p=PERF.lista.find(x=>x.k===KEY); if(p)p.n=nom;
    guardarPerf(); pintarPersonas(); pintarEstado();},"Guardar");
$("#b-sacar").onclick=()=>{
  if(PERF.lista.length<2){$("#aviso").textContent="Es la única persona cargada: no se puede sacar.";return;}
  hojaSimple("Sacar a "+nombrePerf(),
   '<p style="margin:0;font-size:15.5px">Se borra la persona y todos sus datos. No se puede deshacer.</p>',
   ()=>{try{localStorage.removeItem(KEY);}catch(e){}
     PERF.lista=PERF.lista.filter(x=>x.k!==KEY); PERF.act=PERF.lista[0].k;
     guardarPerf(); location.reload();},"Sacar",true);
};
$("#s-persona").onchange=()=>{PERF.act=$("#s-persona").value;guardarPerf();location.reload();};

$("#b-planilla").onclick=async()=>{
  const cab=["Fecha","Kcal","Proteina g","Agua ml","Cafe","Te","Mate","Jugo light","Con stevia","Liquido total ml","Creatina","Batido","Entreno","Min fuerza","Min cardio","Gasto estimado","Peso kg","Cintura cm","Horarios","Comido"];
  const pesos={},cints={}; S.pesos.forEach(p=>{if(p.kg!==undefined)pesos[p.f]=p.kg;if(p.cm!==undefined)cints[p.f]=p.cm;});
  const fechas=[...new Set([...Object.keys(S.dias),...Object.keys(pesos),...Object.keys(cints)])].sort();
  const si=b=>b?"si":"no";
  const filas=fechas.map(f=>{
    const d=S.dias[f]||{}; let k=0,p=0; const nom=[];
    Object.values(d.items||{}).forEach(arr=>(arr||[]).forEach(x=>{
      if(x.ck){k+=x.k*(x.q||1);p+=x.p*(x.q||1);nom.push(x.n+(x.q>1?" x"+x.q:""));}}));
    return [f,Math.round(k),Math.round(p),d.agua||0,d.cafe||0,d.te||0,d.mate||0,d.jugo||0,d.dulce||0,(d.agua||0)+mlBeb(d),si(d.creatina),si(d.batido),si(d.entreno),
            d.entreno?minF(d):"", d.entreno?minC(d):"", d.entreno?gastoEstim(d):"",
            pesos[f]!==undefined?String(pesos[f]).replace(".",","):"",
            cints[f]!==undefined?String(cints[f]).replace(".",","):"",
            Object.keys(d.hora||{}).map(j=>((COMIDAS[j]||{}).n||j)+" "+d.hora[j]).join("; "),
            nom.join("; ").replace(/[\t\n]/g," ")].join("\t");});
  const txt=[cab.join("\t"),...filas].join("\n");
  try{await navigator.clipboard.writeText(txt);
      $("#aviso").textContent=filas.length+" días copiados. Pegalo en una hoja de Google Sheets y cae en columnas solo.";}
  catch(e){$("#aviso").textContent="No se pudo copiar en este navegador.";}
};
$("#b-pegar").onclick=()=>{
  const i=document.createElement("textarea");
  i.style.cssText="position:fixed;inset:auto 14px 110px 14px;height:110px;z-index:99;font:14px monospace;padding:8px;border-radius:10px;border:2px solid var(--teal)";
  i.placeholder="Pegá acá el respaldo y tocá fuera";
  document.body.appendChild(i); i.focus();
  i.onblur=()=>{const t=i.value.trim();i.remove();
    if(!t)return;
    try{aplicarRespaldo(t);location.reload();}
    catch(e){$("#aviso").textContent="Ese texto no es un respaldo válido.";}};
};

const primeraVez = !localStorage.getItem(KEY);
cargar();
usarPlan(S.plan,true);                 // rearma COMIDAS con las comidas propias guardadas
if(primeraVez){
  S.plan="libre"; S.kcal=0; S.prot=0; S.meta=2000;
  S.mods={creatina:false,batido:false,entreno:true};
}
// Lo escrito a mano en la version anterior pasa a ser un alimento agregado.
try{Object.values(S.dias||{}).forEach(d=>{
  if(!d.libre)return;
  d.items=d.items||{};
  Object.keys(d.libre).forEach(i=>{
    const t=(d.libre[i]||"").trim(); if(!t)return;
    d.items[i]=d.items[i]||[];
    if(!d.items[i].some(x=>x.n===t))
      d.items[i].push({n:t,m:"anotado a mano, sin calcular",k:0,p:0,ck:true,ex:true,q:1});
  });
  delete d.libre;
});}catch(e){}
if(!S.inicio)S.inicio=hoyK();
aj("#s-abre","abre");
$("#s-cierra").value=S.cierra;
const ponerCierre=()=>{const v=$("#s-cierra").value;if(!v)return;S.cierra=v;guardar();aplicarTipo();pintar();};
$("#s-cierra").onchange=ponerCierre; $("#s-cierra").oninput=ponerCierre;
$("#s-tipo").value=S.tipo||"16:8";
$("#s-tipo").onchange=aplicarTipo;
$("#fila-abre").classList.toggle("hide",(S.tipo||"16:8")!=="libre");
$("#s-plan").onchange=()=>{usarPlan($("#s-plan").value);pintarComidasHoy();pintarListaComidas();};aj("#s-agua","meta",true);aj("#s-botella","botella",true);aj("#s-kcal","kcal",true);aj("#s-prot","prot",true);aj("#s-inicio","inicio");
if(primeraVez&&!S.visto)abrirWiz(); else $("#c-bienv").classList.add("hide");
pintarPlanes(); pintarPersonas(); pintarMods(); pintar(); pintarListaComidas(); sincroEdit(); guardar();
// ====== IMPRIMIR / GUARDAR EN PDF ======
const num1=v=>(Math.round(v*10)/10).toString().replace(".",",");
const fFecha=k=>{try{return dFecha(k).toLocaleDateString("es-UY",{day:"2-digit",month:"2-digit",year:"numeric"});}catch(e){return k;}};
function kpDe(d){
  let k=0,p=0;
  Object.keys(d.items||{}).forEach(j=>(d.items[j]||[]).forEach(x=>{if(x.ck){k+=x.k*(x.q||1);p+=x.p*(x.q||1);}}));
  if(((S.mods||{}).batido!==false)&&d.batido){const b=refBatido();k+=b[0];p+=b[1];}
  return [k,p];
}
function impCab(tit){
  return '<div class="imp-cab"><h1>'+esc(tit)+'</h1><p>'+esc(nombrePerf())+' · '+
    new Date().toLocaleDateString("es-UY",{day:"numeric",month:"long",year:"numeric"})+'</p></div>';
}
function impMenu(){
  const p=PLANES.find(x=>x.id===S.plan)||PLANES[0]||{};
  let h=impCab("Menú del plan");
  if(p.nombre)h+='<p class="imp-r">'+esc(p.nombre)+'</p>';
  (COMIDAS||[]).forEach(c=>{
    h+='<h2>'+esc(c.n)+(c.h?' · '+esc(c.h):'')+'</h2>';
    if(c.r)h+='<p class="imp-r">'+esc(c.r)+'</p>';
    (c.o||[]).forEach(o=>{
      const et=o[0], items=o[1]||[];
      if(!items.length)return;
      const titop=(et==="—"||et==="✓"||!et)?"":"Opción "+et;
      let k=0,pr=0; let fl="";
      items.forEach(it=>{k+=it[2];pr+=it[3];
        fl+='<tr><td>'+esc(it[0])+'</td><td class="imp-m">'+esc(it[1])+'</td><td class="imp-n">'+Math.round(it[2])+'</td><td class="imp-n">'+unDec(it[3])+'</td></tr>';});
      h+='<table><thead><tr><th colspan="2">'+esc(titop)+'</th><th class="imp-n">kcal</th><th class="imp-n">prot</th></tr></thead><tbody>'+fl+
         '<tr class="imp-tot"><td colspan="2">Total</td><td class="imp-n">'+Math.round(k)+'</td><td class="imp-n">'+unDec(pr)+'</td></tr></tbody></table>';
    });
  });
  return h;
}
function impEvitar(){
  let h=impCab("Qué evitar y qué comprar");
  const todos=evLista();
  EV_BLOQ.forEach(bl=>{
    const cl=bl[0], est=cl==="q"?"?":cl;
    const its=todos.filter(it=>evEst(it)===est);
    h+='<h2>'+esc(bl[1])+'</h2><p class="imp-r">'+esc(bl[2])+'</p>';
    if(!its.length){h+='<p class="imp-r">Nada por ahora.</p>';return;}
    h+='<table><tbody>';
    its.forEach(it=>h+='<tr><td>'+esc(it[1])+'</td><td class="imp-m">'+esc([it[0],it[2]].filter(Boolean).join(" · "))+'</td></tr>');
    h+='</tbody></table>';
  });
  const e=ETIQ||{};
  if(e.t){
    h+='<h2>'+esc(e.t)+'</h2><p class="imp-r">'+esc(e.x||"")+'</p>';
    h+='<p class="imp-pal"><b>'+(e.terminos||[]).map(esc).join(" · ")+'</b></p>';
    h+='<ul>'+(e.donde||[]).map(t=>'<li>'+esc(t)+'</li>').join("")+'</ul>';
  }
  return h;
}
function impTabla(){
  let h=impCab("Tabla de alimentos");
  h+='<p class="imp-r">La última columna son los gramos de proteína que da cada 100 kcal.</p>';
  const dens=a=>(a[2]>0?a[3]/a[2]*100:0);
  const r=listaAlimentos().slice().sort((a,b)=>dens(b)-dens(a));
  h+='<table><thead><tr><th>Alimento</th><th>Porción</th><th class="imp-n">kcal</th><th class="imp-n">Prot</th><th class="imp-n">g/100</th></tr></thead><tbody>';
  r.forEach(a=>h+='<tr><td>'+esc(a[0])+'</td><td class="imp-m">'+esc(a[1])+'</td><td class="imp-n">'+a[2]+
    '</td><td class="imp-n">'+unDec(a[3])+'</td><td class="imp-n">'+unDec(dens(a))+'</td></tr>');
  h+='</tbody></table>';
  return h;
}
function impGuia(){
  let h=impCab("Guía: preguntas frecuentes");
  (GUIA||[]).forEach(g=>{
    h+='<h2>'+esc(g.p)+'</h2><p>'+g.r.replace(/<br>/g,"<br/>")+'</p>';
  });
  return h;
}
function impReporte(){
  let h=impCab("Lo que llevo hecho");
  const ks=Object.keys(S.dias||{}).sort();
  const act=ks.filter(k=>{const d=S.dias[k]||{};return kpDe(d)[0]>0||(d.agua||0)>0||d.entreno;});
  let sk=0,sp=0,sa=0,ent=0,nk=0;
  act.forEach(k=>{const d=S.dias[k], kp=kpDe(d);
    if(kp[0]>0){sk+=kp[0];sp+=kp[1];nk++;}
    sa+=d.agua||0; if(d.entreno)ent++;});
  const fila=(a,b)=>'<tr><td>'+a+'</td><td class="imp-n">'+b+'</td></tr>';
  h+='<table class="imp-kv"><tbody>';
  if(S.inicio)h+=fila("Empecé el plan",fFecha(S.inicio));
  else if(act.length)h+=fila("Primer día registrado",fFecha(act[0]));
  h+=fila("Días registrados",act.length);
  h+=fila("Días que entrené",ent);
  if(nk)h+=fila("Promedio por día",Math.round(sk/nk)+" kcal · "+unDec(sp/nk)+" g de proteína");
  if(act.length)h+=fila("Promedio de agua",Math.round(sa/act.length)+" ml por día");
  const ay=ayunoSemana();
  if(ay)h+=fila("Ayuno promedio",hhm(ay[0])+" por noche, sobre "+ay[1]+" noches");
  if(S.kcal>0)h+=fila("Mi meta",S.kcal+" kcal · "+S.prot+" g de proteína");
  h+='</tbody></table>';
  const ps=(S.pesos||[]).slice().sort((a,b)=>a.f<b.f?-1:1);
  if(ps.length){
    const pr=ps[0], ul=ps[ps.length-1];
    const linea=x=>fFecha(x.f)+" · "+num1(x.kg)+" kg"+(x.cm?" · "+num1(x.cm)+" cm de cintura":"");
    h+='<h2>Peso y cintura</h2><table class="imp-kv"><tbody>';
    h+=fila("Primera pesada",linea(pr));
    if(ps.length>1){
      h+=fila("Última pesada",linea(ul));
      const dk=ul.kg-pr.kg;
      let dif=(dk>0?"+":"")+num1(dk)+" kg";
      if(pr.cm&&ul.cm){const dc=ul.cm-pr.cm; dif+=" · "+(dc>0?"+":"")+num1(dc)+" cm";}
      h+=fila("Diferencia",dif);
    }
    h+='</tbody></table>';
    h+='<table><thead><tr><th>Fecha</th><th class="imp-n">Peso</th><th class="imp-n">Cintura</th></tr></thead><tbody>';
    ps.slice(-16).forEach(x=>h+='<tr><td>'+fFecha(x.f)+'</td><td class="imp-n">'+num1(x.kg)+' kg</td><td class="imp-n">'+(x.cm?num1(x.cm)+" cm":"—")+'</td></tr>');
    h+='</tbody></table>';
  }
  if(act.length){
    h+='<h2>Últimos días</h2><table><thead><tr><th>Día</th><th class="imp-n">kcal</th><th class="imp-n">Prot</th><th class="imp-n">Agua</th><th class="imp-n">Entrené</th></tr></thead><tbody>';
    act.slice(-21).reverse().forEach(k=>{const d=S.dias[k], kp=kpDe(d);
      h+='<tr><td>'+fFecha(k)+'</td><td class="imp-n">'+Math.round(kp[0])+'</td><td class="imp-n">'+unDec(kp[1])+' g</td><td class="imp-n">'+(d.agua||0)+' ml</td><td class="imp-n">'+(d.entreno?"sí":"—")+'</td></tr>';});
    h+='</tbody></table>';
  }
  if(!act.length&&!ps.length)h+='<p class="imp-r">Todavía no hay nada registrado.</p>';
  return h;
}
function imprimir(que){
  const c=$("#impresion"); if(!c)return;
  const partes=[];
  try{
    if(que==="menu"||que==="todo")partes.push(impMenu());
    if(que==="tabla"||que==="todo")partes.push(impTabla());
    if(que==="guia"||que==="todo")partes.push(impGuia());
    if(que==="evitar"||que==="todo")partes.push(impEvitar());
    if(que==="reporte"||que==="todo")partes.push(impReporte());
  }catch(e){console.error("armando la hoja",e);}
  if(!partes.length)return;
  c.innerHTML=partes.map(x=>'<section class="imp-pg">'+x+'</section>').join("");
  setTimeout(()=>{try{window.print();}catch(e){}},80);
}
if($("#b-wiz"))$("#b-wiz").onclick=()=>abrirWiz();
[["#b-imp-menu","menu"],["#b-imp-evitar","evitar"],["#b-imp-rep","reporte"],["#b-imp-todo","todo"],
 ["#b-imp-menu2","menu"],["#b-imp-evitar2","evitar"],["#b-imp-tabla","tabla"],["#b-imp-guia","guia"],
 ["#b-imp-guia2","guia"],["#b-imp-tabla2","tabla"]].forEach(a=>{
  const el=$(a[0]); if(el)el.onclick=()=>imprimir(a[1]);
});

// Cada título de la pestaña Hoy pliega todo lo que va debajo, hasta el título siguiente.
// Arrancan cerrados, menos el resumen y el aviso; despues se recuerda como los dejaste.
// Arrancan todas contraidas cada vez que se abre la app; lo que abras vale
// mientras la tengas abierta, no se guarda.
const SEC_AB={};
// ---- comidas propias (ajustes) ----
function pintarExtras(){
  const c=$("#s-extras"); if(!c)return;
  const ex=S.extras||[];
  if(!ex.length){ c.innerHTML='<p class="resu" style="margin:8px 0 0;opacity:.75">Todavía no agregaste ninguna.</p>'; return; }
  c.innerHTML=ex.map((e,n)=>'<div class="exrow"><b>'+esc(e.n)+'</b>'+
    '<i>'+(e.h?e.h+" h":"sin hora")+' · '+esc(posTexto(e.ord))+'</i>'+
    '<button data-exdel="'+n+'" title="Quitar">✕</button></div>').join("");
}
function posTexto(ord){
  const base=(PLANES.find(x=>x.id===S.plan)||PLANES[0]).comidas
    .map((c,i)=>[c,i]).filter(([c])=>c.d).sort((a,b)=>(a[0].ord||0)-(b[0].ord||0));
  const antes=base.filter(([c])=>(c.ord||0)<ord).pop();
  const desp=base.find(([c])=>(c.ord||0)>ord);
  if(antes&&desp)return "entre "+antes[0].n.toLowerCase()+" y "+desp[0].n.toLowerCase();
  if(desp)return "antes de "+desp[0].n.toLowerCase();
  if(antes)return "después de "+antes[0].n.toLowerCase();
  return "en el día";
}
function hojaComidaNueva(){
  const base=(PLANES.find(x=>x.id===S.plan)||PLANES[0]).comidas
    .map((c,i)=>[c,i]).filter(([c])=>c.d).sort((a,b)=>(a[0].ord||0)-(b[0].ord||0));
  let ops='<option value="'+(((base[0]||[{}])[0].ord||1)-0.5)+'">Antes de '+
          ((base[0]||[{n:"todo"}])[0].n.toLowerCase())+'</option>';
  base.forEach(([c],n)=>{
    const sig=base[n+1];
    ops+='<option value="'+((c.ord||0)+(sig?((sig[0].ord||0)-(c.ord||0))/2:0.5))+'"'+(n===0?" selected":"")+'>'+
      (sig? "Entre "+c.n.toLowerCase()+" y "+sig[0].n.toLowerCase()
          : "Después de "+c.n.toLowerCase())+'</option>';
  });
  const w=document.createElement("div"); w.className="hoja";
  w.innerHTML='<div class="pan" style="max-height:none">'+
    '<div style="font-weight:800;font-size:18px;padding:4px 2px 2px">Agregar una comida</div>'+
    '<p class="resu" style="margin:0 0 12px">Va a salir en Comidas de hoy como una más, con su hora y sus opciones A, B y C vacías para que cargues lo que comas.</p>'+
    '<div class="pin"><label style="flex:1;font-size:13.5px;color:var(--muted)">Nombre<br>'+
      '<input id="x-nom" type="text" maxlength="18" placeholder="Colación" style="width:100%;margin-top:4px"></label>'+
      '<label style="flex:0 0 108px;font-size:13.5px;color:var(--muted)">Hora<br>'+
      '<input id="x-h" type="time" value="11:00" style="width:100%;margin-top:4px"></label></div>'+
    '<div class="pin" style="margin-top:10px"><label style="flex:1;font-size:13.5px;color:var(--muted)">Dónde va<br>'+
      '<select id="x-ord" style="width:100%;margin-top:4px;font:inherit;padding:12px;border-radius:12px;border:1.5px solid var(--line);background:var(--card);color:var(--ink)">'+ops+'</select></label></div>'+
    '<div class="pin" style="margin-top:10px"><label style="flex:1;font-size:13.5px;color:var(--muted)">Qué tan grande es<br>'+
      '<select id="x-peso" style="width:100%;margin-top:4px;font:inherit;padding:12px;border-radius:12px;border:1.5px solid var(--line);background:var(--card);color:var(--ink)">'+
      '<option value="8">Algo chico (un 8% del día)</option>'+
      '<option value="12" selected>Una colación (un 12%)</option>'+
      '<option value="20">Una comida más (un 20%)</option>'+
      '</select></label></div>'+
    '<div class="btns" style="margin-top:14px"><button class="btn gris" style="flex:1" data-no>Cancelar</button>'+
    '<button class="btn" style="flex:1" data-si>Agregar</button></div></div>';
  montarHoja(w);
  setTimeout(()=>w.querySelector("#x-nom").focus(),80);
  w.onclick=ev=>{
    if(ev.target===w||ev.target.closest("[data-no]")){cerrarHoja(w);return;}
    if(!ev.target.closest("[data-si]"))return;
    const n=w.querySelector("#x-nom").value.trim()||"Colación";
    S.extras=S.extras||[];
    S.extras.push({n:n,h:w.querySelector("#x-h").value||"",
                   ord:parseFloat(w.querySelector("#x-ord").value),
                   peso:parseInt(w.querySelector("#x-peso").value,10)||12});
    guardar(); usarPlan(S.plan,true);
    pintarExtras(); pintarComidasHoy(); pintarEstado(); pintarPlanes(); pintarEtapas();
    cerrarHoja(w);
  };
}

function plegables(){
  const sec=$("#v-hoy"); if(!sec)return;
  [...sec.querySelectorAll("h2.tit[data-sec]")].forEach(h=>{
    if(h.dataset.listo)return;
    h.dataset.listo="1";
    const k=h.dataset.sec;
    const env=document.createElement("span"); env.className="sv";
    while(h.firstChild)env.appendChild(h.firstChild);
    h.appendChild(env);
    h.insertAdjacentHTML("beforeend",'<span class="chev">\u25be</span>');
    const cuerpo=document.createElement("div"); cuerpo.className="cuerpo-sec";
    let el=h.nextElementSibling;
    while(el&&!(el.tagName==="H2"&&el.classList.contains("tit"))){
      const sig=el.nextElementSibling; cuerpo.appendChild(el); el=sig;
    }
    h.after(cuerpo);
    h.classList.add("pleg");
    const abierta=!!SEC_AB[k];
    h.classList.toggle("ab",abierta); cuerpo.classList.toggle("ab",abierta);
    h.onclick=()=>{
      const ab=!cuerpo.classList.contains("ab");
      h.classList.toggle("ab",ab); cuerpo.classList.toggle("ab",ab);
      SEC_AB[k]=ab;
      if(ab)requestAnimationFrame(()=>{
        const r=h.getBoundingClientRect();
        if(r.top<56)h.scrollIntoView({block:"start",behavior:"smooth"});
      });
    };
  });
}
$("#b-cafe-alim").onclick=()=>{
  const ds=idxDia();
  // la comida en curso: la primera sin tildar, o la ultima si ya estan todas
  const ahora=min(hhmm(new Date()));
  let i=ds.find(j=>!(dia().items[j]||[]).some(x=>x.ck) && min(COMIDAS[j].h||"23:59")>=ahora-90);
  if(i===undefined)i=ds.find(j=>!(dia().items[j]||[]).some(x=>x.ck));
  if(i===undefined)i=ds[ds.length-1];
  ABIERTA=i; pintarComidasHoy();
  abrirHoja(i,"café");
};
$("#sem-sel").onclick=e=>{
  const b=e.target.closest("[data-s]"); if(!b)return;
  SEM=b.dataset.s; pintarSemana();
};
$("#b-comida-mas").onclick=()=>hojaComidaNueva();
$("#s-extras").onclick=e=>{
  const b=e.target.closest("[data-exdel]"); if(!b)return;
  const n=+b.dataset.exdel, ex=S.extras||[];
  if(!ex[n])return;
  if(!confirm("¿Quitar \""+ex[n].n+"\"? Lo que hayas anotado ahí deja de verse."))return;
  ex.splice(n,1); S.extras=ex;
  guardar(); usarPlan(S.plan,true);
  pintarExtras(); pintarComidasHoy(); pintarEstado(); pintarPlanes(); pintarEtapas();
};
pintarExtras();
pintarSemana();
plegables();

setInterval(()=>{try{pintarEstado();pintarEtapas();}catch(e){}},30000);

// El plan vive en datos/datos.json. Si no se puede leer
// (abierto como archivo suelto, sin internet la primera vez) usa el de adentro.
try{const cache=localStorage.getItem(KPLAN);
    if(cache){const p=JSON.parse(cache);aplicarDatos(p);pintarPlanes();pintarComidasHoy();pintarListaComidas();pintarEvitar();pintarTabla();pintarGuia();}}catch(e){}
// la tabla de alimentos vive en su propio archivo, para poder ampliarla sin tocar nada más
try{const ca=localStorage.getItem(KALIM);
    if(ca){const a=JSON.parse(ca); if(a&&a.length){ALIMENTOS=a;pintarTabla();}}}catch(e){}
fetch("datos/alimentos.json",{cache:"no-store"}).then(r=>r.ok?r.json():null).then(a=>{
  if(!a||!a.length)return;
  ALIMENTOS=a;
  try{localStorage.setItem(KALIM,JSON.stringify(a));}catch(e){}
  pintarTabla();
}).catch(()=>{});
fetch("datos/datos.json",{cache:"no-store"}).then(r=>r.ok?r.json():null).then(p=>{
  if(!p||(!p.planes&&!p.comidas))return;
  aplicarDatos(p);
  try{localStorage.setItem(KPLAN,JSON.stringify(p));}catch(e){}
  pintarPlanes(); pintarComidasHoy(); pintarListaComidas(); pintarEvitar(); pintarTabla(); pintarGuia();
}).catch(()=>{});
document.addEventListener("visibilitychange",()=>{if(!document.hidden)pintar();});
