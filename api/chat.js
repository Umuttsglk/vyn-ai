const STORAGE_KEY = 'vyn_ai_persistent_state_v4';
const LEGACY_STORAGE_KEYS = [
  'vyn_ai_persistent_state_v3',
  'vyn_ai_persistent_state_v2',
  'vyn_ai_persistent_state_v1'
];
const MAX_SLOTS = 15;
const MAX_PIN_LENGTH = 6;
const REQUEST_TIMEOUT_MS = 45000;

const LANG_COUNTRIES = {
  tr: [
    { label: 'Türkiye', timeZone: 'Europe/Istanbul', locale: 'tr-TR' }
  ],
  en: [
    { label: 'ABD (NY)', timeZone: 'America/New_York', locale: 'en-US' },
    { label: 'Birleşik Krallık', timeZone: 'Europe/London', locale: 'en-GB' }
  ],
  fr: [
    { label: 'Fransa', timeZone: 'Europe/Paris', locale: 'fr-FR' },
    { label: 'Kanada (MTL)', timeZone: 'America/Toronto', locale: 'fr-CA' }
  ],
  es: [
    { label: 'İspanya', timeZone: 'Europe/Madrid', locale: 'es-ES' },
    { label: 'Meksika', timeZone: 'America/Mexico_City', locale: 'es-MX' }
  ],
  all: [
    { label: 'Türkiye', timeZone: 'Europe/Istanbul', locale: 'tr-TR' },
    { label: 'ABD (NY)', timeZone: 'America/New_York', locale: 'en-US' },
    { label: 'Fransa', timeZone: 'Europe/Paris', locale: 'fr-FR' },
    { label: 'İspanya', timeZone: 'Europe/Madrid', locale: 'es-ES' }
  ]
};

