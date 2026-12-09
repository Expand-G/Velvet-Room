const SUPABASE_URL = 'https://hgujjhrnlofmshqbojfb.supabase.co/rest/v1/';
const SUPABASE_ANON_KEY = 'sb_secret_yL0aPXmF8AtgqXTuV3mx-Q_9zbTVUbr';
const CLOUD_ENABLED = (
  SUPABASE_URL.startsWith('https://') &&
  !SUPABASE_URL.includes('hgujjhrnlofmshqbojfb') &&
  SUPABASE_ANON_KEY !== 'sb_secret_yL0aPXmF8AtgqXTuV3mx-Q_9zbTVUbr'
);

const sbClient = (CLOUD_ENABLED && window.supabase && typeof window.supabase.createClient === 'function')
  ? window.supabase.createClient(SUPABASE_URL, SUPABASE_ANON_KEY, {
      realtime: { params: { eventsPerSecond: 10 } }
    })
  : null;

const ACCOUNTS_KEY = 'velvet_os_accounts_v10';
const SESSION_KEY = 'velvet_os_session_v10';
const DMS_KEY = 'velvet_os_dms_v10';
const DAY_MS = 24 * 60 * 60 * 1000;
const WEEK_MS = 7 * 24 * 60 * 60 * 1000;

const TIME_SLOTS = [
  { id: 'time-early', label: 'EARLY MORNING' },
  { id: 'time-morning', label: 'MORNING' },
  { id: 'time-lunch', label: 'LUNCHTIME' },
  { id: 'time-afternoon', label: 'AFTERNOON' },
  { id: 'time-evening', label: 'EVENING' },
  { id: 'time-night', label: 'LATE NIGHT' }
];
const DAYS = ['SUN', 'MON', 'TUE', 'WED', 'THU', 'FRI', 'SAT'];

const DAILY_EXP_TASKS = [
  { id: 'pushups', title: '15 Pushups', desc: 'Daily upper-body training.', exp: 45, shards: 10, statGain: { proficiency: 2, guts: 1 } },
  { id: 'strike', title: 'Shadowbox / Bag Drill', desc: 'Daily strike drill (avoid hard walls).', exp: 55, shards: 12, statGain: { proficiency: 3 } },
  { id: 'social', title: 'Talk to Someone You Know', desc: 'Daily check-in with friend or family.', exp: 40, shards: 10, statGain: { charm: 2, kindness: 2 } },
  { id: 'study', title: '25m Study / Coding Block', desc: 'Daily focused mental training.', exp: 50, shards: 10, statGain: { knowledge: 3 } }
];

const WEEKLY_TRIALS = [
  { id: 'breath_trial', title: 'Weekly Breath-Hold Trial', desc: 'Hold calmly up to 45s (hard safety cap 60s).', type: 'breath', statGain: { guts: 3 } },
  { id: 'crunches_trial', title: 'Weekly 30 Crunches Trial', desc: 'Complete 30 crunches to awaken a card.', type: 'direct', statGain: { guts: 2, proficiency: 2 } },
  { id: 'stranger_trial', title: 'Weekly Stranger Encounter', desc: 'Polite conversation with a stranger.', type: 'direct', statGain: { charm: 3 } }
];

const QUIZ_QUESTIONS = [
  {
    q: 'When facing an uncertain situation, what is your first instinct?',
    options: [
      { text: 'Step into the unknown and adapt as I go', arcana: '0 • THE FOOL' },
      { text: 'Test tools, ideas, and clever workarounds', arcana: 'I • THE MAGICIAN' },
      { text: 'Push forward with momentum and drive', arcana: 'VII • THE CHARIOT' },
      { text: 'Set structure, rules, and steady control', arcana: 'IV • THE EMPEROR' }
    ]
  },
  {
    q: 'Which kind of challenge gives you the sharpest focus?',
    options: [
      { text: 'A brand-new experiment with no playbook', arcana: '0 • THE FOOL' },
      { text: 'Solving a puzzle by combining skills', arcana: 'I • THE MAGICIAN' },
      { text: 'High-energy physical or competitive push', arcana: 'VII • THE CHARIOT' },
      { text: 'Building a reliable system over time', arcana: 'IV • THE EMPEROR' }
    ]
  },
  {
    q: 'How do people usually describe your presence?',
    options: [
      { text: 'Open, unpredictable, and curious', arcana: '0 • THE FOOL' },
      { text: 'Resourceful, sharp, and inventive', arcana: 'I • THE MAGICIAN' },
      { text: 'Determined, bold, and fast-moving', arcana: 'VII • THE CHARIOT' },
      { text: 'Grounded, firm, and protective', arcana: 'IV • THE EMPEROR' }
    ]
  },
  {
    q: 'What reward feels most satisfying after a hard day?',
    options: [
      { text: 'Discovering something completely new', arcana: '0 • THE FOOL' },
      { text: 'Making something work on my own', arcana: 'I • THE MAGICIAN' },
      { text: 'Breaking my previous physical limit', arcana: 'VII • THE CHARIOT' },
      { text: 'Knowing everything is in order', arcana: 'IV • THE EMPEROR' }
    ]
  }
];

