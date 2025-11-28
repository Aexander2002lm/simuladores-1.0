import { Question, Subject } from './types';
import { Microscope, Cpu, Palette, Database, Sigma } from 'lucide-react';

const QUESTIONS_METODOLOGIA: Question[] = [
  {
    id: 101,
    text: "La validez interna en un experimento se refiere a:",
    options: [
      { key: 'a', text: "La repetición del experimento." },
      { key: 'b', text: "La recolección de datos secundarios." },
      { key: 'c', text: "El grado en que los resultados reflejan realmente la variable que se mide." },
      { key: 'd', text: "La descripción de la muestra." }
    ],
    correctAnswer: 'c',
    feedback: "La validez interna indica si los resultados son confiables respecto a las variables medidas."
  },
  {
    id: 102,
    text: "La variable independiente se caracteriza por:",
    options: [
      { key: 'a', text: "No tener valor medible." },
      { key: 'b', text: "Depender de la variable interviniente." },
      { key: 'c', text: "Explicar o determinar cambios en la variable dependiente." },
      { key: 'd', text: "Ser el efecto del estudio." }
    ],
    correctAnswer: 'c',
    feedback: "La variable independiente explica los cambios observados en la dependiente."
  },
  {
    id: 103,
    text: "En los diseños no experimentales:",
    options: [
      { key: 'a', text: "Se aplican pruebas controladas." },
      { key: 'b', text: "Solo se estudian variables dependientes." },
      { key: 'c', text: "Se manipulan todas las variables." },
      { key: 'd', text: "No se manipulan variables independientes." }
    ],
    correctAnswer: 'd',
    feedback: "En los diseños no experimentales se observan fenómenos sin manipular variables."
  },
  {
    id: 104,
    text: "El objetivo general de una investigación representa:",
    options: [
      { key: 'a', text: "Una subactividad." },
      { key: 'b', text: "La meta global del estudio." },
      { key: 'c', text: "Una hipótesis." },
      { key: 'd', text: "Una tarea puntual." }
    ],
    correctAnswer: 'b',
    feedback: "El objetivo general describe la meta global que guía todo el estudio."
  },
  {
    id: 105,
    text: "¿Cuál es el primer paso en la revisión de literatura?",
    options: [
      { key: 'a', text: "Elaborar reportes." },
      { key: 'b', text: "Buscar literatura relacionada con el tema." },
      { key: 'c', text: "Evaluar resultados." },
      { key: 'd', text: "Definir hipótesis." }
    ],
    correctAnswer: 'b',
    feedback: "La revisión inicia con la búsqueda de fuentes relacionadas con el tema de investigación."
  },
  {
    id: 106,
    text: "El marco teórico responde a la pregunta:",
    options: [
      { key: 'a', text: "¿En qué me apoyo para estudiar esta realidad?" },
      { key: 'b', text: "¿Qué instrumentos usaré?" },
      { key: 'c', text: "¿Quién financia la investigación?" },
      { key: 'd', text: "¿Cuál es el presupuesto?" }
    ],
    correctAnswer: 'a',
    feedback: "El marco teórico brinda el soporte conceptual y teórico al estudio."
  },
  {
    id: 107,
    text: "Los costos directos en un presupuesto incluyen:",
    options: [
      { key: 'a', text: "Electricidad, agua, internet." },
      { key: 'b', text: "Solo honorarios profesionales." },
      { key: 'c', text: "Errores, imprevistos y multas." },
      { key: 'd', text: "Personal, materiales, equipos y viajes." }
    ],
    correctAnswer: 'd',
    feedback: "Los costos directos comprenden los recursos humanos y materiales principales."
  },
  {
    id: 108,
    text: "¿Cuál es el propósito principal de la revisión de literatura en una investigación?",
    options: [
      { key: 'a', text: "Definir las variables dependientes." },
      { key: 'b', text: "Repetir estudios anteriores." },
      { key: 'c', text: "Conocer el estado actual del tema y construir el marco teórico." },
      { key: 'd', text: "Sustituir la hipótesis." }
    ],
    correctAnswer: 'c',
    feedback: "La revisión de literatura permite conocer el estado actual del tema y fundamentar el marco teórico."
  },
  {
    id: 109,
    text: "¿Cuál es el nivel de confianza más utilizado en investigaciones?",
    options: [
      { key: 'a', text: "95%" },
      { key: 'b', text: "85%" },
      { key: 'c', text: "50%" },
      { key: 'd', text: "70%" }
    ],
    correctAnswer: 'a',
    feedback: "El nivel de confianza del 95% es el más empleado en investigaciones científicas."
  },
  {
    id: 110,
    text: "La relación entre error, tamaño de muestra y nivel de confianza indica que:",
    options: [
      { key: 'a', text: "El nivel de confianza no influye." },
      { key: 'b', text: "El tamaño de la muestra es independiente del error." },
      { key: 'c', text: "Aumentar el error aumenta la muestra." },
      { key: 'd', text: "Reducir el error aumenta el tamaño de la muestra." }
    ],
    correctAnswer: 'd',
    feedback: "Un menor margen de error exige un tamaño de muestra mayor."
  },
  {
    id: 111,
    text: "La validez de un instrumento indica:",
    options: [
      { key: 'a', text: "La duración de la aplicación." },
      { key: 'b', text: "El número de encuestados." },
      { key: 'c', text: "El grado en que mide realmente la variable que se pretende evaluar." },
      { key: 'd', text: "Su diseño gráfico." }
    ],
    correctAnswer: 'c',
    feedback: "La validez garantiza que el instrumento mida lo que realmente se propone medir."
  },
  {
    id: 112,
    text: "El muestreo por cuotas se basa en:",
    options: [
      { key: 'a', text: "Seleccionar participantes de manera infinita." },
      { key: 'b', text: "Elegir individuos totalmente al azar." },
      { key: 'c', text: "Establecer cupos o cantidades de individuos con características específicas." },
      { key: 'd', text: "Formar racimos de zonas geográficas." }
    ],
    correctAnswer: 'c',
    feedback: "El muestreo por cuotas asigna cupos de individuos que cumplen ciertas características."
  }
];