const I18N = {
  tr: {
    sub: 'Sohbet, İşlem & Bilgi Asistanı',
    codingSub: 'Kodlama Modu Aktif • Oyun & Program Mimarisi',
    codingBtn: 'Kodlama Modu',
    codingClose: 'Kodlama Modunu Kapa',
    langLabel: 'Language:',
    themesLabel: 'Temalar:',
    pcMode: 'PC Mod',
    mobileMode: 'Mobil Mod',
    placeholder: "VYN AI'a bir şey sor...",
    codingPlaceholder: 'Hangi oyunu veya programı kuralım? Kod veya fikir yaz...',
    welcome: 'Selam! Ben VYN AI. Sohbet edebilir, işlem yaptırabilir veya merak ettiğin konuları sorabilirsin.',
    copy: 'Kopyala',
    copied: 'Kopyalandı',
    edit: 'Düzenle',
    saveAndResend: 'Kaydet ve Yeniden Gönder',
    regen: 'Yeniden Oluştur',
    stopTitle: 'Yanıtlamayı Durdur',
    sendTitle: 'Gönder',
    thinkingFast: 'Hızlı yanıt hazırlanıyor',
    thinkingLogical: 'Mantıklı analiz yapılıyor',
    thinkingPlanned: 'Planlı yol haritası çıkarılıyor',
    thinkFastBtn: 'Hızlı',
    thinkLogicalBtn: 'Mantıklı',
    thinkPlannedBtn: 'Planlı',
    newChat: 'Yeni Sohbet',
    savedChats: 'Kayıtlı Sohbetler',
    emptySlot: 'Boş Yuva',
    lockedTitle: 'Şifreli Sohbet',
    lockedSub: 'Açmak için şifre girin',
    msgsCount: 'mesaj',
    noMsgYet: 'Henüz mesaj yok',
    sidebarFoot: 'Tarayıcı hafızasında otomatik saklanır',
    cards: [
      { title: 'Serbest Sohbet', desc: 'Günün nasıl geçiyor? Bana bir fikir anlat.', prompt: 'Bugün harika bir fikir aklıma geldi, seninle paylaşmak istiyorum. Nereden başlayalım?' },
      { title: 'Hızlı Bilgi', desc: 'Karmaşık bir konuyu sade şekilde açıkla.', prompt: 'Yapay zekanın nasıl çalıştığını karmaşık terimler kullanmadan sade bir dille anlatır mısın?' },
      { title: 'Strateji & Plan', desc: 'Hedefin için net bir strateji ve yol haritası çıkar.', prompt: 'Yeni bir beceri öğrenmek için bana adım adım uygulanabilir bir haftalık plan hazırlar mısın?' }
    ],
    pinSetTitle: 'Konuşmayı Şifrele',
    pinSetDesc: 'Bu sohbeti korumak için en fazla 6 haneli bir şifre belirleyin.',
    pinUnlockTitle: 'Şifreli Konuşma',
    pinUnlockDesc: 'Bu sohbete erişmek için şifreyi girin.',
    pinRemoveTitle: 'Şifreyi Kaldır',
    pinRemoveDesc: 'Kilidi kaldırmak için mevcut şifreyi girin.',
    pinErrEmpty: 'Lütfen bir şifre girin.',
    pinErrMax: 'Şifre en fazla 6 karakter olabilir.',
    pinErrWrong: 'Şifre hatalı. Tekrar deneyin.',
    cancel: 'İptal',
    confirm: 'Onayla',
    dialogWarnTitle: 'Uyarı',
    dialogConfirmTitle: 'Onay Gerekli',
    emptyMessageWarn: 'Mesaj boş olamaz. Lütfen göndermek için bir mesaj yazın.',
    ok: 'Tamam',
    allSlotsFull: '15 konuşma yuvasının tamamı dolu. Yeni sohbet açmak için bir yuvayı silin.',
    slotLockedMsg: 'Bu yuva şifreli. Açmak için önce şifreyi girin.',
    deleteSlotConfirm: 'Bu konuşma yuvasını silmek istediğinize emin misiniz?'
  },
  en: {
    sub: 'Chat, Action & Knowledge Assistant',
    codingSub: 'Coding Mode Active • Game & Software Architect',
    codingBtn: 'Coding Mode',
    codingClose: 'Exit Coding Mode',
    langLabel: 'Language:',
    themesLabel: 'Themes:',
    pcMode: 'PC Mode',
    mobileMode: 'Mobile Mode',
    placeholder: 'Ask VYN AI anything...',
    codingPlaceholder: 'What game or program shall we build? Describe your idea or code...',
    welcome: 'Hi! I am VYN AI. We can chat, run tasks, or explore any topic you are curious about.',
    copy: 'Copy',
    copied: 'Copied',
    edit: 'Edit',
    saveAndResend: 'Save & Resend',
    regen: 'Regenerate',
    stopTitle: 'Stop Generating',
    sendTitle: 'Send',
    thinkingFast: 'Preparing a fast response',
    thinkingLogical: 'Performing logical analysis',
    thinkingPlanned: 'Building a structured roadmap',
    thinkFastBtn: 'Fast',
    thinkLogicalBtn: 'Logical',
    thinkPlannedBtn: 'Planned',
    newChat: 'New Chat',
    savedChats: 'Saved Chats',
    emptySlot: 'Empty Slot',
    lockedTitle: 'Locked Chat',
    lockedSub: 'Enter passcode to unlock',
    msgsCount: 'messages',
    noMsgYet: 'No messages yet',
    sidebarFoot: 'Automatically saved in browser storage',
    cards: [
      { title: 'Free Chat', desc: 'How is your day going? Share an idea with me.', prompt: 'I just came up with an interesting idea today and would love to bounce it off you. Where should we start?' },
      { title: 'Quick Info', desc: 'Explain a complex topic in plain terms.', prompt: 'Can you explain how artificial intelligence works in simple terms without heavy jargon?' },
      { title: 'Strategy & Plan', desc: 'Create a clear strategy and roadmap for your goal.', prompt: 'Can you create a practical step-by-step one-week plan to learn a new skill?' }
    ],
    pinSetTitle: 'Lock Conversation',
    pinSetDesc: 'Set a passcode of up to 6 characters to protect this chat.',
    pinUnlockTitle: 'Locked Conversation',
    pinUnlockDesc: 'Enter the passcode to access this chat.',
    pinRemoveTitle: 'Remove Passcode',
    pinRemoveDesc: 'Enter the current passcode to unlock this chat.',
    pinErrEmpty: 'Please enter a passcode.',
    pinErrMax: 'Passcode can be at most 6 characters.',
    pinErrWrong: 'Incorrect passcode. Please try again.',
    cancel: 'Cancel',
    confirm: 'Confirm',
    dialogWarnTitle: 'Warning',
    dialogConfirmTitle: 'Confirmation Required',
    emptyMessageWarn: 'Message cannot be empty. Please write a message to send.',
    ok: 'OK',
    allSlotsFull: 'All 15 chat slots are full. Delete a slot to start a new chat.',
    slotLockedMsg: 'This slot is locked. Enter the passcode first.',
    deleteSlotConfirm: 'Are you sure you want to delete this chat slot?'
  },
  fr: {
    sub: 'Assistant de Chat, d’Action & d’Information',
    codingSub: 'Mode Code Actif • Architecte Jeux & Logiciels',
    codingBtn: 'Mode Code',
    codingClose: 'Quitter Mode Code',
    langLabel: 'Langue :',
    themesLabel: 'Thèmes :',
    pcMode: 'Mode PC',
    mobileMode: 'Mode Mobile',
    placeholder: 'Posez une question à VYN AI...',
    codingPlaceholder: 'Quel jeu ou programme créer ? Décrivez votre idée ou code...',
    welcome: 'Salut ! Je suis VYN AI. Nous pouvons discuter, exécuter des tâches ou explorer tout ce qui vous intéresse.',
    copy: 'Copier',
    copied: 'Copié',
    edit: 'Modifier',
    saveAndResend: 'Enregistrer et Renvoyer',
    regen: 'Régénérer',
    stopTitle: 'Arrêter',
    sendTitle: 'Envoyer',
    thinkingFast: 'Réponse rapide en préparation',
    thinkingLogical: 'Analyse logique en cours',
    thinkingPlanned: 'Élaboration d’un plan structuré',
    thinkFastBtn: 'Rapide',
    thinkLogicalBtn: 'Logique',
    thinkPlannedBtn: 'Planifié',
    newChat: 'Nouveau Chat',
    savedChats: 'Chats Enregistrés',
    emptySlot: 'Emplacement Vide',
    lockedTitle: 'Chat Verrouillé',
    lockedSub: 'Entrez le code pour déverrouiller',
    msgsCount: 'messages',
    noMsgYet: 'Aucun message',
    sidebarFoot: 'Enregistré automatiquement dans le navigateur',
    cards: [
      { title: 'Chat Libre', desc: 'Comment se passe ta journée ? Partage une idée.', prompt: "J'ai eu une idée intéressante aujourd'hui et j'aimerais en discuter avec toi. Par où commencer ?" },
      { title: 'Info Rapide', desc: 'Explique un sujet complexe simplement.', prompt: 'Peux-tu expliquer simplement comment fonctionne l’intelligence artificielle ?' },
      { title: 'Stratégie & Plan', desc: 'Établis une stratégie claire pour ton objectif.', prompt: 'Peux-tu préparer un plan pratique sur une semaine pour apprendre une nouvelle compétence ?' }
    ],
    pinSetTitle: 'Verrouiller la Discussion',
    pinSetDesc: 'Définissez un code de 6 caractères maximum pour protéger ce chat.',
    pinUnlockTitle: 'Discussion Verrouillée',
    pinUnlockDesc: 'Entrez le code pour accéder à ce chat.',
    pinRemoveTitle: 'Supprimer le Code',
    pinRemoveDesc: 'Entrez le code actuel pour déverrouiller ce chat.',
    pinErrEmpty: 'Veuillez saisir un code.',
    pinErrMax: 'Le code ne doit pas dépasser 6 caractères.',
    pinErrWrong: 'Code incorrect. Réessayez.',
    cancel: 'Annuler',
    confirm: 'Confirmer',
    dialogWarnTitle: 'Avertissement',
    dialogConfirmTitle: 'Confirmation Requise',
    emptyMessageWarn: 'Le message ne peut pas être vide. Veuillez écrire un message à envoyer.',
    ok: 'OK',
    allSlotsFull: 'Les 15 emplacements sont pleins. Supprimez-en un pour créer un nouveau chat.',
    slotLockedMsg: 'Cet emplacement est verrouillé. Entrez d’abord le code.',
    deleteSlotConfirm: 'Voulez-vous vraiment supprimer cet emplacement de chat ?'
  },
  es: {
    sub: 'Asistente de Chat, Acción e Información',
    codingSub: 'Modo Código Activo • Arquitecto de Juegos y Programas',
    codingBtn: 'Modo Código',
    codingClose: 'Cerrar Modo Código',
    langLabel: 'Idioma:',
    themesLabel: 'Temas:',
    pcMode: 'Modo PC',
    mobileMode: 'Modo Móvil',
    placeholder: 'Pregúntale algo a VYN AI...',
    codingPlaceholder: '¿Qué juego o programa creamos? Escribe tu idea o código...',
    welcome: '¡Hola! Soy VYN AI. Podemos charlar, hacer tareas o explorar cualquier tema que te interese.',
    copy: 'Copiar',
    copied: 'Copiado',
    edit: 'Editar',
    saveAndResend: 'Guardar y Reenviar',
    regen: 'Regenerar',
    stopTitle: 'Detener',
    sendTitle: 'Enviar',
    thinkingFast: 'Preparando respuesta rápida',
    thinkingLogical: 'Realizando análisis lógico',
    thinkingPlanned: 'Creando un plan estructurado',
    thinkFastBtn: 'Rápido',
    thinkLogicalBtn: 'Lógico',
    thinkPlannedBtn: 'Planificado',
    newChat: 'Nuevo Chat',
    savedChats: 'Chats Guardados',
    emptySlot: 'Ranura Vacía',
    lockedTitle: 'Chat Bloqueado',
    lockedSub: 'Ingresa el código para desbloquear',
    msgsCount: 'mensajes',
    noMsgYet: 'Sin mensajes aún',
    sidebarFoot: 'Guardado automáticamente en el navegador',
    cards: [
      { title: 'Chat Libre', desc: '¿Cómo va tu día? Cuéntame una idea.', prompt: 'Hoy se me ocurrió una idea interesante y quiero compartirla contigo. ¿Por dónde empezamos?' },
      { title: 'Info Rápida', desc: 'Explica un tema complejo de forma sencilla.', prompt: '¿Puedes explicar de forma sencilla cómo funciona la inteligencia artificial?' },
      { title: 'Estrategia y Plan', desc: 'Crea una estrategia clara para tu meta.', prompt: '¿Puedes preparar un plan práctico de una semana para aprender una nueva habilidad?' }
    ],
    pinSetTitle: 'Bloquear Conversación',
    pinSetDesc: 'Define un código de hasta 6 caracteres para proteger este chat.',
    pinUnlockTitle: 'Conversación Bloqueada',
    pinUnlockDesc: 'Ingresa el código para acceder a este chat.',
    pinRemoveTitle: 'Quitar Código',
    pinRemoveDesc: 'Ingresa el código actual para desbloquear este chat.',
    pinErrEmpty: 'Por favor ingresa un código.',
    pinErrMax: 'El código puede tener máximo 6 caracteres.',
    pinErrWrong: 'Código incorrecto. Inténtalo de nuevo.',
    cancel: 'Cancelar',
    confirm: 'Confirmar',
    dialogWarnTitle: 'Advertencia',
    dialogConfirmTitle: 'Confirmación Requerida',
    emptyMessageWarn: 'El mensaje no puede estar vacío. Escribe un mensaje para enviarlo.',
    ok: 'Aceptar',
    allSlotsFull: 'Las 15 ranuras están llenas. Elimina una para iniciar un nuevo chat.',
    slotLockedMsg: 'Esta ranura está bloqueada. Ingresa primero el código.',
    deleteSlotConfirm: '¿Seguro que deseas eliminar esta ranura de chat?'
  }
};
I18N.all = I18N.en;

