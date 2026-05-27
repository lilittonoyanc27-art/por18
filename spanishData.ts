/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { PastTenseData } from './types';

export const pastTenses: PastTenseData[] = [
  {
    id: 'perfecto',
    name: 'Pretérito Perfecto',
    armenianName: 'Անցյալ Կատարյալ (ներկայի հետ կապված)',
    formula: 'haber (en presente) + participio',
    armenianFormulaFormula: 'he, has, ha, hemos, habéis, han + participio (-ado / -ido)',
    description: 'he hablado / he comido / he vivido',
    armenianDesc: 'Հայերեն համապատասխանում է՝ «խոսել եմ, կերել եմ, ապրել եմ» ձևերին։ Օգտագործում ենք, երբ գործողությունը կատարվել է անցյալում, բայց ժամանակային առումով դեռ կապված է ներկայի հետ (այսօր, այս շաբաթ, այս տարի, վերջերս, արդեն, երբեք)։',
    usageRules: [
      'Acciones realizadas en un tiempo que incluye el presente (hoy, este mes, este año).',
      'Acciones pasadas que se extienden al presente o tienen consecuencias en él.',
      'Experiencias de vida sin especificar cuándo ocurrieron (ya, todavía no, nunca, alguna vez).'
    ],
    armenianUsageRules: [
      'Գործողություններ, որոնք կատարվել են ներկան ներառող ժամանակահատվածում (այսօր, այս շաբաթ, այս ամիս, այս տարի)։',
      'Անցյալում կատարված գործողություններ, որոնք ունեն հետևանք ներկայում։',
      'Կյանքի փորձի նկարագրություն՝ առանց կոնկրետ ժամանակ նշելու (արդեն, դեռ ոչ, երբեք, երբևէ)։'
    ],
    endings: {
      ar: {
        yo: '-ado (he hablado)',
        tú: '-ado (has hablado)',
        él: '-ado (ha hablado)',
        nosotros: '-ado (hemos hablado)',
        vosotros: '-ado (habéis hablado)',
        ellos: '-ado (han hablado)'
      },
      er_ir: {
        yo: '-ido (he comido / vivido)',
        tú: '-ido (has comido / vivido)',
        él: '-ido (ha comido / vivido)',
        nosotros: '-ido (hemos comido / vivido)',
        vosotros: '-ido (habéis comido / vivido)',
        ellos: '-ido (han comido / vivido)'
      }
    },
    keyWords: ['hoy', 'esta semana', 'este mes', 'este año', 'últimamente', 'ya', 'todavía no', 'nunca', 'hace poco', 'alguna vez'],
    keyWordsArm: ['այսօր', 'այս շաբաթ', 'այս ամիս', 'այս տարի', 'վերջերս', 'արդեն', 'դեռ ոչ', 'երբեք', 'քիչ առաջ', 'ինչ-որ ժամանակ/երբևէ'],
    examples: [
      {
        spanish: 'Hoy he estudiado español.',
        armenian: 'Այսօր ես իսպաներեն եմ սովորել։',
        explanation: '«Hoy» (այսօր) բառը ցույց է տալիս, որ գործողությունը տեղի է ունեցել այսօրվա ընթացքում, որը դեռ չի ավարտվել։'
      },
      {
        spanish: 'Esta semana hemos leído un texto interesante.',
        armenian: 'Այս շաբաթ մենք հետաքրքիր տեքստ ենք կարդացել։',
        explanation: '«Esta semana»-ն (այս շաբաթ) ներառում է ներկան, ուստի կիրառվում է Perfecto-ն։'
      },
      {
        spanish: 'Ya he terminado los deberes.',
        armenian: 'Ես արդեն ավարտել եմ տնայինները։',
        explanation: '«Ya»-ն (արդեն) նշում է, որ գործողությունն ավարտված է, բայց դրա հետևանքը կարևոր է հենց հիմա։'
      }
    ],
    sampleVerb: {
      verb: 'estudiar (սովորել)',
      translation: 'սովորել եմ',
      conjugation: {
        yo: 'he estudiado',
        tú: 'has estudiado',
        él: 'ha estudiado',
        nosotros: 'hemos estudiado',
        vosotros: 'habéis estudiado',
        ellos: 'han estudiado'
      }
    }
  },
  {
    id: 'indefinido',
    name: 'Pretérito Indefinido',
    armenianName: 'Անցյալ Կատարյալ (ավարտված անցյալ)',
    formula: 'Regular endings for -ar and -er/-ir verbs',
    armenianFormulaFormula: '-ar (-é, -aste, -ó, -amos, -asteis, -aron) | -er/-ir (-í, -iste, -ió, -imos, -isteis, -ieron)',
    description: 'hablé / comí / viví',
    armenianDesc: 'Հայերեն համապատասխանում է՝ «խոսեցի, կերա, ապրեցի / գնացի / արեցի» ձևերին։ Օգտագործում ենք, երբ գործողությունը լիովին ավարտվել է անցյալում՝ կոնկրետ նշված կամ ենթադրվող ժամանակում (երեկ, անցյալ տարի, 2020-ին, երկու օր առաջ)։',
    usageRules: [
      'Acciones terminadas en un momento específico del pasado.',
      'Una serie de acciones consecutivas completadas en el pasado.',
      'Acciones que ocurren repentinamente interrumpiendo otra acción en progreso'
    ],
    armenianUsageRules: [
      'Անցյալի կոնկրետ պահին կատարված և ավարտված գործողություններ։',
      'Անցյալում կատարված հաջորդական գործողությունների շղթա։',
      'Հանկարծակի կատարվող գործողություն, որն ընդհատում է անցյալում ընթացքի մեջ գտնվող այլ գործողության։'
    ],
    endings: {
      ar: {
        yo: '-é (hablé)',
        tú: '-aste (hablaste)',
        él: '-ó (habló)',
        nosotros: '-amos (hablamos)',
        vosotros: '-asteis (hablasteis)',
        ellos: '-aron (hablaron)'
      },
      er_ir: {
        yo: '-í (comí / viví)',
        tú: '-iste (comiste / viviste)',
        él: '-ió (comió / vivió)',
        nosotros: '-imos (comimos / vivimos)',
        vosotros: '-isteis (comisteis / vivisteis)',
        ellos: '-ieron (comieron / vivieron)'
      }
    },
    keyWords: ['ayer', 'anoche', 'el año pasado', 'la semana pasada', 'en 2020', 'hace dos días', 'el otro día', 'de repente'],
    keyWordsArm: ['երեկ', 'երեկ գիշեր', 'անցյալ տարի', 'անցյալ շաբաթ', '2020 թվականին', 'երկու օր առաջ', 'օրերս/այն օրը', 'հանկարծ'],
    examples: [
      {
        spanish: 'Ayer fui al parque.',
        armenian: 'Երեկ ես գնացի այգի։',
        explanation: '«Ayer» (երեկ) բառը միանշանակ ցույց է տալիս անցյալում ավարտված ժամանակ և կոնկրետ պահ։'
      },
      {
        spanish: 'El año pasado viajamos a España.',
        armenian: 'Անցյալ տարի մենք ճանապարհորդեցինք Իսպանիա։',
        explanation: '«El año pasado»-ն (անցյալ տարի) ամբողջությամբ փակված ժամանակային միավոր է։'
      },
      {
        spanish: 'Comí pizza ayer por la noche.',
        armenian: 'Երեկ երեկոյան պիցցա կերա։',
        explanation: 'Մեկանգամյա, ավարտված գործողություն անցյալում։'
      }
    ],
    sampleVerb: {
      verb: 'estudiar (սովորել)',
      translation: 'սովորեցի',
      conjugation: {
        yo: 'estudié',
        tú: 'estudiaste',
        él: 'estudió',
        nosotros: 'estudiamos',
        vosotros: 'estudiasteis',
        ellos: 'estudiaron'
      }
    }
  },
  {
    id: 'imperfecto',
    name: 'Pretérito Imperfecto',
    armenianName: 'Անցյալ Անկատար (նկարագրական/սովորութային)',
    formula: '-ar (-aba, -abas, -aba, -ábamos, -abais, -aban) | -er/-ir (-ía, -ías, -ía, -íamos, -íais, -ían)',
    armenianFormulaFormula: '-ar (hablaba, hablabas...) | -er/-ir (comía, comías...)',
    description: 'hablaba / comía / vivía',
    armenianDesc: 'Հայերեն համապատասխանում է՝ «խոսում էի, ուտում էի, ապրում էի» ձևերին։ Օգտագործում ենք անցյալի սովորությունները, կրկնվող գործողությունները նկարագրելու համար, ինչպես նաև անցյալի իրավիճակներ, եղանակ, տարիք կամ մարդկանց արտաքինն ու ներաշխարհը բնութագրելիս։',
    usageRules: [
      'Describir hábitos o acciones repetitivas en el pasado ("solía hacer").',
      'Describir personas, lugares, cosas o estados internos en el pasado.',
      'Decir la edad, la hora o el clima en el pasado.',
      'Acción en curso en el pasado, como trasfondo de otra acción.'
    ],
    armenianUsageRules: [
      'Անցյալում սովորական դարձած կամ պարբերաբար կրկնվող գործողություններ (սովորաբար անում էի)։',
      'Անցյալում մարդկանց, վայրերի, առարկաների կամ ներքին հոգեվիճակների նկարագրություն։',
      'Տարիքը, ժամը կամ եղանակը նշելիս անցյալ ժամանակում։',
      'Անցյալում ընթացքի մեջ գտնվող գործողություն, որը ծառայում է որպես այլ իրադարձության ֆոն։'
    ],
    endings: {
      ar: {
        yo: '-aba (hablaba)',
        tú: '-abas (hablabas)',
        él: '-aba (hablaba)',
        nosotros: '-ábamos (hablábamos)',
        vosotros: '-abais (hablabais)',
        ellos: '-aban (hablaban)'
      },
      er_ir: {
        yo: '-ía (comía / vivía)',
        tú: '-ías (comías / vivías)',
        él: '-ía (comía / vivía)',
        nosotros: '-íamos (comíamos / vivíamos)',
        vosotros: '-íais (comíais / vivíais)',
        ellos: '-ían (comían / vivían)'
      }
    },
    keyWords: ['antes', 'normalmente', 'siempre', 'todos los días', 'a menudo', 'cuando era joven/pequeño', 'mientras', 'de niño'],
    keyWordsArm: ['առաջ', 'սովորաբար', 'միշտ', 'ամեն օր', 'հաճախ', 'երբ երիտասարդ/փոքր էի', 'այն ընթացքում, երբ / մինչդեռ', 'մանկության տարիներին'],
    examples: [
      {
        spanish: 'Cuando era pequeña, vivía en una casa grande.',
        armenian: 'Երբ ես փոքր էի, ապրում էի մի մեծ տանը։',
        explanation: 'Երկու բայերն էլ («era», «vivía») նկարագրում են անցյալի տևական վիճակներ, ոչ թե մեկանգամյա ավարտված իրադարձություններ։'
      },
      {
        spanish: 'Antes estudiaba todos los días.',
        armenian: 'Առաջ ես ամեն օր սովորում էի։',
        explanation: '«Antes»-ը (առաջ) և «todos los días»-ը (ամեն օր) ցույց են տալիս անցյալի կրկնվող սովորությունը։'
      },
      {
        spanish: 'Mi abuela preparaba comida muy rica.',
        armenian: 'Տատիկս շատ համեղ ուտելիք էր պատրաստում։',
        explanation: 'Այստեղ նկարագրվում է անցյալի պարբերական գործողություն, սովորություն։'
      }
    ],
    sampleVerb: {
      verb: 'estudiar (սովորել)',
      translation: 'սովորում էի',
      conjugation: {
        yo: 'estudiaba',
        tú: 'estudiasbas',
        él: 'estudiaba',
        nosotros: 'estudiábamos',
        vosotros: 'estudiabais',
        ellos: 'estudiaban'
      }
    }
  },
  {
    id: 'pluscuamperfecto',
    name: 'Pretérito Pluscuamperfecto',
    armenianName: 'Անցյալ Վաղակատար (անցյալից առաջ)',
    formula: 'había, habías, había, habíamos, habíais, habían + participio (-ado / -ido)',
    armenianFormulaFormula: 'haber (en imperfecto) + participio',
    description: 'había hablado / había comido / había vivido',
    armenianDesc: 'Հայերեն համապատասխանում է՝ «արել էի, կերել էի, խոսել էի» ձևերին։ Օգտագործում ենք, երբ անցյալում մի գործողություն կատարվել և ավարտվել էր ավելի շուտ, քան մեկ այլ անցյալ գործողություն։ Սա «նախաանցյալ» ժամանակն է։',
    usageRules: [
      'Indicar una acción pasada que ocurrió antes de otra acción también pasada.',
      'Describir un estado que se había completado antes de un momento específico del pasado.'
    ],
    armenianUsageRules: [
      'Ցույց տալ անցյալի գործողություն, որը կատարվել էր մեկ այլ անցյալ գործողությունից ավելի շուտ։',
      'Նկարագրել մի վիճակ, որն արդեն ավարտվել էր անցյալի ինչ-որ կոնկրետ պահի դրությամբ։'
    ],
    endings: {
      ar: {
        yo: 'había -ado (había hablado)',
        tú: 'habías -ado (habías hablado)',
        él: 'había -ado (había hablado)',
        nosotros: 'habíamos -ado (habíamos hablado)',
        vosotros: 'habíais -ado (habíais hablado)',
        ellos: 'habían -ado (habían hablado)'
      },
      er_ir: {
        yo: 'había -ido (había comido / vivido)',
        tú: 'habías -ido (habías comido / vivido)',
        él: 'había -ido (había comido / vivido)',
        nosotros: 'habíamos -ido (habíamos comido / vivido)',
        vosotros: 'habíais -ido (habíais comido / vivido)',
        ellos: 'habían -ido (habían comido / vivido)'
      }
    },
    keyWords: ['ya había', 'cuando', 'antes de que + subj. o infinitivo', 'porque ya había'],
    keyWordsArm: ['արդեն արել էի', 'երբ', 'նախքան որ', 'որովհետև արդեն արել էի'],
    examples: [
      {
        spanish: 'Cuando llegué, mi madre ya había preparado la cena.',
        armenian: 'Երբ ես հասա, մայրս արդեն ընթրիքը պատրաստել էր։',
        explanation: 'Մայրն ավելի շուտ էր պատրաստել («había preparado»), քան ես տուն հասա («llegué» - Indefinido)։'
      },
      {
        spanish: 'No fui al cine porque ya había visto la película.',
        armenian: 'Ես կինո չգնացի, որովհետև արդեն տեսել էի այդ ֆիլմը։',
        explanation: 'Ֆիլմը տեսնելը տեղի էր ունեցել ավելի վաղ («había visto»), քան կինո չգնալու որոշումը («fui» - Indefinido)։'
      },
      {
        spanish: 'Estaba cansada porque había trabajado mucho.',
        armenian: 'Ես հոգնած էի, որովհետև շատ էի աշխատել։',
        explanation: 'Շատ աշխատելն ավելի շուտ էր եղել («había trabajado»), քան հոգնած լինելու վիճակը («estaba» - Imperfecto)։'
      }
    ],
    sampleVerb: {
      verb: 'estudiar (սովորել)',
      translation: 'սովորել էի',
      conjugation: {
        yo: 'había estudiado',
        tú: 'habías estudiado',
        él: 'había estudiado',
        nosotros: 'habíamos estudiado',
        vosotros: 'habíais estudiado',
        ellos: 'habían estudiado'
      }
    }
  }
];