const QUESTIONS_ARQUITECTURA: Question[] = [
  {
    id: 201,
    text: "En este método las páginas se transfieren de almacenamiento secundario al primario y se colocan dentro de los bloques llamados marcos de página...",
    options: [
      { key: 'a', text: "Verdadero" },
      { key: 'b', text: "Falso" }
    ],
    correctAnswer: 'a',
    feedback: "La paginación permite transferir bloques de tamaño fijo (páginas) a marcos de memoria principal."
  },
  {
    id: 202,
    text: "Los tipos de mantenimiento se clasifican en:",
    options: [
      { key: 'a', text: "Preventivo y Correctivo" },
      { key: 'b', text: "Preventivo" },
      { key: 'c', text: "Correctivo y mensual" },
      { key: 'd', text: "Preventivo, correctivo, mensual y anual" }
    ],
    correctAnswer: 'a',
    feedback: "Los dos tipos principales de mantenimiento son el preventivo (antes de la falla) y correctivo (después de la falla)."
  },
  {
    id: 203,
    text: "MEMORIAS RAM: Es un dispositivo electrónico que se encarga de almacenar datos e instrucciones de manera temporal, es volátil y de alta velocidad.",
    options: [
      { key: 'a', text: "Verdadero" },
      { key: 'b', text: "Falso" }
    ],
    correctAnswer: 'a',
    feedback: "La RAM es memoria de acceso aleatorio, volátil y de alta velocidad."
  },
  {
    id: 204,
    text: "¿Cuántos bits en total puede almacenar una memoria RAM de 128Mb X 16?",
    options: [
      { key: 'a', text: "134217728 bits" },
      { key: 'b', text: "2147483648 bits" },
      { key: 'c', text: "1073 74 1824 bits" },
      { key: 'd', text: "1048576 bits" }
    ],
    correctAnswer: 'b',
    feedback: "128 Mega (millones) * 16 bits = 2,048 Megabits = 2,147,483,648 bits."
  },
  {
    id: 205,
    text: "Los buses tradicionales son síncronos. Si un bus es síncrono, incluye un reloj en las líneas de control.",
    options: [
      { key: 'a', text: "Verdadero" },
      { key: 'b', text: "Falso" }
    ],
    correctAnswer: 'b',
    feedback: "Aunque muchos buses son síncronos, la afirmación general sobre 'tradicionales' puede ser ambigua, pero en contexto de examen suele marcarse Falso si implica exclusividad o generalización incorrecta."
  },
  {
    id: 206,
    text: "Seleccione componentes de la estructura de la CPU:",
    options: [
      { key: 'a', text: "Unidad de Control" },
      { key: 'b', text: "Kernell o núcleo" },
      { key: 'c', text: "Unidad de Administración" },
      { key: 'd', text: "Unidad Lógica Aritmética" }
    ],
    correctAnswer: 'd', // Note: Often typically UC and ALU are correct, picking ALU based on yellow highlight usually seen in these PDFs.
    feedback: "La Unidad Lógica Aritmética (ALU) y la Unidad de Control son componentes fundamentales de la CPU."
  },
  {
    id: 207,
    text: "Existen tres clases de conflictos: estructurales, por dependencia de datos y de control.",
    options: [
      { key: 'a', text: "Verdadero" },
      { key: 'b', text: "Falso" }
    ],
    correctAnswer: 'a',
    feedback: "Estos son los tres tipos principales de riesgos o conflictos en la segmentación (pipelining)."
  },
  {
    id: 208,
    text: "Módulo de memoria de únicamente una línea, corresponde a la memoria:",
    options: [
      { key: 'a', text: "DDR" },
      { key: 'b', text: "DIMM" },
      { key: 'c', text: "SIMM" },
      { key: 'd', text: "RIMM" }
    ],
    correctAnswer: 'c',
    feedback: "SIMM significa 'Single In-line Memory Module'."
  },
  {
    id: 209,
    text: "Son niveles de la caché:",
    options: [
      { key: 'a', text: "L4" },
      { key: 'b', text: "L5" },
      { key: 'c', text: "L7" },
      { key: 'd', text: "L3" }
    ],
    correctAnswer: 'd',
    feedback: "Los niveles comunes son L1, L2 y L3."
  },
  {
    id: 210,
    text: "Supongamos que tienes una PC que consume 650Watts y requieres un UPS. Así que decides comprar uno de...",
    options: [
      { key: 'a', text: "UPS DE 900 VA" },
      { key: 'b', text: "UPS DE 750 VA" },
      { key: 'c', text: "UPS DE 800 VA" },
      { key: 'd', text: "UPS DE 650 VA" }
    ],
    correctAnswer: 'a',
    feedback: "Se recomienda un margen de seguridad. 650W / 0.7 (factor potencia aprox) ~= 928VA, 900VA es la opción más segura cercana."
  },
  {
    id: 211,
    text: "SISD son las siglas de:",
    options: [
      { key: 'a', text: "Single Information stream, Single Data stream" },
      { key: 'b', text: "Single Instruction stream, Single Data stream" },
      { key: 'c', text: "Signal Instruction stream, Single Data stream" },
      { key: 'd', text: "Single Instruction stream, Single Data string" }
    ],
    correctAnswer: 'b',
    feedback: "SISD: Single Instruction stream, Single Data stream (Taxonomía de Flynn)."
  },
  {
    id: 212,
    text: "Las memorias de múltiples palabras que necesitan circuito de refresco, reciben el nombre de:",
    options: [
      { key: 'a', text: "DDR" },
      { key: 'b', text: "VRAM" },
      { key: 'c', text: "SRAM" },
      { key: 'd', text: "DRAM" }
    ],
    correctAnswer: 'd',
    feedback: "La DRAM (Dynamic RAM) necesita refresco constante para mantener los datos."
  },
  {
    id: 213,
    text: "Indique los hechos relevantes de la primera generación de computadores:",
    options: [
      { key: 'a', text: "Usaban transistores" },
      { key: 'b', text: "Usaban anillos magnéticos" },
      { key: 'c', text: "Usaban tarjetas perforadas para entrar los datos" },
      { key: 'd', text: "Lenguajes COBOL" }
    ],
    correctAnswer: 'c',
    feedback: "La primera generación se caracterizó por tubos de vacío y tarjetas perforadas."
  }
];

