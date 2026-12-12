// Content data for the Kyokushin study app (extracted from the previous version).
const UI = {
  en: {
    title: 'Path of the Belt',
    subtitle: 'Study Guide',
    sidebarLabel: 'Belt Progression',
    examTitle: b => `To pass the ${b} examination:`,
    sectionExam: 'Exam Requirements',
    sectionTech: 'Techniques — Waza',
    sectionKata: 'Kata — 型',
    watchYoutube: '▶ Watch on YouTube',
    watchShort: '▶ YouTube',
    kataTab: 'Katas 型',
    kataLibraryTitle: 'Kyokushin Katas',
    kataLibrarySubtitle: 'Complete kata reference — ordered by difficulty',
    posterTech: 'Techniques',
    posterBelts: 'Belt Chart',
    posterBelt: 'Belt Poster',
    toastOffline: 'Available offline',
    installTitle: 'Install App',
    installDesc: 'Add to home screen for offline use',
    youLabel: 'YOU',
  },
  fr: {
    title: 'La Voie de la Ceinture',
    subtitle: 'Guide d\'étude',
    sidebarLabel: 'Progression par ceinture',
    examTitle: b => `Pour passer l'examen de ${b} :`,
    sectionExam: 'Conditions d\'examen',
    sectionTech: 'Techniques — Waza',
    sectionKata: 'Kata — 型',
    watchYoutube: '▶ Voir sur YouTube',
    watchShort: '▶ YouTube',
    kataTab: 'Katas 型',
    kataLibraryTitle: 'Katas Kyokushin',
    kataLibrarySubtitle: 'Référence complète des katas — par ordre de difficulté',
    posterTech: 'Techniques',
    posterBelts: 'Tableau Ceintures',
    posterBelt: 'Poster Ceinture',
    toastOffline: 'Disponible hors ligne',
    installTitle: 'Installer l\'app',
    installDesc: 'Ajouter à l\'écran d\'accueil pour un usage hors ligne',
    youLabel: 'VOUS',
  }
};