class VynChatController {
  constructor() {
    this.dom = {
      chat: document.getElementById('chat'),
      inp: document.getElementById('inp'),
      headerSub: document.getElementById('headerSub'),
      langGroupLabel: document.getElementById('langGroupLabel'),
      themesLabel: document.getElementById('themesLabel'),
      codingModeBtn: document.getElementById('codingModeBtn'),
      codingModeLabel: document.getElementById('codingModeLabel'),
      codingCloseLabel: document.getElementById('codingCloseLabel'),
      codingBtnCanvas: document.getElementById('codingBtnCanvas'),
      fullMatrixCanvas: document.getElementById('fullMatrixCanvas'),
      sidebarNewLabel: document.getElementById('sidebarNewLabel'),
      sidebarTitle: document.getElementById('sidebarTitle'),
      sidebarClockPanel: document.getElementById('sidebarClockPanel'),
      sidebarFoot: document.getElementById('sidebarFoot'),
      slotCounter: document.getElementById('slotCounter'),
      slotList: document.getElementById('slotList'),
      pcModeBtn: document.getElementById('pcModeBtn'),
      mobileModeBtn: document.getElementById('mobileModeBtn'),
      pcModeLabel: document.getElementById('pcModeLabel'),
      mobileModeLabel: document.getElementById('mobileModeLabel'),
      sendBtn: document.getElementById('sendBtn'),
      sendBtnIcon: document.getElementById('sendBtnIcon'),
      pinModalOverlay: document.getElementById('pinModalOverlay'),
      pinModalTitle: document.getElementById('pinModalTitle'),
      pinModalDesc: document.getElementById('pinModalDesc'),
      pinModalInput: document.getElementById('pinModalInput'),
      pinLenHint: document.getElementById('pinLenHint'),
      pinModalError: document.getElementById('pinModalError'),
      pinCancelBtn: document.getElementById('pinCancelBtn'),
      pinConfirmBtn: document.getElementById('pinConfirmBtn'),
      dialogModalOverlay: document.getElementById('dialogModalOverlay'),
      dialogBadgeIcon: document.getElementById('dialogBadgeIcon'),
      dialogModalTitle: document.getElementById('dialogModalTitle'),
      dialogModalDesc: document.getElementById('dialogModalDesc'),
      dialogCancelBtn: document.getElementById('dialogCancelBtn'),
      dialogConfirmBtn: document.getElementById('dialogConfirmBtn'),
      langButtons: document.querySelectorAll('.lang-btn'),
      themeSwatches: document.querySelectorAll('.theme-swatch'),
      thinkButtons: document.querySelectorAll('.think-btn')
    };

    this.state = {
      slots: Array.from({ length: MAX_SLOTS }, (_, i) => this.createEmptySlot(i)),
      activeSlotIndex: 0,
      editingSlotIndex: null,
      editingMessageIndex: null,
      currentLang: 'tr',
      currentDevice: 'pc',
      currentTheme: 'cosmic',
      currentThinkingMode: 'logical',
      isCodingMode: false,
      activeAbortController: null,
      isGeneratingReply: false,
      pendingPinAction: null,
      pendingDialogAction: null
    };

    this.matrixChars = '0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ{}[]()<>/\\=*+-;:#$&@';
    this.btnDrops = [];
    this.fullDrops = [];
    this.fullMatrixRaf = null;
    this.clockTimer = null;
  }

  t() {
    return I18N[this.state.currentLang] || I18N.tr;
  }

  createEmptySlot(index) {
    return {
      id: index,
      title: '',
      customTitle: false,
      pin: '',
      locked: false,
      messages: [],
      updatedAt: null
    };
  }

  init() {
    this.loadAllState();
    this.applyThemeScrollbarStyles();
    this.initButtonMatrixRain();
    this.setTheme(this.state.currentTheme);
    this.setDeviceMode(this.state.currentDevice);
    this.setThinkingMode(this.state.currentThinkingMode);
    this.setLang(this.state.currentLang);
    this.setCodingMode(this.state.isCodingMode);
    this.updateSidebarClocks();
    this.clockTimer = setInterval(() => this.updateSidebarClocks(), 1000);
    this.syncViewportHeight();
    this.bindEvents();
  }

  // Beyazımsı varsayılan kaydırma çubuğunu kaldırıp temaya uyumlu ince, saydam çubuk uygular
  applyThemeScrollbarStyles() {
    if (document.getElementById('vynThemeScrollbarStyle')) return;
    const style = document.createElement('style');
    style.id = 'vynThemeScrollbarStyle';
    style.textContent = `
      #chat, #slotList, .code-block-pre {
        scrollbar-width: thin;
        scrollbar-color: transparent transparent;
      }
      #chat:hover, #slotList:hover, .code-block-pre:hover {
        scrollbar-color: rgba(148, 163, 184, 0.22) transparent;
      }
      #chat::-webkit-scrollbar, #slotList::-webkit-scrollbar, .code-block-pre::-webkit-scrollbar {
        width: 4px;
        height: 4px;
      }
      #chat::-webkit-scrollbar-track, #slotList::-webkit-scrollbar-track, .code-block-pre::-webkit-scrollbar-track {
        background: transparent;
      }
      #chat::-webkit-scrollbar-thumb, #slotList::-webkit-scrollbar-thumb, .code-block-pre::-webkit-scrollbar-thumb {
        background: linear-gradient(180deg, var(--accent-1), var(--accent-2));
        border-radius: 999px;
        opacity: 0.45;
      }
      body.coding-active #chat:hover, body.coding-active #slotList:hover {
        scrollbar-color: rgba(34, 197, 94, 0.35) transparent;
      }
      body.coding-active #chat::-webkit-scrollbar-thumb,
      body.coding-active #slotList::-webkit-scrollbar-thumb,
      body.coding-active .code-block-pre::-webkit-scrollbar-thumb {
        background: linear-gradient(180deg, #22c55e, #059669);
      }
    `;
    document.head.appendChild(style);
  }

  bindEvents() {
    window.addEventListener('resize', () => this.syncViewportHeight());
    if (window.visualViewport) {
      window.visualViewport.addEventListener('resize', () => this.syncViewportHeight());
      window.visualViewport.addEventListener('scroll', () => this.syncViewportHeight());
    }
    if (this.dom.inp) {
      this.dom.inp.addEventListener('focus', () => setTimeout(() => this.syncViewportHeight(), 120));
      this.dom.inp.addEventListener('blur', () => setTimeout(() => this.syncViewportHeight(), 120));
    }
  }

  updateSidebarClocks() {
    if (!this.dom.sidebarClockPanel) return;
    const entries = LANG_COUNTRIES[this.state.currentLang] || LANG_COUNTRIES.tr;
    const now = new Date();
    const displayLocale =
      this.state.currentLang === 'all' || this.state.currentLang === 'tr'
        ? 'tr-TR'
        : `${this.state.currentLang}-${this.state.currentLang.toUpperCase()}`;

    this.dom.sidebarClockPanel.innerHTML = entries.map((item) => {
      const timeStr = new Intl.DateTimeFormat(item.locale, {
        timeZone: item.timeZone,
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit'
      }).format(now);

      const dateStr = new Intl.DateTimeFormat(displayLocale, {
        timeZone: item.timeZone,
        day: '2-digit',
        month: 'short',
        year: 'numeric',
        weekday: 'short'
      }).format(now);

      return `
        <div class="clock-entry">
          <div class="clock-country">${item.label}</div>
          <div class="clock-time">${timeStr}</div>
          <div class="clock-date">${dateStr}</div>
        </div>
      `;
    }).join('');
  }

  initButtonMatrixRain() {
    const { codingBtnCanvas, codingModeBtn } = this.dom;
    if (!codingBtnCanvas || !codingModeBtn) return;
    const ctx = codingBtnCanvas.getContext('2d');
    if (!ctx) return;

    const fontSize = 9;
    const resizeBtnCanvas = () => {
      const rect = codingModeBtn.getBoundingClientRect();
      const w = Math.max(80, Math.floor(rect.width));
      const h = Math.max(26, Math.floor(rect.height));
      codingBtnCanvas.width = w;
      codingBtnCanvas.height = h;
      const cols = Math.max(6, Math.floor(w / 7));
      this.btnDrops = Array.from({ length: cols }, () => Math.random() * (h / fontSize));
    };

    resizeBtnCanvas();
    window.addEventListener('resize', resizeBtnCanvas);

    setInterval(() => {
      const w = codingBtnCanvas.width;
      const h = codingBtnCanvas.height;
      if (!w || !h) return;
      ctx.fillStyle = 'rgba(2, 16, 7, 0.28)';
      ctx.fillRect(0, 0, w, h);
      ctx.font = `bold ${fontSize}px monospace`;

      for (let i = 0; i < this.btnDrops.length; i++) {
        const ch = this.matrixChars[Math.floor(Math.random() * this.matrixChars.length)];
        const x = i * 7 + 2;
        const y = this.btnDrops[i] * fontSize;
        ctx.fillStyle = i % 3 === 0 ? '#86efac' : '#22c55e';
        ctx.fillText(ch, x, y);

        if (y > h && Math.random() > 0.85) {
          this.btnDrops[i] = 0;
        }
        this.btnDrops[i] += 0.95;
      }
    }, 50);
  }

  startFullMatrixRain() {
    const { fullMatrixCanvas } = this.dom;
    if (!fullMatrixCanvas) return;
    const ctx = fullMatrixCanvas.getContext('2d');
    if (!ctx) return;

    const fontSize = 14;
    const colWidth = 18;

    const resizeFull = () => {
      fullMatrixCanvas.width = window.innerWidth;
      fullMatrixCanvas.height = window.innerHeight;
      const cols = Math.max(10, Math.floor(fullMatrixCanvas.width / colWidth));
      this.fullDrops = Array.from({ length: cols }, () => Math.random() * (fullMatrixCanvas.height / fontSize));
    };

    resizeFull();
    window.addEventListener('resize', resizeFull);

    if (this.fullMatrixRaf) cancelAnimationFrame(this.fullMatrixRaf);

    let lastTime = 0;
    const step = (now) => {
      if (!this.state.isCodingMode) {
        this.fullMatrixRaf = null;
        return;
      }
      if (now - lastTime >= 42) {
        lastTime = now;
        const w = fullMatrixCanvas.width;
        const h = fullMatrixCanvas.height;
        ctx.fillStyle = 'rgba(2, 10, 5, 0.16)';
        ctx.fillRect(0, 0, w, h);
        ctx.font = `bold ${fontSize}px ui-monospace, SFMono-Regular, Menlo, monospace`;

        for (let i = 0; i < this.fullDrops.length; i++) {
          const ch = this.matrixChars[Math.floor(Math.random() * this.matrixChars.length)];
          const x = i * colWidth;
          const y = this.fullDrops[i] * fontSize;
          ctx.fillStyle = Math.random() > 0.92 ? '#bbf7d0' : '#22c55e';
          ctx.fillText(ch, x, y);

          if (y > h && Math.random() > 0.965) {
            this.fullDrops[i] = 0;
          }
          this.fullDrops[i] += 0.85;
        }
      }
      this.fullMatrixRaf = requestAnimationFrame(step);
    };

    this.fullMatrixRaf = requestAnimationFrame(step);
  }

