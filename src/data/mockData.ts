export type AnalyticsData = { historical: Record<'es' | 'en', string>; pros: Record<'es' | 'en', string>; cons: Record<'es' | 'en', string>; };

export type LawItem = { id: string; title: Record<'es' | 'en', string>; description: Record<'es' | 'en', string>; date: string; status: 'active' | 'pending' | 'repealed'; category: string; imageUrl?: string; analytics?: AnalyticsData; };

export type NewsItem = { id: string; title: Record<'es' | 'en', string>; summary: Record<'es' | 'en', string>; date: string; imageUrl?: string; analytics?: AnalyticsData; };

export const MOCK_LAWS: LawItem[] = [
  {
    "id": "ley-reforma-laboral-2026",
    "title": {
      "es": "Aprobación de la Reforma Laboral Integral",
      "en": "Approval of the Comprehensive Labor Reform"
    },
    "description": {
      "es": "Una medida histórica muy debatida que trae cambios clave como el 'Banco de Horas' y el Fondo de Asistencia Laboral. La idea es que contratar sea más fácil y menos riesgoso para las Pymes, buscando que haya más trabajo en blanco y menos miedos a la hora de dar empleo.",
      "en": "A highly debated historic measure bringing key changes like the 'Time Bank' and the Labor Assistance Fund. The idea is to make hiring easier and less risky for SMEs, seeking more formal employment and less fear when creating jobs."
    },
    "date": "2026-02-18",
    "status": "active",
    "category": "Trabajo",
    "imageUrl": "https://images.unsplash.com/photo-1521587760476-6c12a4b040da?q=80&w=1000&auto=format&fit=crop",
    "analytics": {
      "historical": {
        "es": "Durante décadas, la legislación laboral del país fue considerada estricta, lo que provocó una alta tasa de trabajo informal (en negro) cercana al 40% debido al miedo a los juicios laborales que quebraban PyMEs enteras.",
        "en": "For decades, the country's labor legislation was considered strict, leading to a high rate of informal work (off the books) close to 40% due to the fear of labor lawsuits that bankrupted entire SMEs."
      },
      "pros": {
        "es": "Crea mayor flexibilidad, fomenta la formalización de millones de trabajadores, reduce drásticamente el costo de despidos (reemplazado por un fondo), y aumenta el período de prueba para dinamizar nuevas contrataciones.",
        "en": "Creates greater flexibility, encourages the formalization of millions of workers, drastically reduces the cost of dismissals (replaced by a fund), and increases the trial period to boost new hiring."
      },
      "cons": {
        "es": "Los sindicatos tradicionales consideran que atenta contra derechos adquiridos. Podría haber mayor volatilidad en la rotación de empleos en rubros poco especializados.",
        "en": "Traditional unions consider it a violation of acquired rights. There could be greater volatility in job turnover in low-skilled sectors."
      }
    }
  },
  {
    "id": "law-generated-45",
    "title": {
      "es": "Implementación de Reforma del Código Penal",
      "en": "Implementation of Penal Code Reform"
    },
    "description": {
      "es": "Normativa estratégica enfocada en reforma del código penal para impulsar el desarrollo de la Nación y estabilizar los márgenes institucionales.",
      "en": "Strategic regulation focused on penal code reform to boost the Nation's development and stabilize institutional margins."
    },
    "date": "2026-02-10",
    "status": "active",
    "category": "Justicia",
    "imageUrl": "https://images.unsplash.com/photo-1505664159670-4f51952ddc87?q=80&w=1000&auto=format&fit=crop",
    "analytics": {
      "historical": {
        "es": "Datos en revisión. Los eventos fueron registrados durante uno de los periodos de mayor celeridad legislativa desde la hiperinflación de 1989. Históricamente estos rubros estuvieron fuertemente estatizados.",
        "en": "Data under review. Events were registered during one of the periods of highest legislative speed since the 1989 hyperinflation. Historically these fields were strongly state-owned."
      },
      "pros": {
        "es": "Se orientan sistemáticamente hacia el superávit, desregulación de aduanas e incentivos por libre competencia en vez de cepos, bajando el peso del estado sobre el ciudadano de a pie.",
        "en": "They are systematically oriented towards surplus, customs deregulation, and free competition incentives instead of cepos, lowering the weight of the state on the ordinary citizen."
      },
      "cons": {
        "es": "Transformaciones veloces que requieren un proceso empinado de adaptabilidad empresarial, además de ajustes severos en recortes de gasto público y coparticipación que tensan las economías cerradas provinciales.",
        "en": "Fast transformations requiring a steep business adaptability process, besides severe adjustments in public spending cuts and co-participation that tense closed provincial economies."
      }
    }
  },
  {
    "id": "dnu-49-2026-energia",
    "title": {
      "es": "DNU 49/2026: Emergencia Energética Extendida",
      "en": "DNU 49/2026: Extended Energy Emergency"
    },
    "description": {
      "es": "Este decreto extiende el estado de alerta en materia de energía hasta el 2027. Básicamente, le da al gobierno herramientas más rápidas para evitar cortes de luz y gas, asegurando que las obras de infraestructura avancen sin tanta burocracia.",
      "en": "This decree extends the state of alert regarding energy until 2027. Basically, it gives the government faster tools to prevent electricity and gas cuts, ensuring infrastructure works advance without as much bureaucracy."
    },
    "date": "2026-01-26",
    "status": "active",
    "category": "Infraestructura",
    "imageUrl": "https://images.unsplash.com/photo-1473341304170-971dccb5ac1e?q=80&w=1000&auto=format&fit=crop",
    "analytics": {
      "historical": {
        "es": "El sistema argentino de energía ha sufrido desinversión crónica y congelamiento de tarifas en el pasado, llevando a redes de transmisión saturadas y cortes veraniegos.",
        "en": "The Argentine energy system has suffered chronic disinvestment and tariff freezes in the past, leading to saturated transmission networks and summer power outages."
      },
      "pros": {
        "es": "Permite al Gobierno aplicar recursos urgentes, importar energía ágilmente si es necesario y reestructurar licitaciones de gasoductos críticos en tiempo récord.",
        "en": "Allows the Government to apply urgent resources, import energy swiftly if necessary, and restructure critical gas pipeline tenders in record time."
      },
      "cons": {
        "es": "Mantiene un estado de 'excepción' que concentra poder en el Ejecutivo, y podría encarecer las tarifas finales debido a la quita de los subsidios sistémicos.",
        "en": "Maintains a state of 'exception' that concentrates power in the Executive, and could make final tariffs more expensive due to the removal of systemic subsidies."
      }
    }
  },
  {
    "id": "law-generated-11",
    "title": {
      "es": "Decreto Reglamentario para Modernización Laboral",
      "en": "Regulatory Decree for Labor Modernization"
    },
    "description": {
      "es": "Normativa estratégica enfocada en modernización laboral para impulsar el desarrollo de la Nación y estabilizar los márgenes institucionales.",
      "en": "Strategic regulation focused on labor modernization to boost the Nation's development and stabilize institutional margins."
    },
    "date": "2026-01-02",
    "status": "active",
    "category": "Trabajo",
    "imageUrl": "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?q=80&w=1000&auto=format&fit=crop",
    "analytics": {
      "historical": {
        "es": "Datos en revisión. Los eventos fueron registrados durante uno de los periodos de mayor celeridad legislativa desde la hiperinflación de 1989. Históricamente estos rubros estuvieron fuertemente estatizados.",
        "en": "Data under review. Events were registered during one of the periods of highest legislative speed since the 1989 hyperinflation. Historically these fields were strongly state-owned."
      },
      "pros": {
        "es": "Se orientan sistemáticamente hacia el superávit, desregulación de aduanas e incentivos por libre competencia en vez de cepos, bajando el peso del estado sobre el ciudadano de a pie.",
        "en": "They are systematically oriented towards surplus, customs deregulation, and free competition incentives instead of cepos, lowering the weight of the state on the ordinary citizen."
      },
      "cons": {
        "es": "Transformaciones veloces que requieren un proceso empinado de adaptabilidad empresarial, además de ajustes severos en recortes de gasto público y coparticipación que tensan las economías cerradas provinciales.",
        "en": "Fast transformations requiring a steep business adaptability process, besides severe adjustments in public spending cuts and co-participation that tense closed provincial economies."
      }
    }
  },
  {
    "id": "law-generated-12",
    "title": {
      "es": "Modificación a la Modernización Laboral",
      "en": "Modification to the Labor Modernization"
    },
    "description": {
      "es": "Normativa estratégica enfocada en modernización laboral para impulsar el desarrollo de la Nación y estabilizar los márgenes institucionales.",
      "en": "Strategic regulation focused on labor modernization to boost the Nation's development and stabilize institutional margins."
    },
    "date": "2025-12-31",
    "status": "active",
    "category": "Trabajo",
    "imageUrl": "https://images.unsplash.com/photo-1521587760476-6c12a4b040da?q=80&w=1000&auto=format&fit=crop",
    "analytics": {
      "historical": {
        "es": "Datos en revisión. Los eventos fueron registrados durante uno de los periodos de mayor celeridad legislativa desde la hiperinflación de 1989. Históricamente estos rubros estuvieron fuertemente estatizados.",
        "en": "Data under review. Events were registered during one of the periods of highest legislative speed since the 1989 hyperinflation. Historically these fields were strongly state-owned."
      },
      "pros": {
        "es": "Se orientan sistemáticamente hacia el superávit, desregulación de aduanas e incentivos por libre competencia en vez de cepos, bajando el peso del estado sobre el ciudadano de a pie.",
        "en": "They are systematically oriented towards surplus, customs deregulation, and free competition incentives instead of cepos, lowering the weight of the state on the ordinary citizen."
      },
      "cons": {
        "es": "Transformaciones veloces que requieren un proceso empinado de adaptabilidad empresarial, además de ajustes severos en recortes de gasto público y coparticipación que tensan las economías cerradas provinciales.",
        "en": "Fast transformations requiring a steep business adaptability process, besides severe adjustments in public spending cuts and co-participation that tense closed provincial economies."
      }
    }
  },
  {
    "id": "ley-27800-presupuesto-2026",
    "title": {
      "es": "Ley de Presupuesto General 2026: Déficit Cero",
      "en": "2026 General Budget Law: Zero Deficit"
    },
    "description": {
      "es": "Aprobación del presupuesto nacional para 2026, sosteniendo déficit cero.",
      "en": "Approval of the national budget for 2026, maintaining zero deficit."
    },
    "date": "2025-12-18",
    "status": "active",
    "category": "Economía",
    "imageUrl": "https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?q=80&w=1000&auto=format&fit=crop",
    "analytics": {
      "historical": {
        "es": "Históricamente, el país gastó más de lo que recaudó sistemáticamente, cubriéndolo con deuda o impresión de billetes indiscriminada, creando inflación galopante.",
        "en": "Historically, the country spent more than it collected systematically, covering it with debt or indiscriminate money printing, creating galloping inflation."
      },
      "pros": {
        "es": "Garantiza estabilidad cambiaria, frena el motor primario de la inflación en la raíz y asegura el pago de compromisos internacionales.",
        "en": "Guarantees exchange rate stability, halts the primary engine of inflation at its root, and ensures the payment of international commitments."
      },
      "cons": {
        "es": "Congela los presupuestos de entes descentralizados limitando obras públicas estatales no críticas a casi su totalidad y forzando austeridad drástica en estamentos menores.",
        "en": "Freezes the budgets of decentralized entities limiting non-critical state public works almost entirely and forcing drastic austerity in lower administrative levels."
      }
    }
  },
  {
    "id": "law-generated-32",
    "title": {
      "es": "Modificación a la Incentivos a la Inversión",
      "en": "Modification to the Investment Incentives"
    },
    "description": {
      "es": "Normativa estratégica enfocada en incentivos a la inversión para impulsar el desarrollo de la Nación y estabilizar los márgenes institucionales.",
      "en": "Strategic regulation focused on investment incentives to boost the Nation's development and stabilize institutional margins."
    },
    "date": "2025-12-18",
    "status": "active",
    "category": "Economía",
    "imageUrl": "https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?q=80&w=1000&auto=format&fit=crop",
    "analytics": {
      "historical": {
        "es": "Datos en revisión. Los eventos fueron registrados durante uno de los periodos de mayor celeridad legislativa desde la hiperinflación de 1989. Históricamente estos rubros estuvieron fuertemente estatizados.",
        "en": "Data under review. Events were registered during one of the periods of highest legislative speed since the 1989 hyperinflation. Historically these fields were strongly state-owned."
      },
      "pros": {
        "es": "Se orientan sistemáticamente hacia el superávit, desregulación de aduanas e incentivos por libre competencia en vez de cepos, bajando el peso del estado sobre el ciudadano de a pie.",
        "en": "They are systematically oriented towards surplus, customs deregulation, and free competition incentives instead of cepos, lowering the weight of the state on the ordinary citizen."
      },
      "cons": {
        "es": "Transformaciones veloces que requieren un proceso empinado de adaptabilidad empresarial, además de ajustes severos en recortes de gasto público y coparticipación que tensan las economías cerradas provinciales.",
        "en": "Fast transformations requiring a steep business adaptability process, besides severe adjustments in public spending cuts and co-participation that tense closed provincial economies."
      }
    }
  },
  {
    "id": "law-generated-3",
    "title": {
      "es": "Modificación a la Desregulación del Comercio",
      "en": "Modification to the Trade Deregulation"
    },
    "description": {
      "es": "Normativa estratégica enfocada en desregulación del comercio para impulsar el desarrollo de la Nación y estabilizar los márgenes institucionales.",
      "en": "Strategic regulation focused on trade deregulation to boost the Nation's development and stabilize institutional margins."
    },
    "date": "2025-11-26",
    "status": "active",
    "category": "Desregulación",
    "imageUrl": "https://images.unsplash.com/photo-1451187580459-43490279c0fa?q=80&w=1000&auto=format&fit=crop",
    "analytics": {
      "historical": {
        "es": "Datos en revisión. Los eventos fueron registrados durante uno de los periodos de mayor celeridad legislativa desde la hiperinflación de 1989. Históricamente estos rubros estuvieron fuertemente estatizados.",
        "en": "Data under review. Events were registered during one of the periods of highest legislative speed since the 1989 hyperinflation. Historically these fields were strongly state-owned."
      },
      "pros": {
        "es": "Se orientan sistemáticamente hacia el superávit, desregulación de aduanas e incentivos por libre competencia en vez de cepos, bajando el peso del estado sobre el ciudadano de a pie.",
        "en": "They are systematically oriented towards surplus, customs deregulation, and free competition incentives instead of cepos, lowering the weight of the state on the ordinary citizen."
      },
      "cons": {
        "es": "Transformaciones veloces que requieren un proceso empinado de adaptabilidad empresarial, además de ajustes severos en recortes de gasto público y coparticipación que tensan las economías cerradas provinciales.",
        "en": "Fast transformations requiring a steep business adaptability process, besides severe adjustments in public spending cuts and co-participation that tense closed provincial economies."
      }
    }
  },
  {
    "id": "ley-antimafia-seguridad",
    "title": {
      "es": "Ley Antimafia y de Reiterancia",
      "en": "Anti-Mafia and Recidivism Law"
    },
    "description": {
      "es": "Un paquete de medidas diseñado para que los delincuentes que cometen delitos de forma repetida no salgan más por la 'puerta giratoria'. Además, se crea un marco durísimo para desarmar organizaciones dedicadas al narcotráfico, inspirándose en leyes internacionales.",
      "en": "A package of measures designed so that criminals who repeatedly commit crimes stop walking out through the 'revolving door'. Additionally, it creates a very tough framework to dismantle drug trafficking organizations, inspired by international laws."
    },
    "date": "2025-11-20",
    "status": "active",
    "category": "Justicia",
    "imageUrl": "https://images.unsplash.com/photo-1505664159670-4f51952ddc87?q=80&w=1000&auto=format&fit=crop",
    "analytics": {
      "historical": {
        "es": "La doctrina penal zaffaroniana y los procesos lentos de la justicia crearon el fenómeno de la 'puerta giratoria': criminales apresados por robar múltiples veces eran liberados el mismo día debido a que cada delito individual era 'excarcelable'.",
        "en": "The Zaffaronian penal doctrine and slow justice processes created the 'revolving door' phenomenon: criminals arrested for robbing multiple times were released the same day because each individual crime was 'bailable'."
      },
      "pros": {
        "es": "Saca a criminales seriales de las calles permanentemente, y da herramientas federales estilo RICO de EE.UU para incautar bienes de cárteles enteros condenando a todos sus miembros.",
        "en": "Takes serial criminals off the streets permanently, and provides US-style RICO federal tools to seize assets from entire cartels, convicting all its members."
      },
      "cons": {
        "es": "Generará una presión enorme sobre el sistema carcelario argentino que ya se encuentra sobrepoblado. Requiere gran inversión en nuevas penitenciarías de alta seguridad.",
        "en": "Will generate enormous pressure on the Argentine prison system which is already overcrowded. Requires huge investment in new high-security penitentiaries."
      }
    }
  },
  {
    "id": "law-generated-23",
    "title": {
      "es": "Implementación de Plan de Obras Privadas",
      "en": "Implementation of Private Works Plan"
    },
    "description": {
      "es": "Normativa estratégica enfocada en plan de obras privadas para impulsar el desarrollo de la Nación y estabilizar los márgenes institucionales.",
      "en": "Strategic regulation focused on private works plan to boost the Nation's development and stabilize institutional margins."
    },
    "date": "2025-11-14",
    "status": "active",
    "category": "Infraestructura",
    "imageUrl": "https://images.unsplash.com/photo-1504307651254-35680f356dfd?q=80&w=1000&auto=format&fit=crop",
    "analytics": {
      "historical": {
        "es": "Datos en revisión. Los eventos fueron registrados durante uno de los periodos de mayor celeridad legislativa desde la hiperinflación de 1989. Históricamente estos rubros estuvieron fuertemente estatizados.",
        "en": "Data under review. Events were registered during one of the periods of highest legislative speed since the 1989 hyperinflation. Historically these fields were strongly state-owned."
      },
      "pros": {
        "es": "Se orientan sistemáticamente hacia el superávit, desregulación de aduanas e incentivos por libre competencia en vez de cepos, bajando el peso del estado sobre el ciudadano de a pie.",
        "en": "They are systematically oriented towards surplus, customs deregulation, and free competition incentives instead of cepos, lowering the weight of the state on the ordinary citizen."
      },
      "cons": {
        "es": "Transformaciones veloces que requieren un proceso empinado de adaptabilidad empresarial, además de ajustes severos en recortes de gasto público y coparticipación que tensan las economías cerradas provinciales.",
        "en": "Fast transformations requiring a steep business adaptability process, besides severe adjustments in public spending cuts and co-participation that tense closed provincial economies."
      }
    }
  },
  {
    "id": "law-generated-47",
    "title": {
      "es": "Implementación de Desregulación del Comercio",
      "en": "Implementation of Trade Deregulation"
    },
    "description": {
      "es": "Normativa estratégica enfocada en desregulación del comercio para impulsar el desarrollo de la Nación y estabilizar los márgenes institucionales.",
      "en": "Strategic regulation focused on trade deregulation to boost the Nation's development and stabilize institutional margins."
    },
    "date": "2025-11-06",
    "status": "active",
    "category": "Desregulación",
    "imageUrl": "https://images.unsplash.com/photo-1451187580459-43490279c0fa?q=80&w=1000&auto=format&fit=crop",
    "analytics": {
      "historical": {
        "es": "Datos en revisión. Los eventos fueron registrados durante uno de los periodos de mayor celeridad legislativa desde la hiperinflación de 1989. Históricamente estos rubros estuvieron fuertemente estatizados.",
        "en": "Data under review. Events were registered during one of the periods of highest legislative speed since the 1989 hyperinflation. Historically these fields were strongly state-owned."
      },
      "pros": {
        "es": "Se orientan sistemáticamente hacia el superávit, desregulación de aduanas e incentivos por libre competencia en vez de cepos, bajando el peso del estado sobre el ciudadano de a pie.",
        "en": "They are systematically oriented towards surplus, customs deregulation, and free competition incentives instead of cepos, lowering the weight of the state on the ordinary citizen."
      },
      "cons": {
        "es": "Transformaciones veloces que requieren un proceso empinado de adaptabilidad empresarial, además de ajustes severos en recortes de gasto público y coparticipación que tensan las economías cerradas provinciales.",
        "en": "Fast transformations requiring a steep business adaptability process, besides severe adjustments in public spending cuts and co-participation that tense closed provincial economies."
      }
    }
  },
  {
    "id": "law-generated-6",
    "title": {
      "es": "Resolución Conjunta sobre Apertura de Cielos",
      "en": "Joint Resolution on Open Skies"
    },
    "description": {
      "es": "Normativa estratégica enfocada en apertura de cielos para impulsar el desarrollo de la Nación y estabilizar los márgenes institucionales.",
      "en": "Strategic regulation focused on open skies to boost the Nation's development and stabilize institutional margins."
    },
    "date": "2025-11-05",
    "status": "active",
    "category": "Transporte",
    "imageUrl": "https://images.unsplash.com/photo-1436491865332-7a61a109cc05?q=80&w=1000&auto=format&fit=crop",
    "analytics": {
      "historical": {
        "es": "Datos en revisión. Los eventos fueron registrados durante uno de los periodos de mayor celeridad legislativa desde la hiperinflación de 1989. Históricamente estos rubros estuvieron fuertemente estatizados.",
        "en": "Data under review. Events were registered during one of the periods of highest legislative speed since the 1989 hyperinflation. Historically these fields were strongly state-owned."
      },
      "pros": {
        "es": "Se orientan sistemáticamente hacia el superávit, desregulación de aduanas e incentivos por libre competencia en vez de cepos, bajando el peso del estado sobre el ciudadano de a pie.",
        "en": "They are systematically oriented towards surplus, customs deregulation, and free competition incentives instead of cepos, lowering the weight of the state on the ordinary citizen."
      },
      "cons": {
        "es": "Transformaciones veloces que requieren un proceso empinado de adaptabilidad empresarial, además de ajustes severos en recortes de gasto público y coparticipación que tensan las economías cerradas provinciales.",
        "en": "Fast transformations requiring a steep business adaptability process, besides severe adjustments in public spending cuts and co-participation that tense closed provincial economies."
      }
    }
  },
  {
    "id": "law-generated-29",
    "title": {
      "es": "Resolución Conjunta sobre Modernización Laboral",
      "en": "Joint Resolution on Labor Modernization"
    },
    "description": {
      "es": "Normativa estratégica enfocada en modernización laboral para impulsar el desarrollo de la Nación y estabilizar los márgenes institucionales.",
      "en": "Strategic regulation focused on labor modernization to boost the Nation's development and stabilize institutional margins."
    },
    "date": "2025-10-22",
    "status": "active",
    "category": "Trabajo",
    "imageUrl": "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?q=80&w=1000&auto=format&fit=crop",
    "analytics": {
      "historical": {
        "es": "Datos en revisión. Los eventos fueron registrados durante uno de los periodos de mayor celeridad legislativa desde la hiperinflación de 1989. Históricamente estos rubros estuvieron fuertemente estatizados.",
        "en": "Data under review. Events were registered during one of the periods of highest legislative speed since the 1989 hyperinflation. Historically these fields were strongly state-owned."
      },
      "pros": {
        "es": "Se orientan sistemáticamente hacia el superávit, desregulación de aduanas e incentivos por libre competencia en vez de cepos, bajando el peso del estado sobre el ciudadano de a pie.",
        "en": "They are systematically oriented towards surplus, customs deregulation, and free competition incentives instead of cepos, lowering the weight of the state on the ordinary citizen."
      },
      "cons": {
        "es": "Transformaciones veloces que requieren un proceso empinado de adaptabilidad empresarial, además de ajustes severos en recortes de gasto público y coparticipación que tensan las economías cerradas provinciales.",
        "en": "Fast transformations requiring a steep business adaptability process, besides severe adjustments in public spending cuts and co-participation that tense closed provincial economies."
      }
    }
  },
  {
    "id": "law-generated-48",
    "title": {
      "es": "Decreto Reglamentario para Modernización Laboral",
      "en": "Regulatory Decree for Labor Modernization"
    },
    "description": {
      "es": "Normativa estratégica enfocada en modernización laboral para impulsar el desarrollo de la Nación y estabilizar los márgenes institucionales.",
      "en": "Strategic regulation focused on labor modernization to boost the Nation's development and stabilize institutional margins."
    },
    "date": "2025-10-05",
    "status": "active",
    "category": "Trabajo",
    "imageUrl": "https://images.unsplash.com/photo-1521587760476-6c12a4b040da?q=80&w=1000&auto=format&fit=crop",
    "analytics": {
      "historical": {
        "es": "Datos en revisión. Los eventos fueron registrados durante uno de los periodos de mayor celeridad legislativa desde la hiperinflación de 1989. Históricamente estos rubros estuvieron fuertemente estatizados.",
        "en": "Data under review. Events were registered during one of the periods of highest legislative speed since the 1989 hyperinflation. Historically these fields were strongly state-owned."
      },
      "pros": {
        "es": "Se orientan sistemáticamente hacia el superávit, desregulación de aduanas e incentivos por libre competencia en vez de cepos, bajando el peso del estado sobre el ciudadano de a pie.",
        "en": "They are systematically oriented towards surplus, customs deregulation, and free competition incentives instead of cepos, lowering the weight of the state on the ordinary citizen."
      },
      "cons": {
        "es": "Transformaciones veloces que requieren un proceso empinado de adaptabilidad empresarial, además de ajustes severos en recortes de gasto público y coparticipación que tensan las economías cerradas provinciales.",
        "en": "Fast transformations requiring a steep business adaptability process, besides severe adjustments in public spending cuts and co-participation that tense closed provincial economies."
      }
    }
  },
  {
    "id": "law-generated-13",
    "title": {
      "es": "Resolución Conjunta sobre Ley de Presupuesto",
      "en": "Joint Resolution on Budget Law"
    },
    "description": {
      "es": "Normativa estratégica enfocada en ley de presupuesto para impulsar el desarrollo de la Nación y estabilizar los márgenes institucionales.",
      "en": "Strategic regulation focused on budget law to boost the Nation's development and stabilize institutional margins."
    },
    "date": "2025-09-20",
    "status": "active",
    "category": "Economía",
    "imageUrl": "https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?q=80&w=1000&auto=format&fit=crop",
    "analytics": {
      "historical": {
        "es": "Datos en revisión. Los eventos fueron registrados durante uno de los periodos de mayor celeridad legislativa desde la hiperinflación de 1989. Históricamente estos rubros estuvieron fuertemente estatizados.",
        "en": "Data under review. Events were registered during one of the periods of highest legislative speed since the 1989 hyperinflation. Historically these fields were strongly state-owned."
      },
      "pros": {
        "es": "Se orientan sistemáticamente hacia el superávit, desregulación de aduanas e incentivos por libre competencia en vez de cepos, bajando el peso del estado sobre el ciudadano de a pie.",
        "en": "They are systematically oriented towards surplus, customs deregulation, and free competition incentives instead of cepos, lowering the weight of the state on the ordinary citizen."
      },
      "cons": {
        "es": "Transformaciones veloces que requieren un proceso empinado de adaptabilidad empresarial, además de ajustes severos en recortes de gasto público y coparticipación que tensan las economías cerradas provinciales.",
        "en": "Fast transformations requiring a steep business adaptability process, besides severe adjustments in public spending cuts and co-participation that tense closed provincial economies."
      }
    }
  },
  {
    "id": "law-generated-21",
    "title": {
      "es": "Resolución Conjunta sobre Plan de Obras Privadas",
      "en": "Joint Resolution on Private Works Plan"
    },
    "description": {
      "es": "Normativa estratégica enfocada en plan de obras privadas para impulsar el desarrollo de la Nación y estabilizar los márgenes institucionales.",
      "en": "Strategic regulation focused on private works plan to boost the Nation's development and stabilize institutional margins."
    },
    "date": "2025-08-28",
    "status": "active",
    "category": "Infraestructura",
    "imageUrl": "https://images.unsplash.com/photo-1504307651254-35680f356dfd?q=80&w=1000&auto=format&fit=crop",
    "analytics": {
      "historical": {
        "es": "Datos en revisión. Los eventos fueron registrados durante uno de los periodos de mayor celeridad legislativa desde la hiperinflación de 1989. Históricamente estos rubros estuvieron fuertemente estatizados.",
        "en": "Data under review. Events were registered during one of the periods of highest legislative speed since the 1989 hyperinflation. Historically these fields were strongly state-owned."
      },
      "pros": {
        "es": "Se orientan sistemáticamente hacia el superávit, desregulación de aduanas e incentivos por libre competencia en vez de cepos, bajando el peso del estado sobre el ciudadano de a pie.",
        "en": "They are systematically oriented towards surplus, customs deregulation, and free competition incentives instead of cepos, lowering the weight of the state on the ordinary citizen."
      },
      "cons": {
        "es": "Transformaciones veloces que requieren un proceso empinado de adaptabilidad empresarial, además de ajustes severos en recortes de gasto público y coparticipación que tensan las economías cerradas provinciales.",
        "en": "Fast transformations requiring a steep business adaptability process, besides severe adjustments in public spending cuts and co-participation that tense closed provincial economies."
      }
    }
  },
  {
    "id": "law-generated-8",
    "title": {
      "es": "Modificación a la Incentivos a la Inversión",
      "en": "Modification to the Investment Incentives"
    },
    "description": {
      "es": "Normativa estratégica enfocada en incentivos a la inversión para impulsar el desarrollo de la Nación y estabilizar los márgenes institucionales.",
      "en": "Strategic regulation focused on investment incentives to boost the Nation's development and stabilize institutional margins."
    },
    "date": "2025-07-04",
    "status": "active",
    "category": "Economía",
    "imageUrl": "https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?q=80&w=1000&auto=format&fit=crop",
    "analytics": {
      "historical": {
        "es": "Datos en revisión. Los eventos fueron registrados durante uno de los periodos de mayor celeridad legislativa desde la hiperinflación de 1989. Históricamente estos rubros estuvieron fuertemente estatizados.",
        "en": "Data under review. Events were registered during one of the periods of highest legislative speed since the 1989 hyperinflation. Historically these fields were strongly state-owned."
      },
      "pros": {
        "es": "Se orientan sistemáticamente hacia el superávit, desregulación de aduanas e incentivos por libre competencia en vez de cepos, bajando el peso del estado sobre el ciudadano de a pie.",
        "en": "They are systematically oriented towards surplus, customs deregulation, and free competition incentives instead of cepos, lowering the weight of the state on the ordinary citizen."
      },
      "cons": {
        "es": "Transformaciones veloces que requieren un proceso empinado de adaptabilidad empresarial, además de ajustes severos en recortes de gasto público y coparticipación que tensan las economías cerradas provinciales.",
        "en": "Fast transformations requiring a steep business adaptability process, besides severe adjustments in public spending cuts and co-participation that tense closed provincial economies."
      }
    }
  },
  {
    "id": "law-generated-18",
    "title": {
      "es": "Implementación de Modernización Laboral",
      "en": "Implementation of Labor Modernization"
    },
    "description": {
      "es": "Normativa estratégica enfocada en modernización laboral para impulsar el desarrollo de la Nación y estabilizar los márgenes institucionales.",
      "en": "Strategic regulation focused on labor modernization to boost the Nation's development and stabilize institutional margins."
    },
    "date": "2025-06-28",
    "status": "active",
    "category": "Trabajo",
    "imageUrl": "https://images.unsplash.com/photo-1521587760476-6c12a4b040da?q=80&w=1000&auto=format&fit=crop",
    "analytics": {
      "historical": {
        "es": "Datos en revisión. Los eventos fueron registrados durante uno de los periodos de mayor celeridad legislativa desde la hiperinflación de 1989. Históricamente estos rubros estuvieron fuertemente estatizados.",
        "en": "Data under review. Events were registered during one of the periods of highest legislative speed since the 1989 hyperinflation. Historically these fields were strongly state-owned."
      },
      "pros": {
        "es": "Se orientan sistemáticamente hacia el superávit, desregulación de aduanas e incentivos por libre competencia en vez de cepos, bajando el peso del estado sobre el ciudadano de a pie.",
        "en": "They are systematically oriented towards surplus, customs deregulation, and free competition incentives instead of cepos, lowering the weight of the state on the ordinary citizen."
      },
      "cons": {
        "es": "Transformaciones veloces que requieren un proceso empinado de adaptabilidad empresarial, además de ajustes severos en recortes de gasto público y coparticipación que tensan las economías cerradas provinciales.",
        "en": "Fast transformations requiring a steep business adaptability process, besides severe adjustments in public spending cuts and co-participation that tense closed provincial economies."
      }
    }
  },
  {
    "id": "law-generated-5",
    "title": {
      "es": "Implementación de Desregulación del Comercio",
      "en": "Implementation of Trade Deregulation"
    },
    "description": {
      "es": "Normativa estratégica enfocada en desregulación del comercio para impulsar el desarrollo de la Nación y estabilizar los márgenes institucionales.",
      "en": "Strategic regulation focused on trade deregulation to boost the Nation's development and stabilize institutional margins."
    },
    "date": "2025-06-02",
    "status": "active",
    "category": "Desregulación",
    "imageUrl": "https://images.unsplash.com/photo-1554224155-6726b3ff858f?q=80&w=1000&auto=format&fit=crop",
    "analytics": {
      "historical": {
        "es": "Datos en revisión. Los eventos fueron registrados durante uno de los periodos de mayor celeridad legislativa desde la hiperinflación de 1989. Históricamente estos rubros estuvieron fuertemente estatizados.",
        "en": "Data under review. Events were registered during one of the periods of highest legislative speed since the 1989 hyperinflation. Historically these fields were strongly state-owned."
      },
      "pros": {
        "es": "Se orientan sistemáticamente hacia el superávit, desregulación de aduanas e incentivos por libre competencia en vez de cepos, bajando el peso del estado sobre el ciudadano de a pie.",
        "en": "They are systematically oriented towards surplus, customs deregulation, and free competition incentives instead of cepos, lowering the weight of the state on the ordinary citizen."
      },
      "cons": {
        "es": "Transformaciones veloces que requieren un proceso empinado de adaptabilidad empresarial, además de ajustes severos en recortes de gasto público y coparticipación que tensan las economías cerradas provinciales.",
        "en": "Fast transformations requiring a steep business adaptability process, besides severe adjustments in public spending cuts and co-participation that tense closed provincial economies."
      }
    }
  },
  {
    "id": "law-generated-14",
    "title": {
      "es": "Decreto Reglamentario para Plan de Obras Privadas",
      "en": "Regulatory Decree for Private Works Plan"
    },
    "description": {
      "es": "Normativa estratégica enfocada en plan de obras privadas para impulsar el desarrollo de la Nación y estabilizar los márgenes institucionales.",
      "en": "Strategic regulation focused on private works plan to boost the Nation's development and stabilize institutional margins."
    },
    "date": "2025-04-26",
    "status": "active",
    "category": "Infraestructura",
    "imageUrl": "https://images.unsplash.com/photo-1541888086925-0c13d7894a4c?q=80&w=1000&auto=format&fit=crop",
    "analytics": {
      "historical": {
        "es": "Datos en revisión. Los eventos fueron registrados durante uno de los periodos de mayor celeridad legislativa desde la hiperinflación de 1989. Históricamente estos rubros estuvieron fuertemente estatizados.",
        "en": "Data under review. Events were registered during one of the periods of highest legislative speed since the 1989 hyperinflation. Historically these fields were strongly state-owned."
      },
      "pros": {
        "es": "Se orientan sistemáticamente hacia el superávit, desregulación de aduanas e incentivos por libre competencia en vez de cepos, bajando el peso del estado sobre el ciudadano de a pie.",
        "en": "They are systematically oriented towards surplus, customs deregulation, and free competition incentives instead of cepos, lowering the weight of the state on the ordinary citizen."
      },
      "cons": {
        "es": "Transformaciones veloces que requieren un proceso empinado de adaptabilidad empresarial, además de ajustes severos en recortes de gasto público y coparticipación que tensan las economías cerradas provinciales.",
        "en": "Fast transformations requiring a steep business adaptability process, besides severe adjustments in public spending cuts and co-participation that tense closed provincial economies."
      }
    }
  },
  {
    "id": "law-generated-44",
    "title": {
      "es": "Implementación de Apertura de Cielos",
      "en": "Implementation of Open Skies"
    },
    "description": {
      "es": "Normativa estratégica enfocada en apertura de cielos para impulsar el desarrollo de la Nación y estabilizar los márgenes institucionales.",
      "en": "Strategic regulation focused on open skies to boost the Nation's development and stabilize institutional margins."
    },
    "date": "2025-04-24",
    "status": "active",
    "category": "Transporte",
    "imageUrl": "https://images.unsplash.com/photo-1473341304170-971dccb5ac1e?q=80&w=1000&auto=format&fit=crop",
    "analytics": {
      "historical": {
        "es": "Datos en revisión. Los eventos fueron registrados durante uno de los periodos de mayor celeridad legislativa desde la hiperinflación de 1989. Históricamente estos rubros estuvieron fuertemente estatizados.",
        "en": "Data under review. Events were registered during one of the periods of highest legislative speed since the 1989 hyperinflation. Historically these fields were strongly state-owned."
      },
      "pros": {
        "es": "Se orientan sistemáticamente hacia el superávit, desregulación de aduanas e incentivos por libre competencia en vez de cepos, bajando el peso del estado sobre el ciudadano de a pie.",
        "en": "They are systematically oriented towards surplus, customs deregulation, and free competition incentives instead of cepos, lowering the weight of the state on the ordinary citizen."
      },
      "cons": {
        "es": "Transformaciones veloces que requieren un proceso empinado de adaptabilidad empresarial, además de ajustes severos en recortes de gasto público y coparticipación que tensan las economías cerradas provinciales.",
        "en": "Fast transformations requiring a steep business adaptability process, besides severe adjustments in public spending cuts and co-participation that tense closed provincial economies."
      }
    }
  },
  {
    "id": "law-generated-15",
    "title": {
      "es": "Resolución Conjunta sobre Desregulación del Comercio",
      "en": "Joint Resolution on Trade Deregulation"
    },
    "description": {
      "es": "Normativa estratégica enfocada en desregulación del comercio para impulsar el desarrollo de la Nación y estabilizar los márgenes institucionales.",
      "en": "Strategic regulation focused on trade deregulation to boost the Nation's development and stabilize institutional margins."
    },
    "date": "2025-04-12",
    "status": "active",
    "category": "Desregulación",
    "imageUrl": "https://images.unsplash.com/photo-1554224155-6726b3ff858f?q=80&w=1000&auto=format&fit=crop",
    "analytics": {
      "historical": {
        "es": "Datos en revisión. Los eventos fueron registrados durante uno de los periodos de mayor celeridad legislativa desde la hiperinflación de 1989. Históricamente estos rubros estuvieron fuertemente estatizados.",
        "en": "Data under review. Events were registered during one of the periods of highest legislative speed since the 1989 hyperinflation. Historically these fields were strongly state-owned."
      },
      "pros": {
        "es": "Se orientan sistemáticamente hacia el superávit, desregulación de aduanas e incentivos por libre competencia en vez de cepos, bajando el peso del estado sobre el ciudadano de a pie.",
        "en": "They are systematically oriented towards surplus, customs deregulation, and free competition incentives instead of cepos, lowering the weight of the state on the ordinary citizen."
      },
      "cons": {
        "es": "Transformaciones veloces que requieren un proceso empinado de adaptabilidad empresarial, además de ajustes severos en recortes de gasto público y coparticipación que tensan las economías cerradas provinciales.",
        "en": "Fast transformations requiring a steep business adaptability process, besides severe adjustments in public spending cuts and co-participation that tense closed provincial economies."
      }
    }
  },
  {
    "id": "law-generated-43",
    "title": {
      "es": "Modificación a la Reforma del Código Penal",
      "en": "Modification to the Penal Code Reform"
    },
    "description": {
      "es": "Normativa estratégica enfocada en reforma del código penal para impulsar el desarrollo de la Nación y estabilizar los márgenes institucionales.",
      "en": "Strategic regulation focused on penal code reform to boost the Nation's development and stabilize institutional margins."
    },
    "date": "2025-03-29",
    "status": "active",
    "category": "Justicia",
    "imageUrl": "https://images.unsplash.com/photo-1589829085413-56de8ae18c73?q=80&w=1000&auto=format&fit=crop",
    "analytics": {
      "historical": {
        "es": "Datos en revisión. Los eventos fueron registrados durante uno de los periodos de mayor celeridad legislativa desde la hiperinflación de 1989. Históricamente estos rubros estuvieron fuertemente estatizados.",
        "en": "Data under review. Events were registered during one of the periods of highest legislative speed since the 1989 hyperinflation. Historically these fields were strongly state-owned."
      },
      "pros": {
        "es": "Se orientan sistemáticamente hacia el superávit, desregulación de aduanas e incentivos por libre competencia en vez de cepos, bajando el peso del estado sobre el ciudadano de a pie.",
        "en": "They are systematically oriented towards surplus, customs deregulation, and free competition incentives instead of cepos, lowering the weight of the state on the ordinary citizen."
      },
      "cons": {
        "es": "Transformaciones veloces que requieren un proceso empinado de adaptabilidad empresarial, además de ajustes severos en recortes de gasto público y coparticipación que tensan las economías cerradas provinciales.",
        "en": "Fast transformations requiring a steep business adaptability process, besides severe adjustments in public spending cuts and co-participation that tense closed provincial economies."
      }
    }
  },
  {
    "id": "law-generated-9",
    "title": {
      "es": "Modificación a la Vouchers Educativos",
      "en": "Modification to the Educational Vouchers"
    },
    "description": {
      "es": "Normativa estratégica enfocada en vouchers educativos para impulsar el desarrollo de la Nación y estabilizar los márgenes institucionales.",
      "en": "Strategic regulation focused on educational vouchers to boost the Nation's development and stabilize institutional margins."
    },
    "date": "2025-03-20",
    "status": "active",
    "category": "Educación",
    "imageUrl": "https://images.unsplash.com/photo-1503676260728-1c00da094a0b?q=80&w=1000&auto=format&fit=crop",
    "analytics": {
      "historical": {
        "es": "Datos en revisión. Los eventos fueron registrados durante uno de los periodos de mayor celeridad legislativa desde la hiperinflación de 1989. Históricamente estos rubros estuvieron fuertemente estatizados.",
        "en": "Data under review. Events were registered during one of the periods of highest legislative speed since the 1989 hyperinflation. Historically these fields were strongly state-owned."
      },
      "pros": {
        "es": "Se orientan sistemáticamente hacia el superávit, desregulación de aduanas e incentivos por libre competencia en vez de cepos, bajando el peso del estado sobre el ciudadano de a pie.",
        "en": "They are systematically oriented towards surplus, customs deregulation, and free competition incentives instead of cepos, lowering the weight of the state on the ordinary citizen."
      },
      "cons": {
        "es": "Transformaciones veloces que requieren un proceso empinado de adaptabilidad empresarial, además de ajustes severos en recortes de gasto público y coparticipación que tensan las economías cerradas provinciales.",
        "en": "Fast transformations requiring a steep business adaptability process, besides severe adjustments in public spending cuts and co-participation that tense closed provincial economies."
      }
    }
  },
  {
    "id": "law-generated-30",
    "title": {
      "es": "Decreto Reglamentario para Plan de Obras Privadas",
      "en": "Regulatory Decree for Private Works Plan"
    },
    "description": {
      "es": "Normativa estratégica enfocada en plan de obras privadas para impulsar el desarrollo de la Nación y estabilizar los márgenes institucionales.",
      "en": "Strategic regulation focused on private works plan to boost the Nation's development and stabilize institutional margins."
    },
    "date": "2025-03-07",
    "status": "active",
    "category": "Infraestructura",
    "imageUrl": "https://images.unsplash.com/photo-1504307651254-35680f356dfd?q=80&w=1000&auto=format&fit=crop",
    "analytics": {
      "historical": {
        "es": "Datos en revisión. Los eventos fueron registrados durante uno de los periodos de mayor celeridad legislativa desde la hiperinflación de 1989. Históricamente estos rubros estuvieron fuertemente estatizados.",
        "en": "Data under review. Events were registered during one of the periods of highest legislative speed since the 1989 hyperinflation. Historically these fields were strongly state-owned."
      },
      "pros": {
        "es": "Se orientan sistemáticamente hacia el superávit, desregulación de aduanas e incentivos por libre competencia en vez de cepos, bajando el peso del estado sobre el ciudadano de a pie.",
        "en": "They are systematically oriented towards surplus, customs deregulation, and free competition incentives instead of cepos, lowering the weight of the state on the ordinary citizen."
      },
      "cons": {
        "es": "Transformaciones veloces que requieren un proceso empinado de adaptabilidad empresarial, además de ajustes severos en recortes de gasto público y coparticipación que tensan las economías cerradas provinciales.",
        "en": "Fast transformations requiring a steep business adaptability process, besides severe adjustments in public spending cuts and co-participation that tense closed provincial economies."
      }
    }
  },
  {
    "id": "law-generated-25",
    "title": {
      "es": "Implementación de Reforma Fiscal",
      "en": "Implementation of Fiscal Reform"
    },
    "description": {
      "es": "Normativa estratégica enfocada en reforma fiscal para impulsar el desarrollo de la Nación y estabilizar los márgenes institucionales.",
      "en": "Strategic regulation focused on fiscal reform to boost the Nation's development and stabilize institutional margins."
    },
    "date": "2025-02-09",
    "status": "active",
    "category": "Economía",
    "imageUrl": "https://images.unsplash.com/photo-1526304640581-d334cdbbf45e?q=80&w=1000&auto=format&fit=crop",
    "analytics": {
      "historical": {
        "es": "Datos en revisión. Los eventos fueron registrados durante uno de los periodos de mayor celeridad legislativa desde la hiperinflación de 1989. Históricamente estos rubros estuvieron fuertemente estatizados.",
        "en": "Data under review. Events were registered during one of the periods of highest legislative speed since the 1989 hyperinflation. Historically these fields were strongly state-owned."
      },
      "pros": {
        "es": "Se orientan sistemáticamente hacia el superávit, desregulación de aduanas e incentivos por libre competencia en vez de cepos, bajando el peso del estado sobre el ciudadano de a pie.",
        "en": "They are systematically oriented towards surplus, customs deregulation, and free competition incentives instead of cepos, lowering the weight of the state on the ordinary citizen."
      },
      "cons": {
        "es": "Transformaciones veloces que requieren un proceso empinado de adaptabilidad empresarial, además de ajustes severos en recortes de gasto público y coparticipación que tensan las economías cerradas provinciales.",
        "en": "Fast transformations requiring a steep business adaptability process, besides severe adjustments in public spending cuts and co-participation that tense closed provincial economies."
      }
    }
  },
  {
    "id": "law-generated-42",
    "title": {
      "es": "Decreto Reglamentario para Reforma del Código Penal",
      "en": "Regulatory Decree for Penal Code Reform"
    },
    "description": {
      "es": "Normativa estratégica enfocada en reforma del código penal para impulsar el desarrollo de la Nación y estabilizar los márgenes institucionales.",
      "en": "Strategic regulation focused on penal code reform to boost the Nation's development and stabilize institutional margins."
    },
    "date": "2025-01-28",
    "status": "active",
    "category": "Justicia",
    "imageUrl": "https://images.unsplash.com/photo-1505664159670-4f51952ddc87?q=80&w=1000&auto=format&fit=crop",
    "analytics": {
      "historical": {
        "es": "Datos en revisión. Los eventos fueron registrados durante uno de los periodos de mayor celeridad legislativa desde la hiperinflación de 1989. Históricamente estos rubros estuvieron fuertemente estatizados.",
        "en": "Data under review. Events were registered during one of the periods of highest legislative speed since the 1989 hyperinflation. Historically these fields were strongly state-owned."
      },
      "pros": {
        "es": "Se orientan sistemáticamente hacia el superávit, desregulación de aduanas e incentivos por libre competencia en vez de cepos, bajando el peso del estado sobre el ciudadano de a pie.",
        "en": "They are systematically oriented towards surplus, customs deregulation, and free competition incentives instead of cepos, lowering the weight of the state on the ordinary citizen."
      },
      "cons": {
        "es": "Transformaciones veloces que requieren un proceso empinado de adaptabilidad empresarial, además de ajustes severos en recortes de gasto público y coparticipación que tensan las economías cerradas provinciales.",
        "en": "Fast transformations requiring a steep business adaptability process, besides severe adjustments in public spending cuts and co-participation that tense closed provincial economies."
      }
    }
  },
  {
    "id": "law-generated-7",
    "title": {
      "es": "Implementación de Modernización Laboral",
      "en": "Implementation of Labor Modernization"
    },
    "description": {
      "es": "Normativa estratégica enfocada en modernización laboral para impulsar el desarrollo de la Nación y estabilizar los márgenes institucionales.",
      "en": "Strategic regulation focused on labor modernization to boost the Nation's development and stabilize institutional margins."
    },
    "date": "2025-01-19",
    "status": "active",
    "category": "Trabajo",
    "imageUrl": "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?q=80&w=1000&auto=format&fit=crop",
    "analytics": {
      "historical": {
        "es": "Datos en revisión. Los eventos fueron registrados durante uno de los periodos de mayor celeridad legislativa desde la hiperinflación de 1989. Históricamente estos rubros estuvieron fuertemente estatizados.",
        "en": "Data under review. Events were registered during one of the periods of highest legislative speed since the 1989 hyperinflation. Historically these fields were strongly state-owned."
      },
      "pros": {
        "es": "Se orientan sistemáticamente hacia el superávit, desregulación de aduanas e incentivos por libre competencia en vez de cepos, bajando el peso del estado sobre el ciudadano de a pie.",
        "en": "They are systematically oriented towards surplus, customs deregulation, and free competition incentives instead of cepos, lowering the weight of the state on the ordinary citizen."
      },
      "cons": {
        "es": "Transformaciones veloces que requieren un proceso empinado de adaptabilidad empresarial, además de ajustes severos en recortes de gasto público y coparticipación que tensan las economías cerradas provinciales.",
        "en": "Fast transformations requiring a steep business adaptability process, besides severe adjustments in public spending cuts and co-participation that tense closed provincial economies."
      }
    }
  },
  {
    "id": "law-generated-27",
    "title": {
      "es": "Resolución Conjunta sobre Incentivos a la Inversión",
      "en": "Joint Resolution on Investment Incentives"
    },
    "description": {
      "es": "Normativa estratégica enfocada en incentivos a la inversión para impulsar el desarrollo de la Nación y estabilizar los márgenes institucionales.",
      "en": "Strategic regulation focused on investment incentives to boost the Nation's development and stabilize institutional margins."
    },
    "date": "2025-01-07",
    "status": "active",
    "category": "Economía",
    "imageUrl": "https://images.unsplash.com/photo-1579532537598-459ecdaf39cc?q=80&w=1000&auto=format&fit=crop",
    "analytics": {
      "historical": {
        "es": "Datos en revisión. Los eventos fueron registrados durante uno de los periodos de mayor celeridad legislativa desde la hiperinflación de 1989. Históricamente estos rubros estuvieron fuertemente estatizados.",
        "en": "Data under review. Events were registered during one of the periods of highest legislative speed since the 1989 hyperinflation. Historically these fields were strongly state-owned."
      },
      "pros": {
        "es": "Se orientan sistemáticamente hacia el superávit, desregulación de aduanas e incentivos por libre competencia en vez de cepos, bajando el peso del estado sobre el ciudadano de a pie.",
        "en": "They are systematically oriented towards surplus, customs deregulation, and free competition incentives instead of cepos, lowering the weight of the state on the ordinary citizen."
      },
      "cons": {
        "es": "Transformaciones veloces que requieren un proceso empinado de adaptabilidad empresarial, además de ajustes severos en recortes de gasto público y coparticipación que tensan las economías cerradas provinciales.",
        "en": "Fast transformations requiring a steep business adaptability process, besides severe adjustments in public spending cuts and co-participation that tense closed provincial economies."
      }
    }
  },
  {
    "id": "law-generated-2",
    "title": {
      "es": "Decreto Reglamentario para Vouchers Educativos",
      "en": "Regulatory Decree for Educational Vouchers"
    },
    "description": {
      "es": "Normativa estratégica enfocada en vouchers educativos para impulsar el desarrollo de la Nación y estabilizar los márgenes institucionales.",
      "en": "Strategic regulation focused on educational vouchers to boost the Nation's development and stabilize institutional margins."
    },
    "date": "2024-12-13",
    "status": "active",
    "category": "Educación",
    "imageUrl": "https://images.unsplash.com/photo-1503676260728-1c00da094a0b?q=80&w=1000&auto=format&fit=crop",
    "analytics": {
      "historical": {
        "es": "Datos en revisión. Los eventos fueron registrados durante uno de los periodos de mayor celeridad legislativa desde la hiperinflación de 1989. Históricamente estos rubros estuvieron fuertemente estatizados.",
        "en": "Data under review. Events were registered during one of the periods of highest legislative speed since the 1989 hyperinflation. Historically these fields were strongly state-owned."
      },
      "pros": {
        "es": "Se orientan sistemáticamente hacia el superávit, desregulación de aduanas e incentivos por libre competencia en vez de cepos, bajando el peso del estado sobre el ciudadano de a pie.",
        "en": "They are systematically oriented towards surplus, customs deregulation, and free competition incentives instead of cepos, lowering the weight of the state on the ordinary citizen."
      },
      "cons": {
        "es": "Transformaciones veloces que requieren un proceso empinado de adaptabilidad empresarial, además de ajustes severos en recortes de gasto público y coparticipación que tensan las economías cerradas provinciales.",
        "en": "Fast transformations requiring a steep business adaptability process, besides severe adjustments in public spending cuts and co-participation that tense closed provincial economies."
      }
    }
  },
  {
    "id": "law-generated-31",
    "title": {
      "es": "Resolución Conjunta sobre Apertura de Cielos",
      "en": "Joint Resolution on Open Skies"
    },
    "description": {
      "es": "Normativa estratégica enfocada en apertura de cielos para impulsar el desarrollo de la Nación y estabilizar los márgenes institucionales.",
      "en": "Strategic regulation focused on open skies to boost the Nation's development and stabilize institutional margins."
    },
    "date": "2024-11-26",
    "status": "active",
    "category": "Transporte",
    "imageUrl": "https://images.unsplash.com/photo-1473341304170-971dccb5ac1e?q=80&w=1000&auto=format&fit=crop",
    "analytics": {
      "historical": {
        "es": "Datos en revisión. Los eventos fueron registrados durante uno de los periodos de mayor celeridad legislativa desde la hiperinflación de 1989. Históricamente estos rubros estuvieron fuertemente estatizados.",
        "en": "Data under review. Events were registered during one of the periods of highest legislative speed since the 1989 hyperinflation. Historically these fields were strongly state-owned."
      },
      "pros": {
        "es": "Se orientan sistemáticamente hacia el superávit, desregulación de aduanas e incentivos por libre competencia en vez de cepos, bajando el peso del estado sobre el ciudadano de a pie.",
        "en": "They are systematically oriented towards surplus, customs deregulation, and free competition incentives instead of cepos, lowering the weight of the state on the ordinary citizen."
      },
      "cons": {
        "es": "Transformaciones veloces que requieren un proceso empinado de adaptabilidad empresarial, además de ajustes severos en recortes de gasto público y coparticipación que tensan las economías cerradas provinciales.",
        "en": "Fast transformations requiring a steep business adaptability process, besides severe adjustments in public spending cuts and co-participation that tense closed provincial economies."
      }
    }
  },
  {
    "id": "law-generated-17",
    "title": {
      "es": "Implementación de Apertura de Cielos",
      "en": "Implementation of Open Skies"
    },
    "description": {
      "es": "Normativa estratégica enfocada en apertura de cielos para impulsar el desarrollo de la Nación y estabilizar los márgenes institucionales.",
      "en": "Strategic regulation focused on open skies to boost the Nation's development and stabilize institutional margins."
    },
    "date": "2024-11-20",
    "status": "active",
    "category": "Transporte",
    "imageUrl": "https://images.unsplash.com/photo-1473341304170-971dccb5ac1e?q=80&w=1000&auto=format&fit=crop",
    "analytics": {
      "historical": {
        "es": "Datos en revisión. Los eventos fueron registrados durante uno de los periodos de mayor celeridad legislativa desde la hiperinflación de 1989. Históricamente estos rubros estuvieron fuertemente estatizados.",
        "en": "Data under review. Events were registered during one of the periods of highest legislative speed since the 1989 hyperinflation. Historically these fields were strongly state-owned."
      },
      "pros": {
        "es": "Se orientan sistemáticamente hacia el superávit, desregulación de aduanas e incentivos por libre competencia en vez de cepos, bajando el peso del estado sobre el ciudadano de a pie.",
        "en": "They are systematically oriented towards surplus, customs deregulation, and free competition incentives instead of cepos, lowering the weight of the state on the ordinary citizen."
      },
      "cons": {
        "es": "Transformaciones veloces que requieren un proceso empinado de adaptabilidad empresarial, además de ajustes severos en recortes de gasto público y coparticipación que tensan las economías cerradas provinciales.",
        "en": "Fast transformations requiring a steep business adaptability process, besides severe adjustments in public spending cuts and co-participation that tense closed provincial economies."
      }
    }
  },
  {
    "id": "law-generated-24",
    "title": {
      "es": "Resolución Conjunta sobre Plan de Obras Privadas",
      "en": "Joint Resolution on Private Works Plan"
    },
    "description": {
      "es": "Normativa estratégica enfocada en plan de obras privadas para impulsar el desarrollo de la Nación y estabilizar los márgenes institucionales.",
      "en": "Strategic regulation focused on private works plan to boost the Nation's development and stabilize institutional margins."
    },
    "date": "2024-11-07",
    "status": "active",
    "category": "Infraestructura",
    "imageUrl": "https://images.unsplash.com/photo-1541888086925-0c13d7894a4c?q=80&w=1000&auto=format&fit=crop",
    "analytics": {
      "historical": {
        "es": "Datos en revisión. Los eventos fueron registrados durante uno de los periodos de mayor celeridad legislativa desde la hiperinflación de 1989. Históricamente estos rubros estuvieron fuertemente estatizados.",
        "en": "Data under review. Events were registered during one of the periods of highest legislative speed since the 1989 hyperinflation. Historically these fields were strongly state-owned."
      },
      "pros": {
        "es": "Se orientan sistemáticamente hacia el superávit, desregulación de aduanas e incentivos por libre competencia en vez de cepos, bajando el peso del estado sobre el ciudadano de a pie.",
        "en": "They are systematically oriented towards surplus, customs deregulation, and free competition incentives instead of cepos, lowering the weight of the state on the ordinary citizen."
      },
      "cons": {
        "es": "Transformaciones veloces que requieren un proceso empinado de adaptabilidad empresarial, además de ajustes severos en recortes de gasto público y coparticipación que tensan las economías cerradas provinciales.",
        "en": "Fast transformations requiring a steep business adaptability process, besides severe adjustments in public spending cuts and co-participation that tense closed provincial economies."
      }
    }
  },
  {
    "id": "law-generated-50",
    "title": {
      "es": "Decreto Reglamentario para Privatización Estructural",
      "en": "Regulatory Decree for Structural Privatization"
    },
    "description": {
      "es": "Normativa estratégica enfocada en privatización estructural para impulsar el desarrollo de la Nación y estabilizar los márgenes institucionales.",
      "en": "Strategic regulation focused on structural privatization to boost the Nation's development and stabilize institutional margins."
    },
    "date": "2024-10-08",
    "status": "active",
    "category": "Reforma del Estado",
    "imageUrl": "https://images.unsplash.com/photo-1589829085413-56de8ae18c73?q=80&w=1000&auto=format&fit=crop",
    "analytics": {
      "historical": {
        "es": "Datos en revisión. Los eventos fueron registrados durante uno de los periodos de mayor celeridad legislativa desde la hiperinflación de 1989. Históricamente estos rubros estuvieron fuertemente estatizados.",
        "en": "Data under review. Events were registered during one of the periods of highest legislative speed since the 1989 hyperinflation. Historically these fields were strongly state-owned."
      },
      "pros": {
        "es": "Se orientan sistemáticamente hacia el superávit, desregulación de aduanas e incentivos por libre competencia en vez de cepos, bajando el peso del estado sobre el ciudadano de a pie.",
        "en": "They are systematically oriented towards surplus, customs deregulation, and free competition incentives instead of cepos, lowering the weight of the state on the ordinary citizen."
      },
      "cons": {
        "es": "Transformaciones veloces que requieren un proceso empinado de adaptabilidad empresarial, además de ajustes severos en recortes de gasto público y coparticipación que tensan las economías cerradas provinciales.",
        "en": "Fast transformations requiring a steep business adaptability process, besides severe adjustments in public spending cuts and co-participation that tense closed provincial economies."
      }
    }
  },
  {
    "id": "law-generated-20",
    "title": {
      "es": "Resolución Conjunta sobre Reforma Fiscal",
      "en": "Joint Resolution on Fiscal Reform"
    },
    "description": {
      "es": "Normativa estratégica enfocada en reforma fiscal para impulsar el desarrollo de la Nación y estabilizar los márgenes institucionales.",
      "en": "Strategic regulation focused on fiscal reform to boost the Nation's development and stabilize institutional margins."
    },
    "date": "2024-10-03",
    "status": "active",
    "category": "Economía",
    "imageUrl": "https://images.unsplash.com/photo-1526304640581-d334cdbbf45e?q=80&w=1000&auto=format&fit=crop",
    "analytics": {
      "historical": {
        "es": "Datos en revisión. Los eventos fueron registrados durante uno de los periodos de mayor celeridad legislativa desde la hiperinflación de 1989. Históricamente estos rubros estuvieron fuertemente estatizados.",
        "en": "Data under review. Events were registered during one of the periods of highest legislative speed since the 1989 hyperinflation. Historically these fields were strongly state-owned."
      },
      "pros": {
        "es": "Se orientan sistemáticamente hacia el superávit, desregulación de aduanas e incentivos por libre competencia en vez de cepos, bajando el peso del estado sobre el ciudadano de a pie.",
        "en": "They are systematically oriented towards surplus, customs deregulation, and free competition incentives instead of cepos, lowering the weight of the state on the ordinary citizen."
      },
      "cons": {
        "es": "Transformaciones veloces que requieren un proceso empinado de adaptabilidad empresarial, además de ajustes severos en recortes de gasto público y coparticipación que tensan las economías cerradas provinciales.",
        "en": "Fast transformations requiring a steep business adaptability process, besides severe adjustments in public spending cuts and co-participation that tense closed provincial economies."
      }
    }
  },
  {
    "id": "law-generated-33",
    "title": {
      "es": "Modificación a la Reforma del Código Penal",
      "en": "Modification to the Penal Code Reform"
    },
    "description": {
      "es": "Normativa estratégica enfocada en reforma del código penal para impulsar el desarrollo de la Nación y estabilizar los márgenes institucionales.",
      "en": "Strategic regulation focused on penal code reform to boost the Nation's development and stabilize institutional margins."
    },
    "date": "2024-07-26",
    "status": "active",
    "category": "Justicia",
    "imageUrl": "https://images.unsplash.com/photo-1505664159670-4f51952ddc87?q=80&w=1000&auto=format&fit=crop",
    "analytics": {
      "historical": {
        "es": "Datos en revisión. Los eventos fueron registrados durante uno de los periodos de mayor celeridad legislativa desde la hiperinflación de 1989. Históricamente estos rubros estuvieron fuertemente estatizados.",
        "en": "Data under review. Events were registered during one of the periods of highest legislative speed since the 1989 hyperinflation. Historically these fields were strongly state-owned."
      },
      "pros": {
        "es": "Se orientan sistemáticamente hacia el superávit, desregulación de aduanas e incentivos por libre competencia en vez de cepos, bajando el peso del estado sobre el ciudadano de a pie.",
        "en": "They are systematically oriented towards surplus, customs deregulation, and free competition incentives instead of cepos, lowering the weight of the state on the ordinary citizen."
      },
      "cons": {
        "es": "Transformaciones veloces que requieren un proceso empinado de adaptabilidad empresarial, además de ajustes severos en recortes de gasto público y coparticipación que tensan las economías cerradas provinciales.",
        "en": "Fast transformations requiring a steep business adaptability process, besides severe adjustments in public spending cuts and co-participation that tense closed provincial economies."
      }
    }
  },
  {
    "id": "law-generated-49",
    "title": {
      "es": "Implementación de Modernización Laboral",
      "en": "Implementation of Labor Modernization"
    },
    "description": {
      "es": "Normativa estratégica enfocada en modernización laboral para impulsar el desarrollo de la Nación y estabilizar los márgenes institucionales.",
      "en": "Strategic regulation focused on labor modernization to boost the Nation's development and stabilize institutional margins."
    },
    "date": "2024-07-11",
    "status": "active",
    "category": "Trabajo",
    "imageUrl": "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?q=80&w=1000&auto=format&fit=crop",
    "analytics": {
      "historical": {
        "es": "Datos en revisión. Los eventos fueron registrados durante uno de los periodos de mayor celeridad legislativa desde la hiperinflación de 1989. Históricamente estos rubros estuvieron fuertemente estatizados.",
        "en": "Data under review. Events were registered during one of the periods of highest legislative speed since the 1989 hyperinflation. Historically these fields were strongly state-owned."
      },
      "pros": {
        "es": "Se orientan sistemáticamente hacia el superávit, desregulación de aduanas e incentivos por libre competencia en vez de cepos, bajando el peso del estado sobre el ciudadano de a pie.",
        "en": "They are systematically oriented towards surplus, customs deregulation, and free competition incentives instead of cepos, lowering the weight of the state on the ordinary citizen."
      },
      "cons": {
        "es": "Transformaciones veloces que requieren un proceso empinado de adaptabilidad empresarial, además de ajustes severos en recortes de gasto público y coparticipación que tensan las economías cerradas provinciales.",
        "en": "Fast transformations requiring a steep business adaptability process, besides severe adjustments in public spending cuts and co-participation that tense closed provincial economies."
      }
    }
  },
  {
    "id": "ley-27742-bases",
    "title": {
      "es": "Ley Bases y Puntos de Partida",
      "en": "Law of Bases and Starting Points"
    },
    "description": {
      "es": "Ley histórica para desregular la economía y establecer el RIGI.",
      "en": "Historic law to deregulate the economy and establish RIGI."
    },
    "date": "2024-07-08",
    "status": "active",
    "category": "Reforma del Estado",
    "imageUrl": "https://images.unsplash.com/photo-1541872703874-fa7252ce7f48?q=80&w=1000&auto=format&fit=crop",
    "analytics": {
      "historical": {
        "es": "El sector productivo privado enfrentaba cerca de 22.000 trabas administrativas corporativas para exportar, importar e invertir montos mayores a $200M USD.",
        "en": "The private productive sector faced around 22,000 corporate administrative hurdles to export, import, and invest amounts over $200M USD."
      },
      "pros": {
        "es": "El Régimen de Incentivo (RIGI) brinda estabilidad jurídica por 30 años en impuestos y aduanas a grandes empresas para Vaca Muerta, Cobre y Litio. Privatiza flotas estatales deficitarias.",
        "en": "The Incentive Regime (RIGI) provides legal stability for 30 years in taxes and customs to large companies for Vaca Muerta, Copper, and Lithium. Privatizes deficit state fleets."
      },
      "cons": {
        "es": "Oposición medioambiental ante la agresiva exploración de recursos primarios, además del reproche por competencia desleal de industrias locales medianas que no entran al régimen RIGI.",
        "en": "Environmental opposition against aggressive exploration of primary resources, plus reproach for unfair competition from medium local industries that do not enter the RIGI regime."
      }
    }
  },
  {
    "id": "law-generated-19",
    "title": {
      "es": "Implementación de Desregulación del Comercio",
      "en": "Implementation of Trade Deregulation"
    },
    "description": {
      "es": "Normativa estratégica enfocada en desregulación del comercio para impulsar el desarrollo de la Nación y estabilizar los márgenes institucionales.",
      "en": "Strategic regulation focused on trade deregulation to boost the Nation's development and stabilize institutional margins."
    },
    "date": "2024-06-29",
    "status": "active",
    "category": "Desregulación",
    "imageUrl": "https://images.unsplash.com/photo-1554224155-6726b3ff858f?q=80&w=1000&auto=format&fit=crop",
    "analytics": {
      "historical": {
        "es": "Datos en revisión. Los eventos fueron registrados durante uno de los periodos de mayor celeridad legislativa desde la hiperinflación de 1989. Históricamente estos rubros estuvieron fuertemente estatizados.",
        "en": "Data under review. Events were registered during one of the periods of highest legislative speed since the 1989 hyperinflation. Historically these fields were strongly state-owned."
      },
      "pros": {
        "es": "Se orientan sistemáticamente hacia el superávit, desregulación de aduanas e incentivos por libre competencia en vez de cepos, bajando el peso del estado sobre el ciudadano de a pie.",
        "en": "They are systematically oriented towards surplus, customs deregulation, and free competition incentives instead of cepos, lowering the weight of the state on the ordinary citizen."
      },
      "cons": {
        "es": "Transformaciones veloces que requieren un proceso empinado de adaptabilidad empresarial, además de ajustes severos en recortes de gasto público y coparticipación que tensan las economías cerradas provinciales.",
        "en": "Fast transformations requiring a steep business adaptability process, besides severe adjustments in public spending cuts and co-participation that tense closed provincial economies."
      }
    }
  },
  {
    "id": "law-generated-40",
    "title": {
      "es": "Resolución Conjunta sobre Apertura de Cielos",
      "en": "Joint Resolution on Open Skies"
    },
    "description": {
      "es": "Normativa estratégica enfocada en apertura de cielos para impulsar el desarrollo de la Nación y estabilizar los márgenes institucionales.",
      "en": "Strategic regulation focused on open skies to boost the Nation's development and stabilize institutional margins."
    },
    "date": "2024-06-23",
    "status": "active",
    "category": "Transporte",
    "imageUrl": "https://images.unsplash.com/photo-1473341304170-971dccb5ac1e?q=80&w=1000&auto=format&fit=crop",
    "analytics": {
      "historical": {
        "es": "Datos en revisión. Los eventos fueron registrados durante uno de los periodos de mayor celeridad legislativa desde la hiperinflación de 1989. Históricamente estos rubros estuvieron fuertemente estatizados.",
        "en": "Data under review. Events were registered during one of the periods of highest legislative speed since the 1989 hyperinflation. Historically these fields were strongly state-owned."
      },
      "pros": {
        "es": "Se orientan sistemáticamente hacia el superávit, desregulación de aduanas e incentivos por libre competencia en vez de cepos, bajando el peso del estado sobre el ciudadano de a pie.",
        "en": "They are systematically oriented towards surplus, customs deregulation, and free competition incentives instead of cepos, lowering the weight of the state on the ordinary citizen."
      },
      "cons": {
        "es": "Transformaciones veloces que requieren un proceso empinado de adaptabilidad empresarial, además de ajustes severos en recortes de gasto público y coparticipación que tensan las economías cerradas provinciales.",
        "en": "Fast transformations requiring a steep business adaptability process, besides severe adjustments in public spending cuts and co-participation that tense closed provincial economies."
      }
    }
  },
  {
    "id": "law-generated-46",
    "title": {
      "es": "Implementación de Incentivos a la Inversión",
      "en": "Implementation of Investment Incentives"
    },
    "description": {
      "es": "Normativa estratégica enfocada en incentivos a la inversión para impulsar el desarrollo de la Nación y estabilizar los márgenes institucionales.",
      "en": "Strategic regulation focused on investment incentives to boost the Nation's development and stabilize institutional margins."
    },
    "date": "2024-06-16",
    "status": "active",
    "category": "Economía",
    "imageUrl": "https://images.unsplash.com/photo-1579532537598-459ecdaf39cc?q=80&w=1000&auto=format&fit=crop",
    "analytics": {
      "historical": {
        "es": "Datos en revisión. Los eventos fueron registrados durante uno de los periodos de mayor celeridad legislativa desde la hiperinflación de 1989. Históricamente estos rubros estuvieron fuertemente estatizados.",
        "en": "Data under review. Events were registered during one of the periods of highest legislative speed since the 1989 hyperinflation. Historically these fields were strongly state-owned."
      },
      "pros": {
        "es": "Se orientan sistemáticamente hacia el superávit, desregulación de aduanas e incentivos por libre competencia en vez de cepos, bajando el peso del estado sobre el ciudadano de a pie.",
        "en": "They are systematically oriented towards surplus, customs deregulation, and free competition incentives instead of cepos, lowering the weight of the state on the ordinary citizen."
      },
      "cons": {
        "es": "Transformaciones veloces que requieren un proceso empinado de adaptabilidad empresarial, además de ajustes severos en recortes de gasto público y coparticipación que tensan las economías cerradas provinciales.",
        "en": "Fast transformations requiring a steep business adaptability process, besides severe adjustments in public spending cuts and co-participation that tense closed provincial economies."
      }
    }
  },
  {
    "id": "law-generated-26",
    "title": {
      "es": "Implementación de Reforma del Código Penal",
      "en": "Implementation of Penal Code Reform"
    },
    "description": {
      "es": "Normativa estratégica enfocada en reforma del código penal para impulsar el desarrollo de la Nación y estabilizar los márgenes institucionales.",
      "en": "Strategic regulation focused on penal code reform to boost the Nation's development and stabilize institutional margins."
    },
    "date": "2024-06-10",
    "status": "active",
    "category": "Justicia",
    "imageUrl": "https://images.unsplash.com/photo-1505664159670-4f51952ddc87?q=80&w=1000&auto=format&fit=crop",
    "analytics": {
      "historical": {
        "es": "Datos en revisión. Los eventos fueron registrados durante uno de los periodos de mayor celeridad legislativa desde la hiperinflación de 1989. Históricamente estos rubros estuvieron fuertemente estatizados.",
        "en": "Data under review. Events were registered during one of the periods of highest legislative speed since the 1989 hyperinflation. Historically these fields were strongly state-owned."
      },
      "pros": {
        "es": "Se orientan sistemáticamente hacia el superávit, desregulación de aduanas e incentivos por libre competencia en vez de cepos, bajando el peso del estado sobre el ciudadano de a pie.",
        "en": "They are systematically oriented towards surplus, customs deregulation, and free competition incentives instead of cepos, lowering the weight of the state on the ordinary citizen."
      },
      "cons": {
        "es": "Transformaciones veloces que requieren un proceso empinado de adaptabilidad empresarial, además de ajustes severos en recortes de gasto público y coparticipación que tensan las economías cerradas provinciales.",
        "en": "Fast transformations requiring a steep business adaptability process, besides severe adjustments in public spending cuts and co-participation that tense closed provincial economies."
      }
    }
  },
  {
    "id": "law-generated-10",
    "title": {
      "es": "Modificación a la Desregulación del Comercio",
      "en": "Modification to the Trade Deregulation"
    },
    "description": {
      "es": "Normativa estratégica enfocada en desregulación del comercio para impulsar el desarrollo de la Nación y estabilizar los márgenes institucionales.",
      "en": "Strategic regulation focused on trade deregulation to boost the Nation's development and stabilize institutional margins."
    },
    "date": "2024-04-24",
    "status": "active",
    "category": "Desregulación",
    "imageUrl": "https://images.unsplash.com/photo-1451187580459-43490279c0fa?q=80&w=1000&auto=format&fit=crop",
    "analytics": {
      "historical": {
        "es": "Datos en revisión. Los eventos fueron registrados durante uno de los periodos de mayor celeridad legislativa desde la hiperinflación de 1989. Históricamente estos rubros estuvieron fuertemente estatizados.",
        "en": "Data under review. Events were registered during one of the periods of highest legislative speed since the 1989 hyperinflation. Historically these fields were strongly state-owned."
      },
      "pros": {
        "es": "Se orientan sistemáticamente hacia el superávit, desregulación de aduanas e incentivos por libre competencia en vez de cepos, bajando el peso del estado sobre el ciudadano de a pie.",
        "en": "They are systematically oriented towards surplus, customs deregulation, and free competition incentives instead of cepos, lowering the weight of the state on the ordinary citizen."
      },
      "cons": {
        "es": "Transformaciones veloces que requieren un proceso empinado de adaptabilidad empresarial, además de ajustes severos en recortes de gasto público y coparticipación que tensan las economías cerradas provinciales.",
        "en": "Fast transformations requiring a steep business adaptability process, besides severe adjustments in public spending cuts and co-participation that tense closed provincial economies."
      }
    }
  },
  {
    "id": "law-generated-34",
    "title": {
      "es": "Implementación de Plan de Obras Privadas",
      "en": "Implementation of Private Works Plan"
    },
    "description": {
      "es": "Normativa estratégica enfocada en plan de obras privadas para impulsar el desarrollo de la Nación y estabilizar los márgenes institucionales.",
      "en": "Strategic regulation focused on private works plan to boost the Nation's development and stabilize institutional margins."
    },
    "date": "2024-04-13",
    "status": "active",
    "category": "Infraestructura",
    "imageUrl": "https://images.unsplash.com/photo-1541888086925-0c13d7894a4c?q=80&w=1000&auto=format&fit=crop",
    "analytics": {
      "historical": {
        "es": "Datos en revisión. Los eventos fueron registrados durante uno de los periodos de mayor celeridad legislativa desde la hiperinflación de 1989. Históricamente estos rubros estuvieron fuertemente estatizados.",
        "en": "Data under review. Events were registered during one of the periods of highest legislative speed since the 1989 hyperinflation. Historically these fields were strongly state-owned."
      },
      "pros": {
        "es": "Se orientan sistemáticamente hacia el superávit, desregulación de aduanas e incentivos por libre competencia en vez de cepos, bajando el peso del estado sobre el ciudadano de a pie.",
        "en": "They are systematically oriented towards surplus, customs deregulation, and free competition incentives instead of cepos, lowering the weight of the state on the ordinary citizen."
      },
      "cons": {
        "es": "Transformaciones veloces que requieren un proceso empinado de adaptabilidad empresarial, además de ajustes severos en recortes de gasto público y coparticipación que tensan las economías cerradas provinciales.",
        "en": "Fast transformations requiring a steep business adaptability process, besides severe adjustments in public spending cuts and co-participation that tense closed provincial economies."
      }
    }
  },
  {
    "id": "law-generated-41",
    "title": {
      "es": "Implementación de Privatización Estructural",
      "en": "Implementation of Structural Privatization"
    },
    "description": {
      "es": "Normativa estratégica enfocada en privatización estructural para impulsar el desarrollo de la Nación y estabilizar los márgenes institucionales.",
      "en": "Strategic regulation focused on structural privatization to boost the Nation's development and stabilize institutional margins."
    },
    "date": "2024-03-19",
    "status": "active",
    "category": "Reforma del Estado",
    "imageUrl": "https://images.unsplash.com/photo-1589829085413-56de8ae18c73?q=80&w=1000&auto=format&fit=crop",
    "analytics": {
      "historical": {
        "es": "Datos en revisión. Los eventos fueron registrados durante uno de los periodos de mayor celeridad legislativa desde la hiperinflación de 1989. Históricamente estos rubros estuvieron fuertemente estatizados.",
        "en": "Data under review. Events were registered during one of the periods of highest legislative speed since the 1989 hyperinflation. Historically these fields were strongly state-owned."
      },
      "pros": {
        "es": "Se orientan sistemáticamente hacia el superávit, desregulación de aduanas e incentivos por libre competencia en vez de cepos, bajando el peso del estado sobre el ciudadano de a pie.",
        "en": "They are systematically oriented towards surplus, customs deregulation, and free competition incentives instead of cepos, lowering the weight of the state on the ordinary citizen."
      },
      "cons": {
        "es": "Transformaciones veloces que requieren un proceso empinado de adaptabilidad empresarial, además de ajustes severos en recortes de gasto público y coparticipación que tensan las economías cerradas provinciales.",
        "en": "Fast transformations requiring a steep business adaptability process, besides severe adjustments in public spending cuts and co-participation that tense closed provincial economies."
      }
    }
  },
  {
    "id": "law-generated-35",
    "title": {
      "es": "Modificación a la Reforma Fiscal",
      "en": "Modification to the Fiscal Reform"
    },
    "description": {
      "es": "Normativa estratégica enfocada en reforma fiscal para impulsar el desarrollo de la Nación y estabilizar los márgenes institucionales.",
      "en": "Strategic regulation focused on fiscal reform to boost the Nation's development and stabilize institutional margins."
    },
    "date": "2024-03-05",
    "status": "active",
    "category": "Economía",
    "imageUrl": "https://images.unsplash.com/photo-1579532537598-459ecdaf39cc?q=80&w=1000&auto=format&fit=crop",
    "analytics": {
      "historical": {
        "es": "Datos en revisión. Los eventos fueron registrados durante uno de los periodos de mayor celeridad legislativa desde la hiperinflación de 1989. Históricamente estos rubros estuvieron fuertemente estatizados.",
        "en": "Data under review. Events were registered during one of the periods of highest legislative speed since the 1989 hyperinflation. Historically these fields were strongly state-owned."
      },
      "pros": {
        "es": "Se orientan sistemáticamente hacia el superávit, desregulación de aduanas e incentivos por libre competencia en vez de cepos, bajando el peso del estado sobre el ciudadano de a pie.",
        "en": "They are systematically oriented towards surplus, customs deregulation, and free competition incentives instead of cepos, lowering the weight of the state on the ordinary citizen."
      },
      "cons": {
        "es": "Transformaciones veloces que requieren un proceso empinado de adaptabilidad empresarial, además de ajustes severos en recortes de gasto público y coparticipación que tensan las economías cerradas provinciales.",
        "en": "Fast transformations requiring a steep business adaptability process, besides severe adjustments in public spending cuts and co-participation that tense closed provincial economies."
      }
    }
  },
  {
    "id": "law-generated-36",
    "title": {
      "es": "Implementación de Ley de Presupuesto",
      "en": "Implementation of Budget Law"
    },
    "description": {
      "es": "Normativa estratégica enfocada en ley de presupuesto para impulsar el desarrollo de la Nación y estabilizar los márgenes institucionales.",
      "en": "Strategic regulation focused on budget law to boost the Nation's development and stabilize institutional margins."
    },
    "date": "2024-03-02",
    "status": "active",
    "category": "Economía",
    "imageUrl": "https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?q=80&w=1000&auto=format&fit=crop",
    "analytics": {
      "historical": {
        "es": "Datos en revisión. Los eventos fueron registrados durante uno de los periodos de mayor celeridad legislativa desde la hiperinflación de 1989. Históricamente estos rubros estuvieron fuertemente estatizados.",
        "en": "Data under review. Events were registered during one of the periods of highest legislative speed since the 1989 hyperinflation. Historically these fields were strongly state-owned."
      },
      "pros": {
        "es": "Se orientan sistemáticamente hacia el superávit, desregulación de aduanas e incentivos por libre competencia en vez de cepos, bajando el peso del estado sobre el ciudadano de a pie.",
        "en": "They are systematically oriented towards surplus, customs deregulation, and free competition incentives instead of cepos, lowering the weight of the state on the ordinary citizen."
      },
      "cons": {
        "es": "Transformaciones veloces que requieren un proceso empinado de adaptabilidad empresarial, además de ajustes severos en recortes de gasto público y coparticipación que tensan las economías cerradas provinciales.",
        "en": "Fast transformations requiring a steep business adaptability process, besides severe adjustments in public spending cuts and co-participation that tense closed provincial economies."
      }
    }
  },
  {
    "id": "law-generated-39",
    "title": {
      "es": "Resolución Conjunta sobre Reforma del Código Penal",
      "en": "Joint Resolution on Penal Code Reform"
    },
    "description": {
      "es": "Normativa estratégica enfocada en reforma del código penal para impulsar el desarrollo de la Nación y estabilizar los márgenes institucionales.",
      "en": "Strategic regulation focused on penal code reform to boost the Nation's development and stabilize institutional margins."
    },
    "date": "2024-03-02",
    "status": "active",
    "category": "Justicia",
    "imageUrl": "https://images.unsplash.com/photo-1505664159670-4f51952ddc87?q=80&w=1000&auto=format&fit=crop",
    "analytics": {
      "historical": {
        "es": "Datos en revisión. Los eventos fueron registrados durante uno de los periodos de mayor celeridad legislativa desde la hiperinflación de 1989. Históricamente estos rubros estuvieron fuertemente estatizados.",
        "en": "Data under review. Events were registered during one of the periods of highest legislative speed since the 1989 hyperinflation. Historically these fields were strongly state-owned."
      },
      "pros": {
        "es": "Se orientan sistemáticamente hacia el superávit, desregulación de aduanas e incentivos por libre competencia en vez de cepos, bajando el peso del estado sobre el ciudadano de a pie.",
        "en": "They are systematically oriented towards surplus, customs deregulation, and free competition incentives instead of cepos, lowering the weight of the state on the ordinary citizen."
      },
      "cons": {
        "es": "Transformaciones veloces que requieren un proceso empinado de adaptabilidad empresarial, además de ajustes severos en recortes de gasto público y coparticipación que tensan las economías cerradas provinciales.",
        "en": "Fast transformations requiring a steep business adaptability process, besides severe adjustments in public spending cuts and co-participation that tense closed provincial economies."
      }
    }
  },
  {
    "id": "law-generated-16",
    "title": {
      "es": "Decreto Reglamentario para Privatización Estructural",
      "en": "Regulatory Decree for Structural Privatization"
    },
    "description": {
      "es": "Normativa estratégica enfocada en privatización estructural para impulsar el desarrollo de la Nación y estabilizar los márgenes institucionales.",
      "en": "Strategic regulation focused on structural privatization to boost the Nation's development and stabilize institutional margins."
    },
    "date": "2024-02-07",
    "status": "active",
    "category": "Reforma del Estado",
    "imageUrl": "https://images.unsplash.com/photo-1507679622767-cea14ed41372?q=80&w=1000&auto=format&fit=crop",
    "analytics": {
      "historical": {
        "es": "Datos en revisión. Los eventos fueron registrados durante uno de los periodos de mayor celeridad legislativa desde la hiperinflación de 1989. Históricamente estos rubros estuvieron fuertemente estatizados.",
        "en": "Data under review. Events were registered during one of the periods of highest legislative speed since the 1989 hyperinflation. Historically these fields were strongly state-owned."
      },
      "pros": {
        "es": "Se orientan sistemáticamente hacia el superávit, desregulación de aduanas e incentivos por libre competencia en vez de cepos, bajando el peso del estado sobre el ciudadano de a pie.",
        "en": "They are systematically oriented towards surplus, customs deregulation, and free competition incentives instead of cepos, lowering the weight of the state on the ordinary citizen."
      },
      "cons": {
        "es": "Transformaciones veloces que requieren un proceso empinado de adaptabilidad empresarial, además de ajustes severos en recortes de gasto público y coparticipación que tensan las economías cerradas provinciales.",
        "en": "Fast transformations requiring a steep business adaptability process, besides severe adjustments in public spending cuts and co-participation that tense closed provincial economies."
      }
    }
  },
  {
    "id": "law-generated-1",
    "title": {
      "es": "Resolución Conjunta sobre Modernización Laboral",
      "en": "Joint Resolution on Labor Modernization"
    },
    "description": {
      "es": "Normativa estratégica enfocada en modernización laboral para impulsar el desarrollo de la Nación y estabilizar los márgenes institucionales.",
      "en": "Strategic regulation focused on labor modernization to boost the Nation's development and stabilize institutional margins."
    },
    "date": "2024-02-03",
    "status": "active",
    "category": "Trabajo",
    "imageUrl": "https://images.unsplash.com/photo-1521587760476-6c12a4b040da?q=80&w=1000&auto=format&fit=crop",
    "analytics": {
      "historical": {
        "es": "Datos en revisión. Los eventos fueron registrados durante uno de los periodos de mayor celeridad legislativa desde la hiperinflación de 1989. Históricamente estos rubros estuvieron fuertemente estatizados.",
        "en": "Data under review. Events were registered during one of the periods of highest legislative speed since the 1989 hyperinflation. Historically these fields were strongly state-owned."
      },
      "pros": {
        "es": "Se orientan sistemáticamente hacia el superávit, desregulación de aduanas e incentivos por libre competencia en vez de cepos, bajando el peso del estado sobre el ciudadano de a pie.",
        "en": "They are systematically oriented towards surplus, customs deregulation, and free competition incentives instead of cepos, lowering the weight of the state on the ordinary citizen."
      },
      "cons": {
        "es": "Transformaciones veloces que requieren un proceso empinado de adaptabilidad empresarial, además de ajustes severos en recortes de gasto público y coparticipación que tensan las economías cerradas provinciales.",
        "en": "Fast transformations requiring a steep business adaptability process, besides severe adjustments in public spending cuts and co-participation that tense closed provincial economies."
      }
    }
  },
  {
    "id": "law-generated-28",
    "title": {
      "es": "Decreto Reglamentario para Reforma del Código Penal",
      "en": "Regulatory Decree for Penal Code Reform"
    },
    "description": {
      "es": "Normativa estratégica enfocada en reforma del código penal para impulsar el desarrollo de la Nación y estabilizar los márgenes institucionales.",
      "en": "Strategic regulation focused on penal code reform to boost the Nation's development and stabilize institutional margins."
    },
    "date": "2024-01-06",
    "status": "active",
    "category": "Justicia",
    "imageUrl": "https://images.unsplash.com/photo-1505664159670-4f51952ddc87?q=80&w=1000&auto=format&fit=crop",
    "analytics": {
      "historical": {
        "es": "Datos en revisión. Los eventos fueron registrados durante uno de los periodos de mayor celeridad legislativa desde la hiperinflación de 1989. Históricamente estos rubros estuvieron fuertemente estatizados.",
        "en": "Data under review. Events were registered during one of the periods of highest legislative speed since the 1989 hyperinflation. Historically these fields were strongly state-owned."
      },
      "pros": {
        "es": "Se orientan sistemáticamente hacia el superávit, desregulación de aduanas e incentivos por libre competencia en vez de cepos, bajando el peso del estado sobre el ciudadano de a pie.",
        "en": "They are systematically oriented towards surplus, customs deregulation, and free competition incentives instead of cepos, lowering the weight of the state on the ordinary citizen."
      },
      "cons": {
        "es": "Transformaciones veloces que requieren un proceso empinado de adaptabilidad empresarial, además de ajustes severos en recortes de gasto público y coparticipación que tensan las economías cerradas provinciales.",
        "en": "Fast transformations requiring a steep business adaptability process, besides severe adjustments in public spending cuts and co-participation that tense closed provincial economies."
      }
    }
  },
  {
    "id": "law-generated-22",
    "title": {
      "es": "Decreto Reglamentario para Incentivos a la Inversión",
      "en": "Regulatory Decree for Investment Incentives"
    },
    "description": {
      "es": "Normativa estratégica enfocada en incentivos a la inversión para impulsar el desarrollo de la Nación y estabilizar los márgenes institucionales.",
      "en": "Strategic regulation focused on investment incentives to boost the Nation's development and stabilize institutional margins."
    },
    "date": "2024-01-05",
    "status": "active",
    "category": "Economía",
    "imageUrl": "https://images.unsplash.com/photo-1579532537598-459ecdaf39cc?q=80&w=1000&auto=format&fit=crop",
    "analytics": {
      "historical": {
        "es": "Datos en revisión. Los eventos fueron registrados durante uno de los periodos de mayor celeridad legislativa desde la hiperinflación de 1989. Históricamente estos rubros estuvieron fuertemente estatizados.",
        "en": "Data under review. Events were registered during one of the periods of highest legislative speed since the 1989 hyperinflation. Historically these fields were strongly state-owned."
      },
      "pros": {
        "es": "Se orientan sistemáticamente hacia el superávit, desregulación de aduanas e incentivos por libre competencia en vez de cepos, bajando el peso del estado sobre el ciudadano de a pie.",
        "en": "They are systematically oriented towards surplus, customs deregulation, and free competition incentives instead of cepos, lowering the weight of the state on the ordinary citizen."
      },
      "cons": {
        "es": "Transformaciones veloces que requieren un proceso empinado de adaptabilidad empresarial, además de ajustes severos en recortes de gasto público y coparticipación que tensan las economías cerradas provinciales.",
        "en": "Fast transformations requiring a steep business adaptability process, besides severe adjustments in public spending cuts and co-participation that tense closed provincial economies."
      }
    }
  },
  {
    "id": "law-generated-4",
    "title": {
      "es": "Modificación a la Vouchers Educativos",
      "en": "Modification to the Educational Vouchers"
    },
    "description": {
      "es": "Normativa estratégica enfocada en vouchers educativos para impulsar el desarrollo de la Nación y estabilizar los márgenes institucionales.",
      "en": "Strategic regulation focused on educational vouchers to boost the Nation's development and stabilize institutional margins."
    },
    "date": "2023-12-26",
    "status": "active",
    "category": "Educación",
    "imageUrl": "https://images.unsplash.com/photo-1523050854058-8df90110c9f1?q=80&w=1000&auto=format&fit=crop",
    "analytics": {
      "historical": {
        "es": "Datos en revisión. Los eventos fueron registrados durante uno de los periodos de mayor celeridad legislativa desde la hiperinflación de 1989. Históricamente estos rubros estuvieron fuertemente estatizados.",
        "en": "Data under review. Events were registered during one of the periods of highest legislative speed since the 1989 hyperinflation. Historically these fields were strongly state-owned."
      },
      "pros": {
        "es": "Se orientan sistemáticamente hacia el superávit, desregulación de aduanas e incentivos por libre competencia en vez de cepos, bajando el peso del estado sobre el ciudadano de a pie.",
        "en": "They are systematically oriented towards surplus, customs deregulation, and free competition incentives instead of cepos, lowering the weight of the state on the ordinary citizen."
      },
      "cons": {
        "es": "Transformaciones veloces que requieren un proceso empinado de adaptabilidad empresarial, además de ajustes severos en recortes de gasto público y coparticipación que tensan las economías cerradas provinciales.",
        "en": "Fast transformations requiring a steep business adaptability process, besides severe adjustments in public spending cuts and co-participation that tense closed provincial economies."
      }
    }
  },
  {
    "id": "dnu-70-2023",
    "title": {
      "es": "DNU 70/2023: Reconstrucción de la Economía",
      "en": "DNU 70/2023: Reconstruction of the Economy"
    },
    "description": {
      "es": "Decreto fundacional que eliminó regulaciones como la Ley de Alquileres.",
      "en": "Foundational decree that eliminated regulations such as the Rent Law."
    },
    "date": "2023-12-21",
    "status": "active",
    "category": "Desregulación",
    "imageUrl": "https://images.unsplash.com/photo-1589829085413-56de8ae18c73?q=80&w=1000&auto=format&fit=crop",
    "analytics": {
      "historical": {
        "es": "Instrumentación relámpago en Diciembre 2023 luego de asumir el poder, desregulando Prepagas, Alquileres, Comercio Interior y Política Aerocomercial de un solo tajo.",
        "en": "Lightning instrumentation in December 2023 after assuming power, deregulating Prepaid Health, Rentals, Internal Commerce, and Aerocommercial Policy in one fell swoop."
      },
      "pros": {
        "es": "Aumentó en un 200% la oferta de propiedades de alquiler en la Capital. Modernizó el sistema de farmacias e impulsó la apertura de cielos libres (low-cost).",
        "en": "Increased the supply of rental properties in the Capital by 200%. Modernized the pharmacy system and promoted the opening of free skies (low-cost)."
      },
      "cons": {
        "es": "Polémica jurídica sobre la 'Necesidad y Urgencia' para saltar al Congreso, resultando en un revés de la corte que frenó temporalmente su capítulo de leyes de trabajo originales.",
        "en": "Legal controversy over the 'Necessity and Urgency' to bypass Congress, resulting in a court setback that temporarily halted its original labor law chapter."
      }
    }
  },
  {
    "id": "law-generated-37",
    "title": {
      "es": "Resolución Conjunta sobre Apertura de Cielos",
      "en": "Joint Resolution on Open Skies"
    },
    "description": {
      "es": "Normativa estratégica enfocada en apertura de cielos para impulsar el desarrollo de la Nación y estabilizar los márgenes institucionales.",
      "en": "Strategic regulation focused on open skies to boost the Nation's development and stabilize institutional margins."
    },
    "date": "2023-12-17",
    "status": "active",
    "category": "Transporte",
    "imageUrl": "https://images.unsplash.com/photo-1473341304170-971dccb5ac1e?q=80&w=1000&auto=format&fit=crop",
    "analytics": {
      "historical": {
        "es": "Datos en revisión. Los eventos fueron registrados durante uno de los periodos de mayor celeridad legislativa desde la hiperinflación de 1989. Históricamente estos rubros estuvieron fuertemente estatizados.",
        "en": "Data under review. Events were registered during one of the periods of highest legislative speed since the 1989 hyperinflation. Historically these fields were strongly state-owned."
      },
      "pros": {
        "es": "Se orientan sistemáticamente hacia el superávit, desregulación de aduanas e incentivos por libre competencia en vez de cepos, bajando el peso del estado sobre el ciudadano de a pie.",
        "en": "They are systematically oriented towards surplus, customs deregulation, and free competition incentives instead of cepos, lowering the weight of the state on the ordinary citizen."
      },
      "cons": {
        "es": "Transformaciones veloces que requieren un proceso empinado de adaptabilidad empresarial, además de ajustes severos en recortes de gasto público y coparticipación que tensan las economías cerradas provinciales.",
        "en": "Fast transformations requiring a steep business adaptability process, besides severe adjustments in public spending cuts and co-participation that tense closed provincial economies."
      }
    }
  },
  {
    "id": "law-generated-38",
    "title": {
      "es": "Implementación de Modernización Laboral",
      "en": "Implementation of Labor Modernization"
    },
    "description": {
      "es": "Normativa estratégica enfocada en modernización laboral para impulsar el desarrollo de la Nación y estabilizar los márgenes institucionales.",
      "en": "Strategic regulation focused on labor modernization to boost the Nation's development and stabilize institutional margins."
    },
    "date": "2023-12-15",
    "status": "active",
    "category": "Trabajo",
    "imageUrl": "https://images.unsplash.com/photo-1521587760476-6c12a4b040da?q=80&w=1000&auto=format&fit=crop",
    "analytics": {
      "historical": {
        "es": "Datos en revisión. Los eventos fueron registrados durante uno de los periodos de mayor celeridad legislativa desde la hiperinflación de 1989. Históricamente estos rubros estuvieron fuertemente estatizados.",
        "en": "Data under review. Events were registered during one of the periods of highest legislative speed since the 1989 hyperinflation. Historically these fields were strongly state-owned."
      },
      "pros": {
        "es": "Se orientan sistemáticamente hacia el superávit, desregulación de aduanas e incentivos por libre competencia en vez de cepos, bajando el peso del estado sobre el ciudadano de a pie.",
        "en": "They are systematically oriented towards surplus, customs deregulation, and free competition incentives instead of cepos, lowering the weight of the state on the ordinary citizen."
      },
      "cons": {
        "es": "Transformaciones veloces que requieren un proceso empinado de adaptabilidad empresarial, además de ajustes severos en recortes de gasto público y coparticipación que tensan las economías cerradas provinciales.",
        "en": "Fast transformations requiring a steep business adaptability process, besides severe adjustments in public spending cuts and co-participation that tense closed provincial economies."
      }
    }
  }
];