const belts = [
  {
    id:'white',
    name:{ en:'White Belt', fr:'Ceinture Blanche' },
    nameJP:'白帯', kyu:'10th Kyu',
    color:'#e8e4dc', borderTop:'#e8e4dc',
    desc:{
      en:'The beginning of the journey. White symbolizes purity and the empty mind — ready to receive knowledge. The student learns to stand, breathe, and move with intention.',
      fr:'Le début du voyage. Le blanc symbolise la pureté et l\'esprit vide — prêt à recevoir la connaissance. L\'élève apprend à se tenir debout, à respirer et à se mouvoir avec intention.'
    },
    examRequirements:{
      en:[
        'No formal examination — introduction to Kyokushin',
        'TACHIKATA — Heiko Dachi · Zenkutsu Dachi · Kiba Dachi',
        'BASICS — Seiken Tsuki · Mae Geri · Gedan Barai · Uchi Uke',
        'KATA — Taikyoku Sono Ichi',
        'ETIQUETTE — Rei (bow) · Dojo Kun (five precepts)',
      ],
      fr:[
        'Pas d\'examen formel — introduction au Kyokushin',
        'TACHIKATA — Heiko Dachi · Zenkutsu Dachi · Kiba Dachi',
        'BASES — Seiken Tsuki · Mae Geri · Gedan Barai · Uchi Uke',
        'KATA — Taikyoku Sono Ichi',
        'ÉTIQUETTE — Rei (salut) · Dojo Kun (cinq préceptes)',
      ]
    },
    techniques:[
      { japanese:'礼', romaji:'Rei', posterKey:'musubi-dachi', tag:'kihon',
        english:'Bow / Salutation', french:'Salut / Révérence',
        desc:{
          en:'The bow is the foundation of respect in the dojo. Performed at entrance, before and after training, and toward partners.',
          fr:'Le salut est le fondement du respect au dojo. Il se pratique à l\'entrée, avant et après l\'entraînement, et envers les partenaires.'
        },
        video:'https://www.youtube.com/results?search_query=kyokushin+rei+bow+etiquette' },
      { japanese:'正拳突き', romaji:'Seiken Tsuki', posterKey:'oi-zuki', tag:'kihon',
        english:'Straight Punch', french:'Coup de poing direct',
        desc:{
          en:'The foundational punch. Delivered from the hip, rotating to impact. The first two knuckles make contact. Core is engaged throughout.',
          fr:'Le coup de poing fondamental. Propulsé depuis la hanche, avec rotation jusqu\'à l\'impact. Les deux premières articulations font contact. Les abdominaux restent engagés.'
        },
        video:'https://www.youtube.com/results?search_query=kyokushin+seiken+tsuki+technique' },
      { japanese:'前蹴り', romaji:'Mae Geri', posterKey:'mae-geri', tag:'kihon',
        english:'Front Kick', french:'Coup de pied frontal',
        desc:{
          en:'A linear kick driven from the hip. The knee rises first, then the foot snaps forward using the ball of the foot. Retract fully after impact.',
          fr:'Un coup de pied linéaire propulsé depuis la hanche. Le genou monte d\'abord, puis le pied fuse en avant avec la plante. Retractez complètement après l\'impact.'
        },
        video:'https://www.youtube.com/results?search_query=kyokushin+mae+geri+front+kick' },
      { japanese:'下段払い', romaji:'Gedan Barai', posterKey:'gedan-barai', tag:'kihon',
        english:'Low Block', french:'Blocage bas',
        desc:{
          en:'Sweeps down to deflect low attacks. Start from opposite ear, sweep diagonally down-and-out. Opposite hand retracts sharply to the hip.',
          fr:'Balaye vers le bas pour dévier les attaques basses. Partez de l\'oreille opposée, balayez en diagonale vers le bas et l\'extérieur. La main opposée se rétracte vivement sur la hanche.'
        },
        video:'https://www.youtube.com/results?search_query=kyokushin+gedan+barai+low+block' },
      { japanese:'太極その一', romaji:'Taikyoku Sono Ichi', posterKey:'oi-zuki', tag:'kata',
        english:'First Cause — Form 1', french:'Première Cause — Forme 1',
        desc:{
          en:'The first kata of Kyokushin. Twenty movements in an H-pattern: low blocks and straight punches in forward stance. Teaches structure, rhythm, and directional awareness.',
          fr:'Le premier kata du Kyokushin. Vingt mouvements en schéma en H : blocages bas et coups de poing directs en posture avancée. Enseigne la structure, le rythme et la conscience directionnelle.'
        },
        video:'https://www.youtube.com/results?search_query=kyokushin+taikyoku+sono+ichi+kata' },
    ],
    kata:[
      { name:'Taikyoku Sono Ichi',
        meaning:{ en:'First Cause — Number One', fr:'Première Cause — Numéro Un' },
        desc:{
          en:'The most fundamental kata. 20 movements alternating between forward stance with low blocks and straight punches. The H-shaped embusen teaches spatial orientation.',
          fr:'Le kata le plus fondamental. 20 mouvements alternant posture avancée avec blocages bas et coups de poing directs. L\'embusen en H enseigne l\'orientation spatiale.'
        }
      }
    ]
  },
  {
    id:'orange',
    name:{ en:'Orange Belt', fr:'Ceinture Orange' },
    nameJP:'橙帯', kyu:'10th Kyu',
    color:'#e07020', borderTop:'#e07020',
    desc:{
      en:'Martial arts practice begins with HUMILITY and MODESTY. At 10th Kyu, the student learns the meaning of karate terminology, fundamental stances, basic kihon in Heiko Dachi, ido keiko in Zenkutsu Dachi, and the first two Taikyoku kata.',
      fr:'La pratique des Arts Martiaux commence par l\'HUMILITÉ et la MODESTIE. Au 10e Kyu, l\'élève apprend la signification des termes, les postures fondamentales, le kihon de base en Heiko Dachi, l\'ido keiko en Zenkutsu Dachi et les deux premiers kata Taikyoku.'
    },
    examRequirements:{
      en:[
        'VOCABULARY — Karate-Do · Kyokushin-Kai · Dojo · Rei (bow)',
        'VOCABULARY — Gedan (low) · Chudan (middle) · Jodan (high)',
        'VOCABULARY — Mae (front) · Ushiro (back) · Yoko (side) · Sayu (left/right)',
        'VOCABULARY — Dojo Kun: recite the five precepts',
        'TACHIKATA — Heiko Dachi · Fudo Dachi (Shizen Tai) · Zenkutsu Dachi (70/30%) · Kiba Dachi',
        'KIHON (static, Heiko Dachi) — Seiken Jodan / Chudan / Gedan Tsuki · Chudan Soto Uke · Chudan Uchi Uke · Jodan Uke · Gedan Barai',
        'KIHON — Kicks (static) — Kin Geri · Kinteki Geri (Haisoku) · Mae Geri (Chusoku) · Mawashi Geri (Haisoku) Gedan/Chudan/Jodan · Kansetsu Geri (Sokuto) · Yoko Geri (Sokuto) · Mae/Yoko Keage',
        'IDO KEIKO (Zenkutsu Dachi — maeni, sagari, mawatte) — Seiken Oi Tsuki or Gyaku Tsuki + Geri + Uke',
        'KATA — Taikyoku Sono Ichi & Ni · Sokugi Taikyoku Sono Ichi & Ni',
        'KUMITE — Yakusoku Ippon Kumite (Tori–Uke): block arm or leg attack, counter with arm or leg',
        'KUMITE — 18–40 yrs: 2 × 1 min · +40 yrs / females under 18: Randori',
        'EVALUATION — Attitude · Guard · Stability',
      ],
      fr:[
        'VOCABULAIRE — Karate-Do · Kyokushin-Kai · Dojo · Rei (salut)',
        'VOCABULAIRE — Gedan (bas) · Chudan (milieu) · Jodan (haut)',
        'VOCABULAIRE — Mae (avant) · Ushiro (arrière) · Yoko (côté) · Sayu (gauche/droite)',
        'VOCABULAIRE — Dojo Kun : réciter les cinq préceptes',
        'TACHIKATA — Heiko Dachi · Fudo Dachi (Shizen Tai) · Zenkutsu Dachi (70/30%) · Kiba Dachi',
        'KIHON (statique, Heiko Dachi) — Seiken Jodan / Chudan / Gedan Tsuki · Chudan Soto Uke · Chudan Uchi Uke · Jodan Uke · Gedan Barai',
        'KIHON — Coups de pied (statiques) — Kin Geri · Kinteki Geri (Haisoku) · Mae Geri (Chusoku) · Mawashi Geri (Haisoku) Gedan/Chudan/Jodan · Kansetsu Geri (Sokuto) · Yoko Geri (Sokuto) · Mae/Yoko Keage',
        'IDO KEIKO (Zenkutsu Dachi — maeni, sagari, mawatte) — Seiken Oi Tsuki ou Gyaku Tsuki + Geri + Uke',
        'KATA — Taikyoku Sono Ichi & Ni · Sokugi Taikyoku Sono Ichi & Ni',
        'KUMITE — Yakusoku Ippon Kumite (Tori–Uke) : bloquer bras ou jambe, contre-attaquer bras ou jambe',
        'KUMITE — 18–40 ans : 2 × 1 min · +40 ans / féminines –18 ans : Randori',
        'ÉVALUATION — Attitude · Garde · Stabilité',
      ]
    },
    techniques:[
      { japanese:'平行立ち', romaji:'Heiko Dachi', posterKey:'heisoku-dachi', tag:'kihon',
        english:'Parallel Stance', french:'Posture parallèle',
        desc:{
          en:'Feet shoulder-width apart, parallel. The neutral training stance used for static kihon practice. Allows equal weight distribution and full focus on arm techniques.',
          fr:'Pieds écartés à la largeur des épaules, parallèles. La posture neutre utilisée pour le kihon statique. Permet une répartition égale du poids et une pleine concentration sur les techniques de bras.'
        },
        video:'https://www.youtube.com/results?search_query=kyokushin+heiko+dachi+stance' },
      { japanese:'前屈立ち', romaji:'Zenkutsu Dachi', posterKey:'zenkutsu-dachi', tag:'kihon',
        english:'Forward Stance (70–30%)', french:'Posture avancée (70–30%)',
        desc:{
          en:'70% weight on front leg, 30% on rear. The primary moving stance for ido keiko (moving basics). Long stance providing strong forward drive and stability.',
          fr:'70% du poids sur la jambe avant, 30% sur l\'arrière. La posture de déplacement principale pour l\'ido keiko. Posture longue offrant une forte poussée frontale et une bonne stabilité.'
        },
        video:'https://www.youtube.com/results?search_query=kyokushin+zenkutsu+dachi+stance' },
      { japanese:'正拳上段突き', romaji:'Seiken Jodan Tsuki', posterKey:'oi-zuki', tag:'kihon',
        english:'Upper-Level Straight Punch', french:'Coup de poing direct niveau haut',
        desc:{
          en:'Straight punch targeting the face/head level (Jodan). Delivered from the hip with full body rotation. First two knuckles make contact.',
          fr:'Coup de poing direct ciblant le visage/la tête (Jodan). Propulsé depuis la hanche avec rotation complète du corps. Les deux premières articulations font contact.'
        },
        video:'https://www.youtube.com/results?search_query=kyokushin+seiken+jodan+tsuki' },
      { japanese:'正拳中段突き', romaji:'Seiken Chudan Tsuki', posterKey:'oi-zuki', tag:'kihon',
        english:'Middle-Level Straight Punch', french:'Coup de poing direct niveau milieu',
        desc:{
          en:'Straight punch targeting the solar plexus / chest level (Chudan). The most commonly used punch in Kyokushin kumite. Delivered with a sharp hip rotation.',
          fr:'Coup de poing direct ciblant le plexus solaire / la poitrine (Chudan). Le coup de poing le plus utilisé en kumite Kyokushin. Délivré avec une rotation nette de la hanche.'
        },
        video:'https://www.youtube.com/results?search_query=kyokushin+seiken+chudan+tsuki' },
      { japanese:'前蹴り', romaji:'Mae Geri', tag:'kihon',
        english:'Front Kick (Chusoku)', french:'Coup de pied frontal (Chusoku)',
        desc:{
          en:'Linear front kick using the ball of the foot (Chusoku). Knee rises first, then snaps forward. Retract fully after impact. Practiced both stationary and in ido keiko.',
          fr:'Coup de pied frontal linéaire avec la plante du pied (Chusoku). Le genou monte d\'abord, puis fuse en avant. Rétractez complètement après l\'impact. Pratiqué statique et en ido keiko.'
        },
        video:'https://www.youtube.com/results?search_query=kyokushin+mae+geri+front+kick' },
      { japanese:'回し蹴り', romaji:'Mawashi Geri', posterKey:'mawashi-geri', tag:'kihon',
        english:'Roundhouse Kick (Haisoku) — Gedan/Chudan/Jodan', french:'Coup de pied circulaire (Haisoku) — Gedan/Chudan/Jodan',
        desc:{
          en:'Circular kick striking with the instep (Haisoku). Practiced at all three levels: Gedan (low), Chudan (body), Jodan (head). The signature Kyokushin kick.',
          fr:'Coup de pied circulaire frappant avec le cou-de-pied (Haisoku). Pratiqué aux trois niveaux : Gedan (bas), Chudan (corps), Jodan (tête). Le coup de pied emblématique du Kyokushin.'
        },
        video:'https://www.youtube.com/results?search_query=kyokushin+mawashi+geri+haisoku' },
      { japanese:'横蹴り', romaji:'Yoko Geri', posterKey:'yoko-geri-kekomi', tag:'kihon',
        english:'Side Kick (Sokuto)', french:'Coup de pied latéral (Sokuto)',
        desc:{
          en:'Side kick using the blade of the foot (Sokuto). Hip turns over, knee drives up, leg extends directly sideways. Also practiced as Yoko Keage (side snap kick).',
          fr:'Coup de pied latéral avec le tranchant du pied (Sokuto). La hanche pivote, le genou monte, la jambe s\'étend directement sur le côté. Également pratiqué en Yoko Keage.'
        },
        video:'https://www.youtube.com/results?search_query=kyokushin+yoko+geri+sokuto' },
      { japanese:'太極その一', romaji:'Taikyoku Sono Ichi', tag:'kata',
        english:'First Cause — Form 1', french:'Première Cause — Forme 1',
        desc:{
          en:'First kata of Kyokushin. 20 movements in H-pattern with low blocks and straight punches in Zenkutsu Dachi. Also practiced as Sokugi (kicking version).',
          fr:'Premier kata du Kyokushin. 20 mouvements en schéma H avec blocages bas et coups de poing en Zenkutsu Dachi. Également pratiqué en version Sokugi (coups de pied).'
        },
        video:'https://www.youtube.com/results?search_query=kyokushin+taikyoku+sono+ichi+kata' },
      { japanese:'約束一本組手', romaji:'Yakusoku Ippon Kumite', posterKey:'morote-uke', tag:'kumite',
        english:'Yakusoku Ippon Kumite (Tori–Uke)', french:'Yakusoku Ippon Kumite (Tori–Uke)',
        desc:{
          en:'Formal one-step sparring: Tori attacks with arm or leg; Uke blocks and counter-attacks with arm or leg. Builds distance, timing, and block-counter reflexes in a controlled format.',
          fr:'Sparring formel en un pas : Tori attaque avec bras ou jambe ; Uke bloque et contre-attaque avec bras ou jambe. Développe la distance, le timing et les réflexes blocage-contre dans un cadre contrôlé.'
        },
        video:'https://www.youtube.com/results?search_query=kyokushin+yakusoku+ippon+kumite' },
    ],
    kata:[
      { name:'Taikyoku Sono Ichi',
        meaning:{ en:'First Cause — Number One', fr:'Première Cause — Numéro Un' },
        desc:{
          en:'20 movements in an H-pattern. Alternates Gedan Barai (low block) and Seiken Oi Tsuki (straight punch) in Zenkutsu Dachi. The embusen teaches spatial orientation. Also learned as Sokugi (kick version).',
          fr:'20 mouvements en schéma H. Alterne Gedan Barai (blocage bas) et Seiken Oi Tsuki (coup de poing direct) en Zenkutsu Dachi. L\'embusen enseigne l\'orientation spatiale. Appris aussi en version Sokugi.'
        }
      },
      { name:'Taikyoku Sono Ni',
        meaning:{ en:'First Cause — Number Two', fr:'Première Cause — Numéro Deux' },
        desc:{
          en:'Same H-pattern as Sono Ichi, replacing low blocks with Jodan Age Uke (rising blocks). Trains the student to adapt defense to high attacks. Also practiced as Sokugi Taikyoku Sono Ni.',
          fr:'Même schéma H que Sono Ichi, remplaçant les blocages bas par Jodan Age Uke (blocages montants). Entraîne l\'adaptation de la défense aux attaques hautes. Pratiqué aussi en Sokugi.'
        }
      }
    ]
  },
  {
    id:'blue',
    name:{ en:'Orange Stripe Belt', fr:'Ceinture Orange Barrette' },
    nameJP:'橙帯', kyu:'9th Kyu',
    color:'#e07020', borderTop:'#1a5fa8',
    desc:{
      en:'Founder of KYOKUSHIN style: Sosai Masutatsu OYAMA (1923–1994). Testamentary heir: Kancho Shokei MATSUI (born 1963). At 9th Kyu the student deepens vocabulary, adds Uraken techniques, learns Kokutsu Dachi and Yoi Dachi, and chains two-technique combinations.',
      fr:'Fondateur du style KYOKUSHIN : Sosai Masutatsu OYAMA (1923–1994). Héritier testamentaire : Kancho Shokei MATSUI (né en 1963). Au 9e Kyu, l\'élève approfondit le vocabulaire, ajoute les techniques Uraken, apprend Kokutsu Dachi et Yoi Dachi, et enchaîne des combinaisons de 2 techniques.'
    },
    examRequirements:{
      en:[
        'VOCABULARY — Sosai (Founder) · Kancho (Director) · Anza (seated cross-legged) · Seiza (seated on heels)',
        'VOCABULARY — Oi Tsuki (lunge punch) · Gyaku Tsuki (reverse punch) · Uchi (attack) · Uraken (back-fist)',
        'VOCABULARY — Maeni (forward) · Sagari (backward) · Mawatte (turn) · Migi (right) · Hidari (left)',
        'VOCABULARY — Count 1–10 in Japanese',
        'TACHIKATA — Kokutsu Dachi (30/70%) · Yoi Dachi (50/50%)',
        'KIHON — Uraken (static, Heiko Dachi): Jodan Yoko Uchi · Ganmen Uchi · Sayu Uchi · Hizo Uchi · Oroshi Uchi · Mawashi Uchi',
        'IDO KEIKO (Zenkutsu Dachi) — Uchimawashi Geri (Haisoku) · Sotomawashi Geri (Teisoku) · Ushiro Geri (Chusoku/Kakato) Jodan/Chudan/Gedan',
        'IDO KEIKO (Kokutsu Dachi) — Seiken Oi Tsuki or Gyaku Tsuki + Uke + Geri',
        'IDO KEIKO — 2-technique chains (Zenkutsu Dachi): Jodan Oi Tsuki → Chudan Gyaku Tsuki · Chudan Mae Geri → Jodan Mawashi Geri (same foot) · Jodan Uke → Gedan Barai (same arm)',
        'KATA — Taikyoku Sono Ichi, Ni, San · Sokugi Taikyoku Sono Ichi, Ni, San',
        'KUMITE — Yakusoku Ippon Kumite (Tori–Uke): block arm or leg, counter with arm or leg',
        'KUMITE — 18–40 yrs: 3 × 1 min · +40 yrs / females under 18: Randori',
        'EVALUATION — Attitude · Guard · Stability',
      ],
      fr:[
        'VOCABULAIRE — Sosai (Fondateur) · Kancho (Directeur) · Anza (assis en tailleur) · Seiza (assis sur les talons)',
        'VOCABULAIRE — Oi Tsuki (coup en avançant) · Gyaku Tsuki (coup opposé) · Uchi (attaque) · Uraken (dos du poing)',
        'VOCABULAIRE — Maeni (en avançant) · Sagari (en reculant) · Mawatte (tourner) · Migi (droite) · Hidari (gauche)',
        'VOCABULAIRE — Compter de 1 à 10 en japonais',
        'TACHIKATA — Kokutsu Dachi (30/70%) · Yoi Dachi (50/50%)',
        'KIHON — Uraken (statique, Heiko Dachi) : Jodan Yoko Uchi · Ganmen Uchi · Sayu Uchi · Hizo Uchi · Oroshi Uchi · Mawashi Uchi',
        'IDO KEIKO (Zenkutsu Dachi) — Uchimawashi Geri (Haisoku) · Sotomawashi Geri (Teisoku) · Ushiro Geri (Chusoku/Kakato) Jodan/Chudan/Gedan',
        'IDO KEIKO (Kokutsu Dachi) — Seiken Oi Tsuki ou Gyaku Tsuki + Uke + Geri',
        'IDO KEIKO — Enchaînements 2 techniques (Zenkutsu Dachi) : Jodan Oi Tsuki → Chudan Gyaku Tsuki · Chudan Mae Geri → Jodan Mawashi Geri (même pied) · Jodan Uke → Gedan Barai (même bras)',
        'KATA — Taikyoku Sono Ichi, Ni, San · Sokugi Taikyoku Sono Ichi, Ni, San',
        'KUMITE — Yakusoku Ippon Kumite (Tori–Uke) : bloquer bras ou jambe, contre-attaquer bras ou jambe',
        'KUMITE — 18–40 ans : 3 × 1 min · +40 ans / féminines –18 ans : Randori',
        'ÉVALUATION — Attitude · Garde · Stabilité',
      ]
    },
    techniques:[
      { japanese:'後屈立ち', romaji:'Kokutsu Dachi', posterKey:'kokutsu-dachi', tag:'kihon',
        english:'Back Stance (30–70%)', french:'Posture arrière (30–70%)',
        desc:{
          en:'30% weight on front leg, 70% on rear. Used for defensive techniques and knife-hand blocks. Allows rapid withdrawal and counter-attack.',
          fr:'30% du poids sur la jambe avant, 70% sur l\'arrière. Utilisée pour les techniques défensives et les blocages tranchants. Permet un retrait rapide et une contre-attaque.'
        },
        video:'https://www.youtube.com/results?search_query=kyokushin+kokutsu+dachi+back+stance' },
      { japanese:'用意立ち', romaji:'Yoi Dachi', posterKey:'heisoku-dachi', tag:'kihon',
        english:'Ready Stance (50–50%)', french:'Posture prête (50–50%)',
        desc:{
          en:'Equal weight on both legs (50–50%). A neutral fighting stance between Zenkutsu and Kokutsu. Provides balance between offense and defense.',
          fr:'Poids égal sur les deux jambes (50–50%). Une posture de combat neutre entre Zenkutsu et Kokutsu. Offre un équilibre entre attaque et défense.'
        },
        video:'https://www.youtube.com/results?search_query=kyokushin+yoi+dachi+stance' },
      { japanese:'裏拳上段横打ち', romaji:'Uraken Jodan Yoko Uchi', posterKey:'uraken-uchi', tag:'kihon',
        english:'Back-Fist Upper-Level Side Strike', french:'Frappe latérale Uraken niveau haut',
        desc:{
          en:'Strike using the back of the fist (Uraken) horizontally to the head level. Delivered from a chamber position with a snapping elbow action. Fast and deceptive.',
          fr:'Frappe avec le dos du poing (Uraken) horizontalement au niveau de la tête. Délivrée depuis une position de chambre avec un mouvement de fouet du coude. Rapide et trompeuse.'
        },
        video:'https://www.youtube.com/results?search_query=kyokushin+uraken+jodan+yoko+uchi' },
      { japanese:'裏拳顔面打ち', romaji:'Uraken Ganmen Uchi', posterKey:'uraken-uchi', tag:'kihon',
        english:'Back-Fist Face Strike', french:'Frappe Uraken au visage',
        desc:{
          en:'Direct back-fist strike to the face, delivered in a straight line. Uses the snap of the wrist for acceleration. Effective as a quick counter from close range.',
          fr:'Frappe directe dos-du-poing au visage, délivrée en ligne droite. Utilise le claquement du poignet pour l\'accélération. Efficace comme contre rapide à courte portée.'
        },
        video:'https://www.youtube.com/results?search_query=kyokushin+uraken+ganmen+uchi' },
      { japanese:'内回し蹴り', romaji:'Uchimawashi Geri', posterKey:'yoko-geri-keage', tag:'kihon',
        english:'Inside Roundhouse (Haisoku) — Mawashi Uchi Keage', french:'Circulaire intérieur (Haisoku) — Mawashi Uchi Keage',
        desc:{
          en:'Kick sweeping inward in a circular arc (inside-out). Also called Mawashi Uchi Keage in Japanese terminology. Strikes with the instep. Targets face or ribs.',
          fr:'Coup de pied balayant vers l\'intérieur en arc circulaire (dedans-dehors). Aussi appelé Mawashi Uchi Keage. Frappe avec le cou-de-pied. Cible le visage ou les côtes.'
        },
        video:'https://www.youtube.com/results?search_query=kyokushin+uchimawashi+geri' },
      { japanese:'後ろ蹴り', romaji:'Ushiro Geri', posterKey:'ushiro-geri', tag:'kihon',
        english:'Back Kick (Chusoku/Kakato) — all levels', french:'Coup de pied arrière (Chusoku/Kakato) — tous niveaux',
        desc:{
          en:'Rear kick striking with ball of foot or heel. Practiced at Jodan, Chudan, and Gedan levels in ido keiko. The pivot and heel drive are critical.',
          fr:'Coup de pied arrière frappant avec la plante ou le talon. Pratiqué aux niveaux Jodan, Chudan et Gedan en ido keiko. Le pivot et la poussée du talon sont essentiels.'
        },
        video:'https://www.youtube.com/results?search_query=kyokushin+ushiro+geri+all+levels' },
      { japanese:'太極その三', romaji:'Taikyoku Sono San', posterKey:'oi-zuki', tag:'kata',
        english:'First Cause — Form 3', french:'Première Cause — Forme 3',
        desc:{
          en:'Completes the Taikyoku trilogy. Introduces middle inside block (Uchi Uke). Same H-pattern. Now the student references all three defense levels in one framework. Also learned as Sokugi.',
          fr:'Complète la trilogie Taikyoku. Introduit le blocage médian intérieur (Uchi Uke). Même schéma H. L\'élève référence désormais les trois niveaux de défense dans un même cadre. Aussi en version Sokugi.'
        },
        video:'https://www.youtube.com/results?search_query=kyokushin+taikyoku+sono+san+kata' },
    ],
    kata:[
      { name:'Taikyoku Sono San',
        meaning:{ en:'First Cause — Number Three', fr:'Première Cause — Numéro Trois' },
        desc:{
          en:'Completes the Taikyoku trilogy with middle inside block (Uchi Uke). All three Taikyoku kata are also required in their Sokugi (kicking) versions at this grade.',
          fr:'Complète la trilogie Taikyoku avec le blocage médian intérieur (Uchi Uke). Les trois kata Taikyoku sont également exigés en version Sokugi (coups de pied) à ce grade.'
        }
      }
    ]
  },
  {
    id:'yellow',
    name:{ en:'Blue Stripe Belt', fr:'Ceinture Bleue Barrette' },
    nameJP:'青帯', kyu:'7th Kyu',
    color:'#1a5fa8', borderTop:'#60a0e0',
    desc:{
      en:'At 7th Kyu the student learns new vocabulary (Jiyu Kumite, Mogorei, Dan/Kyu, Sensei/Shihan), masters three new stances, and trains advanced Ido Keiko sequences in Kokutsu, Zenkutsu, and Sanchin Dachi including combat-guard combinations.',
      fr:'Au 7e Kyu, l\'élève apprend de nouveaux termes (Jiyu Kumite, Mogorei, Dan/Kyu, Sensei/Shihan), maîtrise trois nouvelles postures et s\'entraîne à des séquences avancées d\'Ido Keiko en Kokutsu, Zenkutsu et Sanchin Dachi incluant des combinaisons en garde de combat.'
    },
    examRequirements:{
      en:[
        'VOCABULARY — Jiyu Kumite (free sparring) · Mogorei (stop command) · Dan / Kyu (grade system) · Sensei / Shihan (instructor titles)',
        'KIHON — Tobi Mae Geri (jumping front kick) · Tobi Mawashi Geri (jumping roundhouse)',
        'KATA — Pinan Sono San, Yon, Go · Gekisai Dai',
        'KUMITE — Full contact: 2 × 1 min',
        'TAMESHIWARI — 3 boards (hand) · 3 boards (foot)',
        'Teach a basic technique to a junior belt',
      ],
      fr:[
        'VOCABULAIRE — Jiyu Kumite (combat libre) · Mogorei (commande d\'arrêt) · Dan / Kyu (système de grades) · Sensei / Shihan (titres d\'instructeurs)',
        'KIHON — Tobi Mae Geri (coup de pied frontal sauté) · Tobi Mawashi Geri (circulaire sauté)',
        'KATA — Pinan Sono San, Yon, Go · Gekisai Dai',
        'KUMITE — Contact complet : 2 × 1 min',
        'TAMESHIWARI — 3 planches (main) · 3 planches (pied)',
        'Enseigner une technique de base à une ceinture inférieure',
      ]
    },
    techniques:[
      { japanese:'飛び前蹴り', romaji:'Tobi Mae Geri', tag:'kihon',
        english:'Jumping Front Kick', french:'Coup de pied frontal sauté',
        desc:{
          en:'An airborne front kick. The lead leg launches upward for height while the rear leg extends at the apex of the jump. Requires strong core and precise timing.',
          fr:'Un coup de pied frontal en l\'air. La jambe avant se propulse vers le haut pour la hauteur tandis que la jambe arrière s\'étend à l\'apogée du saut. Nécessite un gainage fort et un timing précis.'
        },
        video:'https://www.youtube.com/results?search_query=kyokushin+tobi+mae+geri+jumping+front+kick' },
      { japanese:'撃砕大', romaji:'Gekisai Dai', tag:'kata',
        english:'Attack & Smash — Large', french:'Attaque et Destruction — Grand',
        desc:{
          en:'A Kyokushin kata of Okinawan origin. Features powerful low sweeping blocks, hammer fist strikes, and dynamic footwork. More combative than the Pinan series.',
          fr:'Un kata Kyokushin d\'origine okinawanaise. Comprend de puissants blocages balayants bas, des frappes de poing marteau et des jeux de pieds dynamiques. Plus combatif que la série Pinan.'
        },
        video:'https://www.youtube.com/results?search_query=kyokushin+gekisai+dai+kata' },
      { japanese:'試し割り', romaji:'Tameshiwari', tag:'kihon-waza',
        english:'Breaking Test', french:'Test de cassage',
        desc:{
          en:"Breaking of boards, tiles, or bricks to demonstrate the power and focus of technique. Proves that body mechanics, focus (kime), and breath are correct.",
          fr:"Cassage de planches, tuiles ou briques pour démontrer la puissance et la concentration de la technique. Prouve que la mécanique corporelle, la concentration (kime) et la respiration sont correctes."
        },
        video:'https://www.youtube.com/results?search_query=kyokushin+tameshiwari+board+breaking' },
    ],
    kata:[
      { name:'Pinan Sono San',
        meaning:{ en:'Peaceful Mind — Number Three', fr:'Esprit Serein — Numéro Trois' },
        desc:{
          en:'Introduces open-hand techniques, a jump, and more complex combinations. Marks a significant increase in kata complexity.',
          fr:'Introduit les techniques à main ouverte, un saut et des combinaisons plus complexes. Marque une augmentation significative de la complexité des kata.'
        }
      },
      { name:'Pinan Sono Yon',
        meaning:{ en:'Peaceful Mind — Number Four', fr:'Esprit Serein — Numéro Quatre' },
        desc:{
          en:'Features spinning techniques and a double block combination. The longest of the Pinan series. Tests memory and body coordination.',
          fr:'Comprend des techniques tournantes et une combinaison de double blocage. Le plus long de la série Pinan. Teste la mémoire et la coordination corporelle.'
        }
      },
      { name:'Pinan Sono Go',
        meaning:{ en:'Peaceful Mind — Number Five', fr:'Esprit Serein — Numéro Cinq' },
        desc:{
          en:'The most advanced Pinan. Features a jump, multiple spinning techniques, and nage (throw) application concepts. Completes the Pinan series.',
          fr:'Le Pinan le plus avancé. Comprend un saut, plusieurs techniques tournantes et des concepts de projections (nage). Complète la série Pinan.'
        }
      },
      { name:'Gekisai Dai',
        meaning:{ en:'Attack and Smash — Large', fr:'Attaque et Destruction — Grand' },
        desc:{
          en:'Okinawan kata adapted by Kyokushin. Strong, grounded movements with hammer fists and sweeping blocks. Bridges the Pinan and advanced kata series.',
          fr:'Kata okinawanais adapté par le Kyokushin. Mouvements forts et ancrés avec poings marteaux et blocages balayants. Fait le lien entre la série Pinan et les kata avancés.'
        }
      }
    ]
  },
  {
    id:'green',
    name:{ en:'Yellow Belt', fr:'Ceinture Jaune' },
    nameJP:'黄帯', kyu:'6th Kyu',
    color:'#c8a010', borderTop:'#e8c020',
    desc:{
      en:'At 6th Kyu the student masters elbow techniques in Kiba Dachi, learns new Ido Keiko sequences across four stances, and deepens combat-guard training. New vocabulary covers Hiji Uchi, Tameshiwari, Kamae, and Kyuju-Do.',
      fr:'Au 6e Kyu, l\'élève maîtrise les techniques de coude en Kiba Dachi, apprend de nouvelles séquences d\'Ido Keiko dans quatre postures et approfondit l\'entraînement en garde de combat. Nouveau vocabulaire : Hiji Uchi, Tameshiwari, Kamae et Kyuju-Do.'
    },
    examRequirements:{
      en:[
        'VOCABULARY — Hiji Uchi = Hiji Ate = Empi Uchi (elbow strike) · Kamae / Kamae-Te (guard / assume position)',
        'VOCABULARY — Kumite No Kamae = Kumite Dachi · Yonju Go-Do (45°) · Kyuju-Do (90°) · Hidari Kumite No Kamae · Tameshiwari (breaking)',
        'TACHIKATA — Han Kiba Dachi (Mae/Ushiro Kosa)',
        'KIHON — Hiji Uchi (static, Kiba Dachi): Jodan/Chudan/Mae Jodan Hiji Uchi · Jodan/Chudan Hiji Age Uchi · Mae Chudan Hiji Uchi · Hiji Ushiro Uchi · Hiji Oroshi Uchi',
        'IDO KEIKO (Zenkutsu Dachi) — Uchimawashi Geri · Oroshi Uchi Kakato Geri · Oroshi Soto Kakato Geri',
        'IDO KEIKO (Kokutsu Dachi, front leg) — Mae Geri · Yoko Geri · Shuto Mawashi Uke (both Kyokushin forms) + Gyaku Tsuki',
        'IDO KEIKO (Kiba Dachi, 45° → Zenkutsu) — basic blocks + Gyaku Tsuki',
        'IDO KEIKO (Han Kiba Dachi, 90°) — Mawashi Geri · Kaka Geri (Kakato) Jodan · Yoko Geri (Sokuto) Jodan',
        'IDO KEIKO (Sanchin Dachi) — blocks + Chudan Gyaku Tsuki · Seiken Gyaku Tate Tsuki Jodan/Chudan/Gedan · Seiken Morote Tsuki',
        'KATA — Pinan Sono San (+ 1–2 Bunkai) · Yantsu',
        'KUMITE — 18–40 yrs: 5 × 1 min · +40 yrs / females under 18: Randori',
        'EVALUATION — Attitude · Guard · Stability · Kiai · Determination · Speed · Power · Breath · Footwork · Block/counter opportunity',
      ],
      fr:[
        'VOCABULAIRE — Hiji Uchi = Hiji Ate = Empi Uchi (frappe de coude) · Kamae / Kamae-Te (garde / prendre la position)',
        'VOCABULAIRE — Kumite No Kamae = Kumite Dachi · Yonju Go-Do (45°) · Kyuju-Do (90°) · Hidari Kumite No Kamae · Tameshiwari (la casse)',
        'TACHIKATA — Han Kiba Dachi (Mae/Ushiro Kosa)',
        'KIHON — Hiji Uchi (statique, Kiba Dachi) : Jodan/Chudan/Mae Jodan Hiji Uchi · Jodan/Chudan Hiji Age Uchi · Mae Chudan Hiji Uchi · Hiji Ushiro Uchi · Hiji Oroshi Uchi',
        'IDO KEIKO (Zenkutsu Dachi) — Uchimawashi Geri · Oroshi Uchi Kakato Geri · Oroshi Soto Kakato Geri',
        'IDO KEIKO (Kokutsu Dachi, jambe avant) — Mae Geri · Yoko Geri · Shuto Mawashi Uke (les 2 formes Kyokushin) + Gyaku Tsuki',
        'IDO KEIKO (Kiba Dachi, 45° → Zenkutsu) — blocages de base + Gyaku Tsuki',
        'IDO KEIKO (Han Kiba Dachi, 90°) — Mawashi Geri · Kaka Geri (Kakato) Jodan · Yoko Geri (Sokuto) Jodan',
        'IDO KEIKO (Sanchin Dachi) — blocages + Chudan Gyaku Tsuki · Seiken Gyaku Tate Tsuki Jodan/Chudan/Gedan · Seiken Morote Tsuki',
        'KATA — Pinan Sono San (+ 1–2 Bunkai) · Yantsu',
        'KUMITE — 18–40 ans : 5 × 1 min · +40 ans / féminines –18 ans : Randori',
        'ÉVALUATION — Attitude · Garde · Stabilité · Kiai · Détermination · Vitesse · Puissance · Respiration · Déplacements · Opportunité blocages/contre-attaques',
      ]
    },
    techniques:[
      { japanese:'安三', romaji:'Yantsu', posterKey:'morote-uke', tag:'kata',
        english:'Yantsu Kata', french:'Kata Yantsu',
        desc:{
          en:'A Chinese-derived kata meaning "to keep pure." Features low stances, powerful sweeping techniques, and characteristic Kyokushin circular movements.',
          fr:'Un kata d\'origine chinoise signifiant "rester pur". Comprend des postures basses, de puissantes techniques de balayage et les mouvements circulaires caractéristiques du Kyokushin.'
        },
        video:'https://www.youtube.com/results?search_query=kyokushin+yantsu+kata' },
      { japanese:'月の型', romaji:'Tsuki no Kata', posterKey:'gyaku-zuki', tag:'kata',
        english:'Moon Kata', french:'Kata de la Lune',
        desc:{
          en:'Focused entirely on punching. Develops consistent punching power, hip rotation, and kime. Shorter but intensely focused.',
          fr:'Entièrement axé sur les coups de poing. Développe la puissance de frappe constante, la rotation des hanches et le kime. Plus court mais intensément concentré.'
        },
        video:'https://www.youtube.com/results?search_query=kyokushin+tsuki+no+kata' },
      { japanese:'観空', romaji:'Kanku', posterKey:'age-uke', tag:'kata',
        english:'Viewing the Sky', french:'Contempler le Ciel',
        desc:{
          en:'One of the longest and most important kata in Kyokushin. 65 movements including a dramatic opening, jumps, sweeps, and grappling applications.',
          fr:'L\'un des kata les plus longs et importants du Kyokushin. 65 mouvements incluant une ouverture dramatique, des sauts, des balayages et des applications de lutte.'
        },
        video:'https://www.youtube.com/results?search_query=kyokushin+kanku+kata' },
      { japanese:'三戦', romaji:'Sanchin', tag:'kata',
        english:'Three Battles', french:'Trois Batailles',
        desc:{
          en:'The kata of internal power. Three battles: body, mind, and technique. Performed slowly with maximal tension and breathing. Instructor tests body tension by striking.',
          fr:'Le kata de la puissance interne. Trois batailles : corps, esprit et technique. Exécuté lentement avec une tension maximale et une respiration contrôlée. L\'instructeur teste la tension corporelle en frappant.'
        },
        video:'https://www.youtube.com/results?search_query=kyokushin+sanchin+kata' },
    ],
    kata:[
      { name:'Pinan Sono San',
        meaning:{ en:'Peaceful Mind — Number Three', fr:'Esprit Serein — Numéro Trois' },
        desc:{
          en:'Introduces open-hand techniques and spinning movements. At 6th Kyu, 1–2 Bunkai applications must be demonstrated alongside the kata.',
          fr:'Introduit les techniques à main ouverte et les mouvements tournants. Au 6e Kyu, 1 à 2 Bunkai doivent être démontrés avec le kata.'
        }
      },
      { name:'Yantsu',
        meaning:{ en:'To Keep Pure (Chinese origin)', fr:'Rester Pur (origine chinoise)' },
        desc:{
          en:'A Chinese-derived kata meaning "to keep pure." Features low stances, powerful sweeping techniques, and Kyokushin circular movements. One of the defining katas of the style.',
          fr:'Kata d\'origine chinoise signifiant "rester pur". Comprend des postures basses, de puissantes techniques de balayage et les mouvements circulaires caractéristiques du Kyokushin.'
        }
      }
    ]
  },
  {
    id:'brown',
    name:{ en:'Yellow Stripe Belt', fr:'Ceinture Jaune Barrette' },
    nameJP:'黄帯', kyu:'5th Kyu',
    color:'#c8a010', borderTop:'#6b3a1f',
    desc:{
      en:'At 5th Kyu new vocabulary covers low kicks, Nukite, Tate Tsuki, Ma-Ai and more. New stances Neko Ashi Dachi, Kake Ashi Dachi, and Tsuruashi Dachi are introduced. Yakusoku Sanbon Kumite and Tameshiwari (1 board with Seiken) are now required.',
      fr:'Au 5e Kyu, le nouveau vocabulaire couvre les coups de pied bas, Nukite, Tate Tsuki, Ma-Aï et plus encore. Les nouvelles postures Neko Ashi Dachi, Kake Ashi Dachi et Tsuruashi Dachi sont introduites. Le Yakusoku Sanbon Kumite et le Tameshiwari (1 planche au Seiken) sont exigés.'
    },
    examRequirements:{
      en:[
        'VOCABULARY — Migi Ashi Mae · Hidari Ashi Ushiro · Low Kick = Gedan Mawashi Geri · Jyuji (cross) · Hizo (spleen)',
        'VOCABULARY — Ma-Ai (distance/timing) · Tettsui (hammer fist) · Jun Tsuki · Tate Tsuki · Nukite (Nihon / Yonhon) · Sakutsu',
        'TACHIKATA — Neko Ashi Dachi · Kake Dachi (Kake Ashi Dachi) · Tsuruashi Dachi',
        'IDO KEIKO (Kokutsu Dachi) — Tettsui Oroshi Ganmen Uchi · Tettsui Komi · Tettsui Hizo Uchi',
        'IDO KEIKO (Zenkutsu Dachi) — Juji Uke Jodan & Gedan (Seiken and Shuto) + Morote Tsuki',
        'IDO KEIKO (Kokutsu Dachi, front leg — 2-kick chains) — Mae Geri → Mawashi Geri · Mawashi Geri → Kake Geri · Kin Geri → Jodan Uchi Haisoku Geri',
        'IDO KEIKO (Sanchin Dachi) — Kin Geri · Seiken Gedan Barai (3 forms) · Kansetsu Geri (45°) · Mawashi Uke · Seiken Morote Tsuki with Ibuki',
        'IDO KEIKO (Neko Ashi Dachi) — Chudan/Jodan Mae Hiji Uchi · Chudan/Jodan Hiji Sayu Uchi',
        'IDO KEIKO (Kiba Dachi, 90°) — Jun Tsuki Jodan/Chudan/Gedan · Tettsui Yoko Uchi Jodan/Chudan/Gedan · Jodan/Chudan Haishu (Uchi & Uke)',
        'KATA — Pinan Sono Yon (+ 1–2 Bunkai) · Tsuki No Kata',
        'KUMITE — Yakusoku Sanbon Kumite (Tori–Uke): 3 blocks on same attack, varied counters combining arms and legs',
        'KUMITE — 18–40 yrs: 6 × 1 min · Tameshiwari: 1 board (Seiken) · +40 yrs / females under 18: Randori',
        'EVALUATION — Attitude · Guard · Stability · Kiai · Kime · Determination · Speed · Power · Breath · Endurance · Ma-Ai · Block/counter opportunity',
      ],
      fr:[
        'VOCABULAIRE — Migi Ashi Mae · Hidari Ashi Ushiro · Low Kick = Gedan Mawashi Geri · Jyuji (croisé) · Hizo (rate)',
        'VOCABULAIRE — Ma-Aï (distance/timing) · Tettsui (poing marteau) · Jun Tsuki · Tate Tsuki · Nukite (Nihon / Yonhon) · Sakutsu',
        'TACHIKATA — Neko Ashi Dachi · Kake Dachi (Kake Ashi Dachi) · Tsuruashi Dachi',
        'IDO KEIKO (Kokutsu Dachi) — Tettsui Oroshi Ganmen Uchi · Tettsui Komi · Tettsui Hizo Uchi',
        'IDO KEIKO (Zenkutsu Dachi) — Juji Uke Jodan & Gedan (Seiken et Shuto) + Morote Tsuki',
        'IDO KEIKO (Kokutsu Dachi, jambe avant — 2 coups de pied enchaînés) — Mae Geri → Mawashi Geri · Mawashi Geri → Kake Geri · Kin Geri → Jodan Uchi Haisoku Geri',
        'IDO KEIKO (Sanchin Dachi) — Kin Geri · Seiken Gedan Barai (3 formes) · Kansetsu Geri (45°) · Mawashi Uke · Seiken Morote Tsuki avec Ibuki',
        'IDO KEIKO (Neko Ashi Dachi) — Chudan/Jodan Mae Hiji Uchi · Chudan/Jodan Hiji Sayu Uchi',
        'IDO KEIKO (Kiba Dachi, 90°) — Jun Tsuki Jodan/Chudan/Gedan · Tettsui Yoko Uchi Jodan/Chudan/Gedan · Jodan/Chudan Haishu (Uchi & Uke)',
        'KATA — Pinan Sono Yon (+ 1–2 Bunkai) · Tsuki No Kata',
        'KUMITE — Yakusoku Sanbon Kumite (Tori–Uke) : 3 blocages sur même attaque, contre-attaques variées associant bras et jambes',
        'KUMITE — 18–40 ans : 6 × 1 min · Tameshiwari : 1 planche (Seiken) · +40 ans / féminines –18 ans : Randori',
        'ÉVALUATION — Attitude · Garde · Stabilité · Kiai · Kime · Détermination · Vitesse · Puissance · Respiration · Endurance · Ma-Aï · Opportunité blocages/contre-attaques',
      ]
    },
    techniques:[
      { japanese:'猫足立ち', romaji:'Neko Ashi Dachi', tag:'kihon', posterKey:'neko-ashi-dachi',
        english:'Cat Stance', french:'Posture du chat',
        desc:{
          en:'90% weight on rear leg, front foot lightly touching the floor on the ball. Highly mobile and deceptive. Used for front leg kicks and elbow strikes in Neko Ashi Dachi Ido Keiko at 5th Kyu.',
          fr:'90% du poids sur la jambe arrière, le pied avant touche légèrement le sol sur la plante. Très mobile et trompeuse. Utilisée pour les coups de pied de la jambe avant et les coups de coude en Ido Keiko Neko Ashi Dachi au 5e Kyu.'
        },
        video:'https://www.youtube.com/results?search_query=kyokushin+neko+ashi+dachi+cat+stance' },
      { japanese:'鉄槌打ち', romaji:'Tettsui Uchi', tag:'kihon', posterKey:'tettsui-uchi',
        english:'Hammer Fist Strike', french:'Frappe marteau',
        desc:{
          en:'Strike using the bottom of the fist like a hammer. At 5th Kyu practiced in Kokutsu Dachi: Oroshi Ganmen Uchi (dropping face strike), Komi (compressing inward), Hizo Uchi (spleen strike). Devastating at close range.',
          fr:'Frappe avec le bas du poing comme un marteau. Au 5e Kyu pratiqué en Kokutsu Dachi : Oroshi Ganmen Uchi (frappe descendante visage), Komi (compressant vers l\'intérieur), Hizo Uchi (frappe rate). Dévastateur à courte portée.'
        },
        video:'https://www.youtube.com/results?search_query=kyokushin+tettsui+uchi+hammer+fist' },
      { japanese:'十字受け', romaji:'Juji Uke', tag:'kihon', posterKey:'juji-uke',
        english:'X-Block (Seiken and Shuto)', french:'Blocage en X (Seiken et Shuto)',
        desc:{
          en:'Both forearms cross to form an X and intercept the attack simultaneously — upper (jodan) or lower (gedan). Practiced with both closed fist (Seiken) and knife hand (Shuto) versions. Followed by Morote Tsuki.',
          fr:'Les deux avant-bras se croisent en X pour intercepter l\'attaque simultanément — haut (jodan) ou bas (gedan). Pratiqué avec poing fermé (Seiken) et main tranchante (Shuto). Suivi de Morote Tsuki.'
        },
        video:'https://www.youtube.com/results?search_query=kyokushin+juji+uke+x+block' },
      { japanese:'征遠鎮', romaji:'Seienchin', tag:'kata',
        english:'Storm in the Calm', french:'Tempête dans le Calme',
        desc:{
          en:'One of the most important advanced kata. Slow and fast sections teach explosive power from stillness. Grappling and breaking concepts throughout.',
          fr:'L\'un des kata avancés les plus importants. Les sections lentes et rapides enseignent la puissance explosive depuis l\'immobilité. Concepts de lutte et de cassage tout au long.'
        },
        video:'https://www.youtube.com/results?search_query=kyokushin+seienchin+kata' },
      { japanese:'我流', romaji:'Garyu', tag:'kata',
        english:'Reclining Dragon', french:'Dragon Couché',
        desc:{
          en:"Created by Sosai Mas Oyama himself. Unique to Kyokushin. Features powerful, direct techniques reflecting Oyama's fighting philosophy.",
          fr:"Créé par Sosai Mas Oyama lui-même. Unique au Kyokushin. Comprend des techniques puissantes et directes reflétant la philosophie de combat d'Oyama."
        },
        video:'https://www.youtube.com/results?search_query=kyokushin+garyu+kata+mas+oyama' },
      { japanese:'十本組手', romaji:'Ju Hon Kumite', tag:'kumite',
        english:'Ten-Man Kumite', french:'Kumite à dix adversaires',
        desc:{
          en:'Face ten fresh opponents in succession. Each bout is 2 minutes. Mental fortitude, technique under exhaustion, and fighting spirit are all evaluated.',
          fr:'Affronter dix adversaires frais successivement. Chaque combat dure 2 minutes. La force mentale, la technique sous l\'épuisement et l\'esprit combatif sont tous évalués.'
        },
        video:'https://www.youtube.com/results?search_query=kyokushin+10+man+kumite+brown+belt' },
    ],
    kata:[
      { name:'Pinan Sono Yon',
        meaning:{ en:'Peaceful Mind — Number Four', fr:'Esprit Serein — Numéro Quatre' },
        desc:{
          en:'Features spinning techniques and a double-block combination. At 5th Kyu, 1–2 Bunkai must be demonstrated. The longest of the Pinan series — tests memory, coordination, and rhythm.',
          fr:'Comprend des techniques tournantes et une combinaison de double blocage. Au 5e Kyu, 1 à 2 Bunkai doivent être démontrés. Le plus long de la série Pinan — teste la mémoire, la coordination et le rythme.'
        }
      },
      { name:'Tsuki No Kata',
        meaning:{ en:'Moon / Punching Form', fr:'Forme de la Lune / des Coups de Poing' },
        desc:{
          en:'Focused entirely on punching sequences. Develops consistency, hip rotation, and kime. Short but intensely focused — proves that one perfect technique beats many poor ones.',
          fr:'Entièrement axé sur les enchaînements de coups de poing. Développe la constance, la rotation des hanches et le kime. Court mais intensément concentré.'
        }
      }
    ]
  },
  {
    id:'brown1',
    name:{ en:'Green Belt', fr:'Ceinture Verte' },
    nameJP:'緑帯', kyu:'4th Kyu',
    color:'#2a7a3a', borderTop:'#4ab05a',
    desc:{
      en:'At 4th Kyu new vocabulary covers Teisoku, Shotei, Sokuto, Koken, Haisoku, Osae Uke, Shiai, Kaiten, and Kata en Ura. New stances Moroashi Dachi and Shiko Dachi. Kaiten Ido (rotating moving practice) and physical fitness test are introduced.',
      fr:'Au 4e Kyu, nouveau vocabulaire : Teisoku, Shotei, Sokuto, Koken, Haisoku, Osae Uke, Shiai, Kaiten et Kata en Ura. Nouvelles postures Moroashi Dachi et Shiko Dachi. Le Kaiten Ido (déplacements en rotation) et l\'épreuve physique sont introduits.'
    },
    examRequirements:{
      en:[
        'VOCABULARY — Teisoku · Chusoku · Haisoku · Sokuto · Shotei · Koken · Haishu (striking surfaces)',
        'VOCABULARY — Yakusoku (prearranged) · Kaiten (rotation) · Kaiten Ido · Kata en Ura (mirror/spinning version)',
        'VOCABULARY — Osae Uke · Shiai (competition) · Jiyu Kumite (free sparring)',
        'TACHIKATA — Moroashi Dachi · Shiko Dachi',
        'IDO KEIKO (Kokutsu Dachi) — Shotei Uchi Jodan/Chudan/Gedan · Shotei Uke Jodan/Chudan/Gedan',
        'IDO KEIKO (Sanchin Dachi) — Mawashi Uchi Uke',
        'IDO KEIKO (Shiko Dachi) — Mawashi Gedan Barai',
        'KAITEN IDO (Zenkutsu Dachi — Kaiten maeni & sagari) — basic Tsuki · basic Uke · basic Geri',
        'KAITEN IDO (Kokutsu Dachi — Kaiten maeni & sagari) — basic Tsuki · basic Uke · basic Geri',
        'KUMITE NO KAMAE — 2-kick chains — Uchi Mawashi Geri + Yoko Geri · Soto Mawashi Geri + Mae Geri · Uchi Mawashi Geri + Oroshi Soto Kakato Geri · Soto Mawashi Geri + Oroshi Uchi Kakato Geri',
        'KATA — Pinan Sono Go (+ 1–2 Bunkai) · Gekisai Sono Ichi · Taikyoku en Ura Sono Ichi & Ni',
        'KUMITE — Yakusoku Ippon Kumite (Tori–Uke): arm & leg attacks · Physical test (push-ups, sit-ups)',
        'KUMITE — 18–40 yrs: 7 × 1 min · Tameshiwari: Seiken, Geri etc. · +40 yrs: Randori',
        'EVALUATION — Attitude · Guard · Stability · Footwork · Kiai · Kime · Determination · Speed · Power · Breath · Endurance · Ma-Ai · Block/counter opportunity',
      ],
      fr:[
        'VOCABULAIRE — Teisoku · Chusoku · Haisoku · Sokuto · Shotei · Koken · Haishu (surfaces de frappe)',
        'VOCABULAIRE — Yakusoku (prédéfini) · Kaiten (rotation) · Kaiten Ido · Kata en Ura (version miroir/tournante)',
        'VOCABULAIRE — Osae Uke · Shiai (compétition) · Jiyu Kumite (combat libre)',
        'TACHIKATA — Moroashi Dachi · Shiko Dachi',
        'IDO KEIKO (Kokutsu Dachi) — Shotei Uchi Jodan/Chudan/Gedan · Shotei Uke Jodan/Chudan/Gedan',
        'IDO KEIKO (Sanchin Dachi) — Mawashi Uchi Uke',
        'IDO KEIKO (Shiko Dachi) — Mawashi Gedan Barai',
        'KAITEN IDO (Zenkutsu Dachi — Kaiten maeni & sagari) — Tsuki de base · Uke de base · Geri de base',
        'KAITEN IDO (Kokutsu Dachi — Kaiten maeni & sagari) — Tsuki de base · Uke de base · Geri de base',
        'KUMITE NO KAMAE — Enchaînements 2 coups de pied — Uchi Mawashi Geri + Yoko Geri · Soto Mawashi Geri + Mae Geri · Uchi Mawashi Geri + Oroshi Soto Kakato Geri · Soto Mawashi Geri + Oroshi Uchi Kakato Geri',
        'KATA — Pinan Sono Go (+ 1–2 Bunkai) · Gekisai Sono Ichi · Taikyoku en Ura Sono Ichi & Ni',
        'KUMITE — Yakusoku Ippon Kumite (Tori–Uke) : attaques de bras & jambes · Épreuve physique (appuis faciaux, abdominaux)',
        'KUMITE — 18–40 ans : 7 × 1 min · Tameshiwari : Seiken, Geri etc. · +40 ans : Randori',
        'ÉVALUATION — Attitude · Garde · Stabilité · Déplacements · Kiai · Kime · Détermination · Vitesse · Puissance · Respiration · Endurance · Ma-Aï · Opportunité blocages/contre-attaques',
      ]
    },
    techniques:[
      { japanese:'掌底打ち', romaji:'Shotei Uchi', tag:'kihon', posterKey:'teisho-uchi',
        english:'Palm Heel Strike', french:'Frappe talon de paume',
        desc:{
          en:'Strike using the heel of the palm (Shotei). Practiced in Kokutsu Dachi at all three levels (jodan/chudan/gedan) both as strike and block. The heel of the palm absorbs impact well and is ideal for close-range pushing strikes.',
          fr:'Frappe avec le talon de la paume (Shotei). Pratiquée en Kokutsu Dachi aux trois niveaux (jodan/chudan/gedan) en frappe et en blocage. Le talon de la paume absorbe bien l\'impact et est idéal pour les frappes poussantes à courte portée.'
        },
        video:'https://www.youtube.com/results?search_query=kyokushin+shotei+uchi+palm+heel' },
      { japanese:'回転移動', romaji:'Kaiten Ido', tag:'kihon', posterKey:'oi-zuki',
        english:'Rotating Moving Practice', french:'Déplacements en rotation',
        desc:{
          en:'Ido Keiko performed with 180° rotations (Kaiten maeni = rotate and advance, Kaiten sagari = rotate and retreat). Combines direction change with immediate technique execution. Tests spatial awareness and quick adaptation.',
          fr:'Ido Keiko effectué avec des rotations à 180° (Kaiten maeni = tourner et avancer, Kaiten sagari = tourner et reculer). Combine changement de direction et exécution immédiate de technique. Teste la conscience spatiale et l\'adaptation rapide.'
        },
        video:'https://www.youtube.com/results?search_query=kyokushin+kaiten+ido+rotating' },
      { japanese:'平安その五', romaji:'Pinan Sono Go', tag:'kata', posterKey:'kata',
        english:'Peaceful Mind — Form 5 (+ Bunkai)', french:'Esprit Serein — Forme 5 (+ Bunkai)',
        desc:{
          en:'The most advanced Pinan kata — features jumps, multiple spins, and nage application concepts. Completes the Pinan series. At 4th Kyu, 1–2 Bunkai must be demonstrated alongside the kata.',
          fr:'Le Pinan le plus avancé — comprend sauts, rotations multiples et concepts de nage. Complète la série Pinan. Au 4e Kyu, 1 à 2 Bunkai doivent être démontrés avec le kata.'
        },
        video:'https://www.youtube.com/results?search_query=kyokushin+pinan+sono+go+kata' },
    ],
    kata:[
      { name:'Pinan Sono Go',
        meaning:{ en:'Peaceful Mind — Number Five', fr:'Esprit Serein — Numéro Cinq' },
        desc:{
          en:'The most advanced Pinan. Jumps, spins, and nage concepts. Completes the Pinan series study. At 4th Kyu 1–2 Bunkai applications must also be demonstrated.',
          fr:'Le Pinan le plus avancé. Sauts, rotations et concepts de projection. Complète la série Pinan. Au 4e Kyu 1–2 Bunkai doivent aussi être démontrés.'
        }
      },
      { name:'Gekisai Sono Ichi',
        meaning:{ en:'Attack and Smash — Number One', fr:'Attaque et Destruction — Numéro Un' },
        desc:{
          en:'Okinawan kata adapted by Kyokushin. Strong, grounded movements with hammer fists and sweeping blocks. Bridges the Pinan series and advanced kata.',
          fr:'Kata okinawanais adapté par le Kyokushin. Mouvements forts et ancrés avec poings marteaux et blocages balayants. Fait le lien entre la série Pinan et les kata avancés.'
        }
      },
      { name:'Taikyoku en Ura Sono Ichi & Ni',
        meaning:{ en:'First Cause — Reversed/Spinning Versions 1 & 2', fr:'Première Cause — Versions inversées/tournantes 1 et 2' },
        desc:{
          en:'Mirror/spinning versions of Taikyoku Sono Ichi and Ni performed with spinning kicks. Tests whether the practitioner truly understands the kata or has only memorized a sequence.',
          fr:'Versions miroir/tournantes de Taikyoku Sono Ichi et Ni exécutées avec des coups de pied tournants. Teste si le pratiquant comprend vraiment le kata ou n\'a mémorisé qu\'une séquence.'
        }
      }
    ]
  },
  {
    id:'black',
    name:{ en:'Green Stripe Belt', fr:'Ceinture Verte Barrette' },
    nameJP:'緑帯', kyu:'3rd Kyu',
    color:'#2a7a3a', borderTop:'#8b5a3f',
    desc:{
      en:'At 3rd Kyu new vocabulary covers Yonjugo-do, Aka, Geri, Waza-Ari, Chui, Kachi, Kyuju-do, Shiro, Hantei, Ippon, Hansoku, Hyaku-Hachiju-do, Zanshin, Zoko, Shikkaku. Gekisai Sono Ni and Tekki Sono Ichi kata are introduced.',
      fr:'Au 3e Kyu, nouveau vocabulaire : Yonjugo-do, Aka, Geri, Waza-Ari, Chui, Kachi, Kyuju-do, Shiro, Hantei, Ippon, Hansoku, Hyaku-Hachiju-do, Zanshin, Zoko, Shikkaku. Les kata Gekisai Sono Ni et Tekki Sono Ichi sont introduits.'
    },
    examRequirements:{
      en:[
        'VOCABULARY — Competition — Aka (red) · Shiro (white) · Ippon · Waza-Ari · Chui (warning) · Hansoku (foul) · Hantei (decision) · Shikkaku (disqualification)',
        'VOCABULARY — Hyaku-Hachiju-do (180°) · Yonjugo-do (45°) · Kyuju-do (90°) · Tsuki = Zuki · Geri = Keri · Zanshin (remaining awareness) · Zoko',
        'IDO KEIKO (Neko Ashi Dachi) — Koken Uchi Jodan/Chudan/Gedan · Koken Uke Jodan/Chudan/Gedan · Jodan Nihon Nukite',
        'IDO KEIKO (Kokutsu → Zenkutsu Dachi, 2-arm chains) — Uchi Uke + Gedan Barai → Gyaku Hiji Age Uchi · Jodan Uke + Soto Uke (same arm) · Gedan Barai + Jodan Uke · Gedan Barai + Jodan Uke + Seiken Oyaku Shita Tsuki',
        'IDO KEIKO (Kiba Dachi, 45°) — basic Tsuki · basic Uke · basic Geri',
        'KUMITE NO KAMAE (rear leg, 45° — 2-kick chains) — Kin Geri + Kansetsu Geri · Mae Geri + Mawashi Geri · Mawashi Geri + Ushiro Geri · Kake Geri + Mawashi Geri (opposite side)',
        'KAITEN IDO (Kiba Dachi) — basic Tsuki · basic Uke · basic Geri',
        'KATA — Gekisai Sono Ni · Tekki Sono Ichi · Taikyoku en Ura Sono Ichi, Ni, San',
        'KUMITE — Yakusoku Sanbon Kumite (Tori–Uke): 3 different attacks, 3 different blocks, varied counters · Start: Heiko Dachi',
        'KUMITE — 18–40 yrs: 8 × 1 min · Tameshiwari: Seiken, Geri etc. · +40 yrs: Randori · Physical test (push-ups, sit-ups)',
        'EVALUATION — Attitude · Guard · Stability · Footwork · Kiai · Kime · Determination · Speed · Power · Breath · Endurance · Ma-Ai · Block/counter opportunity · Rhythm · Changes of rhythm',
      ],
      fr:[
        'VOCABULAIRE — Compétition — Aka (rouge) · Shiro (blanc) · Ippon · Waza-Ari · Chui (avertissement) · Hansoku (faute) · Hantei (décision) · Shikkaku (disqualification)',
        'VOCABULAIRE — Hyaku-Hachiju-do (180°) · Yonjugo-do (45°) · Kyuju-do (90°) · Tsuki = Zuki · Geri = Keri · Zanshin (conscience résiduelle) · Zoko',
        'IDO KEIKO (Neko Ashi Dachi) — Koken Uchi Jodan/Chudan/Gedan · Koken Uke Jodan/Chudan/Gedan · Jodan Nihon Nukite',
        'IDO KEIKO (Kokutsu → Zenkutsu Dachi, enchaînements 2 bras) — Uchi Uke + Gedan Barai → Gyaku Hiji Age Uchi · Jodan Uke + Soto Uke (même bras) · Gedan Barai + Jodan Uke · Gedan Barai + Jodan Uke + Seiken Oyaku Shita Tsuki',
        'IDO KEIKO (Kiba Dachi, 45°) — Tsuki de base · Uke de base · Geri de base',
        'KUMITE NO KAMAE (jambe arrière, 45° — 2 coups de pied enchaînés) — Kin Geri + Kansetsu Geri · Mae Geri + Mawashi Geri · Mawashi Geri + Ushiro Geri · Kake Geri + Mawashi Geri (côté opposé)',
        'KAITEN IDO (Kiba Dachi) — Tsuki de base · Uke de base · Geri de base',
        'KATA — Gekisai Sono Ni · Tekki Sono Ichi · Taikyoku en Ura Sono Ichi, Ni, San',
        'KUMITE — Yakusoku Sanbon Kumite (Tori–Uke) : 3 attaques différentes, 3 blocages différents, contre-attaques variées · Départ : Heiko Dachi',
        'KUMITE — 18–40 ans : 8 × 1 min · Tameshiwari : Seiken, Geri etc. · +40 ans : Randori · Épreuve physique (appuis faciaux, abdominaux)',
        'ÉVALUATION — Attitude · Garde · Stabilité · Déplacements · Kiai · Kime · Détermination · Vitesse · Puissance · Respiration · Endurance · Ma-Aï · Opportunité blocages/contre-attaques · Rythme · Changements de rythme',
      ]
    },
    techniques:[
      { japanese:'弧拳打ち', romaji:'Koken Uchi', tag:'kihon', posterKey:'oi-zuki',
        english:'Wrist Sword Strike', french:'Frappe arc du poignet',
        desc:{
          en:'Strike using the bent wrist (Koken = arc fist). The wrist bends back and the outer ridge strikes. Practiced in Neko Ashi Dachi at all levels. Can also be used as a block (Koken Uke). Rare and deceptive.',
          fr:'Frappe avec le poignet fléchi (Koken = poing arc). Le poignet se fléchit en arrière et la crête extérieure frappe. Pratiqué en Neko Ashi Dachi à tous les niveaux. Peut aussi être utilisé comme blocage (Koken Uke).'
        },
        video:'https://www.youtube.com/results?search_query=kyokushin+koken+uchi+wrist+strike' },
      { japanese:'撃砕その二', romaji:'Gekisai Sono Ni', tag:'kata', posterKey:'kata',
        english:'Attack & Smash — Number Two', french:'Attaque et Destruction — Numéro Deux',
        desc:{
          en:'The second Gekisai kata, more complex than Sono Ichi. Features more direction changes, additional striking combinations, and develops dynamic footwork. Bridges basic and advanced kata study.',
          fr:'Le deuxième kata Gekisai, plus complexe que Sono Ichi. Comprend plus de changements de direction, des combinaisons de frappes supplémentaires, et développe un jeu de pieds dynamique.'
        },
        video:'https://www.youtube.com/results?search_query=kyokushin+gekisai+sono+ni+kata' },
      { japanese:'鉄騎その一', romaji:'Tekki Sono Ichi', tag:'kata', posterKey:'kata',
        english:'Iron Horse — Number One', french:'Cheval de Fer — Numéro Un',
        desc:{
          en:'Performed entirely sideways in Kiba Dachi (horse stance). Tests the ability to generate power in a lateral plane. Ancient kata with deep grappling applications hidden in its movements.',
          fr:'Exécuté entièrement de côté en Kiba Dachi (posture du cavalier). Teste la capacité à générer de la puissance dans un plan latéral. Kata ancien avec de profondes applications de lutte cachées dans ses mouvements.'
        },
        video:'https://www.youtube.com/results?search_query=kyokushin+tekki+sono+ichi+kata' },
    ],
    kata:[
      { name:'Gekisai Sono Ni',
        meaning:{ en:'Attack and Smash — Number Two', fr:'Attaque et Destruction — Numéro Deux' },
        desc:{
          en:'More complex than Sono Ichi with additional direction changes and combinations. Builds on the foundation of Sono Ichi to develop dynamic footwork and powerful strikes.',
          fr:'Plus complexe que Sono Ichi avec des changements de direction et combinaisons supplémentaires. Développe le jeu de pieds dynamique et les frappes puissantes.'
        }
      },
      { name:'Tekki Sono Ichi',
        meaning:{ en:'Iron Horse — Number One', fr:'Cheval de Fer — Numéro Un' },
        desc:{
          en:'Performed entirely sideways in Kiba Dachi. One of the oldest kata in existence. Hidden grappling, throws, and joint locks. Mastery required before all other kata in ancient Okinawan systems.',
          fr:'Exécuté entièrement de côté en Kiba Dachi. L\'un des kata les plus anciens. Projections, clés articulaires et lutte cachées. Maîtrise exigée avant tous les autres kata dans les anciens systèmes okinawanais.'
        }
      },
      { name:'Taikyoku en Ura Sono Ichi, Ni, San',
        meaning:{ en:'First Cause — All Three Reversed Spinning Versions', fr:'Première Cause — Les Trois Versions Inversées' },
        desc:{
          en:'All three Taikyoku kata performed in their spinning/reversed versions. Tests complete understanding of the kata — not just memorized sequences but true comprehension of movement.',
          fr:'Les trois kata Taikyoku dans leurs versions tournantes/inversées. Teste la compréhension complète des kata — pas seulement des séquences mémorisées mais une vraie compréhension du mouvement.'
        }
      }
    ]
  },
  {
    id:'brown2kyu',
    name:{ en:'Brown Belt', fr:'Ceinture Marron' },
    nameJP:'茶帯', kyu:'2nd Kyu',
    color:'#6b3a1f', borderTop:'#8b5a3f',
    desc:{
      en:'At 2nd Kyu the student must know the 30 Kihon No Waza in order (19 Te No Waza – 11 Geri No Waza). Advanced Kaiten Ido with Shuto techniques, Yoko Zenkutsu Dachi, and combat-guard combinations using the bouncing-foot technique are introduced. Tameshiwari requires esquive and anticipation.',
      fr:'Au 2e Kyu, l\'élève doit connaître dans l\'ordre les 30 Kihon No Waza (19 TE NO WAZA – 11 GERI NO WAZA). Le Kaiten Ido avancé avec les techniques Shuto, Yoko Zenkutsu Dachi et les combinaisons en garde de combat utilisant la technique de la balle rebondissante sont introduits. Le Tameshiwari exige esquive et anticipation.'
    },
    examRequirements:{
      en:[
        'KIHON NO WAZA — Know all 30 basic techniques in order: 19 Te No Waza · 11 Geri No Waza',
        'IDO KEIKO (Neko Ashi Dachi) — Jodan Hiji Uchi · Jodan Hiji Age Uchi · Hiji Oroshi Uchi · Hiji Ushiro Uchi',
        'IDO KEIKO (Kokutsu Dachi) — Haito Uchi Jodan/Chudan/Gedan · Chudan Haito Uchi Uke · Jodan Morote Kake Uke',
        'IDO KEIKO (Yoko Zenkutsu Dachi) — Gedan Barai + Gyaku Tsuki',
        'KUMITE NO KAMAE (bouncing-foot — 2-kick chains) — Kin Geri + Jodan Uchi Haisoku Geri · Mawashi Geri + Ushiro Mawashi Geri · Kake Geri + Mawashi Geri · Low Kick + Hiza Geri (Chudan/Jodan) · Mae Geri + Kake Geri',
        'KAITEN IDO (Kokutsu & Zenkutsu Dachi) — Shuto Jodan/Chudan Uke · Shuto Gedan Barai · Shuto Soto/Uchi Uke · Shuto Jodan Uchi Uchi',
        'KAITEN IDO (Sanchin Dachi) — basic Tsuki · basic Uke',
        'KAITEN IDO (Kokutsu → Zenkutsu Dachi) — Shuto Mawashi + Osae Uke → Chudan Yonhon Nukite',
        'KATA — Gekisai Sono San · Tekki Sono Ni · Pinan en Ura Sono Ichi & Ni',
        'KUMITE — Yakusoku Ippon Kumite (Tori–Uke): arm & leg attacks using evasion and anticipation',
        'KUMITE — 18–40 yrs: 10 × 1 min · Tameshiwari: Seiken, Geri etc. · +40 yrs / females under 18: Randori',
        'PHYSICAL TEST — Push-ups · Sit-ups · Handstand balance',
        'EVALUATION — Attitude · Guard · Stability · Footwork · Kiai · Kime · Determination · Speed · Power · Breath · Endurance · Ma-Ai · Block/counter opportunity · Rhythm · Rhythm changes · Combinations · Level changes · Evasion · Anticipation',
      ],
      fr:[
        'KIHON NO WAZA — Connaître les 30 techniques fondamentales dans l\'ordre : 19 Te No Waza · 11 Geri No Waza',
        'IDO KEIKO (Neko Ashi Dachi) — Jodan Hiji Uchi · Jodan Hiji Age Uchi · Hiji Oroshi Uchi · Hiji Ushiro Uchi',
        'IDO KEIKO (Kokutsu Dachi) — Haito Uchi Jodan/Chudan/Gedan · Chudan Haito Uchi Uke · Jodan Morote Kake Uke',
        'IDO KEIKO (Yoko Zenkutsu Dachi) — Gedan Barai + Gyaku Tsuki',
        'KUMITE NO KAMAE (technique rebond — 2 coups de pied enchaînés) — Kin Geri + Jodan Uchi Haisoku Geri · Mawashi Geri + Ushiro Mawashi Geri · Kake Geri + Mawashi Geri · Low Kick + Hiza Geri (Chudan/Jodan) · Mae Geri + Kake Geri',
        'KAITEN IDO (Kokutsu & Zenkutsu Dachi) — Shuto Jodan/Chudan Uke · Shuto Gedan Barai · Shuto Soto/Uchi Uke · Shuto Jodan Uchi Uchi',
        'KAITEN IDO (Sanchin Dachi) — Tsuki de base · Uke de base',
        'KAITEN IDO (Kokutsu → Zenkutsu Dachi) — Shuto Mawashi + Osae Uke → Chudan Yonhon Nukite',
        'KATA — Gekisai Sono San · Tekki Sono Ni · Pinan en Ura Sono Ichi & Ni',
        'KUMITE — Yakusoku Ippon Kumite (Tori–Uke) : attaques de bras & jambes avec esquive et anticipation',
        'KUMITE — 18–40 ans : 10 × 1 min · Tameshiwari : Seiken, Geri etc. · +40 ans / féminines : Randori',
        'ÉPREUVE PHYSIQUE — Appuis faciaux · Abdominaux · Équilibre sur les mains',
        'ÉVALUATION — Attitude · Garde · Stabilité · Déplacements · Kiai · Kime · Détermination · Vitesse · Puissance · Respiration · Endurance · Ma-Aï · Opportunité blocages/contre-attaques · Rythme · Changements de rythme · Enchaînements · Changements de hauteur · Esquives · Anticipation',
      ]
    },
    techniques:[
      { japanese:'背刀打ち', romaji:'Haito Uchi', tag:'kihon', posterKey:'haito-uchi',
        english:'Ridge Hand Strike', french:'Frappe crête de la main',
        desc:{
          en:'Strike using the inner ridge of the hand (between thumb and index). At 2nd Kyu practiced in Kokutsu Dachi: jodan, chudan, gedan. Can also be used as a block (Haito Uchi Uke). Whipping action from the shoulder generates surprising speed.',
          fr:'Frappe avec la crête intérieure de la main (entre pouce et index). Au 2e Kyu pratiqué en Kokutsu Dachi : jodan, chudan, gedan. Peut aussi être utilisé comme blocage (Haito Uchi Uke). L\'action de fouet depuis l\'épaule génère une vitesse surprenante.'
        },
        video:'https://www.youtube.com/results?search_query=kyokushin+haito+uchi+ridge+hand' },
      { japanese:'撃砕その三', romaji:'Gekisai Sono San', tag:'kata', posterKey:'kata',
        english:'Attack & Smash — Number Three', french:'Attaque et Destruction — Numéro Trois',
        desc:{
          en:'The third and most complex Gekisai kata. Builds on Sono Ichi and Ni with additional combinations, more precise timing, and deeper technical content. A bridge toward the advanced kata curriculum.',
          fr:'Le troisième et plus complexe kata Gekisai. Basé sur Sono Ichi et Ni avec des combinaisons supplémentaires, un timing plus précis et un contenu technique plus approfondi.'
        },
        video:'https://www.youtube.com/results?search_query=kyokushin+gekisai+sono+san+kata' },
      { japanese:'鉄騎その二', romaji:'Tekki Sono Ni', tag:'kata', posterKey:'kata',
        english:'Iron Horse — Number Two', french:'Cheval de Fer — Numéro Deux',
        desc:{
          en:'More complex than Tekki Sono Ichi — additional lateral movements and hidden applications. Continues the development of power generation in the lateral plane and deep understanding of Kiba Dachi.',
          fr:'Plus complexe que Tekki Sono Ichi — mouvements latéraux supplémentaires et applications cachées. Continue le développement de la puissance dans le plan latéral.'
        },
        video:'https://www.youtube.com/results?search_query=kyokushin+tekki+sono+ni+kata' },
    ],
    kata:[
      { name:'Gekisai Sono San',
        meaning:{ en:'Attack and Smash — Number Three', fr:'Attaque et Destruction — Numéro Trois' },
        desc:{
          en:'The most complex of the Gekisai series. Develops dynamic footwork, powerful strikes, and precise timing. A bridge toward the advanced kata curriculum.',
          fr:'Le plus complexe de la série Gekisai. Développe le jeu de pieds dynamique, les frappes puissantes et le timing précis.'
        }
      },
      { name:'Tekki Sono Ni',
        meaning:{ en:'Iron Horse — Number Two', fr:'Cheval de Fer — Numéro Deux' },
        desc:{
          en:'Second iron horse kata with additional lateral movements and hidden grappling applications. Develops mastery of Kiba Dachi and lateral power generation.',
          fr:'Deuxième kata cheval de fer avec mouvements latéraux supplémentaires et applications de lutte cachées.'
        }
      },
      { name:'Pinan en Ura Sono Ichi & Ni',
        meaning:{ en:'Peaceful Mind — Reversed Spinning Versions 1 & 2', fr:'Esprit Serein — Versions Inversées 1 et 2' },
        desc:{
          en:'Pinan Sono Ichi and Ni performed in their mirror/spinning versions. Tests deep understanding of the kata beyond memorized sequences.',
          fr:'Pinan Sono Ichi et Ni dans leurs versions miroir/tournantes. Teste la compréhension profonde des kata au-delà des séquences mémorisées.'
        }
      }
    ]
  },
  {
    id:'brown1kyu',
    name:{ en:'Brown Belt 1st Kyu', fr:'Ceinture Marron 1er Kyu' },
    nameJP:'茶帯', kyu:'1st Kyu',
    color:'#6b3a1f', borderTop:'#c9a84c',
    desc:{
      en:'The final step before black belt. Know all principles of the Kyokushinkai (Dojo Kun). New vocabulary: Haito, Toho, Enkei, Hiraken, Keiko, Tameshiwari, Ashi Barai, Renraku, Ryu, Tobi. Explain the salutation to Shinzen at start and end of class. Renraku (combination) sequences in Kumite No Kamae. Jumping kicks introduced.',
      fr:'La dernière étape avant la ceinture noire. Connaître tous les principes du Kyokushinkai (Dojo Kun). Nouveau vocabulaire : Haito, Toho, Enkei, Hiraken, Keiko, Tameshiwari, Ashi Barai, Renraku, Ryu, Tobi. Expliquer le salut au Shinzen en début et fin de cours. Les séquences Renraku en Kumite No Kamae et les coups de pied sautés sont introduits.'
    },
    examRequirements:{
      en:[
        'VOCABULARY — Haito · Toho · Enkei · Hiraken · Ashi Barai · Renraku · Ryu · Tobi · Keiko',
        'DOJO KUN — Know all five principles of the Kyokushinkai · Explain the Shinzen salutation at start and end of class',
        'IDO KEIKO (Kokutsu & Kiba Dachi) — Oyaku Uchi Uke + Gedan Barai + Chudan Tettsui Uchi · Gyaku Soto Uke + Gedan Barai + Jodan Tettsui Uchi',
        'IDO KEIKO (Kiba Dachi, 90°) — Sanbon Jun Tsuki',
        'IDO KEIKO (Kiba Dachi 45° → Zenkutsu Dachi) — Chudan Hiji Uchi + Uraken Ganmen Uchi + Seiken Gedan Barai → Seiken Chudan Gyaku Tsuki',
        'IDO KEIKO (Yoko Zenkutsu Dachi) — Mae Geri · Gedan Barai · Gyaku Tsuki',
        'IDO KEIKO — Enkei Gyaku Tsuki: a) Zenkutsu Dachi · b) Kokutsu → Zenkutsu Dachi · Sake Tsuki',
        'IDO KEIKO (Moroashi Dachi) — Age Kakato Ushiro Geri + Gedan Shuto Morote Uke · Uraken Oroshi Uke · Jodan/Chudan Morote Haito Uchi',
        'IDO KEIKO (Kake Dachi) — Uraken Sayu Uchi · Morote Uke · Jodan Morote Kake Uke · Morote Tsuki Jodan/Chudan',
        'RENRAKU (Kumite No Kamae) — Gedan Mawashi Geri · Ushiro Mawashi Geri · Tettsui + Gyaku Tsuki · Mae Geri · Chudan Tsuki + Kagi Tsuki · Mawashi Geri · Ushiro Geri · Shita Tsuki',
        'KUMITE NO KAMAE — Jumping kicks — Mae Hiza Tobi Geri · Mawashi Hiza Tobi Geri · Mae Tobi Geri · Mawashi Tobi Geri · Yoko Tobi Geri',
        'KATA — Pinan en Ura Sono San, Yon, Go · Tekki Sono San',
        'KUMITE — 18–40 yrs: 13 × 1 min · Tameshiwari: Seiken, Geri etc. · +40 yrs / females under 18: Randori',
        'PHYSICAL TEST — Push-ups · Sit-ups · Handstand balance',
        'EVALUATION — Attitude · Guard · Stability · Footwork · Kiai · Kime · Determination · Speed · Power · Breath · Endurance · Ma-Ai · Block/counter opportunity · Rhythm · Rhythm changes · Combinations · Level changes · Evasion · Anticipation',
      ],
      fr:[
        'VOCABULAIRE — Haito · Toho · Enkei · Hiraken · Ashi Barai · Renraku · Ryu · Tobi · Keiko',
        'DOJO KUN — Connaître les cinq principes du Kyokushinkai · Expliquer le salut au Shinzen en début et fin de cours',
        'IDO KEIKO (Kokutsu & Kiba Dachi) — Oyaku Uchi Uke + Gedan Barai + Chudan Tettsui Uchi · Gyaku Soto Uke + Gedan Barai + Jodan Tettsui Uchi',
        'IDO KEIKO (Kiba Dachi, 90°) — Sanbon Jun Tsuki',
        'IDO KEIKO (Kiba Dachi 45° → Zenkutsu Dachi) — Chudan Hiji Uchi + Uraken Ganmen Uchi + Seiken Gedan Barai → Seiken Chudan Gyaku Tsuki',
        'IDO KEIKO (Yoko Zenkutsu Dachi) — Mae Geri · Gedan Barai · Gyaku Tsuki',
        'IDO KEIKO — Enkei Gyaku Tsuki : a) Zenkutsu Dachi · b) Kokutsu → Zenkutsu Dachi · Sake Tsuki',
        'IDO KEIKO (Moroashi Dachi) — Age Kakato Ushiro Geri + Gedan Shuto Morote Uke · Uraken Oroshi Uke · Jodan/Chudan Morote Haito Uchi',
        'IDO KEIKO (Kake Dachi) — Uraken Sayu Uchi · Morote Uke · Jodan Morote Kake Uke · Morote Tsuki Jodan/Chudan',
        'RENRAKU (Kumite No Kamae) — Gedan Mawashi Geri · Ushiro Mawashi Geri · Tettsui + Gyaku Tsuki · Mae Geri · Chudan Tsuki + Kagi Tsuki · Mawashi Geri · Ushiro Geri · Shita Tsuki',
        'KUMITE NO KAMAE — Sauts — Mae Hiza Tobi Geri · Mawashi Hiza Tobi Geri · Mae Tobi Geri · Mawashi Tobi Geri · Yoko Tobi Geri',
        'KATA — Pinan en Ura Sono San, Yon, Go · Tekki Sono San',
        'KUMITE — 18–40 ans : 13 × 1 min · Tameshiwari : Seiken, Geri etc. · +40 ans / féminines : Randori',
        'ÉPREUVE PHYSIQUE — Appuis faciaux · Abdominaux · Équilibre sur les mains',
        'ÉVALUATION — Attitude · Garde · Stabilité · Déplacements · Kiai · Kime · Détermination · Vitesse · Puissance · Respiration · Endurance · Ma-Aï · Opportunité blocages/contre-attaques · Rythme · Changements de rythme · Enchaînements · Changements de hauteur · Esquives · Anticipation',
      ]
    },
    techniques:[
      { japanese:'延慶逆突き', romaji:'Enkei Gyaku Tsuki', tag:'kihon', posterKey:'gyaku-zuki',
        english:'Circle Reverse Punch', french:'Coup de poing inverse en cercle',
        desc:{
          en:'A circular reverse punch — either staying in Zenkutsu Dachi or transitioning through Kokutsu Dachi then back to Zenkutsu. Tests body rotation and the ability to maintain power through stance transitions.',
          fr:'Un coup de poing inverse circulaire — soit en restant en Zenkutsu Dachi, soit en passant par Kokutsu Dachi puis revenant en Zenkutsu. Teste la rotation du corps et la capacité à maintenir la puissance lors des transitions de posture.'
        },
        video:'https://www.youtube.com/results?search_query=kyokushin+enkei+gyaku+tsuki' },
      { japanese:'飛び蹴り', romaji:'Tobi Geri', tag:'kihon', posterKey:'mae-geri',
        english:'Jumping Kicks (all forms)', french:'Coups de pied sautés (toutes formes)',
        desc:{
          en:'At 1st Kyu all jumping kicks are required: Mae Hiza Tobi Geri (jumping knee), Mawashi Hiza Tobi Geri, Mae Tobi Geri, Mawashi Tobi Geri, Yoko Tobi Geri. Jumping kicks test explosive power, coordination, and aerial body control.',
          fr:'Au 1er Kyu tous les coups de pied sautés sont exigés : Mae/Mawashi Hiza Tobi Geri, Mae Tobi Geri, Mawashi Tobi Geri, Yoko Tobi Geri. Les coups de pied sautés testent la puissance explosive, la coordination et le contrôle aérien du corps.'
        },
        video:'https://www.youtube.com/results?search_query=kyokushin+tobi+geri+jumping+kicks' },
      { japanese:'連絡', romaji:'Renraku', tag:'kumite', posterKey:'morote-zuki',
        english:'Combination Sequences', french:'Séquences d\'enchaînements',
        desc:{
          en:'At 1st Kyu the student must perform the full Renraku sequence in Kumite No Kamae: Gedan Mawashi Geri → Ushiro Mawashi Geri → Tettsui + Gyaku Tsuki → Mae Geri → Chudan Tsuki + Kagi Tsuki → Mawashi Geri → Ushiro Geri → Shita Tsuki. This sequence tests all combat skills simultaneously.',
          fr:'Au 1er Kyu l\'élève doit exécuter la séquence Renraku complète en Kumite No Kamae : Gedan Mawashi Geri → Ushiro Mawashi Geri → Tettsui + Gyaku Tsuki → Mae Geri → Chudan Tsuki + Kagi Tsuki → Mawashi Geri → Ushiro Geri → Shita Tsuki. Cette séquence teste toutes les compétences de combat simultanément.'
        },
        video:'https://www.youtube.com/results?search_query=kyokushin+renraku+combination+kumite' },
    ],
    kata:[
      { name:'Pinan en Ura San, Yon, Go',
        meaning:{ en:'Peaceful Mind — Reversed Spinning Versions 3, 4, 5', fr:'Esprit Serein — Versions Inversées 3, 4, 5' },
        desc:{
          en:'Pinan Sono San, Yon, and Go performed in their spinning/reversed versions. At 1st Kyu all five Pinan reversed versions are tested, demonstrating complete mastery of the Pinan series.',
          fr:'Pinan Sono San, Yon et Go dans leurs versions tournantes/inversées. Au 1er Kyu, les cinq versions inversées des Pinan sont testées, démontrant une maîtrise complète de la série Pinan.'
        }
      },
      { name:'Tekki Sono San',
        meaning:{ en:'Iron Horse — Number Three', fr:'Cheval de Fer — Numéro Trois' },
        desc:{
          en:'The third and most advanced Iron Horse kata. Completes the Tekki series. The full mastery of lateral power generation and hidden Kiba Dachi applications is expected at this level.',
          fr:'Le troisième et plus avancé kata Cheval de Fer. Complète la série Tekki. La maîtrise complète de la puissance latérale et des applications cachées en Kiba Dachi est attendue à ce niveau.'
        }
      }
    ]
  },
  {
    id:'shodan',
    name:{ en:'Black Belt — Shodan', fr:'Ceinture Noire — Shodan' },
    nameJP:'黒帯', kyu:'1st Dan',
    color:'#111', borderTop:'#c9a84c',
    desc:{
      en:'Not the end — the true beginning. Black absorbs all colors, just as the Shodan must now contain all lessons. The belt fades, becomes white again — the circle is complete.',
      fr:'Pas la fin — le vrai commencement. Le noir absorbe toutes les couleurs, tout comme le Shodan doit désormais contenir toutes les leçons. La ceinture s\'use, redevient blanche — le cercle est complet.'
    },
    examRequirements:{
      en:[
        'All previous requirements — demonstrated to a high standard',
        'KATA — Naihanchi · Sochin · all Ura kata series',
        'HYAKUNIN KUMITE — 100-man kumite (senior black belts only)',
        'Demonstrated teaching ability — lead a class section',
        'Minimum 3–5 years continuous training from white belt',
        'Character and spirit review by committee',
        'Approval by senior black belt council',
      ],
      fr:[
        'Toutes les exigences précédentes — démontrées à un haut niveau',
        'KATA — Naihanchi · Sochin · toutes les séries Ura',
        'HYAKUNIN KUMITE — Kumite à 100 adversaires (ceintures noires seniors uniquement)',
        'Capacité d\'enseignement démontrée — animer une partie du cours',
        'Minimum 3 à 5 ans d\'entraînement continu depuis la ceinture blanche',
        'Évaluation du caractère et de l\'esprit par le comité',
        'Approbation du conseil des ceintures noires seniors',
      ]
    },
    techniques:[
      { japanese:'百人組手', romaji:'Hyakunin Kumite', tag:'kumite',
        english:'100-Man Kumite', french:'Kumite à 100 adversaires',
        desc:{
          en:'The ultimate test in all of martial arts. 100 consecutive bouts against 100 fresh opponents, each 2 minutes. Only a handful in history have completed it. Mas Oyama did it three times.',
          fr:'Le test ultime de tous les arts martiaux. 100 combats consécutifs contre 100 adversaires frais, chacun de 2 minutes. Seule une poignée de personnes dans l\'histoire l\'a accompli. Mas Oyama l\'a fait trois fois.'
        },
        video:'https://www.youtube.com/results?search_query=kyokushin+100+man+kumite+hyakunin' },
      { japanese:'内歩進', romaji:'Naihanchi', tag:'kata',
        english:'Horse Riding Kata', french:'Kata de l\'équitation',
        desc:{
          en:'Performed entirely sideways in horse stance. Tests the ability to generate power in a lateral plane. Ancient kata with deep grappling applications.',
          fr:'Exécuté entièrement de côté en posture du cavalier. Teste la capacité à générer de la puissance dans un plan latéral. Kata ancien avec de profondes applications de lutte.'
        },
        video:'https://www.youtube.com/results?search_query=kyokushin+naihanchi+kata' },
      { japanese:'壮鎮', romaji:'Sochin', tag:'kata',
        english:'Preserve the Peace', french:'Préserver la Paix',
        desc:{
          en:'Performed mainly in sochin stance. Slow, deliberate, powerful. The name and movements convey immovable strength — the power of stillness.',
          fr:'Exécuté principalement en posture sochin. Lent, délibéré, puissant. Le nom et les mouvements transmettent une force immuable — la puissance de l\'immobilité.'
        },
        video:'https://www.youtube.com/results?search_query=kyokushin+sochin+kata' },
      { japanese:'道場訓', romaji:'Dojo Kun', tag:'kihon',
        english:'Training Hall Oath', french:'Serment du Dojo',
        desc:{
          en:'The five precepts recited at every class. Hitotsu — seek perfection of character; be faithful; endeavor; respect others; refrain from violent behaviour.',
          fr:'Les cinq préceptes récités à chaque cours. Hitotsu — chercher la perfection du caractère ; être fidèle ; persévérer ; respecter les autres ; s\'abstenir de tout comportement violent.'
        },
        video:'https://www.youtube.com/results?search_query=kyokushin+dojo+kun+recitation' },
    ],
    kata:[
      { name:'Naihanchi',
        meaning:{ en:'Horse Riding / Internal Divided Conflict', fr:'Équitation / Conflit Intérieur Divisé' },
        desc:{
          en:'One of the oldest kata. Performed laterally in horse stance. Hidden grappling, throws, and joint locks. Required mastery before all other kata in ancient Okinawan systems.',
          fr:'L\'un des kata les plus anciens. Exécuté latéralement en posture du cavalier. Lutte, projections et clés articulaires cachées. Maîtrise exigée avant tous les autres kata dans les anciens systèmes okinawanais.'
        }
      },
      { name:'Sochin',
        meaning:{ en:'Preserve Peace / Grand Tranquility', fr:'Préserver la Paix / Grande Tranquillité' },
        desc:{
          en:'In the oblique Sochin stance. Slow and powerful with precise timing changes. Represents immovable strength — rooted, calm, and devastating.',
          fr:'En posture Sochin oblique. Lent et puissant avec des changements de rythme précis. Représente une force immuable — ancrée, calme et dévastatrice.'
        }
      },
      { name:'Ura Kata Series',
        meaning:{ en:'Reversed / Spinning Versions', fr:'Versions inversées / tournantes' },
        desc:{
          en:'Mirror versions of standard kata performed with spinning kicks. Tests whether the practitioner truly understands the kata or has only memorized a sequence.',
          fr:'Versions miroir des kata standards exécutées avec des coups de pied tournants. Teste si le pratiquant comprend vraiment les kata ou n\'a mémorisé qu\'une séquence.'
        }
      }
    ]
  }
];