// Content for Game 1: Conjugation Builder
export interface ConjugationChallenge {
  verb: string;
  translation: string;
  tense: string;
  tenseArm: string;
  pronoun: string;
  pronounArm: string;
  correctAnswer: string;
  options: string[];
  explanation: string;
}

export const conjugationChallenges: ConjugationChallenge[] = [
  {
    verb: 'hablar',
    translation: 'խոսել',
    tense: 'Pretérito Perfecto',
    tenseArm: 'Perfecto (արել եմ)',
    pronoun: 'Yo',
    pronounArm: 'Ես',
    correctAnswer: 'he hablado',
    options: ['he hablado', 'hablé', 'hablaba', 'había hablado'],
    explanation: 'Perfecto-ի Yo ձևը կազմվում է haber-ի ներկա ժամանակով (he) և participio-ով (hablado)։'
  },
  {
    verb: 'comer',
    translation: 'ուտել',
    tense: 'Pretérito Indefinido',
    tenseArm: 'Indefinido (արեցի)',
    pronoun: 'Tú',
    pronounArm: 'Դու',
    correctAnswer: 'comiste',
    options: ['comiste', 'comías', 'has comido', 'comisteis'],
    explanation: 'Indefinido-ում -er բայերի tú վերջավորությունն է -iste: com + iste = comiste (կերար / կերեցիր)։'
  },
  {
    verb: 'vivir',
    translation: 'ապրել',
    tense: 'Pretérito Imperfecto',
    tenseArm: 'Imperfecto (անուն էի)',
    pronoun: 'Nosotros',
    pronounArm: 'Մենք',
    correctAnswer: 'vivíamos',
    options: ['vivíamos', 'vivimos', 'hemos vivido', 'habíamos vivido'],
    explanation: 'Imperfecto-ում -ir բայերի nosotros վերջավորությունն է -íamos: vivíamos (ապրում էինք)։'
  },
  {
    verb: 'hacer',
    translation: 'անել',
    tense: 'Pretérito Pluscuamperfecto',
    tenseArm: 'Pluscuamperfecto (արել էի)',
    pronoun: 'Él/Ella',
    pronounArm: 'Նա',
    correctAnswer: 'había hecho',
    options: ['había hecho', 'hizo', 'hacía', 'ha hecho'],
    explanation: 'Pluscuamperfecto-ն կազմվում է haber-ի imperfecto-ով (había) և fait-participio-ով, որը hacer բայում անկանոն է՝ hecho։'
  },
  {
    verb: 'ir',
    translation: 'գնալ',
    tense: 'Pretérito Indefinido',
    tenseArm: 'Indefinido (անկանոն, գնացի)',
    pronoun: 'Ellos/Ellas',
    pronounArm: 'Նրանք',
    correctAnswer: 'fueron',
    options: ['fueron', 'iban', 'han ido', 'fueronis'],
    explanation: 'Ir բայը Indefinido-ում անկանոն է։ Դրա ellos ձևն է fueron (գնացին)։'
  },
  {
    verb: 'estudiar',
    translation: 'սովորել',
    tense: 'Pretérito Perfecto',
    tenseArm: 'Perfecto (արել եմ)',
    pronoun: 'Nosotros',
    pronounArm: 'Մենք',
    correctAnswer: 'hemos estudiado',
    options: ['hemos estudiado', 'estudiamos', 'estudiábamos', 'habíamos estudiado'],
    explanation: 'Pretérito Perfecto-ում nosotros ձևի համար օգտագործվում է haber-ի hemos ձևը և estudiado participio-ն։'
  },
  {
    verb: 'ser',
    translation: 'լինել',
    tense: 'Pretérito Imperfecto',
    tenseArm: 'Imperfecto (անկանոն, էի)',
    pronoun: 'Yo',
    pronounArm: 'Ես',
    correctAnswer: 'era',
    options: ['era', 'fui', 'he sido', 'había sido'],
    explanation: 'Ser բայը Imperfecto-ում անկանոն է։ Դրա yo ձևն է era (ես էի / լինում էի)։'
  },
  {
    verb: 'ver',
    translation: 'տեսնել',
    tense: 'Pretérito Pluscuamperfecto',
    tenseArm: 'Pluscuamperfecto (արդեն տեսել էի)',
    pronoun: 'Tú',
    pronounArm: 'Դու',
    correctAnswer: 'habías visto',
    options: ['habías visto', 'viste', 'veías', 'has visto'],
    explanation: 'Pluscuamperfecto-յում tú-ի համար ունենք habías: Ver-ի participio-ն անկանոն է՝ visto: habías visto (տեսել էիր)։'
  }
];

