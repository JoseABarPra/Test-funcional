const BANCO_ETAPAS = {
  ninos: {
    id: "ninos",
    nombreEtapa: "Niños y Niñas (6 a 10 años)",
    kicker: "Infancia · Escalas Vanderbilt y CAST",
    titulo: "Observa cómo juega, aprende y siente el mundo tu hijo o hija",
    descripcion: "32 escenas visuales de casa y escuela basadas en escalas pediátricas validadas (Vanderbilt y CAST). Respóndelo con calma desde tu móvil; al terminar recibirás una guía práctica para acompañarlo.",
    edadDefault: 8,
    minEdad: 5,
    maxEdad: 10,
    placeholderNombre: "Ej. Camila, Thiago, Mateo...",
    informantes: ["Madre o Padre", "Abuelo/a o Cuidador", "Docente de primaria"],
    bloques: [
      { num: 2, color: "num-blue", titulo: "Atención en juegos y tareas", desc: "Cómo sigue instrucciones, cuida sus útiles y termina lo que empieza." },
      { num: 3, color: "num-amber", titulo: "Movimiento y energía", desc: "Su necesidad de moverse, esperar turnos y regular la emoción." },
      { num: 4, color: "num-emerald", titulo: "Juegos con otros niños", desc: "Cómo comparte, entiende bromas y conversa con niños de su edad." },
      { num: 5, color: "num-rose", titulo: "Rutinas, ruidos y texturas", desc: "Reacción ante cambios, etiquetas de ropa, sabores o sonidos fuertes." }
    ],
    preguntas: [
      // Mod 1: Atención (inatt)
      { mod: 1, dim: "inatt", icon: "✏️", text: "Comete errores por descuido en sus cuadernos aunque sepa la lección.", hint: "Se salta un renglón, olvida copiar la fecha o deja ejercicios sin responder." },
      { mod: 1, dim: "inatt", icon: "🧩", text: "Le cuesta mantener la atención en un juego de mesa o cuento largo.", hint: "Se levanta o cambia de juguete a los pocos minutos." },
      { mod: 1, dim: "inatt", icon: "👂", text: "Parece no escuchar cuando le hablas directamente por su nombre.", hint: "Hay que repetirle varias veces 'ponte los zapatos' o 'guarda tu mochila'." },
      { mod: 1, dim: "inatt", icon: "🎒", text: "Deja las tareas o actividades sin terminar si nadie está a su lado.", hint: "Empieza a pintar o hacer la tarea y se queda mirando otro objeto." },
      { mod: 1, dim: "inatt", icon: "🧸", text: "Tiene mucha dificultad para ordenar su mochila o sus juguetes.", hint: "Mete las hojas arrugadas o no sabe por dónde empezar a recoger." },
      { mod: 1, dim: "inatt", icon: "📚", text: "Evita o hace berrinche cuando toca hacer tareas que requieren pensar mucho.", hint: "Posterga leer o resolver problemas matemáticos." },
      { mod: 1, dim: "inatt", icon: "🖍️", text: "Pierde con frecuencia lápices, borradores, casacas o loncheras en el colegio.", hint: "Regresa a casa sin útiles que llevó esa misma mañana." },
      { mod: 1, dim: "inatt", icon: "🦋", text: "Cualquier ruido o movimiento en la habitación lo distrae al instante.", hint: "Si pasa una mosca o suena un auto afuera, pierde el hilo de lo que hacía." },

      // Mod 2: Energía (hyper)
      { mod: 2, dim: "hyper", icon: "🦶", text: "Mueve manos, pies o se retuerce en la silla mientras come o hace tarea.", hint: "No logra quedarse quieto ni dos minutos seguidos." },
      { mod: 2, dim: "hyper", icon: "🪑", text: "Se levanta de su asiento en el aula o en la mesa familiar sin permiso.", hint: "Busca cualquier excusa para pararse a cada rato." },
      { mod: 2, dim: "hyper", icon: "🏃", text: "Corre, salta o trepa muebles en momentos donde toca estar tranquilo.", hint: "Tiene energía física desbordante incluso al final del día." },
      { mod: 2, dim: "hyper", icon: "🔊", text: "Le cuesta jugar en silencio o hacer actividades tranquilas.", hint: "Hace ruidos con la boca o golpea objetos mientras juega." },
      { mod: 2, dim: "hyper", icon: "⚡", text: "Actúa como si tuviera un motor encendido que nunca se apaga.", hint: "Va de un lado a otro sin parar." },
      { mod: 2, dim: "hyper", icon: "💬", text: "Habla muchísimo o suelta respuestas antes de que termines la pregunta.", hint: "Contesta rápido sin escuchar la indicación completa." },
      { mod: 2, dim: "hyper", icon: "⏳", text: "Le cuesta esperar su turno en juegos, filas o conversaciones.", hint: "Quiere ser siempre el primero y se frustra si debe esperar." },
      { mod: 2, dim: "hyper", icon: "🗣️", text: "Interrumpe cuando los adultos conversan o se mete en juegos sin avisar.", hint: "Toma juguetes de otros niños sin pedirlos por impulso." },

      // Mod 3: Social (social)
      { mod: 3, dim: "social", icon: "🪁", text: "Prefiere jugar solo antes que unirse a grupos de niños en el parque o recreo.", hint: "Se siente más seguro en su propio mundo que en juegos grupales." },
      { mod: 3, dim: "social", icon: "🎭", text: "Toma al pie de la letra las bromas o frases figuradas.", hint: "Si dices 'me muero de hambre' o haces una broma, se confunde o lo cree literal." },
      { mod: 3, dim: "social", icon: "🤝", text: "Le cuesta iniciar o mantener una conversación sencilla con otros niños.", hint: "Solo habla si el tema trata de su juego o dibujo favorito." },
      { mod: 3, dim: "social", icon: "👀", text: "Evita mirar a los ojos o usa pocos gestos al contar algo.", hint: "Mira hacia otro lado mientras te explica lo que pasó en el colegio." },
      { mod: 3, dim: "social", icon: "🔋", text: "Después de un cumpleaños o fiesta infantil vuelve muy irritable o agotado.", hint: "El exceso de niños y juegos le drena la energía." },
      { mod: 3, dim: "social", icon: "🦕", text: "Su juego suele ser repetitivo más que de imaginar historias con personajes.", hint: "Prefiere alinear carritos, clasificar piezas o girar ruedas antes que jugar a 'la casita'." },
      { mod: 3, dim: "social", icon: "💬", text: "Dice comentarios muy directos sin notar si alguien se siente mal.", hint: "Dice 'qué feo ese dibujo' o 'hueles raro' con total inocencia." },
      { mod: 3, dim: "social", icon: "🧑‍🏫", text: "Se lleva mejor con adultos o niños mucho más pequeños que con su grupo.", hint: "Le cuesta seguir las reglas cambiantes de los juegos entre niños de su edad." },

      // Mod 4: Sentidos y Rutinas (rigid)
      { mod: 4, dim: "rigid", icon: "📅", text: "Hace un berrinche o se angustia mucho si cambia una rutina diaria.", hint: "Si cambias el camino al colegio o se suspende un paseo, le cuesta calmarse." },
      { mod: 4, dim: "rigid", icon: "🚀", text: "Tiene un tema favorito (dinosaurios, trenes, planetas) del que sabe todo.", hint: "Habla casi exclusivamente de ese tema durante semanas o meses." },
      { mod: 4, dim: "rigid", icon: "🔍", text: "Se fija en detalles pequeñísimos que nadie más nota.", hint: "Nota una pelusa en el piso, una pieza faltante o un cambio mínimo en un mueble." },
      { mod: 4, dim: "rigid", icon: "🎧", text: "Se tapa los oídos o llora ante ruidos como licuadoras, cohetes o salones ruidosos.", hint: "Los sonidos cotidianos le resultan físicamente dolorosos." },
      { mod: 4, dim: "rigid", icon: "👕", text: "Le molestan mucho las etiquetas de la ropa, ciertas telas o las medias.", hint: "Pide quitarse prendas porque 'le pican' o le aprietan." },
      { mod: 4, dim: "rigid", icon: "🥦", text: "Rechaza muchas comidas por su textura, olor o porque se mezclan en el plato.", hint: "Come muy pocos alimentos y prefiere siempre las mismas marcas o formas." },
      { mod: 4, dim: "rigid", icon: "🧸", text: "Tiene rituales fijos antes de dormir o al acomodar sus cosas.", hint: "Necesita que sus muñecos o libros estén exactamente en el mismo orden." },
      { mod: 4, dim: "rigid", icon: "👐", text: "Aletea con las manos, da saltitos o se balancea cuando está muy emocionado.", hint: "Movimientos repetitivos del cuerpo cuando siente alegría o nervios." }
    ]
  },

  adolescentes: {
    id: "adolescentes",
    nombreEtapa: "Adolescentes (11 a 22 años)",
    kicker: "Adolescencia · Escalas SNAP-IV, AQ-Adol y CAT-Q",
    titulo: "Entender cómo funciona su mente es el primer paso para acompañarlo",
    descripcion: "32 situaciones cotidianas sobre concentración, impulso, vida social y sensibilidad sensorial. Diseñado para responder desde el celular con explicaciones claras y guía práctica.",
    edadDefault: 14,
    minEdad: 11,
    maxEdad: 22,
    placeholderNombre: "Ej. Sebas, Paty, Mateo...",
    informantes: ["Madre o Padre", "El propio adolescente", "Familiar o Tutor", "Docente / Orientador"],
    bloques: [
      { num: 2, color: "num-blue", titulo: "Atención, memoria y organización", desc: "Cómo maneja sus tareas escolares, los tiempos y sus objetos diarios." },
      { num: 3, color: "num-amber", titulo: "Motor interno, inquietud e impulsividad", desc: "Actividad física o mental, impaciencia y freno antes de hablar." },
      { num: 4, color: "num-emerald", titulo: "Conexión social y lectura de indirectas", desc: "Cómo interpreta bromas, charlas grupales y el esfuerzo por encajar." },
      { num: 5, color: "num-rose", titulo: "Rutinas, intereses profundos y sentidos", desc: "Reacción ante cambios imprevistos, ruidos/texturas e hiperfoco." }
    ],
    preguntas: [
      { mod: 1, dim: "inatt", icon: "📝", text: "Se le pasan detalles por alto en tareas o exámenes aunque domine el tema.", hint: "Deja preguntas sin ver al reverso de la hoja o falla en signos simples." },
      { mod: 1, dim: "inatt", icon: "📖", text: "Le cuesta sostener el hilo en lecturas largas o explicaciones seguidas.", hint: "Relee el mismo párrafo varias veces porque su mente se fue a otro tema." },
      { mod: 1, dim: "inatt", icon: "👂", text: "Parece no escuchar cuando le hablan de frente, incluso sin ruidos alrededor.", hint: "Le das una indicación mirándolo y al minuto pregunta qué le habías dicho." },
      { mod: 1, dim: "inatt", icon: "🚧", text: "Empieza actividades con entusiasmo, pero le cuesta cerrarlas o terminarlas.", hint: "Deja proyectos a medias o el cuarto ordenado solo por la mitad." },
      { mod: 1, dim: "inatt", icon: "⏰", text: "Se le desordenan los tiempos, las fechas de entrega o sus materiales.", hint: "Calcula mal cuánto tarda una tarea y la hace bajo presión a última hora." },
      { mod: 1, dim: "inatt", icon: "🔋", text: "Posterga mucho las tareas que exigen esfuerzo mental continuo.", hint: "Evita sentarse a redactar o estudiar temas densos hasta que no queda margen." },
      { mod: 1, dim: "inatt", icon: "🔑", text: "Pierde o no recuerda dónde dejó objetos que usa todos los días.", hint: "Busca a diario llaves, audífonos, cargador, billetera o cuadernos." },
      { mod: 1, dim: "inatt", icon: "💭", text: "Cualquier ruido leve o idea repentina lo saca de lo que estaba haciendo.", hint: "Abandona lo que hacía para revisar algo que se le cruzó por la cabeza." },

      { mod: 2, dim: "hyper", icon: "🖊️", text: "Mueve manos, pies o manipula objetos sin parar mientras está sentado.", hint: "Gira el lapicero, mueve la pierna o hace garabatos para poder concentrarse." },
      { mod: 2, dim: "hyper", icon: "🪑", text: "Le cuesta permanecer sentado en momentos donde se espera quietud.", hint: "Se levanta varias veces de la mesa o busca excusas para caminar." },
      { mod: 2, dim: "hyper", icon: "🧠", text: "Siente una aceleración mental o inquietud interna difícil de apagar.", hint: "Comenta que su cabeza 'no deja de dar vueltas', sobre todo al dormir." },
      { mod: 2, dim: "hyper", icon: "🎵", text: "Le cuesta estar en actividades muy tranquilas o en silencio total.", hint: "Necesita música de fondo o hacer dos cosas a la vez para no inquietarse." },
      { mod: 2, dim: "hyper", icon: "🗣️", text: "Habla rápido, mucho o salta de un tema a otro sin pausa.", hint: "Empieza contando algo del colegio y en medio mete tres historias distintas." },
      { mod: 2, dim: "hyper", icon: "⚡", text: "Responde antes de que terminen de formularle la pregunta.", hint: "Anticipa lo que vas a decir y contesta antes de tiempo." },
      { mod: 2, dim: "hyper", icon: "⏳", text: "Le genera mucha impaciencia tener que esperar su turno.", hint: "Se frustra rápido en filas, esperas o cuando alguien tarda en responderle." },
      { mod: 2, dim: "hyper", icon: "💬", text: "Interrumpe conversaciones o entra en charlas sin notar el momento.", hint: "Opina de golpe porque sintió el impulso inmediato de decir lo que pensaba." },

      { mod: 3, dim: "social", icon: "🏠", text: "Prefiere actividades a solas o con 1 o 2 amigos antes que grupos grandes.", hint: "Se siente más tranquilo en su espacio que en fiestas o reuniones numerosas." },
      { mod: 3, dim: "social", icon: "🎭", text: "Interpreta de forma literal las bromas, ironías o frases en doble sentido.", hint: "A veces duda si alguien le habla en serio o si está bromeando." },
      { mod: 3, dim: "social", icon: "🗨️", text: "Le cuesta sostener 'charlas de relleno' sobre temas triviales.", hint: "No sabe qué conversar en el recreo si no hablan de un tema que le interese." },
      { mod: 3, dim: "social", icon: "🎯", text: "Dice comentarios muy directos y honestos sin notar que pueden sonar bruscos.", hint: "Corrige un dato o dice la verdad sin intención de herir." },
      { mod: 3, dim: "social", icon: "🪫", text: "Termina muy agotado después de convivir varias horas en el colegio o grupo.", hint: "Al llegar a casa necesita encerrarse en silencio para 'recargar batería'." },
      { mod: 3, dim: "social", icon: "🪞", text: "Siente que debe 'actuar' o imitar gestos para encajar con los de su edad.", hint: "Ensaya qué decir o copia expresiones de otros para no parecer diferente." },
      { mod: 3, dim: "social", icon: "❓", text: "Le cuesta notar indirectas o intenciones ocultas en otros adolescentes.", hint: "Puede ser muy confiado o literal frente a dinámicas sociales ambiguas." },
      { mod: 3, dim: "social", icon: "🤝", text: "Conecta más fácil con adultos o niños menores que con pares de su edad.", hint: "Siente que los chicos de su edad tienen códigos sociales confusos." },

      { mod: 4, dim: "rigid", icon: "📅", text: "Los cambios de planes sin previo aviso lo descolocan o lo irritan.", hint: "Si se cancela una salida o cambian un horario, le cuesta reacomodarse." },
      { mod: 4, dim: "rigid", icon: "🔬", text: "Tiene temas de interés muy profundos sobre los que investiga a fondo.", hint: "Aprende todos los detalles de un juego, historia, música, ciencia o código." },
      { mod: 4, dim: "rigid", icon: "⏳", text: "Cuando algo le apasiona, entra en 'hiperfoco' y pierde la noción del tiempo.", hint: "Se concentra tanto que olvida comer, mirar el reloj o escuchar si lo llaman." },
      { mod: 4, dim: "rigid", icon: "👁️", text: "Detecta detalles visuales, sonidos leves o patrones que otros pasan por alto.", hint: "Nota el zumbido de un aparato o un detalle mínimo fuera de sitio." },
      { mod: 4, dim: "rigid", icon: "🔊", text: "Le molestan intensamente ciertos ruidos, luces fuertes o lugares con bullicio.", hint: "Se satura en centros comerciales, salones ruidosos o con sonidos repetitivos." },
      { mod: 4, dim: "rigid", icon: "👕", text: "Es muy selectivo con las texturas de la ropa o de ciertas comidas.", hint: "Le desesperan las etiquetas, costuras de medias o comidas mezcladas." },
      { mod: 4, dim: "rigid", icon: "🧭", text: "Tiene secuencias o hábitos fijos que le dan calma en su día a día.", hint: "Ordenar sus cosas de cierta forma o repetir una rutina antes de dormir." },
      { mod: 4, dim: "rigid", icon: "🛑", text: "Le cuesta cambiar de actividad de golpe cuando está concentrado en algo suyo.", hint: "Se frustra si le piden dejar lo que hace sin avisarle unos minutos antes." }
    ]
  },

  adultos: {
    id: "adultos",
    nombreEtapa: "Adultos (23 años a más)",
    kicker: "Adultez · Escalas OMS ASRS-v1.1 y AQ-Adult",
    titulo: "Comprende tu forma de trabajar, organizar tu vida y relacionarte",
    descripcion: "32 situaciones reales de la vida adulta, el trabajo, los trámites y el descanso basadas en la escala de la OMS (ASRS) y el Cociente del Espectro Autista Adulto. Incluye un manual práctico de 4 semanas.",
    edadDefault: 32,
    minEdad: 23,
    maxEdad: 85,
    placeholderNombre: "Ej. José, Ana, Carlos...",
    informantes: ["Autoevaluación (yo mismo/a)", "Pareja o familiar cercano"],
    bloques: [
      { num: 2, color: "num-blue", titulo: "Enfoque, trámites y gestión del tiempo", desc: "Cómo organizas proyectos, cuentas, pendientes y tareas rutinarias." },
      { num: 3, color: "num-amber", titulo: "Inquietud interna e impulsividad", desc: "Aceleración mental, dificultad para relajarse y decisiones rápidas." },
      { num: 4, color: "num-emerald", titulo: "Vida social, trabajo en equipo y desgaste", desc: "Lectura de subtextos laborales, reuniones y agotamiento por socializar." },
      { num: 5, color: "num-rose", titulo: "Estructura, hiperfoco y sobrecarga sensorial", desc: "Reacción ante imprevistos, ruidos de oficina/calle e intereses profundos." }
    ],
    preguntas: [
      { mod: 1, dim: "inatt", icon: "📋", text: "Te cuesta cerrar los últimos detalles de un proyecto una vez que pasó lo difícil.", hint: "Dejas informes sin enviar, correos sin responder o trámites a un paso de terminar." },
      { mod: 1, dim: "inatt", icon: "🗂️", text: "Te cuesta ordenar tareas cuando un trabajo exige planificación paso a paso.", hint: "Sientes parálisis frente a tareas grandes porque no sabes por dónde empezar." },
      { mod: 1, dim: "inatt", icon: "📅", text: "Olvidas citas, pagos, fechas límite o acuerdos si no los anotas al instante.", hint: "Depender de tu memoria suele jugarte malas pasadas en la semana." },
      { mod: 1, dim: "inatt", icon: "⏳", text: "Postergas tareas administrativas o aburridas hasta el último minuto.", hint: "Aplazas llenar formularios, ordenar papeles o responder mensajes importantes." },
      { mod: 1, dim: "inatt", icon: "👂", text: "Te desconectas mentalmente en reuniones largas o conversaciones técnicas.", hint: "Asientes mientras tu mente está pensando en otras tres cosas." },
      { mod: 1, dim: "inatt", icon: "🔑", text: "Extraviás llaves, billetera, celular o documentos dentro de casa u oficina.", hint: "Pierdes minutos valiosos buscando cosas que acababas de tener en la mano." },
      { mod: 1, dim: "inatt", icon: "📑", text: "Cometes errores por descuido cuando realizas un trabajo repetitivo o monótono.", hint: "Te saltas líneas, números o datos cuando la tarea no te resulta estimulante." },
      { mod: 1, dim: "inatt", icon: "📱", text: "Una notificación o idea repentina te hace abandonar lo que estabas haciendo.", hint: "Abres diez pestañas en el navegador y terminas haciendo algo distinto." },

      { mod: 2, dim: "hyper", icon: "🦵", text: "Mueves los pies, tamborileas los dedos o cambias de postura sin parar al estar sentado.", hint: "Necesitas movimiento físico leve para poder concentrarte en una reunión." },
      { mod: 2, dim: "hyper", icon: "🪑", text: "Te cuesta permanecer sentado en conferencias, comidas largas o salas de espera.", hint: "Sientes incomodidad física cuando no puedes levantarte o moverte." },
      { mod: 2, dim: "hyper", icon: "🧠", text: "Sientes un 'motor interno' encendido o pensamientos acelerados que no paran.", hint: "Te cuesta desconectar la mente al terminar la jornada laboral o al acostarte." },
      { mod: 2, dim: "hyper", icon: "☕", text: "Te resulta difícil relajarte en silencio durante tu tiempo libre sin sentir culpa.", hint: "Sientes que siempre deberías estar haciendo algo productivo." },
      { mod: 2, dim: "hyper", icon: "🗣️", text: "Hablas rápido, mucho o cambias de tema abruptamente en una conversación.", hint: "Tus ideas van más rápido que tus palabras." },
      { mod: 2, dim: "hyper", icon: "⚡", text: "Completas las frases de otras personas o respondes antes de que terminen.", hint: "Te impacienta cuando alguien habla muy lento o da muchos rodeos." },
      { mod: 2, dim: "hyper", icon: "🚦", text: "Te frustras con facilidad en filas, tráfico o trámites lentos.", hint: "La espera pasiva te genera una irritación interna desproporcionada." },
      { mod: 2, dim: "hyper", icon: "💳", text: "Tomas decisiones impulsivas (compras, compromisos, respuestas) y luego lo piensas.", hint: "Aceptas proyectos o compras algo por impulso del momento." },

      { mod: 3, dim: "social", icon: "🏠", text: "Prefieres planes tranquilos a solas o con alguien de confianza antes que eventos sociales.", hint: "Las fiestas o reuniones con mucha gente te resultan más trabajo que descanso." },
      { mod: 3, dim: "social", icon: "🎭", text: "Te cuesta captar indirectas, sarcasmos o 'política de oficina' no dicha.", hint: "Prefieres que te digan las cosas de frente y sin dobles intenciones." },
      { mod: 3, dim: "social", icon: "🗨️", text: "La charla trivial ('small talk' en ascensores o pausas) te resulta incómoda o vacía.", hint: "Disfrutas hablar a fondo de temas reales, pero no sabes qué decir en charlas superficiales." },
      { mod: 3, dim: "social", icon: "🎯", text: "A veces te dicen que eres 'demasiado directo' cuando solo buscas ser honesto.", hint: "Expresas hechos con objetividad sin notar que otros esperaban más diplomacia." },
      { mod: 3, dim: "social", icon: "🪫", text: "Necesitas horas o un día entero de silencio después de mucha interacción social.", hint: "El contacto social prolongado te deja con resaca mental." },
      { mod: 3, dim: "social", icon: "🪞", text: "Sientes que usas una 'máscara profesional o social' aprendida para encajar.", hint: "Calculas tu tono de voz, gestos o respuestas para parecer más sociable." },
      { mod: 3, dim: "social", icon: "🧩", text: "Te cuesta leer las intenciones ocultas o emociones no expresadas de otras personas.", hint: "Prefieres acuerdos claros por escrito antes que sobreentendidos." },
      { mod: 3, dim: "social", icon: "📚", text: "Te sientes más cómodo compartiendo actividades o proyectos que socializando sin rumbo.", hint: "Conectas mejor haciendo algo en común que simplemente 'pasando el rato'." },

      { mod: 4, dim: "rigid", icon: "📅", text: "Los cambios de agenda de último minuto te descolocan o te generan mucho estrés.", hint: "Cuando te cancelan o mueven un plan, te cuesta reajustar tu día." },
      { mod: 4, dim: "rigid", icon: "🔬", text: "Te sumerges a fondo en temas específicos hasta volverte casi un especialista.", hint: "Investigas durante horas sobre tecnología, historia, finanzas, arte o cualquier pasión." },
      { mod: 4, dim: "rigid", icon: "⏳", text: "Entras en 'hiperfoco' en lo que te apasiona y olvidas comer, descansar o mirar la hora.", hint: "Puedes pasar 5 horas seguidas en un proyecto sin notar el paso del tiempo." },
      { mod: 4, dim: "rigid", icon: "👁️", text: "Notas patrones, inconsistencias o detalles mínimos que los demás pasan por alto.", hint: "Detectas errores en textos, ruidos eléctricos o cambios sutiles en el entorno." },
      { mod: 4, dim: "rigid", icon: "🔊", text: "Te saturan los ruidos constantes, luces fluorescentes o lugares muy concurridos.", hint: "El ruido de fondo en cafés o transportes agota tu concentración rápidamente." },
      { mod: 4, dim: "rigid", icon: "👕", text: "Eres muy selectivo con texturas de ropa, olores o sabores específicos.", hint: "Evitas ciertas prendas o ambientes por incomodidad sensorial física." },
      { mod: 4, dim: "rigid", icon: "🧭", text: "Mantienes rutinas o métodos personales fijos que te dan sensación de control.", hint: "Te tranquiliza seguir tu propio orden diario sin interrupciones." },
      { mod: 4, dim: "rigid", icon: "🛑", text: "Te irrita o frustra que te interrumpan cuando estás profundamente concentrado.", hint: "Volver a retomar el hilo después de una interrupción te cuesta muchísimo." }
    ]
  }
};