const KATA_LIBRARY = [
  {
    id: 'initiation',
    label: { en: 'Initiation Katas', fr: 'Katas d\'initiation' },
    sublabel: { en: '(including reverse forms)', fr: '(en comptant les formes de travail inversé)' },
    color: '#c09a3c',
    count: 12,
    katas: [
      { name: 'Taikyoku Sono Ichi',          meaning: { en: 'First Cause — One',                  fr: 'Première Cause — Un'                  } },
      { name: 'Taikyoku Sono Ni',             meaning: { en: 'First Cause — Two',                  fr: 'Première Cause — Deux'                } },
      { name: 'Taikyoku Sono San',            meaning: { en: 'First Cause — Three',                fr: 'Première Cause — Trois'               } },
      { name: 'Taikyoku Sono Ichi Ura',       meaning: { en: 'First Cause — One (Reverse)',        fr: 'Première Cause — Un (Inversé)'        } },
      { name: 'Taikyoku Sono Ni Ura',         meaning: { en: 'First Cause — Two (Reverse)',        fr: 'Première Cause — Deux (Inversé)'      } },
      { name: 'Taikyoku Sono San Ura',        meaning: { en: 'First Cause — Three (Reverse)',      fr: 'Première Cause — Trois (Inversé)'     } },
      { name: 'Taikyoku Sokugi Sono Ichi',    meaning: { en: 'First Cause Kicking — One',          fr: 'Première Cause (de pieds) — Un'       } },
      { name: 'Taikyoku Sokugi Sono Ni',      meaning: { en: 'First Cause Kicking — Two',          fr: 'Première Cause (de pieds) — Deux'     } },
      { name: 'Taikyoku Sokugi Sono San',     meaning: { en: 'First Cause Kicking — Three',        fr: 'Première Cause (de pieds) — Trois'    } },
      { name: 'Taikyoku Sokugi Sono Ichi Ura',meaning: { en: 'First Cause Kicking — One (Reverse)',fr: 'Première Cause (de pieds) — Un (Inversé)'  } },
      { name: 'Taikyoku Sokugi Sono Ni Ura',  meaning: { en: 'First Cause Kicking — Two (Reverse)',fr: 'Première Cause (de pieds) — Deux (Inversé)' } },
      { name: 'Taikyoku Sokugi Sono San Ura', meaning: { en: 'First Cause Kicking — Three (Reverse)',fr:'Première Cause (de pieds) — Trois (Inversé)' } },
    ]
  },
  {
    id: 'base',
    label: { en: 'Foundation Katas', fr: 'Katas de base' },
    sublabel: { en: '(including reverse forms)', fr: '(en comptant les formes de travail inversé)' },
    color: '#78a8f0',
    count: 13,
    katas: [
      { name: 'Pinan Sono Ichi',      meaning: { en: 'Peaceful Mind — One',          fr: 'Esprit Paisible — Un'          } },
      { name: 'Pinan Sono Ni',        meaning: { en: 'Peaceful Mind — Two',          fr: 'Esprit Paisible — Deux'        } },
      { name: 'Pinan Sono San',       meaning: { en: 'Peaceful Mind — Three',        fr: 'Esprit Paisible — Trois'       } },
      { name: 'Pinan Sono Yon',       meaning: { en: 'Peaceful Mind — Four',         fr: 'Esprit Paisible — Quatre'      } },
      { name: 'Pinan Sono Go',        meaning: { en: 'Peaceful Mind — Five',         fr: 'Esprit Paisible — Cinq'        } },
      { name: 'Pinan Sono Ichi Ura',  meaning: { en: 'Peaceful Mind — One (Reverse)',fr: 'Esprit Paisible — Un (Inversé)'} },
      { name: 'Pinan Sono Ni Ura',    meaning: { en: 'Peaceful Mind — Two (Reverse)',fr: 'Esprit Paisible — Deux (Inversé)'} },
      { name: 'Pinan Sono San Ura',   meaning: { en: 'Peaceful Mind — Three (Reverse)',fr:'Esprit Paisible — Trois (Inversé)'} },
      { name: 'Pinan Sono Yon Ura',   meaning: { en: 'Peaceful Mind — Four (Reverse)',fr: 'Esprit Paisible — Quatre (Inversé)'} },
      { name: 'Pinan Sono Go Ura',    meaning: { en: 'Peaceful Mind — Five (Reverse)',fr: 'Esprit Paisible — Cinq (Inversé)'} },
      { name: 'Tekki Sono Ichi',      meaning: { en: 'Iron Horse — One',             fr: 'Cheval de Fer — Un'            } },
      { name: 'Tekki Sono Ni',        meaning: { en: 'Iron Horse — Two',             fr: 'Cheval de Fer — Deux'          } },
      { name: 'Tekki Sono San',       meaning: { en: 'Iron Horse — Three',           fr: 'Cheval de Fer — Trois'         } },
    ]
  },
  {
    id: 'respiratory',
    label: { en: 'Breathing Katas', fr: 'Katas respiratoires' },
    sublabel: { en: '', fr: '' },
    color: '#72d080',
    count: 2,
    katas: [
      { name: 'Sanchin', meaning: { en: 'Three Battles — internal power kata', fr: 'Trois Conflits — kata de puissance interne' } },
      { name: 'Tensho', meaning: { en: 'Rotating Palms — flowing power kata',  fr: 'Paumes Tournantes — kata de flux et puissance' } },
    ]
  },
  {
    id: 'superior-base',
    label: { en: 'Advanced Katas — Foundation', fr: 'Katas supérieurs — De base' },
    sublabel: { en: '', fr: '' },
    color: '#e0a860',
    count: 6,
    katas: [
      { name: 'Bassai Dai',    meaning: { en: 'Storming the Fortress',    fr: 'Prendre la Forteresse'     } },
      { name: 'Gekisai Dai',   meaning: { en: 'Attack and Smash — Large', fr: 'Attaque et Destruction — Grand' } },
      { name: 'Gekisai Sho',   meaning: { en: 'Attack and Smash — Small', fr: 'Attaque et Destruction — Petit' } },
      { name: 'Tsuki No Kata', meaning: { en: 'Punching Form',            fr: 'Forme de Poing'             } },
      { name: 'Yantsu',        meaning: { en: 'Keep Pure',                fr: 'Garder la Pureté'           } },
      { name: 'Saifa',         meaning: { en: 'Smash and Tear',           fr: 'Écraser et Déchirer'        } },
    ]
  },
  {
    id: 'superior-advanced',
    label: { en: 'Advanced Katas — Higher Level', fr: 'Katas supérieurs — Avancés' },
    sublabel: { en: '', fr: '' },
    color: '#f08878',
    count: 5,
    katas: [
      { name: 'Garyu',     meaning: { en: 'Reclining Dragon',        fr: 'Dragon Couché'           } },
      { name: 'Seipai',    meaning: { en: 'Eighteen Hands',          fr: 'Dix-huit Mains'          } },
      { name: 'Seienchin', meaning: { en: 'Storm in the Calm',       fr: 'Tempête dans le Calme'   } },
      { name: 'Kanku',     meaning: { en: 'Viewing the Sky',         fr: 'Regarder le Ciel'        } },
      { name: 'Sushiho',   meaning: { en: 'Fifty-Four Steps',        fr: 'Cinquante-Quatre Pas'    } },
    ]
  }
];


