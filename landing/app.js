// Public GitHub repository — automatically fetches the latest macOS, Windows, and Linux
// installers directly from GitHub Releases!
const GITHUB_REPO = 'siegdev/milo';

const TRANSLATIONS = {
  pt: {
    nav_features: 'Recursos',
    nav_compare: 'Milo vs Franz',
    nav_pricing: 'Preços',
    nav_download: 'Baixar grátis',
    hero_pill: 'Meet Milo • macOS, Windows e Linux • 100% gratuito',
    hero_title_1: 'Todos os seus mensageiros em um só lugar.',
    hero_title_2: 'Mais leve que o Franz. 100% gratuito.',
    hero_subtitle:
      'Conecte múltiplas contas de WhatsApp, Slack, Discord, Gmail, Telegram e Notion em sessões isoladas — com migração automática do Franz, Tela Dividida, Snippets e economia inteligente de RAM.',
    hero_compare: 'Comparar com o Franz',
    hero_meta: 'v0.1.1 • Assinado e notarizado pela Apple (macOS) • Local-first • Sem precisar criar conta',
    mockup_split: 'Tela dividida',
    mockup_tag: 'Sessão isolada • Ativo',
    mockup_split_tag: 'Lado a lado',
    feat_title: 'Feito para quem trabalha o dia inteiro conectado',
    feat_sub: 'Tudo o que os usuários amam em agregadores desktop — sem travamentos nem pegadinhas.',
    f1_t: 'Múltiplas contas isoladas',
    f1_d: 'Rode 2 WhatsApps, 3 Slacks e vários Gmails simultaneamente sem conflito de cookies ou login.',
    f2_t: 'Economia & Monitor de RAM',
    f2_d: 'Veja o consumo real de memória por app e hiberna apps inativos automaticamente mantendo sua conta conectada.',
    f3_t: 'Tela Dividida Redimensionável',
    f3_d: 'Acompanhe WhatsApp e Slack ou Gmail e Notion lado a lado na mesma janela ajustando a divisória.',
    f4_t: 'Respostas Rápidas & Lembretes',
    f4_d: 'Insira textos prontos (/pix, /reuniao) em 1 clique e crie lembretes de follow-up com notificação nativa.',
    f5_t: 'Modo Privacidade (Blur ⌘⇧B) & PIN',
    f5_d: 'Borre conversas, nomes e imagens no escritório (revela ao passar o mouse), oculte prévias nas notificações e proteja com PIN.',
    f6_t: 'Migração do Franz em 1 clique',
    f6_d: 'O Milo detecta automaticamente sua instalação local do Franz, Ferdium ou Rambox e traz seus apps sem esforço.',
    mob_title: 'Você está no celular — o Milo é um app desktop (Mac, Windows e Linux)',
    mob_sub: 'Salve o link agora para baixar em 1 clique quando estiver no computador:',
    mob_copy: 'Copiar link para o PC',
    mob_copied: 'Link copiado! ✓',
    mob_email: 'Enviar pro meu e-mail',
    tab_split: 'Tela Dividida (WhatsApp + Slack)',
    tab_blur: 'Modo Privacidade Blur (⌘⇧B)',
    tab_switcher: 'Quick Switcher (⌘K)',
    blur_hint: 'Modo Privacidade ativo — passe o mouse sobre a tela para revelar',
    sec_title: 'Privacidade e segurança local-first',
    sec_sub: 'Construído para quem usa contas pessoais e de trabalho com total tranquilidade.',
    t1_t: 'Zero servidores no meio',
    t1_d: 'O Milo conecta direto nos servidores oficiais do WhatsApp, Slack, Gmail e Discord. Nenhuma mensagem ou credencial passa por nós.',
    t2_t: 'Partições Chromium isoladas',
    t2_d: 'Cada conta roda em seu próprio armazenamento local isolado — seus cookies ficam apenas no disco do seu computador.',
    t3_t: 'Seguro para o escritório e reuniões',
    t3_d: 'Ative o Modo Blur (⌘⇧B) para borrar mensagens na tela, Modo Privacidade nas notificações e bloqueio por PIN em 1 atalho.',
    cmp_title: 'Por que migrar do Franz para o Milo?',
    cmp_sub: 'Construímos o Milo para entregar mais velocidade, menos consumo de memória e preço justo no mundo todo.',
    cmp_col1: 'Recurso',
    cmp_r1: 'Quantidade de serviços',
    cmp_r1_m: 'Ilimitados grátis',
    cmp_r1_f: 'Máximo 3 serviços',
    cmp_r2: 'Tela de espera de 10s (nag screen)',
    cmp_r2_m: 'Zero anúncios ou esperas',
    cmp_r2_f: 'Sim, exibe espera constante',
    cmp_r3: 'Workspaces & Tela Dividida',
    cmp_r3_m: 'Inclusos gratuitamente',
    cmp_r3_f: 'Apenas no plano pago',
    cmp_r4: 'Hibernação + Monitor de RAM',
    cmp_r4_m: 'Inclusos gratuitamente',
    cmp_r4_f: 'Limitado',
    cmp_r5: 'Snippets, Pomodoro, PIN & Roteador de Links',
    cmp_r5_m: 'Inclusos gratuitamente',
    cmp_r6: 'Preço futuro (recursos em nuvem)',
    cmp_r6_m: 'Grátis local • Pro ~US$ 2.99/mês',
    price_title: 'Grátis para todos. Transparente desde o dia 1.',
    price_sub: 'Comece sem cartão e sem conta. O uso local no seu computador continuará sempre gratuito.',
    price_now: 'Disponível agora',
    price_soon: 'Em breve',
    price_mo: '/ mês',
    price_cta: 'Baixar gratuitamente',
    p1: 'Serviços e contas ilimitados',
    p2: 'Workspaces, Tela Dividida e Snippets',
    p3: 'Hibernação e Monitor de RAM',
    p4: 'Pomodoro, PIN Lock e Dark Mode forçado',
    p5: 'Backup local e migração do Franz',
    pro1: 'Tudo do Milo Free',
    pro2: 'Cloud Sync criptografado entre dispositivos',
    pro3: 'Workspaces compartilhados para equipes',
    pro4: 'Busca unificada & resumos com IA',
    pro5: 'Suporte prioritário',
    waitlist_btn: 'Avisar no lançamento',
    dl_title: 'Baixe o Milo para seu sistema',
    dl_sub: 'Instalação rápida, leve e sem cadastro obrigatório.',
    mac_note:
      '✓ macOS oficialmente assinado e notarizado pela Apple (Gatekeeper aprovado — abre direto sem avisos).',
    footer_right: 'Privacidade em primeiro lugar • Local-first',
    footer_whdev: 'Um produto whdev',
    dl_mac_cta: 'Baixar Milo grátis para macOS',
    dl_win_cta: 'Baixar Milo grátis para Windows',
    dl_linux_cta: 'Baixar Milo grátis para Linux',
    dl_default_cta: 'Baixar Milo grátis',
    waitlist_ok: 'Você entrou na lista! Avisaremos quando o Milo Pro lançar.'
  },
  en: {
    nav_features: 'Features',
    nav_compare: 'Milo vs Franz',
    nav_pricing: 'Pricing',
    nav_download: 'Download free',
    hero_pill: 'Meet Milo • macOS, Windows & Linux • 100% Free',
    hero_title_1: 'All your messaging apps in one place.',
    hero_title_2: 'Lighter than Franz. 100% free.',
    hero_subtitle:
      'Run multiple WhatsApp, Slack, Discord, Gmail, Telegram, and Notion accounts in isolated sessions — with 1-click Franz migration, Split View, Snippets, and smart RAM hibernation.',
    hero_compare: 'Compare with Franz',
    hero_meta: 'v0.1.1 • Signed & notarized by Apple (macOS) • Local-first • No account required',
    mockup_split: 'Split View',
    mockup_tag: 'Isolated session • Active',
    mockup_split_tag: 'Side by side',
    feat_title: 'Built for people who live in messaging apps all day',
    feat_sub: 'Everything you love in desktop hubs — without artificial paywalls or RAM bloat.',
    f1_t: 'Multiple isolated accounts',
    f1_d: 'Run 2 WhatsApps, 3 Slacks, and multiple Gmail inboxes simultaneously with zero cookie collisions.',
    f2_t: 'RAM Monitor & Auto-Hibernation',
    f2_d: 'See real live memory usage per app and automatically hibernate idle tabs while keeping accounts signed in.',
    f3_t: 'Resizable Split View',
    f3_d: 'Keep WhatsApp and Slack or Gmail and Notion open side-by-side with a draggable divider.',
    f4_t: 'Quick Snippets & Reminders',
    f4_d: 'Insert reusable replies in 1 click and schedule follow-up reminders with native desktop notifications.',
    f5_t: 'Privacy Blur Mode (⌘⇧B) & PIN Lock',
    f5_d: 'Blur chats, contact names, and media at the office (hover to reveal), hide notification previews, and lock with a PIN.',
    f6_t: '1-Click Franz / Ferdium Migration',
    f6_d: 'Milo automatically detects your local Franz, Ferdium, or Rambox setup and migrates your apps cleanly.',
    mob_title: "You're on mobile — Milo is a desktop app (Mac, Windows & Linux)",
    mob_sub: 'Save the link now to download in 1 click when you are back at your computer:',
    mob_copy: 'Copy link for desktop',
    mob_copied: 'Link copied! ✓',
    mob_email: 'Email link to myself',
    tab_split: 'Split View (WhatsApp + Slack)',
    tab_blur: 'Privacy Blur Mode (⌘⇧B)',
    tab_switcher: 'Quick Switcher (⌘K)',
    blur_hint: 'Privacy Blur active — hover over the screen to reveal',
    sec_title: 'Local-first privacy & security',
    sec_sub: 'Built so you can run personal and work accounts with complete peace of mind.',
    t1_t: 'Zero servers in the middle',
    t1_d: 'Milo connects directly to official WhatsApp, Slack, Gmail, and Discord servers. Your messages and credentials never touch our servers.',
    t2_t: 'Isolated Chromium partitions',
    t2_d: 'Every account runs in its own isolated local storage partition — cookies stay strictly on your machine.',
    t3_t: 'Office & screen-share ready',
    t3_d: 'Toggle Privacy Blur (⌘⇧B) to blur messages on screen, hide notification text during calls, or lock Milo with a PIN.',
    cmp_title: 'Why switch from Franz to Milo?',
    cmp_sub: 'Built to be faster, lighter on memory, and fair for users worldwide.',
    cmp_col1: 'Feature',
    cmp_r1: 'Number of services',
    cmp_r1_m: 'Unlimited for free',
    cmp_r1_f: 'Limited to 3 services',
    cmp_r2: '10-second nag screen',
    cmp_r2_m: 'Zero ads or delays',
    cmp_r2_f: 'Frequent wait screens',
    cmp_r3: 'Workspaces & Split View',
    cmp_r3_m: 'Included for free',
    cmp_r3_f: 'Paid plan only',
    cmp_r4: 'Auto-Hibernation + RAM Monitor',
    cmp_r4_m: 'Included for free',
    cmp_r4_f: 'Limited',
    cmp_r5: 'Snippets, Pomodoro, PIN & Smart Link Router',
    cmp_r5_m: 'Included for free',
    cmp_r6: 'Future optional Cloud Pro price',
    cmp_r6_m: 'Free locally • Pro ~$2.99/mo',
    price_title: 'Free for everyone. Transparent from day one.',
    price_sub: 'No account or credit card required. Local usage on your computer will stay free forever.',
    price_now: 'Available now',
    price_soon: 'Coming soon',
    price_mo: '/ mo',
    price_cta: 'Download for free',
    p1: 'Unlimited apps & multiple accounts',
    p2: 'Workspaces, Split View & Snippets',
    p3: 'Auto-Hibernation & live RAM Monitor',
    p4: 'Pomodoro, PIN Lock & Forced Dark Mode',
    p5: 'Local backup & Franz auto-migration',
    pro1: 'Everything in Milo Free',
    pro2: 'End-to-end encrypted Cloud Sync',
    pro3: 'Shared Team Workspaces',
    pro4: 'Unified search & optional AI summaries',
    pro5: 'Priority support',
    waitlist_btn: 'Notify me at launch',
    dl_title: 'Download Milo for your OS',
    dl_sub: 'Fast, lightweight install. No sign-up required.',
    mac_note:
      '✓ Officially Developer ID signed & notarized by Apple for macOS (opens directly with zero Gatekeeper warnings).',
    footer_right: 'Privacy-first • Local-first',
    footer_whdev: 'A whdev product',
    dl_mac_cta: 'Download Milo free for macOS',
    dl_win_cta: 'Download Milo free for Windows',
    dl_linux_cta: 'Download Milo free for Linux',
    dl_default_cta: 'Download Milo free',
    waitlist_ok: "You're on the waitlist! We'll email you when Milo Pro launches."
  }
};

