// Escenas cotidianas basadas en criterios SNAP-IV (Swanson), AQ-Adolescent (Baron-Cohen) y CAT-Q (Hull)
const ESCENAS_TEST = [
  // BLOQUE 1: Atención y Organización (inatt)
  { mod: 1, dim: "inatt", text: "Se le pasan detalles por alto en tareas o exámenes aunque domine el tema.", hint: "Por ejemplo, deja una pregunta sin ver al reverso de la hoja o falla en un signo simple." },
  { mod: 1, dim: "inatt", text: "Le cuesta sostener el hilo en lecturas largas o explicaciones seguidas.", hint: "Tiene que releer el mismo párrafo varias veces porque su mente se fue a otro pensamiento." },
  { mod: 1, dim: "inatt", text: "Parece no escuchar cuando le hablan de frente, incluso sin ruidos alrededor.", hint: "Le das una indicación mirándolo y al minuto pregunta qué le habías pedido." },
  { mod: 1, dim: "inatt", text: "Empieza actividades con ganas, pero le cuesta cerrarlas o terminarlas.", hint: "Deja proyectos a medias, cuadernos sin completar o el cuarto ordenado solo por la mitad." },
  { mod: 1, dim: "inatt", text: "Se le desordenan los tiempos, las fechas de entrega o sus materiales.", hint: "Calcula mal cuánto tarda una tarea y termina haciéndola bajo presión a última hora." },
  { mod: 1, dim: "inatt", text: "Posterga mucho las tareas que exigen esfuerzo mental continuo.", hint: "Evita sentarse a redactar o estudiar temas densos hasta que ya no queda más margen." },
  { mod: 1, dim: "inatt", text: "Pierde o no recuerda dónde dejó objetos que usa todos los días.", hint: "Busca a diario llaves, audífonos, cargador, billetera o cuadernos." },
  { mod: 1, dim: "inatt", text: "Cualquier ruido leve o idea repentina lo saca de lo que estaba haciendo.", hint: "Abandona lo que hacía para revisar algo que se le cruzó por la mente." },

  // BLOQUE 2: Energía, Motor Interno e Impulsividad (hyper)
  { mod: 2, dim: "hyper", text: "Mueve manos, pies o manipula objetos sin parar mientras está sentado.", hint: "Gira el lapicero, mueve la pierna o hace garabatos para poder mantenerse atento." },
  { mod: 2, dim: "hyper", text: "Le cuesta permanecer sentado en momentos donde se espera quietud.", hint: "Se levanta varias veces de la mesa o busca excusas para caminar en clase." },
  { mod: 2, dim: "hyper", text: "Siente una aceleración mental o inquietud interna difícil de apagar.", hint: "Comenta que su cabeza 'no deja de dar vueltas', sobre todo al intentar dormir." },
  { mod: 2, dim: "hyper", text: "Le cuesta estar en actividades muy tranquilas o en silencio total.", hint: "Necesita música de fondo o hacer dos cosas a la vez para no sentirse inquieto." },
  { mod: 2, dim: "hyper", text: "Habla rápido, mucho o salta de un tema a otro sin pausa.", hint: "Empieza contando algo del colegio y en medio mete tres historias distintas." },
  { mod: 2, dim: "hyper", text: "Responde antes de que terminen de formularle la pregunta.", hint: "Anticipa lo que vas a decir y contesta antes de tiempo." },
  { mod: 2, dim: "hyper", text: "Le genera mucha impaciencia tener que esperar su turno.", hint: "Se frustra rápido en filas, esperas o cuando alguien tarda en responderle." },
  { mod: 2, dim: "hyper", text: "Interrumpe conversaciones o entra en charlas sin notar el momento.", hint: "Opina de golpe porque sintió el impulso inmediato de decir lo que pensaba." },

  // BLOQUE 3: Conexión Social y Camuflaje (social)
  { mod: 3, dim: "social", text: "Prefiere actividades a solas o con 1 o 2 amigos antes que grupos grandes.", hint: "Se siente mucho más tranquilo en su espacio que en fiestas o reuniones numerosas." },
  { mod: 3, dim: "social", text: "Interpreta de forma literal las bromas, ironías o frases con doble sentido.", hint: "A veces duda si alguien le habla en serio o si está bromeando." },
  { mod: 3, dim: "social", text: "Le cuesta sostener 'charlas de relleno' sobre temas triviales.", hint: "No sabe qué conversar en el recreo si no hablan de un tema concreto que le interese." },
  { mod: 3, dim: "social", text: "Dice comentarios muy directos y honestos sin notar que pueden sonar bruscos.", hint: "Corrige un dato o dice la verdad sin intención de herir, aunque otros se incomoden." },
  { mod: 3, dim: "social", text: "Termina muy agotado después de convivir varias horas en el colegio o en grupo.", hint: "Al llegar a casa necesita encerrarse en silencio un rato para 'recargar batería'." },
  { mod: 3, dim: "social", text: "Siente que debe 'actuar' o imitar gestos para encajar con los de su edad.", hint: "Ensaya qué decir o copia expresiones de otros para no parecer diferente." },
  { mod: 3, dim: "social", text: "Le cuesta notar indirectas o intenciones ocultas en otros adolescentes.", hint: "Puede ser muy confiado o literal frente a dinámicas sociales ambiguas." },
  { mod: 3, dim: "social", text: "Conecta más fácil con adultos o niños menores que con pares de su edad.", hint: "Siente que los chicos de su edad tienen códigos sociales confusos." },

  // BLOQUE 4: Rutinas, Hiperfoco y Sentidos (rigid)
  { mod: 4, dim: "rigid", text: "Los cambios de planes sin previo aviso lo descolocan o lo irritan.", hint: "Si se cancela una salida o cambian un horario, le cuesta mucho reacomodarse." },
  { mod: 4, dim: "rigid", text: "Tiene temas de interés muy profundos sobre los que investiga a fondo.", hint: "Puede aprenderse todos los detalles de un juego, historia, música, ciencia o código." },
  { mod: 4, dim: "rigid", text: "Cuando algo le apasiona, entra en 'hiperfoco' y pierde la noción del tiempo.", hint: "Se concentra tanto que olvida comer, mirar el reloj o escuchar si lo llaman." },
  { mod: 4, dim: "rigid", text: "Detecta detalles visuales, sonidos leves o patrones que otros pasan por alto.", hint: "Nota el zumbido de un aparato, un objeto fuera de sitio o un detalle mínimo." },
  { mod: 4, dim: "rigid", text: "Le molestan intensamente ciertos ruidos, luces fuertes o lugares con bullicio.", hint: "Se satura en centros comerciales, salones ruidosos o con sonidos repetitivos." },
  { mod: 4, dim: "rigid", text: "Es muy selectivo con las texturas de la ropa o de ciertas comidas.", hint: "Le desesperan las etiquetas, costuras de medias o comidas con texturas mezcladas." },
  { mod: 4, dim: "rigid", text: "Tiene secuencias o hábitos fijos que le dan calma en su día a día.", hint: "Ordenar sus cosas de cierta forma o repetir una rutina antes de dormir." },
  { mod: 4, dim: "rigid", text: "Le cuesta cambiar de actividad de golpe cuando está concentrado en algo suyo.", hint: "Se frustra si le piden dejar lo que hace sin avisarle unos minutos antes." }
];