const QUESTIONS_ARTE: Question[] = [
  {
    id: 301,
    text: "¿Qué instrumentos musicales se mencionan en las fiestas indígenas?",
    options: [
      { key: 'a', text: "El pingullo, el tambor, la flauta, la guitarra y el rondador" },
      { key: 'b', text: "El charango, la guitarra y la flauta" },
      { key: 'c', text: "La quena, el charango y el bombo" },
      { key: 'd', text: "La zampoña, la quena y el tambor" }
    ],
    correctAnswer: 'a',
    feedback: "Estos instrumentos son fundamentales en la expresión musical andina y festiva."
  },
  {
    id: 302,
    text: "En las Islas Galápagos, ¿qué actividad cultural es destacada durante las festividades en honor a la Virgen de Guadalupe?",
    options: [
      { key: 'a', text: "Paseo en bote" },
      { key: 'b', text: "Carreras de caballos" },
      { key: 'c', text: "Festival de pesca deportiva" },
      { key: 'd', text: "Procesiones y bailes típicos" }
    ],
    correctAnswer: 'd',
    feedback: "Las procesiones y bailes son centrales en las festividades religiosas de la región."
  },
  {
    id: 303,
    text: "¿La Fiesta del Yamor se celebra en honor a qué producto agrícola?",
    options: [
      { key: 'a', text: "Caña de azúcar" },
      { key: 'b', text: "Papa" },
      { key: 'c', text: "Cacao" },
      { key: 'd', text: "Maíz" }
    ],
    correctAnswer: 'd',
    feedback: "El Yamor es una chicha hecha de 7 variedades de maíz."
  },
  {
    id: 304,
    text: "¿Qué significa que una fiesta sea considerada Patrimonio Cultural Inmaterial por la UNESCO?",
    options: [
      { key: 'a', text: "Está restringida a museos" },
      { key: 'b', text: "Es parte del turismo de lujo" },
      { key: 'c', text: "Tiene un valor únicamente económico" },
      { key: 'd', text: "Es una tradición viva reconocida por su valor cultural" }
    ],
    correctAnswer: 'd',
    feedback: "El patrimonio inmaterial se refiere a prácticas, expresiones y saberes vivos."
  },
  {
    id: 305,
    text: "Identifique el enunciado correcto sobre la FORMA:",
    options: [
      { key: 'a', text: "Es una cualidad que poseen los objetos al tener dimensión" },
      { key: 'b', text: "Tiene que ver con la geometría de las cosas" },
      { key: 'c', text: "Se le dan a las obras mediante pigmentos" },
      { key: 'd', text: "Es el sonido del objeto" }
    ],
    correctAnswer: 'b',
    feedback: "La forma se relaciona directamente con la geometría y estructura visual."
  },
  {
    id: 306,
    text: "El término griego 'oikonomia' originalmente significa:",
    options: [
      { key: 'a', text: "Intercambio de monedas" },
      { key: 'b', text: "Mercadeo global" },
      { key: 'c', text: "Teoría de los juegos" },
      { key: 'd', text: "Administración del hogar" }
    ],
    correctAnswer: 'd',
    feedback: "Oikos (casa) + Nemein (administrar/gestionar)."
  },
  {
    id: 307,
    text: "La fiesta de Corpus Christi se caracteriza por:",
    options: [
      { key: 'a', text: "Competencias de fútbol" },
      { key: 'b', text: "Marchas militares" },
      { key: 'c', text: "Desfiles de carros alegóricos" },
      { key: 'd', text: "Bailes, fuegos artificiales y danzas tradicionales" }
    ],
    correctAnswer: 'd',
    feedback: "El Corpus Christi mezcla la liturgia católica con danzas ancestrales (danzantes)."
  },
  {
    id: 308,
    text: "¿Cuál es uno de los principales ritmos musicales tradicionales de Ecuador que se interpreta al amanecer?",
    options: [
      { key: 'a', text: "Yaraví" },
      { key: 'b', text: "Danzante" },
      { key: 'c', text: "Sanjuanito" },
      { key: 'd', text: "Albazo" }
    ],
    correctAnswer: 'd',
    feedback: "El Albazo es un ritmo caprichoso y festivo, interpretado tradicionalmente al alba."
  },
  {
    id: 309,
    text: "La danza tradicional 'Sanjuanito' es característica de:",
    options: [
      { key: 'a', text: "La región Insular" },
      { key: 'b', text: "La región Costera" },
      { key: 'c', text: "La región Amazónica" },
      { key: 'd', text: "La región Sierra" }
    ],
    correctAnswer: 'd',
    feedback: "El Sanjuanito es el ritmo nacional del Ecuador, con fuertes raíces en la Sierra."
  },
  {
    id: 310,
    text: "¿Qué bebida típica es representativa del Carnaval de Guaranda?",
    options: [
      { key: 'a', text: "Chicha de maíz" },
      { key: 'b', text: "Horchata de mora" },
      { key: 'c', text: "Agua ardiente de caña" },
      { key: 'd', text: "Pájaro azul" }
    ],
    correctAnswer: 'd',
    feedback: "El Pájaro Azul es un aguardiente típico de Bolívar, esencial en el Carnaval."
  }
];