// Content for Game 2: Keyword Matcher
export interface KeywordChallenge {
  word: string;
  meaning: string;
  correctTense: string;
  tenseArm: string;
  explanation: string;
}

export const keywordChallenges: KeywordChallenge[] = [
  {
    word: 'Ayer',
    meaning: 'Երեկ',
    correctTense: 'indefinido',
    tenseArm: 'Indefinido (արեցի)',
    explanation: '«Ayer» (երեկ) բառը ցույց է տալիս ժամանակային առումով լիովին ավարտված օր, ուստի պահանջում է Pretérito Indefinido:'
  },
  {
    word: 'Hoy',
    meaning: 'Այսօր',
    correctTense: 'perfecto',
    tenseArm: 'Perfecto (արել եմ)',
    explanation: '«Hoy» (այսօր) բառը նշում է ներկա ժամանակահատվածը, որը դեռ չի ավարտվել, ուստի պահանջում է Pretérito Perfecto:'
  },
  {
    word: 'Antes',
    meaning: 'Առաջ / Նախկինում',
    correctTense: 'imperfecto',
    tenseArm: 'Imperfecto (անուն էի)',
    explanation: '«Antes» (առաջ) բառը օգտագործվում է անցյալի սովորությունները կամ կրկնվող վիճակները նկարագրելիս, ինչի համար կիրառվում է Pretérito Imperfecto:'
  },
  {
    word: 'Ya había...',
    meaning: 'Արդեն արել էի...',
    correctTense: 'pluscuamperfecto',
    tenseArm: 'Pluscuamperfecto (արել էի)',
    explanation: '«Ya había»-ն անմիջականորեն մատնանշում է Pluscuamperfecto, քանի որ haber-ը գործածված է imperfecto ձևով (había):'
  },
  {
    word: 'Anoche',
    meaning: 'Երեկ գիշեր / անցած գիշեր',
    correctTense: 'indefinido',
    tenseArm: 'Indefinido (արեցի)',
    explanation: '«Anoche»-ն (անցած գիշեր) ավարտված անցյալ է, ուստի օգտագործվում է Pretérito Indefinido:'
  },
  {
    word: 'Siempre',
    meaning: 'Միշտ (անցյալում)',
    correctTense: 'imperfecto',
    tenseArm: 'Imperfecto (անուն էի)',
    explanation: '«Siempre»-ն (միշտ) ցույց է տալիս անցյալում պարբերաբար կրկնվող սովորություն, ինչի համար անհրաժեշտ է Pretérito Imperfecto:'
  },
  {
    word: 'Esta semana',
    meaning: 'Այս շաբաթ',
    correctTense: 'perfecto',
    tenseArm: 'Perfecto (արել եմ)',
    explanation: '«Esta semana»-ն (այս շաբաթ) ներառում է ներկան, ուստի կիրառվում է Pretérito Perfecto:'
  },
  {
    word: 'Cuando era pequeño',
    meaning: 'Երբ փոքր էի',
    correctTense: 'imperfecto',
    tenseArm: 'Imperfecto (անուն էի)',
    explanation: 'Մանկության տարիները կամ անցյալի ժամանակաշրջանը նկարագրելիս օգտագործվում է Pretérito Imperfecto:'
  }
];