  setCodingMode(enabled) {
    this.state.isCodingMode = Boolean(enabled);
    document.body.classList.toggle('coding-active', this.state.isCodingMode);
    if (this.state.isCodingMode) {
      this.startFullMatrixRain();
    } else if (this.fullMatrixRaf) {
      cancelAnimationFrame(this.fullMatrixRaf);
      this.fullMatrixRaf = null;
      if (this.dom.fullMatrixCanvas) {
        const ctx = this.dom.fullMatrixCanvas.getContext('2d');
        if (ctx) ctx.clearRect(0, 0, this.dom.fullMatrixCanvas.width, this.dom.fullMatrixCanvas.height);
      }
    }
    this.applyLocalizedUI();
    this.saveAllState();
  }

  openDialogModal({ title, desc, confirmText, showCancel = true, danger = true }) {
    const strings = this.t();
    return new Promise((resolve) => {
      this.state.pendingDialogAction = resolve;
      this.dom.dialogModalTitle.textContent = title || strings.dialogWarnTitle;
      this.dom.dialogModalDesc.textContent = desc || '';
      this.dom.dialogConfirmBtn.textContent = confirmText || strings.ok;
      this.dom.dialogCancelBtn.textContent = strings.cancel;
      this.dom.dialogCancelBtn.style.display = showCancel ? 'inline-flex' : 'none';
      this.dom.dialogConfirmBtn.className = danger ? 'pin-btn-confirm danger' : 'pin-btn-confirm';
      this.dom.dialogBadgeIcon.className = danger ? 'pin-badge-icon danger' : 'pin-badge-icon';
      this.dom.dialogModalOverlay.classList.add('open');
      setTimeout(() => this.dom.dialogConfirmBtn.focus(), 30);
    });
  }

  resolveDialogModal(result) {
    if (!this.dom.dialogModalOverlay.classList.contains('open')) return;
    this.dom.dialogModalOverlay.classList.remove('open');
    const cb = this.state.pendingDialogAction;
    this.state.pendingDialogAction = null;
    if (cb) cb(Boolean(result));
  }

  openPinModal({ mode, slotIndex, onSuccess }) {
    const strings = this.t();
    this.state.pendingPinAction = { mode, slotIndex, onSuccess };
    this.dom.pinModalInput.value = '';
    this.dom.pinModalInput.classList.remove('error');
    this.dom.pinLenHint.textContent = `0 / ${MAX_PIN_LENGTH}`;
    this.dom.pinModalError.textContent = '';
    this.dom.pinCancelBtn.textContent = strings.cancel;
    this.dom.pinConfirmBtn.textContent = strings.confirm;

    if (mode === 'set') {
      this.dom.pinModalTitle.textContent = strings.pinSetTitle;
      this.dom.pinModalDesc.textContent = strings.pinSetDesc;
    } else if (mode === 'remove') {
      this.dom.pinModalTitle.textContent = strings.pinRemoveTitle;
      this.dom.pinModalDesc.textContent = strings.pinRemoveDesc;
    } else {
      this.dom.pinModalTitle.textContent = strings.pinUnlockTitle;
      this.dom.pinModalDesc.textContent = strings.pinUnlockDesc;
    }

    this.dom.pinModalOverlay.classList.add('open');
    setTimeout(() => this.dom.pinModalInput.focus(), 35);
  }

  closePinModal() {
    this.dom.pinModalOverlay.classList.remove('open');
    this.state.pendingPinAction = null;
    this.dom.pinModalInput.value = '';
    this.dom.pinModalError.textContent = '';
  }

  handlePinInputChange() {
    const strings = this.t();
    let val = this.dom.pinModalInput.value || '';
    if (val.length > MAX_PIN_LENGTH) {
      val = val.slice(0, MAX_PIN_LENGTH);
      this.dom.pinModalInput.value = val;
      this.dom.pinModalError.textContent = strings.pinErrMax;
    } else {
      this.dom.pinModalError.textContent = '';
    }
    this.dom.pinModalInput.classList.remove('error');
    this.dom.pinLenHint.textContent = `${val.length} / ${MAX_PIN_LENGTH}`;
  }

  handlePinInputKey(e) {
    if (e.key === 'Enter') {
      e.preventDefault();
      this.submitPinModal();
    } else if (e.key === 'Escape') {
      e.preventDefault();
      this.closePinModal();
    }
  }

  submitPinModal() {
    if (!this.state.pendingPinAction) return;
    const strings = this.t();
    const entered = (this.dom.pinModalInput.value || '').trim();
    const { mode, slotIndex, onSuccess } = this.state.pendingPinAction;
    const slot = this.state.slots[slotIndex];

    if (!entered) {
      this.dom.pinModalInput.classList.add('error');
      this.dom.pinModalError.textContent = strings.pinErrEmpty;
      this.dom.pinModalInput.focus();
      return;
    }
    if (entered.length > MAX_PIN_LENGTH) {
      this.dom.pinModalInput.classList.add('error');
      this.dom.pinModalError.textContent = strings.pinErrMax;
      this.dom.pinModalInput.focus();
      return;
    }

    if (mode === 'set') {
      slot.pin = entered;
      slot.locked = true;
      this.closePinModal();
      this.renderSlotList();
      this.saveAllState();
      if (onSuccess) onSuccess();
      return;
    }

    if (entered !== slot.pin) {
      this.dom.pinModalInput.classList.add('error');
      this.dom.pinModalError.textContent = strings.pinErrWrong;
      this.dom.pinModalInput.focus();
      return;
    }

    slot.pin = mode === 'remove' ? '' : slot.pin;
    slot.locked = false;
    this.closePinModal();
    this.renderSlotList();
    this.saveAllState();
    if (onSuccess) onSuccess();
  }

  syncViewportHeight() {
    const vv = window.visualViewport;
    const vh = vv ? Math.round(vv.height) : window.innerHeight;
    const vw = vv ? Math.round(vv.width) : window.innerWidth;
    document.documentElement.style.setProperty('--app-height', `${vh}px`);
    document.body.style.height = `${vh}px`;
    document.body.style.maxHeight = `${vh}px`;

    const keyboardLikelyOpen =
      document.activeElement === this.dom.inp &&
      (vh < window.innerHeight * 0.78 || vw < 680);
    document.body.classList.toggle('keyboard-open', keyboardLikelyOpen);
  }

  toggleSidebar(forceOpen) {
    const isCollapsed = document.body.classList.contains('sidebar-collapsed');
    const nextCollapsed = typeof forceOpen === 'boolean' ? !forceOpen : !isCollapsed;
    document.body.classList.toggle('sidebar-collapsed', nextCollapsed);
  }

  setDeviceMode(mode) {
    this.state.currentDevice = mode === 'mobile' ? 'mobile' : 'pc';
    document.body.classList.remove('mode-pc', 'mode-mobile');
    document.body.classList.add(this.state.currentDevice === 'mobile' ? 'mode-mobile' : 'mode-pc');
    this.dom.pcModeBtn.classList.toggle('active', this.state.currentDevice === 'pc');
    this.dom.mobileModeBtn.classList.toggle('active', this.state.currentDevice === 'mobile');
    if (this.state.currentDevice === 'mobile') {
      document.body.classList.add('sidebar-collapsed');
    }
    this.saveAllState();
  }

  setTheme(themeName) {
    const valid = ['cosmic', 'cyber', 'nova', 'emerald'];
    this.state.currentTheme = valid.includes(themeName) ? themeName : 'cosmic';
    document.body.setAttribute('data-theme', this.state.currentTheme);
    this.dom.themeSwatches.forEach((sw) => {
      sw.classList.toggle('active', sw.dataset.theme === this.state.currentTheme);
    });
    this.saveAllState();
  }