const RAW_PERSONA_CATALOG = [
  ['arsene', 'Arsène', '0 • THE FOOL', 1, '#e62e4d', '♠'],
  ['seimen_kongou', 'Seimen Kongou', '0 • THE FOOL', 1, '#f59e0b', '◈'],
  ['orpheus', 'Orpheus', '0 • THE FOOL', 1, '#38bdf8', '♪'],
  ['izanagi', 'Izanagi', '0 • THE FOOL', 1, '#facc15', '⚡'],
  ['maia', 'Maia', '0 • THE FOOL', 1, '#f472b6', '✦'],
  ['vulcanus', 'Vulcanus', '0 • THE FOOL', 2, '#fb923c', '⚔'],
  ['obariyon', 'Obariyon', '0 • THE FOOL', 8, '#fb7185', '◎'],
  ['orpheus_f', 'Orpheus F', '0 • THE FOOL', 11, '#93c5fd', '♪'],
  ['high_pixie', 'High Pixie', '0 • THE FOOL', 16, '#86efac', '✦'],
  ['izanagi_picaro', 'Izanagi Picaro', '0 • THE FOOL', 23, '#e62e4d', '⚡'],
  ['orpheus_picaro', 'Orpheus Picaro', '0 • THE FOOL', 29, '#f43f5e', '♪'],
  ['decarabia', 'Decarabia', '0 • THE FOOL', 32, '#c084fc', '★'],
  ['legion', 'Legion', '0 • THE FOOL', 38, '#ef4444', '▲'],
  ['ose', 'Ose', '0 • THE FOOL', 42, '#fb7185', '✦'],
  ['bugs', 'Bugs', '0 • THE FOOL', 49, '#fde047', '◎'],
  ['crystal_skull', 'Crystal Skull', '0 • THE FOOL', 50, '#e2e8f0', '❖'],
  ['dionysus', 'Dionysus', '0 • THE FOOL', 61, '#c084fc', '🍷'],
  ['black_frost', 'Black Frost', '0 • THE FOOL', 67, '#818cf8', '❄'],
  ['raoul', 'Raoul', '0 • THE FOOL', 76, '#f43f5e', '🎩'],
  ['vishnu', 'Vishnu', '0 • THE FOOL', 83, '#38bdf8', '☸'],
  ['satanael', 'Satanael', '0 • THE FOOL', 95, '#e62e4d', '♠'],
  ['jack_o_lantern', 'Jack-o\'-Lantern', 'I • THE MAGICIAN', 2, '#fb923c', '✦'],
  ['zorro', 'Zorro', 'I • THE MAGICIAN', 2, '#38bdf8', '⚔'],
  ['cait_sith', 'Cait Sith', 'I • THE MAGICIAN', 5, '#fbbf24', '❖'],
  ['jack_frost', 'Jack Frost', 'I • THE MAGICIAN', 11, '#38bdf8', '❄'],
  ['nekomata', 'Nekomata', 'I • THE MAGICIAN', 17, '#fdba74', '☽'],
  ['sandman', 'Sandman', 'I • THE MAGICIAN', 23, '#a5b4fc', '✧'],
  ['choronzon', 'Choronzon', 'I • THE MAGICIAN', 28, '#f87171', '▼'],
  ['queen_mab', 'Queen Mab', 'I • THE MAGICIAN', 43, '#e879f9', '♛'],
  ['rangda', 'Rangda', 'I • THE MAGICIAN', 48, '#e11d48', '❖'],
  ['surt', 'Surt', 'I • THE MAGICIAN', 59, '#ef4444', '🔥'],
  ['forneus', 'Forneus', 'I • THE MAGICIAN', 63, '#2dd4bf', '◈'],
  ['futsunushi', 'Futsunushi', 'I • THE MAGICIAN', 86, '#facc15', '⚔'],
  ['silky', 'Silky', 'II • THE PRIESTESS', 6, '#93c5fd', '❀'],
  ['apsaras', 'Apsaras', 'II • THE PRIESTESS', 11, '#67e8f9', '✧'],
  ['koh_i_noor', 'Koh-i-Noor', 'II • THE PRIESTESS', 25, '#e2e8f0', '♦'],
  ['isis', 'Isis', 'II • THE PRIESTESS', 26, '#fde047', '☽'],
  ['kikuri_hime', 'Kikuri-Hime', 'II • THE PRIESTESS', 40, '#c4b5fd', '❀'],
  ['scathach', 'Scathach', 'II • THE PRIESTESS', 45, '#f472b6', '⚔'],
  ['sarasvati', 'Sarasvati', 'II • THE PRIESTESS', 50, '#67e8f9', '♪'],
  ['skadi', 'Skadi', 'II • THE PRIESTESS', 53, '#bae6fd', '❄'],
  ['cybele', 'Cybele', 'II • THE PRIESTESS', 73, '#f5d0fe', '☀'],
  ['queens_necklace', 'Queen\'s Necklace', 'III • THE EMPRESS', 15, '#f5d0fe', '♦'],
  ['yaksini', 'Yaksini', 'III • THE EMPRESS', 20, '#f43f5e', '▲'],
  ['lamia', 'Lamia', 'III • THE EMPRESS', 26, '#fb7185', '▼'],
  ['hariti', 'Hariti', 'III • THE EMPRESS', 40, '#a78bfa', '❀'],
  ['dakini', 'Dakini', 'III • THE EMPRESS', 50, '#e879f9', '⚔'],
  ['titania', 'Titania', 'III • THE EMPRESS', 56, '#f9a8d4', '♛'],
  ['kali', 'Kali', 'III • THE EMPRESS', 63, '#ef4444', '❖'],
  ['alilat', 'Alilat', 'III • THE EMPRESS', 81, '#fef08a', '◈'],
  ['mother_harlot', 'Mother Harlot', 'III • THE EMPRESS', 85, '#be123c', '☾'],
  ['berith', 'Berith', 'IV • THE EMPEROR', 9, '#f87171', '⚔'],
  ['regent', 'Regent', 'IV • THE EMPEROR', 10, '#fde047', '♦'],
  ['eligor', 'Eligor', 'IV • THE EMPEROR', 16, '#fb923c', '⚔'],
  ['setanta', 'Setanta', 'IV • THE EMPEROR', 25, '#f87171', '✦'],
  ['thoth', 'Thoth', 'IV • THE EMPEROR', 36, '#22d3ee', '☾'],
  ['barong', 'Barong', 'IV • THE EMPEROR', 52, '#facc15', '◈'],
  ['king_frost', 'King Frost', 'IV • THE EMPEROR', 61, '#38bdf8', '♛'],
  ['oberon', 'Oberon', 'IV • THE EMPEROR', 66, '#4ade80', '★'],
  ['baal', 'Baal', 'IV • THE EMPEROR', 82, '#fbbf24', '⚡'],
  ['odin', 'Odin', 'IV • THE EMPEROR', 84, '#38bdf8', '⚔'],
  ['orobas', 'Orobas', 'V • THE HIEROPHANT', 17, '#fb923c', '◈'],
  ['anzu', 'Anzu', 'V • THE HIEROPHANT', 25, '#a3e635', '▲'],
  ['daisoujou', 'Daisoujou', 'V • THE HIEROPHANT', 40, '#fde047', '◎'],
  ['mishaguji', 'Mishaguji', 'V • THE HIEROPHANT', 52, '#94a3b8', '❖'],
  ['bishamonten', 'Bishamonten', 'V • THE HIEROPHANT', 67, '#f97316', '⚔'],
  ['kohryu', 'Kohryu', 'V • THE HIEROPHANT', 76, '#facc15', '★'],
  ['pixie', 'Pixie', 'VI • THE LOVERS', 2, '#4ade80', '♥'],
  ['saki_mitama', 'Saki Mitama', 'VI • THE LOVERS', 6, '#86efac', '❀'],
  ['ame_no_uzume', 'Ame-no-Uzume', 'VI • THE LOVERS', 13, '#fda4af', '☀'],
  ['leanan_sidhe', 'Leanan Sidhe', 'VI • THE LOVERS', 19, '#f472b6', '♥'],
  ['kushinada', 'Kushinada', 'VI • THE LOVERS', 42, '#fecdd3', '✧'],
  ['narcissus', 'Narcissus', 'VI • THE LOVERS', 48, '#c4b5fd', '❖'],
  ['parvati', 'Parvati', 'VI • THE LOVERS', 56, '#f9a8d4', '❀'],
  ['raphael', 'Raphael', 'VI • THE LOVERS', 78, '#67e8f9', '✦'],
  ['ishtar', 'Ishtar', 'VI • THE LOVERS', 85, '#fde047', '★'],
  ['agathion', 'Agathion', 'VII • THE CHARIOT', 3, '#60a5fa', '⚔'],
  ['slime', 'Slime', 'VII • THE CHARIOT', 10, '#34d399', '◎'],
  ['shiki_ouji', 'Shiki-Ouji', 'VII • THE CHARIOT', 18, '#cbd5e1', '⚔'],
  ['kin_ki', 'Kin-Ki', 'VII • THE CHARIOT', 25, '#f87171', '▼'],
  ['ara_mitama', 'Ara Mitama', 'VII • THE CHARIOT', 30, '#ef4444', '▲'],
  ['white_rider', 'White Rider', 'VII • THE CHARIOT', 38, '#f8fafc', '✦'],
  ['athena', 'Athena', 'VII • THE CHARIOT', 46, '#fbbf24', '⚔'],
  ['cerberus', 'Cerberus', 'VII • THE CHARIOT', 55, '#fb7185', '❖'],
  ['thor', 'Thor', 'VII • THE CHARIOT', 64, '#60a5fa', '⚡'],
  ['chi_you', 'Chi You', 'VII • THE CHARIOT', 88, '#e62e4d', '◈'],
  ['angel', 'Angel', 'VIII • JUSTICE', 9, '#fef08a', '✦'],
  ['archangel', 'Archangel', 'VIII • JUSTICE', 14, '#fde047', '⚖'],
  ['principality', 'Principality', 'VIII • JUSTICE', 29, '#facc15', '✧'],
  ['power', 'Power', 'VIII • JUSTICE', 41, '#eab308', '⚔'],
  ['melchizedek', 'Melchizedek', 'VIII • JUSTICE', 58, '#fef9c3', '◈'],
  ['dominion', 'Dominion', 'VIII • JUSTICE', 68, '#fde047', '★'],
  ['throne', 'Throne', 'VIII • JUSTICE', 72, '#facc15', '❖'],
  ['uriel', 'Uriel', 'VIII • JUSTICE', 81, '#fb923c', '☀'],
  ['metatron', 'Metatron', 'VIII • JUSTICE', 89, '#fef08a', '✧'],
  ['bicorn', 'Bicorn', 'IX • THE HERMIT', 4, '#c084fc', '☽'],
  ['koropokkuru', 'Koropokkuru', 'IX • THE HERMIT', 9, '#a3e635', '❀'],
  ['ippon_datara', 'Ippon-Datara', 'IX • THE HERMIT', 13, '#fb923c', '▲'],
  ['sudama', 'Sudama', 'IX • THE HERMIT', 17, '#86efac', '◎'],
  ['naga', 'Naga', 'IX • THE HERMIT', 24, '#38bdf8', '◈'],
  ['kurama_tengu', 'Kurama Tengu', 'IX • THE HERMIT', 31, '#ef4444', '❖'],
  ['arahabaki', 'Arahabaki', 'IX • THE HERMIT', 35, '#a78bfa', '◈'],
  ['kumbhanda', 'Kumbhanda', 'IX • THE HERMIT', 42, '#c084fc', '▼'],
  ['fafnir', 'Fafnir', 'IX • THE HERMIT', 86, '#ef4444', '✦'],
  ['ongyo_ki', 'Ongyo-Ki', 'IX • THE HERMIT', 89, '#fde047', '⚔'],
  ['stone_of_scone', 'Stone of Scone', 'X • FORTUNE', 20, '#cbd5e1', '♦'],
  ['clotho', 'Clotho', 'X • FORTUNE', 27, '#f472b6', '✦'],
  ['ariadne', 'Ariadne', 'X • FORTUNE', 30, '#c084fc', '❖'],
  ['lachesis', 'Lachesis', 'X • FORTUNE', 35, '#60a5fa', '✧'],
  ['atropos', 'Atropos', 'X • FORTUNE', 39, '#f87171', '☾'],
  ['fortuna', 'Fortuna', 'X • FORTUNE', 46, '#fde047', '★'],
  ['norn', 'Norn', 'X • FORTUNE', 52, '#67e8f9', '◈'],
  ['asterius', 'Asterius', 'X • FORTUNE', 56, '#fb923c', '⚔'],
  ['lakshmi', 'Lakshmi', 'X • FORTUNE', 69, '#f9a8d4', '❀'],
  ['kelpie', 'Kelpie', 'XI • STRENGTH', 6, '#2dd4bf', '▲'],
  ['shiisaa', 'Shiisaa', 'XI • STRENGTH', 15, '#fbbf24', '❖'],
  ['oni', 'Oni', 'XI • STRENGTH', 20, '#ef4444', '⚔'],
  ['rakshasa', 'Rakshasa', 'XI • STRENGTH', 24, '#f43f5e', '▼'],
  ['zouchouten', 'Zouchouten', 'XI • STRENGTH', 31, '#60a5fa', '◈'],
  ['valkyrie', 'Valkyrie', 'XI • STRENGTH', 44, '#fde047', '✦'],
  ['hanuman', 'Hanuman', 'XI • STRENGTH', 64, '#fb923c', '★'],
  ['chimera', 'Chimera', 'XI • STRENGTH', 74, '#c084fc', '❖'],
  ['zaou_gongen', 'Zaou-Gongen', 'XI • STRENGTH', 80, '#e62e4d', '⚔'],
  ['hua_po', 'Hua Po', 'XII • HANGED MAN', 9, '#fb7185', '❀'],
  ['inugami', 'Inugami', 'XII • HANGED MAN', 14, '#fb923c', '▲'],
  ['orthrus', 'Orthrus', 'XII • HANGED MAN', 21, '#ef4444', '❖'],
  ['take_minakata', 'Take-Minakata', 'XII • HANGED MAN', 26, '#38bdf8', '⚡'],
  ['emperors_amulet', 'Emperor\'s Amulet', 'XII • HANGED MAN', 35, '#fde047', '♦'],
  ['hecatoncheires', 'Hecatoncheires', 'XII • HANGED MAN', 42, '#f87171', '⚔'],
  ['jatayu', 'Jatayu', 'XII • HANGED MAN', 51, '#fbbf24', '✧'],
  ['moloch', 'Moloch', 'XII • HANGED MAN', 60, '#e11d48', '▼'],
  ['attis', 'Attis', 'XII • HANGED MAN', 82, '#c084fc', '◈'],
  ['mandrake', 'Mandrake', 'XIII • DEATH', 3, '#a855f7', '☠'],
  ['mokoi', 'Mokoi', 'XIII • DEATH', 9, '#9333ea', '☽'],
  ['matador', 'Matador', 'XIII • DEATH', 17, '#f87171', '❖'],
  ['pisaca', 'Pisaca', 'XIII • DEATH', 28, '#a855f7', '▼'],
  ['hell_biker', 'Hell Biker', 'XIII • DEATH', 37, '#fb923c', '⚡'],
  ['pale_rider', 'Pale Rider', 'XIII • DEATH', 54, '#cbd5e1', '☠'],
  ['chernobog', 'Chernobog', 'XIII • DEATH', 62, '#7e22ce', '◈'],
  ['thanatos', 'Thanatos', 'XIII • DEATH', 65, '#c084fc', '☠'],
  ['mot', 'Mot', 'XIII • DEATH', 72, '#a855f7', '❖'],
  ['alice', 'Alice', 'XIII • DEATH', 79, '#f472b6', '☠'],
  ['genbu', 'Genbu', 'XIV • TEMPERANCE', 7, '#34d399', '◈'],
  ['koppa_tengu', 'Koppa Tengu', 'XIV • TEMPERANCE', 11, '#86efac', '✧'],
  ['makami', 'Makami', 'XIV • TEMPERANCE', 15, '#bae6fd', '❖'],
  ['jikokuten', 'Jikokuten', 'XIV • TEMPERANCE', 22, '#4ade80', '⚔'],
  ['mithra', 'Mithra', 'XIV • TEMPERANCE', 33, '#fde047', '☀'],
  ['byakko', 'Byakko', 'XIV • TEMPERANCE', 45, '#f8fafc', '★'],
  ['raja_naga', 'Raja Naga', 'XIV • TEMPERANCE', 55, '#2dd4bf', '◈'],
  ['gabriel', 'Gabriel', 'XIV • TEMPERANCE', 77, '#93c5fd', '♪'],
  ['ardha', 'Ardha', 'XIV • TEMPERANCE', 84, '#e879f9', '✦'],
  ['incubus', 'Incubus', 'XV • THE DEVIL', 5, '#f43f5e', '▼'],
  ['flauros', 'Flauros', 'XV • THE DEVIL', 19, '#fb923c', '❖'],
  ['andras', 'Andras', 'XV • THE DEVIL', 27, '#e11d48', '▲'],
  ['lilim', 'Lilim', 'XV • THE DEVIL', 32, '#f472b6', '☾'],
  ['pazuzu', 'Pazuzu', 'XV • THE DEVIL', 45, '#a855f7', '▼'],
  ['baphomet', 'Baphomet', 'XV • THE DEVIL', 58, '#ef4444', '◈'],
  ['nebiros', 'Nebiros', 'XV • THE DEVIL', 74, '#9333ea', '❖'],
  ['belial', 'Belial', 'XV • THE DEVIL', 82, '#dc2626', '★'],
  ['beelzebub', 'Beelzebub', 'XV • THE DEVIL', 87, '#be123c', '▼'],
  ['belphegor', 'Belphegor', 'XVI • THE TOWER', 37, '#94a3b8', '▲'],
  ['red_rider', 'Red Rider', 'XVI • THE TOWER', 41, '#ef4444', '⚔'],
  ['magatsu_izanagi', 'Magatsu-Izanagi', 'XVI • THE TOWER', 44, '#e11d48', '⚡'],
  ['magatsu_izanagi_picaro', 'Magatsu-Izanagi Picaro', 'XVI • THE TOWER', 48, '#e11d48', '⚡'],
  ['seth', 'Seth', 'XVI • THE TOWER', 51, '#fb923c', '◈'],
  ['black_rider', 'Black Rider', 'XVI • THE TOWER', 59, '#64748b', '❖'],
  ['mara', 'Mara', 'XVI • THE TOWER', 73, '#10b981', '▲'],
  ['yoshitsune', 'Yoshitsune', 'XVI • THE TOWER', 87, '#fbbf24', '⚔'],
  ['mada', 'Mada', 'XVI • THE TOWER', 90, '#f97316', '◎'],
  ['kodama', 'Kodama', 'XVII • THE STAR', 11, '#86efac', '★'],
  ['fuu_ki', 'Fuu-Ki', 'XVII • THE STAR', 23, '#4ade80', '✧'],
  ['neko_shogun', 'Neko Shogun', 'XVII • THE STAR', 30, '#fde047', '★'],
  ['kaiwan', 'Kaiwan', 'XVII • THE STAR', 36, '#38bdf8', '◈'],
  ['garuda', 'Garuda', 'XVII • THE STAR', 52, '#60a5fa', '▲'],
  ['vasuki', 'Vasuki', 'XVII • THE STAR', 68, '#2dd4bf', '❖'],
  ['sraosha', 'Sraosha', 'XVII • THE STAR', 80, '#fef08a', '☀'],
  ['hastur', 'Hastur', 'XVII • THE STAR', 84, '#818cf8', '☾'],
  ['lucifer', 'Lucifer', 'XVII • THE STAR', 93, '#f43f5e', '★'],
  ['succubus', 'Succubus', 'XVIII • THE MOON', 7, '#e879f9', '☾'],
  ['onmoraki', 'Onmoraki', 'XVIII • THE MOON', 12, '#fb7185', '▼'],
  ['kaguya', 'Kaguya', 'XVIII • THE MOON', 16, '#f8fafc', '☾'],
  ['black_ooze', 'Black Ooze', 'XVIII • THE MOON', 18, '#64748b', '◎'],
  ['sui_ki', 'Sui-Ki', 'XVIII • THE MOON', 24, '#38bdf8', '☽'],
  ['kaguya_picaro', 'Kaguya Picaro', 'XVIII • THE MOON', 25, '#f43f5e', '☾'],
  ['girimehkala', 'Girimehkala', 'XVIII • THE MOON', 43, '#c084fc', '◈'],
  ['tsukiyomi', 'Tsukiyomi', 'XVIII • THE MOON', 50, '#a855f7', '☾'],
  ['sandalphon', 'Sandalphon', 'XVIII • THE MOON', 75, '#93c5fd', '✧'],
  ['suzaku', 'Suzaku', 'XIX • THE SUN', 16, '#fb923c', '☀'],
  ['thunderbird', 'Thunderbird', 'XIX • THE SUN', 34, '#38bdf8', '⚡'],
  ['mithras_sun', 'Mithras', 'XIX • THE SUN', 39, '#fde047', '☀'],
  ['yurlungur', 'Yurlungur', 'XIX • THE SUN', 43, '#facc15', '◈'],
  ['horus', 'Horus', 'XIX • THE SUN', 47, '#fbbf24', '☀'],
  ['ganesha', 'Ganesha', 'XIX • THE SUN', 53, '#fb7185', '◈'],
  ['quetzalcoatl', 'Quetzalcoatl', 'XIX • THE SUN', 66, '#4ade80', '★'],
  ['asura', 'Asura', 'XIX • THE SUN', 76, '#ef4444', '⚔'],
  ['anubis', 'Anubis', 'XX • JUDGEMENT', 34, '#fbbf24', '⚖'],
  ['trumpeter', 'Trumpeter', 'XX • JUDGEMENT', 59, '#fde047', '♪'],
  ['yamata_no_orochi', 'Yamata-no-Orochi', 'XX • JUDGEMENT', 64, '#a855f7', '◈'],
  ['abaddon', 'Abaddon', 'XX • JUDGEMENT', 75, '#dc2626', '▼'],
  ['messiah', 'Messiah', 'XX • JUDGEMENT', 81, '#fde047', '✦'],
  ['messiah_picaro', 'Messiah Picaro', 'XX • JUDGEMENT', 90, '#e62e4d', '✦'],
  ['satan', 'Satan', 'XX • JUDGEMENT', 92, '#f43f5e', '❖'],
  ['phoenix', 'Phoenix', 'FAITH', 21, '#fb923c', '☀'],
  ['tam_lin', 'Tam Lin', 'FAITH', 27, '#60a5fa', '⚔'],
  ['okuninushi', 'Okuninushi', 'FAITH', 54, '#facc15', '◈'],
  ['orichalcum', 'Orichalcum', 'FAITH', 60, '#fde047', '♦'],
  ['atavaka', 'Atavaka', 'FAITH', 65, '#ef4444', '▲'],
  ['cu_chulainn', 'Cu Chulainn', 'FAITH', 76, '#60a5fa', '⚔'],
  ['siegfried', 'Siegfried', 'FAITH', 84, '#cbd5e1', '⚔'],
  ['maria', 'Maria', 'FAITH', 93, '#f9a8d4', '❀'],
  ['kushi_mitama', 'Kushi Mitama', 'COUNCILLOR', 12, '#fde047', '◎'],
  ['nigi_mitama', 'Nigi Mitama', 'COUNCILLOR', 22, '#67e8f9', '◎'],
  ['ananta', 'Ananta', 'COUNCILLOR', 44, '#38bdf8', '◈'],
  ['seiryu', 'Seiryu', 'COUNCILLOR', 62, '#34d399', '◈'],
  ['vohu_manah', 'Vohu Manah', 'COUNCILLOR', 80, '#fef08a', '✧'],
  ['izanagi_no_okami', 'Izanagi-no-Okami', 'XXI • THE WORLD', 90, '#fde047', '⚡'],
  ['izanagi_no_okami_picaro', 'Izanagi-no-Okami Picaro', 'XXI • THE WORLD', 91, '#e62e4d', '⚡']
];