// Content for Game 3: Translation Matcher
export interface TranslationChallenge {
  armenian: string;
  spanish: string;
  tenseName: string;
  options: string[];
  explanation: string;
}

export const translationChallenges: TranslationChallenge[] = [
  {
    armenian: 'Այսօր ես շատ եմ աշխատել։',
    spanish: 'Hoy he trabajado mucho.',
    tenseName: 'Pretérito Perfecto',
    options: [
      'Hoy he trabajado mucho.',
      'Ayer trabajé mucho.',
      'Antes trabajaba mucho.',
      'Ya había trabajado mucho.'
    ],
    explanation: '«Այսօր» (Hoy) բառը և «աշխատել եմ» (he trabajado) կապված են ներկայի հետ, ուստի Perfecto ժամանակն է։'
  },
  {
    armenian: 'Երեկ ես գիրք գնեցի։',
    spanish: 'Ayer compré un libro.',
    tenseName: 'Pretérito Indefinido',
    options: [
      'Ayer compré un libro.',
      'Hoy he comprado un libro.',
      'Antes compraba un libro.',
      'Ya había comprado un libro.'
    ],
    explanation: '«Երեկ» (Ayer) բառը և «գնեցի» (compré - անցյալ ավարտված) պահանջում են Pretérito Indefinido:'
  },
  {
    armenian: 'Մանկությանս տարիներին ես շատ էի խաղում։',
    spanish: 'En mi infancia jugaba mucho.',
    tenseName: 'Pretérito Imperfecto',
    options: [
      'En mi infancia jugaba mucho.',
      'En mi infancia jugué mucho.',
      'Hoy he jugado mucho.',
      'Ya había jugado mucho.'
    ],
    explanation: '«Խաղում էի» (jugaba) նկարագրում է անցյալի երկարատև սովորություն, ուստի օգտագործվում է Imperfecto:'
  },
  {
    armenian: 'Երբ ես եկա, նրանք արդեն կերել էին համբուրգերները։',
    spanish: 'Cuando llegué, ellos ya habían comido las hamburguesas.',
    tenseName: 'Pretérito Pluscuamperfecto',
    options: [
      'Cuando llegué, ellos ya habían comido las hamburguesas.',
      'Cuando llegué, ellos comieron las hamburguesas.',
      'Cuando llegaba, ellos han comido las hamburguesas.',
      'Cuando he llegado, ellos habían comido las hamburguesas.'
    ],
    explanation: '«Արդեն կերել էին» (ya habían comido) գործողությունը տեղի էր ունեցել ավելի շուտ, քան ես հասա (llegué)՝ ստեղծելով Pluscuamperfecto:'
  },
  {
    armenian: 'Անցյալ շաբաթ մենք գնացինք կինո։',
    spanish: 'La semana pasada fuimos al cine.',
    tenseName: 'Pretérito Indefinido',
    options: [
      'La semana pasada fuimos al cine.',
      'Esta semana hemos ido al cine.',
      'Antes íbamos al cine.',
      'Cuando llegamos, ya habíamos ido al cine.'
    ],
    explanation: '«Անցյալ շաբաթ» (La semana pasada) նշում է փակված ժամանակ և կոնկրետ ավարտված գործողություն՝ «գնացինք» (fuimos)։'
  },
  {
    armenian: 'Աննան հոգնած էր, որովհետև նա շատ էր վազել։',
    spanish: 'Ana estaba cansada porque había corrido mucho.',
    tenseName: 'Pretérito Pluscuamperfecto',
    options: [
      'Ana estaba cansada porque había corrido mucho.',
      'Ana ha estado cansada porque corrió mucho.',
      'Ana estaba cansada porque corría mucho.',
      'Ana estuvo cansada porque ha corrido mucho.'
    ],
    explanation: 'Վազելու գործողությունը տեղի էր ունեցել ավելի վաղ («había corrido»), քան նրա հոգնած լինելու վիճակը («estaba» - Imperfecto)։'
  }
];

