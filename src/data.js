export const comparativaRows = [
  { trad: 'WhatsApp desordenado', bloki: 'Conversaciones centralizadas' },
  { trad: 'Excel, Drive y documentos separados', bloki: 'Información unificada' },
  { trad: 'Contratos manuales', bloki: 'Contratos generados automáticamente' },
  { trad: 'Seguimientos manuales', bloki: 'Automatizaciones inteligentes' },
  { trad: 'Propiedades aisladas', bloki: 'Red colaborativa de inmuebles' },
  { trad: 'Gestión manual de vendedores', bloki: 'CRM especializado para inmobiliarias' },
  { trad: 'Múltiples sistemas', bloki: 'Una única plataforma integrada' },
];

export const pricingRaw = [
  {
    name: 'Bloki Start One', users: '1 usuario', price: '$129.000 ARS/mes', priceNoIva: 'Precio sin IVA $106.600 ARS',
    cta: 'Empezar gratis', dark: false, badge: null,
    features: ['200 conversaciones de ventas/mes', '40 alquileres activos', '500 créditos IA/usuario', 'CRM básico — pipeline Kanban', 'Chat de ventas + Chat de alquileres', 'Generación de contratos'],
    moreFeatures: ['Recordatorios automáticos', 'App móvil incluida', 'Soporte por chat en horario hábil', 'Exportación de datos a Excel'],
  },
  {
    name: 'Bloki Team', users: 'hasta 4 usuarios', price: '$329.000 ARS/mes', priceNoIva: 'Precio sin IVA $271.900 ARS',
    cta: 'Empezar con Team', dark: true, badge: 'Destacado',
    features: ['500 conversaciones de ventas/mes', '150 alquileres activos', 'CRM completo multi-usuario', 'Pipeline compartido en tiempo real', 'Dashboard directivo con KPIs', 'Liquidación automática de comisiones'],
    moreFeatures: ['Red colaborativa entre inmobiliarias', 'Roles y permisos por usuario', 'Soporte prioritario', 'Integración con Google Calendar y Drive'],
  },
  {
    name: 'Bloki Big Team', users: 'hasta 8 usuarios', price: '$619.000 ARS/mes', priceNoIva: 'Precio sin IVA $511.600 ARS',
    cta: 'Empezar con Big Team', dark: false, badge: null,
    features: ['1.000 conversaciones de ventas/mes', '400 alquileres activos', 'Precalificación avanzada con scoring', 'Reportes ejecutivos con ROI', 'Campañas de email marketing', 'Onboarding básico incluido'],
    moreFeatures: ['Automatizaciones personalizadas', 'Historial ilimitado de conversaciones', 'API para integraciones propias', 'Soporte por videollamada'],
  },
  {
    name: 'Bloki Broker', users: 'hasta 15 usuarios', price: '$999.000 ARS/mes', priceNoIva: 'Precio sin IVA $825.600 ARS',
    cta: 'Contactar', dark: false, badge: null,
    features: ['2.000 conversaciones de ventas/mes', '700 alquileres activos', 'Onboarding personalizado completo', 'Reportes ejecutivos avanzados', 'Liquidación automática avanzada', 'Hasta 15 usuarios activos'],
    moreFeatures: ['Gerente de cuenta dedicado', 'SLA de soporte garantizado', 'Marca blanca en portal de clientes', 'Auditoría de seguridad anual'],
  },
];

export const flowStepsBase = [
  { title: 'Captación Inmediata', short: 'Se registra y califica solo.', desc: 'El interesado consulta y el sistema lo registra, califica y asigna automáticamente en tu embudo de ventas.' },
  { title: 'Seguimiento Centralizado', short: 'Todo el historial, a la vista.', desc: 'Todo el historial de comunicaciones y propiedades sugeridas queda en su ficha. Tu equipo sabe exactamente en qué etapa está cada cliente.' },
  { title: 'Visitas Sincronizadas', short: 'Se agenda sin cruces.', desc: 'El sistema ofrece disponibilidad, coordina con el interesado y agenda la visita directo en tu calendario, sin cruces.' },
  { title: 'Cierre y Documentación', short: 'Contrato listo en la nube.', desc: 'Al concretar la operación se adjuntan señas, boletos y contrato desde la nube. Todo queda cerrado y respaldado en un solo lugar.' },
];

export const tourSteps = [
  { title: 'Panel de Control', desc: 'Visualizá el pulso de tu inmobiliaria en segundos. Métricas en tiempo real con propiedades activas, últimos clientes y rendimiento de tu equipo.' },
  { title: 'Gestión de Propiedades', desc: 'Cartera centralizada con fotos, documentación, disponibilidad e historial de cada inmueble.' },
  { title: 'CRM y Seguimiento de Clientes', desc: 'Cada cliente con su historial, etapa comercial y próxima acción, siempre a la vista.' },
  { title: 'Agenda y Visitas Inteligentes', desc: 'Coordinación automática de visitas sincronizada con el calendario de todo el equipo.' },
];