const GLOSSARY = {
  'Yoko Zenkutsu Dachi': 'Lateral forward stance',
  'Kumite No Kamae': 'Fighting guard — combat ready position',
  'Tsuruashi Dachi': 'Crane stance — one-leg balance stance',
  'Moroashi Dachi': 'Both-feet parallel forward stance',
  'Kake Ashi Dachi': 'Hook / cross-leg stance',
  'Han Kiba Dachi': 'Half horse stance',
  'Sanchin Dachi': 'Three-battle hourglass stance',
  'Zenkutsu Dachi': 'Forward stance — 70% front / 30% rear',
  'Kokutsu Dachi': 'Back stance — 30% front / 70% rear',
  'Neko Ashi Dachi': 'Cat stance — 90% weight on rear leg',
  'Heiko Dachi': 'Parallel stance — feet shoulder-width apart',
  'Kiba Dachi': 'Horse stance — feet wide, knees bent outward',
  'Shiko Dachi': 'Sumo stance — deep and wide, toes turned out',
  'Kake Dachi': 'Hook / cross-leg stance',
  'Yoi Dachi': 'Ready stance — equal 50/50 weight',
  'Yakusoku Sanbon Kumite': 'Three-step prearranged sparring',
  'Yakusoku Ippon Kumite': 'One-step prearranged sparring',
  'Hyaku-Hachiju-do': '180° turn / full reversal direction',
  'Ushiro Mawashi Geri': 'Spinning back roundhouse kick',
  'Gedan Mawashi Geri': 'Low roundhouse kick to the thigh',
  'Sotomawashi Geri': 'Outside roundhouse kick (outward arc)',
  'Uchimawashi Geri': 'Inside roundhouse kick (inward arc)',
  'Tobi Mawashi Geri': 'Jumping roundhouse kick',
  'Tobi Mae Geri': 'Jumping front kick',
  'Mawashi Geri': 'Roundhouse kick — circular kick',
  'Kansetsu Geri': 'Joint kick — targeting the knee',
  'Kakato Geri': 'Axe kick — striking downward with heel',
  'Ushiro Geri': 'Back kick — striking with heel or ball',
  'Mae Geri': 'Front kick — linear forward kick',
  'Yoko Geri': 'Side kick — lateral straight kick',
  'Hiza Geri': 'Knee strike',
  'Kake Geri': 'Hook kick',
  'Kin Geri': 'Groin kick',
  'Low Kick': 'Low roundhouse kick to the thigh',
  'Seiken Morote Tsuki': 'Double simultaneous fore-fist punch',
  'Morote Tsuki': 'Double punch — both fists simultaneously',
  'Gyaku Tsuki': 'Reverse punch — rear-hand punch',
  'Oi Tsuki': 'Lunge punch — punch while stepping forward',
  'Tate Tsuki': 'Vertical fist punch',
  'Jun Tsuki': 'Same-side punch (front hand, front foot)',
  'Kagi Tsuki': 'Hook punch',
  'Shita Tsuki': 'Uppercut-style punch',
  'Morote Kake Uke': 'Two-hand hooking block',
  'Jodan Age Uke': 'Rising block against upper attacks',
  'Mawashi Uke': 'Circular sweeping block',
  'Shuto Uke': 'Knife-hand block',
  'Osae Uke': 'Pressing / pin-down block',
  'Gedan Barai': 'Low sweep block — downward sweeping block',
  'Juji Uke': 'X-block — both forearms crossed',
  'Soto Uke': 'Outer block — from outside inward',
  'Uchi Uke': 'Inner block — from inside outward',
  'Jodan Uke': 'Upper forearm block against head attacks',
  'Age Uke': 'Rising forearm block',
  'Hiji Uchi': 'Elbow strike (also Empi / Hiji Ate)',
  'Empi Uchi': 'Elbow strike',
  'Hiji Ate': 'Elbow strike',
  'Yakusoku Ippon': 'Prearranged one-step sparring format',
  'Yakusoku Sanbon': 'Prearranged three-step sparring format',
  'Hyakunin Kumite': '100-man kumite — ultimate endurance test',
  'Ju Hon Kumite': 'Ten-man kumite — 10 consecutive bouts',
  'Jiyu Kumite': 'Free sparring — no pre-set sequence',
  'Kaiten Ido': 'Moving practice with 180° rotations',
  'Ido Keiko': 'Moving practice — techniques while stepping',
  'Kihon No Waza': 'Fundamental techniques (30 set techniques)',
  'Geri No Waza': 'Kicking techniques',
  'Te No Waza': 'Hand / arm techniques',
  'Tsuki No Kata': 'Moon / Punching Form kata',
  'Dojo Kun': 'Training hall oath — five precepts of Kyokushin',
  'Ashi Barai': 'Foot sweep',
  'Renraku': 'Combination — linked technique sequence',
  'Bunkai': 'Kata application analysis with a partner',
  'Embusen': 'Kata floor diagram / movement pattern',
  'Sokugi': 'Kicking version of a kata',
  'Kaiten': 'Rotation / spinning movement',
  'Tachikata': 'Stance categories / stance work',
  'Tameshiwari': 'Breaking test — boards, tiles, or bricks',
  'Kamae-Te': 'Assume the indicated guard position',
  'Kamae': 'Guard / fighting posture',
  'Ma-Ai': 'Optimal fighting distance and timing',
  'Ma Ai': 'Optimal fighting distance and timing',
  'Randori': 'Free practice / freestyle training',
  'Yakusoku': 'Pre-arranged / prearranged agreement',
  'Karate-Do': 'The way of the empty hand',
  'Kyokushinkai': 'Society of ultimate truth — the organization',
  'Kyokushin': 'Ultimate truth — the style name',
  'Haisoku': 'Instep of the foot',
  'Chusoku': 'Ball of the foot',
  'Sokuto': 'Blade / outer edge of the foot',
  'Teisoku': 'Sole of the foot',
  'Haishu': 'Back of the hand',
  'Kakato': 'Heel of the foot',
  'Uraken': 'Back-fist — striking with the back of the fist',
  'Tettsui': 'Hammer fist — bottom ridge of the fist',
  'Haito': 'Ridge hand — inner edge between thumb and index',
  'Shuto': 'Knife hand — outer edge of the hand',
  'Shotei': 'Palm heel — heel of the open palm',
  'Koken': 'Arc fist / bent-wrist strike surface',
  'Seiken': 'Fore-fist — first two knuckles',
  'Nukite': 'Spear hand — fingertip thrust',
  'Hiraken': 'Half-fist — second-knuckle striking surface',
  'Hizo': 'Spleen — left-side body target',
  'Jodan': 'Upper level — head and neck area',
  'Chudan': 'Middle level — chest and solar plexus',
  'Gedan': 'Lower level — below the belt',
  'Maeni': 'Moving / advancing forward',
  'Sagari': 'Moving / retreating backward',
  'Mawatte': 'Turn around / rotate 180°',
  'Migi': 'Right side',
  'Hidari': 'Left side',
  'Sayu': 'Left and right sides',
  'Yonju Go-Do': '45° angle movement direction',
  'Kyuju-Do': '90° angle movement direction',
  'Waza-Ari': 'Half point in competition scoring',
  'Zanshin': 'Remaining awareness after a technique',
  'Hantei': "Judge's decision / vote",
  'Hansoku': 'Foul — rule violation leading to penalty',
  'Shikkaku': 'Disqualification from competition',
  'Ippon': 'Full point / decisive technique',
  'Ibuki': 'Powerful abdominal breathing / sharp exhale',
  'Kiai': 'Spirit shout — sharp exhale focusing power',
  'Kime': 'Focus — sharp tension at moment of impact',
  'Tori': 'Attacker role in paired practice',
  'Tobi': 'Jumping / airborne',
  'Taikyoku': 'First Cause — foundational kata series',
  'Pinan': 'Peaceful Mind — intermediate kata series',
  'Yantsu': 'Keep Pure — Chinese-origin Kyokushin kata',
  'Kanku': 'Viewing the Sky — 65-movement advanced kata',
  'Sanchin': 'Three Battles — internal power kata',
  'Seienchin': 'Storm in the Calm — advanced power kata',
  'Garyu': 'Reclining Dragon — created by Mas Oyama',
  'Gekisai': 'Attack and Smash — Okinawan-origin kata',
  'Tekki': 'Iron Horse — performed entirely sideways',
  'Naihanchi': 'Horse Riding — ancient lateral kata',
  'Sochin': 'Preserve Peace — slow and powerful kata',
  'Shinzen': 'Sacred space / altar at front of the dojo',
  'Sensei': 'Teacher — one who has gone before',
  'Shihan': 'Master instructor — 5th Dan and above',
  'Sosai': "Founder (Mas Oyama's title)",
  'Kancho': 'Director / head of the organization',
  'Seiza': 'Kneeling on heels — formal seated position',
  'Anza': 'Cross-legged sitting — informal seated position',
  'Dojo': 'Training hall — place of the way',
  'Rei': 'Bow — formal salute of respect',
  'Kihon': 'Basics — fundamental training techniques',
  'Kumite': 'Sparring — partner fighting practice',
  'Waza': 'Technique',
  'Geri': 'Kick',
  'Tsuki': 'Punch / thrust (also written Zuki)',
};