const PERSONAS = RAW_PERSONA_CATALOG.map(([id, name, arcana, level, color, glyph]) => ({
  id, name, arcana, level, color, glyph,
  img: `https://static.wikia.nocookie.net/megamitensei/images/thumb/${encodeURIComponent(name.replace(/\s+/g, '_'))}.png/120px-${encodeURIComponent(name.replace(/\s+/g, '_'))}.png`,
  source: 'Megami Tensei Wiki (Fandom) / Fallback Emblem'
}));

const ARCANA_LIST = Array.from(new Set(PERSONAS.map(p => p.arcana)));
const STAT_KEYS = ['guts', 'charm', 'knowledge', 'kindness', 'proficiency'];
const STAT_LABELS = { guts: 'Guts', charm: 'Charm', knowledge: 'Knowledge', kindness: 'Kindness', proficiency: 'Proficiency' };

function createDefaultProfile(username, tag, passwordHash, arcana = '0 • THE FOOL', starterId = 'arsene') {
  return {
    username, tag, fullTag: `${username}#${tag}`, passwordHash, assignedArcana: arcana,
    level: 1, xp: 0, shards: 25,
    stats: { guts: 1, charm: 1, knowledge: 1, kindness: 1, proficiency: 1 },
    statPoints: { guts: 0, charm: 0, knowledge: 0, kindness: 0, proficiency: 0 },
    ownedIds: [starterId], compendiumIds: [starterId], personaPower: { [starterId]: 0 },
    dailyLastDone: {}, weeklyLastDone: {}, friends: []
  };
}