let currentLang = navigator.language?.toLowerCase().startsWith('pt') ? 'pt' : 'en';

function applyLanguage(lang) {
  currentLang = lang;
  const dict = TRANSLATIONS[lang] || TRANSLATIONS.en;
  document.documentElement.lang = lang === 'pt' ? 'pt-BR' : 'en';
  document.querySelectorAll('[data-i18n]').forEach((el) => {
    const key = el.getAttribute('data-i18n');
    if (key && dict[key]) el.textContent = dict[key];
  });

  const primaryBtn = document.getElementById('primary-download-btn');
  if (primaryBtn) {
    const ua = navigator.userAgent.toLowerCase();
    if (ua.includes('mac') && !ua.includes('iphone') && !ua.includes('ipad')) {
      primaryBtn.textContent = dict.dl_mac_cta;
    } else if (ua.includes('win')) {
      primaryBtn.textContent = dict.dl_win_cta;
    } else if (ua.includes('linux') && !ua.includes('android')) {
      primaryBtn.textContent = dict.dl_linux_cta;
    } else {
      primaryBtn.textContent = dict.dl_default_cta;
    }
  }
  renderShowcase();
}

const langToggle = document.getElementById('lang-toggle');
if (langToggle) {
  langToggle.addEventListener('click', () => {
    applyLanguage(currentLang === 'pt' ? 'en' : 'pt');
  });
}