  setThinkingMode(mode) {
    const valid = ['fast', 'logical', 'planned'];
    this.state.currentThinkingMode = valid.includes(mode) ? mode : 'logical';
    this.dom.thinkButtons.forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.think === this.state.currentThinkingMode);
    });
    this.saveAllState();
  }

  setLang(lang) {
    this.state.currentLang = I18N[lang] ? lang : 'tr';
    document.documentElement.lang = this.state.currentLang === 'all' ? 'en' : this.state.currentLang;
    this.dom.langButtons.forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.lang === this.state.currentLang);
    });
    this.applyLocalizedUI();
    this.updateSidebarClocks();
    this.saveAllState();
  }

  applyLocalizedUI() {
    const strings = this.t();
    this.dom.headerSub.textContent = this.state.isCodingMode ? strings.codingSub : strings.sub;
    this.dom.codingModeLabel.textContent = strings.codingBtn;
    this.dom.codingCloseLabel.textContent = strings.codingClose;
    this.dom.langGroupLabel.textContent = strings.langLabel;
    this.dom.themesLabel.textContent = strings.themesLabel;
    this.dom.pcModeLabel.textContent = strings.pcMode;
    this.dom.mobileModeLabel.textContent = strings.mobileMode;
    this.dom.inp.placeholder = this.state.isCodingMode ? strings.codingPlaceholder : strings.placeholder;
    this.dom.sidebarNewLabel.textContent = strings.newChat;
    this.dom.sidebarTitle.textContent = strings.savedChats;
    this.dom.sidebarFoot.textContent = strings.sidebarFoot;

    this.dom.thinkButtons.forEach((btn) => {
      if (btn.dataset.think === 'fast') btn.textContent = strings.thinkFastBtn;
      else if (btn.dataset.think === 'logical') btn.textContent = strings.thinkLogicalBtn;
      else if (btn.dataset.think === 'planned') btn.textContent = strings.thinkPlannedBtn;
    });

    strings.cards.forEach((card, idx) => {
      const titleEl = document.getElementById(`cardTitle${idx}`);
      const descEl = document.getElementById(`cardDesc${idx}`);
      if (titleEl) titleEl.textContent = card.title;
      if (descEl) descEl.textContent = card.desc;
    });

    this.updateSendButtonState();
    this.renderSlotList();
    this.renderCurrentSlot();
  }

  deriveSlotTitle(slot) {
    const strings = this.t();
    if (slot.locked) return '••••••';
    if (slot.customTitle && slot.title && slot.title.trim()) {
      return slot.title.trim();
    }
    const firstUser = slot.messages.find((m) => m.role === 'user' && m.text && m.text.trim());
    if (firstUser) {
      const clean = firstUser.text.trim().replace(/\s+/g, ' ');
      return clean.length > 28 ? `${clean.slice(0, 28)}…` : clean;
    }
    if (slot.title && slot.title.trim()) {
      return slot.title.trim();
    }
    return `${strings.emptySlot} ${slot.id + 1}`;
  }

  renderSlotList() {
    const strings = this.t();
    const nonEmptyCount = this.state.slots.filter((s) => s.messages.length > 0 || s.customTitle || s.pin).length;
    this.dom.slotCounter.textContent = `${nonEmptyCount} / ${MAX_SLOTS}`;
    this.dom.slotList.innerHTML = '';

    this.state.slots.forEach((slot, idx) => {
      const isActive = idx === this.state.activeSlotIndex;
      const isEmpty = slot.messages.length === 0 && !slot.customTitle && !slot.pin;
      const hasPin = Boolean(slot.pin && slot.pin.length > 0);
      const item = document.createElement('div');
      item.className = `slot-item${isActive ? ' active' : ''}${isEmpty ? ' empty' : ''}${slot.locked ? ' locked' : ''}`;

      if (this.state.editingSlotIndex === idx && !slot.locked) {
        const input = document.createElement('input');
        input.type = 'text';
        input.className = 'slot-rename-input';
        input.value = slot.title || '';
        input.maxLength = 40;
        input.placeholder = `${strings.emptySlot} ${idx + 1}`;
        input.onclick = (e) => e.stopPropagation();
        input.onkeydown = (e) => {
          if (e.key === 'Enter') {
            e.preventDefault();
            this.commitSlotRename(idx, input.value);
          } else if (e.key === 'Escape') {
            e.preventDefault();
            this.state.editingSlotIndex = null;
            this.renderSlotList();
          }
        };
        input.onblur = () => this.commitSlotRename(idx, input.value);
        item.appendChild(input);
        setTimeout(() => {
          input.focus();
          input.select();
        }, 0);
      } else {
        const openBtn = document.createElement('button');
        openBtn.type = 'button';
        openBtn.className = 'slot-open-btn';
        openBtn.onclick = () => this.selectSlot(idx);

        const titleEl = document.createElement('span');
        titleEl.className = 'slot-title';
        titleEl.textContent = this.deriveSlotTitle(slot);

        const subEl = document.createElement('span');
        subEl.className = 'slot-sub';
        if (slot.locked) {
          subEl.textContent = strings.lockedSub;
        } else if (slot.messages.length > 0) {
          subEl.textContent = `${slot.messages.length} ${strings.msgsCount}`;
        } else {
          subEl.textContent = strings.noMsgYet;
        }

        openBtn.appendChild(titleEl);
        openBtn.appendChild(subEl);
        item.appendChild(openBtn);
      }

      const actions = document.createElement('div');
      actions.className = 'slot-actions';

      const lockBtn = document.createElement('button');
      lockBtn.type = 'button';
      lockBtn.className = `slot-icon-btn slot-lock-btn${slot.locked ? ' is-locked' : ''}`;
      lockBtn.title = slot.locked ? strings.pinUnlockTitle : (hasPin ? strings.pinRemoveTitle : strings.pinSetTitle);
      lockBtn.setAttribute('aria-label', lockBtn.title);
      lockBtn.onclick = (e) => {
        e.stopPropagation();
        this.onSlotLockButtonClick(idx);
      };
      lockBtn.innerHTML = (slot.locked || hasPin)
        ? '<svg width="13" height="13" viewBox="0 0 24 24" fill="none"><rect x="5" y="11" width="14" height="10" rx="2" stroke="currentColor" stroke-width="2"/><path d="M8 11V7.5a4 4 0 0 1 8 0V11" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>'
        : '<svg width="13" height="13" viewBox="0 0 24 24" fill="none"><rect x="5" y="11" width="14" height="10" rx="2" stroke="currentColor" stroke-width="2"/><path d="M8 11V7.5a4 4 0 0 1 7.6-1.7" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>';

      const editBtn = document.createElement('button');
      editBtn.type = 'button';
      editBtn.className = 'slot-icon-btn slot-edit-btn';
      editBtn.disabled = slot.locked;
      editBtn.title = 'Adını Değiştir';
      editBtn.setAttribute('aria-label', 'Adını Değiştir');
      editBtn.onclick = (e) => {
        e.stopPropagation();
        if (slot.locked) return;
        this.state.editingSlotIndex = idx;
        this.renderSlotList();
      };
      editBtn.innerHTML = '<svg width="13" height="13" viewBox="0 0 24 24" fill="none"><path d="M4 20h4l10.5-10.5a2.12 2.12 0 0 0-3-3L4.5 17V20Z" stroke="currentColor" stroke-width="1.9" stroke-linejoin="round"/></svg>';

      const delBtn = document.createElement('button');
      delBtn.type = 'button';
      delBtn.className = 'slot-icon-btn slot-del-btn';
      delBtn.disabled = slot.locked || isEmpty;
      delBtn.title = 'Sil';
      delBtn.setAttribute('aria-label', 'Sil');
      delBtn.onclick = (e) => {
        e.stopPropagation();
        this.deleteSlot(idx);
      };
      delBtn.innerHTML = '<svg width="13" height="13" viewBox="0 0 24 24" fill="none"><path d="M6 7h12M9 7V5h6v2m-7 3v7m4-7v7m4-7v7M7 7l1 13h8l1-13" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>';

      actions.appendChild(lockBtn);
      actions.appendChild(editBtn);
      actions.appendChild(delBtn);
      item.appendChild(actions);
      this.dom.slotList.appendChild(item);
    });
  }

  onSlotLockButtonClick(index) {
    const slot = this.state.slots[index];
    if (!slot) return;
    if (slot.locked) {
      this.openPinModal({
        mode: 'unlock',
        slotIndex: index,
        onSuccess: () => {
          this.state.activeSlotIndex = index;
          this.renderSlotList();
          this.renderCurrentSlot();
        }
      });
    } else if (slot.pin) {
      this.openPinModal({ mode: 'remove', slotIndex: index });
    } else {
      this.openPinModal({
        mode: 'set',
        slotIndex: index,
        onSuccess: () => {
          if (this.state.activeSlotIndex === index) {
            const fallbackIdx = this.state.slots.findIndex((s, i) => i !== index && !s.locked);
            if (fallbackIdx !== -1) {
              this.state.activeSlotIndex = fallbackIdx;
              this.renderSlotList();
              this.renderCurrentSlot();
            }
          }
        }
      });
    }
  }

  commitSlotRename(index, rawValue) {
    if (this.state.editingSlotIndex !== index) return;
    this.state.editingSlotIndex = null;
    const slot = this.state.slots[index];
    if (!slot || slot.locked) {
      this.renderSlotList();
      return;
    }
    const trimmed = (rawValue || '').trim().slice(0, 40);
    slot.title = trimmed;
    slot.customTitle = Boolean(trimmed);
    slot.updatedAt = Date.now();
    this.renderSlotList();
    this.saveAllState();
  }

  selectSlot(index) {
    if (index < 0 || index >= MAX_SLOTS) return;
    if (this.state.isGeneratingReply) this.stopGenerating();
    this.state.editingMessageIndex = null;
    const target = this.state.slots[index];
    if (target.locked) {
      this.openPinModal({
        mode: 'unlock',
        slotIndex: index,
        onSuccess: () => {
          this.state.activeSlotIndex = index;
          this.state.editingSlotIndex = null;
          this.renderSlotList();
          this.renderCurrentSlot();
          this.saveAllState();
          if (window.innerWidth <= 820) this.toggleSidebar(false);
        }
      });
      return;
    }
    this.state.activeSlotIndex = index;
    this.state.editingSlotIndex = null;
    this.renderSlotList();
    this.renderCurrentSlot();
    this.saveAllState();
    if (window.innerWidth <= 820) this.toggleSidebar(false);
  }

  async startNewSlotChat() {
    const strings = this.t();
    if (this.state.isGeneratingReply) this.stopGenerating();
    this.state.editingMessageIndex = null;
    const current = this.state.slots[this.state.activeSlotIndex];
    if (current && current.messages.length === 0 && !current.customTitle && !current.locked) {
      this.dom.inp.focus();
      return;
    }
    const freeIndex = this.state.slots.findIndex((s) => s.messages.length === 0 && !s.customTitle && !s.pin && !s.locked);
    if (freeIndex === -1) {
      await this.openDialogModal({
        title: strings.dialogWarnTitle,
        desc: strings.allSlotsFull,
        confirmText: strings.ok,
        showCancel: false,
        danger: true
      });
      return;
    }
    this.state.activeSlotIndex = freeIndex;
    this.state.editingSlotIndex = null;
    this.renderSlotList();
    this.renderCurrentSlot();
    this.saveAllState();
    if (window.innerWidth <= 820) this.toggleSidebar(false);
    this.dom.inp.focus();
  }

  async deleteSlot(index) {
    const strings = this.t();
    const target = this.state.slots[index];
    if (!target || target.locked) return;
    const isEmpty = target.messages.length === 0 && !target.customTitle && !target.pin;
    if (isEmpty) return;

    const confirmed = await this.openDialogModal({
      title: strings.dialogConfirmTitle,
      desc: strings.deleteSlotConfirm,
      confirmText: strings.confirm,
      showCancel: true,
      danger: true
    });
    if (!confirmed) return;

    if (this.state.isGeneratingReply && index === this.state.activeSlotIndex) {
      this.stopGenerating();
    }
    if (index === this.state.activeSlotIndex) {
      this.state.editingMessageIndex = null;
    }
    this.state.slots[index] = this.createEmptySlot(index);
    if (this.state.editingSlotIndex === index) this.state.editingSlotIndex = null;

    if (this.state.slots[this.state.activeSlotIndex].locked) {
      const unlockedIdx = this.state.slots.findIndex((s) => !s.locked);
      this.state.activeSlotIndex = unlockedIdx !== -1 ? unlockedIdx : index;
    }

    this.renderSlotList();
    this.renderCurrentSlot();
    this.saveAllState();
  }

  renderFormattedMessageBody(container, text) {
    const strings = this.t();
    const codeFenceRegex = /```([a-zA-Z0-9_-]*)\n([\s\S]*?)```/g;
    let lastIndex = 0;
    let match;

    while ((match = codeFenceRegex.exec(text)) !== null) {
      const beforeText = text.slice(lastIndex, match.index);
      if (beforeText) {
        const p = document.createElement('div');
        p.className = 'msg-text';
        p.textContent = beforeText;
        container.appendChild(p);
      }

      const langTag = (match[1] || 'code').trim();
      const codeContent = match[2] || '';

      const box = document.createElement('div');
      box.className = 'code-block-box';

      const bar = document.createElement('div');
      bar.className = 'code-block-bar';

      const label = document.createElement('span');
      label.textContent = langTag;

      const copyCodeBtn = document.createElement('button');
      copyCodeBtn.type = 'button';
      copyCodeBtn.className = 'code-copy-btn';
      copyCodeBtn.textContent = strings.copy;
      copyCodeBtn.onclick = () => {
        const done = () => {
          copyCodeBtn.textContent = this.t().copied;
          setTimeout(() => { copyCodeBtn.textContent = this.t().copy; }, 1300);
        };
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(codeContent).then(done).catch(() => this.fallbackCopy(codeContent, done));
        } else {
          this.fallbackCopy(codeContent, done);
        }
      };

      bar.appendChild(label);
      bar.appendChild(copyCodeBtn);

      const pre = document.createElement('pre');
      pre.className = 'code-block-pre';
      pre.textContent = codeContent;

      box.appendChild(bar);
      box.appendChild(pre);
      container.appendChild(box);

      lastIndex = match.index + match[0].length;
    }

    const restText = text.slice(lastIndex);
    if (restText || lastIndex === 0) {
      const p = document.createElement('div');
      p.className = 'msg-text';
      p.textContent = restText;
      container.appendChild(p);
    }
  }

  startEditingMessage(msgIndex) {
    if (this.state.isGeneratingReply) return;
    const slot = this.state.slots[this.state.activeSlotIndex];
    if (!slot || slot.locked || !slot.messages[msgIndex] || slot.messages[msgIndex].role !== 'user') return;
    this.state.editingMessageIndex = msgIndex;
    this.renderCurrentSlot();
  }

  cancelEditingMessage() {
    this.state.editingMessageIndex = null;
    this.renderCurrentSlot();
  }

  async saveAndResendMessage(msgIndex, newRawText) {
    const strings = this.t();
    if (this.state.isGeneratingReply) return;
    const slot = this.state.slots[this.state.activeSlotIndex];
    if (!slot || slot.locked || !slot.messages[msgIndex] || slot.messages[msgIndex].role !== 'user') return;

    const updatedText = String(newRawText ?? '').replace(/\u200B/g, '').trim();
    if (!updatedText) {
      await this.openDialogModal({
        title: strings.dialogWarnTitle,
        desc: strings.emptyMessageWarn,
        confirmText: strings.ok,
        showCancel: false,
        danger: true
      });
      return;
    }

    this.state.editingMessageIndex = null;
    slot.messages[msgIndex] = { role: 'user', text: updatedText };
    slot.messages = slot.messages.slice(0, msgIndex + 1);
    slot.updatedAt = Date.now();
    if (!slot.customTitle && msgIndex === 0) {
      slot.title = this.deriveSlotTitle(slot);
    }

    this.renderSlotList();
    this.renderCurrentSlot();
    this.saveAllState();

    await this.runReplyGeneration(this.state.activeSlotIndex, null);
  }

  appendMessageBubble(role, text, msgIndexInSlot = null) {
    const strings = this.t();
    const div = document.createElement('div');
    div.className = `msg ${role}`;

    const isEditingThis =
      role === 'user' &&
      typeof msgIndexInSlot === 'number' &&
      this.state.editingMessageIndex === msgIndexInSlot;

    if (isEditingThis) {
      const editBox = document.createElement('div');
      editBox.className = 'edit-box';

      const ta = document.createElement('textarea');
      ta.className = 'edit-textarea';
      ta.value = text;
      ta.onkeydown = (e) => {
        if (e.key === 'Enter' && !e.shiftKey) {
          e.preventDefault();
          this.saveAndResendMessage(msgIndexInSlot, ta.value);
        } else if (e.key === 'Escape') {
          e.preventDefault();
          this.cancelEditingMessage();
        }
      };

      const editBtns = document.createElement('div');
      editBtns.className = 'edit-actions';

      const cancelBtn = document.createElement('button');
      cancelBtn.type = 'button';
      cancelBtn.className = 'edit-cancel-btn';
      cancelBtn.textContent = strings.cancel;
      cancelBtn.onclick = () => this.cancelEditingMessage();

      const saveBtn = document.createElement('button');
      saveBtn.type = 'button';
      saveBtn.className = 'edit-save-btn';
      saveBtn.textContent = strings.saveAndResend;
      saveBtn.onclick = () => this.saveAndResendMessage(msgIndexInSlot, ta.value);

      editBtns.appendChild(cancelBtn);
      editBtns.appendChild(saveBtn);
      editBox.appendChild(ta);
      editBox.appendChild(editBtns);
      div.appendChild(editBox);

      setTimeout(() => {
        ta.focus();
        ta.setSelectionRange(ta.value.length, ta.value.length);
      }, 0);
    } else {
      const bodyWrap = document.createElement('div');
      this.renderFormattedMessageBody(bodyWrap, text);
      div.appendChild(bodyWrap);

      const actions = document.createElement('div');
      actions.className = 'msg-actions';

      const copyBtn = document.createElement('button');
      copyBtn.type = 'button';
      copyBtn.className = 'copy-btn';
      copyBtn.textContent = strings.copy;
      copyBtn.onclick = () => this.copyBubbleText(copyBtn, text);
      actions.appendChild(copyBtn);

      if (role === 'user' && typeof msgIndexInSlot === 'number') {
        const editBtn = document.createElement('button');
        editBtn.type = 'button';
        editBtn.className = 'edit-msg-btn';
        editBtn.textContent = strings.edit;
        editBtn.disabled = this.state.isGeneratingReply;
        editBtn.onclick = () => this.startEditingMessage(msgIndexInSlot);
        actions.appendChild(editBtn);
      }

      if (role === 'ai' && typeof msgIndexInSlot === 'number') {
        const regenBtn = document.createElement('button');
        regenBtn.type = 'button';
        regenBtn.className = 'regen-btn';
        regenBtn.textContent = strings.regen;
        regenBtn.disabled = this.state.isGeneratingReply;
        regenBtn.onclick = () => this.regenerateAt(msgIndexInSlot);
        actions.appendChild(regenBtn);
      }

      div.appendChild(actions);
    }

    this.dom.chat.appendChild(div);
    return div;
  }

  renderCurrentSlot() {
    const strings = this.t();
    const slot = this.state.slots[this.state.activeSlotIndex] || this.state.slots[0];
    this.dom.chat.innerHTML = '';

    if (slot.locked) {
      const lockDiv = document.createElement('div');
      lockDiv.className = 'msg ai';
      const txt = document.createElement('div');
      txt.className = 'msg-text';
      txt.textContent = `🔒 ${strings.lockedSub}`;
      lockDiv.appendChild(txt);
      this.dom.chat.appendChild(lockDiv);
      return;
    }

    if (!slot.messages || slot.messages.length === 0) {
      const welcomeDiv = document.createElement('div');
      welcomeDiv.id = 'welcomeMsg';
      welcomeDiv.className = 'msg ai';

      const textEl = document.createElement('div');
      textEl.className = 'msg-text';
      textEl.textContent = strings.welcome;

      const actions = document.createElement('div');
      actions.className = 'msg-actions';
      const copyBtn = document.createElement('button');
      copyBtn.type = 'button';
      copyBtn.className = 'copy-btn';
      copyBtn.textContent = strings.copy;
      copyBtn.onclick = () => this.copyBubbleText(copyBtn, strings.welcome);
      actions.appendChild(copyBtn);

      welcomeDiv.appendChild(textEl);
      welcomeDiv.appendChild(actions);
      this.dom.chat.appendChild(welcomeDiv);
    } else {
      slot.messages.forEach((m, idx) => {
        this.appendMessageBubble(m.role, m.text, idx);
      });
    }

    this.dom.chat.scrollTop = this.dom.chat.scrollHeight;
  }

  saveAllState() {
    try {
      const payload = {
        slots: this.state.slots,
        activeSlotIndex: this.state.activeSlotIndex,
        currentLang: this.state.currentLang,
        currentDevice: this.state.currentDevice,
        currentTheme: this.state.currentTheme,
        currentThinkingMode: this.state.currentThinkingMode,
        isCodingMode: this.state.isCodingMode
      };
      localStorage.setItem(STORAGE_KEY, JSON.stringify(payload));
    } catch {}
  }

  loadAllState() {
    let parsed = null;
    for (const k of [STORAGE_KEY, ...LEGACY_STORAGE_KEYS]) {
      try {
        const raw = localStorage.getItem(k);
        if (raw) {
          parsed = JSON.parse(raw);
          if (parsed) break;
        }
      } catch {}
    }

    if (parsed && Array.isArray(parsed.slots)) {
      this.state.slots = Array.from({ length: MAX_SLOTS }, (_, i) => {
        const src = parsed.slots[i];
        if (!src) return this.createEmptySlot(i);
        const pinStr = typeof src.pin === 'string' ? src.pin.slice(0, MAX_PIN_LENGTH) : '';
        return {
          id: i,
          title: typeof src.title === 'string' ? src.title : '',
          customTitle: Boolean(src.customTitle),
          pin: pinStr,
          locked: Boolean(pinStr) && (src.locked !== undefined ? Boolean(src.locked) : true),
          messages: Array.isArray(src.messages)
            ? src.messages.filter((m) => m && (m.role === 'user' || m.role === 'ai') && typeof m.text === 'string')
            : [],
          updatedAt: src.updatedAt || null
        };
      });
      if (typeof parsed.activeSlotIndex === 'number' && parsed.activeSlotIndex >= 0 && parsed.activeSlotIndex < MAX_SLOTS) {
        this.state.activeSlotIndex = parsed.activeSlotIndex;
      }
      if (parsed.currentLang && I18N[parsed.currentLang]) this.state.currentLang = parsed.currentLang;
      if (parsed.currentDevice === 'mobile' || parsed.currentDevice === 'pc') this.state.currentDevice = parsed.currentDevice;
      if (parsed.currentTheme) this.state.currentTheme = parsed.currentTheme;
      if (parsed.currentThinkingMode) this.state.currentThinkingMode = parsed.currentThinkingMode;
      if (typeof parsed.isCodingMode === 'boolean') this.state.isCodingMode = parsed.isCodingMode;
    }
  }

  autoResize(el) {
    el.style.height = 'auto';
    el.style.height = `${Math.min(el.scrollHeight, 120)}px`;
  }

  handleKey(e) {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      if (!this.state.isGeneratingReply) this.sendMsg();
    }
  }

  useStarter(idx) {
    const strings = this.t();
    const card = strings.cards[idx];
    if (!card || this.state.isGeneratingReply) return;
    this.dom.inp.value = card.prompt;
    this.autoResize(this.dom.inp);
    this.sendMsg();
  }

  updateSendButtonState() {
    const strings = this.t();
    if (this.state.isGeneratingReply) {
      this.dom.sendBtn.classList.add('is-generating');
      this.dom.sendBtn.title = strings.stopTitle;
      this.dom.sendBtn.setAttribute('aria-label', strings.stopTitle);
      this.dom.sendBtnIcon.innerHTML = '<rect x="6" y="6" width="12" height="12" rx="2"/>';
    } else {
      this.dom.sendBtn.classList.remove('is-generating');
      this.dom.sendBtn.title = strings.sendTitle;
      this.dom.sendBtn.setAttribute('aria-label', strings.sendTitle);
      this.dom.sendBtnIcon.innerHTML = '<path d="M2.01 21L23 12 2.01 3 2 10l15 2-15 2z"/>';
    }
    document.querySelectorAll('.regen-btn, .edit-msg-btn').forEach((btn) => {
      btn.disabled = this.state.isGeneratingReply;
    });
  }

  stopGenerating() {
    if (this.state.activeAbortController) {
      this.state.activeAbortController.abort();
      this.state.activeAbortController = null;
    }
    this.state.isGeneratingReply = false;
    this.updateSendButtonState();
  }

  onPrimaryAction() {
    if (this.state.isGeneratingReply) {
      this.stopGenerating();
    } else {
      this.sendMsg();
    }
  }

  createTypingIndicatorElement() {
    const strings = this.t();
    let label = strings.thinkingLogical;
    if (this.state.currentThinkingMode === 'fast') label = strings.thinkingFast;
    else if (this.state.currentThinkingMode === 'planned') label = strings.thinkingPlanned;

    const wrap = document.createElement('div');
    wrap.className = 'typing-wrap';

    const textSpan = document.createElement('span');
    textSpan.className = 'typing-label';
    textSpan.textContent = label;

    const dotsSpan = document.createElement('span');
    dotsSpan.className = 'typing-dots';
    dotsSpan.innerHTML = '<span class="typing-dot"></span><span class="typing-dot"></span><span class="typing-dot"></span>';

    wrap.appendChild(textSpan);
    wrap.appendChild(dotsSpan);
    return wrap;
  }

  buildSlotMemorySummary(allSlotMessages) {
    const userNotes = allSlotMessages
      .filter((m) => m && m.role === 'user' && typeof m.text === 'string' && m.text.trim().length > 0)
      .map((m) => m.text.trim().replace(/\s+/g, ' '));

    if (userNotes.length <= 4) return '';

    const earlierNotes = userNotes.slice(0, -4).slice(0, 12);
    const compactNotes = earlierNotes.map((note) =>
      note.length > 90 ? `${note.slice(0, 90)}…` : note
    );

    return `Yuva içi önceki mesajlardan kısa notlar: ${compactNotes.join(' | ')}`;
  }

  buildConversationPayload(messagesUpTo) {
    const langInstruction =
      this.state.currentLang === 'en'
        ? 'Respond strictly in English.'
        : this.state.currentLang === 'fr'
          ? 'Réponds strictement en français.'
          : this.state.currentLang === 'es'
            ? 'Responde estrictamente en español.'
            : this.state.currentLang === 'all'
              ? 'Language mode is ALL (exception to single-language lock): respond in the language of the user message or provide multilingual output if requested.'
              : 'Yalnızca Türkçe yanıt ver.';

    const modeInstruction =
      this.state.currentThinkingMode === 'fast'
        ? 'Keep your answer concise, direct, and fast.'
        : this.state.currentThinkingMode === 'planned'
          ? 'Structure your answer clearly with step-by-step points or a plan.'
          : 'Provide a clear, logical, and well-reasoned response.';

    const systemPrompt = `You are VYN AI, a helpful conversational, action, and knowledge assistant. ${langInstruction} ${modeInstruction}`.trim();
    const memorySummary = this.buildSlotMemorySummary(messagesUpTo);
    const recentMessages = messagesUpTo.slice(-20);

    const contents = recentMessages.map((m) => ({
      role: m.role === 'user' ? 'user' : 'model',
      parts: [{ text: m.text }]
    }));

    return { systemPrompt, contents, memorySummary };
  }

  async requestAIReply(messagesUpTo, signal) {
    const { systemPrompt, contents, memorySummary } = this.buildConversationPayload(messagesUpTo);
    const res = await fetch('/api/chat', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      signal,
      body: JSON.stringify({
        systemInstruction: systemPrompt,
        thinkingMode: this.state.currentThinkingMode,
        lang: this.state.currentLang,
        codingMode: this.state.isCodingMode,
        memorySummary,
        contents
      })
    });

    if (!res.ok) {
      let errDetail = `HTTP ${res.status}`;
      try {
        const errJson = await res.json();
        if (errJson?.error) errDetail = errJson.error;
      } catch {}
      throw new Error(errDetail);
    }

    const data = await res.json();
    return (data && typeof data.reply === 'string' && data.reply.trim())
      ? data.reply.trim()
      : '...';
  }

  readComposerText() {
    const raw = this.dom.inp ? String(this.dom.inp.value ?? '') : '';
    return raw.replace(/\u200B/g, '').trim();
  }

  async runReplyGeneration(slotIndex, targetAiIndex = null) {
    const slot = this.state.slots[slotIndex];
    if (!slot || slot.locked) return;

    const strings = this.t();
    this.state.isGeneratingReply = true;
    this.updateSendButtonState();

    const controller = new AbortController();
    this.state.activeAbortController = controller;
    const timeoutId = setTimeout(() => controller.abort(), REQUEST_TIMEOUT_MS);

    const typingDiv = document.createElement('div');
    typingDiv.className = 'msg ai';
    typingDiv.appendChild(this.createTypingIndicatorElement());
    this.dom.chat.appendChild(typingDiv);
    this.dom.chat.scrollTop = this.dom.chat.scrollHeight;

    try {
      const rawSlice = typeof targetAiIndex === 'number'
        ? slot.messages.slice(0, targetAiIndex)
        : slot.messages.slice();

      const cleanHistory = rawSlice.filter(
        (m) => m && (m.role === 'user' || m.role === 'ai') && typeof m.text === 'string' && m.text.trim().length > 0
      );

      const reply = await this.requestAIReply(cleanHistory, controller.signal);
      clearTimeout(timeoutId);

      if (typeof targetAiIndex === 'number') {
        slot.messages[targetAiIndex] = { role: 'ai', text: reply };
      } else {
        slot.messages.push({ role: 'ai', text: reply });
      }
      slot.updatedAt = Date.now();
      this.saveAllState();

      if (this.state.activeSlotIndex === slotIndex) {
        this.renderCurrentSlot();
      }
      this.renderSlotList();
    } catch (err) {
      clearTimeout(timeoutId);
      const aborted = err && err.name === 'AbortError';
      const detail = (err && err.message) ? err.message : 'Sunucu / API bağlantı hatası';
      const fallbackMsg = aborted
        ? (this.state.currentLang === 'en' ? 'Response stopped or timed out.' : 'Yanıt durduruldu veya zaman aşımına uğradı.')
        : `${strings.dialogWarnTitle} (/api/chat): ${detail}`;

      if (typeof targetAiIndex === 'number') {
        slot.messages[targetAiIndex] = { role: 'ai', text: fallbackMsg };
      } else {
        slot.messages.push({ role: 'ai', text: fallbackMsg });
      }
      slot.updatedAt = Date.now();
      this.saveAllState();

      if (this.state.activeSlotIndex === slotIndex) {
        this.renderCurrentSlot();
      }
      this.renderSlotList();
    } finally {
      this.state.isGeneratingReply = false;
      this.state.activeAbortController = null;
      this.updateSendButtonState();
    }
  }

  async sendMsg() {
    const strings = this.t();
    if (this.state.isGeneratingReply) return;

    const text = this.readComposerText();
    if (!text) {
      await this.openDialogModal({
        title: strings.dialogWarnTitle,
        desc: strings.emptyMessageWarn,
        confirmText: strings.ok,
        showCancel: false,
        danger: true
      });
      this.dom.inp.focus();
      return;
    }

    const slot = this.state.slots[this.state.activeSlotIndex];
    if (!slot) return;

    if (slot.locked) {
      await this.openDialogModal({
        title: strings.dialogWarnTitle,
        desc: strings.slotLockedMsg,
        confirmText: strings.ok,
        showCancel: false,
        danger: true
      });
      return;
    }

    this.dom.inp.value = '';
    this.dom.inp.style.height = 'auto';
    this.state.editingMessageIndex = null;

    slot.messages.push({ role: 'user', text });
    slot.updatedAt = Date.now();
    if (!slot.customTitle) {
      slot.title = this.deriveSlotTitle(slot);
    }
    this.renderSlotList();
    this.renderCurrentSlot();
    this.saveAllState();

    await this.runReplyGeneration(this.state.activeSlotIndex, null);
  }

  async regenerateAt(aiMsgIndex) {
    if (this.state.isGeneratingReply) return;
    const slot = this.state.slots[this.state.activeSlotIndex];
    if (!slot || slot.locked || !slot.messages[aiMsgIndex] || slot.messages[aiMsgIndex].role !== 'ai') return;
    await this.runReplyGeneration(this.state.activeSlotIndex, aiMsgIndex);
  }

  copyBubbleText(btn, explicitText = null) {
    const strings = this.t();
    let content = explicitText;
    if (typeof content !== 'string') {
      const bubble = btn.closest('.msg');
      const textEl = bubble ? bubble.querySelector('.msg-text') : null;
      content = textEl ? textEl.textContent : '';
    }
    if (!content) return;

    const markCopied = () => {
      btn.textContent = strings.copied;
      btn.classList.add('copied');
      setTimeout(() => {
        btn.textContent = this.t().copy;
        btn.classList.remove('copied');
      }, 1400);
    };

    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(content).then(markCopied).catch(() => this.fallbackCopy(content, markCopied));
    } else {
      this.fallbackCopy(content, markCopied);
    }
  }

  fallbackCopy(text, cb) {
    const ta = document.createElement('textarea');
    ta.value = text;
    ta.style.position = 'fixed';
    ta.style.opacity = '0';
    document.body.appendChild(ta);
    ta.select();
    try {
      document.execCommand('copy');
      if (cb) cb();
    } catch {}
    document.body.removeChild(ta);
  }
}

const vynChat = new VynChatController();

window.resolveDialogModal = (res) => vynChat.resolveDialogModal(res);
window.closePinModal = () => vynChat.closePinModal();
window.handlePinInputChange = () => vynChat.handlePinInputChange();
window.handlePinInputKey = (e) => vynChat.handlePinInputKey(e);
window.submitPinModal = () => vynChat.submitPinModal();
window.toggleSidebar = (force) => vynChat.toggleSidebar(force);
window.startNewSlotChat = () => vynChat.startNewSlotChat();
window.setCodingMode = (enabled) => vynChat.setCodingMode(enabled);
window.setDeviceMode = (mode) => vynChat.setDeviceMode(mode);
window.setLang = (lang) => vynChat.setLang(lang);
window.setTheme = (theme) => vynChat.setTheme(theme);
window.copyBubbleText = (btn, text) => vynChat.copyBubbleText(btn, text);
window.useStarter = (idx) => vynChat.useStarter(idx);
window.autoResize = (el) => vynChat.autoResize(el);
window.handleKey = (e) => vynChat.handleKey(e);
window.onPrimaryAction = () => vynChat.onPrimaryAction();
window.setThinkingMode = (mode) => vynChat.setThinkingMode(mode);

vynChat.init();