function loadAccounts() {
  try { return JSON.parse(localStorage.getItem(ACCOUNTS_KEY) || '{}'); } catch { return {}; }
}

let accounts = loadAccounts();
let currentSessionTag = localStorage.getItem(SESSION_KEY) || null;
let state = (currentSessionTag && accounts[currentSessionTag])
  ? accounts[currentSessionTag]
  : createDefaultProfile('GUEST', '0000', '');

function isLoggedIn() { return Boolean(currentSessionTag && accounts[currentSessionTag]); }
function getHoldCap(lv = state.level) { return lv <= 2 ? 4 : (lv <= 5 ? 6 : 8); }
function getThreadKey(a, b) { return [a, b].sort().join('__'); }
function loadLocalDMs() {
  try { return JSON.parse(localStorage.getItem(DMS_KEY) || '{}'); } catch { return {}; }
}
function saveLocalDMs(d) { localStorage.setItem(DMS_KEY, JSON.stringify(d)); }

async function hashPassword(plain) {
  const buf = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(plain || ''));
  return Array.from(new Uint8Array(buf)).map(b => b.toString(16).padStart(2, '0')).join('');
}

async function sbFetch(path, options = {}) {
  if (!CLOUD_ENABLED) return null;
  const res = await fetch(`${SUPABASE_URL}/rest/v1/${path}`, {
    ...options,
    headers: {
      apikey: SUPABASE_ANON_KEY,
      Authorization: `Bearer ${SUPABASE_ANON_KEY}`,
      'Content-Type': 'application/json',
      Prefer: 'return=representation',
      ...(options.headers || {})
    }
  });
  if (!res.ok) throw new Error(`Cloud request failed (${res.status})`);
  const txt = await res.text();
  return txt ? JSON.parse(txt) : null;
}

