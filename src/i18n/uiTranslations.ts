export type LangCode = 'en' | 'fr' | 'es' | 'de' | 'it' | 'pt' | 'ru' | 'ja' | 'zh' | 'ar';

export const LANGUAGES: { code: LangCode; label: string; flag: string }[] = [
  { code: 'en', label: 'English', flag: '🇬🇧' },
  { code: 'fr', label: 'Français', flag: '🇫🇷' },
  { code: 'es', label: 'Español', flag: '🇪🇸' },
  { code: 'de', label: 'Deutsch', flag: '🇩🇪' },
  { code: 'it', label: 'Italiano', flag: '🇮🇹' },
  { code: 'pt', label: 'Português', flag: '🇵🇹' },
  { code: 'ru', label: 'Русский', flag: '🇷🇺' },
  { code: 'ja', label: '日本語', flag: '🇯🇵' },
  { code: 'zh', label: '中文', flag: '🇨🇳' },
  { code: 'ar', label: 'العربية', flag: '🇸🇦' },
];

export interface UiStrings {
  searchPlaceholder: string;
  navDiscovery: string;
  sidebarGettingStarted: string;
  sidebarOverview: string;
  sidebarInstall: string;
  sidebarEmojis: string;
  sidebarFeatures: string;
  sidebarPreviews: string;
  sidebarCommands: string;
  sidebarAntiraid: string;
  sidebarTempvoice: string;
  sidebarDevelopers: string;
  sidebarArch: string;
  sidebarI18n: string;
  heroSubtitle: string;
  storyTitle: string;
  storyBody: string;
  ctaInstall: string;
  ctaCommands: string;
  statCommands: string;
  statModules: string;
  statLanguages: string;
  statEmojis: string;
  installTitle: string;
  installDesc: string;
  step1Title: string;
  step1Desc: string;
  step2Title: string;
  step3Title: string;
  step4Title: string;
  emojisTitle: string;
  emojisDesc: string;
  recommended: string;
  previewsTitle: string;
  previewsDesc: string;
  commandsTitle: string;
  commandsDesc: string;
  allCategories: string;
  filterPlaceholder: string;
  antiraidTitle: string;
  antiraidDesc: string;
  tempvoiceTitle: string;
  tempvoiceDesc: string;
  channelControls: string;
  userControls: string;
  archTitle: string;
  archDesc: string;
  i18nTitle: string;
  i18nDesc: string;
  copy: string;
  copied: string;
}