// Content for Game 4: Fill in the Blanks
export interface FillBlankChallenge {
  sentenceWithBlank: string;
  hintInArmenian: string;
  infinitive: string;
  correctAnswer: string;
  explanation: string;
}

export const fillBlankChallenges: FillBlankChallenge[] = [
  {
    sentenceWithBlank: 'Ayer Juan ____ (escribir) una carta a su abuelo.',
    hintInArmenian: 'Երեկ Խուանը նամակ գրեց իր պապիկին (ավարտված անցյալ, Indefinido)',
    infinitive: 'escribir',
    correctAnswer: 'escribió',
    explanation: 'Ayer-ը պահանջում է Pretérito Indefinido: escribir-ի él (Juan) ձևն է escribió:'
  },
  {
    sentenceWithBlank: 'Este año yo ____ (viajar) a Madrid dos veces.',
    hintInArmenian: 'Այս տարի ես երկու անգամ ճամփորդել եմ Մադրիդ (ներկայի հետ կապված, Perfecto)',
    infinitive: 'viajar',
    correctAnswer: 'he viajado',
    explanation: 'Este año-ն պահանջում է Pretérito Perfecto: viajar-ի yo ձևն է he viajado:'
  },
  {
    sentenceWithBlank: 'Cuando nosotros ____ (ser) niños, jugábamos en la calle.',
    hintInArmenian: 'Երբ մենք երեխա էինք, խաղում էինք փողոցում (նկարագրություն անցյալում, Imperfecto)',
    infinitive: 'ser',
    correctAnswer: 'éramos',
    explanation: 'Անցյալի նկարագրական վիճակները, հատկապես «երբ երեխա էինք», պահանջում են Imperfecto: ser բայի nosotros ձևն է éramos (առոգանության նշանով)։'
  },
  {
    sentenceWithBlank: 'Antes yo ____ (comer) muchas espinacas.',
    hintInArmenian: 'Առաջ ես շատ սպանախ էի ուտում (անցյալի սովորություն, Imperfecto)',
    infinitive: 'comer',
    correctAnswer: 'comía',
    explanation: '«Antes»-ը ցույց է տալիս սովորություն, ուստի կիրառում ենք Imperfecto: comer-ի yo ձևն է comía:'
  },
  {
    sentenceWithBlank: 'Ya mi hermano ____ (hacer) la tarea cuando llegué a casa.',
    hintInArmenian: 'Եղբայրս արդեն արել էր տնայինը, երբ տուն հասա (նախաանցյալ գործողություն, Pluscuamperfecto)',
    infinitive: 'hacer',
    correctAnswer: 'había hecho',
    explanation: '«Ya»-ն և երկրորդական նախադասության Indefinido-ն («llegué») ցույց են տալիս, որ գործողությունն ավելի շուտ է եղել: Pluscuamperfecto él-ի ձևն է había hecho:'
  },
  {
    sentenceWithBlank: 'Hace un momento María y yo ____ (terminar) de comer.',
    hintInArmenian: 'Մի փոքր առաջ Մարիան ու ես ավարտեցինք ուտելը (մի փոքր առաջ, Perfecto)',
    infinitive: 'terminar',
    correctAnswer: 'hemos terminado',
    explanation: '«Hace un momento» (մի քիչ առաջ) ժամանակն Իսպանիայում սովորաբար պահանջում է Pretérito Perfecto: María y yo-ն «nosotros»-ն է՝ hemos terminado:'
  }
];