async function cloudFetchAccount(fullTag) {
  const rows = await sbFetch(`velvet_accounts?full_tag=eq.${encodeURIComponent(fullTag)}&select=*`);
  if (!rows || !rows.length) return null;
  const r = rows[0];
  return {
    ...createDefaultProfile(r.username, r.tag, r.password_hash),
    ...(r.profile_json || {}),
    username: r.username,
    tag: r.tag,
    fullTag: r.full_tag,
    passwordHash: r.password_hash
  };
}

async function cloudUpsertAccount(profile) {
  if (!CLOUD_ENABLED || !profile.fullTag || profile.fullTag === 'GUEST#0000') return;
  await sbFetch('velvet_accounts?on_conflict=full_tag', {
    method: 'POST',
    body: JSON.stringify([{
      full_tag: profile.fullTag,
      username: profile.username,
      tag: profile.tag,
      password_hash: profile.passwordHash || '',
      profile_json: profile,
      updated_at: new Date().toISOString()
    }])
  });
}

async function cloudFetchThread(threadKey) {
  const rows = await sbFetch(`velvet_dms?thread_key=eq.${encodeURIComponent(threadKey)}&order=created_at.asc&select=*`);
  return (rows || []).map(r => ({
    from: r.sender_tag,
    to: r.recipient_tag,
    text: r.message_text,
    ts: Date.parse(r.created_at) || Date.now()
  }));
}

