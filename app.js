// HashtagPro v1.0 — 100% client-side, no tracking, no server.
// Génère 15 hashtags pertinents à partir du sujet, de la niche et de la langue.
// Honnête : aucun chiffre de portée, de vues ou de performance inventé.

const $ = (s) => document.querySelector(s);

const NICHES = ['video', 'cuisine', 'fitness', 'voyage', 'beaute', 'mode', 'business', 'musique', 'tech'];

// Base de hashtags : par langue, par niche, par catégorie.
// Chaque niche a 6 populaires + 8 de niche + 5 de communauté = 19 hashtags.
const HASHTAGS = {
  fr: {
    video: {
      popular: ['createurcontenu', 'reels', 'tiktok', 'video', 'createur', 'videaste'],
      niche: ['montagevideo', 'capcut', 'astucemontage', 'reelsinstagram', 'videocreateur', 'tournage', 'editionvideo', 'short'],
      community: ['createursfr', 'communautecreateurs', 'tipscreateur', 'apprendremontage', 'createurfrancais']
    },
    cuisine: {
      popular: ['cuisine', 'recette', 'food', 'miam', 'faitmaison', 'gourmand'],
      niche: ['cuisinehealthy', 'recettefacile', 'cuisinesaine', 'recetterapide', 'cuisinefrancaise', 'batchcooking', 'recettehealthy', 'ideerecette'],
      community: ['foodlover', 'cuisinemaison', 'passioncuisine', 'foodfr', 'recettesimple']
    },
    fitness: {
      popular: ['fitness', 'sport', 'musculation', 'entrainement', 'sante', 'bienetre'],
      niche: ['fitnessfr', 'muscu', 'coachsportif', 'pertedepoids', 'renforcement', 'cardio', 'workoutfr', 'seancetraining'],
      community: ['teamfitness', 'fitfrance', 'objectifforme', 'sportmotivation', 'fitlife']
    },
    voyage: {
      popular: ['voyage', 'travel', 'vacances', 'decouverte', 'aventure', 'roadtrip'],
      niche: ['voyageur', 'tourisme', 'vanlife', 'escapade', 'destination', 'carnetdevoyage', 'voyagefr', 'routard'],
      community: ['passionvoyage', 'travelblogger', 'wanderlustfr', 'voyageurs', 'explorelemonde']
    },
    beaute: {
      popular: ['beaute', 'makeup', 'skincare', 'soin', 'glam', 'beauteaddict'],
      niche: ['routinebeaute', 'maquillage', 'soinsvisage', 'beautenaturelle', 'astucebeaute', 'skincareroutine', 'glowup', 'maquillagenaturel'],
      community: ['beautylover', 'beautytips', 'makeupartist', 'skincareaddict', 'beautenature']
    },
    mode: {
      popular: ['mode', 'fashion', 'style', 'outfit', 'look', 'tendance'],
      niche: ['modedujour', 'lookdjour', 'styleinspiration', 'modefrancaise', 'ootd', 'fashionista', 'vetements', 'tenues'],
      community: ['fashionlover', 'styleblogger', 'modeaddict', 'lookbook', 'fashionfr']
    },
    business: {
      popular: ['business', 'entrepreneur', 'entrepreneuriat', 'mindset', 'motivation', 'reussite'],
      niche: ['entreprendre', 'freelance', 'sidebusiness', 'marketing', 'vendreenligne', 'etsybusiness', 'createurentreprise', 'independant'],
      community: ['entrepreneurfr', 'businessenligne', 'bosslife', 'entrepreneuse', 'entrepreneurlife']
    },
    musique: {
      popular: ['musique', 'music', 'chanteur', 'artiste', 'concert', 'son'],
      niche: ['musiquefr', 'musicien', 'producteur', 'beatmaker', 'nouveauson', 'studio', 'chanson', 'playlist'],
      community: ['musiclover', 'artistefr', 'passionmusique', 'musicienfr', 'decouvertemusicale']
    },
    tech: {
      popular: ['tech', 'technologie', 'innovation', 'digital', 'informatique', 'ia'],
      niche: ['intelligenceartificielle', 'dev', 'developpeur', 'code', 'programmation', 'startup', 'numerique', 'web'],
      community: ['techfr', 'devlife', 'programmeur', 'geek', 'innovationfr']
    }
  },
  en: {
    video: {
      popular: ['reels', 'tiktok', 'videocreator', 'contentcreator', 'videoediting', 'creator'],
      niche: ['videoedit', 'capcut', 'editingtips', 'reelsinstagram', 'videotips', 'filmmaking', 'contenttips', 'shortvideo'],
      community: ['creatorscommunity', 'creatorlife', 'editingcommunity', 'learnvideo', 'creatorsupport']
    },
    cuisine: {
      popular: ['food', 'recipe', 'cooking', 'yummy', 'homemade', 'foodie'],
      niche: ['healthyrecipes', 'easyrecipes', 'homecooking', 'quickrecipes', 'foodblog', 'mealprep', 'healthyeating', 'dinnerideas'],
      community: ['foodlover', 'foodblogger', 'cookathome', 'foodcommunity', 'recipeideas']
    },
    fitness: {
      popular: ['fitness', 'workout', 'gym', 'training', 'health', 'wellness'],
      niche: ['fitlife', 'muscle', 'strengthtraining', 'weightloss', 'cardio', 'homeworkout', 'fitjourney', 'personaltrainer'],
      community: ['fitnessmotivation', 'gymlife', 'fitfam', 'workoutmotivation', 'fitnesscommunity']
    },
    voyage: {
      popular: ['travel', 'wanderlust', 'vacation', 'adventure', 'explore', 'trip'],
      niche: ['travelblogger', 'backpacking', 'vanlife', 'travelphotography', 'roadtrip', 'destination', 'traveltips', 'getaway'],
      community: ['travelcommunity', 'passportready', 'traveladdict', 'exploremore', 'travelgram']
    },
    beaute: {
      popular: ['beauty', 'makeup', 'skincare', 'glow', 'selfcare', 'beautyblogger'],
      niche: ['beautytips', 'makeupartist', 'skincareroutine', 'beautyhacks', 'naturalbeauty', 'glowup', 'makeuproutine', 'facialcare'],
      community: ['beautylovers', 'makeupcommunity', 'skincarelover', 'beautyaddict', 'glowingskin']
    },
    mode: {
      popular: ['fashion', 'style', 'outfit', 'ootd', 'look', 'trends'],
      niche: ['fashionblogger', 'streetstyle', 'outfitinspo', 'fashionista', 'styleinspo', 'wardrobe', 'fashionweek', 'dailyoutfit'],
      community: ['fashionlover', 'stylecommunity', 'fashionaddict', 'outfitideas', 'fashiondaily']
    },
    business: {
      popular: ['business', 'entrepreneur', 'entrepreneurship', 'mindset', 'success', 'motivation'],
      niche: ['smallbusiness', 'freelance', 'sidehustle', 'marketing', 'onlinebusiness', 'startup', 'sellingonline', 'solopreneur'],
      community: ['entrepreneurlife', 'businessowner', 'hustle', 'bosslife', 'startupcommunity']
    },
    musique: {
      popular: ['music', 'musician', 'artist', 'song', 'concert', 'singer'],
      niche: ['newmusic', 'beatmaker', 'producer', 'musicproduction', 'playlist', 'songwriter', 'studio', 'musicvideo'],
      community: ['musiclover', 'indiemusic', 'musiccommunity', 'artistlife', 'musicdiscovery']
    },
    tech: {
      popular: ['tech', 'technology', 'innovation', 'digital', 'ai', 'coding'],
      niche: ['developer', 'programming', 'software', 'startup', 'webdev', 'artificialintelligence', 'codinglife', 'technews'],
      community: ['techcommunity', 'devlife', 'programmers', 'geeklife', 'techlover']
    }
  }
};