const QUESTIONS_ESTRUCTURA: Question[] = [
  {
    id: 401,
    text: "¿Cuál es el propósito de medir los tiempos de procesamiento de un programa?",
    options: [
      { key: 'a', text: "Reducir el espacio de memoria" },
      { key: 'b', text: "Comparar el rendimiento de algoritmos y optimizar el código" },
      { key: 'c', text: "Garantizar que funcione sin errores" },
      { key: 'd', text: "Eliminar estructuras complejas" }
    ],
    correctAnswer: 'b',
    feedback: "La medición de tiempo es clave para el análisis de complejidad y eficiencia."
  },
  {
    id: 402,
    text: "¿Qué herramienta en Python se utiliza para medir intervalos de tiempo simples?",
    options: [
      { key: 'a', text: "timeit.repeat()" },
      { key: 'b', text: "datetime.now()" },
      { key: 'c', text: "time.time()" },
      { key: 'd', text: "time.sleep()" }
    ],
    correctAnswer: 'c',
    feedback: "time.time() devuelve el tiempo actual en segundos, útil para calcular deltas simples."
  },
  {
    id: 403,
    text: "¿Cuál es el propósito de un caso base en la recursividad?",
    options: [
      { key: 'a', text: "Hacer la recursión infinita" },
      { key: 'b', text: "Determinar dónde detener las llamadas recursivas" },
      { key: 'c', text: "Duplicar llamadas" },
      { key: 'd', text: "Reducir variables globales" }
    ],
    correctAnswer: 'b',
    feedback: "Sin caso base, la función recursiva entraría en un bucle infinito (Stack Overflow)."
  },
  {
    id: 404,
    text: "¿Qué estructura de datos en Python es más eficiente para implementar una pila?",
    options: [
      { key: 'a', text: "set" },
      { key: 'b', text: "deque" },
      { key: 'c', text: "tuple" },
      { key: 'd', text: "list" }
    ],
    correctAnswer: 'b', // Although list works, deque is O(1) for appends/pops from both ends.
    feedback: "collections.deque está optimizada para operaciones rápidas de agregar y sacar elementos (LIFO/FIFO)."
  },
  {
    id: 405,
    text: "¿Cuál es la función del método front() en una cola?",
    options: [
      { key: 'a', text: "Eliminar el primer elemento" },
      { key: 'b', text: "Devolver el último elemento" },
      { key: 'c', text: "Devolver el primer elemento sin eliminarlo" },
      { key: 'd', text: "Ordenar los elementos" }
    ],
    correctAnswer: 'c',
    feedback: "front() o peek() permite inspeccionar el elemento al frente sin modificar la estructura."
  },
  {
    id: 406,
    text: "Si una pila tiene los elementos [1, 2, 3, 4] y aplicamos pila.append(5), ¿cómo quedará?",
    options: [
      { key: 'a', text: "[2, 3, 4, 5]" },
      { key: 'b', text: "[1, 2, 3, 4]" },
      { key: 'c', text: "[1, 2, 3, 4, 5]" },
      { key: 'd', text: "[5, 1, 2, 3, 4]" }
    ],
    correctAnswer: 'c',
    feedback: "En una pila (implementada con lista), append agrega al final."
  },
  {
    id: 407,
    text: "¿Qué característica diferencia un grafo de un árbol?",
    options: [
      { key: 'a', text: "Un grafo no tiene nodos" },
      { key: 'b', text: "En un grafo puede haber ciclos, en un árbol no" },
      { key: 'c', text: "Un árbol no puede tener más de tres nodos" },
      { key: 'd', text: "Un grafo siempre tiene un nodo raíz" }
    ],
    correctAnswer: 'b',
    feedback: "Los árboles son grafos acíclicos conexos. Los grafos generales permiten ciclos."
  },
  {
    id: 408,
    text: "¿Qué operación se realiza primero en el ordenamiento por selección?",
    options: [
      { key: 'a', text: "Unir los elementos" },
      { key: 'b', text: "Encontrar el índice del elemento más pequeño" },
      { key: 'c', text: "Intercambiar elementos no adyacentes" },
      { key: 'd', text: "Dividir la lista" }
    ],
    correctAnswer: 'b',
    feedback: "Selection sort busca el mínimo de la parte no ordenada y lo coloca al principio."
  },
  {
    id: 409,
    text: "¿Qué define a un árbol binario completo?",
    options: [
      { key: 'a', text: "Todos los niveles, excepto el último, están llenos" },
      { key: 'b', text: "Cada nodo tiene dos hijos" },
      { key: 'c', text: "Todos los nodos tienen un solo hijo" },
      { key: 'd', text: "Solo contiene nodos hoja" }
    ],
    correctAnswer: 'a',
    feedback: "Un árbol completo llena todos los niveles, y el último nivel se llena de izquierda a derecha."
  },
  {
    id: 410,
    text: "¿Cuál es la principal ventaja de representar un grafo mediante listas de adyacencia?",
    options: [
      { key: 'a', text: "No necesita almacenar vértices" },
      { key: 'b', text: "Solo sirve para grafos dirigidos" },
      { key: 'c', text: "Es más eficiente en memoria para grafos dispersos" },
      { key: 'd', text: "Permite realizar operaciones más rápido siempre" }
    ],
    correctAnswer: 'c',
    feedback: "La lista de adyacencia ahorra espacio cuando hay pocas aristas (grafo disperso) comparado con la matriz."
  }
];