// Real Retina 2x Interactive Showcase
let activeShowcaseView = 'split';

function renderShowcase() {
  const img = document.getElementById('showcase-img');
  const blurOverlay = document.getElementById('showcase-blur-overlay');
  if (!img) return;

  if (activeShowcaseView === 'switcher') {
    img.setAttribute('src', './assets/milo-quick-switcher.jpg');
    if (blurOverlay) blurOverlay.setAttribute('hidden', '');
    return;
  }

  img.setAttribute(
    'src',
    currentLang === 'pt' ? './assets/milo-pt-split-view.jpg' : './assets/milo-en-split-view.jpg'
  );
  if (blurOverlay) {
    if (activeShowcaseView === 'blur') blurOverlay.removeAttribute('hidden');
    else blurOverlay.setAttribute('hidden', '');
  }
}

document.querySelectorAll('.showcase__tab').forEach((btn) => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.showcase__tab').forEach((b) => b.classList.remove('showcase__tab--active'));
    btn.classList.add('showcase__tab--active');
    activeShowcaseView = btn.dataset.view || 'split';
    renderShowcase();
    trackLandingEvent('landing_showcase_tab', { view: activeShowcaseView });
  });
});

// Auto-wire GitHub Release download URLs when GITHUB_REPO is configured
async function hydrateGitHubReleaseDownloads() {
  if (!GITHUB_REPO) return;
  try {
    const releasesFallback = `https://github.com/${GITHUB_REPO}/releases/latest`;
    const macEl = document.getElementById('dl-mac');
    const macIntelEl = document.getElementById('dl-mac-intel');
    const winEl = document.getElementById('dl-win');
    const linuxEl = document.getElementById('dl-linux');
    const primaryBtn = document.getElementById('primary-download-btn');

    const res = await fetch(`https://api.github.com/repos/${GITHUB_REPO}/releases/latest`);
    if (!res.ok) {
      if (macEl) macEl.setAttribute('href', releasesFallback);
      if (macIntelEl) macIntelEl.setAttribute('href', releasesFallback);
      if (winEl) winEl.setAttribute('href', releasesFallback);
      if (linuxEl) linuxEl.setAttribute('href', releasesFallback);
      if (primaryBtn) primaryBtn.setAttribute('href', releasesFallback);
      return;
    }
    const release = await res.json();
    const assets = Array.isArray(release.assets) ? release.assets : [];

    const macArmAsset =
      assets.find((a) => /arm64\.dmg$/i.test(a.name)) ||
      assets.find((a) => /\.dmg$/i.test(a.name));
    const macIntelAsset =
      assets.find((a) => /\.dmg$/i.test(a.name) && !/arm64/i.test(a.name)) || macArmAsset;
    const winAsset = assets.find((a) => /\.exe$/i.test(a.name));
    const linuxAsset =
      assets.find((a) => /\.AppImage$/i.test(a.name)) ||
      assets.find((a) => /\.deb$/i.test(a.name));

    if (macEl) macEl.setAttribute('href', macArmAsset ? macArmAsset.browser_download_url : releasesFallback);
    if (macIntelEl) macIntelEl.setAttribute('href', macIntelAsset ? macIntelAsset.browser_download_url : releasesFallback);
    if (winEl) winEl.setAttribute('href', winAsset ? winAsset.browser_download_url : releasesFallback);
    if (linuxEl) linuxEl.setAttribute('href', linuxAsset ? linuxAsset.browser_download_url : releasesFallback);

    if (primaryBtn) {
      const ua = navigator.userAgent.toLowerCase();
      const isMobile = /iphone|ipad|ipod|android/.test(ua);
      if (!isMobile && ua.includes('mac') && macArmAsset) {
        primaryBtn.setAttribute('href', macArmAsset.browser_download_url);
      } else if (!isMobile && ua.includes('win') && winAsset) {
        primaryBtn.setAttribute('href', winAsset.browser_download_url);
      } else if (!isMobile && ua.includes('linux') && linuxAsset) {
        primaryBtn.setAttribute('href', linuxAsset.browser_download_url);
      } else {
        primaryBtn.setAttribute('href', releasesFallback);
      }
    }
  } catch {
    // Keep default fallback links
  }
}