export const MOCK_NEWS: NewsItem[] = [
  {
    "id": "news-feb-2026-fmi-respaldo",
    "title": {
      "es": "El FMI respalda la profunda agenda de reformas de Milei",
      "en": "IMF backs Milei's deep reform agenda"
    },
    "summary": {
      "es": "El Fondo Monetario Internacional salió a aplaudir públicamente el plan económico. Para la economía de tu casa, esto es una señal de confianza que ayuda a que lleguen inversiones externas y la plata valga más a futuro.",
      "en": "The International Monetary Fund publicly applauded the economic plan. For your household economy, this is a sign of trust that helps foreign investments arrive and makes your money worth more in the future."
    },
    "date": "2026-02-17",
    "imageUrl": "https://images.unsplash.com/photo-1579532537598-459ecdaf39cc?q=80&w=1000&auto=format&fit=crop",
    "analytics": {
      "historical": {
        "es": "Argentina tiene la deuda viva más grande con el organismo, que fue constantemente renegociada de forma tortuosa debido a incumplimientos pasados seriales de los compromisos fiscales de otros mandatos.",
        "en": "Argentina has the largest live debt with the organization, which was constantly tortuously renegotiated due to serial past breaches of fiscal commitments in other terms."
      },
      "pros": {
        "es": "Facilita la salida total del CEPO cambiario, asegura líneas crediticias de emergencia y baja profundamente el Riesgo País abaratando créditos privados para empresas locales.",
        "en": "Facilitates the total exit from the exchange rate CEPO, ensures emergency credit lines, and deeply lowers the Country Risk, cheapening private credits for local businesses."
      },
      "cons": {
        "es": "El FMI insiste continuamente que no cesar en el ajuste social podría mellar las encuestas populares o causar un daño en el tramo de pobreza estructural en el corto plazo mitigable.",
        "en": "The IMF continuously insists that not stopping in social adjustment could dent popular polls or cause damage in the structural poverty segment in the short mitigable term."
      }
    }
  },
  {
    "id": "news-feb-2026-superavit",
    "title": {
      "es": "Acumulación récord de reservas en febrero 2026",
      "en": "Record accumulation of reserves in February 2026"
    },
    "summary": {
      "es": "Las políticas monetarias consolidan el superávit y la reducción de inflación sostenida.",
      "en": "Monetary policies consolidate the surplus and sustained inflation reduction."
    },
    "date": "2026-02-15",
    "imageUrl": "https://images.unsplash.com/photo-1526304640581-d334cdbbf45e?q=80&w=1000&auto=format&fit=crop",
    "analytics": {
      "historical": {
        "es": "Las Reservas Netas del BCRA en Diciembre 2023 eran negativas en cerca de -$11.500 Millones USD, posicionando al país al filo de una hiperinflación monetaria.",
        "en": "The Net Reserves of the BCRA in December 2023 were negative by around -$11.500 Million USD, positioning the country on the edge of monetary hyperinflation."
      },
      "pros": {
        "es": "El escudo financiero permite sostener en el tiempo las importaciones. Dispara los precios de los bonos argentinos en el exterior, atrayendo capitales especulativos al país. Logro de equilibrio sólido monetario.",
        "en": "The financial shield allows sustaining imports over time. Shoots up the prices of Argentine bonds abroad, attracting speculative capitals to the country. Achievement of solid monetary balance."
      },
      "cons": {
        "es": "La alta acumulación forzada viene acompañada del cepo blend y retraso cambiario a los exportadores agricultores que aún sienten fuerte la merma tributaria.",
        "en": "The high forced accumulation comes accompanied by the blend cepo and exchange delay to agricultural exporters who still strongly feel the tributary decline."
      }
    }
  },
  {
    "id": "news-generated-32",
    "title": {
      "es": "El Ministro anuncia desregulación del comercio",
      "en": "The Minister announces trade deregulation"
    },
    "summary": {
      "es": "El gobierno presentó un detallado informe sobre desregulación del comercio, demostrando con cifras oficiales el impacto positivo generalizado en la sociedad civil.",
      "en": "The government presented a detailed report on trade deregulation, demonstrating with official figures the widespread positive impact on civil society."
    },
    "date": "2026-02-11",
    "imageUrl": "https://images.unsplash.com/photo-1451187580459-43490279c0fa?q=80&w=1000&auto=format&fit=crop",
    "analytics": {
      "historical": {
        "es": "Datos en revisión. Los eventos fueron registrados durante uno de los periodos de mayor celeridad legislativa desde la hiperinflación de 1989. Históricamente estos rubros estuvieron fuertemente estatizados.",
        "en": "Data under review. Events were registered during one of the periods of highest legislative speed since the 1989 hyperinflation. Historically these fields were strongly state-owned."
      },
      "pros": {
        "es": "Se orientan sistemáticamente hacia el superávit, desregulación de aduanas e incentivos por libre competencia en vez de cepos, bajando el peso del estado sobre el ciudadano de a pie.",
        "en": "They are systematically oriented towards surplus, customs deregulation, and free competition incentives instead of cepos, lowering the weight of the state on the ordinary citizen."
      },
      "cons": {
        "es": "Transformaciones veloces que requieren un proceso empinado de adaptabilidad empresarial, además de ajustes severos en recortes de gasto público y coparticipación que tensan las economías cerradas provinciales.",
        "en": "Fast transformations requiring a steep business adaptability process, besides severe adjustments in public spending cuts and co-participation that tense closed provincial economies."
      }
    }
  },
  {
    "id": "news-jan-2026-grandeza",
    "title": {
      "es": "Decreto 56/2026: Año de la Grandeza Argentina",
      "en": "Decree 56/2026: Year of Argentine Greatness"
    },
    "summary": {
      "es": "El gobierno oficializó que este 2026 será dedicado a consolidar todo el esfuerzo hecho en la etapa de estabilización. Todos los papeles oficiales llevarán esta marca con miras a un fuerte crecimiento económico que empiece a sentirse pronto en los bolsillos.",
      "en": "The government made it official that this 2026 will be dedicated to consolidating all the effort made in the stabilization phase. All official papers will bear this mark with a view to a strong economic growth that will begin to be felt soon."
    },
    "date": "2026-01-29",
    "imageUrl": "https://images.unsplash.com/photo-1541872703874-fa7252ce7f48?q=80&w=1000&auto=format&fit=crop",
    "analytics": {
      "historical": {
        "es": "Tras la dura estabilización y el 'Año Defensa de la Constitución 2024' y 'Año Reconstrucción 2025', el gobierno instaura el mote semiótico final dando a entender que los sacrificios acabaron para dar lugar a los resultados reales de producción.",
        "en": "After the hard stabilization and the 'Year Defense of the Constitution 2024' and 'Year Reconstruction 2025', the government establishes the final semiotic nickname implying that the sacrifices are over to make room for real production results."
      },
      "pros": {
        "es": "Instala en la ciudadanía expectativas macro positivas (Bullish). Comunica unidad y norte claro para las oficinas y corporaciones transnacionales. Reafirma rumbo definitivo de gestión liberal sin dar un paso atrás.",
        "en": "Installs positive macro expectations (Bullish) in citizenship. Communicates unity and clear north for offices and transnational corporations. Reaffirms definitive liberal management course without taking a step back."
      },
      "cons": {
        "es": "Si las previsiones de alto crecimiento del PIB anual no concuerdan contundentemente hacia final del calendario, puede convertirse en un boomerang político fuerte frente al desgaste de salarios privados.",
        "en": "If the forecasts of high annual GDP growth do not match overwhelmingly towards the end of the calendar, it can become a strong political boomerang facing the wear of private salaries."
      }
    }
  },
  {
    "id": "news-generated-33",
    "title": {
      "es": "Avance clave para desregulación del comercio",
      "en": "Key advance for trade deregulation"
    },
    "summary": {
      "es": "El gobierno presentó un detallado informe sobre desregulación del comercio, demostrando con cifras oficiales el impacto positivo generalizado en la sociedad civil.",
      "en": "The government presented a detailed report on trade deregulation, demonstrating with official figures the widespread positive impact on civil society."
    },
    "date": "2026-01-25",
    "imageUrl": "https://images.unsplash.com/photo-1554224155-6726b3ff858f?q=80&w=1000&auto=format&fit=crop",
    "analytics": {
      "historical": {
        "es": "Datos en revisión. Los eventos fueron registrados durante uno de los periodos de mayor celeridad legislativa desde la hiperinflación de 1989. Históricamente estos rubros estuvieron fuertemente estatizados.",
        "en": "Data under review. Events were registered during one of the periods of highest legislative speed since the 1989 hyperinflation. Historically these fields were strongly state-owned."
      },
      "pros": {
        "es": "Se orientan sistemáticamente hacia el superávit, desregulación de aduanas e incentivos por libre competencia en vez de cepos, bajando el peso del estado sobre el ciudadano de a pie.",
        "en": "They are systematically oriented towards surplus, customs deregulation, and free competition incentives instead of cepos, lowering the weight of the state on the ordinary citizen."
      },
      "cons": {
        "es": "Transformaciones veloces que requieren un proceso empinado de adaptabilidad empresarial, además de ajustes severos en recortes de gasto público y coparticipación que tensan las economías cerradas provinciales.",
        "en": "Fast transformations requiring a steep business adaptability process, besides severe adjustments in public spending cuts and co-participation that tense closed provincial economies."
      }
    }
  },
  {
    "id": "news-jan-2026-digitalizacion",
    "title": {
      "es": "El 100% de los trámites nacionales son digitales",
      "en": "100% of national procedures are digital"
    },
    "summary": {
      "es": "Toda la burocracia estatal puede gestionarse desde MiArgentina a partir de 2026.",
      "en": "All state bureaucracy can be managed from MiArgentina as of 2026."
    },
    "date": "2026-01-20",
    "imageUrl": "https://images.unsplash.com/photo-1451187580459-43490279c0fa?q=80&w=1000&auto=format&fit=crop",
    "analytics": {
      "historical": {
        "es": "Atraso sistémico en modernización. Los ciudadanos de las afueras debían viajar físicamente 600km a Buenos Aires para aprobar validaciones o certificaciones gubernamentales específicas.",
        "en": "Systemic delay in modernization. Outskirts citizens had to physically travel 600km to Buenos Aires to approve specific government validations or certifications."
      },
      "pros": {
        "es": "Ahorro incalculable de horas-hombre. Se cortó de raíz el negocio oscuro y monopolio de los gestores que tramitaban expedientes pagando coimas. Reducción gigantesca en uso y compra de papeles e impresoras estatales.",
        "en": "Incalculable savings of man-hours. The dark business and monopoly of managers who processed files paying bribes was cut at roots. Gigantic reduction in use and purchase of papers and state printers."
      },
      "cons": {
        "es": "Brecha tecnológica: una porción de adultos mayores sin alfabetización digital tiene severas frustraciones al verse obligados a tramites dactilares o biométricos desde el teléfono celular inteligente.",
        "en": "Technological gap: a portion of older adults without digital literacy has severe frustrations when forced to finger or biometric procedures from the smart cell phone."
      }
    }
  },
  {
    "id": "news-generated-17",
    "title": {
      "es": "Histórico hito en modernización laboral",
      "en": "Historic milestone in labor modernization"
    },
    "summary": {
      "es": "El gobierno presentó un detallado informe sobre modernización laboral, demostrando con cifras oficiales el impacto positivo generalizado en la sociedad civil.",
      "en": "The government presented a detailed report on labor modernization, demonstrating with official figures the widespread positive impact on civil society."
    },
    "date": "2026-01-12",
    "imageUrl": "https://images.unsplash.com/photo-1521587760476-6c12a4b040da?q=80&w=1000&auto=format&fit=crop",
    "analytics": {
      "historical": {
        "es": "Datos en revisión. Los eventos fueron registrados durante uno de los periodos de mayor celeridad legislativa desde la hiperinflación de 1989. Históricamente estos rubros estuvieron fuertemente estatizados.",
        "en": "Data under review. Events were registered during one of the periods of highest legislative speed since the 1989 hyperinflation. Historically these fields were strongly state-owned."
      },
      "pros": {
        "es": "Se orientan sistemáticamente hacia el superávit, desregulación de aduanas e incentivos por libre competencia en vez de cepos, bajando el peso del estado sobre el ciudadano de a pie.",
        "en": "They are systematically oriented towards surplus, customs deregulation, and free competition incentives instead of cepos, lowering the weight of the state on the ordinary citizen."
      },
      "cons": {
        "es": "Transformaciones veloces que requieren un proceso empinado de adaptabilidad empresarial, además de ajustes severos en recortes de gasto público y coparticipación que tensan las economías cerradas provinciales.",
        "en": "Fast transformations requiring a steep business adaptability process, besides severe adjustments in public spending cuts and co-participation that tense closed provincial economies."
      }
    }
  },
  {
    "id": "news-generated-10",
    "title": {
      "es": "Histórico hito en reforma del código penal",
      "en": "Historic milestone in penal code reform"
    },
    "summary": {
      "es": "El gobierno presentó un detallado informe sobre reforma del código penal, demostrando con cifras oficiales el impacto positivo generalizado en la sociedad civil.",
      "en": "The government presented a detailed report on penal code reform, demonstrating with official figures the widespread positive impact on civil society."
    },
    "date": "2026-01-08",
    "imageUrl": "https://images.unsplash.com/photo-1505664159670-4f51952ddc87?q=80&w=1000&auto=format&fit=crop",
    "analytics": {
      "historical": {
        "es": "Datos en revisión. Los eventos fueron registrados durante uno de los periodos de mayor celeridad legislativa desde la hiperinflación de 1989. Históricamente estos rubros estuvieron fuertemente estatizados.",
        "en": "Data under review. Events were registered during one of the periods of highest legislative speed since the 1989 hyperinflation. Historically these fields were strongly state-owned."
      },
      "pros": {
        "es": "Se orientan sistemáticamente hacia el superávit, desregulación de aduanas e incentivos por libre competencia en vez de cepos, bajando el peso del estado sobre el ciudadano de a pie.",
        "en": "They are systematically oriented towards surplus, customs deregulation, and free competition incentives instead of cepos, lowering the weight of the state on the ordinary citizen."
      },
      "cons": {
        "es": "Transformaciones veloces que requieren un proceso empinado de adaptabilidad empresarial, además de ajustes severos en recortes de gasto público y coparticipación que tensan las economías cerradas provinciales.",
        "en": "Fast transformations requiring a steep business adaptability process, besides severe adjustments in public spending cuts and co-participation that tense closed provincial economies."
      }
    }
  },
  {
    "id": "news-generated-12",
    "title": {
      "es": "Resultados positivos sobre modernización laboral",
      "en": "Positive results on labor modernization"
    },
    "summary": {
      "es": "El gobierno presentó un detallado informe sobre modernización laboral, demostrando con cifras oficiales el impacto positivo generalizado en la sociedad civil.",
      "en": "The government presented a detailed report on labor modernization, demonstrating with official figures the widespread positive impact on civil society."
    },
    "date": "2026-01-08",
    "imageUrl": "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?q=80&w=1000&auto=format&fit=crop",
    "analytics": {
      "historical": {
        "es": "Datos en revisión. Los eventos fueron registrados durante uno de los periodos de mayor celeridad legislativa desde la hiperinflación de 1989. Históricamente estos rubros estuvieron fuertemente estatizados.",
        "en": "Data under review. Events were registered during one of the periods of highest legislative speed since the 1989 hyperinflation. Historically these fields were strongly state-owned."
      },
      "pros": {
        "es": "Se orientan sistemáticamente hacia el superávit, desregulación de aduanas e incentivos por libre competencia en vez de cepos, bajando el peso del estado sobre el ciudadano de a pie.",
        "en": "They are systematically oriented towards surplus, customs deregulation, and free competition incentives instead of cepos, lowering the weight of the state on the ordinary citizen."
      },
      "cons": {
        "es": "Transformaciones veloces que requieren un proceso empinado de adaptabilidad empresarial, además de ajustes severos en recortes de gasto público y coparticipación que tensan las economías cerradas provinciales.",
        "en": "Fast transformations requiring a steep business adaptability process, besides severe adjustments in public spending cuts and co-participation that tense closed provincial economies."
      }
    }
  },
  {
    "id": "news-generated-40",
    "title": {
      "es": "Avance clave para modernización laboral",
      "en": "Key advance for labor modernization"
    },
    "summary": {
      "es": "El gobierno presentó un detallado informe sobre modernización laboral, demostrando con cifras oficiales el impacto positivo generalizado en la sociedad civil.",
      "en": "The government presented a detailed report on labor modernization, demonstrating with official figures the widespread positive impact on civil society."
    },
    "date": "2026-01-05",
    "imageUrl": "https://images.unsplash.com/photo-1521587760476-6c12a4b040da?q=80&w=1000&auto=format&fit=crop",
    "analytics": {
      "historical": {
        "es": "Datos en revisión. Los eventos fueron registrados durante uno de los periodos de mayor celeridad legislativa desde la hiperinflación de 1989. Históricamente estos rubros estuvieron fuertemente estatizados.",
        "en": "Data under review. Events were registered during one of the periods of highest legislative speed since the 1989 hyperinflation. Historically these fields were strongly state-owned."
      },
      "pros": {
        "es": "Se orientan sistemáticamente hacia el superávit, desregulación de aduanas e incentivos por libre competencia en vez de cepos, bajando el peso del estado sobre el ciudadano de a pie.",
        "en": "They are systematically oriented towards surplus, customs deregulation, and free competition incentives instead of cepos, lowering the weight of the state on the ordinary citizen."
      },
      "cons": {
        "es": "Transformaciones veloces que requieren un proceso empinado de adaptabilidad empresarial, además de ajustes severos en recortes de gasto público y coparticipación que tensan las economías cerradas provinciales.",
        "en": "Fast transformations requiring a steep business adaptability process, besides severe adjustments in public spending cuts and co-participation that tense closed provincial economies."
      }
    }
  },
  {
    "id": "news-generated-28",
    "title": {
      "es": "Histórico hito en reforma del código penal",
      "en": "Historic milestone in penal code reform"
    },
    "summary": {
      "es": "El gobierno presentó un detallado informe sobre reforma del código penal, demostrando con cifras oficiales el impacto positivo generalizado en la sociedad civil.",
      "en": "The government presented a detailed report on penal code reform, demonstrating with official figures the widespread positive impact on civil society."
    },
    "date": "2026-01-04",
    "imageUrl": "https://images.unsplash.com/photo-1589829085413-56de8ae18c73?q=80&w=1000&auto=format&fit=crop",
    "analytics": {
      "historical": {
        "es": "Datos en revisión. Los eventos fueron registrados durante uno de los periodos de mayor celeridad legislativa desde la hiperinflación de 1989. Históricamente estos rubros estuvieron fuertemente estatizados.",
        "en": "Data under review. Events were registered during one of the periods of highest legislative speed since the 1989 hyperinflation. Historically these fields were strongly state-owned."
      },
      "pros": {
        "es": "Se orientan sistemáticamente hacia el superávit, desregulación de aduanas e incentivos por libre competencia en vez de cepos, bajando el peso del estado sobre el ciudadano de a pie.",
        "en": "They are systematically oriented towards surplus, customs deregulation, and free competition incentives instead of cepos, lowering the weight of the state on the ordinary citizen."
      },
      "cons": {
        "es": "Transformaciones veloces que requieren un proceso empinado de adaptabilidad empresarial, además de ajustes severos en recortes de gasto público y coparticipación que tensan las economías cerradas provinciales.",
        "en": "Fast transformations requiring a steep business adaptability process, besides severe adjustments in public spending cuts and co-participation that tense closed provincial economies."
      }
    }
  },
  {
    "id": "news-generated-11",
    "title": {
      "es": "Avance clave para incentivos a la inversión",
      "en": "Key advance for investment incentives"
    },
    "summary": {
      "es": "El gobierno presentó un detallado informe sobre incentivos a la inversión, demostrando con cifras oficiales el impacto positivo generalizado en la sociedad civil.",
      "en": "The government presented a detailed report on investment incentives, demonstrating with official figures the widespread positive impact on civil society."
    },
    "date": "2026-01-03",
    "imageUrl": "https://images.unsplash.com/photo-1579532537598-459ecdaf39cc?q=80&w=1000&auto=format&fit=crop",
    "analytics": {
      "historical": {
        "es": "Datos en revisión. Los eventos fueron registrados durante uno de los periodos de mayor celeridad legislativa desde la hiperinflación de 1989. Históricamente estos rubros estuvieron fuertemente estatizados.",
        "en": "Data under review. Events were registered during one of the periods of highest legislative speed since the 1989 hyperinflation. Historically these fields were strongly state-owned."
      },
      "pros": {
        "es": "Se orientan sistemáticamente hacia el superávit, desregulación de aduanas e incentivos por libre competencia en vez de cepos, bajando el peso del estado sobre el ciudadano de a pie.",
        "en": "They are systematically oriented towards surplus, customs deregulation, and free competition incentives instead of cepos, lowering the weight of the state on the ordinary citizen."
      },
      "cons": {
        "es": "Transformaciones veloces que requieren un proceso empinado de adaptabilidad empresarial, además de ajustes severos en recortes de gasto público y coparticipación que tensan las economías cerradas provinciales.",
        "en": "Fast transformations requiring a steep business adaptability process, besides severe adjustments in public spending cuts and co-participation that tense closed provincial economies."
      }
    }
  },
  {
    "id": "news-generated-42",
    "title": {
      "es": "Histórico hito en desregulación del comercio",
      "en": "Historic milestone in trade deregulation"
    },
    "summary": {
      "es": "El gobierno presentó un detallado informe sobre desregulación del comercio, demostrando con cifras oficiales el impacto positivo generalizado en la sociedad civil.",
      "en": "The government presented a detailed report on trade deregulation, demonstrating with official figures the widespread positive impact on civil society."
    },
    "date": "2025-12-25",
    "imageUrl": "https://images.unsplash.com/photo-1554224155-6726b3ff858f?q=80&w=1000&auto=format&fit=crop",
    "analytics": {
      "historical": {
        "es": "Datos en revisión. Los eventos fueron registrados durante uno de los periodos de mayor celeridad legislativa desde la hiperinflación de 1989. Históricamente estos rubros estuvieron fuertemente estatizados.",
        "en": "Data under review. Events were registered during one of the periods of highest legislative speed since the 1989 hyperinflation. Historically these fields were strongly state-owned."
      },
      "pros": {
        "es": "Se orientan sistemáticamente hacia el superávit, desregulación de aduanas e incentivos por libre competencia en vez de cepos, bajando el peso del estado sobre el ciudadano de a pie.",
        "en": "They are systematically oriented towards surplus, customs deregulation, and free competition incentives instead of cepos, lowering the weight of the state on the ordinary citizen."
      },
      "cons": {
        "es": "Transformaciones veloces que requieren un proceso empinado de adaptabilidad empresarial, además de ajustes severos en recortes de gasto público y coparticipación que tensan las economías cerradas provinciales.",
        "en": "Fast transformations requiring a steep business adaptability process, besides severe adjustments in public spending cuts and co-participation that tense closed provincial economies."
      }
    }
  },
  {
    "id": "news-generated-44",
    "title": {
      "es": "El Ministro anuncia modernización laboral",
      "en": "The Minister announces labor modernization"
    },
    "summary": {
      "es": "El gobierno presentó un detallado informe sobre modernización laboral, demostrando con cifras oficiales el impacto positivo generalizado en la sociedad civil.",
      "en": "The government presented a detailed report on labor modernization, demonstrating with official figures the widespread positive impact on civil society."
    },
    "date": "2025-12-10",
    "imageUrl": "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?q=80&w=1000&auto=format&fit=crop",
    "analytics": {
      "historical": {
        "es": "Datos en revisión. Los eventos fueron registrados durante uno de los periodos de mayor celeridad legislativa desde la hiperinflación de 1989. Históricamente estos rubros estuvieron fuertemente estatizados.",
        "en": "Data under review. Events were registered during one of the periods of highest legislative speed since the 1989 hyperinflation. Historically these fields were strongly state-owned."
      },
      "pros": {
        "es": "Se orientan sistemáticamente hacia el superávit, desregulación de aduanas e incentivos por libre competencia en vez de cepos, bajando el peso del estado sobre el ciudadano de a pie.",
        "en": "They are systematically oriented towards surplus, customs deregulation, and free competition incentives instead of cepos, lowering the weight of the state on the ordinary citizen."
      },
      "cons": {
        "es": "Transformaciones veloces que requieren un proceso empinado de adaptabilidad empresarial, además de ajustes severos en recortes de gasto público y coparticipación que tensan las economías cerradas provinciales.",
        "en": "Fast transformations requiring a steep business adaptability process, besides severe adjustments in public spending cuts and co-participation that tense closed provincial economies."
      }
    }
  },
  {
    "id": "news-dec-2025-fbi-argentino",
    "title": {
      "es": "Creación de la Agencia Federal (El 'FBI Argentino')",
      "en": "Creation of the Federal Agency (The 'Argentine FBI')"
    },
    "summary": {
      "es": "Para que camines más tranquilo por la calle, se está armando una fuerza de élite especializada en perseguir mafias, narcos y terroristas, reestructurando a la policía para que tengan los mejores recursos al estilo de las grandes potencias mundiales.",
      "en": "So you can walk more safely on the street, an elite force specialized in pursuing mafias, narcos, and terrorists is being assembled, restructuring the police to have the best resources in the style of world powers."
    },
    "date": "2025-12-05",
    "imageUrl": "https://images.unsplash.com/photo-1589829085413-56de8ae18c73?q=80&w=1000&auto=format&fit=crop",
    "analytics": {
      "historical": {
        "es": "Fuerzas inconexas, obsoletas tecnológicamente y corrompidas, que trabajaban como 'compartimentos estancos'. No cruzaban expedientes ni inteligencia entre Gendarmería, Prefectura y Federal.",
        "en": "Disconnected forces, technologically obsolete and corrupted, which worked as 'watertight compartments'. Did not cross files nor intelligence between Gendarmerie, Prefecture, and Federal."
      },
      "pros": {
        "es": "Centralización del big-data criminal en software top-tier. Especialistas hiper-calificados que actúan rápido, desbaratando a líderes financieros de organizaciones terroristas como nunca antes se había medido.",
        "en": "Centralization of criminal big-data in top-tier software. Hyper-qualified specialists acting fast, disrupting financial leaders of terrorist organizations like never before measured."
      },
      "cons": {
        "es": "Costos muy elevados de armamento y capacitación internacional con agencias americanas e israelíes, más recelos internos entre las cúpulas antiguas por la quita de su soberanía jurisdiccional histórica previa.",
        "en": "Very high costs of weaponry and international training with American and Israeli agencies, plus internal mistrust among ancient leaderships for the removal of their previous historic jurisdictional sovereignty."
      }
    }
  },
  {
    "id": "news-generated-35",
    "title": {
      "es": "Histórico hito en ley de presupuesto",
      "en": "Historic milestone in budget law"
    },
    "summary": {
      "es": "El gobierno presentó un detallado informe sobre ley de presupuesto, demostrando con cifras oficiales el impacto positivo generalizado en la sociedad civil.",
      "en": "The government presented a detailed report on budget law, demonstrating with official figures the widespread positive impact on civil society."
    },
    "date": "2025-11-20",
    "imageUrl": "https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?q=80&w=1000&auto=format&fit=crop",
    "analytics": {
      "historical": {
        "es": "Datos en revisión. Los eventos fueron registrados durante uno de los periodos de mayor celeridad legislativa desde la hiperinflación de 1989. Históricamente estos rubros estuvieron fuertemente estatizados.",
        "en": "Data under review. Events were registered during one of the periods of highest legislative speed since the 1989 hyperinflation. Historically these fields were strongly state-owned."
      },
      "pros": {
        "es": "Se orientan sistemáticamente hacia el superávit, desregulación de aduanas e incentivos por libre competencia en vez de cepos, bajando el peso del estado sobre el ciudadano de a pie.",
        "en": "They are systematically oriented towards surplus, customs deregulation, and free competition incentives instead of cepos, lowering the weight of the state on the ordinary citizen."
      },
      "cons": {
        "es": "Transformaciones veloces que requieren un proceso empinado de adaptabilidad empresarial, además de ajustes severos en recortes de gasto público y coparticipación que tensan las economías cerradas provinciales.",
        "en": "Fast transformations requiring a steep business adaptability process, besides severe adjustments in public spending cuts and co-participation that tense closed provincial economies."
      }
    }
  },
  {
    "id": "news-generated-50",
    "title": {
      "es": "Avance clave para reforma del código penal",
      "en": "Key advance for penal code reform"
    },
    "summary": {
      "es": "El gobierno presentó un detallado informe sobre reforma del código penal, demostrando con cifras oficiales el impacto positivo generalizado en la sociedad civil.",
      "en": "The government presented a detailed report on penal code reform, demonstrating with official figures the widespread positive impact on civil society."
    },
    "date": "2025-08-30",
    "imageUrl": "https://images.unsplash.com/photo-1589829085413-56de8ae18c73?q=80&w=1000&auto=format&fit=crop",
    "analytics": {
      "historical": {
        "es": "Datos en revisión. Los eventos fueron registrados durante uno de los periodos de mayor celeridad legislativa desde la hiperinflación de 1989. Históricamente estos rubros estuvieron fuertemente estatizados.",
        "en": "Data under review. Events were registered during one of the periods of highest legislative speed since the 1989 hyperinflation. Historically these fields were strongly state-owned."
      },
      "pros": {
        "es": "Se orientan sistemáticamente hacia el superávit, desregulación de aduanas e incentivos por libre competencia en vez de cepos, bajando el peso del estado sobre el ciudadano de a pie.",
        "en": "They are systematically oriented towards surplus, customs deregulation, and free competition incentives instead of cepos, lowering the weight of the state on the ordinary citizen."
      },
      "cons": {
        "es": "Transformaciones veloces que requieren un proceso empinado de adaptabilidad empresarial, además de ajustes severos en recortes de gasto público y coparticipación que tensan las economías cerradas provinciales.",
        "en": "Fast transformations requiring a steep business adaptability process, besides severe adjustments in public spending cuts and co-participation that tense closed provincial economies."
      }
    }
  },
  {
    "id": "news-generated-16",
    "title": {
      "es": "Avance clave para ley de presupuesto",
      "en": "Key advance for budget law"
    },
    "summary": {
      "es": "El gobierno presentó un detallado informe sobre ley de presupuesto, demostrando con cifras oficiales el impacto positivo generalizado en la sociedad civil.",
      "en": "The government presented a detailed report on budget law, demonstrating with official figures the widespread positive impact on civil society."
    },
    "date": "2025-08-29",
    "imageUrl": "https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?q=80&w=1000&auto=format&fit=crop",
    "analytics": {
      "historical": {
        "es": "Datos en revisión. Los eventos fueron registrados durante uno de los periodos de mayor celeridad legislativa desde la hiperinflación de 1989. Históricamente estos rubros estuvieron fuertemente estatizados.",
        "en": "Data under review. Events were registered during one of the periods of highest legislative speed since the 1989 hyperinflation. Historically these fields were strongly state-owned."
      },
      "pros": {
        "es": "Se orientan sistemáticamente hacia el superávit, desregulación de aduanas e incentivos por libre competencia en vez de cepos, bajando el peso del estado sobre el ciudadano de a pie.",
        "en": "They are systematically oriented towards surplus, customs deregulation, and free competition incentives instead of cepos, lowering the weight of the state on the ordinary citizen."
      },
      "cons": {
        "es": "Transformaciones veloces que requieren un proceso empinado de adaptabilidad empresarial, además de ajustes severos en recortes de gasto público y coparticipación que tensan las economías cerradas provinciales.",
        "en": "Fast transformations requiring a steep business adaptability process, besides severe adjustments in public spending cuts and co-participation that tense closed provincial economies."
      }
    }
  },
  {
    "id": "news-generated-39",
    "title": {
      "es": "Histórico hito en reforma fiscal",
      "en": "Historic milestone in fiscal reform"
    },
    "summary": {
      "es": "El gobierno presentó un detallado informe sobre reforma fiscal, demostrando con cifras oficiales el impacto positivo generalizado en la sociedad civil.",
      "en": "The government presented a detailed report on fiscal reform, demonstrating with official figures the widespread positive impact on civil society."
    },
    "date": "2025-08-16",
    "imageUrl": "https://images.unsplash.com/photo-1579532537598-459ecdaf39cc?q=80&w=1000&auto=format&fit=crop",
    "analytics": {
      "historical": {
        "es": "Datos en revisión. Los eventos fueron registrados durante uno de los periodos de mayor celeridad legislativa desde la hiperinflación de 1989. Históricamente estos rubros estuvieron fuertemente estatizados.",
        "en": "Data under review. Events were registered during one of the periods of highest legislative speed since the 1989 hyperinflation. Historically these fields were strongly state-owned."
      },
      "pros": {
        "es": "Se orientan sistemáticamente hacia el superávit, desregulación de aduanas e incentivos por libre competencia en vez de cepos, bajando el peso del estado sobre el ciudadano de a pie.",
        "en": "They are systematically oriented towards surplus, customs deregulation, and free competition incentives instead of cepos, lowering the weight of the state on the ordinary citizen."
      },
      "cons": {
        "es": "Transformaciones veloces que requieren un proceso empinado de adaptabilidad empresarial, además de ajustes severos en recortes de gasto público y coparticipación que tensan las economías cerradas provinciales.",
        "en": "Fast transformations requiring a steep business adaptability process, besides severe adjustments in public spending cuts and co-participation that tense closed provincial economies."
      }
    }
  },
  {
    "id": "news-generated-20",
    "title": {
      "es": "Resultados positivos sobre plan de obras privadas",
      "en": "Positive results on private works plan"
    },
    "summary": {
      "es": "El gobierno presentó un detallado informe sobre plan de obras privadas, demostrando con cifras oficiales el impacto positivo generalizado en la sociedad civil.",
      "en": "The government presented a detailed report on private works plan, demonstrating with official figures the widespread positive impact on civil society."
    },
    "date": "2025-08-15",
    "imageUrl": "https://images.unsplash.com/photo-1541888086925-0c13d7894a4c?q=80&w=1000&auto=format&fit=crop",
    "analytics": {
      "historical": {
        "es": "Datos en revisión. Los eventos fueron registrados durante uno de los periodos de mayor celeridad legislativa desde la hiperinflación de 1989. Históricamente estos rubros estuvieron fuertemente estatizados.",
        "en": "Data under review. Events were registered during one of the periods of highest legislative speed since the 1989 hyperinflation. Historically these fields were strongly state-owned."
      },
      "pros": {
        "es": "Se orientan sistemáticamente hacia el superávit, desregulación de aduanas e incentivos por libre competencia en vez de cepos, bajando el peso del estado sobre el ciudadano de a pie.",
        "en": "They are systematically oriented towards surplus, customs deregulation, and free competition incentives instead of cepos, lowering the weight of the state on the ordinary citizen."
      },
      "cons": {
        "es": "Transformaciones veloces que requieren un proceso empinado de adaptabilidad empresarial, además de ajustes severos en recortes de gasto público y coparticipación que tensan las economías cerradas provinciales.",
        "en": "Fast transformations requiring a steep business adaptability process, besides severe adjustments in public spending cuts and co-participation that tense closed provincial economies."
      }
    }
  },
  {
    "id": "news-generated-15",
    "title": {
      "es": "Avance clave para plan de obras privadas",
      "en": "Key advance for private works plan"
    },
    "summary": {
      "es": "El gobierno presentó un detallado informe sobre plan de obras privadas, demostrando con cifras oficiales el impacto positivo generalizado en la sociedad civil.",
      "en": "The government presented a detailed report on private works plan, demonstrating with official figures the widespread positive impact on civil society."
    },
    "date": "2025-07-04",
    "imageUrl": "https://images.unsplash.com/photo-1504307651254-35680f356dfd?q=80&w=1000&auto=format&fit=crop",
    "analytics": {
      "historical": {
        "es": "Datos en revisión. Los eventos fueron registrados durante uno de los periodos de mayor celeridad legislativa desde la hiperinflación de 1989. Históricamente estos rubros estuvieron fuertemente estatizados.",
        "en": "Data under review. Events were registered during one of the periods of highest legislative speed since the 1989 hyperinflation. Historically these fields were strongly state-owned."
      },
      "pros": {
        "es": "Se orientan sistemáticamente hacia el superávit, desregulación de aduanas e incentivos por libre competencia en vez de cepos, bajando el peso del estado sobre el ciudadano de a pie.",
        "en": "They are systematically oriented towards surplus, customs deregulation, and free competition incentives instead of cepos, lowering the weight of the state on the ordinary citizen."
      },
      "cons": {
        "es": "Transformaciones veloces que requieren un proceso empinado de adaptabilidad empresarial, además de ajustes severos en recortes de gasto público y coparticipación que tensan las economías cerradas provinciales.",
        "en": "Fast transformations requiring a steep business adaptability process, besides severe adjustments in public spending cuts and co-participation that tense closed provincial economies."
      }
    }
  },
  {
    "id": "news-generated-29",
    "title": {
      "es": "Histórico hito en reforma del código penal",
      "en": "Historic milestone in penal code reform"
    },
    "summary": {
      "es": "El gobierno presentó un detallado informe sobre reforma del código penal, demostrando con cifras oficiales el impacto positivo generalizado en la sociedad civil.",
      "en": "The government presented a detailed report on penal code reform, demonstrating with official figures the widespread positive impact on civil society."
    },
    "date": "2025-05-21",
    "imageUrl": "https://images.unsplash.com/photo-1589829085413-56de8ae18c73?q=80&w=1000&auto=format&fit=crop",
    "analytics": {
      "historical": {
        "es": "Datos en revisión. Los eventos fueron registrados durante uno de los periodos de mayor celeridad legislativa desde la hiperinflación de 1989. Históricamente estos rubros estuvieron fuertemente estatizados.",
        "en": "Data under review. Events were registered during one of the periods of highest legislative speed since the 1989 hyperinflation. Historically these fields were strongly state-owned."
      },
      "pros": {
        "es": "Se orientan sistemáticamente hacia el superávit, desregulación de aduanas e incentivos por libre competencia en vez de cepos, bajando el peso del estado sobre el ciudadano de a pie.",
        "en": "They are systematically oriented towards surplus, customs deregulation, and free competition incentives instead of cepos, lowering the weight of the state on the ordinary citizen."
      },
      "cons": {
        "es": "Transformaciones veloces que requieren un proceso empinado de adaptabilidad empresarial, además de ajustes severos en recortes de gasto público y coparticipación que tensan las economías cerradas provinciales.",
        "en": "Fast transformations requiring a steep business adaptability process, besides severe adjustments in public spending cuts and co-participation that tense closed provincial economies."
      }
    }
  },
  {
    "id": "news-generated-22",
    "title": {
      "es": "Avance clave para desregulación del comercio",
      "en": "Key advance for trade deregulation"
    },
    "summary": {
      "es": "El gobierno presentó un detallado informe sobre desregulación del comercio, demostrando con cifras oficiales el impacto positivo generalizado en la sociedad civil.",
      "en": "The government presented a detailed report on trade deregulation, demonstrating with official figures the widespread positive impact on civil society."
    },
    "date": "2025-05-04",
    "imageUrl": "https://images.unsplash.com/photo-1451187580459-43490279c0fa?q=80&w=1000&auto=format&fit=crop",
    "analytics": {
      "historical": {
        "es": "Datos en revisión. Los eventos fueron registrados durante uno de los periodos de mayor celeridad legislativa desde la hiperinflación de 1989. Históricamente estos rubros estuvieron fuertemente estatizados.",
        "en": "Data under review. Events were registered during one of the periods of highest legislative speed since the 1989 hyperinflation. Historically these fields were strongly state-owned."
      },
      "pros": {
        "es": "Se orientan sistemáticamente hacia el superávit, desregulación de aduanas e incentivos por libre competencia en vez de cepos, bajando el peso del estado sobre el ciudadano de a pie.",
        "en": "They are systematically oriented towards surplus, customs deregulation, and free competition incentives instead of cepos, lowering the weight of the state on the ordinary citizen."
      },
      "cons": {
        "es": "Transformaciones veloces que requieren un proceso empinado de adaptabilidad empresarial, además de ajustes severos en recortes de gasto público y coparticipación que tensan las economías cerradas provinciales.",
        "en": "Fast transformations requiring a steep business adaptability process, besides severe adjustments in public spending cuts and co-participation that tense closed provincial economies."
      }
    }
  },
  {
    "id": "news-generated-47",
    "title": {
      "es": "Avance clave para plan de obras privadas",
      "en": "Key advance for private works plan"
    },
    "summary": {
      "es": "El gobierno presentó un detallado informe sobre plan de obras privadas, demostrando con cifras oficiales el impacto positivo generalizado en la sociedad civil.",
      "en": "The government presented a detailed report on private works plan, demonstrating with official figures the widespread positive impact on civil society."
    },
    "date": "2025-04-21",
    "imageUrl": "https://images.unsplash.com/photo-1541888086925-0c13d7894a4c?q=80&w=1000&auto=format&fit=crop",
    "analytics": {
      "historical": {
        "es": "Datos en revisión. Los eventos fueron registrados durante uno de los periodos de mayor celeridad legislativa desde la hiperinflación de 1989. Históricamente estos rubros estuvieron fuertemente estatizados.",
        "en": "Data under review. Events were registered during one of the periods of highest legislative speed since the 1989 hyperinflation. Historically these fields were strongly state-owned."
      },
      "pros": {
        "es": "Se orientan sistemáticamente hacia el superávit, desregulación de aduanas e incentivos por libre competencia en vez de cepos, bajando el peso del estado sobre el ciudadano de a pie.",
        "en": "They are systematically oriented towards surplus, customs deregulation, and free competition incentives instead of cepos, lowering the weight of the state on the ordinary citizen."
      },
      "cons": {
        "es": "Transformaciones veloces que requieren un proceso empinado de adaptabilidad empresarial, además de ajustes severos en recortes de gasto público y coparticipación que tensan las economías cerradas provinciales.",
        "en": "Fast transformations requiring a steep business adaptability process, besides severe adjustments in public spending cuts and co-participation that tense closed provincial economies."
      }
    }
  },
  {
    "id": "news-generated-25",
    "title": {
      "es": "Resultados positivos sobre reforma del código penal",
      "en": "Positive results on penal code reform"
    },
    "summary": {
      "es": "El gobierno presentó un detallado informe sobre reforma del código penal, demostrando con cifras oficiales el impacto positivo generalizado en la sociedad civil.",
      "en": "The government presented a detailed report on penal code reform, demonstrating with official figures the widespread positive impact on civil society."
    },
    "date": "2025-02-24",
    "imageUrl": "https://images.unsplash.com/photo-1505664159670-4f51952ddc87?q=80&w=1000&auto=format&fit=crop",
    "analytics": {
      "historical": {
        "es": "Datos en revisión. Los eventos fueron registrados durante uno de los periodos de mayor celeridad legislativa desde la hiperinflación de 1989. Históricamente estos rubros estuvieron fuertemente estatizados.",
        "en": "Data under review. Events were registered during one of the periods of highest legislative speed since the 1989 hyperinflation. Historically these fields were strongly state-owned."
      },
      "pros": {
        "es": "Se orientan sistemáticamente hacia el superávit, desregulación de aduanas e incentivos por libre competencia en vez de cepos, bajando el peso del estado sobre el ciudadano de a pie.",
        "en": "They are systematically oriented towards surplus, customs deregulation, and free competition incentives instead of cepos, lowering the weight of the state on the ordinary citizen."
      },
      "cons": {
        "es": "Transformaciones veloces que requieren un proceso empinado de adaptabilidad empresarial, además de ajustes severos en recortes de gasto público y coparticipación que tensan las economías cerradas provinciales.",
        "en": "Fast transformations requiring a steep business adaptability process, besides severe adjustments in public spending cuts and co-participation that tense closed provincial economies."
      }
    }
  },
  {
    "id": "news-generated-37",
    "title": {
      "es": "Avance clave para plan de obras privadas",
      "en": "Key advance for private works plan"
    },
    "summary": {
      "es": "El gobierno presentó un detallado informe sobre plan de obras privadas, demostrando con cifras oficiales el impacto positivo generalizado en la sociedad civil.",
      "en": "The government presented a detailed report on private works plan, demonstrating with official figures the widespread positive impact on civil society."
    },
    "date": "2025-02-20",
    "imageUrl": "https://images.unsplash.com/photo-1504307651254-35680f356dfd?q=80&w=1000&auto=format&fit=crop",
    "analytics": {
      "historical": {
        "es": "Datos en revisión. Los eventos fueron registrados durante uno de los periodos de mayor celeridad legislativa desde la hiperinflación de 1989. Históricamente estos rubros estuvieron fuertemente estatizados.",
        "en": "Data under review. Events were registered during one of the periods of highest legislative speed since the 1989 hyperinflation. Historically these fields were strongly state-owned."
      },
      "pros": {
        "es": "Se orientan sistemáticamente hacia el superávit, desregulación de aduanas e incentivos por libre competencia en vez de cepos, bajando el peso del estado sobre el ciudadano de a pie.",
        "en": "They are systematically oriented towards surplus, customs deregulation, and free competition incentives instead of cepos, lowering the weight of the state on the ordinary citizen."
      },
      "cons": {
        "es": "Transformaciones veloces que requieren un proceso empinado de adaptabilidad empresarial, además de ajustes severos en recortes de gasto público y coparticipación que tensan las economías cerradas provinciales.",
        "en": "Fast transformations requiring a steep business adaptability process, besides severe adjustments in public spending cuts and co-participation that tense closed provincial economies."
      }
    }
  },
  {
    "id": "news-generated-48",
    "title": {
      "es": "Resultados positivos sobre reforma del código penal",
      "en": "Positive results on penal code reform"
    },
    "summary": {
      "es": "El gobierno presentó un detallado informe sobre reforma del código penal, demostrando con cifras oficiales el impacto positivo generalizado en la sociedad civil.",
      "en": "The government presented a detailed report on penal code reform, demonstrating with official figures the widespread positive impact on civil society."
    },
    "date": "2025-02-02",
    "imageUrl": "https://images.unsplash.com/photo-1505664159670-4f51952ddc87?q=80&w=1000&auto=format&fit=crop",
    "analytics": {
      "historical": {
        "es": "Datos en revisión. Los eventos fueron registrados durante uno de los periodos de mayor celeridad legislativa desde la hiperinflación de 1989. Históricamente estos rubros estuvieron fuertemente estatizados.",
        "en": "Data under review. Events were registered during one of the periods of highest legislative speed since the 1989 hyperinflation. Historically these fields were strongly state-owned."
      },
      "pros": {
        "es": "Se orientan sistemáticamente hacia el superávit, desregulación de aduanas e incentivos por libre competencia en vez de cepos, bajando el peso del estado sobre el ciudadano de a pie.",
        "en": "They are systematically oriented towards surplus, customs deregulation, and free competition incentives instead of cepos, lowering the weight of the state on the ordinary citizen."
      },
      "cons": {
        "es": "Transformaciones veloces que requieren un proceso empinado de adaptabilidad empresarial, además de ajustes severos en recortes de gasto público y coparticipación que tensan las economías cerradas provinciales.",
        "en": "Fast transformations requiring a steep business adaptability process, besides severe adjustments in public spending cuts and co-participation that tense closed provincial economies."
      }
    }
  },
  {
    "id": "news-generated-21",
    "title": {
      "es": "Resultados positivos sobre vouchers educativos",
      "en": "Positive results on educational vouchers"
    },
    "summary": {
      "es": "El gobierno presentó un detallado informe sobre vouchers educativos, demostrando con cifras oficiales el impacto positivo generalizado en la sociedad civil.",
      "en": "The government presented a detailed report on educational vouchers, demonstrating with official figures the widespread positive impact on civil society."
    },
    "date": "2025-01-12",
    "imageUrl": "https://images.unsplash.com/photo-1503676260728-1c00da094a0b?q=80&w=1000&auto=format&fit=crop",
    "analytics": {
      "historical": {
        "es": "Datos en revisión. Los eventos fueron registrados durante uno de los periodos de mayor celeridad legislativa desde la hiperinflación de 1989. Históricamente estos rubros estuvieron fuertemente estatizados.",
        "en": "Data under review. Events were registered during one of the periods of highest legislative speed since the 1989 hyperinflation. Historically these fields were strongly state-owned."
      },
      "pros": {
        "es": "Se orientan sistemáticamente hacia el superávit, desregulación de aduanas e incentivos por libre competencia en vez de cepos, bajando el peso del estado sobre el ciudadano de a pie.",
        "en": "They are systematically oriented towards surplus, customs deregulation, and free competition incentives instead of cepos, lowering the weight of the state on the ordinary citizen."
      },
      "cons": {
        "es": "Transformaciones veloces que requieren un proceso empinado de adaptabilidad empresarial, además de ajustes severos en recortes de gasto público y coparticipación que tensan las economías cerradas provinciales.",
        "en": "Fast transformations requiring a steep business adaptability process, besides severe adjustments in public spending cuts and co-participation that tense closed provincial economies."
      }
    }
  },
  {
    "id": "news-generated-8",
    "title": {
      "es": "Histórico hito en incentivos a la inversión",
      "en": "Historic milestone in investment incentives"
    },
    "summary": {
      "es": "El gobierno presentó un detallado informe sobre incentivos a la inversión, demostrando con cifras oficiales el impacto positivo generalizado en la sociedad civil.",
      "en": "The government presented a detailed report on investment incentives, demonstrating with official figures the widespread positive impact on civil society."
    },
    "date": "2024-12-19",
    "imageUrl": "https://images.unsplash.com/photo-1526304640581-d334cdbbf45e?q=80&w=1000&auto=format&fit=crop",
    "analytics": {
      "historical": {
        "es": "Datos en revisión. Los eventos fueron registrados durante uno de los periodos de mayor celeridad legislativa desde la hiperinflación de 1989. Históricamente estos rubros estuvieron fuertemente estatizados.",
        "en": "Data under review. Events were registered during one of the periods of highest legislative speed since the 1989 hyperinflation. Historically these fields were strongly state-owned."
      },
      "pros": {
        "es": "Se orientan sistemáticamente hacia el superávit, desregulación de aduanas e incentivos por libre competencia en vez de cepos, bajando el peso del estado sobre el ciudadano de a pie.",
        "en": "They are systematically oriented towards surplus, customs deregulation, and free competition incentives instead of cepos, lowering the weight of the state on the ordinary citizen."
      },
      "cons": {
        "es": "Transformaciones veloces que requieren un proceso empinado de adaptabilidad empresarial, además de ajustes severos en recortes de gasto público y coparticipación que tensan las economías cerradas provinciales.",
        "en": "Fast transformations requiring a steep business adaptability process, besides severe adjustments in public spending cuts and co-participation that tense closed provincial economies."
      }
    }
  },
  {
    "id": "news-generated-45",
    "title": {
      "es": "Histórico hito en vouchers educativos",
      "en": "Historic milestone in educational vouchers"
    },
    "summary": {
      "es": "El gobierno presentó un detallado informe sobre vouchers educativos, demostrando con cifras oficiales el impacto positivo generalizado en la sociedad civil.",
      "en": "The government presented a detailed report on educational vouchers, demonstrating with official figures the widespread positive impact on civil society."
    },
    "date": "2024-12-18",
    "imageUrl": "https://images.unsplash.com/photo-1503676260728-1c00da094a0b?q=80&w=1000&auto=format&fit=crop",
    "analytics": {
      "historical": {
        "es": "Datos en revisión. Los eventos fueron registrados durante uno de los periodos de mayor celeridad legislativa desde la hiperinflación de 1989. Históricamente estos rubros estuvieron fuertemente estatizados.",
        "en": "Data under review. Events were registered during one of the periods of highest legislative speed since the 1989 hyperinflation. Historically these fields were strongly state-owned."
      },
      "pros": {
        "es": "Se orientan sistemáticamente hacia el superávit, desregulación de aduanas e incentivos por libre competencia en vez de cepos, bajando el peso del estado sobre el ciudadano de a pie.",
        "en": "They are systematically oriented towards surplus, customs deregulation, and free competition incentives instead of cepos, lowering the weight of the state on the ordinary citizen."
      },
      "cons": {
        "es": "Transformaciones veloces que requieren un proceso empinado de adaptabilidad empresarial, además de ajustes severos en recortes de gasto público y coparticipación que tensan las economías cerradas provinciales.",
        "en": "Fast transformations requiring a steep business adaptability process, besides severe adjustments in public spending cuts and co-participation that tense closed provincial economies."
      }
    }
  },
  {
    "id": "news-generated-24",
    "title": {
      "es": "Resultados positivos sobre apertura de cielos",
      "en": "Positive results on open skies"
    },
    "summary": {
      "es": "El gobierno presentó un detallado informe sobre apertura de cielos, demostrando con cifras oficiales el impacto positivo generalizado en la sociedad civil.",
      "en": "The government presented a detailed report on open skies, demonstrating with official figures the widespread positive impact on civil society."
    },
    "date": "2024-11-06",
    "imageUrl": "https://images.unsplash.com/photo-1473341304170-971dccb5ac1e?q=80&w=1000&auto=format&fit=crop",
    "analytics": {
      "historical": {
        "es": "Datos en revisión. Los eventos fueron registrados durante uno de los periodos de mayor celeridad legislativa desde la hiperinflación de 1989. Históricamente estos rubros estuvieron fuertemente estatizados.",
        "en": "Data under review. Events were registered during one of the periods of highest legislative speed since the 1989 hyperinflation. Historically these fields were strongly state-owned."
      },
      "pros": {
        "es": "Se orientan sistemáticamente hacia el superávit, desregulación de aduanas e incentivos por libre competencia en vez de cepos, bajando el peso del estado sobre el ciudadano de a pie.",
        "en": "They are systematically oriented towards surplus, customs deregulation, and free competition incentives instead of cepos, lowering the weight of the state on the ordinary citizen."
      },
      "cons": {
        "es": "Transformaciones veloces que requieren un proceso empinado de adaptabilidad empresarial, además de ajustes severos en recortes de gasto público y coparticipación que tensan las economías cerradas provinciales.",
        "en": "Fast transformations requiring a steep business adaptability process, besides severe adjustments in public spending cuts and co-participation that tense closed provincial economies."
      }
    }
  },
  {
    "id": "news-generated-4",
    "title": {
      "es": "El Ministro anuncia desregulación del comercio",
      "en": "The Minister announces trade deregulation"
    },
    "summary": {
      "es": "El gobierno presentó un detallado informe sobre desregulación del comercio, demostrando con cifras oficiales el impacto positivo generalizado en la sociedad civil.",
      "en": "The government presented a detailed report on trade deregulation, demonstrating with official figures the widespread positive impact on civil society."
    },
    "date": "2024-10-14",
    "imageUrl": "https://images.unsplash.com/photo-1554224155-6726b3ff858f?q=80&w=1000&auto=format&fit=crop",
    "analytics": {
      "historical": {
        "es": "Datos en revisión. Los eventos fueron registrados durante uno de los periodos de mayor celeridad legislativa desde la hiperinflación de 1989. Históricamente estos rubros estuvieron fuertemente estatizados.",
        "en": "Data under review. Events were registered during one of the periods of highest legislative speed since the 1989 hyperinflation. Historically these fields were strongly state-owned."
      },
      "pros": {
        "es": "Se orientan sistemáticamente hacia el superávit, desregulación de aduanas e incentivos por libre competencia en vez de cepos, bajando el peso del estado sobre el ciudadano de a pie.",
        "en": "They are systematically oriented towards surplus, customs deregulation, and free competition incentives instead of cepos, lowering the weight of the state on the ordinary citizen."
      },
      "cons": {
        "es": "Transformaciones veloces que requieren un proceso empinado de adaptabilidad empresarial, además de ajustes severos en recortes de gasto público y coparticipación que tensan las economías cerradas provinciales.",
        "en": "Fast transformations requiring a steep business adaptability process, besides severe adjustments in public spending cuts and co-participation that tense closed provincial economies."
      }
    }
  },
  {
    "id": "news-generated-1",
    "title": {
      "es": "Avance clave para apertura de cielos",
      "en": "Key advance for open skies"
    },
    "summary": {
      "es": "El gobierno presentó un detallado informe sobre apertura de cielos, demostrando con cifras oficiales el impacto positivo generalizado en la sociedad civil.",
      "en": "The government presented a detailed report on open skies, demonstrating with official figures the widespread positive impact on civil society."
    },
    "date": "2024-10-04",
    "imageUrl": "https://images.unsplash.com/photo-1436491865332-7a61a109cc05?q=80&w=1000&auto=format&fit=crop",
    "analytics": {
      "historical": {
        "es": "Datos en revisión. Los eventos fueron registrados durante uno de los periodos de mayor celeridad legislativa desde la hiperinflación de 1989. Históricamente estos rubros estuvieron fuertemente estatizados.",
        "en": "Data under review. Events were registered during one of the periods of highest legislative speed since the 1989 hyperinflation. Historically these fields were strongly state-owned."
      },
      "pros": {
        "es": "Se orientan sistemáticamente hacia el superávit, desregulación de aduanas e incentivos por libre competencia en vez de cepos, bajando el peso del estado sobre el ciudadano de a pie.",
        "en": "They are systematically oriented towards surplus, customs deregulation, and free competition incentives instead of cepos, lowering the weight of the state on the ordinary citizen."
      },
      "cons": {
        "es": "Transformaciones veloces que requieren un proceso empinado de adaptabilidad empresarial, además de ajustes severos en recortes de gasto público y coparticipación que tensan las economías cerradas provinciales.",
        "en": "Fast transformations requiring a steep business adaptability process, besides severe adjustments in public spending cuts and co-participation that tense closed provincial economies."
      }
    }
  },
  {
    "id": "news-generated-3",
    "title": {
      "es": "Resultados positivos sobre desregulación del comercio",
      "en": "Positive results on trade deregulation"
    },
    "summary": {
      "es": "El gobierno presentó un detallado informe sobre desregulación del comercio, demostrando con cifras oficiales el impacto positivo generalizado en la sociedad civil.",
      "en": "The government presented a detailed report on trade deregulation, demonstrating with official figures the widespread positive impact on civil society."
    },
    "date": "2024-10-03",
    "imageUrl": "https://images.unsplash.com/photo-1554224155-6726b3ff858f?q=80&w=1000&auto=format&fit=crop",
    "analytics": {
      "historical": {
        "es": "Datos en revisión. Los eventos fueron registrados durante uno de los periodos de mayor celeridad legislativa desde la hiperinflación de 1989. Históricamente estos rubros estuvieron fuertemente estatizados.",
        "en": "Data under review. Events were registered during one of the periods of highest legislative speed since the 1989 hyperinflation. Historically these fields were strongly state-owned."
      },
      "pros": {
        "es": "Se orientan sistemáticamente hacia el superávit, desregulación de aduanas e incentivos por libre competencia en vez de cepos, bajando el peso del estado sobre el ciudadano de a pie.",
        "en": "They are systematically oriented towards surplus, customs deregulation, and free competition incentives instead of cepos, lowering the weight of the state on the ordinary citizen."
      },
      "cons": {
        "es": "Transformaciones veloces que requieren un proceso empinado de adaptabilidad empresarial, además de ajustes severos en recortes de gasto público y coparticipación que tensan las economías cerradas provinciales.",
        "en": "Fast transformations requiring a steep business adaptability process, besides severe adjustments in public spending cuts and co-participation that tense closed provincial economies."
      }
    }
  },
  {
    "id": "news-generated-38",
    "title": {
      "es": "Resultados positivos sobre reforma fiscal",
      "en": "Positive results on fiscal reform"
    },
    "summary": {
      "es": "El gobierno presentó un detallado informe sobre reforma fiscal, demostrando con cifras oficiales el impacto positivo generalizado en la sociedad civil.",
      "en": "The government presented a detailed report on fiscal reform, demonstrating with official figures the widespread positive impact on civil society."
    },
    "date": "2024-08-23",
    "imageUrl": "https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?q=80&w=1000&auto=format&fit=crop",
    "analytics": {
      "historical": {
        "es": "Datos en revisión. Los eventos fueron registrados durante uno de los periodos de mayor celeridad legislativa desde la hiperinflación de 1989. Históricamente estos rubros estuvieron fuertemente estatizados.",
        "en": "Data under review. Events were registered during one of the periods of highest legislative speed since the 1989 hyperinflation. Historically these fields were strongly state-owned."
      },
      "pros": {
        "es": "Se orientan sistemáticamente hacia el superávit, desregulación de aduanas e incentivos por libre competencia en vez de cepos, bajando el peso del estado sobre el ciudadano de a pie.",
        "en": "They are systematically oriented towards surplus, customs deregulation, and free competition incentives instead of cepos, lowering the weight of the state on the ordinary citizen."
      },
      "cons": {
        "es": "Transformaciones veloces que requieren un proceso empinado de adaptabilidad empresarial, además de ajustes severos en recortes de gasto público y coparticipación que tensan las economías cerradas provinciales.",
        "en": "Fast transformations requiring a steep business adaptability process, besides severe adjustments in public spending cuts and co-participation that tense closed provincial economies."
      }
    }
  },
  {
    "id": "news-generated-7",
    "title": {
      "es": "El Ministro anuncia desregulación del comercio",
      "en": "The Minister announces trade deregulation"
    },
    "summary": {
      "es": "El gobierno presentó un detallado informe sobre desregulación del comercio, demostrando con cifras oficiales el impacto positivo generalizado en la sociedad civil.",
      "en": "The government presented a detailed report on trade deregulation, demonstrating with official figures the widespread positive impact on civil society."
    },
    "date": "2024-08-07",
    "imageUrl": "https://images.unsplash.com/photo-1554224155-6726b3ff858f?q=80&w=1000&auto=format&fit=crop",
    "analytics": {
      "historical": {
        "es": "Datos en revisión. Los eventos fueron registrados durante uno de los periodos de mayor celeridad legislativa desde la hiperinflación de 1989. Históricamente estos rubros estuvieron fuertemente estatizados.",
        "en": "Data under review. Events were registered during one of the periods of highest legislative speed since the 1989 hyperinflation. Historically these fields were strongly state-owned."
      },
      "pros": {
        "es": "Se orientan sistemáticamente hacia el superávit, desregulación de aduanas e incentivos por libre competencia en vez de cepos, bajando el peso del estado sobre el ciudadano de a pie.",
        "en": "They are systematically oriented towards surplus, customs deregulation, and free competition incentives instead of cepos, lowering the weight of the state on the ordinary citizen."
      },
      "cons": {
        "es": "Transformaciones veloces que requieren un proceso empinado de adaptabilidad empresarial, además de ajustes severos en recortes de gasto público y coparticipación que tensan las economías cerradas provinciales.",
        "en": "Fast transformations requiring a steep business adaptability process, besides severe adjustments in public spending cuts and co-participation that tense closed provincial economies."
      }
    }
  },
  {
    "id": "news-generated-34",
    "title": {
      "es": "Resultados positivos sobre ley de presupuesto",
      "en": "Positive results on budget law"
    },
    "summary": {
      "es": "El gobierno presentó un detallado informe sobre ley de presupuesto, demostrando con cifras oficiales el impacto positivo generalizado en la sociedad civil.",
      "en": "The government presented a detailed report on budget law, demonstrating with official figures the widespread positive impact on civil society."
    },
    "date": "2024-07-23",
    "imageUrl": "https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?q=80&w=1000&auto=format&fit=crop",
    "analytics": {
      "historical": {
        "es": "Datos en revisión. Los eventos fueron registrados durante uno de los periodos de mayor celeridad legislativa desde la hiperinflación de 1989. Históricamente estos rubros estuvieron fuertemente estatizados.",
        "en": "Data under review. Events were registered during one of the periods of highest legislative speed since the 1989 hyperinflation. Historically these fields were strongly state-owned."
      },
      "pros": {
        "es": "Se orientan sistemáticamente hacia el superávit, desregulación de aduanas e incentivos por libre competencia en vez de cepos, bajando el peso del estado sobre el ciudadano de a pie.",
        "en": "They are systematically oriented towards surplus, customs deregulation, and free competition incentives instead of cepos, lowering the weight of the state on the ordinary citizen."
      },
      "cons": {
        "es": "Transformaciones veloces que requieren un proceso empinado de adaptabilidad empresarial, además de ajustes severos en recortes de gasto público y coparticipación que tensan las economías cerradas provinciales.",
        "en": "Fast transformations requiring a steep business adaptability process, besides severe adjustments in public spending cuts and co-participation that tense closed provincial economies."
      }
    }
  },
  {
    "id": "news-generated-18",
    "title": {
      "es": "El Ministro anuncia plan de obras privadas",
      "en": "The Minister announces private works plan"
    },
    "summary": {
      "es": "El gobierno presentó un detallado informe sobre plan de obras privadas, demostrando con cifras oficiales el impacto positivo generalizado en la sociedad civil.",
      "en": "The government presented a detailed report on private works plan, demonstrating with official figures the widespread positive impact on civil society."
    },
    "date": "2024-07-12",
    "imageUrl": "https://images.unsplash.com/photo-1504307651254-35680f356dfd?q=80&w=1000&auto=format&fit=crop",
    "analytics": {
      "historical": {
        "es": "Datos en revisión. Los eventos fueron registrados durante uno de los periodos de mayor celeridad legislativa desde la hiperinflación de 1989. Históricamente estos rubros estuvieron fuertemente estatizados.",
        "en": "Data under review. Events were registered during one of the periods of highest legislative speed since the 1989 hyperinflation. Historically these fields were strongly state-owned."
      },
      "pros": {
        "es": "Se orientan sistemáticamente hacia el superávit, desregulación de aduanas e incentivos por libre competencia en vez de cepos, bajando el peso del estado sobre el ciudadano de a pie.",
        "en": "They are systematically oriented towards surplus, customs deregulation, and free competition incentives instead of cepos, lowering the weight of the state on the ordinary citizen."
      },
      "cons": {
        "es": "Transformaciones veloces que requieren un proceso empinado de adaptabilidad empresarial, además de ajustes severos en recortes de gasto público y coparticipación que tensan las economías cerradas provinciales.",
        "en": "Fast transformations requiring a steep business adaptability process, besides severe adjustments in public spending cuts and co-participation that tense closed provincial economies."
      }
    }
  },
  {
    "id": "news-generated-6",
    "title": {
      "es": "Resultados positivos sobre incentivos a la inversión",
      "en": "Positive results on investment incentives"
    },
    "summary": {
      "es": "El gobierno presentó un detallado informe sobre incentivos a la inversión, demostrando con cifras oficiales el impacto positivo generalizado en la sociedad civil.",
      "en": "The government presented a detailed report on investment incentives, demonstrating with official figures the widespread positive impact on civil society."
    },
    "date": "2024-06-28",
    "imageUrl": "https://images.unsplash.com/photo-1526304640581-d334cdbbf45e?q=80&w=1000&auto=format&fit=crop",
    "analytics": {
      "historical": {
        "es": "Datos en revisión. Los eventos fueron registrados durante uno de los periodos de mayor celeridad legislativa desde la hiperinflación de 1989. Históricamente estos rubros estuvieron fuertemente estatizados.",
        "en": "Data under review. Events were registered during one of the periods of highest legislative speed since the 1989 hyperinflation. Historically these fields were strongly state-owned."
      },
      "pros": {
        "es": "Se orientan sistemáticamente hacia el superávit, desregulación de aduanas e incentivos por libre competencia en vez de cepos, bajando el peso del estado sobre el ciudadano de a pie.",
        "en": "They are systematically oriented towards surplus, customs deregulation, and free competition incentives instead of cepos, lowering the weight of the state on the ordinary citizen."
      },
      "cons": {
        "es": "Transformaciones veloces que requieren un proceso empinado de adaptabilidad empresarial, además de ajustes severos en recortes de gasto público y coparticipación que tensan las economías cerradas provinciales.",
        "en": "Fast transformations requiring a steep business adaptability process, besides severe adjustments in public spending cuts and co-participation that tense closed provincial economies."
      }
    }
  },
  {
    "id": "news-generated-46",
    "title": {
      "es": "El Ministro anuncia incentivos a la inversión",
      "en": "The Minister announces investment incentives"
    },
    "summary": {
      "es": "El gobierno presentó un detallado informe sobre incentivos a la inversión, demostrando con cifras oficiales el impacto positivo generalizado en la sociedad civil.",
      "en": "The government presented a detailed report on investment incentives, demonstrating with official figures the widespread positive impact on civil society."
    },
    "date": "2024-06-24",
    "imageUrl": "https://images.unsplash.com/photo-1579532537598-459ecdaf39cc?q=80&w=1000&auto=format&fit=crop",
    "analytics": {
      "historical": {
        "es": "Datos en revisión. Los eventos fueron registrados durante uno de los periodos de mayor celeridad legislativa desde la hiperinflación de 1989. Históricamente estos rubros estuvieron fuertemente estatizados.",
        "en": "Data under review. Events were registered during one of the periods of highest legislative speed since the 1989 hyperinflation. Historically these fields were strongly state-owned."
      },
      "pros": {
        "es": "Se orientan sistemáticamente hacia el superávit, desregulación de aduanas e incentivos por libre competencia en vez de cepos, bajando el peso del estado sobre el ciudadano de a pie.",
        "en": "They are systematically oriented towards surplus, customs deregulation, and free competition incentives instead of cepos, lowering the weight of the state on the ordinary citizen."
      },
      "cons": {
        "es": "Transformaciones veloces que requieren un proceso empinado de adaptabilidad empresarial, además de ajustes severos en recortes de gasto público y coparticipación que tensan las economías cerradas provinciales.",
        "en": "Fast transformations requiring a steep business adaptability process, besides severe adjustments in public spending cuts and co-participation that tense closed provincial economies."
      }
    }
  },
  {
    "id": "news-generated-49",
    "title": {
      "es": "El Ministro anuncia apertura de cielos",
      "en": "The Minister announces open skies"
    },
    "summary": {
      "es": "El gobierno presentó un detallado informe sobre apertura de cielos, demostrando con cifras oficiales el impacto positivo generalizado en la sociedad civil.",
      "en": "The government presented a detailed report on open skies, demonstrating with official figures the widespread positive impact on civil society."
    },
    "date": "2024-06-14",
    "imageUrl": "https://images.unsplash.com/photo-1473341304170-971dccb5ac1e?q=80&w=1000&auto=format&fit=crop",
    "analytics": {
      "historical": {
        "es": "Datos en revisión. Los eventos fueron registrados durante uno de los periodos de mayor celeridad legislativa desde la hiperinflación de 1989. Históricamente estos rubros estuvieron fuertemente estatizados.",
        "en": "Data under review. Events were registered during one of the periods of highest legislative speed since the 1989 hyperinflation. Historically these fields were strongly state-owned."
      },
      "pros": {
        "es": "Se orientan sistemáticamente hacia el superávit, desregulación de aduanas e incentivos por libre competencia en vez de cepos, bajando el peso del estado sobre el ciudadano de a pie.",
        "en": "They are systematically oriented towards surplus, customs deregulation, and free competition incentives instead of cepos, lowering the weight of the state on the ordinary citizen."
      },
      "cons": {
        "es": "Transformaciones veloces que requieren un proceso empinado de adaptabilidad empresarial, además de ajustes severos en recortes de gasto público y coparticipación que tensan las economías cerradas provinciales.",
        "en": "Fast transformations requiring a steep business adaptability process, besides severe adjustments in public spending cuts and co-participation that tense closed provincial economies."
      }
    }
  },
  {
    "id": "news-generated-26",
    "title": {
      "es": "Resultados positivos sobre apertura de cielos",
      "en": "Positive results on open skies"
    },
    "summary": {
      "es": "El gobierno presentó un detallado informe sobre apertura de cielos, demostrando con cifras oficiales el impacto positivo generalizado en la sociedad civil.",
      "en": "The government presented a detailed report on open skies, demonstrating with official figures the widespread positive impact on civil society."
    },
    "date": "2024-05-13",
    "imageUrl": "https://images.unsplash.com/photo-1473341304170-971dccb5ac1e?q=80&w=1000&auto=format&fit=crop",
    "analytics": {
      "historical": {
        "es": "Datos en revisión. Los eventos fueron registrados durante uno de los periodos de mayor celeridad legislativa desde la hiperinflación de 1989. Históricamente estos rubros estuvieron fuertemente estatizados.",
        "en": "Data under review. Events were registered during one of the periods of highest legislative speed since the 1989 hyperinflation. Historically these fields were strongly state-owned."
      },
      "pros": {
        "es": "Se orientan sistemáticamente hacia el superávit, desregulación de aduanas e incentivos por libre competencia en vez de cepos, bajando el peso del estado sobre el ciudadano de a pie.",
        "en": "They are systematically oriented towards surplus, customs deregulation, and free competition incentives instead of cepos, lowering the weight of the state on the ordinary citizen."
      },
      "cons": {
        "es": "Transformaciones veloces que requieren un proceso empinado de adaptabilidad empresarial, además de ajustes severos en recortes de gasto público y coparticipación que tensan las economías cerradas provinciales.",
        "en": "Fast transformations requiring a steep business adaptability process, besides severe adjustments in public spending cuts and co-participation that tense closed provincial economies."
      }
    }
  },
  {
    "id": "news-generated-27",
    "title": {
      "es": "El Ministro anuncia plan de obras privadas",
      "en": "The Minister announces private works plan"
    },
    "summary": {
      "es": "El gobierno presentó un detallado informe sobre plan de obras privadas, demostrando con cifras oficiales el impacto positivo generalizado en la sociedad civil.",
      "en": "The government presented a detailed report on private works plan, demonstrating with official figures the widespread positive impact on civil society."
    },
    "date": "2024-04-27",
    "imageUrl": "https://images.unsplash.com/photo-1541888086925-0c13d7894a4c?q=80&w=1000&auto=format&fit=crop",
    "analytics": {
      "historical": {
        "es": "Datos en revisión. Los eventos fueron registrados durante uno de los periodos de mayor celeridad legislativa desde la hiperinflación de 1989. Históricamente estos rubros estuvieron fuertemente estatizados.",
        "en": "Data under review. Events were registered during one of the periods of highest legislative speed since the 1989 hyperinflation. Historically these fields were strongly state-owned."
      },
      "pros": {
        "es": "Se orientan sistemáticamente hacia el superávit, desregulación de aduanas e incentivos por libre competencia en vez de cepos, bajando el peso del estado sobre el ciudadano de a pie.",
        "en": "They are systematically oriented towards surplus, customs deregulation, and free competition incentives instead of cepos, lowering the weight of the state on the ordinary citizen."
      },
      "cons": {
        "es": "Transformaciones veloces que requieren un proceso empinado de adaptabilidad empresarial, además de ajustes severos en recortes de gasto público y coparticipación que tensan las economías cerradas provinciales.",
        "en": "Fast transformations requiring a steep business adaptability process, besides severe adjustments in public spending cuts and co-participation that tense closed provincial economies."
      }
    }
  },
  {
    "id": "news-generated-2",
    "title": {
      "es": "Resultados positivos sobre reforma fiscal",
      "en": "Positive results on fiscal reform"
    },
    "summary": {
      "es": "El gobierno presentó un detallado informe sobre reforma fiscal, demostrando con cifras oficiales el impacto positivo generalizado en la sociedad civil.",
      "en": "The government presented a detailed report on fiscal reform, demonstrating with official figures the widespread positive impact on civil society."
    },
    "date": "2024-04-05",
    "imageUrl": "https://images.unsplash.com/photo-1579532537598-459ecdaf39cc?q=80&w=1000&auto=format&fit=crop",
    "analytics": {
      "historical": {
        "es": "Datos en revisión. Los eventos fueron registrados durante uno de los periodos de mayor celeridad legislativa desde la hiperinflación de 1989. Históricamente estos rubros estuvieron fuertemente estatizados.",
        "en": "Data under review. Events were registered during one of the periods of highest legislative speed since the 1989 hyperinflation. Historically these fields were strongly state-owned."
      },
      "pros": {
        "es": "Se orientan sistemáticamente hacia el superávit, desregulación de aduanas e incentivos por libre competencia en vez de cepos, bajando el peso del estado sobre el ciudadano de a pie.",
        "en": "They are systematically oriented towards surplus, customs deregulation, and free competition incentives instead of cepos, lowering the weight of the state on the ordinary citizen."
      },
      "cons": {
        "es": "Transformaciones veloces que requieren un proceso empinado de adaptabilidad empresarial, además de ajustes severos en recortes de gasto público y coparticipación que tensan las economías cerradas provinciales.",
        "en": "Fast transformations requiring a steep business adaptability process, besides severe adjustments in public spending cuts and co-participation that tense closed provincial economies."
      }
    }
  },
  {
    "id": "news-generated-30",
    "title": {
      "es": "Avance clave para desregulación del comercio",
      "en": "Key advance for trade deregulation"
    },
    "summary": {
      "es": "El gobierno presentó un detallado informe sobre desregulación del comercio, demostrando con cifras oficiales el impacto positivo generalizado en la sociedad civil.",
      "en": "The government presented a detailed report on trade deregulation, demonstrating with official figures the widespread positive impact on civil society."
    },
    "date": "2024-03-31",
    "imageUrl": "https://images.unsplash.com/photo-1554224155-6726b3ff858f?q=80&w=1000&auto=format&fit=crop",
    "analytics": {
      "historical": {
        "es": "Datos en revisión. Los eventos fueron registrados durante uno de los periodos de mayor celeridad legislativa desde la hiperinflación de 1989. Históricamente estos rubros estuvieron fuertemente estatizados.",
        "en": "Data under review. Events were registered during one of the periods of highest legislative speed since the 1989 hyperinflation. Historically these fields were strongly state-owned."
      },
      "pros": {
        "es": "Se orientan sistemáticamente hacia el superávit, desregulación de aduanas e incentivos por libre competencia en vez de cepos, bajando el peso del estado sobre el ciudadano de a pie.",
        "en": "They are systematically oriented towards surplus, customs deregulation, and free competition incentives instead of cepos, lowering the weight of the state on the ordinary citizen."
      },
      "cons": {
        "es": "Transformaciones veloces que requieren un proceso empinado de adaptabilidad empresarial, además de ajustes severos en recortes de gasto público y coparticipación que tensan las economías cerradas provinciales.",
        "en": "Fast transformations requiring a steep business adaptability process, besides severe adjustments in public spending cuts and co-participation that tense closed provincial economies."
      }
    }
  },
  {
    "id": "news-generated-13",
    "title": {
      "es": "Resultados positivos sobre vouchers educativos",
      "en": "Positive results on educational vouchers"
    },
    "summary": {
      "es": "El gobierno presentó un detallado informe sobre vouchers educativos, demostrando con cifras oficiales el impacto positivo generalizado en la sociedad civil.",
      "en": "The government presented a detailed report on educational vouchers, demonstrating with official figures the widespread positive impact on civil society."
    },
    "date": "2024-03-24",
    "imageUrl": "https://images.unsplash.com/photo-1523050854058-8df90110c9f1?q=80&w=1000&auto=format&fit=crop",
    "analytics": {
      "historical": {
        "es": "Datos en revisión. Los eventos fueron registrados durante uno de los periodos de mayor celeridad legislativa desde la hiperinflación de 1989. Históricamente estos rubros estuvieron fuertemente estatizados.",
        "en": "Data under review. Events were registered during one of the periods of highest legislative speed since the 1989 hyperinflation. Historically these fields were strongly state-owned."
      },
      "pros": {
        "es": "Se orientan sistemáticamente hacia el superávit, desregulación de aduanas e incentivos por libre competencia en vez de cepos, bajando el peso del estado sobre el ciudadano de a pie.",
        "en": "They are systematically oriented towards surplus, customs deregulation, and free competition incentives instead of cepos, lowering the weight of the state on the ordinary citizen."
      },
      "cons": {
        "es": "Transformaciones veloces que requieren un proceso empinado de adaptabilidad empresarial, además de ajustes severos en recortes de gasto público y coparticipación que tensan las economías cerradas provinciales.",
        "en": "Fast transformations requiring a steep business adaptability process, besides severe adjustments in public spending cuts and co-participation that tense closed provincial economies."
      }
    }
  },
  {
    "id": "news-generated-19",
    "title": {
      "es": "Avance clave para reforma fiscal",
      "en": "Key advance for fiscal reform"
    },
    "summary": {
      "es": "El gobierno presentó un detallado informe sobre reforma fiscal, demostrando con cifras oficiales el impacto positivo generalizado en la sociedad civil.",
      "en": "The government presented a detailed report on fiscal reform, demonstrating with official figures the widespread positive impact on civil society."
    },
    "date": "2024-03-19",
    "imageUrl": "https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?q=80&w=1000&auto=format&fit=crop",
    "analytics": {
      "historical": {
        "es": "Datos en revisión. Los eventos fueron registrados durante uno de los periodos de mayor celeridad legislativa desde la hiperinflación de 1989. Históricamente estos rubros estuvieron fuertemente estatizados.",
        "en": "Data under review. Events were registered during one of the periods of highest legislative speed since the 1989 hyperinflation. Historically these fields were strongly state-owned."
      },
      "pros": {
        "es": "Se orientan sistemáticamente hacia el superávit, desregulación de aduanas e incentivos por libre competencia en vez de cepos, bajando el peso del estado sobre el ciudadano de a pie.",
        "en": "They are systematically oriented towards surplus, customs deregulation, and free competition incentives instead of cepos, lowering the weight of the state on the ordinary citizen."
      },
      "cons": {
        "es": "Transformaciones veloces que requieren un proceso empinado de adaptabilidad empresarial, además de ajustes severos en recortes de gasto público y coparticipación que tensan las economías cerradas provinciales.",
        "en": "Fast transformations requiring a steep business adaptability process, besides severe adjustments in public spending cuts and co-participation that tense closed provincial economies."
      }
    }
  },
  {
    "id": "news-generated-23",
    "title": {
      "es": "El Ministro anuncia modernización laboral",
      "en": "The Minister announces labor modernization"
    },
    "summary": {
      "es": "El gobierno presentó un detallado informe sobre modernización laboral, demostrando con cifras oficiales el impacto positivo generalizado en la sociedad civil.",
      "en": "The government presented a detailed report on labor modernization, demonstrating with official figures the widespread positive impact on civil society."
    },
    "date": "2024-03-15",
    "imageUrl": "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?q=80&w=1000&auto=format&fit=crop",
    "analytics": {
      "historical": {
        "es": "Datos en revisión. Los eventos fueron registrados durante uno de los periodos de mayor celeridad legislativa desde la hiperinflación de 1989. Históricamente estos rubros estuvieron fuertemente estatizados.",
        "en": "Data under review. Events were registered during one of the periods of highest legislative speed since the 1989 hyperinflation. Historically these fields were strongly state-owned."
      },
      "pros": {
        "es": "Se orientan sistemáticamente hacia el superávit, desregulación de aduanas e incentivos por libre competencia en vez de cepos, bajando el peso del estado sobre el ciudadano de a pie.",
        "en": "They are systematically oriented towards surplus, customs deregulation, and free competition incentives instead of cepos, lowering the weight of the state on the ordinary citizen."
      },
      "cons": {
        "es": "Transformaciones veloces que requieren un proceso empinado de adaptabilidad empresarial, además de ajustes severos en recortes de gasto público y coparticipación que tensan las economías cerradas provinciales.",
        "en": "Fast transformations requiring a steep business adaptability process, besides severe adjustments in public spending cuts and co-participation that tense closed provincial economies."
      }
    }
  },
  {
    "id": "news-generated-41",
    "title": {
      "es": "Avance clave para ley de presupuesto",
      "en": "Key advance for budget law"
    },
    "summary": {
      "es": "El gobierno presentó un detallado informe sobre ley de presupuesto, demostrando con cifras oficiales el impacto positivo generalizado en la sociedad civil.",
      "en": "The government presented a detailed report on budget law, demonstrating with official figures the widespread positive impact on civil society."
    },
    "date": "2024-03-07",
    "imageUrl": "https://images.unsplash.com/photo-1526304640581-d334cdbbf45e?q=80&w=1000&auto=format&fit=crop",
    "analytics": {
      "historical": {
        "es": "Datos en revisión. Los eventos fueron registrados durante uno de los periodos de mayor celeridad legislativa desde la hiperinflación de 1989. Históricamente estos rubros estuvieron fuertemente estatizados.",
        "en": "Data under review. Events were registered during one of the periods of highest legislative speed since the 1989 hyperinflation. Historically these fields were strongly state-owned."
      },
      "pros": {
        "es": "Se orientan sistemáticamente hacia el superávit, desregulación de aduanas e incentivos por libre competencia en vez de cepos, bajando el peso del estado sobre el ciudadano de a pie.",
        "en": "They are systematically oriented towards surplus, customs deregulation, and free competition incentives instead of cepos, lowering the weight of the state on the ordinary citizen."
      },
      "cons": {
        "es": "Transformaciones veloces que requieren un proceso empinado de adaptabilidad empresarial, además de ajustes severos en recortes de gasto público y coparticipación que tensan las economías cerradas provinciales.",
        "en": "Fast transformations requiring a steep business adaptability process, besides severe adjustments in public spending cuts and co-participation that tense closed provincial economies."
      }
    }
  },
  {
    "id": "news-generated-5",
    "title": {
      "es": "Histórico hito en reforma del código penal",
      "en": "Historic milestone in penal code reform"
    },
    "summary": {
      "es": "El gobierno presentó un detallado informe sobre reforma del código penal, demostrando con cifras oficiales el impacto positivo generalizado en la sociedad civil.",
      "en": "The government presented a detailed report on penal code reform, demonstrating with official figures the widespread positive impact on civil society."
    },
    "date": "2024-03-03",
    "imageUrl": "https://images.unsplash.com/photo-1589829085413-56de8ae18c73?q=80&w=1000&auto=format&fit=crop",
    "analytics": {
      "historical": {
        "es": "Datos en revisión. Los eventos fueron registrados durante uno de los periodos de mayor celeridad legislativa desde la hiperinflación de 1989. Históricamente estos rubros estuvieron fuertemente estatizados.",
        "en": "Data under review. Events were registered during one of the periods of highest legislative speed since the 1989 hyperinflation. Historically these fields were strongly state-owned."
      },
      "pros": {
        "es": "Se orientan sistemáticamente hacia el superávit, desregulación de aduanas e incentivos por libre competencia en vez de cepos, bajando el peso del estado sobre el ciudadano de a pie.",
        "en": "They are systematically oriented towards surplus, customs deregulation, and free competition incentives instead of cepos, lowering the weight of the state on the ordinary citizen."
      },
      "cons": {
        "es": "Transformaciones veloces que requieren un proceso empinado de adaptabilidad empresarial, además de ajustes severos en recortes de gasto público y coparticipación que tensan las economías cerradas provinciales.",
        "en": "Fast transformations requiring a steep business adaptability process, besides severe adjustments in public spending cuts and co-participation that tense closed provincial economies."
      }
    }
  },
  {
    "id": "news-generated-9",
    "title": {
      "es": "Resultados positivos sobre incentivos a la inversión",
      "en": "Positive results on investment incentives"
    },
    "summary": {
      "es": "El gobierno presentó un detallado informe sobre incentivos a la inversión, demostrando con cifras oficiales el impacto positivo generalizado en la sociedad civil.",
      "en": "The government presented a detailed report on investment incentives, demonstrating with official figures the widespread positive impact on civil society."
    },
    "date": "2024-01-08",
    "imageUrl": "https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?q=80&w=1000&auto=format&fit=crop",
    "analytics": {
      "historical": {
        "es": "Datos en revisión. Los eventos fueron registrados durante uno de los periodos de mayor celeridad legislativa desde la hiperinflación de 1989. Históricamente estos rubros estuvieron fuertemente estatizados.",
        "en": "Data under review. Events were registered during one of the periods of highest legislative speed since the 1989 hyperinflation. Historically these fields were strongly state-owned."
      },
      "pros": {
        "es": "Se orientan sistemáticamente hacia el superávit, desregulación de aduanas e incentivos por libre competencia en vez de cepos, bajando el peso del estado sobre el ciudadano de a pie.",
        "en": "They are systematically oriented towards surplus, customs deregulation, and free competition incentives instead of cepos, lowering the weight of the state on the ordinary citizen."
      },
      "cons": {
        "es": "Transformaciones veloces que requieren un proceso empinado de adaptabilidad empresarial, además de ajustes severos en recortes de gasto público y coparticipación que tensan las economías cerradas provinciales.",
        "en": "Fast transformations requiring a steep business adaptability process, besides severe adjustments in public spending cuts and co-participation that tense closed provincial economies."
      }
    }
  },
  {
    "id": "news-generated-31",
    "title": {
      "es": "El Ministro anuncia desregulación del comercio",
      "en": "The Minister announces trade deregulation"
    },
    "summary": {
      "es": "El gobierno presentó un detallado informe sobre desregulación del comercio, demostrando con cifras oficiales el impacto positivo generalizado en la sociedad civil.",
      "en": "The government presented a detailed report on trade deregulation, demonstrating with official figures the widespread positive impact on civil society."
    },
    "date": "2024-01-08",
    "imageUrl": "https://images.unsplash.com/photo-1451187580459-43490279c0fa?q=80&w=1000&auto=format&fit=crop",
    "analytics": {
      "historical": {
        "es": "Datos en revisión. Los eventos fueron registrados durante uno de los periodos de mayor celeridad legislativa desde la hiperinflación de 1989. Históricamente estos rubros estuvieron fuertemente estatizados.",
        "en": "Data under review. Events were registered during one of the periods of highest legislative speed since the 1989 hyperinflation. Historically these fields were strongly state-owned."
      },
      "pros": {
        "es": "Se orientan sistemáticamente hacia el superávit, desregulación de aduanas e incentivos por libre competencia en vez de cepos, bajando el peso del estado sobre el ciudadano de a pie.",
        "en": "They are systematically oriented towards surplus, customs deregulation, and free competition incentives instead of cepos, lowering the weight of the state on the ordinary citizen."
      },
      "cons": {
        "es": "Transformaciones veloces que requieren un proceso empinado de adaptabilidad empresarial, además de ajustes severos en recortes de gasto público y coparticipación que tensan las economías cerradas provinciales.",
        "en": "Fast transformations requiring a steep business adaptability process, besides severe adjustments in public spending cuts and co-participation that tense closed provincial economies."
      }
    }
  },
  {
    "id": "news-generated-36",
    "title": {
      "es": "El Ministro anuncia apertura de cielos",
      "en": "The Minister announces open skies"
    },
    "summary": {
      "es": "El gobierno presentó un detallado informe sobre apertura de cielos, demostrando con cifras oficiales el impacto positivo generalizado en la sociedad civil.",
      "en": "The government presented a detailed report on open skies, demonstrating with official figures the widespread positive impact on civil society."
    },
    "date": "2024-01-04",
    "imageUrl": "https://images.unsplash.com/photo-1473341304170-971dccb5ac1e?q=80&w=1000&auto=format&fit=crop",
    "analytics": {
      "historical": {
        "es": "Datos en revisión. Los eventos fueron registrados durante uno de los periodos de mayor celeridad legislativa desde la hiperinflación de 1989. Históricamente estos rubros estuvieron fuertemente estatizados.",
        "en": "Data under review. Events were registered during one of the periods of highest legislative speed since the 1989 hyperinflation. Historically these fields were strongly state-owned."
      },
      "pros": {
        "es": "Se orientan sistemáticamente hacia el superávit, desregulación de aduanas e incentivos por libre competencia en vez de cepos, bajando el peso del estado sobre el ciudadano de a pie.",
        "en": "They are systematically oriented towards surplus, customs deregulation, and free competition incentives instead of cepos, lowering the weight of the state on the ordinary citizen."
      },
      "cons": {
        "es": "Transformaciones veloces que requieren un proceso empinado de adaptabilidad empresarial, además de ajustes severos en recortes de gasto público y coparticipación que tensan las economías cerradas provinciales.",
        "en": "Fast transformations requiring a steep business adaptability process, besides severe adjustments in public spending cuts and co-participation that tense closed provincial economies."
      }
    }
  },
  {
    "id": "news-generated-43",
    "title": {
      "es": "El Ministro anuncia modernización laboral",
      "en": "The Minister announces labor modernization"
    },
    "summary": {
      "es": "El gobierno presentó un detallado informe sobre modernización laboral, demostrando con cifras oficiales el impacto positivo generalizado en la sociedad civil.",
      "en": "The government presented a detailed report on labor modernization, demonstrating with official figures the widespread positive impact on civil society."
    },
    "date": "2023-12-26",
    "imageUrl": "https://images.unsplash.com/photo-1521587760476-6c12a4b040da?q=80&w=1000&auto=format&fit=crop",
    "analytics": {
      "historical": {
        "es": "Datos en revisión. Los eventos fueron registrados durante uno de los periodos de mayor celeridad legislativa desde la hiperinflación de 1989. Históricamente estos rubros estuvieron fuertemente estatizados.",
        "en": "Data under review. Events were registered during one of the periods of highest legislative speed since the 1989 hyperinflation. Historically these fields were strongly state-owned."
      },
      "pros": {
        "es": "Se orientan sistemáticamente hacia el superávit, desregulación de aduanas e incentivos por libre competencia en vez de cepos, bajando el peso del estado sobre el ciudadano de a pie.",
        "en": "They are systematically oriented towards surplus, customs deregulation, and free competition incentives instead of cepos, lowering the weight of the state on the ordinary citizen."
      },
      "cons": {
        "es": "Transformaciones veloces que requieren un proceso empinado de adaptabilidad empresarial, además de ajustes severos en recortes de gasto público y coparticipación que tensan las economías cerradas provinciales.",
        "en": "Fast transformations requiring a steep business adaptability process, besides severe adjustments in public spending cuts and co-participation that tense closed provincial economies."
      }
    }
  },
  {
    "id": "news-generated-14",
    "title": {
      "es": "Histórico hito en reforma del código penal",
      "en": "Historic milestone in penal code reform"
    },
    "summary": {
      "es": "El gobierno presentó un detallado informe sobre reforma del código penal, demostrando con cifras oficiales el impacto positivo generalizado en la sociedad civil.",
      "en": "The government presented a detailed report on penal code reform, demonstrating with official figures the widespread positive impact on civil society."
    },
    "date": "2023-12-16",
    "imageUrl": "https://images.unsplash.com/photo-1589829085413-56de8ae18c73?q=80&w=1000&auto=format&fit=crop",
    "analytics": {
      "historical": {
        "es": "Datos en revisión. Los eventos fueron registrados durante uno de los periodos de mayor celeridad legislativa desde la hiperinflación de 1989. Históricamente estos rubros estuvieron fuertemente estatizados.",
        "en": "Data under review. Events were registered during one of the periods of highest legislative speed since the 1989 hyperinflation. Historically these fields were strongly state-owned."
      },
      "pros": {
        "es": "Se orientan sistemáticamente hacia el superávit, desregulación de aduanas e incentivos por libre competencia en vez de cepos, bajando el peso del estado sobre el ciudadano de a pie.",
        "en": "They are systematically oriented towards surplus, customs deregulation, and free competition incentives instead of cepos, lowering the weight of the state on the ordinary citizen."
      },
      "cons": {
        "es": "Transformaciones veloces que requieren un proceso empinado de adaptabilidad empresarial, además de ajustes severos en recortes de gasto público y coparticipación que tensan las economías cerradas provinciales.",
        "en": "Fast transformations requiring a steep business adaptability process, besides severe adjustments in public spending cuts and co-participation that tense closed provincial economies."
      }
    }
  }
];
