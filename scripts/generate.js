const fs = require('fs');
const path = require('path');

const lawsCount = 50;
const newsCount = 50;

function randomDate() {
    const start = new Date(2023, 11, 10).getTime();
    const end = new Date(2026, 1, 18).getTime();
    const date = new Date(start + Math.random() * (end - start));
    return date.toISOString().split('T')[0];
}

const imagesByCategory = {
    'Economía': [
        'https://images.unsplash.com/photo-1526304640581-d334cdbbf45e?q=80&w=1000&auto=format&fit=crop',
        'https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?q=80&w=1000&auto=format&fit=crop',
        'https://images.unsplash.com/photo-1579532537598-459ecdaf39cc?q=80&w=1000&auto=format&fit=crop'
    ],
    'Reforma del Estado': [
        '/images/congreso_argentina.png',
        'https://images.unsplash.com/photo-1589829085413-56de8ae18c73?q=80&w=1000&auto=format&fit=crop',
        'https://images.unsplash.com/photo-1507679622767-cea14ed41372?q=80&w=1000&auto=format&fit=crop'
    ],
    'Desregulación': [
        'https://images.unsplash.com/photo-1451187580459-43490279c0fa?q=80&w=1000&auto=format&fit=crop',
        'https://images.unsplash.com/photo-1554224155-6726b3ff858f?q=80&w=1000&auto=format&fit=crop'
    ],
    'Trabajo': [
        'https://images.unsplash.com/photo-1521587760476-6c12a4b040da?q=80&w=1000&auto=format&fit=crop',
        'https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?q=80&w=1000&auto=format&fit=crop'
    ],
    'Justicia': [
        'https://images.unsplash.com/photo-1589829085413-56de8ae18c73?q=80&w=1000&auto=format&fit=crop',
        'https://images.unsplash.com/photo-1505664159670-4f51952ddc87?q=80&w=1000&auto=format&fit=crop'
    ],
    'Transporte': [
        'https://images.unsplash.com/photo-1436491865332-7a61a109cc05?q=80&w=1000&auto=format&fit=crop',
        'https://images.unsplash.com/photo-1473341304170-971dccb5ac1e?q=80&w=1000&auto=format&fit=crop'
    ],
    'Infraestructura': [
        'https://images.unsplash.com/photo-1504307651254-35680f356dfd?q=80&w=1000&auto=format&fit=crop',
        'https://images.unsplash.com/photo-1541888086925-0c13d7894a4c?q=80&w=1000&auto=format&fit=crop'
    ],
    'Educación': [
        'https://images.unsplash.com/photo-1523050854058-8df90110c9f1?q=80&w=1000&auto=format&fit=crop',
        'https://images.unsplash.com/photo-1503676260728-1c00da094a0b?q=80&w=1000&auto=format&fit=crop'
    ]
};

const lawTopics = [
    { es: 'Reforma Fiscal', en: 'Fiscal Reform', cat: 'Economía' },
    { es: 'Desregulación del Comercio', en: 'Trade Deregulation', cat: 'Desregulación' },
    { es: 'Privatización Estructural', en: 'Structural Privatization', cat: 'Reforma del Estado' },
    { es: 'Modernización Laboral', en: 'Labor Modernization', cat: 'Trabajo' },
    { es: 'Incentivos a la Inversión', en: 'Investment Incentives', cat: 'Economía' },
    { es: 'Reforma del Código Penal', en: 'Penal Code Reform', cat: 'Justicia' },
    { es: 'Ley de Presupuesto', en: 'Budget Law', cat: 'Economía' },
    { es: 'Apertura de Cielos', en: 'Open Skies', cat: 'Transporte' },
    { es: 'Plan de Obras Privadas', en: 'Private Works Plan', cat: 'Infraestructura' },
    { es: 'Vouchers Educativos', en: 'Educational Vouchers', cat: 'Educación' }
];

const lawPrefixes = [
    { es: 'Decreto Reglamentario para', en: 'Regulatory Decree for' },
    { es: 'Resolución Conjunta sobre', en: 'Joint Resolution on' },
    { es: 'Modificación a la', en: 'Modification to the' },
    { es: 'Implementación de', en: 'Implementation of' }
];

