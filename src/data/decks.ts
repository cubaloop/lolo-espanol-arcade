import { Deck, EscapeStop } from '../types';

export const BUILTIN_DECKS: Deck[] = [
  // ================= KIDS (5–11) =================
  {
    id: 'kids-animals',
    titleEs: 'Animales y Colores',
    titleEn: 'Animals & Colors',
    track: 'kids',
    level: 'A1 Kids',
    emoji: '🦁',
    accent: '#168A5C',
    descriptionEs: 'Vocabulario visual de animales favoritos y colores con audio para niños.',
    descriptionEn: 'Visual vocabulary of favorite animals and colors with voice audio for kids.',
    items: [
      { id: 'ka1', es: 'El loro verde', en: 'The green parrot', emoji: '🦜', exampleEs: 'Lolo es el loro verde más simpático.', hint: 'Pronounced: el LO-ro VER-deh' },
      { id: 'ka2', es: 'El león dorado', en: 'The golden lion', emoji: '🦁', exampleEs: 'El león dorado vive en la sabana.', hint: 'Notice accent on ó in león' },
      { id: 'ka3', es: 'El delfín azul', en: 'The blue dolphin', emoji: '🐬', exampleEs: 'El delfín azul salta en el mar.', hint: 'Gender: masculine (el)' },
      { id: 'ka4', es: 'La mariposa amarilla', en: 'The yellow butterfly', emoji: '🦋', exampleEs: 'La mariposa amarilla vuela alto.', hint: 'Gender: feminine (la)' },
      { id: 'ka5', es: 'El gato negro', en: 'The black cat', emoji: '🐈‍⬛', exampleEs: 'El gato negro duerme en el sofá.', hint: 'Color goes AFTER the noun!' },
      { id: 'ka6', es: 'La tortuga lenta', en: 'The slow turtle', emoji: '🐢', exampleEs: 'La tortuga lenta camina por la arena.', hint: 'lenta = feminine form of lento' },
      { id: 'ka7', es: 'El perro feliz', en: 'The happy dog', emoji: '🐶', exampleEs: 'El perro feliz juega en el parque.', hint: 'feliz stays the same for el/la' },
      { id: 'ka8', es: 'El pez naranja', en: 'The orange fish', emoji: '🐠', exampleEs: 'El pez naranja nada en la pecera.', hint: 'pez -> peces in plural' }
    ]
  },
  {
    id: 'kids-food',
    titleEs: 'Comida y Frutas',
    titleEn: 'Food & Fruits',
    track: 'kids',
    level: 'A1 Kids',
    emoji: '🍓',
    accent: '#D94E34',
    descriptionEs: 'Aprende frutas, comidas y cómo decir “me gusta” jugando.',
    descriptionEn: 'Learn fruits, snacks, and how to say "I like" while playing.',
    items: [
      { id: 'kf1', es: 'La fresa roja', en: 'The red strawberry', emoji: '🍓', exampleEs: 'Me encanta la fresa roja y dulce.', hint: 'Sweet = dulce' },
      { id: 'kf2', es: 'El plátano', en: 'The banana', emoji: '🍌', exampleEs: 'Como el plátano en el desayuno.', hint: 'In Latin America also: banano' },
      { id: 'kf3', es: 'La manzana', en: 'The apple', emoji: '🍎', exampleEs: 'La manzana verde es muy fresca.', hint: 'Double n? No, single n + z' },
      { id: 'kf4', es: 'El helado', en: 'The ice cream', emoji: '🍦', exampleEs: 'Quiero el helado de chocolate.', hint: 'The letter H is ALWAYS silent!' },
      { id: 'kf5', es: 'El pan', en: 'The bread', emoji: '🍞', exampleEs: 'El pan caliente huele muy bien.', hint: 'Easy short noun!' },
      { id: 'kf6', es: 'El agua fría', en: 'The cold water', emoji: '💧', exampleEs: 'Tomo el agua fría después de jugar.', hint: 'Special rule: el agua (fem. noun)' },
      { id: 'kf7', es: 'La sandía', en: 'The watermelon', emoji: '🍉', exampleEs: 'La sandía es perfecta en verano.', hint: 'Accent on í: san-DÍ-a' },
      { id: 'kf8', es: 'La pizza', en: 'The pizza', emoji: '🍕', exampleEs: 'Hoy comemos la pizza en familia.', hint: 'Same spelling in Spanish!' }
    ]
  },
  {
    id: 'kids-school',
    titleEs: 'Mi Escuela y Familia',
    titleEn: 'School & Family',
    track: 'kids',
    level: 'A1 Kids',
    emoji: '🎒',
    accent: '#1AA6A0',
    descriptionEs: 'Palabras del aula y la familia ideales para clases de 5 a 11 años.',
    descriptionEn: 'Classroom and family words ideal for ages 5–11 lessons.',
    items: [
      { id: 'ks1', es: 'La mochila', en: 'The backpack', emoji: '🎒', exampleEs: 'Mi cuaderno está en la mochila.', hint: 'Pronounced: mo-CHEE-la' },
      { id: 'ks2', es: 'El libro', en: 'The book', emoji: '📚', exampleEs: 'Leemos el libro con la profe.', hint: 'Plural: los libros' },
      { id: 'ks3', es: 'La maestra', en: 'The teacher (female)', emoji: '👩‍🏫', exampleEs: 'La maestra explica el juego.', hint: 'Also: la profesora' },
      { id: 'ks4', es: 'El lápiz', en: 'The pencil', emoji: '✏️', exampleEs: 'Dibujo con el lápiz amarillo.', hint: 'Plural: los lápices' },
      { id: 'ks5', es: 'Mi hermano', en: 'My brother', emoji: '👦', exampleEs: 'Mi hermano juega fútbol conmigo.', hint: 'Silent H in hermano' },
      { id: 'ks6', es: 'Mi abuela', en: 'My grandmother', emoji: '👵', exampleEs: 'Mi abuela prepara sopas ricas.', hint: 'Grandfather = abuelo' },
      { id: 'ks7', es: 'El recreo', en: 'Recess / break time', emoji: '⚽', exampleEs: 'En el recreo corremos en el patio.', hint: 'Kids’ favorite word!' },
      { id: 'ks8', es: 'La pizarra', en: 'The whiteboard', emoji: '🧑‍🏫', exampleEs: 'Escribimos en la pizarra mágica.', hint: 'Roll the double rr!' }
    ]
  },

  // ================= ADULTS (A1–B2) =================
  {
    id: 'adults-travel',
    titleEs: 'Viajes y Vida Diaria',
    titleEn: 'Travel & Daily Life',
    track: 'adults',
    level: 'A2',
    emoji: '✈️',
    accent: '#1AA6A0',
    descriptionEs: 'Frases reales para aeropuertos, hoteles y conversaciones cotidianas.',
    descriptionEn: 'Real-world phrases for airports, hotels, and everyday conversations.',
    items: [
      { id: 'at1', es: '¿Cuánto cuesta?', en: 'How much does it cost?', emoji: '💶', exampleEs: 'Disculpa, ¿cuánto cuesta este café?', hint: 'Question marks wrap the sentence' },
      { id: 'at2', es: 'La cuenta, por favor', en: 'The bill, please', emoji: '🧾', exampleEs: 'Camarero, la cuenta, por favor.', hint: 'Polite essential in restaurants' },
      { id: 'at3', es: 'Quisiera reservar', en: 'I would like to book', emoji: '🏨', exampleEs: 'Quisiera reservar una mesa para dos.', hint: 'Softer & more polite than quiero' },
      { id: 'at4', es: 'La tarjeta de embarque', en: 'The boarding pass', emoji: '🎫', exampleEs: 'Aquí tiene la tarjeta de embarque.', hint: 'Airport key vocabulary' },
      { id: 'at5', es: 'Estoy perdido', en: 'I am lost', emoji: '🗺️', exampleEs: 'Perdón, estoy perdido en el centro.', hint: 'Use estar for location/state' },
      { id: 'at6', es: 'Sin prisa', en: 'No rush / take your time', emoji: '☕', exampleEs: 'Habla tranquilo, vamos sin prisa.', hint: 'Very natural Spanish phrase' },
      { id: 'at7', es: 'A la derecha', en: 'To the right', emoji: '➡️', exampleEs: 'Gira a la derecha en la esquina.', hint: 'Left = a la izquierda' },
      { id: 'at8', es: 'Me encantaría', en: 'I would love to', emoji: '✨', exampleEs: '¡Me encantaría visitar Sevilla pronto!', hint: 'Conditional polite enthusiasm' }
    ]
  },
  {
    id: 'adults-past',
    titleEs: 'Pretérito vs. Imperfecto',
    titleEn: 'Past Tenses Mastery',
    track: 'adults',
    level: 'B1',
    emoji: '⏳',
    accent: '#7A5A1E',
    descriptionEs: 'La regla visual de Carol: Foto (Indefinido) vs. Película (Imperfecto).',
    descriptionEn: 'Carol’s visual rule: Photo (Preterite) vs. Movie (Imperfect).',
    items: [
      { id: 'ap1', es: 'Ayer comí paella', en: 'Yesterday I ate paella', emoji: '🥘', exampleEs: 'Ayer comí paella con mis amigos.', hint: 'Completed action -> Indefinido' },
      { id: 'ap2', es: 'Cuando era niño', en: 'When I was a child', emoji: '📸', exampleEs: 'Cuando era niño vivía junto al mar.', hint: 'Background/age -> Imperfecto' },
      { id: 'ap3', es: 'De repente llovió', en: 'Suddenly it rained', emoji: '🌧️', exampleEs: 'Caminábamos cuando de repente llovió.', hint: 'Interrupting event -> Indefinido' },
      { id: 'ap4', es: 'Siempre viajaba', en: 'I always used to travel', emoji: '🧳', exampleEs: 'Antes siempre viajaba en tren.', hint: 'Repeated habit -> Imperfecto' },
      { id: 'ap5', es: 'La semana pasada fui', en: 'Last week I went', emoji: '🗓️', exampleEs: 'La semana pasada fui a Abu Dabi.', hint: 'Specific finished time -> Indefinido' },
      { id: 'ap6', es: 'Mientras dormía', en: 'While I was sleeping', emoji: '😴', exampleEs: 'Mientras dormía sonó el teléfono.', hint: 'Ongoing action -> Imperfecto' },
      { id: 'ap7', es: 'Al final decidimos', en: 'In the end we decided', emoji: '🤝', exampleEs: 'Al final decidimos estudiar juntos.', hint: 'Turning point -> Indefinido' },
      { id: 'ap8', es: 'Hacía mucho sol', en: 'It was very sunny', emoji: '☀️', exampleEs: 'Hacía mucho sol toda la tarde.', hint: 'Weather description -> Imperfecto' }
    ]
  },

  // ================= DELE PREP (Instituto Cervantes) =================
  {
    id: 'dele-a1a2',
    titleEs: 'DELE A1–A2 Esencial',
    titleEn: 'DELE A1–A2 Essentials',
    track: 'dele',
    level: 'DELE A1–A2',
    emoji: '🏅',
    accent: '#D94E34',
    descriptionEs: 'Estructuras clave y conectores evaluados por examinadores DELE.',
    descriptionEn: 'Key structures and connectors tested by DELE examiners.',
    items: [
      { id: 'da1', es: 'Por eso', en: 'Therefore / that is why', emoji: '🎯', exampleEs: 'Practico mucho, por eso hablo mejor.', hint: 'Shows consequence' },
      { id: 'da2', es: 'Sin embargo', en: 'However / nevertheless', emoji: '⚖️', exampleEs: 'Es difícil; sin embargo, es divertido.', hint: 'Key contrast connector' },
      { id: 'da3', es: 'Suelo estudiar', en: 'I usually study', emoji: '📖', exampleEs: 'Suelo estudiar español por la mañana.', hint: 'soler + infinitive = habit' },
      { id: 'da4', es: 'Además', en: 'In addition / besides', emoji: '➕', exampleEs: 'Hablo inglés; además, aprendo español.', hint: 'Adds an extra idea' },
      { id: 'da5', es: 'Acabo de llegar', en: 'I just arrived', emoji: '🚪', exampleEs: 'Acabo de llegar a la escuela.', hint: 'acabar de + infinitive = just did' },
      { id: 'da6', es: 'Me parece que', en: 'It seems to me that', emoji: '💬', exampleEs: 'Me parece que el examen es claro.', hint: 'Giving opinions cleanly' },
      { id: 'da7', es: 'En primer lugar', en: 'First of all', emoji: '1️⃣', exampleEs: 'En primer lugar, saludamos al jurado.', hint: 'DELE oral exam opener!' },
      { id: 'da8', es: 'Para terminar', en: 'To wrap up / finally', emoji: '🏁', exampleEs: 'Para terminar, quiero agradecerle.', hint: 'Strong oral exam closing' }
    ]
  },
  {
    id: 'dele-b1b2',
    titleEs: 'DELE B1–B2 Subjuntivo',
    titleEn: 'DELE B1–B2 Subjunctive',
    track: 'dele',
    level: 'DELE B1–B2',
    emoji: '🎓',
    accent: '#168A5C',
    descriptionEs: 'Disparadores del subjuntivo y conectores de alto nivel para aprobar DELE.',
    descriptionEn: 'High-impact subjunctive triggers and connectors for passing DELE.',
    items: [
      { id: 'db1', es: 'Ojalá tengas suerte', en: 'I hope you have luck', emoji: '🍀', exampleEs: 'Ojalá tengas suerte en tu entrevista.', hint: 'Ojalá ALWAYS triggers subjunctive' },
      { id: 'db2', es: 'Aunque llueva', en: 'Even if it rains', emoji: '☔', exampleEs: 'Saldremos aunque llueva esta tarde.', hint: 'Hypothetical future -> subjunctive' },
      { id: 'db3', es: 'Es imprescindible que', en: 'It is essential that', emoji: '🚨', exampleEs: 'Es imprescindible que practiques a diario.', hint: 'Impersonal necessity -> subjunctive' },
      { id: 'db4', es: 'No creo que sea', en: 'I do not think it is', emoji: '🤔', exampleEs: 'No creo que sea tarde para empezar.', hint: 'Negated opinion -> subjunctive' },
      { id: 'db5', es: 'En cuanto llegue', en: 'As soon as I arrive', emoji: '⏱️', exampleEs: 'Te llamo en cuanto llegue a casa.', hint: 'Future time clause -> subjunctive' },
      { id: 'db6', es: 'A pesar de que', en: 'In spite of the fact that', emoji: '💪', exampleEs: 'A pesar de que estudia mucho, repasa más.', hint: 'Concessive connector B2' },
      { id: 'db7', es: 'Por lo tanto', en: 'Consequently / therefore', emoji: '📌', exampleEs: 'Dominas el vocabulario; por lo tanto, apruebas.', hint: 'High-scoring written essay phrase' },
      { id: 'db8', es: 'Antes de que empiece', en: 'Before it begins', emoji: '🎬', exampleEs: 'Respira antes de que empiece la prueba.', hint: 'antes de que + subjunctive ALWAYS' }
    ]
  },

  // ================= CAROL'S REAL CLASSROOM LESSONS (SANITIZED) =================
  {
    id: 'kids-hobbies-play',
    titleEs: 'Pasatiempos y Juegos',
    titleEn: 'Hobbies & Play',
    track: 'kids',
    level: 'A1 Kids',
    emoji: '🎨',
    accent: '#1AA6A0',
    descriptionEs: 'Adaptado de la clase real de Carol sobre gustos, pasatiempos y alfabeto para niños.',
    descriptionEn: 'Adapted from Carol’s real classroom lesson on hobbies, likes, and alphabet play.',
    items: [
      { id: 'kh1', es: 'Me gusta pintar', en: 'I like to paint', emoji: '🎨', exampleEs: 'En mi tiempo libre me gusta pintar.', hint: 'Use me gusta + infinitive verb' },
      { id: 'kh2', es: 'Jugar al fútbol', en: 'To play soccer', emoji: '⚽', exampleEs: 'Los sábados me encanta jugar al fútbol.', hint: 'jugar + al + masculine sport' },
      { id: 'kh3', es: 'Escuchar música', en: 'To listen to music', emoji: '🎵', exampleEs: 'Me gusta escuchar música alegre.', hint: 'Accent on ú: MÚ-si-ca' },
      { id: 'kh4', es: 'Leer cuentos', en: 'To read stories', emoji: '📚', exampleEs: 'Antes de dormir leo cuentos.', hint: ' cuento = short story' },
      { id: 'kh5', es: 'Bailar con amigos', en: 'To dance with friends', emoji: '💃', exampleEs: 'Nos gusta bailar con amigos en la fiesta.', hint: 'nos gusta = we like' },
      { id: 'kh6', es: 'Nadar en la piscina', en: 'To swim in the pool', emoji: '🏊', exampleEs: 'En verano prefiero nadar en la piscina.', hint: 'Silent c? No, sc sounds like s' }
    ]
  },
  {
    id: 'adults-ser-estar',
    titleEs: 'Pronombres y Ser vs. Estar',
    titleEn: 'Pronouns & Ser vs. Estar',
    track: 'adults',
    level: 'A1–A2',
    emoji: '🧭',
    accent: '#7A5A1E',
    descriptionEs: 'Basado en la presentación real de Carol para dominar identidad (Ser) vs. estado/lugar (Estar).',
    descriptionEn: 'Based on Carol’s real classroom deck mastering identity (Ser) vs. state/location (Estar).',
    items: [
      { id: 'se1', es: 'Yo soy profesora', en: 'I am a teacher', emoji: '👩‍🏫', exampleEs: 'Yo soy profesora de español.', hint: 'Profession -> SER' },
      { id: 'se2', es: 'Estoy en Abu Dabi', en: 'I am in Abu Dhabi', emoji: '📍', exampleEs: 'Hoy estoy en Abu Dabi.', hint: 'Location -> ESTAR' },
      { id: 'se3', es: 'Estamos muy felices', en: 'We are very happy', emoji: '😄', exampleEs: 'Estamos muy felices en la clase.', hint: 'Emotion/mood -> ESTAR' },
      { id: 'se4', es: 'Ella es amable', en: 'She is kind', emoji: '💛', exampleEs: 'Mi compañera es muy amable.', hint: 'Personality trait -> SER' },
      { id: 'se5', es: 'La sopa está caliente', en: 'The soup is hot', emoji: '🍲', exampleEs: 'Cuidado, la sopa está caliente.', hint: 'Temporary temperature -> ESTAR' },
      { id: 'se6', es: 'Son las tres', en: 'It is three o’clock', emoji: '🕒', exampleEs: 'Ya son las tres de la tarde.', hint: 'Time -> SER' }
    ]
  },
  {
    id: 'adults-bota-reflexivos',
    titleEs: 'La Bota y Reflexivos',
    titleEn: 'Boot Verbs & Reflexives',
    track: 'adults',
    level: 'A2–B1',
    emoji: '👢',
    accent: '#D94E34',
    descriptionEs: 'De la clase real de Carol: verbos de cambio vocálico (La Bota) y rutinas diarias.',
    descriptionEn: 'From Carol’s real class: stem-changing boot verbs (La Bota) and daily routines.',
    items: [
      { id: 'br1', es: 'Me despierto temprano', en: 'I wake up early', emoji: '⏰', exampleEs: 'Siempre me despierto temprano.', hint: 'e -> ie inside the boot (despertarse)' },
      { id: 'br2', es: 'Prefiero el café', en: 'I prefer coffee', emoji: '☕', exampleEs: 'Por la mañana prefiero el café.', hint: 'e -> ie: preferir -> prefiero' },
      { id: 'br3', es: 'Nos levantamos juntos', en: 'We get up together', emoji: '🌅', exampleEs: 'Nosotros nos levantamos a las siete.', hint: 'Nosotros stays outside the boot!' },
      { id: 'br4', es: 'Vuelvo a casa', en: 'I return home', emoji: '🏠', exampleEs: 'Después de clase vuelvo a casa.', hint: 'o -> ue: volver -> vuelvo' },
      { id: 'br5', es: 'Se ducha rápido', en: 'He/she showers quickly', emoji: '🚿', exampleEs: 'Antes de salir se ducha rápido.', hint: 'Reflexive pronoun se for él/ella' },
      { id: 'br6', es: 'Pido un favor', en: 'I ask for a favor', emoji: '🙏', exampleEs: 'Hoy te pido un favor pequeño.', hint: 'e -> i: pedir -> pido' }
    ]
  },
  {
    id: 'adults-cumpleanos-b1',
    titleEs: 'Celebraciones y Cumpleaños',
    titleEn: 'Birthdays & Culture (B1.3)',
    track: 'dele',
    level: 'B1.3',
    emoji: '🎂',
    accent: '#168A5C',
    descriptionEs: 'Extraído de la unidad real B1.3 de Carol: invitaciones, deseos y cultura hispana.',
    descriptionEn: 'Drawn from Carol’s real B1.3 unit: invitations, wishes, and Hispanic celebrations.',
    items: [
      { id: 'cb1', es: '¡Que cumplas muchos más!', en: 'Many happy returns!', emoji: '🎉', exampleEs: '¡Feliz cumpleaños! ¡Que cumplas muchos más!', hint: 'Subjunctive wish phrase' },
      { id: 'cb2', es: '¿Te apetece venir?', en: 'Do you feel like coming?', emoji: '💌', exampleEs: 'El viernes hago cena, ¿te apetece venir?', hint: 'Natural Spanish invitation' },
      { id: 'cb3', es: 'Me encantaría ir', en: 'I would love to go', emoji: '🥳', exampleEs: '¡Claro! Me encantaría ir a tu fiesta.', hint: 'Polite acceptance' },
      { id: 'cb4', es: 'Brindar por el futuro', en: 'To toast to the future', emoji: '🥂', exampleEs: 'Vamos a brindar por tu nuevo proyecto.', hint: 'brindar = to make a toast' },
      { id: 'cb5', es: 'Soplar las velas', en: 'To blow out the candles', emoji: '🕯️', exampleEs: 'Pide un deseo antes de soplar las velas.', hint: 'Classic birthday tradition' },
      { id: 'cb6', es: 'Que lo pases genial', en: 'Have an amazing time', emoji: '✨', exampleEs: '¡Que lo pases genial con tu familia!', hint: 'Natural B1 subjunctive wish' }
    ]
  }
];