// Content for Game 5: Interactive Story Builder
export interface StoryStep {
  textBefore: string;
  blankLabel: string;
  textAfter: string;
  hintArm: string;
  options: {
    text: string;
    isCorrect: boolean;
    explanation: string;
  }[];
}

export interface InteractiveStory {
  title: string;
  titleArm: string;
  description: string;
  steps: StoryStep[];
  finalTranslation: string;
}

export const interactiveStory: InteractiveStory = {
  title: 'Un Día Inolvidable (Անմոռանալի Օր)',
  titleArm: 'Մի անմոռանալի օր',
  description: 'Օգնիր Լուիսին ճիշտ պատմել իր արկածների մասին՝ լրացնելով բաց թողնված անցյալ ժամանակները։',
  steps: [
    {
      textBefore: 'Cuando yo ',
      blankLabel: '[tenía / tuve / he tenido]',
      textAfter: ' diez años, siempre iba de vacaciones con mis padres a la playa.',
      hintArm: '«Երբ ես տասը տարեկան էի» (Նախատեքստային նկարագրություն, տարիք անցյալում → Imperfecto)',
      options: [
        { text: 'tenía', isCorrect: true, explanation: 'Ճիշտ է։ Տարիքը անցյալում միշտ արտահայտվում է Pretérito Imperfecto-ով (tenía)։' },
        { text: 'tuve', isCorrect: false, explanation: 'Սխալ է։ Tuve-ն Pretérito Indefinido է և օգտագործվում է միայն ավարտված կոնկրետ գործողության դեպքում (օր.՝ ունեցա վթար)։' },
        { text: 'he tenido', isCorrect: false, explanation: 'Սխալ է։ He tenido-ն Pretérito Perfecto է և կիրառվում է ներկայի հետ կապված ժամանակներում։' }
      ]
    },
    {
      textBefore: 'Un día agradable en la playa, mientras yo construía un castillo de arena, de repente mi madre me ',
      blankLabel: '[llamó / llamaba / ha llamado]',
      textAfter: ' para comer.',
      hintArm: '«Մայրս ինձ կանչեց» (Հանկարծակի գործողություն, որն ընդհատում է մեկ այլ ընթացող գործողություն → Indefinido)',
      options: [
        { text: 'llamó', isCorrect: true, explanation: 'Բրավո՛։ «Llamó»-ն Pretérito Indefinido է: Այն նշում է հանկարծակի, կարճատև գործողություն, որն ընդհատում է «mientras construía»-ն։' },
        { text: 'llamaba', isCorrect: false, explanation: 'Սխալ է։ Llamaba-ն Pretérito Imperfecto է: Այն կկիրառվեր, եթե նա երկար ժամանակ անընդհատ կանչելիս լիներ, այլ ոչ թե այդ պահին ընդհատեր գործողությունը։' },
        { text: 'ha llamado', isCorrect: false, explanation: 'Սխալ է։ Չնայած այն ավարտված է, սակայն պատմությունը տեղի է ունենում անցյալում փակված ժամանակում, ոչ թե այսօր։' }
      ]
    },
    {
      textBefore: 'Pero yo no quería ir porque todavía no ',
      blankLabel: '[había terminado / terminé / he terminado]',
      textAfter: ' mi hermoso castillo.',
      hintArm: '«որովհետև դեռ չէի ավարտել» (Գործողություն, որը պետք է կատարված լիներ մինչ մոր կանչելը → Pluscuamperfecto)',
      options: [
        { text: 'había terminado', isCorrect: true, explanation: 'Հրաշալի՛ է։ Քանի որ մայրը կանչելու պահին ամրոցն արդեն պետք է պատրաստ լիներ (բայց դեռ պատրաստ չէր), օգտագործվում է Pluscuamperfecto։' },
        { text: 'terminé', isCorrect: false, explanation: 'Սխալ է։ Պատմողական շղթայում «դեռ չէի ավարտել»-ը գտնվում է ավելի վաղ անցյալում, քան կանչելը։' },
        { text: 'he terminado', isCorrect: false, explanation: 'Սխալ է։ He terminado-ն օգտագործվում է ներկայում (դեռ չեմ ավարտել այսօր)։' }
      ]
    },
    {
      textBefore: 'Al final fui rápido, y resulta que mi madre me ',
      blankLabel: '[había preparado / preparó / preparaba]',
      textAfter: ' mi comida favorita (una pizza riquísima). ¡Qué sorpresa!',
      hintArm: '«պատրաստել էր իմ սիրելի ուտելիքը» (Մայրն արդեն նախապես պատրաստել էր ուտելիքը → Pluscuamperfecto)',
      options: [
        { text: 'había preparado', isCorrect: true, explanation: 'Ճիշտ է։ Ուտելիքը պատրաստվել էր ավելի շուտ («համեմատած գնալու հետ»), այնպես որ Pluscuamperfecto (había preparado) ճիշտ տարբերակն է։' },
        { text: 'preparó', isCorrect: false, explanation: 'Սխալ է։ Եթե ասենք preparó, կնշանակի, որ նա պատրաստեց միայն այն ժամանակ, երբ ես հասա։ Բայց ուտելիքն արդեն պատրաստ էր («պատրաստել էր»)։' },
        { text: 'preparaba', isCorrect: false, explanation: 'Սխալ է։ Preparaba-ն Pretérito Imperfecto է: Այն կնշանակեր, որ նա պատրաստելու ընթացքի մեջ էր կամ սովորաբար էր պատրաստում։' }
      ]
    },
    {
      textBefore: 'Hoy, después de muchos años, yo todavía ',
      blankLabel: '[he recordado / recordé / recordaba]',
      textAfter: ' ese gran día feliz como si fuera ayer.',
      hintArm: '«ես հիշել եմ / հիշում եմ» (Գործողություն, որն ակտիվ է նաև այսօր, հիշելով այն → Perfecto)',
      options: [
        { text: 'he recordado', isCorrect: true, explanation: 'Հիանալի է։ «Hoy» (այսօր) գործոնի պատճառով մենք միանգամից ընտրում ենք ուրախ հիշողության Pretérito Perfecto ձևը (he recordado)։' },
        { text: 'recordé', isCorrect: false, explanation: 'Սխալ է։ Recordé-ն կնշանակեր «մեկ անգամ անցյալում հիշեցի ու վերջացավ»։ Բայց խոսքն այսօրվա մասին է։' },
        { text: 'recordaba', isCorrect: false, explanation: 'Սխալ է։ Recordaba-ն Imperfecto է և օգտագործվում է միայն անցյալի տևական նկարագրության համար։' }
      ]
    }
  ],
  finalTranslation: '«Երբ ես տասը տարեկան էի, միշտ ծնողներիս հետ արձակուրդի էի գնում լողափ։ Մի հաճելի օր լողափում, մինչ ես ավազե ամրոց էի կառուցում, մայրս հանկարծ ինձ կանչեց ուտելու։ Բայց ես չէի ուզում գնալ, որովհետև դեռ չէի ավարտել իմ գեղեցիկ ամրոցը։ Ի վերջո, արագ գնացի, և պարզվեց, որ մայրս պատրաստել էր իմ սիրելի ուտելիքը (շատ համեղ պիցցա)։ Ինչպիսի՜ անակնկալ։ Այսօր, շատ տարիներ անց, ես դեռ հիշել եմ այդ հրաշալի ուրախ օրը, ասես երեկ լիներ։»'
};