const en: UiStrings = {
  searchPlaceholder: 'Search commands or modules... (⌘K)',
  navDiscovery: 'Discovery',
  sidebarGettingStarted: 'Getting Started',
  sidebarOverview: 'Overview',
  sidebarInstall: 'Installation',
  sidebarEmojis: 'Custom Emojis',
  sidebarFeatures: 'Bot Features',
  sidebarPreviews: 'Discord Previews',
  sidebarCommands: 'Commands',
  sidebarAntiraid: 'Anti-Raid Modules',
  sidebarTempvoice: 'Temp Voice & Media',
  sidebarDevelopers: 'Developers',
  sidebarArch: 'Architecture',
  sidebarI18n: '10 Languages',
  heroSubtitle: 'Verified Discord bot ecosystem for Ultra High Quality server management, anti-raid security, moderation, and temporary voice channels.',
  storyTitle: 'About UwUhq',
  storyBody: 'Originally listed on Discord App Discovery as a verified bot, UwUhq is a complete Discord bot ecosystem built for server protection, moderation, temporary voice hubs, and community tools. This documentation covers UwUhq as a whole—and the features, 59 commands, and self-hosting guide shown here are currently based on the open-source public release (UwUhq/Discord-Bot, MIT License).',
  ctaInstall: 'Install in 3 Minutes →',
  ctaCommands: 'Explore 59 Commands',
  statCommands: 'Slash & Prefix Commands',
  statModules: 'Protection Modules',
  statLanguages: 'Built-in Languages',
  statEmojis: 'Self-Contained Emojis',
  installTitle: 'Installation Guide',
  installDesc: 'Follow these steps to self-host UwUhq using its public open-source release (UwUhq/Discord-Bot) with Node.js or Docker.',
  step1Title: '1. Create & Configure Discord Bot',
  step1Desc: 'In the Discord Developer Portal, copy your Bot Token and enable all three Privileged Gateway Intents (Presence, Server Members, Message Content).',
  step2Title: '2. Clone & Install',
  step3Title: '3. Configure .env',
  step4Title: '4. Start & Verify',
  emojisTitle: 'Custom Emojis Setup (/setupemojis)',
  emojisDesc: 'UwUhq works out of the box with native Unicode emoji fallbacks. Run /setupemojis once to upload all 67 custom PNG/GIF icons and save their IDs automatically.',
  recommended: 'Recommended',
  previewsTitle: 'Interactive Discord Previews',
  previewsDesc: 'Test how UwUhq looks and behaves inside Discord using the interactive simulators below.',
  commandsTitle: 'Command Reference',
  commandsDesc: 'Search and filter all 59 slash & prefix commands currently available in UwUhq (public open-source release).',
  allCategories: 'All',
  filterPlaceholder: 'Filter by name, usage, permission...',
  antiraidTitle: 'Anti-Raid & Security Modules',
  antiraidDesc: 'Real-time protection listeners with burst detection, bypass lists (ownerlist → whitelist → independent), automated sanctions, and role permission lockdown.',
  tempvoiceTitle: 'Temporary Voice, Backups & Media',
  tempvoiceDesc: 'Join-to-create voice hubs with 12 interactive controls, full server backups (/backup), canvas welcome banners (/image), and custom embeds (/embed).',
  channelControls: 'Channel Controls',
  userControls: 'Member & Ownership Controls',
  archTitle: 'Codebase Architecture',
  archDesc: 'Modular object-oriented TypeScript/JavaScript structure under src/ for clean maintenance.',
  i18nTitle: 'Multi-Language Support (10 Languages)',
  i18nDesc: 'Per-language JSON bundles in locales/ cached in memory by LocaleService, with automatic guild locale detection.',
  copy: 'Copy',
  copied: 'Copied!',
};

const fr: UiStrings = {
  searchPlaceholder: 'Rechercher une commande ou un module... (⌘K)',
  navDiscovery: 'Discovery',
  sidebarGettingStarted: 'Démarrage',
  sidebarOverview: 'Présentation',
  sidebarInstall: 'Installation',
  sidebarEmojis: 'Emojis Custom',
  sidebarFeatures: 'Fonctionnalités',
  sidebarPreviews: 'Aperçus Discord',
  sidebarCommands: 'Commandes',
  sidebarAntiraid: 'Modules Anti-Raid',
  sidebarTempvoice: 'Vocaux Temp & Médias',
  sidebarDevelopers: 'Développeurs',
  sidebarArch: 'Architecture',
  sidebarI18n: '10 Langues',
  heroSubtitle: 'Bot Discord certifié pour la gestion de serveur, la sécurité anti-raid, la modération et les salons vocaux temporaires.',
  storyTitle: 'À propos d’UwUhq',
  storyBody: 'À l’origine certifié sur Discord App Discovery, UwUhq est un bot Discord complet conçu pour la protection de serveur, la modération, les vocaux temporaires et les outils communautaires. Cette documentation présente UwUhq dans son ensemble : les fonctionnalités, les 59 commandes et le guide d’installation affichés ici s’appuient actuellement sur son édition publique open-source (UwUhq/Discord-Bot, licence MIT).',
  ctaInstall: 'Installer en 3 minutes →',
  ctaCommands: 'Explorer les 59 commandes',
  statCommands: 'Commandes Slash & Prefix',
  statModules: 'Modules de protection',
  statLanguages: 'Langues intégrées',
  statEmojis: 'Emojis inclus',
  installTitle: 'Tutoriel d’installation',
  installDesc: 'Suivez ces étapes pour héberger UwUhq à partir de sa version publique open-source (UwUhq/Discord-Bot) avec Node.js ou Docker.',
  step1Title: '1. Créer & configurer le bot Discord',
  step1Desc: 'Dans le Discord Developer Portal, copiez votre Bot Token et activez les 3 Privileged Gateway Intents (Presence, Server Members, Message Content).',
  step2Title: '2. Cloner & installer',
  step3Title: '3. Configurer le fichier .env',
  step4Title: '4. Démarrer & tester',
  emojisTitle: 'Configuration des Emojis (/setupemojis)',
  emojisDesc: 'UwUhq fonctionne immédiatement grâce aux fallbacks Unicode. Lancez /setupemojis une seule fois pour uploader les 67 icônes PNG/GIF et enregistrer leurs IDs.',
  recommended: 'Recommandé',
  previewsTitle: 'Aperçus Discord interactifs',
  previewsDesc: 'Testez en direct le rendu et les boutons d’UwUhq tels qu’ils apparaissent sur Discord.',
  commandsTitle: 'Référence des Commandes',
  commandsDesc: 'Recherchez et filtrez les 59 commandes slash & prefix actuellement documentées sur la version publique d’UwUhq.',
  allCategories: 'Toutes',
  filterPlaceholder: 'Filtrer par nom, usage, permission...',
  antiraidTitle: 'Modules Anti-Raid & Sécurité',
  antiraidDesc: 'Protections en temps réel avec détection de rafales, hiérarchie de bypass (ownerlist → whitelist → independent), sanctions automatiques et verrouillage des permissions.',
  tempvoiceTitle: 'Vocaux Temporaires, Backups & Médias',
  tempvoiceDesc: 'Salons vocaux automatiques avec 12 contrôles interactifs, sauvegardes complètes (/backup), bannières canvas (/image) et embeds (/embed).',
  channelControls: 'Contrôles du salon',
  userControls: 'Contrôles des membres',
  archTitle: 'Architecture du code',
  archDesc: 'Structure modulaire orientée objet sous src/ pour une maintenance simple et claire.',
  i18nTitle: 'Support Multilingue (10 Langues)',
  i18nDesc: 'Fichiers JSON séparés par langue dans locales/, mis en cache mémoire au démarrage par LocaleService.',
  copy: 'Copier',
  copied: 'Copié !',
};