// Mots-clés du sujet -> hashtags supplémentaires liés au sujet (FR et EN).
const KEYWORDS = [
  { words: ['cuisine', 'recette', 'food', 'cook', 'healthy', 'healthycooking'], fr: ['cuisinehealthy', 'recettefacile', 'faitmaison'], en: ['healthyrecipes', 'easyrecipes', 'homecooking'] },
  { words: ['fitness', 'muscu', 'sport', 'gym', 'workout', 'training'], fr: ['fitnessfr', 'muscu', 'sportmotivation'], en: ['fitlife', 'gymlife', 'workoutmotivation'] },
  { words: ['voyage', 'travel', 'vacances', 'vacation', 'vanlife', 'roadtrip'], fr: ['voyagefr', 'vanlife', 'roadtrip'], en: ['travelblogger', 'vanlife', 'roadtrip'] },
  { words: ['montage', 'video', 'reel', 'tiktok', 'edit'], fr: ['montagevideo', 'astucemontage', 'reelsinstagram'], en: ['videoedit', 'editingtips', 'reelsinstagram'] },
  { words: ['beaute', 'beauty', 'makeup', 'maquillage', 'skincare', 'soin'], fr: ['routinebeaute', 'astucebeaute', 'glowup'], en: ['beautytips', 'skincareroutine', 'glowup'] },
  { words: ['mode', 'fashion', 'outfit', 'style', 'look'], fr: ['modedujour', 'styleinspiration', 'ootd'], en: ['outfitinspo', 'styleinspo', 'ootd'] },
  { words: ['business', 'entrepreneur', 'freelance', 'vente', 'etsy', 'selling', 'boutique'], fr: ['entreprendre', 'vendreenligne', 'freelance'], en: ['smallbusiness', 'sellingonline', 'freelance'] },
  { words: ['musique', 'music', 'chant', 'chanson', 'beat', 'song'], fr: ['musiquefr', 'beatmaker', 'nouveauson'], en: ['newmusic', 'beatmaker', 'musiclover'] },
  { words: ['tech', 'ia', 'ai', 'code', 'dev', 'programmation', 'programming', 'app'], fr: ['techfr', 'developpeur', 'intelligenceartificielle'], en: ['developer', 'codinglife', 'techcommunity'] },
  { words: ['photo', 'photographie', 'photography', 'portrait'], fr: ['photographie', 'photooftheday', 'photographe'], en: ['photography', 'photooftheday', 'photographer'] },
  { words: ['jardin', 'garden', 'plante', 'plant'], fr: ['jardinage', 'plantes', 'jardin'], en: ['gardening', 'plants', 'gardenlife'] },
  { words: ['anglais', 'english', 'langue', 'language'], fr: ['apprendrelanglais', 'anglaisfacile', 'langues'], en: ['learnenglish', 'englishlearning', 'languages'] }
];

