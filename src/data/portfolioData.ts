export type Lang = 'tr' | 'en';

export type MaterialCategory = 'all' | 'speaking' | 'reading' | 'game';

export interface HeroSlide {
  src: string;
  objectPositionClass: string;
  alt: Record<Lang, string>;
  caption: Record<Lang, string>;
}

export interface AccordionPillar {
  id: string;
  title: Record<Lang, string>;
  body: Record<Lang, string>;
}

export interface MaterialItem {
  id: string;
  category: Exclude<MaterialCategory, 'all'>;
  icon: 'brain' | 'messages' | 'gamepad' | 'analytics';
  title: Record<Lang, string>;
  desc: Record<Lang, string>;
  meta: Record<Lang, string>;
  modalMeta: Record<Lang, string>;
  modalTitle: Record<Lang, string>;
  modalDesc: Record<Lang, string>;
  modalFlow: Record<Lang, string>;
}

export interface CertificateItem {
  meta: Record<Lang, string>;
  title: Record<Lang, string>;
  desc: Record<Lang, string>;
}

export interface CourseItem {
  code: string;
  name: string;
  credits: string;
}

export interface ClubItem {
  meta: Record<Lang, string>;
  title: Record<Lang, string>;
  desc: Record<Lang, string>;
}

export const LINKEDIN_URL = 'https://www.linkedin.com/in/myakinn/';

export const HERO_SLIDES: HeroSlide[] = [
  {
    src: '/images/gallery/gallery-4.jpg',
    objectPositionClass: 'object-center',
    alt: {
      tr: 'Civil Game Jam etkinliğinde sunum ve ekip sohbeti',
      en: 'Presentation and team discussion at Civil Game Jam',
    },
    caption: {
      tr: 'Civil Game Jam — Ekip Sohbeti',
      en: 'Civil Game Jam — Team Discussion',
    },
  },
  {
    src: '/images/gallery/gallery-5.jpg',
    objectPositionClass: 'object-center',
    alt: {
      tr: 'Civil Game Jam sırasında laptop başında ekip çalışması',
      en: 'Hands-on team collaboration with laptop at Civil Game Jam',
    },
    caption: {
      tr: 'Civil Game Jam — Ekip Çalışması',
      en: 'Civil Game Jam — Team Collaboration',
    },
  },
  {
    src: '/images/gallery/gallery-6.jpg',
    objectPositionClass: 'object-center',
    alt: {
      tr: 'ODTÜ KALTEV standı yanında mikrofonla konuşma',
      en: 'Speaking with microphone next to ODTÜ KALTEV banner',
    },
    caption: {
      tr: 'ODTÜ KALTEV — Sahne Sunumu',
      en: 'ODTÜ KALTEV — Stage Presentation',
    },
  },
  {
    src: '/images/gallery/gallery-7.jpg',
    objectPositionClass: 'object-center',
    alt: {
      tr: 'Civil Game Jam etkinlik hatıra karesi',
      en: 'Civil Game Jam event commemorative portrait',
    },
    caption: {
      tr: 'Civil Game Jam — Hatıra Karesi',
      en: 'Civil Game Jam — Event Portrait',
    },
  },
];

export const PILLARS: AccordionPillar[] = [
  {
    id: 'pillar-1',
    title: {
      tr: '01 — Bilişsel Yük Yönetimi ve Bilgi Edinimi',
      en: '01 — Cognitive Load & Knowledge Acquisition',
    },
    body: {
      tr: 'Öğrenme ortamlarında çalışma belleğinin sınırlarına saygılı, gereksiz görsel ve metinsel karmaşadan arındırılmış adım adım ders akışları tasarlarım.',
      en: 'I structure step-by-step lesson flows that respect working memory limits and remove unnecessary visual or textual clutter.',
    },
  },
  {
    id: 'pillar-2',
    title: {
      tr: '02 — Nörobilim, Veri Bilimi ve EdTech Sentezi',
      en: '02 — Neuroscience, Data Science & EdTech Synthesis',
    },
    body: {
      tr: 'Bilginin kodlanması ve geri çağrılması süreçlerini veri bilimi ve makine öğrenmesi yaklaşımlarıyla destekleyerek uyarlanabilir pratikler üretirim.',
      en: 'I combine cognitive psychology with data science and machine learning approaches to model retention and adaptive practice.',
    },
  },
  {
    id: 'pillar-3',
    title: {
      tr: '03 — Teknolojiyle Optimize Edilmiş Sınıf Pratiği',
      en: '03 — Technology-Optimized Classroom Practice',
    },
    body: {
      tr: 'ELT sınıf içi etkileşimini yazılım geliştirme geçmişimle birleştirerek öğrencinin dikkatini koruyan pratik araçlar geliştirmeyi hedeflerim.',
      en: 'I bridge ELT pedagogy with software development to build practical tools that keep learners focused and engaged.',
    },
  },
];

