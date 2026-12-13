/* ============================================================================
   🔌 LABO ÉLECTRONIQUE & ARDUINO / مختبر الإلكترونيات — le SEUL fichier à modifier
   ============================================================================

   ✏️ FRANÇAIS — Comment mettre à jour mon labo ?
   1. Sur GitHub, ouvre ce fichier (site/js/arduino-lab-data.js) et clique sur ✏️ (Edit).
   2. Trouve mon projet (cherche son numéro, par exemple  n: 2 ).
   3. Pour dire que j'ai TERMINÉ le projet :  status: "planned"  →  status: "done"
      (les trois valeurs possibles : "planned" = à venir, "in_progress" = en cours, "done" = terminé).
      La barre de progression et les badges se mettent à jour tout seuls.
   4. Pour coller MON code Arduino : mets-le entre les deux accents graves  code: `...`
      (touche AltGr + 7 sur un clavier français). Le bouton « Copier le code » le copiera.
   5. Pour ajouter une PHOTO (sans visage, sans personne !) :
      - mets l'image dans le dossier  site/media/lab/  (par exemple  projet-02.jpg ),
      - puis écris  photo: "media/lab/projet-02.jpg"
      Pour une courte VIDÉO (.mp4) : même chose avec  video: "media/lab/projet-02.mp4"
   6. Pour ajouter un lien Wokwi (simulateur gratuit) : crée ton circuit sur https://wokwi.com ,
      copie l'adresse du projet et écris  wokwi: "https://wokwi.com/projects/123456789"
   7. Clique sur « Commit changes ». Une ou deux minutes plus tard, le site est à jour.
   ⚠️ Vie privée : jamais de visage, de nom complet, d'âge, d'adresse ni d'école — ni dans les photos ni dans le texte.
   ⚠️ Garde les guillemets "..." et les virgules , exactement comme dans les exemples.

   ✏️ العربية — كيف أحدّث مختبري؟
   1. افتح هذا الملف على GitHub (site/js/arduino-lab-data.js) واضغط على ✏️ (Edit).
   2. ابحث عن مشروعي برقمه (مثلًا  n: 2 ).
   3. لإعلان أنني أنهيت المشروع غيّر  status: "planned"  إلى  status: "done"
      (القيم الممكنة: "planned" = قريبًا، "in_progress" = قيد التجربة، "done" = منجز).
      شريط التقدّم والشارات تتحدّث تلقائيًا.
   4. للصق كود Arduino الخاص بي: ضعه بين علامتي الاقتباس المائلتين  code: `...`
   5. لإضافة صورة (بدون وجوه أو أشخاص!): ضع الصورة في المجلد  site/media/lab/
      ثم اكتب  photo: "media/lab/projet-02.jpg"   — وللفيديو القصير:  video: "media/lab/projet-02.mp4"
   6. لإضافة رابط Wokwi (محاكي مجاني): أنشئ الدائرة في https://wokwi.com وانسخ رابط المشروع
      واكتب  wokwi: "https://wokwi.com/projects/123456789"
   7. اضغط «Commit changes» وبعد دقيقة أو دقيقتين يتحدّث الموقع.
   ⚠️ الخصوصية: لا وجوه ولا اسم كامل ولا عمر ولا عنوان ولا مدرسة — لا في الصور ولا في النص.
   ⚠️ أبقِ علامات الاقتباس "..." والفواصل , كما هي في الأمثلة.
   ============================================================================ */