const POSTHOG_KEY = 'phc_mkx3hdC2PKdkPTPqhEiTqzqCwo9at4o2VptBVdipGB2W';
const POSTHOG_HOST = 'https://us.i.posthog.com';

function getLandingVisitorId() {
  try {
    let id = window.localStorage.getItem('milo_landing_vid');
    if (!id) {
      id = 'web_' + Date.now().toString(36) + '_' + Math.random().toString(36).slice(2, 10);
      window.localStorage.setItem('milo_landing_vid', id);
    }
    return id;
  } catch {
    return 'web_anon_' + Math.random().toString(36).slice(2, 10);
  }
}

function detectVisitorOs() {
  const ua = navigator.userAgent.toLowerCase();
  if (ua.includes('mac')) return 'macos';
  if (ua.includes('win')) return 'windows';
  if (ua.includes('linux')) return 'linux';
  if (ua.includes('iphone') || ua.includes('ipad')) return 'ios';
  if (ua.includes('android')) return 'android';
  return 'other';
}

function trackLandingEvent(event, extraProps) {
  try {
    const payload = {
      api_key: POSTHOG_KEY,
      event,
      distinct_id: getLandingVisitorId(),
      timestamp: new Date().toISOString(),
      properties: {
        $lib: 'milo-landing',
        $current_url: window.location.href,
        $referrer: document.referrer || 'direct',
        lang: currentLang,
        os: detectVisitorOs(),
        $process_person_profile: false,
        ...(extraProps || {})
      }
    };
    void fetch(`${POSTHOG_HOST}/capture/`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
      keepalive: true
    }).catch(() => {});
  } catch {
    // Analytics must never block page interaction
  }
}