const newsPrefixes = [
    { es: 'Histórico hito en', en: 'Historic milestone in' },
    { es: 'Avance clave para', en: 'Key advance for' },
    { es: 'Resultados positivos sobre', en: 'Positive results on' },
    { es: 'El Ministro anuncia', en: 'The Minister announces' }
];

function getRandomItem(arr) {
    return arr[Math.floor(Math.random() * arr.length)];
}

const realLaws = [
    {
        id: "ley-reforma-laboral-2026",
        title: { es: "Aprobación de la Reforma Laboral Integral", en: "Approval of the Comprehensive Labor Reform" },
        description: {
            es: "Una medida histórica muy debatida que trae cambios clave como el 'Banco de Horas' y el Fondo de Asistencia Laboral. La idea es que contratar sea más fácil y menos riesgoso para las Pymes, buscando que haya más trabajo en blanco y menos miedos a la hora de dar empleo.",
            en: "A highly debated historic measure bringing key changes like the 'Time Bank' and the Labor Assistance Fund. The idea is to make hiring easier and less risky for SMEs, seeking more formal employment and less fear when creating jobs."
        },
        date: "2026-02-18", status: "active", category: "Trabajo", imageUrl: "https://images.unsplash.com/photo-1521587760476-6c12a4b040da?q=80&w=1000&auto=format&fit=crop",
        analytics: {
            historical: { es: "Durante décadas, la legislación laboral del país fue considerada estricta, lo que provocó una alta tasa de trabajo informal (en negro) cercana al 40% debido al miedo a los juicios laborales que quebraban PyMEs enteras.", en: "For decades, the country's labor legislation was considered strict, leading to a high rate of informal work (off the books) close to 40% due to the fear of labor lawsuits that bankrupted entire SMEs." },
            pros: { es: "Crea mayor flexibilidad, fomenta la formalización de millones de trabajadores, reduce drásticamente el costo de despidos (reemplazado por un fondo), y aumenta el período de prueba para dinamizar nuevas contrataciones.", en: "Creates greater flexibility, encourages the formalization of millions of workers, drastically reduces the cost of dismissals (replaced by a fund), and increases the trial period to boost new hiring." },
            cons: { es: "Los sindicatos tradicionales consideran que atenta contra derechos adquiridos. Podría haber mayor volatilidad en la rotación de empleos en rubros poco especializados.", en: "Traditional unions consider it a violation of acquired rights. There could be greater volatility in job turnover in low-skilled sectors." }
        }
    },
    {
        id: "dnu-49-2026-energia",
        title: { es: "DNU 49/2026: Emergencia Energética Extendida", en: "DNU 49/2026: Extended Energy Emergency" },
        description: {
            es: "Este decreto extiende el estado de alerta en materia de energía hasta el 2027. Básicamente, le da al gobierno herramientas más rápidas para evitar cortes de luz y gas, asegurando que las obras de infraestructura avancen sin tanta burocracia.",
            en: "This decree extends the state of alert regarding energy until 2027. Basically, it gives the government faster tools to prevent electricity and gas cuts, ensuring infrastructure works advance without as much bureaucracy."
        },
        date: "2026-01-26", status: "active", category: "Infraestructura", imageUrl: "https://images.unsplash.com/photo-1473341304170-971dccb5ac1e?q=80&w=1000&auto=format&fit=crop",
        analytics: {
            historical: { es: "El sistema argentino de energía ha sufrido desinversión crónica y congelamiento de tarifas en el pasado, llevando a redes de transmisión saturadas y cortes veraniegos.", en: "The Argentine energy system has suffered chronic disinvestment and tariff freezes in the past, leading to saturated transmission networks and summer power outages." },
            pros: { es: "Permite al Gobierno aplicar recursos urgentes, importar energía ágilmente si es necesario y reestructurar licitaciones de gasoductos críticos en tiempo récord.", en: "Allows the Government to apply urgent resources, import energy swiftly if necessary, and restructure critical gas pipeline tenders in record time." },
            cons: { es: "Mantiene un estado de 'excepción' que concentra poder en el Ejecutivo, y podría encarecer las tarifas finales debido a la quita de los subsidios sistémicos.", en: "Maintains a state of 'exception' that concentrates power in the Executive, and could make final tariffs more expensive due to the removal of systemic subsidies." }
        }
    },
    {
        id: "ley-antimafia-seguridad",
        title: { es: "Ley Antimafia y de Reiterancia", en: "Anti-Mafia and Recidivism Law" },
        description: {
            es: "Un paquete de medidas diseñado para que los delincuentes que cometen delitos de forma repetida no salgan más por la 'puerta giratoria'. Además, se crea un marco durísimo para desarmar organizaciones dedicadas al narcotráfico, inspirándose en leyes internacionales.",
            en: "A package of measures designed so that criminals who repeatedly commit crimes stop walking out through the 'revolving door'. Additionally, it creates a very tough framework to dismantle drug trafficking organizations, inspired by international laws."
        },
        date: "2025-11-20", status: "active", category: "Justicia", imageUrl: "https://images.unsplash.com/photo-1505664159670-4f51952ddc87?q=80&w=1000&auto=format&fit=crop",
        analytics: {
            historical: { es: "La doctrina penal zaffaroniana y los procesos lentos de la justicia crearon el fenómeno de la 'puerta giratoria': criminales apresados por robar múltiples veces eran liberados el mismo día debido a que cada delito individual era 'excarcelable'.", en: "The Zaffaronian penal doctrine and slow justice processes created the 'revolving door' phenomenon: criminals arrested for robbing multiple times were released the same day because each individual crime was 'bailable'." },
            pros: { es: "Saca a criminales seriales de las calles permanentemente, y da herramientas federales estilo RICO de EE.UU para incautar bienes de cárteles enteros condenando a todos sus miembros.", en: "Takes serial criminals off the streets permanently, and provides US-style RICO federal tools to seize assets from entire cartels, convicting all its members." },
            cons: { es: "Generará una presión enorme sobre el sistema carcelario argentino que ya se encuentra sobrepoblado. Requiere gran inversión en nuevas penitenciarías de alta seguridad.", en: "Will generate enormous pressure on the Argentine prison system which is already overcrowded. Requires huge investment in new high-security penitentiaries." }
        }
    },
    {
        id: "ley-27800-presupuesto-2026",
        title: { es: "Ley de Presupuesto General 2026: Déficit Cero", en: "2026 General Budget Law: Zero Deficit" },
        description: { es: "Aprobación del presupuesto nacional para 2026, sosteniendo déficit cero.", en: "Approval of the national budget for 2026, maintaining zero deficit." },
        date: "2025-12-18", status: "active", category: "Economía", imageUrl: "https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?q=80&w=1000&auto=format&fit=crop",
        analytics: {
            historical: { es: "Históricamente, el país gastó más de lo que recaudó sistemáticamente, cubriéndolo con deuda o impresión de billetes indiscriminada, creando inflación galopante.", en: "Historically, the country spent more than it collected systematically, covering it with debt or indiscriminate money printing, creating galloping inflation." },
            pros: { es: "Garantiza estabilidad cambiaria, frena el motor primario de la inflación en la raíz y asegura el pago de compromisos internacionales.", en: "Guarantees exchange rate stability, halts the primary engine of inflation at its root, and ensures the payment of international commitments." },
            cons: { es: "Congela los presupuestos de entes descentralizados limitando obras públicas estatales no críticas a casi su totalidad y forzando austeridad drástica en estamentos menores.", en: "Freezes the budgets of decentralized entities limiting non-critical state public works almost entirely and forcing drastic austerity in lower administrative levels." }
        }
    },
    {
        id: "ley-27742-bases",
        title: { es: "Ley Bases y Puntos de Partida", en: "Law of Bases and Starting Points" },
        description: { es: "Ley histórica para desregular la economía y establecer el RIGI.", en: "Historic law to deregulate the economy and establish RIGI." },
        date: "2024-07-08", status: "active", category: "Reforma del Estado", imageUrl: "https://images.unsplash.com/photo-1541872703874-fa7252ce7f48?q=80&w=1000&auto=format&fit=crop",
        analytics: {
            historical: { es: "El sector productivo privado enfrentaba cerca de 22.000 trabas administrativas corporativas para exportar, importar e invertir montos mayores a $200M USD.", en: "The private productive sector faced around 22,000 corporate administrative hurdles to export, import, and invest amounts over $200M USD." },
            pros: { es: "El Régimen de Incentivo (RIGI) brinda estabilidad jurídica por 30 años en impuestos y aduanas a grandes empresas para Vaca Muerta, Cobre y Litio. Privatiza flotas estatales deficitarias.", en: "The Incentive Regime (RIGI) provides legal stability for 30 years in taxes and customs to large companies for Vaca Muerta, Copper, and Lithium. Privatizes deficit state fleets." },
            cons: { es: "Oposición medioambiental ante la agresiva exploración de recursos primarios, además del reproche por competencia desleal de industrias locales medianas que no entran al régimen RIGI.", en: "Environmental opposition against aggressive exploration of primary resources, plus reproach for unfair competition from medium local industries that do not enter the RIGI regime." }
        }
    },
    {
        id: "dnu-70-2023",
        title: { es: "DNU 70/2023: Reconstrucción de la Economía", en: "DNU 70/2023: Reconstruction of the Economy" },
        description: { es: "Decreto fundacional que eliminó regulaciones como la Ley de Alquileres.", en: "Foundational decree that eliminated regulations such as the Rent Law." },
        date: "2023-12-21", status: "active", category: "Desregulación", imageUrl: "https://images.unsplash.com/photo-1589829085413-56de8ae18c73?q=80&w=1000&auto=format&fit=crop",
        analytics: {
            historical: { es: "Instrumentación relámpago en Diciembre 2023 luego de asumir el poder, desregulando Prepagas, Alquileres, Comercio Interior y Política Aerocomercial de un solo tajo.", en: "Lightning instrumentation in December 2023 after assuming power, deregulating Prepaid Health, Rentals, Internal Commerce, and Aerocommercial Policy in one fell swoop." },
            pros: { es: "Aumentó en un 200% la oferta de propiedades de alquiler en la Capital. Modernizó el sistema de farmacias e impulsó la apertura de cielos libres (low-cost).", en: "Increased the supply of rental properties in the Capital by 200%. Modernized the pharmacy system and promoted the opening of free skies (low-cost)." },
            cons: { es: "Polémica jurídica sobre la 'Necesidad y Urgencia' para saltar al Congreso, resultando en un revés de la corte que frenó temporalmente su capítulo de leyes de trabajo originales.", en: "Legal controversy over the 'Necessity and Urgency' to bypass Congress, resulting in a court setback that temporarily halted its original labor law chapter." }
        }
    }
];