window.ARDUINO_LAB = {

  /* ---------- 🧩 Dictionnaire des composants / قاموس المكوّنات ----------
     Dans un projet, on écrit  parts: ["led", "resistor"]  et le site affiche le nom en FR/AR.
     Pour un nouveau composant, ajoute une ligne ici. */
  parts: {
    board:        { fr: "Carte Arduino UNO",           ar: "لوحة Arduino UNO" },
    breadboard:   { fr: "Platine d’essai",             ar: "لوحة التجارب" },
    battery:      { fr: "Pile 9 V",                    ar: "بطارية 9 فولت" },
    led:          { fr: "LED",                         ar: "ثنائي ضوئي LED" },
    rgb:          { fr: "LED RVB",                     ar: "LED ثلاثي الألوان" },
    resistor:     { fr: "Résistances",                 ar: "مقاومات" },
    button:       { fr: "Bouton poussoir",             ar: "زر ضغط" },
    switch:       { fr: "Interrupteur",                ar: "مفتاح" },
    tmp36:        { fr: "Capteur de température (TMP36 / MCP9700AE)", ar: "حساس الحرارة (TMP36 / MCP9700AE)" },
    photoresistor:{ fr: "Photorésistance",             ar: "مقاومة ضوئية" },
    pot:          { fr: "Potentiomètre",               ar: "مقاومة متغيّرة" },
    servo:        { fr: "Servomoteur",                 ar: "محرك سيرفو" },
    piezo:        { fr: "Buzzer piézo",                ar: "صفّارة بيزو" },
    motor:        { fr: "Moteur à courant continu",    ar: "محرك تيار مستمر" },
    transistor:   { fr: "Transistor",                  ar: "ترانزستور" },
    diode:        { fr: "Diode",                       ar: "دايود" },
    hbridge:      { fr: "Pont en H (L293D)",           ar: "جسر H (L293D)" },
    lcd:          { fr: "Écran LCD 16×2",              ar: "شاشة LCD" },
    tilt:         { fr: "Capteur d’inclinaison",       ar: "حساس الميل" },
    foil:         { fr: "Papier aluminium",            ar: "ورق ألمنيوم" },
    optocoupler:  { fr: "Optocoupleur",                ar: "عازل ضوئي" },
    usb:          { fr: "Câble USB",                   ar: "كابل USB" },
    ultrasonic:   { fr: "Capteur ultrason HC-SR04",    ar: "حساس الموجات فوق الصوتية" },
    ir:           { fr: "Télécommande infrarouge",     ar: "جهاز تحكم بالأشعة تحت الحمراء" },
    stepper:      { fr: "Moteur pas-à-pas",            ar: "محرك خطوة بخطوة" },
    joystick:     { fr: "Joystick",                    ar: "عصا تحكم" }
  },

  /* ---------- 🏅 Badges à débloquer / الشارات ----------
     Un badge se débloque quand au moins  min  projets de la liste  projects  sont "done". */
  badges: [
    { id: "first-circuit", icon: "💡", name: { fr: "Premier Circuit", ar: "أول دائرة" },
      desc: { fr: "Terminer 1 projet.", ar: "أنهِ مشروعًا واحدًا." },
      projects: [1,2,3,4,5,6,7,8,9,10,11,12,13,14,15], min: 1 },
    { id: "sensor-explorer", icon: "🌡️", name: { fr: "Explorateur Capteurs", ar: "مستكشف الحساسات" },
      desc: { fr: "Terminer 3 projets avec capteurs (3, 6, 8, 12, 13).", ar: "أنهِ 3 مشاريع بالحساسات (3، 6، 8، 12، 13)." },
      projects: [3,6,8,12,13], min: 3 },
    { id: "motor-master", icon: "⚙️", name: { fr: "Maître Moteurs", ar: "سيّد المحركات" },
      desc: { fr: "Terminer les projets moteurs (5, 9, 10).", ar: "أنهِ مشاريع المحركات (5، 9، 10)." },
      projects: [5,9,10], min: 3 },
    { id: "arduino-architect", icon: "🏆", name: { fr: "Architecte Arduino", ar: "مهندس Arduino" },
      desc: { fr: "Terminer les 15 projets !", ar: "أنهِ المشاريع الخمسة عشر!" },
      projects: [1,2,3,4,5,6,7,8,9,10,11,12,13,14,15], min: 15 }
  ],

  /* ============================================================
     🥇 PISTE 1 — Arduino Starter Kit (édition arabe) / المسار الأول
     ============================================================ */
  kit1: {
    name: { fr: "Arduino Starter Kit (édition arabe)", ar: "طقم Arduino للمبتدئين (النسخة العربية)" },
    projects: [

      { n: 1, status: "done", difficulty: 1,
        original: "Get to Know Your Tools",
        title: { fr: "Découvrir les composants", ar: "استكشاف الأدوات والمكونات" },
        desc:  { fr: "Je découvre la carte, la platine d’essai et la pile, et je fais mon premier circuit avec une LED.",
                 ar: "أتعرّف على اللوحة ولوحة التجارب والبطارية، وأصنع أول دائرة بضوء LED." },
        parts: ["board", "breadboard", "battery", "led", "resistor", "switch"],
        words: [ { en: "Breadboard", fr: "platine d’essai", ar: "لوحة التجارب" },
                 { en: "Circuit",    fr: "circuit",         ar: "دائرة كهربائية" } ],
        photo: "", video: "", wokwi: "",
        code: `// Board test: Blink (the built-in LED flashes)
void setup() {
  pinMode(LED_BUILTIN, OUTPUT);   // the built-in LED is an output
}

void loop() {
  digitalWrite(LED_BUILTIN, HIGH); // LED on
  delay(1000);                     // wait one second
  digitalWrite(LED_BUILTIN, LOW);  // LED off
  delay(1000);
}
` },

      { n: 2, status: "done", difficulty: 1,
        original: "Spaceship Interface",
        title: { fr: "Interface vaisseau spatial", ar: "واجهة المركبة الفضائية" },
        desc:  { fr: "Un bouton lance le décollage : une LED verte s’éteint et deux LED rouges clignotent à tour de rôle.",
                 ar: "زر يطلق الإقلاع: يتوقف الضوء الأخضر ويومض ضوءان أحمران بالتناوب." },
        parts: ["board", "breadboard", "led", "resistor", "button"],
        words: [ { en: "Digital Input", fr: "entrée numérique", ar: "مدخل رقمي" },
                 { en: "Digital Output", fr: "sortie numérique", ar: "مخرج رقمي" } ],
        photo: "", video: "", wokwi: "",
        code: `// Projet 02 — Spaceship Interface
int switchState = 0;

void setup() {
  pinMode(3, OUTPUT);  // green LED
  pinMode(4, OUTPUT);  // red LED 1
  pinMode(5, OUTPUT);  // red LED 2
  pinMode(2, INPUT);   // button
}

void loop() {
  switchState = digitalRead(2);

  if (switchState == LOW) {
    // button not pressed: green LED on
    digitalWrite(3, HIGH);
    digitalWrite(4, LOW);
    digitalWrite(5, LOW);
  } else {
    // button pressed: the two red LEDs flash in turn
    digitalWrite(3, LOW);
    digitalWrite(4, LOW);
    digitalWrite(5, HIGH);
    delay(250);
    digitalWrite(4, HIGH);
    digitalWrite(5, LOW);
    delay(250);
  }
}
` },

      { n: 3, status: "done", difficulty: 2,
        original: "Love-o-Meter",
        title: { fr: "Love-o-Meter", ar: "مقياس الحرارة والتفاعل" },
        desc:  { fr: "Un capteur de température mesure la chaleur de ma main : plus elle est chaude, plus de LED s’allument.",
                 ar: "حساس حرارة يقيس حرارة يدي: كلما زادت الحرارة اشتعلت أضواء أكثر." },
        parts: ["board", "breadboard", "tmp36", "led", "resistor"],
        words: [ { en: "Sensor", fr: "capteur", ar: "حساس" },
                 { en: "Analog Input", fr: "entrée analogique", ar: "مدخل تناظري" } ],
        photo: "media/lab/projet-03.jpg", video: "", wokwi: "",
        code: `// Projet 03 — Love-o-Meter
const int sensorPin = A0;
float baselineTemp = 20.0;   // change to the room temperature (in °C)

void setup() {
  Serial.begin(9600);
  for (int pin = 2; pin <= 4; pin++) {
    pinMode(pin, OUTPUT);
    digitalWrite(pin, LOW);
  }
}

void loop() {
  int sensorVal = analogRead(sensorPin);
  float voltage = (sensorVal / 1024.0) * 5.0;
  float temperature = (voltage - 0.5) * 100;   // TMP36 formula

  Serial.print("Temperature: ");
  Serial.println(temperature);

  digitalWrite(2, temperature >= baselineTemp + 2 ? HIGH : LOW);
  digitalWrite(3, temperature >= baselineTemp + 4 ? HIGH : LOW);
  digitalWrite(4, temperature >= baselineTemp + 6 ? HIGH : LOW);
  delay(1);
}
` },

      { n: 4, status: "planned", difficulty: 2,
        original: "Color Mixing Lamp",
        title: { fr: "Lampe multicolore", ar: "المصباح الملوّن" },
        desc:  { fr: "Trois capteurs de lumière commandent une LED RVB : je mélange le rouge, le vert et le bleu avec mes doigts et des filtres.",
                 ar: "ثلاثة حساسات ضوء تتحكم في LED ثلاثي الألوان: أمزج الأحمر والأخضر والأزرق." },
        parts: ["board", "breadboard", "rgb", "photoresistor", "resistor"],
        words: [ { en: "PWM", fr: "modulation de largeur d’impulsion", ar: "تعديل عرض النبضة" },
                 { en: "Photoresistor", fr: "photorésistance", ar: "مقاومة ضوئية" } ],
        photo: "", video: "", wokwi: "",
        code: `// Projet 04 — Color Mixing Lamp
const int greenLEDPin = 9;
const int redLEDPin = 10;
const int blueLEDPin = 11;
const int redSensorPin = A0;
const int greenSensorPin = A1;
const int blueSensorPin = A2;

int redValue = 0, greenValue = 0, blueValue = 0;
int redSensorValue = 0, greenSensorValue = 0, blueSensorValue = 0;

void setup() {
  Serial.begin(9600);
  pinMode(greenLEDPin, OUTPUT);
  pinMode(redLEDPin, OUTPUT);
  pinMode(blueLEDPin, OUTPUT);
}

void loop() {
  redSensorValue = analogRead(redSensorPin);
  delay(5);
  greenSensorValue = analogRead(greenSensorPin);
  delay(5);
  blueSensorValue = analogRead(blueSensorPin);

  Serial.print("raw sensor values  red: ");
  Serial.print(redSensorValue);
  Serial.print("  green: ");
  Serial.print(greenSensorValue);
  Serial.print("  blue: ");
  Serial.println(blueSensorValue);

  // analogRead gives 0-1023, analogWrite needs 0-255
  redValue = redSensorValue / 4;
  greenValue = greenSensorValue / 4;
  blueValue = blueSensorValue / 4;

  analogWrite(redLEDPin, redValue);
  analogWrite(greenLEDPin, greenValue);
  analogWrite(blueLEDPin, blueValue);
}
` },

      { n: 5, status: "planned", difficulty: 2,
        original: "Mood Cue",
        title: { fr: "Indicateur d’humeur", ar: "مؤشر المزاج بالمحرك" },
        desc:  { fr: "Un potentiomètre fait tourner un servomoteur qui pointe vers mon humeur du jour sur un cadran dessiné.",
                 ar: "مقاومة متغيّرة تحرّك محرك سيرفو ليشير إلى مزاجي على قرص مرسوم." },
        parts: ["board", "breadboard", "servo", "pot"],
        words: [ { en: "Servo", fr: "servomoteur", ar: "محرك سيرفو" },
                 { en: "Angle", fr: "angle", ar: "زاوية" } ],
        photo: "", video: "", wokwi: "", code: "" },

      { n: 6, status: "planned", difficulty: 2,
        original: "Light Theremin",
        title: { fr: "Thérémine lumineux", ar: "آلة الثيرمين الضوئية" },
        desc:  { fr: "Je joue de la musique sans toucher : ma main change la lumière reçue et donc la hauteur du son.",
                 ar: "أعزف دون لمس: تغيّر يدي كمية الضوء فتتغيّر حدّة الصوت." },
        parts: ["board", "breadboard", "piezo", "photoresistor", "resistor"],
        words: [ { en: "Frequency", fr: "fréquence", ar: "تردّد" },
                 { en: "Piezo", fr: "piézo", ar: "بيزو" } ],
        photo: "", video: "", wokwi: "", code: "" },

      { n: 7, status: "planned", difficulty: 2,
        original: "Keyboard Instrument",
        title: { fr: "Clavier musical", ar: "لوحة المفاتيح الموسيقية" },
        desc:  { fr: "Quatre boutons deviennent un petit piano : chaque touche joue une note différente.",
                 ar: "أربعة أزرار تتحول إلى بيانو صغير: كل زر ينتج نغمة مختلفة." },
        parts: ["board", "breadboard", "piezo", "button", "resistor"],
        words: [ { en: "Note", fr: "note", ar: "نغمة" },
                 { en: "Tone", fr: "tonalité", ar: "نبرة صوتية" } ],
        photo: "", video: "", wokwi: "", code: "" },

      { n: 8, status: "planned", difficulty: 2,
        original: "Digital Hourglass",
        title: { fr: "Sablier numérique", ar: "الساعة الرملية الرقمية" },
        desc:  { fr: "Six LED s’allument l’une après l’autre comme du sable qui tombe, et un capteur d’inclinaison relance le temps.",
                 ar: "ست لمبات تضيء واحدة تلو الأخرى كالرمل المتساقط، وحساس الميل يعيد التوقيت." },
        parts: ["board", "breadboard", "led", "resistor", "tilt"],
        words: [ { en: "Timer", fr: "minuteur", ar: "مؤقّت" },
                 { en: "Tilt Sensor", fr: "capteur d’inclinaison", ar: "حساس الميل" } ],
        photo: "", video: "", wokwi: "", code: "" },

      { n: 9, status: "planned", difficulty: 2,
        original: "Motorized Pinwheel",
        title: { fr: "Moulinet motorisé", ar: "المروحة الكهربائية" },
        desc:  { fr: "Un bouton fait tourner un moulinet avec un moteur, grâce à un transistor qui laisse passer plus de courant.",
                 ar: "زر يشغّل مروحة بمحرك، بفضل ترانزستور يسمح بمرور تيار أكبر." },
        parts: ["board", "breadboard", "motor", "transistor", "diode", "button"],
        words: [ { en: "Motor", fr: "moteur", ar: "محرك" },
                 { en: "Transistor", fr: "transistor", ar: "ترانزستور" } ],
        photo: "", video: "", wokwi: "", code: "" },

      { n: 10, status: "planned", difficulty: 3,
        original: "Zoetrope",
        title: { fr: "Zootrope", ar: "الزوتروب المتحرك" },
        desc:  { fr: "Un disque tournant fait « bouger » des dessins : je commande la vitesse et le sens du moteur.",
                 ar: "قرص دوّار يجعل الرسوم تتحرك: أتحكم في سرعة المحرك واتجاهه." },
        parts: ["board", "breadboard", "motor", "hbridge", "button", "pot"],
        words: [ { en: "H-Bridge", fr: "pont en H", ar: "جسر H" },
                 { en: "Direction", fr: "sens", ar: "اتجاه" } ],
        photo: "", video: "", wokwi: "", code: "" },

      { n: 11, status: "planned", difficulty: 3,
        original: "Crystal Ball",
        title: { fr: "Boule de cristal", ar: "الكرة البلورية بشاشة LCD" },
        desc:  { fr: "J’agite la boule : l’écran LCD affiche une réponse magique choisie au hasard.",
                 ar: "أهزّ الكرة فتعرض شاشة LCD جوابًا سحريًا يُختار عشوائيًا." },
        parts: ["board", "breadboard", "lcd", "tilt", "pot", "resistor"],
        words: [ { en: "Display", fr: "affichage", ar: "شاشة عرض" },
                 { en: "Random", fr: "aléatoire", ar: "عشوائي" } ],
        photo: "", video: "", wokwi: "", code: "" },

      { n: 12, status: "planned", difficulty: 3,
        original: "Knock Lock",
        title: { fr: "Serrure secrète", ar: "القفل السري بالطرق" },
        desc:  { fr: "Un code secret fait de coups sur la boîte : un capteur piézo écoute et un servomoteur ouvre le verrou.",
                 ar: "رمز سرّي من طرقات على الصندوق: حساس بيزو يسمع ومحرك سيرفو يفتح القفل." },
        parts: ["board", "breadboard", "piezo", "servo", "led", "button", "resistor"],
        words: [ { en: "Threshold", fr: "seuil", ar: "عتبة" },
                 { en: "Knock", fr: "coup", ar: "طَرق" } ],
        photo: "", video: "", wokwi: "", code: "" },

      { n: 13, status: "planned", difficulty: 3,
        original: "Touchy-Feely Lamp",
        title: { fr: "Lampe tactile", ar: "المصباح اللمسي" },
        desc:  { fr: "Je touche du papier aluminium et la lampe change : le capteur capacitif détecte ma main sans bouton.",
                 ar: "ألمس ورق الألمنيوم فيتغيّر المصباح: الحساس السعوي يشعر بيدي دون زر." },
        parts: ["board", "breadboard", "foil", "led", "resistor"],
        words: [ { en: "Capacitive", fr: "capacitif", ar: "سعوي" },
                 { en: "Library", fr: "bibliothèque", ar: "مكتبة برمجية" } ],
        photo: "", video: "", wokwi: "", code: "" },

      { n: 14, status: "planned", difficulty: 3,
        original: "Tweak the Arduino Logo",
        title: { fr: "Contrôler le logo Arduino", ar: "التحكم في الشعار عبر الحاسوب" },
        desc:  { fr: "L’Arduino parle à l’ordinateur : je bouge et déforme le logo Arduino à l’écran avec un potentiomètre et un bouton.",
                 ar: "يتحدث Arduino مع الحاسوب: أحرّك الشعار على الشاشة وأشوّهه بمقاومة متغيّرة وزر." },
        parts: ["board", "usb", "pot", "button", "resistor"],
        words: [ { en: "Serial", fr: "communication série", ar: "اتصال تسلسلي" },
                 { en: "Processing", fr: "Processing (logiciel)", ar: "برنامج Processing" } ],
        photo: "", video: "", wokwi: "", code: "" },

      { n: 15, status: "planned", difficulty: 3,
        original: "Hacking Buttons",
        title: { fr: "Pirater des boutons", ar: "التحكم في الأزرار الإلكترونية" },
        desc:  { fr: "Mon Arduino « appuie » à ma place sur le bouton d’un autre appareil, grâce à un optocoupleur.",
                 ar: "يضغط Arduino بدلًا مني على زر جهاز آخر، بفضل العازل الضوئي." },
        parts: ["board", "breadboard", "optocoupler", "resistor"],
        words: [ { en: "Optocoupler", fr: "optocoupleur", ar: "عازل ضوئي" },
                 { en: "Hack", fr: "bidouiller", ar: "يعدّل ويتحكم" } ],
        photo: "", video: "", wokwi: "", code: "" }
    ]
  },

  /* ============================================================
     🥈 PISTE 2 — ELEGOO UNO R3 Project Super Starter Kit / المسار الثاني
     (prochaine étape : les cartes s’ouvriront avec des détails plus tard)
     ============================================================ */
  kit2: {
    name: { fr: "ELEGOO UNO R3 Project Super Starter Kit", ar: "طقم ELEGOO UNO R3 المتقدّم" },
    modules: [
      { icon: "📏", parts: ["ultrasonic"],
        title: { fr: "Capteur ultrason HC-SR04", ar: "حساس المسافة بالموجات فوق الصوتية HC-SR04" },
        desc:  { fr: "Mesurer une distance avec le son, comme une chauve-souris.", ar: "قياس المسافة بالصوت مثل الخفاش." },
        words: [ { en: "Ultrasonic Distance", fr: "distance par ultrasons", ar: "مسافة بالموجات فوق الصوتية" } ] },
      { icon: "🖥️", parts: ["lcd"],
        title: { fr: "Écran LCD1602", ar: "شاشة LCD1602" },
        desc:  { fr: "Afficher mes messages et mes mesures sur 2 lignes de 16 caractères.", ar: "عرض رسائلي وقياساتي على سطرين من 16 حرفًا." },
        words: [ { en: "Display", fr: "affichage", ar: "شاشة عرض" } ] },
      { icon: "📡", parts: ["ir"],
        title: { fr: "Télécommande infrarouge (IR)", ar: "جهاز التحكم بالأشعة تحت الحمراء" },
        desc:  { fr: "Commander mes montages à distance avec une télécommande.", ar: "التحكم في مشاريعي عن بُعد بجهاز تحكم." },
        words: [ { en: "Infrared", fr: "infrarouge", ar: "أشعة تحت حمراء" } ] },
      { icon: "🦾", parts: ["stepper", "servo"],
        title: { fr: "Moteur pas-à-pas & servomoteur", ar: "محرك الخطوة بخطوة ومحرك السيرفو" },
        desc:  { fr: "Faire tourner un axe avec précision, pas après pas ou à un angle choisi.", ar: "تدوير محور بدقة، خطوة بعد خطوة أو بزاوية محددة." },
        words: [ { en: "Stepper Motor", fr: "moteur pas-à-pas", ar: "محرك خطوي" },
                 { en: "Servo", fr: "servomoteur", ar: "محرك سيرفو" } ] },
      { icon: "🕹️", parts: ["joystick", "rgb"],
        title: { fr: "Joystick & LED RVB", ar: "عصا التحكم و LED ثلاثي الألوان" },
        desc:  { fr: "Piloter les couleurs et les mouvements avec une manette.", ar: "التحكم في الألوان والحركة بعصا تحكم." },
        words: [ { en: "Joystick", fr: "manette", ar: "عصا تحكم" },
                 { en: "RGB", fr: "rouge-vert-bleu", ar: "أحمر-أخضر-أزرق" } ] }
    ]
  }
};