export const MATERIALS: MaterialItem[] = [
  {
    id: 'prep-pilot',
    category: 'reading',
    icon: 'brain',
    title: {
      tr: 'Prep Pilot — Instructional Intelligence',
      en: 'Prep Pilot — Instructional Intelligence',
    },
    desc: {
      tr: '24 saatlik EdTech Hackathon’da geliştirilen yapay zeka destekli öğretim platformu.',
      en: 'AI-assisted instructional intelligence platform built in a 24-hour EdTech Hackathon.',
    },
    meta: {
      tr: 'Kas 2026 • EdTech Hackathon',
      en: 'Nov 2026 • EdTech Hackathon',
    },
    modalMeta: {
      tr: 'KAS 2026 • ODTÜ KALTEV EdTech HACKATHON',
      en: 'NOV 2026 • ODTÜ KALTEV EdTech HACKATHON',
    },
    modalTitle: {
      tr: 'Prep Pilot — AI-Assisted Instructional Intelligence Platform',
      en: 'Prep Pilot — AI-Assisted Instructional Intelligence Platform',
    },
    modalDesc: {
      tr: '24 saatlik EdTech Hackathon’da iki yazılım mühendisiyle birlikte ürün stratejisi, UX akışı ve pedagojik mimarisine liderlik ettiğim öğretim zekası platformu.',
      en: 'Led product strategy, UX flow, and pedagogical architecture alongside two software engineers in a 24-hour EdTech Hackathon.',
    },
    modalFlow: {
      tr: 'Material Analysis & Draft Fix Engine → Misconception-Driven Quiz Builder → Data Purity ("I Don’t Know" Kuralı) → Classroom Insights Heatmap.',
      en: 'Material Analysis & Draft Fix Engine → Misconception-Driven Quiz Builder → Data Purity ("I Don’t Know" Rule) → Classroom Insights Heatmap.',
    },
  },
  {
    id: 'rol-kartlari',
    category: 'speaking',
    icon: 'messages',
    title: {
      tr: 'Bilişsel Yük Dostu Konuşma Kartları',
      en: 'Cognitive-Load-Friendly Speaking Cards',
    },
    desc: {
      tr: 'Çalışma belleğini yormayan kademeli iskele yapısıyla ikili konuşma seti.',
      en: 'Pair-work conversation cards with working-memory-friendly prompts and progressive scaffolding.',
    },
    meta: {
      tr: 'A2–B1 • 40 dk',
      en: 'A2–B1 • 40 min',
    },
    modalMeta: {
      tr: 'A2–B1 • Öğrenme Tasarımı • 40 dk',
      en: 'A2–B1 • Learning Design • 40 min',
    },
    modalTitle: {
      tr: 'Bilişsel Yük Dostu Konuşma Kartları',
      en: 'Cognitive-Load-Friendly Speaking Cards',
    },
    modalDesc: {
      tr: 'Çalışma belleğini yormayan sadeleştirilmiş ipuçları ve kademeli iskele (scaffolding) yapısıyla hazırlanan ikili konuşma kartları.',
      en: 'Pair-work conversation cards built with working-memory-friendly prompts and progressive scaffolding.',
    },
    modalFlow: {
      tr: '8 dk odak ısınması → 22 dk kademeli diyalog pratiği → 10 dk akran geri bildirimi.',
      en: '8 min focus warm-up → 22 min scaffolded dialogue → 10 min peer feedback.',
    },
  },
  {
    id: 'hikaye-kupleri',
    category: 'game',
    icon: 'gamepad',
    title: {
      tr: 'Aralıklı Tekrar & Zihin Haritası Kiti',
      en: 'Spaced Repetition & Mind Map Kit',
    },
    desc: {
      tr: 'Aktif geri çağırma (active recall) tekniklerini oyunlaştıran sınıf aktivitesi.',
      en: 'Gamified classroom activity combining active recall and visual association for stronger retention.',
    },
    meta: {
      tr: 'B1 • 35 dk',
      en: 'B1 • 35 min',
    },
    modalMeta: {
      tr: 'B1 • Nörobilim & Oyun • 35 dk',
      en: 'B1 • Neuroscience & Games • 35 min',
    },
    modalTitle: {
      tr: 'Aralıklı Tekrar & Zihin Haritası Kiti',
      en: 'Spaced Repetition & Mind Map Kit',
    },
    modalDesc: {
      tr: 'Aktif geri çağırma (active recall) ve görsel çağrışım tekniklerini oyunlaştırarak kelime kalıcılığını artıran sınıf aktivitesi.',
      en: 'Gamified classroom activity combining active recall and visual association for stronger vocabulary retention.',
    },
    modalFlow: {
      tr: '5 dk kural tanıtımı → 20 dk grup zihin haritası → 10 dk aktif geri çağırma turu.',
      en: '5 min rule intro → 20 min group mind-mapping → 10 min active recall round.',
    },
  },
  {
    id: 'yazma-rubrigi',
    category: 'reading',
    icon: 'analytics',
    title: {
      tr: 'Bilgi Edinimi Öz Değerlendirme Rubriği',
      en: 'Knowledge Acquisition Self-Assessment Rubric',
    },
    desc: {
      tr: 'Dikkat kırılma noktalarını ve tekrar ihtiyaçlarını takip eden sade öğrenci rubriği.',
      en: 'Streamlined student rubric for tracking comprehension levels and attention drop-offs.',
    },
    meta: {
      tr: 'B1+ • 30 dk',
      en: 'B1+ • 30 min',
    },
    modalMeta: {
      tr: 'B1+ • EdTech & Veri • 30 dk',
      en: 'B1+ • EdTech & Data • 30 min',
    },
    modalTitle: {
      tr: 'Bilgi Edinimi Öz Değerlendirme Rubriği',
      en: 'Knowledge Acquisition Self-Assessment Rubric',
    },
    modalDesc: {
      tr: 'Öğrencilerin kendi anlama düzeylerini, dikkat kırılma noktalarını ve tekrar ihtiyaçlarını takip etmelerini sağlayan sade rubrik.',
      en: 'Streamlined student rubric for tracking comprehension levels, attention drop-offs, and spaced review needs.',
    },
    modalFlow: {
      tr: '10 dk öz kontrol → 15 dk hedef belirleme → 5 dk sonraki oturum planı.',
      en: '10 min self-check → 15 min goal setting → 5 min next-session plan.',
    },
  },
];