export const ESCAPE_STOPS: EscapeStop[] = [
  {
    id: 'madrid',
    city: 'Madrid',
    country: 'España',
    emoji: '🏛️',
    x: 20,
    y: 34,
    storyEs: 'Lolo aterriza en la Puerta del Sol. Un camarero sonríe y te pregunta qué deseas tomar con tus churros.',
    storyEn: 'Lolo lands at Puerta del Sol. A waiter smiles and asks what you would like with your churros.',
    questionEs: '¿Cuál es la forma más educada para pedir un café con leche?',
    options: [
      'Dame café rápido.',
      'Quisiera un café con leche, por favor.',
      'Yo soy café con leche.',
      'Tengo un café ahora.'
    ],
    correctIndex: 1,
    culturalFactEs: 'En Madrid, el desayuno clásico de invierno es chocolate espeso con churros.',
    culturalFactEn: 'In Madrid, the classic winter breakfast is thick hot chocolate with churros.',
    sayEs: '¡Bienvenidos a Madrid! Quisiera un café con leche, por favor.'
  },
  {
    id: 'cdmx',
    city: 'Ciudad de México',
    country: 'México',
    emoji: '🌮',
    x: 42,
    y: 62,
    storyEs: '¡Qué aroma en el mercado de Coyoacán! Lolo quiere saber el precio de unos tacos al pastor.',
    storyEn: 'What an aroma in the Coyoacán market! Lolo wants to ask the price of tacos al pastor.',
    questionEs: '¿Qué expresión usas para preguntar el precio?',
    options: [
      '¿Cuánto cuestan estos tacos?',
      '¿Dónde duermen estos tacos?',
      '¿Cómo te llamas tacos?',
      '¿Qué hora son tacos?'
    ],
    correctIndex: 0,
    culturalFactEs: 'En México se usa mucho la expresión “¡Provecho!” para desear buen apetito.',
    culturalFactEn: 'In Mexico, people warmly say "¡Provecho!" to wish you a good meal.',
    sayEs: '¡Provecho! ¿Cuánto cuestan estos tacos?'
  },
  {
    id: 'habana',
    city: 'La Habana',
    country: 'Cuba',
    emoji: '🎺',
    x: 56,
    y: 28,
    storyEs: 'Suena son cubano junto al Malecón. Una familia te invita a escuchar música al atardecer.',
    storyEn: 'Cuban son music plays along the Malecón. A family invites you to listen at sunset.',
    questionEs: 'Completa la frase con subjuntivo: “¡Ojalá _____ una tarde maravillosa!”',
    options: ['tienes', 'tengas', 'tenías', 'tener'],
    correctIndex: 1,
    culturalFactEs: 'El Malecón habanero mide 8 kilómetros y es el punto favorito de encuentro al caer el sol.',
    culturalFactEn: 'Havana’s Malecón stretches 8 km and is a beloved gathering spot at sunset.',
    sayEs: '¡Ojalá tengas una tarde maravillosa en La Habana!'
  },
  {
    id: 'buenos-aires',
    city: 'Buenos Aires',
    country: 'Argentina',
    emoji: '🧉',
    x: 74,
    y: 72,
    storyEs: 'En un café de San Telmo, Lolo practica el pasado para contar su aventura desde España.',
    storyEn: 'At a San Telmo café, Lolo practices the past tense to tell his story from Spain.',
    questionEs: 'Elige la opción correcta en pasado: “Ayer _____ una clase increíble de tango.”',
    options: ['tomé', 'tomaba siempre', 'tomo mañana', 'tomaré'],
    correctIndex: 0,
    culturalFactEs: 'En Argentina y Uruguay se dice “vos” en lugar de “tú” en el trato cercano diario.',
    culturalFactEn: 'In Argentina and Uruguay, "vos" replaces "tú" in everyday friendly speech.',
    sayEs: '¡Ayer tomé una clase increíble de tango en Buenos Aires!'
  },
  {
    id: 'machu-picchu',
    city: 'Machu Picchu',
    country: 'Perú',
    emoji: '🏔️',
    x: 86,
    y: 36,
    storyEs: '¡Última llave cultural en los Andes! Solo falta un conector DELE para abrir el cofre dorado.',
    storyEn: 'Final cultural key in the Andes! One DELE connector unlocks the golden chest.',
    questionEs: '“El camino fue largo; _____, la vista valió cada paso.”',
    options: ['sin embargo', 'por qué', 'cuando', 'quizás'],
    correctIndex: 0,
    culturalFactEs: 'Machu Picchu se alza a más de 2,400 metros sobre el nivel del mar en los Andes peruanos.',
    culturalFactEn: 'Machu Picchu stands over 2,400 meters above sea level in the Peruvian Andes.',
    sayEs: '¡Felicidades! El camino fue largo; sin embargo, la vista valió cada paso.'
  }
];