async function cloudInsertDM(threadKey, fromTag, toTag, text) {
  await sbFetch('velvet_dms', {
    method: 'POST',
    body: JSON.stringify([{ thread_key: threadKey, sender_tag: fromTag, recipient_tag: toTag, message_text: text }])
  });
}

async function pullCloudAccountIntoLocal() {
  if (!CLOUD_ENABLED || !isLoggedIn()) return false;
  const fresh = await cloudFetchAccount(currentSessionTag);
  if (!fresh) return false;
  state = fresh;
  accounts[currentSessionTag] = state;
  localStorage.setItem(ACCOUNTS_KEY, JSON.stringify(accounts));
  return true;
}

function saveState(onAfterRender) {
  if (currentSessionTag && accounts[currentSessionTag]) {
    accounts[currentSessionTag] = state;
    localStorage.setItem(ACCOUNTS_KEY, JSON.stringify(accounts));
    if (CLOUD_ENABLED) cloudUpsertAccount(state).catch(() => {});
  }
  if (typeof onAfterRender === 'function') onAfterRender();
}

function showToast(msg) {
  const el = document.getElementById('toast');
  if (!el) return;
  el.textContent = msg;
  el.style.display = 'block';
  clearTimeout(el._t);
  el._t = setTimeout(() => { el.style.display = 'none'; }, 2800);
}