function bindDownloadTracking() {
  const map = [
    ['primary-download-btn', 'hero_primary'],
    ['dl-mac', 'macos_arm64'],
    ['dl-mac-intel', 'macos_x64'],
    ['dl-win', 'windows'],
    ['dl-linux', 'linux']
  ];
  for (const [id, target] of map) {
    const el = document.getElementById(id);
    if (!el) continue;
    el.addEventListener('click', () => {
      trackLandingEvent('landing_download_click', {
        target,
        href: el.getAttribute('href') || ''
      });
    });
  }
}

function setupMobileHelper() {
  const os = detectVisitorOs();
  const banner = document.getElementById('mobile-banner');
  if (banner && (os === 'ios' || os === 'android')) {
    banner.removeAttribute('hidden');
  }
  const copyBtn = document.getElementById('mobile-copy-btn');
  if (copyBtn) {
    copyBtn.addEventListener('click', async () => {
      try {
        await navigator.clipboard.writeText(window.location.href);
        copyBtn.textContent = (TRANSLATIONS[currentLang] || TRANSLATIONS.en).mob_copied;
        trackLandingEvent('landing_mobile_copy_link');
      } catch {
        // Fallback ignore
      }
    });
  }
  const emailBtn = document.getElementById('mobile-email-btn');
  if (emailBtn) {
    emailBtn.addEventListener('click', () => {
      trackLandingEvent('landing_mobile_email_link');
    });
  }
}

const waitlistForm = document.getElementById('waitlist-form');
const waitlistMsg = document.getElementById('waitlist-msg');
if (waitlistForm && waitlistMsg) {
  waitlistForm.addEventListener('submit', (e) => {
    e.preventDefault();
    trackLandingEvent('landing_waitlist_submit');
    waitlistMsg.textContent = TRANSLATIONS[currentLang].waitlist_ok;
    waitlistForm.reset();
  });
}

applyLanguage(currentLang);
setupMobileHelper();
bindDownloadTracking();
trackLandingEvent('landing_pageview');
void hydrateGitHubReleaseDownloads();