const es: UiStrings = {
  ...en,
  searchPlaceholder: 'Buscar comandos o módulos... (⌘K)',
  sidebarGettingStarted: 'Inicio',
  sidebarOverview: 'Resumen',
  sidebarInstall: 'Instalación',
  sidebarEmojis: 'Emojis',
  sidebarFeatures: 'Funciones',
  sidebarPreviews: 'Vistas previas Discord',
  sidebarCommands: 'Comandos',
  sidebarAntiraid: 'Módulos Anti-Raid',
  sidebarTempvoice: 'Voz Temporal',
  sidebarDevelopers: 'Desarrolladores',
  sidebarArch: 'Arquitectura',
  sidebarI18n: '10 Idiomas',
  ctaInstall: 'Instalar en 3 minutos →',
  ctaCommands: 'Explorar 59 comandos',
  installTitle: 'Guía de Instalación',
  commandsTitle: 'Referencia de Comandos',
  allCategories: 'Todos',
  antiraidTitle: 'Módulos Anti-Raid y Seguridad',
  copy: 'Copiar',
  copied: '¡Copiado!',
};

const de: UiStrings = {
  ...en,
  searchPlaceholder: 'Befehle oder Module suchen... (⌘K)',
  sidebarGettingStarted: 'Erste Schritte',
  sidebarOverview: 'Übersicht',
  sidebarInstall: 'Installation',
  sidebarEmojis: 'Eigene Emojis',
  sidebarFeatures: 'Funktionen',
  sidebarPreviews: 'Discord-Vorschau',
  sidebarCommands: 'Befehle',
  sidebarAntiraid: 'Anti-Raid-Module',
  sidebarTempvoice: 'Temp-Sprachkanäle',
  sidebarDevelopers: 'Entwickler',
  sidebarArch: 'Architektur',
  sidebarI18n: '10 Sprachen',
  ctaInstall: 'In 3 Minuten installieren →',
  ctaCommands: '59 Befehle entdecken',
  installTitle: 'Installationsanleitung',
  commandsTitle: 'Befehlsreferenz',
  allCategories: 'Alle',
  antiraidTitle: 'Anti-Raid & Sicherheitsmodule',
  copy: 'Kopieren',
  copied: 'Kopiert!',
};