function formatRemaining(msLeft) {
  const s = Math.max(0, Math.ceil(msLeft / 1000));
  const d = Math.floor(s / 86400), h = Math.floor((s % 86400) / 3600), m = Math.floor((s % 3600) / 60);
  return d > 0 ? `${d}d ${h}h left` : (h > 0 ? `${h}h ${m}m left` : `${m}m left`);
}

function getSlotForHour(hour) {
  if (hour >= 5 && hour < 8) return TIME_SLOTS[0];
  if (hour >= 8 && hour < 12) return TIME_SLOTS[1];
  if (hour >= 12 && hour < 15) return TIME_SLOTS[2];
  if (hour >= 15 && hour < 18) return TIME_SLOTS[3];
  if (hour >= 18 && hour < 21) return TIME_SLOTS[4];
  return TIME_SLOTS[5];
}

function xpNeededForLevel(lv) { return Math.round(150 * lv * (1 + (lv - 1) * 0.25)); }
function statPointsNeeded(lv) { return lv * 4; }

function applyStatProgress(gains) {
  if (!gains) return;
  for (const [k, pts] of Object.entries(gains)) {
    if (state.stats[k] >= 10) continue;
    state.statPoints[k] = (state.statPoints[k] || 0) + pts;
    while (state.stats[k] < 10 && state.statPoints[k] >= statPointsNeeded(state.stats[k])) {
      state.statPoints[k] -= statPointsNeeded(state.stats[k]);
      state.stats[k] += 1;
    }
  }
}