const STOPWORDS = new Set(['le', 'la', 'les', 'de', 'des', 'du', 'un', 'une', 'et', 'en', 'pour', 'sur', 'the', 'a', 'an', 'and', 'for', 'to', 'of', 'in', 'on', 'my', 'mon', 'ma', 'mes']);

function slug(s) {
  return (s || '').normalize('NFD').replace(/[\u0300-\u036f]/g, '')
    .toLowerCase().replace(/[^a-z0-9]+/g, '');
}

function cleanTopic(raw) {
  return (raw || '').trim().replace(/\s+/g, ' ').replace(/[.]+$/, '');
}

function shuffle(arr) {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

// Fonction pure et testable : retourne exactement 15 hashtags (sans #).
function generateHashtags(topic, niche, lang) {
  const langKey = HASHTAGS[lang] ? lang : 'fr';
  const nicheKey = (HASHTAGS[langKey][niche]) ? niche : 'video';
  const pool = HASHTAGS[langKey][nicheKey];
  const lower = (topic || '').toLowerCase();
  const result = [];
  const seen = new Set();
  const push = (tag) => {
    const t = slug(tag);
    if (t && t.length >= 2 && !seen.has(t)) { seen.add(t); result.push(t); }
  };

  // 1. Hashtags tirés des mots du sujet (max 3)
  const words = cleanTopic(topic).toLowerCase().split(/[^a-zàâäéèêëîïôöùûüç]+/i)
    .filter((w) => w.length >= 3 && !STOPWORDS.has(w));
  if (words.length >= 2) push(words.slice(0, 2).join(''));
  words.slice(0, 3).forEach((w) => { if (result.length < 3) push(w); });

  // 2. Hashtags liés aux mots-clés détectés dans le sujet (max 3)
  for (const kw of KEYWORDS) {
    if (kw.words.some((w) => lower.includes(w))) {
      shuffle(kw[langKey]).forEach((t) => { if (result.length < 6) push(t); });
    }
  }

  // 3. Mélange populaire / niche / communauté pour compléter à 15
  const take = (list, n) => shuffle(list).slice(0, n).forEach(push);
  take(pool.popular, 4);
  take(pool.niche, 5);
  take(pool.community, 3);
  // Remplissage si besoin (sujet très court, doublons, etc.)
  shuffle([...pool.popular, ...pool.niche, ...pool.community]).forEach((t) => {
    if (result.length < 15) push(t);
  });
  return result.slice(0, 15);
}

const I18N = {
  fr: {
    hero_title: 'Tes hashtags, en 3 secondes.',
    hero_sub: 'Tu tapes ton sujet, tu choisis ta niche, HashtagPro te donne 15 hashtags pertinents à copier. Fini les hashtags au hasard.',
    privacy: 'Aucune donnée envoyée. Tout se passe dans ton navigateur.',
    label_topic: 'Ton sujet *',
    hint_topic: 'Exemples : « le montage vidéo », « la cuisine healthy », « vendre sur Etsy »',
    label_niche: 'Niche',
    btn_generate: 'Générer 15 hashtags',
    btn_surprise: 'Surprends-moi',
    btn_copy_all: 'Tout copier',
    btn_export: 'Exporter .txt',
    results_title: 'Tes hashtags',
    results_hint: 'Clique sur un hashtag pour le copier. ★ pour le garder en favori.',
    empty_title: 'Essaie maintenant :',
    empty_text: 'Sujet : « le montage vidéo » + Niche : Création vidéo → 15 hashtags prêts à coller sous ton Reel.',
    btn_example: "Tester l'exemple",
    how_title: 'Comment ça marche ?',
    how_1: '1. Écris ton sujet en quelques mots.',
    how_2: '2. Choisis ta niche et ta langue.',
    how_3: '3. Copie tes hashtags préférés et colle-les sous ta vidéo.',
    tip: 'Astuce : mélange des hashtags populaires, de niche et de communauté. Les hashtags de niche touchent les bonnes personnes, même sans être les plus gros.',
    footer_free: 'outil gratuit et open source, licence MIT.',
    footer_made: 'Fait pour les créateurs, par un créateur.',
    error_topic: "Écris d'abord ton sujet, par exemple : le montage vidéo",
    copied: 'Copié !',
    copied_all: 'Les 15 hashtags sont copiés !',
    fav: 'Favori',
    copy: 'Copier',
    count_label: 'hashtags'
  },
  en: {
    hero_title: 'Your hashtags, in 3 seconds.',
    hero_sub: 'Type your topic, pick your niche, HashtagPro gives you 15 relevant hashtags to copy. No more random hashtags.',
    privacy: 'No data sent. Everything runs in your browser.',
    label_topic: 'Your topic *',
    hint_topic: 'Examples: “video editing”, “healthy cooking”, “selling on Etsy”',
    label_niche: 'Niche',
    btn_generate: 'Generate 15 hashtags',
    btn_surprise: 'Surprise me',
    btn_copy_all: 'Copy all',
    btn_export: 'Export .txt',
    results_title: 'Your hashtags',
    results_hint: 'Click a hashtag to copy it. ★ to save it as a favourite.',
    empty_title: 'Try it now:',
    empty_text: 'Topic: “video editing” + Niche: Video creation → 15 hashtags ready to paste under your Reel.',
    btn_example: 'Try the example',
    how_title: 'How does it work?',
    how_1: '1. Write your topic in a few words.',
    how_2: '2. Pick your niche and your language.',
    how_3: '3. Copy your favourite hashtags and paste them under your video.',
    tip: 'Tip: mix popular, niche and community hashtags. Niche hashtags reach the right people, even without being the biggest ones.',
    footer_free: 'free and open-source tool, MIT licence.',
    footer_made: 'Made for creators, by a creator.',
    error_topic: 'Write your topic first, for example: video editing',
    copied: 'Copied!',
    copied_all: 'All 15 hashtags copied!',
    fav: 'Favourite',
    copy: 'Copy',
    count_label: 'hashtags'
  }
};

let lang = 'fr';
let currentTags = [];
let favorites = new Set();
try { favorites = new Set(JSON.parse(localStorage.getItem('hashtagpro_favs') || '[]')); } catch (e) {}

function t(key) { return I18N[lang][key] || I18N.fr[key] || key; }

function generate() {
  const topic = cleanTopic($('#topic').value);
  const errorEl = $('#error');
  if (!topic) {
    errorEl.textContent = t('error_topic');
    errorEl.hidden = false;
    $('#topic').focus();
    return;
  }
  errorEl.hidden = true;
  currentTags = generateHashtags(topic, $('#niche').value, lang);
  renderTags();
  $('#copy-all').disabled = false;
  $('#export-txt').disabled = false;
  try { localStorage.setItem('hashtagpro_last_topic', topic); } catch (e) {}
}

function renderTags() {
  const container = $('#results');
  container.innerHTML = '';
  $('#count').textContent = currentTags.length;
  currentTags.forEach((tag, i) => {
    const label = '#' + tag;
    const div = document.createElement('div');
    div.className = 'tag';
    const isFav = favorites.has(tag);
    div.innerHTML =
      '<div class="tag-num">' + (i + 1) + '</div>' +
      '<div class="tag-text">' + escapeHtml(label) + '</div>' +
      '<div class="tag-actions">' +
      '<button class="icon-btn fav ' + (isFav ? 'active' : '') + '" type="button" title="' + t('fav') + '" aria-label="' + t('fav') + '">★</button>' +
      '<button class="icon-btn copy-btn" type="button">📋 ' + t('copy') + '</button>' +
      '</div>';
    div.querySelector('.copy-btn').addEventListener('click', () => copyText(label));
    div.querySelector('.tag-text').addEventListener('click', () => copyText(label));
    div.querySelector('.fav').addEventListener('click', (e) => {
      if (favorites.has(tag)) { favorites.delete(tag); e.currentTarget.classList.remove('active'); }
      else { favorites.add(tag); e.currentTarget.classList.add('active'); }
      try { localStorage.setItem('hashtagpro_favs', JSON.stringify([...favorites])); } catch (err) {}
    });
    container.appendChild(div);
  });
}

function escapeHtml(s) {
  return s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
}

async function copyText(text) {
  try {
    await navigator.clipboard.writeText(text);
  } catch (e) {
    const ta = document.createElement('textarea');
    ta.value = text; document.body.appendChild(ta); ta.select();
    document.execCommand('copy'); ta.remove();
  }
  showToast(t('copied'));
}

function showToast(msg) {
  document.querySelectorAll('.copied-toast').forEach((el) => el.remove());
  const el = document.createElement('div');
  el.className = 'copied-toast'; el.textContent = '✓ ' + msg;
  document.body.appendChild(el);
  setTimeout(() => el.remove(), 1800);
}

function applyLang(newLang) {
  lang = newLang;
  document.documentElement.lang = newLang;
  document.querySelectorAll('[data-i18n]').forEach((el) => {
    const k = el.getAttribute('data-i18n');
    if (I18N[newLang][k]) el.textContent = I18N[newLang][k];
  });
  document.title = newLang === 'fr'
    ? 'HashtagPro — Générateur de hashtags pour Reels, TikTok & Shorts'
    : 'HashtagPro — Hashtag generator for Reels, TikTok & Shorts';
  $('#btn-fr').classList.toggle('active', newLang === 'fr');
  $('#btn-en').classList.toggle('active', newLang === 'en');
  $('#topic').placeholder = newLang === 'fr'
    ? 'ex : la cuisine healthy, le montage vidéo, le fitness...'
    : 'e.g. healthy cooking, video editing, fitness...';
  if (currentTags.length) renderTags();
}

function exportTxt() {
  if (!currentTags.length) return;
  const topic = cleanTopic($('#topic').value) || 'hashtagpro';
  const content = 'HashtagPro — ' + topic + '\n' + '='.repeat(30) + '\n\n' +
    currentTags.map((tag) => '#' + tag).join(' ') + '\n\n' +
    currentTags.map((tag, i) => (i + 1) + '. #' + tag).join('\n') +
    '\n\n— Généré avec HashtagPro (gratuit, MIT)\n';
  const blob = new Blob([content], { type: 'text/plain;charset=utf-8' });
  const a = document.createElement('a');
  a.href = URL.createObjectURL(blob);
  a.download = 'hashtagpro-' + slug(topic).slice(0, 40) + '.txt';
  a.click();
  URL.revokeObjectURL(a.href);
}

const SURPRISE_TOPICS_FR = ['le montage vidéo', 'la cuisine healthy', 'vendre sur Etsy', 'apprendre l\'anglais', 'le fitness à la maison', 'la photo smartphone', 'le jardinage', 'le budget étudiant'];
const SURPRISE_TOPICS_EN = ['video editing', 'healthy cooking', 'selling on Etsy', 'learning English', 'home fitness', 'smartphone photography', 'gardening', 'student budgeting'];

if (typeof document !== 'undefined') {
  document.addEventListener('DOMContentLoaded', () => {
    $('#generate').addEventListener('click', generate);
    $('#topic').addEventListener('keydown', (e) => { if (e.key === 'Enter') generate(); });
    $('#surprise').addEventListener('click', () => {
      const list = lang === 'fr' ? SURPRISE_TOPICS_FR : SURPRISE_TOPICS_EN;
      $('#topic').value = list[Math.floor(Math.random() * list.length)];
      generate();
    });
    $('#try-example').addEventListener('click', () => {
      $('#topic').value = lang === 'fr' ? 'le montage vidéo' : 'video editing';
      $('#niche').value = 'video';
      generate();
      document.querySelector('.form-card').scrollIntoView({ behavior: 'smooth' });
    });
    $('#copy-all').addEventListener('click', async () => {
      if (!currentTags.length) return;
      await copyText(currentTags.map((tag) => '#' + tag).join(' '));
      showToast(t('copied_all'));
    });
    $('#export-txt').addEventListener('click', exportTxt);
    $('#btn-fr').addEventListener('click', () => applyLang('fr'));
    $('#btn-en').addEventListener('click', () => applyLang('en'));
    try {
      const last = localStorage.getItem('hashtagpro_last_topic');
      if (last) $('#topic').value = last;
    } catch (e) {}
  });
}

if (typeof module !== 'undefined' && module.exports) {
  module.exports = { generateHashtags, HASHTAGS, NICHES };
}