const realNews = [
    {
        id: "news-feb-2026-fmi-respaldo",
        title: { es: "El FMI respalda la profunda agenda de reformas de Milei", en: "IMF backs Milei's deep reform agenda" },
        summary: {
            es: "El Fondo Monetario Internacional salió a aplaudir públicamente el plan económico. Para la economía de tu casa, esto es una señal de confianza que ayuda a que lleguen inversiones externas y la plata valga más a futuro.",
            en: "The International Monetary Fund publicly applauded the economic plan. For your household economy, this is a sign of trust that helps foreign investments arrive and makes your money worth more in the future."
        },
        date: "2026-02-17", imageUrl: "https://images.unsplash.com/photo-1579532537598-459ecdaf39cc?q=80&w=1000&auto=format&fit=crop",
        analytics: {
            historical: { es: "Argentina tiene la deuda viva más grande con el organismo, que fue constantemente renegociada de forma tortuosa debido a incumplimientos pasados seriales de los compromisos fiscales de otros mandatos.", en: "Argentina has the largest live debt with the organization, which was constantly tortuously renegotiated due to serial past breaches of fiscal commitments in other terms." },
            pros: { es: "Facilita la salida total del CEPO cambiario, asegura líneas crediticias de emergencia y baja profundamente el Riesgo País abaratando créditos privados para empresas locales.", en: "Facilitates the total exit from the exchange rate CEPO, ensures emergency credit lines, and deeply lowers the Country Risk, cheapening private credits for local businesses." },
            cons: { es: "El FMI insiste continuamente que no cesar en el ajuste social podría mellar las encuestas populares o causar un daño en el tramo de pobreza estructural en el corto plazo mitigable.", en: "The IMF continuously insists that not stopping in social adjustment could dent popular polls or cause damage in the structural poverty segment in the short mitigable term." }
        }
    },
    {
        id: "news-feb-2026-superavit",
        title: { es: "Acumulación récord de reservas en febrero 2026", en: "Record accumulation of reserves in February 2026" },
        summary: { es: "Las políticas monetarias consolidan el superávit y la reducción de inflación sostenida.", en: "Monetary policies consolidate the surplus and sustained inflation reduction." },
        date: "2026-02-15", imageUrl: "https://images.unsplash.com/photo-1526304640581-d334cdbbf45e?q=80&w=1000&auto=format&fit=crop",
        analytics: {
            historical: { es: "Las Reservas Netas del BCRA en Diciembre 2023 eran negativas en cerca de -$11.500 Millones USD, posicionando al país al filo de una hiperinflación monetaria.", en: "The Net Reserves of the BCRA in December 2023 were negative by around -$11.500 Million USD, positioning the country on the edge of monetary hyperinflation." },
            pros: { es: "El escudo financiero permite sostener en el tiempo las importaciones. Dispara los precios de los bonos argentinos en el exterior, atrayendo capitales especulativos al país. Logro de equilibrio sólido monetario.", en: "The financial shield allows sustaining imports over time. Shoots up the prices of Argentine bonds abroad, attracting speculative capitals to the country. Achievement of solid monetary balance." },
            cons: { es: "La alta acumulación forzada viene acompañada del cepo blend y retraso cambiario a los exportadores agricultores que aún sienten fuerte la merma tributaria.", en: "The high forced accumulation comes accompanied by the blend cepo and exchange delay to agricultural exporters who still strongly feel the tributary decline." }
        }
    },
    {
        id: "news-jan-2026-grandeza",
        title: { es: "Decreto 56/2026: Año de la Grandeza Argentina", en: "Decree 56/2026: Year of Argentine Greatness" },
        summary: {
            es: "El gobierno oficializó que este 2026 será dedicado a consolidar todo el esfuerzo hecho en la etapa de estabilización. Todos los papeles oficiales llevarán esta marca con miras a un fuerte crecimiento económico que empiece a sentirse pronto en los bolsillos.",
            en: "The government made it official that this 2026 will be dedicated to consolidating all the effort made in the stabilization phase. All official papers will bear this mark with a view to a strong economic growth that will begin to be felt soon."
        },
        date: "2026-01-29", imageUrl: "https://images.unsplash.com/photo-1541872703874-fa7252ce7f48?q=80&w=1000&auto=format&fit=crop",
        analytics: {
            historical: { es: "Tras la dura estabilización y el 'Año Defensa de la Constitución 2024' y 'Año Reconstrucción 2025', el gobierno instaura el mote semiótico final dando a entender que los sacrificios acabaron para dar lugar a los resultados reales de producción.", en: "After the hard stabilization and the 'Year Defense of the Constitution 2024' and 'Year Reconstruction 2025', the government establishes the final semiotic nickname implying that the sacrifices are over to make room for real production results." },
            pros: { es: "Instala en la ciudadanía expectativas macro positivas (Bullish). Comunica unidad y norte claro para las oficinas y corporaciones transnacionales. Reafirma rumbo definitivo de gestión liberal sin dar un paso atrás.", en: "Installs positive macro expectations (Bullish) in citizenship. Communicates unity and clear north for offices and transnational corporations. Reaffirms definitive liberal management course without taking a step back." },
            cons: { es: "Si las previsiones de alto crecimiento del PIB anual no concuerdan contundentemente hacia final del calendario, puede convertirse en un boomerang político fuerte frente al desgaste de salarios privados.", en: "If the forecasts of high annual GDP growth do not match overwhelmingly towards the end of the calendar, it can become a strong political boomerang facing the wear of private salaries." }
        }
    },
    {
        id: "news-jan-2026-digitalizacion",
        title: { es: "El 100% de los trámites nacionales son digitales", en: "100% of national procedures are digital" },
        summary: { es: "Toda la burocracia estatal puede gestionarse desde MiArgentina a partir de 2026.", en: "All state bureaucracy can be managed from MiArgentina as of 2026." },
        date: "2026-01-20", imageUrl: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?q=80&w=1000&auto=format&fit=crop",
        analytics: {
            historical: { es: "Atraso sistémico en modernización. Los ciudadanos de las afueras debían viajar físicamente 600km a Buenos Aires para aprobar validaciones o certificaciones gubernamentales específicas.", en: "Systemic delay in modernization. Outskirts citizens had to physically travel 600km to Buenos Aires to approve specific government validations or certifications." },
            pros: { es: "Ahorro incalculable de horas-hombre. Se cortó de raíz el negocio oscuro y monopolio de los gestores que tramitaban expedientes pagando coimas. Reducción gigantesca en uso y compra de papeles e impresoras estatales.", en: "Incalculable savings of man-hours. The dark business and monopoly of managers who processed files paying bribes was cut at roots. Gigantic reduction in use and purchase of papers and state printers." },
            cons: { es: "Brecha tecnológica: una porción de adultos mayores sin alfabetización digital tiene severas frustraciones al verse obligados a tramites dactilares o biométricos desde el teléfono celular inteligente.", en: "Technological gap: a portion of older adults without digital literacy has severe frustrations when forced to finger or biometric procedures from the smart cell phone." }
        }
    },
    {
        id: "news-dec-2025-fbi-argentino",
        title: { es: "Creación de la Agencia Federal (El 'FBI Argentino')", en: "Creation of the Federal Agency (The 'Argentine FBI')" },
        summary: {
            es: "Para que camines más tranquilo por la calle, se está armando una fuerza de élite especializada en perseguir mafias, narcos y terroristas, reestructurando a la policía para que tengan los mejores recursos al estilo de las grandes potencias mundiales.",
            en: "So you can walk more safely on the street, an elite force specialized in pursuing mafias, narcos, and terrorists is being assembled, restructuring the police to have the best resources in the style of world powers."
        },
        date: "2025-12-05", imageUrl: "https://images.unsplash.com/photo-1589829085413-56de8ae18c73?q=80&w=1000&auto=format&fit=crop",
        analytics: {
            historical: { es: "Fuerzas inconexas, obsoletas tecnológicamente y corrompidas, que trabajaban como 'compartimentos estancos'. No cruzaban expedientes ni inteligencia entre Gendarmería, Prefectura y Federal.", en: "Disconnected forces, technologically obsolete and corrupted, which worked as 'watertight compartments'. Did not cross files nor intelligence between Gendarmerie, Prefecture, and Federal." },
            pros: { es: "Centralización del big-data criminal en software top-tier. Especialistas hiper-calificados que actúan rápido, desbaratando a líderes financieros de organizaciones terroristas como nunca antes se había medido.", en: "Centralization of criminal big-data in top-tier software. Hyper-qualified specialists acting fast, disrupting financial leaders of terrorist organizations like never before measured." },
            cons: { es: "Costos muy elevados de armamento y capacitación internacional con agencias americanas e israelíes, más recelos internos entre las cúpulas antiguas por la quita de su soberanía jurisdiccional histórica previa.", en: "Very high costs of weaponry and international training with American and Israeli agencies, plus internal mistrust among ancient leaderships for the removal of their previous historic jurisdictional sovereignty." }
        }
    }
];