// Motor calibrado de Casuísticas + Manual Práctico de 4 semanas
function diagnosticarPerfilCompleto(pct, nombre, etapaId) {
  const { inatt, hyper, social, rigid } = pct;
  const altas = [
    inatt >= 58 ? "inatt" : null,
    hyper >= 56 ? "hyper" : null,
    social >= 58 ? "social" : null,
    rigid >= 58 ? "rigid" : null
  ].filter(Boolean);

  const esNino = etapaId === "ninos";
  const esAdulto = etapaId === "adultos";

  // 1. Perfil Dual Combinado (Atención/Energía alta + Social/Sentidos altos)
  if ((inatt >= 58 || hyper >= 56) && (social >= 58 || rigid >= 58)) {
    return {
      cod: "P-01",
      titulo: "Perfil Combinado (Motor Rápido + Alta Sensibilidad Social y Sensorial)",
      subtitulo: "Conviven dos fuerzas: búsqueda de estímulo/movimiento junto con necesidad de estructura, calma y reglas claras.",
      quePasa: esNino
        ? `En ${nombre} se observan al mismo tiempo rasgos de mucha energía o distracción (tipo TDAH) junto con sensibilidad a ruidos, cambios de rutina o códigos sociales (rasgos del espectro autista). Es muy común que en clase le cueste quedarse quieto o concentrarse, y al mismo tiempo se sature con el ruido del recreo.`
        : esAdulto
        ? `En ti conviven dos dinámicas que a veces parecen opuestas: una mente rápida que posterga lo monótono y busca novedad (rasgos tipo TDAH), junto con un procesamiento profundo, literal y sensible a la sobrecarga social y sensorial (rasgos tipo espectro autista, conocido hoy como perfil AuDHD).`
        : `En ${nombre} conviven una mente veloz que se dispersa o acelera con facilidad junto con una alta sensibilidad social y sensorial. Por fuera puede parecer que se adapta, pero por dentro gasta el doble de energía.`,
      normalidad: "Los estudios clínicos recientes muestran que entre el 30% y el 50% de las personas en el espectro autista también presentan rasgos significativos de TDAH. No es contradicción: es un perfil neurodivergente dual muy frecuente que suele pasar años sin identificarse.",
      manualSemanas: [
        { semana: "Semana 1 · Descarga sensorial", titulo: "El bloque de 30 minutos sin exigencias", desc: "Al terminar la jornada escolar o laboral, establece 30 minutos de baja estimulación (luz suave, cero preguntas, audífonos o silencio) antes de iniciar pendientes.", fuente: "Protocolo de Regulación Sensorial · Guías NICE CG170" },
        { semana: "Semana 2 · Memoria externa", titulo: "Regla de los 3 objetivos visibles", desc: "Saca los pendientes de la cabeza. Usa una sola lista visible (pizarra o nota fija en el celular) con máximo 3 tareas prioritarias por día.", fuente: "Russell Barkley · Manejo de Funciones Ejecutivas" },
        { semana: "Semana 3 · Arranque sin bloqueo", titulo: "Técnica de los 5 minutos", desc: "Cuando una tarea genere parálisis, comprométete a trabajar solo 5 minutos con permiso real para detenerte. Romper la fricción inicial activa la dopamina.", fuente: "Steven Safren · TCC para TDAH" },
        { semana: "Semana 4 · Anticipación", titulo: "Aviso previo ante cambios", desc: "Acordar avisar con antelación cualquier cambio de planes o transición de actividad para evitar sobrecarga emocional.", fuente: "Tony Attwood · Guía del Espectro Autista" }
      ],
      libros: [
        "Russell A. Barkley — «Tomar el control del TDAH» (Guía práctica sobre funciones ejecutivas y memoria externa).",
        "Tony Attwood — «Guía del Síndrome de Asperger / Espectro Autista» (Explicación clara sobre camuflaje social y sensibilidad sensorial).",
        "Guía de Práctica Clínica NICE (NG87 y CG170) — Recomendaciones internacionales gratuitas de apoyo en casa y escuela."
      ]
    };
  }

  // 2. Perfil Espectro Autista / Camuflaje y Sensibilidad (Social y/o Sentidos altos, Atención/Impulso bajos)
  if (social >= 58 || rigid >= 58) {
    return {
      cod: "P-02",
      titulo: "Perfil de Procesamiento Profundo, Literal y Sensible al Entorno",
      subtitulo: "Destaca la necesidad de predictibilidad, autenticidad en las relaciones y cuidado frente a estímulos intensos.",
      quePasa: esNino
        ? `${nombre} muestra una forma muy observadora y estructurada de ver el mundo. Le dan seguridad las rutinas claras, puede molestarse con ruidos fuertes o texturas de ropa, y prefiere juegos tranquilos o de uno a uno antes que grupos ruidosos.`
        : esAdulto
        ? `Tus respuestas reflejan un estilo cognitivo analítico, directo y sensible a los estímulos. Socializar en grupos grandes o interpretar indirectas laborales te consume mucha energía ('camuflaje social'), mientras que en tus temas de interés logras una concentración profunda.`
        : `${nombre} procesa las relaciones y el ambiente con gran profundidad y sensibilidad. Las reglas sociales no escritas y los cambios imprevistos le generan un desgaste real.`,
      normalidad: "Muchas personas descubren este perfil en la adolescencia o adultez porque tienen buena capacidad intelectual y aprendieron a imitar conductas sociales para encajar. Entenderlo quita un peso enorme: no hay nada que 'curar', sino entornos que adaptar.",
      manualSemanas: [
        { semana: "Semana 1 · Presupuesto energético", titulo: "Planificar tiempos de recarga", desc: "Después de cada evento social, reunión larga o jornada intensa, agenda un espacio a solas sin culpa para recuperar energía.", fuente: "Hull et al. · Estudios sobre Camuflaje Social (CAT-Q)" },
        { semana: "Semana 2 · Claridad", titulo: "Pedir y dar acuerdos explícitos", desc: "Sustituir indirectas por comunicación directa y por escrito. Reduce drásticamente el estrés por malentendidos.", fuente: "Tony Attwood · Estrategias de Comunicación" },
        { semana: "Semana 3 · Higiene sensorial", titulo: "Mapa de alivio sensorial", desc: "Identificar 3 detonantes físicos (ruido, luz, ropa) y 3 reguladores (audífonos, telas cómodas, caminar en silencio) para usarlos a diario.", fuente: "Terapia Ocupacional Basada en Integración Sensorial" },
        { semana: "Semana 4 · Fortalezas", titulo: "Espacios basados en intereses", desc: "Conectar con grupos o proyectos alrededor de intereses profundos, donde la vinculación surge sin forzar charla superficial.", fuente: "Programa PEERS · UCLA" }
      ],
      libros: [
        "Tony Attwood — «El Síndrome de Asperger: Una guía para la familia y los profesionales».",
        "Devon Price — «Unmasking Autism» (Sobre el desgaste del camuflaje social en adolescentes y adultos).",
        "Baron-Cohen et al. — Recursos gratuitos del Autism Research Centre (Universidad de Cambridge)."
      ]
    };
  }

  // 3. Perfil TDAH (Inatención y/o Impulsividad altas, Social/Sentidos bajos)
  if (inatt >= 58 || hyper >= 56) {
    const subtipo = (inatt >= 58 && hyper >= 56) ? "Combinado" : (inatt >= 58 ? "Predominio Inatento" : "Predominio Impulsivo/Activo");
    return {
      cod: "P-03",
      titulo: `Perfil de Regulación Atencional y Ejecutiva (${subtipo})`,
      subtitulo: "Mente rápida, creativa y orientada a la novedad que necesita sistemas visuales externos para organizar lo rutinario.",
      quePasa: esNino
        ? `${nombre} tiene una mente muy activa que salta rápido de una idea a otra. Le cuesta sostener el foco en tareas repetitivas, pierde útiles con facilidad o necesita moverse para mantenerse atento.`
        : esAdulto
        ? `Tus respuestas señalan dificultades consistentes en la gestión del tiempo, cierre de tareas monótonas, memoria de trabajo o inquietud interna. No es falta de voluntad: es una regulación distinta de la dopamina y las funciones ejecutivas.`
        : `${nombre} muestra dispersión en tareas rutinarias, olvidos frecuentes o aceleración mental, pero rinde con gran intensidad cuando algo despierta su curiosidad.`,
      normalidad: "El TDAH es una de las condiciones neurobiológicas mejor estudiadas del mundo (afecta alrededor del 5% al 7% de niños/adolescentes y al 3-4% de adultos). Con hábitos externos adecuados, estas personas destacan por su creatividad y respuesta bajo presión.",
      manualSemanas: [
        { semana: "Semana 1 · Anclaje físico", titulo: "Un solo lugar para lo esencial", desc: "Crear una 'estación de salida' junto a la puerta (llaves, mochila, documentos, celular) para eliminar la angustia de perder objetos.", fuente: "Russell Barkley · Externalización de la Memoria" },
        { semana: "Semana 2 · Bloques cortos", titulo: "Ciclos de 20 minutos + 5 de movimiento", desc: "Reemplazar sesiones largas de estudio o trabajo por bloques de 20 minutos con pausas físicas breves.", fuente: "Thomas Brown · Funciones Ejecutivas y TDAH" },
        { semana: "Semana 3 · Compañía silenciosa", titulo: "Estudio o trabajo acompañado (Body Doubling)", desc: "Realizar tareas difíciles con otra persona presente en la misma mesa (o en videollamada en silencio) como ancla atencional.", fuente: "TCC Aplicada al TDAH · Safren et al." },
        { semana: "Semana 4 · Freno emocional", titulo: "Pausa fisiológica de 90 segundos", desc: "Ante frustración o impulso repentino, beber agua y respirar profundo 90 segundos antes de responder o decidir.", fuente: "Regulación Emocional · Guías NICE NG87" }
      ],
      libros: [
        "Russell A. Barkley — «TDAH en adultos: Guía práctica para controlar los síntomas» / «Niños hiperactivos».",
        "Thomas E. Brown — «Trastorno por Déficit de Atención: Una mente desenfocada en niños y adultos».",
        "Steven A. Safren — «Dominar el TDAH del adulto: Programa cognitivo-conductual»."
      ]
    };
  }

  // 4. Zona Subumbral / Estrés o Fatiga Situacional (42% a 57%)
  if (inatt >= 42 || hyper >= 42 || social >= 42 || rigid >= 42) {
    return {
      cod: "P-04",
      titulo: "Rasgos Moderados o Desgaste Situacional (Zona de Seguimiento)",
      subtitulo: "No alcanza un perfil clínico marcado, pero muestra señales de cansancio mental, falta de sueño o sobrecarga.",
      quePasa: `${nombre} presenta indicadores moderados en algunas áreas que hoy pueden estar amplificados por falta de descanso, estrés académico/laboral o ausencia de métodos de organización.`,
      normalidad: "Dormir menos de lo necesario, el exceso de pantallas nocturnas o épocas de alta exigencia producen síntomas muy parecidos a la dispersión atencional o irritabilidad. Ajustar hábitos suele generar mejoras visibles en pocas semanas.",
      manualSemanas: [
        { semana: "Semana 1 · Sueño", titulo: "Desconexión digital 45 min antes de dormir", desc: "El descanso profundo es el principal regulador natural de la atención y el estado de ánimo.", fuente: "Higiene del Sueño · OMS" },
        { semana: "Semana 2 · Orden simple", titulo: "Agenda única semanal", desc: "Volcar todos los pendientes en un solo lugar para liberar carga mental.", fuente: "Gestión Cognitiva Básica" }
      ],
      libros: [
        "Matthew Walker — «Por qué dormimos» (Impacto del sueño en la atención y regulación emocional).",
        "James Clear — «Hábitos Atómicos» (Diseño de entornos simples para reducir la fricción diaria)."
      ]
    };
  }

  // 5. Dentro de parámetros esperados
  return {
    cod: "P-05",
    titulo: "Funcionamiento Cognitivo y Social Dentro de Parámetros Esperados",
    subtitulo: "Buen equilibrio entre atención, regulación emocional, flexibilidad y conexión con el entorno.",
    quePasa: `Las puntuaciones de ${nombre} en las cuatro dimensiones se encuentran dentro del rango habitual para su etapa de vida, sin señales de alarma clínica.`,
    normalidad: "Todos tenemos días de distracción, cansancio social o necesidad de estar solos; en este caso forman parte saludable de la vida cotidiana.",
    manualSemanas: [
      { semana: "Continuidad", titulo: "Mantener espacios de escucha y descanso", desc: "Conservar rutinas equilibradas de sueño, actividad física y diálogo abierto en familia.", fuente: "Promoción de Salud Mental · OMS" }
    ],
    libros: [
      "Daniel Siegel — «Tormenta cerebral» (Comprensión del desarrollo cerebral en la infancia y adolescencia)."
    ]
  };
}