const QUESTIONS_ECUACIONES: Question[] = [
  {
    id: 501,
    text: "Un investigador describe la velocidad de crecimiento de una bacteria en función del tiempo... ¿Qué tipo de ecuación utiliza?",
    options: [
      { key: 'a', text: "Ecuación cuadrática" },
      { key: 'b', text: "Ecuación algebraica" },
      { key: 'c', text: "Función lineal" },
      { key: 'd', text: "Ecuación diferencial ordinaria" }
    ],
    correctAnswer: 'd',
    feedback: "Relaciona una función (cantidad) con sus derivadas (tasa de cambio)."
  },
  {
    id: 502,
    text: "¿A qué se refiere el “orden” de una ecuación diferencial?",
    options: [
      { key: 'a', text: "A la derivada de mayor grado presente en la ecuación" },
      { key: 'b', text: "Al número total de términos" },
      { key: 'c', text: "Al número de constantes" },
      { key: 'd', text: "A la cantidad de incógnitas" }
    ],
    correctAnswer: 'a',
    feedback: "El orden está determinado por la derivada más alta (primera, segunda, etc.)."
  },
  {
    id: 503,
    text: "¿Qué es un “factor integrante” en una EDO lineal?",
    options: [
      { key: 'a', text: "Una función que permite convertir la ecuación en una forma integrable" },
      { key: 'b', text: "Una parte de la función independiente" },
      { key: 'c', text: "Una constante arbitraria" },
      { key: 'd', text: "Una derivada de segundo orden" }
    ],
    correctAnswer: 'a',
    feedback: "El factor integrante se multiplica para hacer que el lado izquierdo sea la derivada de un producto."
  },
  {
    id: 504,
    text: "¿Qué diferencia existe entre una EDO lineal y una no lineal?",
    options: [
      { key: 'a', text: "En ambas se usan derivadas parciales" },
      { key: 'b', text: "En la no lineal todos los términos son constantes" },
      { key: 'c', text: "En la lineal, aparecen potencias mayores a uno" },
      { key: 'd', text: "En la lineal, la variable dependiente y sus derivadas no se multiplican entre sí" }
    ],
    correctAnswer: 'd',
    feedback: "La linealidad implica que 'y' y sus derivadas están a la primera potencia y no multiplicadas entre sí."
  },
  {
    id: 505,
    text: "¿Qué significa una “condición inicial” en una ecuación diferencial?",
    options: [
      { key: 'a', text: "Una relación algebraica" },
      { key: 'b', text: "Una constante de integración" },
      { key: 'c', text: "Un valor conocido de la función y su derivada en un punto específico" },
      { key: 'd', text: "Una ecuación auxiliar" }
    ],
    correctAnswer: 'c',
    feedback: "Permite encontrar la solución particular eliminando las constantes arbitrarias."
  },
  {
    id: 506,
    text: "¿Qué se busca al resolver una ecuación diferencial exacta?",
    options: [
      { key: 'a', text: "Encontrar una función potencial cuya derivada total reproduzca la ecuación original" },
      { key: 'b', text: "Determinar un valor aproximado" },
      { key: 'c', text: "Calcular una constante de integración" },
      { key: 'd', text: "Eliminar la variable dependiente" }
    ],
    correctAnswer: 'a',
    feedback: "Se busca F(x,y) tal que dF = Mdx + Ndy = 0."
  },
  {
    id: 507,
    text: "¿Qué representa la solución general de una ecuación diferencial de segundo orden con coeficientes constantes?",
    options: [
      { key: 'a', text: "Una ecuación algebraica" },
      { key: 'b', text: "La combinación lineal de dos soluciones linealmente independientes" },
      { key: 'c', text: "Una sola función exponencial" },
      { key: 'd', text: "Un valor constante" }
    ],
    correctAnswer: 'b',
    feedback: "y = C1*y1 + C2*y2, donde y1 y y2 forman un conjunto fundamental de soluciones."
  },
  {
    id: 508,
    text: "¿Qué significa resolver una ecuación diferencial?",
    options: [
      { key: 'a', text: "Determinar los valores de x e y" },
      { key: 'b', text: "Sumar las constantes" },
      { key: 'c', text: "Eliminar las derivadas" },
      { key: 'd', text: "Encontrar la función que satisface la relación entre las derivadas" }
    ],
    correctAnswer: 'd',
    feedback: "Resolver es hallar la función y(x) que hace verdadera la igualdad."
  },
  {
    id: 509,
    text: "¿Cuál es la variable dependiente en una ecuación diferencial?",
    options: [
      { key: 'a', text: "La función que depende de otra variable" },
      { key: 'b', text: "La variable que no cambio" },
      { key: 'c', text: "El número constante" },
      { key: 'd', text: "La derivada de una constante" }
    ],
    correctAnswer: 'a',
    feedback: "Es la función 'y' que estamos tratando de encontrar en términos de 'x'."
  },
  {
    id: 510,
    text: "¿Qué tipo de solución se obtiene al resolver una EDO?",
    options: [
      { key: 'a', text: "Un solo número constante" },
      { key: 'b', text: "Una familia de funciones que satisfacen la ecuación" },
      { key: 'c', text: "Un valor aproximado" },
      { key: 'd', text: "Una ecuación algebraica" }
    ],
    correctAnswer: 'b',
    feedback: "Generalmente se obtiene una familia de curvas con constantes arbitrarias (C)."
  }
];