// Fallback logic for generic generation items
const genericAnalytics = {
    historical: { es: "Datos en revisión. Los eventos fueron registrados durante uno de los periodos de mayor celeridad legislativa desde la hiperinflación de 1989. Históricamente estos rubros estuvieron fuertemente estatizados.", en: "Data under review. Events were registered during one of the periods of highest legislative speed since the 1989 hyperinflation. Historically these fields were strongly state-owned." },
    pros: { es: "Se orientan sistemáticamente hacia el superávit, desregulación de aduanas e incentivos por libre competencia en vez de cepos, bajando el peso del estado sobre el ciudadano de a pie.", en: "They are systematically oriented towards surplus, customs deregulation, and free competition incentives instead of cepos, lowering the weight of the state on the ordinary citizen." },
    cons: { es: "Transformaciones veloces que requieren un proceso empinado de adaptabilidad empresarial, además de ajustes severos en recortes de gasto público y coparticipación que tensan las economías cerradas provinciales.", en: "Fast transformations requiring a steep business adaptability process, besides severe adjustments in public spending cuts and co-participation that tense closed provincial economies." }
};

let lawsOutput = [...realLaws];
let newsOutput = [...realNews];

for (let i = 1; i <= lawsCount; i++) {
    const prefix = getRandomItem(lawPrefixes);
    const topic = getRandomItem(lawTopics);
    const imgList = imagesByCategory[topic.cat] || imagesByCategory['Reforma del Estado'];
    const img = getRandomItem(imgList);

    lawsOutput.push({
        id: "law-generated-" + i,
        title: { es: prefix.es + " " + topic.es, en: prefix.en + " " + topic.en },
        description: { es: "Normativa estratégica enfocada en " + topic.es.toLowerCase() + " para impulsar el desarrollo de la Nación y estabilizar los márgenes institucionales.", en: "Strategic regulation focused on " + topic.en.toLowerCase() + " to boost the Nation's development and stabilize institutional margins." },
        date: randomDate(), status: 'active', category: topic.cat, imageUrl: img,
        analytics: genericAnalytics
    });
}