function addPlayerExp(expGain) {
  state.xp += expGain;
  let up = false;
  while (state.xp >= xpNeededForLevel(state.level)) {
    state.xp -= xpNeededForLevel(state.level);
    state.level += 1;
    up = true;
  }
  return up;
}

function renderPersonaArtwork(persona, unlocked) {
  if (!unlocked) {
    return `<svg width="50" height="66" viewBox="0 0 50 66" xmlns="http://www.w3.org/2000/svg"><rect x="2" y="2" width="46" height="62" rx="3" fill="#0d1324" stroke="#334155" stroke-width="1.5"/><text x="25" y="39" text-anchor="middle" fill="#64748b" font-size="22" font-weight="900">?</text></svg>`;
  }
  const c = persona.color || '#e5c158';
  const fb = `<svg width="50" height="66" viewBox="0 0 50 66" xmlns="http://www.w3.org/2000/svg"><rect x="2" y="2" width="46" height="62" rx="3" fill="#081336" stroke="${c}" stroke-width="1.8"/><text x="25" y="39" text-anchor="middle" fill="${c}" font-size="20" font-weight="900">${persona.glyph || '✦'}</text></svg>`.replace(/"/g, '&quot;');
  return `<img src="${persona.img}" alt="${persona.name}" loading="lazy" onerror="this.outerHTML='${fb}'" />`;
}

function renderSharedHud() {
  const now = new Date();
  const dayIdx = now.getDay();
  const dayName = DAYS[dayIdx];
  const hours = now.getHours();
  const mins = String(now.getMinutes()).padStart(2, '0');
  const displayHour = hours % 12 || 12;
  const ampm = hours >= 12 ? 'PM' : 'AM';
  const slot = getSlotForHour(hours);

  const dEl = document.getElementById('hud-date');
  if (dEl) dEl.textContent = `${now.getMonth() + 1}/${now.getDate()}`;
  const dayEl = document.getElementById('hud-day');
  if (dayEl) { dayEl.textContent = dayName; dayEl.classList.toggle('weekend', dayIdx === 0 || dayIdx === 6); }
  const clkEl = document.getElementById('hud-clock');
  if (clkEl) clkEl.textContent = `${displayHour}:${mins} ${ampm}`;
  const perEl = document.getElementById('hud-period');
  if (perEl) perEl.textContent = slot.label;

  TIME_SLOTS.forEach(s => document.body.classList.remove(s.id));
  document.body.classList.add(slot.id);

  const cap = getHoldCap();
  const heldCount = isLoggedIn() ? state.ownedIds.length : 0;
  const uEl = document.getElementById('hud-username');
  if (uEl) uEl.textContent = isLoggedIn() ? state.fullTag : 'LOGGED OUT';
  const aEl = document.getElementById('hud-arcana');
  if (aEl) aEl.textContent = state.assignedArcana;
  const lvEl = document.getElementById('player-lv');
  if (lvEl) lvEl.textContent = state.level;
  const hEl = document.getElementById('hud-hold');
  if (hEl) hEl.textContent = `${heldCount}/${cap}`;
  const sEl = document.getElementById('hud-shards');
  if (sEl) sEl.textContent = state.shards;

  const needed = xpNeededForLevel(state.level);
  const xpEl = document.getElementById('player-xp');
  if (xpEl) xpEl.textContent = state.xp;
  const xnEl = document.getElementById('player-xp-next');
  if (xnEl) xnEl.textContent = needed;
  const barEl = document.getElementById('xp-bar');
  if (barEl) barEl.style.width = `${Math.min(100, Math.round((state.xp / needed) * 100))}%`;
}

function initParticles() {
  const c = document.getElementById('particles');
  if (!c) return;
  for (let i = 0; i < 18; i++) {
    const p = document.createElement('div');
    p.className = 'particle';
    p.style.left = `${Math.random() * 100}%`;
    p.style.animationDuration = `${8 + Math.random() * 12}s`;
    p.style.animationDelay = `${Math.random() * 10}s`;
    c.appendChild(p);
  }
}