const it: UiStrings = {
  ...en,
  searchPlaceholder: 'Cerca comandi o moduli... (⌘K)',
  sidebarGettingStarted: 'Per iniziare',
  sidebarOverview: 'Panoramica',
  sidebarInstall: 'Installazione',
  sidebarFeatures: 'Funzionalità',
  sidebarPreviews: 'Anteprime Discord',
  sidebarCommands: 'Comandi',
  sidebarAntiraid: 'Moduli Anti-Raid',
  sidebarDevelopers: 'Sviluppatori',
  sidebarArch: 'Architettura',
  sidebarI18n: '10 Lingue',
  allCategories: 'Tutti',
  copy: 'Copia',
  copied: 'Copiato!',
};

const pt: UiStrings = {
  ...en,
  searchPlaceholder: 'Pesquisar comandos ou módulos... (⌘K)',
  sidebarGettingStarted: 'Primeiros Passos',
  sidebarOverview: 'Visão Geral',
  sidebarInstall: 'Instalação',
  sidebarFeatures: 'Recursos',
  sidebarPreviews: 'Prévias do Discord',
  sidebarCommands: 'Comandos',
  sidebarAntiraid: 'Módulos Anti-Raid',
  sidebarDevelopers: 'Desenvolvedores',
  sidebarArch: 'Arquitetura',
  sidebarI18n: '10 Idiomas',
  allCategories: 'Todos',
  copy: 'Copiar',
  copied: 'Copiado!',
};

const ru: UiStrings = {
  ...en,
  searchPlaceholder: 'Поиск команд или модулей... (⌘K)',
  sidebarGettingStarted: 'Начало работы',
  sidebarOverview: 'Обзор',
  sidebarInstall: 'Установка',
  sidebarFeatures: 'Функции',
  sidebarPreviews: 'Превью Discord',
  sidebarCommands: 'Команды',
  sidebarAntiraid: 'Модули Анти-Рейда',
  sidebarDevelopers: 'Разработчикам',
  sidebarArch: 'Архитектура',
  sidebarI18n: '10 Языков',
  allCategories: 'Все',
  copy: 'Копировать',
  copied: 'Скопировано!',
};

const ja: UiStrings = {
  ...en,
  searchPlaceholder: 'コマンドやモジュールを検索... (⌘K)',
  sidebarGettingStarted: 'はじめに',
  sidebarOverview: '概要',
  sidebarInstall: 'インストール',
  sidebarFeatures: '機能',
  sidebarPreviews: 'Discord プレビュー',
  sidebarCommands: 'コマンド',
  sidebarAntiraid: 'アンチレイド',
  sidebarDevelopers: '開発者向け',
  sidebarArch: 'アーキテクチャ',
  sidebarI18n: '10言語対応',
  allCategories: 'すべて',
  copy: 'コピー',
  copied: 'コピー済み!',
};

const zh: UiStrings = {
  ...en,
  searchPlaceholder: '搜索命令或模块... (⌘K)',
  sidebarGettingStarted: '快速开始',
  sidebarOverview: '概览',
  sidebarInstall: '安装指南',
  sidebarFeatures: '机器人功能',
  sidebarPreviews: 'Discord 交互预览',
  sidebarCommands: '命令列表',
  sidebarAntiraid: '防炸群模块',
  sidebarDevelopers: '开发者',
  sidebarArch: '项目架构',
  sidebarI18n: '10 种语言',
  allCategories: '全部',
  copy: '复制',
  copied: '已复制!',
};

const ar: UiStrings = {
  ...en,
  searchPlaceholder: 'ابحث عن الأوامر أو الوحدات... (⌘K)',
  sidebarGettingStarted: 'البداية',
  sidebarOverview: 'نظرة عامة',
  sidebarInstall: 'التثبيت',
  sidebarFeatures: 'المميزات',
  sidebarPreviews: 'معاينة ديسكورد',
  sidebarCommands: 'الأوامر',
  sidebarAntiraid: 'وحدات الحماية',
  sidebarDevelopers: 'المطورون',
  sidebarArch: 'البنية البرمجية',
  sidebarI18n: '10 لغات',
  allCategories: 'الكل',
  copy: 'نسخ',
  copied: 'تم النسخ!',
};

export const UI_TRANSLATIONS: Record<LangCode, UiStrings> = {
  en,
  fr,
  es,
  de,
  it,
  pt,
  ru,
  ja,
  zh,
  ar,
};