export const beneficios = [
  'Respondé consultas de forma inmediata',
  'Automatizá procesos repetitivos',
  'Centralizá toda la información',
  'Organizá mejor a tu equipo',
  'Reducí errores operativos',
  'Mejorá la experiencia de propietarios y clientes',
  'Ahorrá tiempo en tareas administrativas',
  'Tomá decisiones con datos en tiempo real',
  'Escalá sin aumentar la complejidad de tu operación',
];

export const crmContacts = [
  {
    img: '/assets/foto-edificio.png', name: 'María González', property: 'Apto. 2 amb. Palermo', budget: 'USD 140.000',
    status: 'Visita', statusClass: 'tag-visita', interest: 92,
    notes: 'Busca cerrar antes de fin de mes. Ya visitó 2 propiedades similares en la zona.',
    aiSummary: 'Alta intención de compra. Respondió en menos de 5 minutos a las últimas 3 consultas y pidió el CBU del propietario. Prioridad: contactar hoy.',
  },
  {
    img: '/assets/foto-casa.png', name: 'Jorge Ibáñez', property: 'Casa 3 amb. Nordelta', budget: 'USD 310.000',
    status: 'Oferta', statusClass: 'tag-oferta', interest: 78,
    notes: 'Oferta enviada al propietario, a la espera de contrapropuesta. Financia con crédito hipotecario.',
    aiSummary: 'Proceso avanzado, en etapa de negociación de precio. El crédito ya está pre-aprobado, así que el cierre puede ser rápido una vez acordado el valor.',
  },
  {
    img: '/assets/foto-torre.png', name: 'Lucía Fernández', property: 'Oficina Microcentro', budget: 'USD 85.000',
    status: 'Lead', statusClass: 'tag-lead', interest: 41,
    notes: 'Primera consulta esta semana. Todavía comparando alternativas con otra inmobiliaria.',
    aiSummary: 'Interés inicial moderado. Consultó superficie y expensas pero no dio señales de urgencia. Conviene reforzar seguimiento con contenido comparativo.',
  },
  {
    img: '/assets/foto-edificio.png', name: 'Nicolás Ferri', property: 'Apto. 1 amb. Belgrano', budget: 'USD 95.000',
    status: 'Lead', statusClass: 'tag-lead', interest: 55,
    notes: 'Busca para inversión, quiere rentabilidad estimada antes de avanzar.',
    aiSummary: 'Perfil inversor. Se recomienda enviar simulación de renta y comparables de la zona para acelerar la decisión.',
  },
];

export const activityPool = [
  { icon: 'contract', text: 'Contrato firmado · Depto. Belgrano' },
  { icon: 'visit', text: 'Visita agendada · Casa Nordelta' },
  { icon: 'lead', text: 'Nuevo lead calificado por IA' },
  { icon: 'message', text: 'Mensaje nuevo · WhatsApp Business' },
  { icon: 'property', text: 'Propiedad publicada · Oficina Microcentro' },
  { icon: 'payment', text: 'Pago recibido · Alquiler de julio' },
  { icon: 'review', text: 'Reseña 5 estrellas de un cliente' },
  { icon: 'call', text: 'Llamada agendada · Consulta alquiler' },
  { icon: 'mail', text: 'Email enviado · Propuesta comercial' },
  { icon: 'task', text: 'Tarea completada · Seguimiento cliente' },
  { icon: 'contract', text: 'Contrato firmado · PH Belgrano' },
  { icon: 'visit', text: 'Visita confirmada · Apto. Palermo' },
  { icon: 'lead', text: 'Lead calificado · Presupuesto alto' },
  { icon: 'message', text: 'Consulta respondida automáticamente' },
  { icon: 'payment', text: 'Comisión liquidada · Vendedor Ana' },
];