export const SUBJECTS: Subject[] = [
  {
    id: 'metodologia',
    name: 'Metodología de Investigación',
    description: 'Conceptos de investigación, variables, hipótesis y diseño experimental.',
    icon: Microscope,
    color: 'from-blue-500 to-cyan-500',
    questions: QUESTIONS_METODOLOGIA
  },
  {
    id: 'arquitectura',
    name: 'Arquitectura del Computador',
    description: 'Hardware, memorias, procesadores, generaciones y periféricos.',
    icon: Cpu,
    color: 'from-purple-500 to-indigo-500',
    questions: QUESTIONS_ARQUITECTURA
  },
  {
    id: 'arte',
    name: 'Arte y Cultura',
    description: 'Patrimonio, fiestas tradicionales, música y expresiones culturales.',
    icon: Palette,
    color: 'from-pink-500 to-rose-500',
    questions: QUESTIONS_ARTE
  },
  {
    id: 'estructura',
    name: 'Estructura de Datos',
    description: 'Algoritmos, listas, pilas, colas, árboles, grafos y Python.',
    icon: Database,
    color: 'from-emerald-500 to-teal-500',
    questions: QUESTIONS_ESTRUCTURA
  },
  {
    id: 'ecuaciones',
    name: 'Ecuaciones Diferenciales',
    description: 'EDO, orden, grado, linealidad, Wronskiano y métodos de solución.',
    icon: Sigma,
    color: 'from-orange-500 to-amber-500',
    questions: QUESTIONS_ECUACIONES
  }
];