export const CERTIFICATES: CertificateItem[] = [
  {
    meta: {
      tr: 'Ağu 2026 – Günümüz • Lisans',
      en: 'Aug 2026 – Present • Undergraduate',
    },
    title: {
      tr: 'İngilizce Öğretmenliği (TEFL / ESL)',
      en: 'B.A. in Teaching English as a Foreign Language (TEFL / ESL)',
    },
    desc: {
      tr: 'Dil öğretimi, eğitim bilimleri ve bilişsel öğrenme temelli lisans eğitimi.',
      en: 'Undergraduate studies focused on language acquisition, educational science, and cognitive learning.',
    },
  },
  {
    meta: {
      tr: 'Kaggle • 2022–2023 (14 Sertifika)',
      en: 'Kaggle • 2022–2023 (14 Certifications)',
    },
    title: {
      tr: 'Introduction to Programming & Pandas',
      en: 'Introduction to Programming & Pandas',
    },
    desc: {
      tr: 'Veri analizi, Python temelleri ve makine öğrenmesi hazırlığı için tamamlanan Kaggle teknik sertifikaları.',
      en: 'Technical certifications completed on Kaggle for Python fundamentals, data analysis, and machine learning readiness.',
    },
  },
  {
    meta: {
      tr: 'Burslar • May 2023 & Mar 2022',
      en: 'Scholarships • May 2023 & Mar 2022',
    },
    title: {
      tr: 'Academic Excellence Scholar (USM) & Provost Scholar (SIUE)',
      en: 'Academic Excellence Scholar (USM) & Provost Scholar (SIUE)',
    },
    desc: {
      tr: 'The University of Southern Mississippi ve Southern Illinois University Edwardsville’den 4 yıllık tam eğitim bursu.',
      en: 'Four-year full-tuition incoming freshman scholarships awarded by The University of Southern Mississippi and SIUE.',
    },
  },
  {
    meta: {
      tr: 'Sınav Skorları • SAT & EPE',
      en: 'Test Scores • SAT & EPE',
    },
    title: {
      tr: 'SAT 1400/1600 (780 Math) & METU EPE 74/100',
      en: 'SAT 1400/1600 (780 Math) & METU EPE 74/100',
    },
    desc: {
      tr: 'Yüksek analitik/sayısal yeterlilik ve İngilizce yeterlilik skoru; hedef: MBE / Educational Neuroscience MS–PhD.',
      en: 'Strong quantitative/analytical foundation; primary academic target: MS/PhD in Mind, Brain, and Education (MBE).',
    },
  },
];