// Motor de 14 Casuísticas Diferenciadas
function diagnosticarCasuistica(pct, name) {
  const { inatt, hyper, social, rigid } = pct;
  const adhdTotal = (inatt + hyper) / 2;
  const asdTotal = (social + rigid) / 2;

  // CASO 1: AuDHD Completo (4 dimensiones elevadas)
  if (inatt >= 62 && hyper >= 58 && social >= 62 && rigid >= 62) {
    return {
      codigo: "C01",
      titulo: "Perfil Combinado de Alta Intensidad (Atención + Impulso + Procesamiento Social y Sensorial)",
      subtitulo: "Una mente muy rápida y creativa que al mismo tiempo necesita orden, calma sensorial y reglas claras.",
      quePasa: `En ${name} conviven dos formas de funcionamiento que a veces parecen oponerse: por un lado, una mente veloz que busca estímulos nuevos y se dispersa con facilidad (rasgos tipo TDAH); por otro, una sensibilidad profunda hacia los ruidos, los cambios imprevistos y las reglas sociales no escritas (rasgos tipo espectro autista).`,
      porQueEsUsual: "Hasta hace unos años se creía que una persona no podía tener ambos perfiles a la vez. Hoy los estudios clínicos muestran que entre el 30% y el 50% de adolescentes en el espectro autista también presentan rasgos marcados de TDAH. Es completamente normal que se sienta agotado por dentro aunque por fuera parezca que 'puede con todo'.",
      consejos: [
        { tag: "En casa · Descompresión", titulo: "Regla de los 30 minutos sin preguntas al volver de clases",Desc: "Después de horas soportando ruido y exigencia social en el colegio, el cerebro llega saturado. Dale media hora de silencio o actividad libre antes de hablar de tareas." },
        { tag: "Estudio · Funciones ejecutivas", titulo: "Listas cortas de 3 pasos visibles", desc: "Las instrucciones verbales largas se pierden en segundos. Escribe en una hoja o pizarra solo 3 tareas concretas para la tarde y táchenlas al terminar." },
        { tag: "Anticipación", titulo: "Avisar cambios con margen", desc: "Si van a salir, recibir visitas o cambiar la rutina del día, avísale con antelación. Saber qué va a pasar reduce casi a la mitad la ansiedad." },
        { tag: "Salud pública / Orientación", titulo: "Lleva esta hoja a tu centro de salud o psicología escolar", desc: "Si no es posible pagar una consulta privada ahora, este resumen sirve como guía inicial para pedir orientación en psicología educativa o en el centro de salud comunitario." }
      ]
    };
  }

  // CASO 2: AuDHD Inatento + Social/Camuflaje (Muy común y silencioso)
  if (inatt >= 58 && hyper < 54 && (social >= 58 || rigid >= 58)) {
    return {
      codigo: "C02",
      titulo: "Perfil Silencioso: Dispersión Mental + Sensibilidad Social y Camuflaje",
      subtitulo: "No genera problemas de conducta, pero hace un esfuerzo interno enorme para concentrarse y encajar.",
      quePasa: `${name} no muestra hiperactividad física externa, pero su mente se dispersa con facilidad en tareas rutinarias mientras gasta mucha energía analizando cómo comportarse en grupos sociales o lidiando con estímulos del entorno.`,
      porQueEsUsual: "Este perfil pasa desapercibido en muchísimos adolescentes (especialmente en chicas y jóvenes tranquilos) porque no interrumpen la clase. Sin embargo, el esfuerzo de 'enmascarar' lo que les cuesta suele provocar cansancio extremo al final del día. No es falta de ganas: es desgaste cognitivo.",
      consejos: [
        { tag: "Energía social", titulo: "Validar su necesidad de estar a solas", desc: "Encerrarse en su cuarto a escuchar música, dibujar o leer no es aislamiento negativo: es su forma saludable de recargar batería después de socializar." },
        { tag: "Arranque de tareas", titulo: "Técnica de los 5 minutos sin presión", desc: "Cuando una tarea lo bloquee, proponle trabajar solo 5 minutos con permiso para parar. Una vez que el cerebro vence la barrera de inicio, suele continuar solo." },
        { tag: "Comunicación directa", titulo: "Hablar claro, sin indirectas ni sarcasmo", desc: "En casa, asegúrate de que las normas y acuerdos sean explícitos y literales para evitar malentendidos innecesarios." }
      ]
    };
  }

  // CASO 3: TEA con Alto Camuflaje Social (Social alto, Sensorial moderado, TDAH bajo)
  if (social >= 65 && rigid < 58 && adhdTotal < 50) {
    return {
      codigo: "C03",
      titulo: "Perfil de Esfuerzo Social y Lectura Literal (Camuflaje Adolescente)",
      subtitulo: "Comprende el mundo desde la lógica y la honestidad, pero los códigos sociales adolescentes le resultan agotadores.",
      quePasa: `El área donde ${name} muestra mayor intensidad es en la interacción social: prefiere vínculos profundos de uno a uno, toma las bromas de forma literal y siente que tiene que 'actuar' o esforzarse mucho para seguir el ritmo de las conversaciones grupales.`,
      porQueEsUsual: "En la adolescencia las reglas sociales dejan de ser claras y se llenan de dobles sentidos y presión grupal. Es muy usual que jóvenes inteligentes y observadores aprendan a imitar gestos para encajar (lo que en psicología se llama camuflaje social), sintiéndose agotados o incomprendidos aunque tengan buenas notas.",
      consejos: [
        { tag: "Vínculos sanos", titulo: "Buscar grupos por intereses, no por obligación", desc: "Conecta mucho mejor en talleres de arte, programación, ajedrez, música o deportes individuales que en fiestas ruidosas." },
        { tag: "Preparación social", titulo: "Anticipar situaciones nuevas", desc: "Antes de una reunión o exposición, conversar brevemente sobre qué se espera que ocurra le da seguridad y baja la tensión." },
        { tag: "Autoestima", titulo: "Valorar su autenticidad", desc: "Recuérdale que ser directo, leal y preferir pocos amigos buenos es una cualidad valiosa, no un defecto que deba corregir." }
      ]
    };
  }

  // CASO 4: TEA con Alta Sensibilidad Sensorial e Hiperfoco (Rigid alto, Social moderado)
  if (rigid >= 65 && social < 65 && adhdTotal < 52) {
    return {
      codigo: "C04",
      titulo: "Perfil de Procesamiento Sensorial Intenso y Pensamiento Estructurado",
      subtitulo: "Percibe los detalles, sonidos y texturas con mucha mayor intensidad que el promedio y valora la estabilidad.",
      quePasa: `En ${name} destaca una fuerte sensibilidad a estímulos físicos (ruidos, luces, texturas de ropa o comida), necesidad de anticipar sus rutinas y una capacidad notable para sumergirse profundamente en sus temas de interés.`,
      porQueEsUsual: "El sistema nervioso de algunas personas filtra menos los estímulos del ambiente: lo que para otros es un ruido de fondo leve, para ellos puede sentirse como un taladro. No es 'maña' ni exageración; es una respuesta neurológica real y muy documentada.",
      consejos: [
        { tag: "Entorno físico", titulo: "Adaptaciones simples en casa", desc: "Respetar sus preferencias con la ropa (cortar etiquetas, telas suaves), usar luz cálida en su habitación y permitir audífonos si hay mucho ruido en casa." },
        { tag: "Transiciones", titulo: "Avisar 10 minutos antes de cambiar de actividad", desc: "Cuando esté muy concentrado en algo suyo, evita cortarlo de golpe. Un aviso previo ('en 10 minutos cenamos') evita frustración y discusiones." },
        { tag: "Fortaleza", titulo: "Usar sus intereses como motor", desc: "Sus temas favoritos son su mejor puerta de entrada para aprender cosas nuevas y desarrollar confianza." }
      ]
    };
  }

  // CASO 5: Espectro Autista Completo (Social alto + Sensorial/Rutinas alto)
  if (social >= 60 && rigid >= 60 && adhdTotal < 54) {
    return {
      codigo: "C05",
      titulo: "Indicadores Claros del Espectro Autista (Comunicación Social + Estructura y Sentidos)",
      subtitulo: "Una forma de percibir el mundo detallada, lógica y sensible que florece cuando tiene entornos predecibles.",
      quePasa: `Los resultados muestran rasgos consistentes tanto en la forma de comunicarse y socializar como en la necesidad de estructura, rutinas claras y sensibilidad sensorial, mientras que su atención e impulsividad se mantienen estables.`,
      porQueEsUsual: "Muchos adolescentes llegan a esta etapa sin haber sabido nunca por qué se sentían 'diferentes' al resto. Ponerle nombre y entender cómo funciona su cerebro suele traer un alivio enorme tanto para el joven como para su familia, porque permite dejar de exigirle que actúe como alguien que no es.",
      consejos: [
        { tag: "Paso clínico", titulo: "Solicitar evaluación especializada en neurodesarrollo", desc: "Acude con este informe a psicología clínica o neuropediatría (en el sistema público o privado) para una valoración formal con herramientas como ADOS-2." },
        { tag: "En el colegio", titulo: "Pedir claridad en consignas y evaluaciones", desc: "Los adolescentes con este perfil rinden mucho mejor cuando las preguntas de examen son concretas y saben exactamente qué se espera de cada trabajo." },
        { tag: "Bienestar emocional", titulo: "Cuidar la sobrecarga diaria", desc: "Asegurar espacios tranquilos después de jornadas exigentes previene crisis de ansiedad o agotamiento." }
      ]
    };
  }

  // CASO 6: TDAH Predominio Inatento Puro (Inatención alta, Impulsividad baja, TEA bajo)
  if (inatt >= 62 && hyper < 50 && asdTotal < 50) {
    return {
      codigo: "C06",
      titulo: "Perfil de Atención Dispersa y Desgaste Ejecutivo (TDAH Predominio Inatento)",
      subtitulo: "Mente creativa y reflexiva que pierde el hilo en lo rutinario, pero se concentra a fondo cuando algo le interesa.",
      quePasa: `${name} presenta dificultades marcadas para sostener la atención en tareas largas, organizar sus tiempos y recordar pendientes cotidianos, sin mostrar hiperactividad física ni rasgos sociales del espectro autista.`,
      porQueEsUsual: "Es uno de los perfiles más frecuentes en secundaria. Como el adolescente no es inquieto ni disruptivo, muchas veces escucha frases como 'es inteligente pero flojo' o 'si pusiera de su parte lo lograría'. En realidad, su cerebro regula distinto la dopamina y le cuesta arrancar tareas sin estímulo inmediato.",
      consejos: [
        { tag: "Organización externa", titulo: "Sacar los pendientes de la cabeza", desc: "No confiar en la memoria. Usar una pizarra visible en su cuarto con las fechas clave de la semana y dejar la mochila lista la noche anterior." },
        { tag: "Estudio", titulo: "Bloques de 20 minutos + 5 de descanso", desc: "Estudiar dos horas seguidas no funciona para este perfil. Bloques cortos con pausas activas mantienen la atención fresca." },
        { tag: "Autoestima", titulo: "Separar su valor personal de sus olvidos", desc: "Olvidar un cuaderno o una fecha no significa irresponsabilidad; necesita sistemas visuales de apoyo, no regaños." }
      ]
    };
  }

  // CASO 7: TDAH Predominio Hiperactivo / Impulsivo (Impulsividad alta, Inatención moderada/baja)
  if (hyper >= 60 && inatt < 58 && asdTotal < 50) {
    return {
      codigo: "C07",
      titulo: "Perfil de Alta Energía Física y Rapidez Mental (Predominio Impulsivo / Activo)",
      subtitulo: "Un motor interno encendido que necesita movimiento para pensar y canalizar su intensidad.",
      quePasa: `En ${name} predomina la inquietud motora o mental, la rapidez al hablar o responder y la dificultad para esperar o frenar impulsos en momentos de emoción.`,
      porQueEsUsual: "En la adolescencia la hiperactividad no siempre es correr por el salón; muchas veces se expresa como mover la pierna sin parar, hablar muy rápido, sentir la mente acelerada de noche o reaccionar antes de pensar. Es un rasgo manejable cuando se canaliza hacia el movimiento.",
      consejos: [
        { tag: "Cuerpo y mente", titulo: "Permitir movimiento mientras estudia", desc: "Apretar una pelota antiestrés, caminar mientras repasa en voz alta o hacer pausas de ejercicio físico mejora su concentración." },
        { tag: "Autorregulación", titulo: "La pausa de los 90 segundos", desc: "Ante un enojo o frustración repentina, acordar una señal para tomar agua o respirar minuto y medio antes de responder evita conflictos." },
        { tag: "Descanso", titulo: "Rutina de desaceleración nocturna", desc: "Dejar pantallas 45 minutos antes de dormir y anotar en un papel lo que tenga en la cabeza ayuda a apagar el 'motor mental'." }
      ]
    };
  }

  // CASO 8: TDAH Combinado Clásico (Inatención alta + Hiperactividad/Impulsividad alta, TEA bajo)
  if (inatt >= 58 && hyper >= 56 && asdTotal < 52) {
    return {
      codigo: "C08",
      titulo: "Indicadores Significativos de TDAH Combinado (Atención + Impulsividad)",
      subtitulo: "Alta creatividad, espontaneidad y velocidad de ideas, acompañada de desorganización e impulsividad.",
      quePasa: `Las respuestas reflejan una combinación clara de dispersión atencional (olvidos, desorden, procrastinación) junto con inquietud física o mental e impulsividad al actuar o conversar.`,
      porQueEsUsual: "El TDAH combinado es el cuadro más estudiado en psicología y neuropediatría adolescente. Con acompañamiento adecuado y hábitos estructurados, estos jóvenes suelen destacar enormemente en áreas creativas, resolución de crisis, deportes y proyectos dinámicos.",
      consejos: [
        { tag: "Orientación clínica", titulo: "Consulta con Neuropediatría o Psicología Clínica", desc: "Acude a evaluación profesional (pública o privada) llevando este reporte para confirmar el perfil y recibir un plan integral." },
        { tag: "Acompañamiento", titulo: "Estudio acompañado en silencio (Body Doubling)", desc: "Hacer tareas mientras alguien más trabaja o lee en la misma mesa actúa como un ancla que reduce las distracciones." },
        { tag: "Refuerzo positivo", titulo: "Premiar el esfuerzo diario, no solo la nota", desc: "Reconocer cuando logra sentarse 20 minutos a avanzar una tarea fortalece su motivación mucho más que castigar una mala calificación." }
      ]
    };
  }

  // CASO 9: Hiperfoco y Rigidez Creativa sin Deterioro Social (Rigid elevado aislado)
  if (rigid >= 58 && social < 55 && adhdTotal < 52) {
    return {
      codigo: "C09",
      titulo: "Perfil de Pensamiento Profundo, Detallista y Apasionado",
      subtitulo: "Gran capacidad de concentración en temas específicos y preferencia por el orden y la previsibilidad.",
      quePasa: `${name} no muestra dificultades sociales ni dispersión atencional general, pero sí una tendencia marcada a sumergirse intensamente en sus intereses, notar detalles mínimos y preferir que los planes no cambien de imprevisto.`,
      porQueEsUsual: "Tener una mente analítica, estructurada y con intereses profundos es un rasgo neurocognitivo frecuente en futuros investigadores, programadores, artistas y especialistas. Solo requiere cuidar que los cambios inesperados no le generen demasiado estrés.",
      consejos: [
        { tag: "Equilibrio", titulo: "Usar alarmas suaves para salir del hiperfoco", desc: "Cuando esté muy concentrado en algo que le apasiona, un temporizador visual le ayuda a recordar comer, descansar la vista o dormir a su hora." },
        { tag: "Flexibilidad gradual", titulo: "Tener siempre un 'Plan B' acordado", desc: "Cuando haya actividades fuera de rutina, conversar de antemano qué hacer si algo cambia reduce la incomodidad." }
      ]
    };
  }

  // CASO 10: Desgaste Social / Timidez o Ansiedad Social Adolescente (Social moderado-alto aislado)
  if (social >= 54 && social < 65 && rigid < 54 && adhdTotal < 50) {
    return {
      codigo: "C10",
      titulo: "Sensibilidad Interpersonal y Cansancio en Grupos Grandes",
      subtitulo: "Prefiere vínculos genuinos y tranquilos; las dinámicas sociales masivas le demandan energía extra.",
      quePasa: `Se observa cierta incomodidad o agotamiento en situaciones sociales grupales y tendencia a tomar las cosas de forma directa, sin indicadores marcados en atención, impulsividad ni rigidez sensorial.`,
      porQueEsUsual: "La adolescencia es una etapa donde la presión por pertenecer aumenta muchísimo. Es totalmente normal que un joven introvertido o reflexivo se sienta drenado en grupos grandes y prefiera conversaciones profundas con pocas personas.",
      consejos: [
        { tag: "Confianza", titulo: "No forzar la extroversión", desc: "Evita compararlo con compañeros más extrovertidos. Tener 1 o 2 amistades leales es más que suficiente para un desarrollo emocional sano." },
        { tag: "Habilidades sociales", titulo: "Practicar respuestas cómodas", desc: "Ayudarle a tener frases naturales para iniciar o cerrar conversaciones le da seguridad sin tener que fingir otra personalidad." }
      ]
    };
  }

  // CASO 11: Dispersión Situacional / Sobrecarga Académica o de Sueño (Inatención moderada 45-57%)
  if (inatt >= 45 && inatt < 58 && hyper < 50 && asdTotal < 48) {
    return {
      codigo: "C11",
      titulo: "Dispersión Moderada o Fatiga Ejecutiva Situacional",
      subtitulo: "No alcanza un perfil clínico de TDAH, pero muestra señales de cansancio mental o falta de métodos de estudio.",
      quePasa: `${name} presenta olvidos puntuales y dificultad para organizar tareas exigentes, aunque dentro de un rango moderado que suele agravarse en épocas de exámenes o cansancio.`,
      porQueEsUsual: "En adolescentes, la falta de sueño (dormir menos de 8 horas), el uso nocturno de pantallas o el estrés escolar producen síntomas casi idénticos a una falta de atención leve. Es muy común y responde rápido a ajustes de hábitos.",
      consejos: [
        { tag: "Hábito clave", titulo: "Revisar horas de sueño y pantallas nocturnas", desc: "Dormir bien es el mejor regulador natural de la atención adolescente. Intenta desconectar el celular 40 minutos antes de dormir." },
        { tag: "Método", titulo: "Usar una agenda única", desc: "Anotar todas las tareas en un solo cuaderno o app evita la sensación de tener mil cosas pendientes en la cabeza." }
      ]
    };
  }

  // CASO 12: Inquietud Motora / Estrés Acumulado (Hyper moderado 45-55% aislado)
  if (hyper >= 45 && hyper < 56 && inatt < 50 && asdTotal < 48) {
    return {
      codigo: "C12",
      titulo: "Inquietud Interna y Necesidad de Canalización Física",
      subtitulo: "Nivel de energía alto que busca vías de escape saludables en el día a día.",
      quePasa: `Se observan momentos de impaciencia, inquietud física o mente acelerada, sin deterioro importante en la atención ni en la comunicación social.`,
      porQueEsUsual: "El crecimiento físico y los cambios hormonales de la adolescencia suelen generar picos de energía e impaciencia. Cuando no tienen suficiente actividad física o espacios para expresarse, esa energía se manifiesta como inquietud o respuestas rápidas.",
      consejos: [
        { tag: "Descarga física", titulo: "Actividad física regular", desc: "Caminar, hacer deporte, bailar o entrenar 3 veces por semana regula de forma natural la inquietud interna y mejora el ánimo." },
        { tag: "Pausas", titulo: "Respiración consciente antes de dormir", desc: "Ejercicios simples de respiración lenta ayudan a bajar las revoluciones al terminar el día." }
      ]
    };
  }

  // CASO 13: Zona Mixta Subumbral (Rasgos leves repartidos en varias áreas)
  if (adhdTotal >= 40 || asdTotal >= 40) {
    return {
      codigo: "C13",
      titulo: "Rasgos Neurodiversos Leves / Perfil Mixto de Seguimiento",
      subtitulo: "Presenta algunas características puntuales de sensibilidad o dispersión, sin alcanzar umbrales clínicos.",
      quePasa: `${name} muestra pinceladas tanto de dispersión/energía como de sensibilidad social o sensorial, pero en una intensidad leve que hoy logra manejar en su vida cotidiana.`,
      porQueEsUsual: "Todos los seres humanos nos ubicamos en algún punto de un continuo cognitivo. Tener algunos rasgos sin que generen bloqueo grave en su vida es completamente normal; aun así, conocer sus puntos sensibles ayuda a prevenir el estrés en grados superiores.",
      consejos: [
        { tag: "Prevención", titulo: "Mantener rutinas claras y flexibles a la vez", desc: "Conservar horarios estables de sueño y estudio, dejando espacios libres los fines de semana para sus intereses personales." },
        { tag: "Observación", titulo: "Reevaluar si sube la exigencia", desc: "Si notas que al pasar de grado escolar aumentan la ansiedad o el bloqueo, vale la pena consultar con el psicólogo educativo." }
      ]
    };
  }

  // CASO 14: Perfil Normativo Equilibrado
  return {
    codigo: "C14",
    titulo: "Funcionamiento Cognitivo y Social Dentro de Parámetros Esperados",
    subtitulo: "Buen equilibrio entre atención, regulación emocional, flexibilidad y conexión con su entorno.",
    quePasa: `Las puntuaciones de ${name} en las cuatro dimensiones evaluadas se encuentran dentro del rango habitual para su edad, sin indicadores de alarma de TDAH ni del espectro autista.`,
    porQueEsUsual: "Aunque todos los adolescentes tienen días de distracción, desorden o ganas de estar solos, en este caso esos momentos forman parte natural de su desarrollo y no representan una barrera significativa.",
    consejos: [
      { tag: "Acompañamiento", titulo: "Sostener espacios de diálogo sin juicio", desc: "Seguir conversando de forma cercana sobre sus intereses, amigos y emociones fortalece su confianza." },
      { tag: "Bienestar", titulo: "Cuidar el equilibrio estudio-descanso", desc: "Fomentar actividad física, buen descanso y tiempo fuera de pantallas mantiene su mente despejada." }
    ]
  };
}