for (let i = 1; i <= newsCount; i++) {
    const prefix = getRandomItem(newsPrefixes);
    const topic = getRandomItem(lawTopics);
    const imgList = imagesByCategory[topic.cat] || imagesByCategory['Desregulación'];
    const img = getRandomItem(imgList);

    newsOutput.push({
        id: "news-generated-" + i,
        title: { es: prefix.es + " " + topic.es.toLowerCase(), en: prefix.en + " " + topic.en.toLowerCase() },
        summary: { es: "El gobierno presentó un detallado informe sobre " + topic.es.toLowerCase() + ", demostrando con cifras oficiales el impacto positivo generalizado en la sociedad civil.", en: "The government presented a detailed report on " + topic.en.toLowerCase() + ", demonstrating with official figures the widespread positive impact on civil society." },
        date: randomDate(), imageUrl: img,
        analytics: genericAnalytics
    });
}

// Fixed sort: newest first (descending)
lawsOutput.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
newsOutput.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());

let fileContent = "export type AnalyticsData = { historical: Record<'es' | 'en', string>; pros: Record<'es' | 'en', string>; cons: Record<'es' | 'en', string>; };\n\n";
fileContent += "export type LawItem = { id: string; title: Record<'es' | 'en', string>; description: Record<'es' | 'en', string>; date: string; status: 'active' | 'pending' | 'repealed'; category: string; imageUrl?: string; analytics?: AnalyticsData; };\n\n";
fileContent += "export type NewsItem = { id: string; title: Record<'es' | 'en', string>; summary: Record<'es' | 'en', string>; date: string; imageUrl?: string; analytics?: AnalyticsData; };\n\n";
fileContent += "export const MOCK_LAWS: LawItem[] = " + JSON.stringify(lawsOutput, null, 2) + ";\n\n";
fileContent += "export const MOCK_NEWS: NewsItem[] = " + JSON.stringify(newsOutput, null, 2) + ";\n";

fs.writeFileSync(path.join(__dirname, '..', 'src', 'data', 'mockData.ts'), fileContent);
console.log('Mock data + Analytics generated successfully!');