export const COURSES: CourseItem[] = [
  { code: 'EFL 123', name: 'Listening & Pronunciation', credits: '(3-0) 3' },
  { code: 'EFL 125', name: 'Advanced Reading & Writing I', credits: '(3-0) 3' },
  { code: 'EFL 130', name: 'Introduction to Literature', credits: '(3-0) 3' },
  { code: 'EDUS 200', name: 'Introduction to Education', credits: '(3-0) 3' },
  { code: 'TUR 103', name: 'Turkish I: Written Communication', credits: '(2-0) 2' },
  { code: 'CNG 100', name: 'Intro. to Info. Tech. & Applications', credits: '(2-0) NC' },
];

export const CLUBS: ClubItem[] = [
  {
    meta: {
      tr: 'Eki 2026 • Gönüllü (Teşekkür Belgesi)',
      en: 'Oct 2026 • Volunteer (Certificate of Appreciation)',
    },
    title: {
      tr: 'Civil Game Jam 2026',
      en: 'Civil Game Jam 2026',
    },
    desc: {
      tr: '48 saatlik oyun geliştirme maratonunun lojistik ve ekip koordinasyonunu destekleyerek geliştirici topluluğuyla iş birliği ortamı sağladım.',
      en: 'Supported logistics and team collaboration during a 48-hour game development marathon.',
    },
  },
  {
    meta: {
      tr: 'Aktif • Erken Aşama Ekip Üyesi',
      en: 'Active • Early-Stage Team Member',
    },
    title: {
      tr: 'rekabetli.com',
      en: 'rekabetli.com',
    },
    desc: {
      tr: 'Erken beyin fırtınası aşamasındaki ekipte yeni üye olarak ürün kurgusu ve kullanıcı deneyimi üzerine katkı sağlıyorum.',
      en: 'Joined in the early brainstorming stage, contributing product thinking and learning-centered user experience.',
    },
  },
  {
    meta: {
      tr: 'Hazırlık • Girişimcilik',
      en: 'Preparing • Entrepreneurship',
    },
    title: {
      tr: 'METU Stars Explore & Topluluklar',
      en: 'METU Stars Explore & Communities',
    },
    desc: {
      tr: 'Odak ve çalışma belleği dostu EdTech girişim konseptimi ve yerel geliştirici toplulukları için platform fikirlerimi geliştiriyorum.',
      en: 'Developing a focus-friendly EdTech startup concept alongside platform ideas for local developer communities.',
    },
  },
];