// Content for Game 6: Speed True/False Quiz
export interface SidedChallenge {
  spanishPhrase: string;
  armenianTranslation: string;
  isCorrectMatch: boolean;
  explanation: string;
}

export const speedQuizChallenges: SidedChallenge[] = [
  {
    spanishPhrase: 'He trabajado hoy.',
    armenianTranslation: 'Այսօր ես աշխատել եմ։',
    isCorrectMatch: true,
    explanation: 'Ճիշտ է։ Pretérito Perfecto-ն (he trabajado) համապատասխանում է հայերենի ներկա վաղակատարին («աշխատել եմ») և կիրառվում է «hoy»-ի (այսօր) հետ։'
  },
  {
    spanishPhrase: 'Ayer comí paella.',
    armenianTranslation: 'Երեկ ես պաելյա էի ուտում։',
    isCorrectMatch: false,
    explanation: 'Սխալ է։ «Comí»-ն Pretérito Indefinido է (կերա՝ ավարտված գործողություն), իսկ «ուտում էի»-ն կլիներ Pretérito Imperfecto (comía)։ '
  },
  {
    spanishPhrase: 'Antes vivía en Madrid.',
    armenianTranslation: 'Առաջ ես ապրում էի Մադրիդում։',
    isCorrectMatch: true,
    explanation: 'Ճիշտ է։ Prepérito Imperfecto-ն (vivía) օգտագործվում է որպես անցյալի տևական վիճակի նկարագրություն («ապրում էի»)։'
  },
  {
    spanishPhrase: 'Cuando llegué, Ana ya había salido.',
    armenianTranslation: 'Երբ ես հասա, Անան արդեն դուրս էր եկել։',
    isCorrectMatch: true,
    explanation: 'Ճիշտ է։ «Ya había salido»-ն Pluscuamperfecto է, ինչը նշանակում է՝ «արդեն դուրս էր եկել» (մեկ այլ անցյալ գործողությունից ավելի շուտ)։'
  },
  {
    spanishPhrase: 'Ayer compré un carro.',
    armenianTranslation: 'Այսօր ես մեքենա եմ գնել։',
    isCorrectMatch: false,
    explanation: 'Սխալ է։ «Ayer compré» նշանակում է «Երեկ ես մեքենա գնեցի»։ Իսկ «Այսօր մեքենա եմ գնել» կլիներ «Hoy he comprado un carro»։'
  },
  {
    spanishPhrase: 'Siempre hablábamos en español.',
    armenianTranslation: 'Մենք միշտ իսպաներեն էինք խոսում։',
    isCorrectMatch: true,
    explanation: 'Ճիշտ է։ «Siempre hablábamos»-ն Pretérito Imperfecto է, որը ցույց է տալիս պարբերական գործողություն անցյալում («էինք խոսում»)։'
  },
  {
    spanishPhrase: 'He cantado ayer.',
    armenianTranslation: 'Երեկ երգեցի։',
    isCorrectMatch: false,
    explanation: 'Սխալ է։ «Ayer»-ի (երեկ) հետ Pretérito Perfecto-ն (he cantado) սխալ է գործածել Իսպանիայի իսպաներենում։ Պետք է լիներ Pretérito Indefinido՝ «Ayer canté»։'
  },
  {
    spanishPhrase: 'Habíamos estudiado antes del examen.',
    armenianTranslation: 'Քննությունից առաջ մենք սովորել էինք։',
    isCorrectMatch: true,
    explanation: 'Ճիշտ է։ «Habíamos estudiado» (սովորել էինք) Pluscuamperfecto է՝ նշելով նախաանցյալ գործողություն։'
  }
];