export const testimonials = [
  { name: 'Julián Castro', role: 'Director Comercial', company: 'Castro Propiedades', avatarSeed: 1, quote: 'Antes utilizábamos cinco herramientas diferentes. Hoy todo está centralizado en Bloki y el equipo se enfoca en vender.' },
  { name: 'Valentina Ríos', role: 'Fundadora', company: 'Ríos Inmobiliaria', avatarSeed: 5, quote: 'La IA responde consultas a las 3 de la mañana y agenda visitas solas. Nunca más perdimos un lead por no contestar a tiempo.' },
  { name: 'Matías Ferreyra', role: 'Gerente de Ventas', company: 'Ferreyra & Asoc.', avatarSeed: 8, quote: 'El pipeline compartido cambió cómo trabaja el equipo. Todos ven en qué etapa está cada cliente, sin planillas.' },
  { name: 'Sofía Almada', role: 'Directora', company: 'Almada Propiedades', avatarSeed: 11, quote: 'Migramos de Excel a Bloki en una semana. La curva de aprendizaje fue mínima y el equipo lo adoptó de inmediato.' },
  { name: 'Tomás Bianchi', role: 'Broker Asociado', company: 'Bianchi Real Estate', avatarSeed: 13, quote: 'La liquidación automática de comisiones nos ahorra horas cada mes. Ya no hay discusiones por cálculos manuales.' },
  { name: 'Camila Suárez', role: 'Jefa de Alquileres', company: 'Suárez Inmuebles', avatarSeed: 15, quote: 'El chat de alquileres resuelve reclamos de mantenimiento solo. Los inquilinos están más conformes que nunca.' },
  { name: 'Federico Luna', role: 'Fundador', company: 'Luna Propiedades', avatarSeed: 20, quote: 'La red colaborativa nos conectó con inmobiliarias de otras zonas. Cerramos operaciones que antes no veíamos.' },
  { name: 'Agustina Roldán', role: 'Directora Comercial', company: 'Roldán & Cía', avatarSeed: 23, quote: 'El dashboard ejecutivo me da visibilidad total sin pedirle reportes a nadie. Decido con datos, no con intuición.' },
  { name: 'Ignacio Paz', role: 'Gerente General', company: 'Paz Inmobiliaria', avatarSeed: 26, quote: 'Implementamos Bloki en tres oficinas distintas. La curva de adopción fue rápida gracias a lo simple que es.' },
  { name: 'Martina Ortiz', role: 'Directora', company: 'Ortiz Propiedades', avatarSeed: 29, quote: 'Los contratos se generan solos con los datos de la operación. Pasamos de dos días a diez minutos.' },
  { name: 'Bruno Acosta', role: 'Broker', company: 'Acosta Real Estate', avatarSeed: 32, quote: 'La precalificación con IA filtra curiosos y nos deriva solo contactos con intención real de compra.' },
  { name: 'Delfina Molina', role: 'Fundadora', company: 'Molina Inmuebles', avatarSeed: 36, quote: 'Nuestro equipo pasó de perseguir tareas en WhatsApp a tener todo ordenado en un solo lugar.' },
  { name: 'Santiago Vega', role: 'Director de Operaciones', company: 'Vega Propiedades', avatarSeed: 40, quote: 'La visibilidad del pipeline compartido evitó que dos vendedores contactaran al mismo cliente por error.' },
  { name: 'Florencia Blanco', role: 'Gerente Comercial', company: 'Blanco & Asociados', avatarSeed: 44, quote: 'El asistente de IA redacta descripciones de propiedades en segundos. Publicamos el triple de rápido.' },
  { name: 'Emiliano Correa', role: 'Fundador', company: 'Correa Inmobiliaria', avatarSeed: 47, quote: 'Pasamos de cinco planillas de Excel a un solo panel. El equipo ahorra horas todas las semanas.' },
  { name: 'Carolina Prieto', role: 'Directora Comercial', company: 'Prieto Propiedades', avatarSeed: 33, quote: 'Bloki nos ayudó a escalar de un local a cuatro sin perder el control de cada operación en curso.' },
];

export const faqs = [
  { q: '¿Qué es exactamente Bloki?', a: 'Bloki es el sistema operativo inteligente para inmobiliarias: CRM, IA y automatización en una sola plataforma.' },
  { q: '¿Necesito conocimientos técnicos avanzados para usarlo?', a: 'No. Bloki está diseñado para que cualquier persona del equipo lo use desde el primer día, sin capacitación técnica.' },
  { q: '¿Cómo funcionan los Agentes de IA para Ventas y Alquileres?', a: 'Responden consultas, califican leads y gestionan reclamos de alquiler automáticamente, las 24 horas.' },
  { q: '¿La plataforma coordina las visitas de forma automática?', a: 'Sí, ofrece disponibilidad, coordina con el interesado y agenda directamente en tu calendario.' },
  { q: '¿Es seguro conectar mi cuenta de Google Drive?', a: 'Sí, la integración es de solo lectura/escritura sobre tus propios documentos y cumple estándares de seguridad estándar de la industria.' },
  { q: '¿Qué es la Red Bloki?', a: 'Una red colaborativa donde inmobiliarias comparten propiedades entre sí para generar más operaciones.' },
  { q: '¿Qué nivel de soporte técnico ofrecen?', a: 'Soporte especializado por chat y mesa de ayuda con tickets, incluido en todos los planes.' },
];