export const UI_COPY = {
  tr: {
    pageTitle: 'Mehmet Yiğit Akın (@myakinn) — ELT, Nörobilim & EdTech',
    navAria: 'Ana gezinme',
    navHome: 'Giriş',
    navApproach: 'Yaklaşımım',
    navMaterials: 'Materyaller',
    navAcademic: 'Akademik',
    navCommunity: 'Topluluk',
    navContact: 'İletişim',
    drawerEyebrow: 'Gezinme',
    drawerSocialsLabel: 'Bağlantılar',
    cursorViewLabel: 'İncele',
    footerTimeLabel: 'Yerel Saat (Kıbrıs)',
    menuOpenAria: 'Menüyü aç',
    menuCloseAria: 'Menüyü kapat',
    langGroupAria: 'Dil seçimi / Language',
    locLine1: 'Kuzey Kıbrıs’ta',
    locLine2: 'METU NCC',
    heroDesc:
      'Nörobilim, veri bilimi, eğitim bilimleri ve psikolojinin kesişiminde öğrenme tasarımı.',
    roleLine1: 'Öğrenme Tasarımcısı &',
    roleLine2: 'EdTech Geliştirici',
    prevPhotoAria: 'Önceki fotoğraf',
    nextPhotoAria: 'Sonraki fotoğraf',
    photoTablistAria: 'Fotoğraf seçimi',
    photoLabelPrefix: 'Fotoğraf',
    appTitle:
      'İnsan zihninin bilgiyi nasıl işlediğini ve teknolojinin öğrenmeyi nasıl optimize edebileceğini araştırıyorum.',
    appDesc:
      'Çocukluktan gelen yazılım geliştirme temelim ve veri bilimi/makine öğrenmesi deneyimimle; bilişsel aşırı yüklenmeyi (cognitive overload) azaltan, bilime dayalı öğrenme deneyimleri kurguluyorum.',
    appCta: 'Materyaller',
    matEyebrow: 'Seçili Çalışmalar',
    matHeading: 'Hazırladığım Materyaller',
    matFilterAria: 'Materyal kategorileri',
    filters: [
      { key: 'all' as MaterialCategory, label: 'Tümü' },
      { key: 'speaking' as MaterialCategory, label: 'Öğrenme Tasarımı' },
      { key: 'reading' as MaterialCategory, label: 'EdTech & Veri' },
      { key: 'game' as MaterialCategory, label: 'Nörobilim & Oyun' },
    ],
    inspectBtn: 'İncele',
    certEyebrow: 'Lisans, Burslar & Sertifikalar',
    certHeading: 'Sertifikalar & Akademik Başarılar',
    coursesEyebrow: '2026 Güz Dönemi • 1. Sınıf',
    coursesHeading: 'Bu Dönem Aldığım Dersler',
    coursesMeta: '6 Ders · Kredili & Zorunlu',
    clubEyebrow: 'Gönüllülük & Girişim',
    clubHeading: 'Kulüp & Topluluk Deneyimlerim',
    clubSub:
      'Etkinlik gönüllülüğü, erken aşama ürün ekipleri ve yerel geliştirici toplulukları.',
    footerLine1: 'Birlikte öğrenme',
    footerLine2: 'deneyimleri tasarlayalım',
    footerCta: 'İletişime Geç',
    footerSettings: 'Dil & Görünüm Ayarları',
    footerVerLabel: 'Versiyon',
    footerLocLabel: 'Araştırma Odağı',
    footerNav: [
      { href: '#yaklasimim', label: 'Yaklaşımım' },
      { href: '#materyaller', label: 'Materyaller' },
      { href: '#sertifikalar', label: 'Akademik' },
      { href: '#kulupler', label: 'Topluluk' },
    ],
    modalCloseAria: 'Kapat',
    modalFlowLabel: 'Ders Akışı Özeti',
    modalDone: 'Anladım',
    settingsModal: {
      eyebrow: 'Tercihler',
      title: 'Dil & Görünüm Ayarları',
      desc: 'Arayüz dilini ve okuma/hareket tercihlerini anlık olarak özelleştirin.',
      langLabel: 'Arayüz Dili',
      langHint: 'Tüm sayfa içeriği ve materyal önizlemeleri seçili dile göre güncellenir.',
      motionLabel: 'Azaltılmış Hareket (Reduced Motion)',
      motionHint: 'Galeri otomatik geçişini duraklatır ve arayüz animasyonlarını sadeleştirir.',
      densityLabel: 'Yerleşim Yoğunluğu',
      densityComfort: 'Rahat',
      densityCompact: 'Kompakt',
      focusLabel: 'Yüksek Kontrast Odak Çerçevesi',
      focusHint: 'Klavye ile gezinirken daha belirgin odak halkası gösterir.',
      resetBtn: 'Varsayılana Sıfırla',
      doneBtn: 'Kaydet ve Kapat',
    },
  },
  en: {
    pageTitle: 'Mehmet Yiğit Akın (@myakinn) — ELT, Neuroscience & EdTech',
    navAria: 'Main navigation',
    navHome: 'Home',
    navApproach: 'Approach',
    navMaterials: 'Materials',
    navAcademic: 'Academic',
    navCommunity: 'Community',
    navContact: 'Contact',
    drawerEyebrow: 'Navigation',
    drawerSocialsLabel: 'Socials',
    cursorViewLabel: 'View',
    footerTimeLabel: 'Local Time (Cyprus)',
    menuOpenAria: 'Open menu',
    menuCloseAria: 'Close menu',
    langGroupAria: 'Language selection',
    locLine1: 'Located in',
    locLine2: 'METU NCC, Cyprus',
    heroDesc:
      'Working at the crossroads of Neuroscience, Data Science, Educational Science, and Psychology.',
    roleLine1: 'Learning Designer &',
    roleLine2: 'EdTech Builder',
    prevPhotoAria: 'Previous photo',
    nextPhotoAria: 'Next photo',
    photoTablistAria: 'Select photo',
    photoLabelPrefix: 'Photo',
    appTitle:
      'Exploring how human minds process information and how technology can optimize learning.',
    appDesc:
      'Backed by a childhood foundation in software development and practical experience in data science and machine learning, I design evidence-based learning experiences that reduce cognitive overload.',
    appCta: 'Materials',
    matEyebrow: 'Selected Work',
    matHeading: 'Prepared Materials',
    matFilterAria: 'Material categories',
    filters: [
      { key: 'all' as MaterialCategory, label: 'All' },
      { key: 'speaking' as MaterialCategory, label: 'Learning Design' },
      { key: 'reading' as MaterialCategory, label: 'EdTech & Data' },
      { key: 'game' as MaterialCategory, label: 'Neuroscience & Games' },
    ],
    inspectBtn: 'Inspect',
    certEyebrow: 'Degree, Honors & Certifications',
    certHeading: 'Certificates & Academic Journey',
    coursesEyebrow: 'Fall 2026 • First Year',
    coursesHeading: 'Current Semester Coursework',
    coursesMeta: '6 Courses · Required & Credit',
    clubEyebrow: 'Volunteering & Ventures',
    clubHeading: 'Clubs & Community Experience',
    clubSub:
      'Event volunteering, early-stage product teams, and local developer communities.',
    footerLine1: 'Let’s design',
    footerLine2: 'better learning together',
    footerCta: 'Get in touch',
    footerSettings: 'Language & Display Settings',
    footerVerLabel: 'Version',
    footerLocLabel: 'Research Focus',
    footerNav: [
      { href: '#yaklasimim', label: 'Approach' },
      { href: '#materyaller', label: 'Materials' },
      { href: '#sertifikalar', label: 'Academic' },
      { href: '#kulupler', label: 'Community' },
    ],
    modalCloseAria: 'Close',
    modalFlowLabel: 'Lesson Flow Summary',
    modalDone: 'Got it',
    settingsModal: {
      eyebrow: 'Preferences',
      title: 'Language & Display Settings',
      desc: 'Customize interface language, motion, and reading comfort in real time.',
      langLabel: 'Interface Language',
      langHint: 'Updates all page content and material previews immediately.',
      motionLabel: 'Reduced Motion',
      motionHint: 'Pauses gallery auto-advance and minimizes interface transitions.',
      densityLabel: 'Layout Density',
      densityComfort: 'Comfortable',
      densityCompact: 'Compact',
      focusLabel: 'High-Contrast Focus Ring',
      focusHint: 'Shows a stronger cobalt focus indicator for keyboard navigation.',
      resetBtn: 'Reset Defaults',
      doneBtn: 'Save & Close',
    },
  },
};
