const PLAYLIST = [
  {
    title: "K",
    artist: "Eliza Maturan",
    src: "music/song1.mp3",
    cover: "img/covers/song1.jpg"
  },
  {
    title: "Araw’t Gabi",
    artist: "Clara Benin",
    src: "music/song2.mp3",
    cover: "img/covers/song2.jpg"
  },
  {
    title: "Huwag Kang Matakot",
    artist: "Reese Lansangan",
    src: "music/song3.mp3",
    cover: "img/covers/song3.jpg"
  },
  {
    title: "Ikaw at Ako",
    artist: "Johnoy Danao",
    src: "music/song4.mp3",
    cover: "img/covers/song4.jpg"
  },
  {
    title: "Tahanan",
    artist: "Adie",
    src: "music/song5.mp3",
    cover: "img/covers/song5.jpg"
  },
  {
    title: "Araw-Araw",
    artist: "Ben&Ben",
    src: "music/song6.mp3",
    cover: "img/covers/song6.jpg"
  },
  {
    title: "Na Na Nandito Lang",
    artist: "Bini",
    src: "music/song7.mp3",
    cover: "img/covers/song7.jpg"
  },
  {
    title: "Orasan",
    artist: "Any Name’s Okay",
    src: "music/song8.mp3",
    cover: "img/covers/song8.jpg"
  },
  {
    title: "Ngiti",
    artist: "The Juans",
    src: "music/song9.mp3",
    cover: "img/covers/song9.jpg"
  },
  {
    title: "Ginhawa",
    artist: "SUD",
    src: "music/song10.mp3",
    cover: "img/covers/song10.jpg"
  },
  {
    title: "Magpahinga",
    artist: "Ben&Ben",
    src: "music/song11.mp3",
    cover: "img/covers/song11.jpg"
  },
   {
    title: "Ako Naman Muna",
    artist: "Angela Ken",
    src: "music/song12.mp3",
    cover: "img/covers/song12.jpg"
  },
  {
    title: "Nahanap Kita",
    artist: "Amiel Sol",
    src: "music/song13.mp3",
    cover: "img/covers/song13.jpg"
  },
  {
    title: "Gabay",
    artist: "KZ Tandingan",
    src: "music/song14.mp3",
    cover: "img/covers/song14.jpg"
  },
  {
    title: "You’ll Be Safe Here",
    artist: "Rico Blanco",
    src: "music/song15.mp3",
    cover: "img/covers/song15.jpg"
  },
  {
    title: "Ating Dalawa",
    artist: "Over October",
    src: "music/song16.mp3",
    cover: "img/covers/song16.jpg"
  },
  {
    title: "Ride Home",
    artist: "Ben&Ben",
    src: "music/song17.mp3",
    cover: "img/covers/song17.jpg"
  },
   {
    title: "Indak",
    artist: "Up Dharma Down",
    src: "music/song18.mp3",
    cover: "img/covers/song18.jpg"
  },
  {
    title: "As You Are",
    artist: "Zack Tabudlo",
    src: "music/song19.mp3",
    cover: "img/covers/song19.jpg"
  },
  {
    title: "Nasa Ulap",
    artist: "The Red Strings",
    src: "music/song20.mp3",
    cover: "img/covers/song20.jpg"
  },
  {
    title: "Diyan Ka Lang",
    artist: "Bini",
    src: "music/song21.mp3",
    cover: "img/covers/song21.jpg"
  },
  {
    title: "Isn't She Lovely",
    artist: "Stevie Wonder",
    src: "music/song22.mp3",
    cover: "img/covers/song22.jpg"
  },
  {
    title: "Tuloy Pa Rin",
    artist: "Neocolours",
    src: "music/song23.mp3",
    cover: "img/covers/song23.jpg"
  },
  {
    title: "Oo",
    artist: "Up Dharma Down",
    src: "music/song24.mp3",
    cover: "img/covers/song24.jpg"
  },
  {
    title: "Anghel",
    artist: "Zack Tabudlo",
    src: "music/song25.mp3",
    cover: "img/covers/song25.jpg"
  },
  {
    title: "Kumpas",
    artist: "Moira Dela Torre",
    src: "music/song26.mp3",
    cover: "img/covers/song26.jpg"
  },
  {
    title: "O Pag-Ibig",
    artist: "Ylona Garcia & Bailey May",
    src: "music/song27.mp3",
    cover: "img/covers/song27.jpg"
  },
  {
    title: "Pahintulot",
    artist: "Shirebound & Busking",
    src: "music/song28.mp3",
    cover: "img/covers/song28.jpg"
  },
  {
    title: "Aphrodite",
    artist: "The Ridleys",
    src: "music/song29.mp3",
    cover: "img/covers/song29.jpg"
  },
  {
    title: "Right Time",
    artist: "Johnoy Danao & Clara Benin",
    src: "music/song30.mp3",
    cover: "img/covers/song30.jpg"
  },
  {
    title: "Alapaap",
    artist: "Eraserheads",
    src: "music/song31.mp3",
    cover: "img/covers/song31.jpg"
  },
  {
    title: "Susi",
    artist: "Ben&Ben",
    src: "music/song32.mp3",
    cover: "img/covers/song32.jpg"
  },
  {
    title: "Akap",
    artist: "Imago",
    src: "music/song33.mp3",
    cover: "img/covers/song33.jpg"
  },
  {
    title: "Yakap",
    artist: "Zack Tabudlo",
    src: "music/song34.mp3",
    cover: "img/covers/song34.jpg"
  },
  {
    title: "Oksihina",
    artist: "Dionela",
    src: "music/song35.mp3",
    cover: "img/covers/song35.jpg"
  }
];

const COMFORT_MESSAGES = {
  comfort: [
    {
      title: "You can put the day down here.",
      message: "Hindi mo kailangang dalhin ang buong bigat ng araw sa susunod na limang minuto.\n\nStay here. Let the music play. Nothing is asking you to perform right now."
    },

    {
      title: "You do not have to explain.",
      message: "Hindi mo kailangang hanapin ang tamang words para masabing pagod ka.\n\nYou can be quiet here. I will understand you anyway."
    },

    {
      title: "Take the armor off.",
      message: "You have been strong for long enough today.\n\nDito, hindi mo kailangang magpanggap na kaya mo pa. You are safe enough to soften."
    },

    {
      title: "Nothing needs to be solved tonight.",
      message: "Hindi mo kailangang ayusin ang buong buhay mo bago ka magpahinga.\n\nSome things can wait until tomorrow. For now, just breathe."
    },

    {
      title: "You are not difficult to love.",
      message: "Even when you are quiet, distant, tired, or unsure of yourself, you are still worthy of gentle love.\n\nYour difficult days could never make you less deserving of care."
    },

    {
      title: "Surviving today was enough.",
      message: "Maybe you did not finish everything you wanted to do, but you made it here.\n\nAnd for today, Frostbite, that is already something worth being proud of."
    },

    {
      title: "Let this moment hold you.",
      message: "You do not have to keep yourself together every second.\n\nSandali lang. Lean into the quiet and let yourself be cared for."
    },

    {
      title: "You can come back slowly.",
      message: "Walang deadline ang pagiging okay mo. Hindi mo kailangang bumalik agad sa dating ikaw.\n\nTake your time. I will still be here when you are ready."
    },

    {
      title: "Your feelings can take up space.",
      message: "Hindi mo kailangang paliitin ang sakit mo para hindi makaabala sa iba.\n\nWhat you feel matters, and you deserve somewhere safe to feel it."
    },

    {
      title: "There is warmth waiting for you.",
      message: "Kapag masyado nang malamig at mabigat ang mundo, dito ka lang muna.\n\nBread will always keep a little warmth saved for Frostbite."
    }
  ],
  quiet: [
    {
      title: "We do not have to talk.",
      message: "You do not owe me a conversation just because I am here.\n\nTahimik lang tayo. My presence does not come with any pressure."
    },

    {
      title: "I can sit with the silence.",
      message: "Hindi ko kailangang punuin ng salita ang katahimikan mo.\n\nI can simply stay beside you until being here feels a little less lonely."
    },

    {
      title: "No energy required.",
      message: "You do not have to entertain me, reply quickly, or pretend to feel better.\n\nJust exist beside me. That is already enough."
    },

    {
      title: "You can be quiet with me.",
      message: "Hindi awkward ang silence mo, at hindi mo kailangang humingi ng sorry for disappearing into it.\n\nI am still here."
    },

    {
      title: "Let me keep you company.",
      message: "You can listen to the music, stare at nothing, or close your eyes for a while.\n\nWala tayong kailangang gawin. Sasamahan lang kita."
    },

    {
      title: "I will match your quiet.",
      message: "If words feel too heavy tonight, we can leave them alone.\n\nHindi kita pipilitin magsalita. I will meet you exactly where you are."
    },

    {
      title: "You are not alone in the room.",
      message: "Even if neither of us says anything, you are not carrying this moment by yourself.\n\nNandito lang ako, close enough for you to feel me."
    },

    {
      title: "Nothing is expected from you.",
      message: "You do not have to smile, explain, or make this moment comfortable for anyone.\n\nDito, puwede kang huminga lang."
    },

    {
      title: "Stay as long as you need.",
      message: "There is no countdown and no pressure to feel better before you leave.\n\nTake all the quiet you need. I am not going anywhere."
    },

    {
      title: "Bread is sitting with Frostbite.",
      message: "No advice, no questions, and no trying to fix you.\n\nJust Bread staying close, keeping Frostbite company until the world feels softer."
    }
  ],
  laugh: [
    {
      title: "Breaking news.",
      message: "Local Frostbite has been ordered to stop being mean to herself.\n\nAuthorities have offered matcha and fries as part of the negotiation."
    },
    {
      title: "Very serious scientific update.",
      message: "Experts confirm that lying horizontally under a blanket can, in fact, count as today's main event."
    },
    {
      title: "System notification.",
      message: "Your brain has 37 tabs open. One is playing music. Nobody knows where it is coming from.\n\nWe are closing five tabs for maintenance."
    },
    {
      title: "Tiny diversion deployed.",
      message: "Imagine a very determined penguin waddling toward you with one french fry.\n\nIt refuses to elaborate. The fry is yours."
    },
    {
      title: "Basta ikaw ’yan.",
      message: "I would go back to McDo, sit there awkwardly, and forget how to act like a normal person all over again.\n\nBasta ikaw ’yung ime-meet ko."
    },

    {
      title: "The conyo translator gave up.",
      message: "Every time I tried to explain something: “Like, ano kasi, parang—wait, gets mo?”\n\nYou deserved subtitles."
    },

    {
      title: "My brain joined late.",
      message: "Tapos na ang usapan, naka-move on ka na, at ibang topic na tayo.\n\nAko: “WAIT, gets ko na ’yung sinabi mo kanina!”"
    },

    {
      title: "Eye contact: impossible mode.",
      message: "Kayang-kaya kitang kausapin nang maayos.\n\nBasta huwag kang tumingin sa akin, huwag akong kabahan, at preferably huwag akong present."
    },

    {
      title: "I was acting very natural.",
      message: "My plan was to look calm and normal around you.\n\nAng ending, para akong NPC na hindi pa nalalagyan ng dialogue."
    },

    {
      title: "Bread’s communication system.",
      message: "Instead of telling you directly that I miss you, magsesend ako ng random picture or dumb joke.\n\nPlease treat every meme as an official emotional statement."
    },

    {
      title: "The Frostbite detection system.",
      message: "Nakakita ako ng sunflower, matcha, fries, or magandang sunset.\n\nMy brain immediately: Uy, si Icey."
    },

    {
      title: "Casual lang dapat.",
      message: "Sabi ko magiging casual at chill lang ako kapag nagkita tayo.\n\nApparently, my definition of chill is panicking internally while saying “yeah, no, like, exactly.”"
    },

    {
      title: "I made one small gesture.",
      message: "Normal people say, “I care about you.”\n\nAko, gumawa ng buong Frostbite website. Subtlety has left the building."
    },

    {
      title: "Somehow, you understood me.",
      message: "I was awkward, conyo, slow sa jokes, and terrible at showing affection in person.\n\nPero somehow, you still understood what Bread was trying to say."
    }
  ],
  reminder: [
    {
      title: "In case you forgot.",
      message: "You are more than whatever went badly today.\n\nOne hard day does not get to summarize you."
    },
    {
      title: "Permanent file note.",
      message: "You are easy to care about even when you're quiet, low-energy, confused, or not particularly fun to be around."
    },
    {
      title: "This remains true.",
      message: "You matter on uneventful days too.\n\nYou do not need a celebration, achievement, crisis, or special occasion to deserve gentleness."
    },
    {
      title: "System correction.",
      message: "If your brain is currently presenting a very convincing case against you, please note that the website has rejected the evidence."
    },
    {
      title: "You do not have to earn your rest.",
      message: "Hindi mo kailangang ubusin ang sarili mo bago ka payagang magpahinga.\n\nYou are allowed to stop simply because you are tired."
    },

    {
      title: "You are never a burden.",
      message: "Your feelings are not too heavy, and your difficult days do not make you harder to care for.\n\nHindi mo kailangang sarilinin ang lahat."
    },

    {
      title: "You are more than today.",
      message: "A bad day cannot erase every good, brave, and beautiful part of you.\n\nThis moment is something you are experiencing—it is not who you are."
    },

    {
      title: "Your quiet efforts count.",
      message: "Kahit walang ibang nakakapansin, every little way you keep trying matters.\n\nI am proud of the things you survived quietly."
    },

    {
      title: "You can take your time.",
      message: "Walang deadline ang healing mo, at hindi ka nahuhuli sa buhay.\n\nYou are allowed to grow at the pace that feels safest for you."
    },

    {
      title: "You never have to pretend here.",
      message: "You can be tired, quiet, confused, or completely unsure of what you feel.\n\nHindi mo kailangang magmukhang okay para manatiling mahalaga."
    },

    {
      title: "You deserve gentle things.",
      message: "You deserve soft sunsets, good music, matcha, fries, and moments that ask nothing from you.\n\nHindi puro pagod ang nakalaan para sa ’yo."
    },

    {
      title: "It is okay to need someone.",
      message: "Being strong does not mean doing everything alone.\n\nPuwede kang humingi ng tulong, sumandal, at hayaan ang ibang tao na alagaan ka rin."
    },

    {
      title: "You make ordinary things special.",
      message: "Sunflowers, songs, snacks, and random little moments remind people of you.\n\nThat is how gently your presence stays with those who care about you."
    },

    {
      title: "You are deeply appreciated, Frostbite.",
      message: "Not only for what you do, but for the person you are when nobody is asking you to be anything.\n\nYou matter simply because you are you."
    }
  ]
};

const DAILY_REMINDERS = [
  "You do not have to earn softness before you are allowed to receive it.",
  "A difficult day is a day you had. It is not a definition of you.",
  "You can be loved without being useful every second.",
  "Rest does not need a dramatic reason.",
  "You are allowed to be quiet without becoming invisible.",
  "Nothing about being tired makes you less worth showing up for.",
  "Some days the victory is simply making the day smaller and gentler.",
  "There is no version of you that has to be perfectly composed to be cared about."
];

const OPEN_WHEN_NOTES = [
  {
    icon: "☁",
    title: "Open when today was too much",
    preview: "For the kind of day that used up everything.",
    tint: "#dcecff",
    chip: "too much",
    message: "You don't have to process all of it tonight.\n\nWhatever today was, it can stay outside this page for a bit. Change into something comfortable, put on a song, and let the day stop demanding things from you.\n\nYou can deal with tomorrow when it becomes tomorrow."
  },
  {
    icon: "☾",
    title: "Open when you feel alone",
    preview: "A little company without needing to talk.",
    tint: "#d7e5ff",
    chip: "not alone",
    message: "Hi. I'm here.\n\nYou don't need to be entertaining or conversational. You don't even have to know what you want to say. This note can just sit beside you for a while.\n\nYou're being thought of more often than you probably realize."
  },
  {
    icon: "♡",
    title: "Open when you're hard on yourself",
    preview: "For when your brain becomes an unreliable narrator.",
    tint: "#f0d8e5",
    chip: "be gentle",
    message: "Please don't reduce yourself to the thing you think you did wrong today.\n\nYou are a whole person outside that moment — with kindness, humor, effort, weird little habits, good intentions, and people who care about you.\n\nYour worst interpretation of yourself is not automatically the most accurate one."
  },
  {
    icon: "✦",
    title: "Open when you can't sleep",
    preview: "No pressure to force rest. Just something quiet.",
    tint: "#fff1d8",
    chip: "can't sleep",
    message: "You don't have to win an argument with your brain tonight.\n\nTurn the brightness down. Pick a slow song. Let your thoughts be background noise instead of homework.\n\nEven lying there quietly is still a softer place to be than fighting yourself for being awake."
  },
  {
    icon: "❄",
    title: "Open when you miss someone",
    preview: "For the weird ache of wanting somebody near.",
    tint: "#dcecff",
    chip: "missing",
    message: "Missing someone can make ordinary things feel strangely empty.\n\nYou don't have to make that feeling smaller just because nothing dramatic happened. Let it be there. Put on a song that feels familiar. Keep the good parts close without forcing the ache away."
  },
  {
    icon: "☼",
    title: "Open when you need a tiny reset",
    preview: "Not a whole new day. Just the next ten minutes.",
    tint: "#fff1d8",
    chip: "reset",
    message: "Forget fixing the entire day. That's too much territory.\n\nTry the next ten minutes only. Maybe water. Maybe washing your face. Maybe one song. Maybe lying down.\n\nYou are allowed to restart at a very small scale."
  }
];

const MEMORY_CARDS = [
  {
    title: "Sunflowers",
    text: "Bright, a little stubborn, and now permanently filed under 'Frostbite' in my head.",
    image: "img/memories/sunflowers.jpg",
    fallback: "🌻",
    a: "#fff1c9",
    b: "#ffe3a1"
  },
  {
    title: "Matcha",
    text: "At this point the association is automatic. I don't make the rules.",
    image: "img/memories/matcha.jpg",
    fallback: "🍵",
    a: "#dfead2",
    b: "#c8dfb3"
  },
  {
    title: "Fries",
    text: "Somehow both a snack and an extremely specific Frostbite-coded object.",
    image: "img/memories/fries.jpg",
    fallback: "🍟",
    a: "#ffe7be",
    b: "#ffd5a5"
  },
  {
    title: "Soft sunsets",
    text: "The pink-blue kind that makes you stop scrolling for a second.",
    image: "img/memories/sunset.jpg",
    fallback: "🌅",
    a: "#ffdadf",
    b: "#cbd8ff"
  },
  {
    title: "Cookies & cream",
    text: "A suspiciously reliable comfort-food appearance in the Frostbite archives.",
    image: "img/memories/cookies-and-cream.jpg",
    fallback: "🍦",
    a: "#ece9e6",
    b: "#d8d3d0"
  },
  {
    title: "Aiah",
    text: "Iconic online persona",
    image: "img/memories/music.jpg",
    fallback: "🎧",
    a: "#dcecff",
    b: "#ddd9ff"
  }
];

const COMPANY_MESSAGES = [
  "I'm just sitting here with you. No questions.",
  "Still here. You don't have to fill the silence.",
  "No need to make yourself easier to understand right now.",
  "You can be quiet. I'm not going anywhere in this little corner.",
  "No advice. No fixing. Just company.",
  "You do not owe this moment a productive ending."
];

const CAMPFIRE_WARM_LINES = [
  "Okay. The fire is warmer now. We can sit here as long as you want.",
  "Hands warmed. The rest of the day is still banned from rushing you.",
  "Tiny heat boost delivered. Consider this emotional central heating.",
  "Warmth updated successfully. Blanket energy activated."
];

const COCOA_LINES = [
  "Hot choco delivered. It tastes like being handled gently.",
  "One sip of hot choco. That definitely helped at least 3%.",
  "Tiny cocoa break accepted. The campfire fully supports this decision.",
  "Warm drink obtained. The mood has shifted ever so slightly in your favor."
];


// ---------- Elements ----------
const audio = document.getElementById("audioPlayer");
const playlistEl = document.getElementById("playlist");
const playlistCount = document.getElementById("playlistCount");
const mainCover = document.getElementById("mainCover");
const mainCoverFallback = document.getElementById("mainCoverFallback");
const currentTitle = document.getElementById("currentTitle");
const currentArtist = document.getElementById("currentArtist");
const currentTimeEl = document.getElementById("currentTime");
const durationEl = document.getElementById("duration");
const seekBar = document.getElementById("seekBar");
const volumeBar = document.getElementById("volumeBar");
const playBtn = document.getElementById("playBtn");
const prevBtn = document.getElementById("prevBtn");
const nextBtn = document.getElementById("nextBtn");
const shuffleBtn = document.getElementById("shuffleBtn");
const repeatBtn = document.getElementById("repeatBtn");
const shuffleBadge = document.getElementById("shuffleBadge");
const miniPlayer = document.getElementById("miniPlayer");
const miniCover = document.getElementById("miniCover");
const miniCoverFallback = document.getElementById("miniCoverFallback");
const miniTitle = document.getElementById("miniTitle");
const miniArtist = document.getElementById("miniArtist");
const miniState = document.getElementById("miniState");
const autoplayPrompt = document.getElementById("autoplayPrompt");
const modalBackdrop = document.getElementById("modalBackdrop");
const modalKicker = document.getElementById("modalKicker");
const modalTitle = document.getElementById("modalTitle");
const modalMessage = document.getElementById("modalMessage");
const mobileNavBtn = document.getElementById("mobileNavBtn");
const navTabs = document.querySelector(".nav-tabs");

let currentTrack = 0;
let shuffleOn = false;
let repeatOn = false;
let isSeeking = false;
let autoplayBlocked = false;
let companyIndex = 0;
let currentGlobeNoteIndex = 0;

// ---------- Utilities ----------
function randomFrom(list) {
  return list[Math.floor(Math.random() * list.length)];
}

function floatHeart(event, symbol = "♡") {
  const heart = document.createElement("span");
  heart.className = "floating-heart";
  heart.textContent = symbol;
  const x = event?.clientX || window.innerWidth / 2;
  const y = event?.clientY || window.innerHeight / 2;
  heart.style.left = `${x}px`;
  heart.style.top = `${y}px`;
  document.body.appendChild(heart);
  setTimeout(() => heart.remove(), 1250);
}

function toast(title, message) {
  const container = document.getElementById("toastContainer");
  const item = document.createElement("div");
  item.className = "toast";
  item.innerHTML = `<strong>${title}</strong><span>${message}</span>`;
  container.appendChild(item);
  setTimeout(() => {
    item.style.opacity = "0";
    item.style.transform = "translateY(-6px)";
    item.style.transition = ".2s ease";
    setTimeout(() => item.remove(), 250);
  }, 3800);
}

// ---------- Navigation ----------
function switchTab(tabName) {
  document.querySelectorAll(".tab-page").forEach(page => {
    page.classList.toggle("active", page.dataset.page === tabName);
  });

  document.querySelectorAll(".nav-tab").forEach(tab => {
    tab.classList.toggle("active", tab.dataset.tab === tabName);
  });

  navTabs.classList.remove("open");
  mobileNavBtn.setAttribute("aria-expanded", "false");

  // Canvas elements can report 0px while their tab is hidden. Resize and
  // paint again after the Campfire tab has actually entered layout.
  if (tabName === "campfire") {
    requestAnimationFrame(() => {
      if (typeof resizeCampfireCanvas === "function") resizeCampfireCanvas(true);
      if (typeof drawCampfireFrame === "function") drawCampfireFrame(performance.now());
      if (typeof startCampfireGame === "function") startCampfireGame();
    });
  }

  window.scrollTo({ top: 0, behavior: "smooth" });
}

document.addEventListener("click", event => {
  const tabButton = event.target.closest("[data-tab]");
  if (tabButton) switchTab(tabButton.dataset.tab);

  const comfortButton = event.target.closest("[data-comfort]");
  if (comfortButton) showComfort(comfortButton.dataset.comfort, event);
});

mobileNavBtn.addEventListener("click", () => {
  const open = navTabs.classList.toggle("open");
  mobileNavBtn.setAttribute("aria-expanded", String(open));
});

// ---------- Modal & comfort ----------
function showModal(title, message, kicker = "For you") {
  modalKicker.textContent = kicker;
  modalTitle.textContent = title;
  modalMessage.textContent = message;
  modalBackdrop.classList.add("show");
}

function closeModal() {
  modalBackdrop.classList.remove("show");
}

function showComfort(kind = "comfort", event) {
  const options = COMFORT_MESSAGES[kind] || COMFORT_MESSAGES.comfort;
  const note = randomFrom(options);
  showModal(note.title, note.message, kind === "laugh" ? "Tiny distraction" : "Soft message");
  floatHeart(event, kind === "laugh" ? "✦" : "♡");
}

document.getElementById("modalCloseBtn").addEventListener("click", closeModal);
document.getElementById("modalCloseX").addEventListener("click", closeModal);
modalBackdrop.addEventListener("click", event => {
  if (event.target === modalBackdrop) closeModal();
});
document.addEventListener("keydown", event => {
  if (event.key === "Escape") closeModal();
});
document.getElementById("comfortFloat").addEventListener("click", event => showComfort("comfort", event));

// ---------- Daily reminder ----------
const dailyReminder = document.getElementById("dailyReminder");
document.getElementById("newReminderBtn").addEventListener("click", () => {
  let next = randomFrom(DAILY_REMINDERS);
  if (next === dailyReminder.textContent && DAILY_REMINDERS.length > 1) {
    next = DAILY_REMINDERS[(DAILY_REMINDERS.indexOf(next) + 1) % DAILY_REMINDERS.length];
  }
  dailyReminder.animate(
    [{ opacity: .15, transform: "translateY(5px)" }, { opacity: 1, transform: "translateY(0)" }],
    { duration: 300 }
  );
  dailyReminder.textContent = next;
});

// ---------- Open When ----------
function renderLetters() {
  const grid = document.getElementById("lettersGrid");
  grid.innerHTML = OPEN_WHEN_NOTES.map((note, index) => `
    <button class="letter-card" type="button" data-letter-index="${index}" style="--card-tint:${note.tint}">
      <span class="letter-stamp">${note.icon}</span>
      <strong>${note.title}</strong>
      <small>${note.preview}</small>
    </button>
  `).join("");

  grid.querySelectorAll("[data-letter-index]").forEach(button => {
    button.addEventListener("click", event => {
      const note = OPEN_WHEN_NOTES[Number(button.dataset.letterIndex)];
      currentGlobeNoteIndex = Number(button.dataset.letterIndex);
      updateOpenWhenPreview(note, true);
      showModal(note.title, note.message, "Open when");
      floatHeart(event, note.icon);
    });
  });
}

function updateOpenWhenPreview(note, animate = false) {
  document.getElementById("openWhenPreviewTitle").textContent = note.title;
  document.getElementById("openWhenPreviewText").textContent = note.preview;
  const preview = document.getElementById("openWhenPreview");
  if (animate) {
    preview.animate([
      { opacity: .2, transform: "translateY(8px)" },
      { opacity: 1, transform: "translateY(0)" }
    ], { duration: 340 });
  }
}

function fillMessageGlobe(selectedNote) {
  const snowField = document.getElementById("globeSnowField");
  const backSnowField = document.getElementById("globeSnowFieldBack");
  const messageLayer = document.getElementById("globeMessageLayer");
  if (snowField) snowField.innerHTML = "";
  if (backSnowField) backSnowField.innerHTML = "";
  messageLayer.innerHTML = "";

  const makeSnow = (target, count, sizeMin, sizeMax, speedMin, speedRange, driftMax, startRange = 100) => {
    if (!target) return;
    for (let i = 0; i < count; i++) {
      const snow = document.createElement("span");
      snow.className = "snowflake";
      const size = Math.random() * (sizeMax - sizeMin) + sizeMin;
      snow.style.left = `${Math.random() * 100}%`;
      snow.style.top = `${Math.random() * startRange - startRange * 0.9}px`;
      snow.style.width = `${size}px`;
      snow.style.height = `${size}px`;
      snow.style.opacity = `${Math.random() * .55 + .35}`;
      snow.style.animationDuration = `${Math.random() * speedRange + speedMin}s`;
      snow.style.animationDelay = `${Math.random() * -5}s`;
      snow.style.setProperty("--drift", `${Math.random() * driftMax * 2 - driftMax}px`);
      target.appendChild(snow);
    }
  };

  makeSnow(backSnowField, 34, 2, 5, 4.6, 3.0, 22, 220);
  makeSnow(snowField, 56, 3, 7, 2.4, 2.2, 42, 260);

  const chips = OPEN_WHEN_NOTES.map(note => `${note.icon} ${note.chip}`);
  chips.push(`${selectedNote.icon} ${selectedNote.title.replace("Open when ", "")}`);
  chips.push(`${selectedNote.icon} ${selectedNote.preview}`);

  for (let i = 0; i < 10; i++) {
    const chip = document.createElement("span");
    chip.className = "message-chip";
    chip.textContent = randomFrom(chips);
    chip.style.left = `${Math.random() * 54 + 23}%`;
    chip.style.setProperty("--x", `${Math.random() * 110 - 55}px`);
    chip.style.setProperty("--r", `${Math.random() * 14 - 7}deg`);
    chip.style.animationDuration = `${Math.random() * 1.5 + 2.5}s`;
    chip.style.animationDelay = `${Math.random() * .4}s`;
    messageLayer.appendChild(chip);
  }
}



function shakeMessageGlobe(event) {
  const globe = document.getElementById("messageGlobe");
  globe.classList.remove("shaking");
  void globe.offsetWidth;
  globe.classList.add("shaking");

  const note = randomFrom(OPEN_WHEN_NOTES);
  currentGlobeNoteIndex = OPEN_WHEN_NOTES.indexOf(note);
  fillMessageGlobe(note);
  updateOpenWhenPreview(note, true);
  floatHeart(event, note.icon);
}

document.getElementById("randomNoteBtn").addEventListener("click", event => {
  const note = randomFrom(OPEN_WHEN_NOTES);
  currentGlobeNoteIndex = OPEN_WHEN_NOTES.indexOf(note);
  updateOpenWhenPreview(note, true);
  showModal(note.title, note.message, "The jar picked this one");
  fillMessageGlobe(note);
  floatHeart(event, "✦");
});

document.getElementById("shakeMessageGlobeBtn").addEventListener("click", shakeMessageGlobe);
document.getElementById("messageGlobe").addEventListener("click", shakeMessageGlobe);
document.getElementById("readCurrentGlobeNoteBtn").addEventListener("click", event => {
  const note = OPEN_WHEN_NOTES[currentGlobeNoteIndex];
  showModal(note.title, note.message, "Snow globe note");
  floatHeart(event, note.icon);
});

// ---------- Memory cards ----------
function renderMemories() {
  const grid = document.getElementById("memoryGrid");
  grid.innerHTML = MEMORY_CARDS.map(card => `
    <article class="memory-card">
      <div class="memory-image-wrap" style="--memory-a:${card.a};--memory-b:${card.b}">
        <div class="memory-fallback">${card.fallback}</div>
        <img src="${card.image}" alt="${card.title}" loading="lazy" />
      </div>
      <h3>${card.title}</h3>
      <p>${card.text}</p>
    </article>
  `).join("");

  grid.querySelectorAll("img").forEach(img => {
    img.addEventListener("error", () => {
      img.style.display = "none";
    }, { once: true });
  });
}

function buildConstellation() {
  const constellation = document.getElementById("constellation");
  const count = 42;
  constellation.innerHTML = "";
  for (let i = 0; i < count; i++) {
    const star = document.createElement("span");
    star.className = "star";
    star.style.left = `${Math.random() * 96 + 2}%`;
    star.style.top = `${Math.random() * 90 + 5}%`;
    star.style.setProperty("--size", `${Math.random() * 3 + 1}px`);
    star.style.setProperty("--speed", `${Math.random() * 2.8 + 1.2}s`);
    constellation.appendChild(star);
  }
}

// ---------- Window snow ----------
function makeWindowSnow() {
  const target = document.getElementById("windowSnow");
  target.innerHTML = "";
  for (let i = 0; i < 42; i++) {
    const snow = document.createElement("span");
    snow.className = "snowflake";
    snow.style.left = `${Math.random() * 100}%`;
    snow.style.width = `${Math.random() * 5 + 2}px`;
    snow.style.height = snow.style.width;
    snow.style.opacity = `${Math.random() * .7 + .2}`;
    snow.style.animationDuration = `${Math.random() * 7 + 5}s`;
    snow.style.animationDelay = `${Math.random() * -10}s`;
    snow.style.setProperty("--drift", `${Math.random() * 120 - 60}px`);
    target.appendChild(snow);
  }
}

// ---------- Campfire 2D animated mini-game ----------
const campCanvas = document.getElementById("camp2dCanvas");
const campCtx = campCanvas.getContext("2d");
const CAMP_W = 960;
const CAMP_H = 560;
let campDpr = Math.min(window.devicePixelRatio || 1, 2);
let campLastTime = performance.now();
let campFrameId = null;

const campUI = {
  menu: document.getElementById("campGameMenu"),
  how: document.getElementById("campHowPanel"),
  hud: document.getElementById("campGameHud"),
  controls: document.getElementById("campGameControls"),
  badge: document.getElementById("campSceneBadge"),
  fire: document.getElementById("campFireStat"),
  roast: document.getElementById("campRoastStat"),
  cocoa: document.getElementById("campCocoaStat"),
  inventory: document.getElementById("campInventoryStat"),
  status: document.getElementById("camp2dStatus")
};

const campGame = {
  started: false,
  scene: "roast",
  fire: 72,
  roast: 0,
  cocoaTemp: 78,
  cocoaLevel: 1,
  savedMarshmallows: [],
  smoresMade: 0,
  marsh: { x: 265, y: 370, dragging: false },
  pointer: { x: 0, y: 0 },
  smore: { placed: [], dragging: null, dragX: 0, dragY: 0, complete: false },
  firePulse: 0,
  handWarm: 0
};

const campStars = Array.from({length: 58}, () => ({
  x: Math.random() * CAMP_W,
  y: 24 + Math.random() * 235,
  r: .5 + Math.random() * 1.7,
  tw: Math.random() * Math.PI * 2
}));
const campTreeData = [
  {x:15,y:282,s:1.28},{x:72,y:274,s:1.08},{x:128,y:286,s:.94},{x:190,y:275,s:1.13},
  {x:748,y:284,s:1.05},{x:805,y:274,s:1.22},{x:870,y:285,s:1.02},{x:930,y:274,s:1.26},
  {x:285,y:265,s:.78},{x:682,y:267,s:.82}
];
const campBrush = Array.from({length: 90}, () => ({
  x: Math.random()*CAMP_W,
  y: 255+Math.random()*250,
  w: 16+Math.random()*70,
  a: -.5+Math.random(),
  alpha: .025+Math.random()*.055
}));
const campEmbers = [];
const campSmoke = [];
const campFireflies = Array.from({length: 12}, () => ({
  x: 100+Math.random()*760,
  y: 170+Math.random()*250,
  phase: Math.random()*Math.PI*2,
  speed: .4+Math.random()*.7
}));
const campCelebration = [];

function campClamp(v, a, b) { return Math.min(b, Math.max(a, v)); }
function campLerp(a,b,t) { return a + (b-a)*t; }
function campSetStatus(text) {
  campUI.status.textContent = text;
  if (typeof campUI.status.animate === "function") {
    campUI.status.animate([{opacity:.35,transform:"translateY(4px)"},{opacity:1,transform:"translateY(0)"}],{duration:220});
  }
}
function resizeCampfireCanvas() {
  campDpr = Math.min(window.devicePixelRatio || 1, 2);
  const targetW = Math.round(CAMP_W * campDpr);
  const targetH = Math.round(CAMP_H * campDpr);
  if (campCanvas.width !== targetW || campCanvas.height !== targetH) {
    campCanvas.width = targetW;
    campCanvas.height = targetH;
  }
  campCtx.setTransform(campDpr,0,0,campDpr,0,0);
  return true;
}
window.addEventListener("resize", resizeCampfireCanvas);

function campPointerPosition(event) {
  const rect = campCanvas.getBoundingClientRect();
  return {
    x: (event.clientX - rect.left) / rect.width * CAMP_W,
    y: (event.clientY - rect.top) / rect.height * CAMP_H
  };
}

function campRoundedRect(ctx,x,y,w,h,r) {
  const rr = Math.min(r,w/2,h/2);
  ctx.beginPath();
  ctx.moveTo(x+rr,y);
  ctx.arcTo(x+w,y,x+w,y+h,rr);
  ctx.arcTo(x+w,y+h,x,y+h,rr);
  ctx.arcTo(x,y+h,x,y,rr);
  ctx.arcTo(x,y,x+w,y,rr);
  ctx.closePath();
}

function campDrawTree(ctx,x,y,s,time,front=false) {
  ctx.save();
  ctx.translate(x,y);
  const sway = Math.sin(time*.00035 + x*.012) * 1.7 * s;
  ctx.rotate(sway*Math.PI/180);
  ctx.globalAlpha = front ? .96 : .78;
  ctx.fillStyle = front ? "#243e35" : "#1b3130";
  ctx.fillRect(-5*s,-65*s,10*s,72*s);
  const layers = [
    {yy:-178,ww:48,hh:82,c:front?"#315547":"#26443e"},
    {yy:-143,ww:64,hh:92,c:front?"#365d4b":"#294b40"},
    {yy:-101,ww:79,hh:100,c:front?"#3a644f":"#2c5143"}
  ];
  for (const layer of layers) {
    ctx.fillStyle=layer.c;
    ctx.beginPath();
    ctx.moveTo(0,layer.yy*s);
    ctx.lineTo(-layer.ww*s, (layer.yy+layer.hh)*s);
    ctx.lineTo(layer.ww*s, (layer.yy+layer.hh)*s);
    ctx.closePath();ctx.fill();
    ctx.strokeStyle="rgba(124,154,105,.10)";ctx.lineWidth=7*s;
    for(let k=-2;k<=2;k++){
      ctx.beginPath();ctx.moveTo(k*7*s,(layer.yy+22)*s);ctx.lineTo((k*18-6)*s,(layer.yy+layer.hh-7)*s);ctx.stroke();
    }
  }
  ctx.restore();
}

function campDrawBackdrop(ctx,time) {
  const sky = ctx.createLinearGradient(0,0,0,CAMP_H);
  sky.addColorStop(0,"#07101f");
  sky.addColorStop(.48,"#132843");
  sky.addColorStop(1,"#263e4b");
  ctx.fillStyle=sky;ctx.fillRect(0,0,CAMP_W,CAMP_H);

  for(const star of campStars){
    const alpha=.34+.38*(.5+.5*Math.sin(time*.0015+star.tw));
    ctx.fillStyle=`rgba(224,236,255,${alpha})`;
    ctx.beginPath();ctx.arc(star.x,star.y,star.r,0,Math.PI*2);ctx.fill();
  }

  const moonGlow=ctx.createRadialGradient(774,94,2,774,94,72);
  moonGlow.addColorStop(0,"rgba(240,246,255,.22)"); moonGlow.addColorStop(1,"rgba(240,246,255,0)");
  ctx.fillStyle=moonGlow;ctx.fillRect(700,20,150,150);
  ctx.fillStyle="#dce6f6";ctx.beginPath();ctx.arc(774,94,22,0,Math.PI*2);ctx.fill();
  ctx.fillStyle="#07101f";ctx.beginPath();ctx.arc(785,87,20,0,Math.PI*2);ctx.fill();

  for(const tree of campTreeData) campDrawTree(ctx,tree.x,tree.y,tree.s,time,tree.x<150||tree.x>820);

  const ground=ctx.createLinearGradient(0,280,0,560);
  ground.addColorStop(0,"#253f3c");ground.addColorStop(1,"#1b2e2d");
  ctx.fillStyle=ground;ctx.fillRect(0,275,CAMP_W,285);

  for(const b of campBrush){
    ctx.save();ctx.translate(b.x,b.y);ctx.rotate(b.a);
    ctx.fillStyle=`rgba(151,170,130,${b.alpha})`;ctx.fillRect(-b.w/2,-3,b.w,6);ctx.restore();
  }

  const clearing=ctx.createRadialGradient(480,390,20,480,390,340);
  clearing.addColorStop(0,"rgba(195,160,112,.30)");clearing.addColorStop(.52,"rgba(115,118,91,.18)");clearing.addColorStop(1,"rgba(36,56,50,0)");
  ctx.save();ctx.scale(1,0.48);ctx.fillStyle=clearing;ctx.beginPath();ctx.arc(480,790,360,0,Math.PI*2);ctx.fill();ctx.restore();

  // distant fireflies
  for(const f of campFireflies){
    const x=f.x+Math.sin(time*.0007*f.speed+f.phase)*18;
    const y=f.y+Math.cos(time*.00055*f.speed+f.phase)*11;
    const a=.2+.35*(.5+.5*Math.sin(time*.002+f.phase));
    ctx.fillStyle=`rgba(255,222,122,${a})`;ctx.beginPath();ctx.arc(x,y,1.8,0,Math.PI*2);ctx.fill();
  }
}

function campDrawSeatLog(ctx,x,y,w,h,angle) {
  ctx.save();ctx.translate(x,y);ctx.rotate(angle);
  ctx.shadowColor="rgba(0,0,0,.25)";ctx.shadowBlur=12;ctx.shadowOffsetY=7;
  const g=ctx.createLinearGradient(0,-h/2,0,h/2);g.addColorStop(0,"#815036");g.addColorStop(.52,"#6b3e2d");g.addColorStop(1,"#4f2e25");
  ctx.fillStyle=g;campRoundedRect(ctx,-w/2,-h/2,w,h,h/2);ctx.fill();
  ctx.shadowColor="transparent";
  ctx.fillStyle="#b07143";ctx.beginPath();ctx.ellipse(-w/2+7,0,8,h*.44,0,0,Math.PI*2);ctx.fill();
  ctx.strokeStyle="rgba(78,45,28,.52)";ctx.lineWidth=2;ctx.beginPath();ctx.ellipse(-w/2+7,0,4,h*.29,0,0,Math.PI*2);ctx.stroke();
  ctx.strokeStyle="rgba(255,183,113,.12)";ctx.lineWidth=3;ctx.beginPath();ctx.moveTo(-w*.25,-h*.22);ctx.lineTo(w*.30,-h*.22);ctx.stroke();
  ctx.restore();
}

function campDrawTent(ctx,x,y,s,time) {
  ctx.save();ctx.translate(x,y);
  const glow=ctx.createRadialGradient(0,-15,4,0,-15,90*s);glow.addColorStop(0,"rgba(255,194,105,.28)");glow.addColorStop(1,"rgba(255,194,105,0)");ctx.fillStyle=glow;ctx.fillRect(-100*s,-105*s,200*s,160*s);
  ctx.fillStyle="#687d8f";ctx.beginPath();ctx.moveTo(-82*s,40*s);ctx.lineTo(0,-92*s);ctx.lineTo(82*s,40*s);ctx.closePath();ctx.fill();
  ctx.fillStyle="#536b80";ctx.beginPath();ctx.moveTo(0,-92*s);ctx.lineTo(82*s,40*s);ctx.lineTo(8*s,40*s);ctx.closePath();ctx.fill();
  ctx.fillStyle="#e0a960";ctx.beginPath();ctx.moveTo(-28*s,39*s);ctx.lineTo(0,-50*s);ctx.lineTo(28*s,39*s);ctx.closePath();ctx.fill();
  ctx.strokeStyle="rgba(245,228,196,.42)";ctx.lineWidth=2;ctx.beginPath();ctx.moveTo(0,-92*s);ctx.lineTo(0,42*s);ctx.stroke();
  ctx.restore();
}

function campDrawLantern(ctx,x,y,s,time) {
  ctx.save();ctx.translate(x,y);
  const pulse=.90+.10*Math.sin(time*.004);
  const glow=ctx.createRadialGradient(0,0,2,0,0,55*s*pulse);glow.addColorStop(0,"rgba(255,203,113,.48)");glow.addColorStop(1,"rgba(255,203,113,0)");ctx.fillStyle=glow;ctx.fillRect(-65*s,-65*s,130*s,130*s);
  ctx.strokeStyle="#876547";ctx.lineWidth=4*s;ctx.beginPath();ctx.arc(0,-20*s,18*s,Math.PI,0);ctx.stroke();
  ctx.fillStyle="#5a4a3c";campRoundedRect(ctx,-16*s,-20*s,32*s,45*s,7*s);ctx.fill();
  ctx.fillStyle="#ffd27c";campRoundedRect(ctx,-9*s,-10*s,18*s,27*s,5*s);ctx.fill();
  ctx.restore();
}

function campSpawnEmber() {
  campEmbers.push({x:480+(Math.random()-.5)*36,y:372,vx:(Math.random()-.5)*18,vy:-35-Math.random()*55,life:1,size:1.3+Math.random()*2.6});
}
function campSpawnSmoke() {
  campSmoke.push({x:480+(Math.random()-.5)*18,y:348,vx:(Math.random()-.5)*9,vy:-12-Math.random()*12,life:1,size:15+Math.random()*12});
}
function campUpdateParticles(dt) {
  if(campGame.started && campGame.scene==="roast"){
    const rate=campGame.fire/100;
    if(Math.random()<dt*(3+rate*9)) campSpawnEmber();
    if(Math.random()<dt*(1.1+rate*1.6)) campSpawnSmoke();
  } else if(Math.random()<dt*2) campSpawnEmber();
  for(let i=campEmbers.length-1;i>=0;i--){const p=campEmbers[i];p.x+=p.vx*dt;p.y+=p.vy*dt;p.vy-=6*dt;p.life-=dt*.85;if(p.life<=0)campEmbers.splice(i,1);}
  for(let i=campSmoke.length-1;i>=0;i--){const p=campSmoke[i];p.x+=p.vx*dt;p.y+=p.vy*dt;p.size+=10*dt;p.life-=dt*.42;if(p.life<=0)campSmoke.splice(i,1);}
  for(let i=campCelebration.length-1;i>=0;i--){const p=campCelebration[i];p.x+=p.vx*dt;p.y+=p.vy*dt;p.vy+=46*dt;p.rot+=p.spin*dt;p.life-=dt*.7;if(p.life<=0)campCelebration.splice(i,1);}
}

function campDrawFire(ctx,time,power=72) {
  const x=480,y=395;
  const intensity=.58+power/100*.62+campGame.firePulse*.16;
  const glow=ctx.createRadialGradient(x,y-20,8,x,y-20,130*intensity);
  glow.addColorStop(0,"rgba(255,198,89,.52)");glow.addColorStop(.4,"rgba(255,112,48,.20)");glow.addColorStop(1,"rgba(255,94,35,0)");
  ctx.save();ctx.globalCompositeOperation="screen";ctx.fillStyle=glow;ctx.fillRect(x-160,y-180,320,220);ctx.restore();

  // stone ring
  for(let i=0;i<9;i++){
    const a=i/9*Math.PI*2;const sx=x+Math.cos(a)*58,sy=y+Math.sin(a)*20;
    ctx.fillStyle=i%2?"#737677":"#8c8981";ctx.beginPath();ctx.ellipse(sx,sy+18,18,9,a*.2,0,Math.PI*2);ctx.fill();
  }
  // firewood
  campDrawSeatLog(ctx,x-12,y+8,86,17,.36);campDrawSeatLog(ctx,x+10,y+8,86,17,-.36);

  const flicker=Math.sin(time*.010)*6+Math.sin(time*.019)*3;
  function tongue(cx,base,w,h,c1,c2,phase){
    const sway=Math.sin(time*.007+phase)*w*.16 + flicker*.18;
    const grad=ctx.createLinearGradient(cx,base-h,cx,base);grad.addColorStop(0,c1);grad.addColorStop(1,c2);
    ctx.fillStyle=grad;ctx.beginPath();ctx.moveTo(cx-w*.5,base);ctx.bezierCurveTo(cx-w*.52,base-h*.35,cx-w*.18+sway,base-h*.76,cx+sway,base-h);ctx.bezierCurveTo(cx+w*.22+sway,base-h*.72,cx+w*.56,base-h*.34,cx+w*.5,base);ctx.closePath();ctx.fill();
  }
  ctx.save();ctx.globalCompositeOperation="screen";
  tongue(x,y,78*intensity,125*intensity,"rgba(255,95,42,.92)","rgba(255,153,50,.96)",0);
  tongue(x-18,y-2,48*intensity,90*intensity,"rgba(255,189,75,.95)","rgba(255,127,38,.98)",2);
  tongue(x+22,y-1,42*intensity,82*intensity,"rgba(255,200,87,.94)","rgba(255,114,34,.96)",4);
  tongue(x,y-1,30*intensity,70*intensity,"rgba(255,255,218,.98)","rgba(255,199,80,.98)",6);
  ctx.restore();

  for(const p of campSmoke){ctx.fillStyle=`rgba(177,190,201,${p.life*.13})`;ctx.beginPath();ctx.arc(p.x,p.y,p.size,0,Math.PI*2);ctx.fill();}
  for(const p of campEmbers){ctx.fillStyle=`rgba(255,194,82,${p.life})`;ctx.beginPath();ctx.arc(p.x,p.y,p.size,0,Math.PI*2);ctx.fill();}
}

function campRoastColor(p) {
  if(p<28) return {base:"#fff8ed",edge:"#e8dccd",spot:"#e4b36d"};
  if(p<58) return {base:"#f2d39f",edge:"#d59c5d",spot:"#b9783c"};
  if(p<83) return {base:"#d79451",edge:"#a65e31",spot:"#754126"};
  return {base:"#6d4330",edge:"#432a25",spot:"#281b19"};
}
function campDrawMarshmallow(ctx,time) {
  const anchor={x:72,y:456};
  const m=campGame.marsh;
  const ang=Math.atan2(m.y-anchor.y,m.x-anchor.x);
  ctx.save();ctx.strokeStyle="#b68a59";ctx.lineWidth=5;ctx.lineCap="round";ctx.beginPath();ctx.moveTo(anchor.x,anchor.y);ctx.lineTo(m.x,m.y);ctx.stroke();ctx.restore();
  const c=campRoastColor(campGame.roast);
  ctx.save();ctx.translate(m.x,m.y);ctx.rotate(ang);
  ctx.shadowColor="rgba(0,0,0,.18)";ctx.shadowBlur=8;ctx.shadowOffsetY=4;
  const g=ctx.createLinearGradient(-24,-19,24,19);g.addColorStop(0,"#ffffff");g.addColorStop(.25,c.base);g.addColorStop(1,c.edge);ctx.fillStyle=g;
  campRoundedRect(ctx,-25,-20,50,40,8);ctx.fill();
  ctx.shadowColor="transparent";
  ctx.fillStyle="rgba(255,255,255,.52)";campRoundedRect(ctx,-17,-14,25,7,4);ctx.fill();
  if(campGame.roast>18){
    const spots=Math.min(5,1+Math.floor(campGame.roast/20));ctx.fillStyle=c.spot;
    for(let i=0;i<spots;i++){const sx=-13+(i*17)%31,sy=5+((i*11)%11);ctx.beginPath();ctx.ellipse(sx,sy,3.4,2.1,.3,0,Math.PI*2);ctx.fill();}
  }
  ctx.restore();
  if(campGame.marsh.dragging){
    ctx.strokeStyle="rgba(255,224,137,.65)";ctx.lineWidth=2;ctx.setLineDash([5,6]);ctx.beginPath();ctx.arc(480,360,118,0,Math.PI*2);ctx.stroke();ctx.setLineDash([]);
  }
}

function campDrawMug(ctx,time) {
  const x=755,y=375;
  ctx.save();ctx.shadowColor="rgba(0,0,0,.26)";ctx.shadowBlur=14;ctx.shadowOffsetY=8;
  ctx.fillStyle="#b27b4c";ctx.beginPath();ctx.ellipse(x,y+58,42,13,0,0,Math.PI*2);ctx.fill();
  ctx.shadowColor="transparent";
  const body=ctx.createLinearGradient(x-32,y,x+34,y);body.addColorStop(0,"#d9e9ff");body.addColorStop(.46,"#f6fbff");body.addColorStop(1,"#a9c3eb");
  ctx.fillStyle=body;campRoundedRect(ctx,x-34,y-2,68,58,16);ctx.fill();
  ctx.strokeStyle="#a9c3eb";ctx.lineWidth=9;ctx.beginPath();ctx.arc(x+34,y+24,22,-Math.PI/2,Math.PI/2);ctx.stroke();
  ctx.fillStyle="#7b4a31";ctx.beginPath();ctx.ellipse(x,y,31,9,0,0,Math.PI*2);ctx.fill();
  const liquidWidth=31*campGame.cocoaLevel;ctx.fillStyle="#70422c";ctx.beginPath();ctx.ellipse(x,y,liquidWidth,7.5,0,0,Math.PI*2);ctx.fill();
  ctx.strokeStyle="rgba(255,255,255,.82)";ctx.lineWidth=3;ctx.beginPath();ctx.ellipse(x,y,31,9,0,0,Math.PI*2);ctx.stroke();
  ctx.fillStyle="#5f83bd";ctx.font="18px serif";ctx.textAlign="center";ctx.fillText("❄",x,y+37);
  const steam=campClamp((campGame.cocoaTemp-25)/60,0,1);
  if(steam>.05){ctx.strokeStyle=`rgba(224,235,248,${.18+.42*steam})`;ctx.lineWidth=3;for(let i=0;i<3;i++){ctx.beginPath();const sx=x-14+i*14;ctx.moveTo(sx,y-12);ctx.bezierCurveTo(sx-8,y-30+Math.sin(time*.003+i)*5,sx+8,y-42,sx,y-55);ctx.stroke();}}
  ctx.restore();
}

function campDrawRoastScene(ctx,time) {
  campDrawBackdrop(ctx,time);
  campDrawTent(ctx,178,370,.74,time);
  campDrawLantern(ctx,812,356,.72,time);
  campDrawSeatLog(ctx,265,425,260,42,-.10);
  campDrawSeatLog(ctx,700,425,260,42,.10);
  campDrawFire(ctx,time,campGame.fire);
  campDrawMug(ctx,time);
  campDrawMarshmallow(ctx,time);
  if(campGame.handWarm>0){
    const a=campClamp(campGame.handWarm,0,1);ctx.fillStyle=`rgba(255,211,183,${.72*a})`;ctx.beginPath();ctx.ellipse(416,410,40,18,.15,0,Math.PI*2);ctx.fill();ctx.beginPath();ctx.ellipse(544,410,40,18,-.15,0,Math.PI*2);ctx.fill();
  }
}

const smoreOrder=["base","chocolate","marshmallow","top"];
const smoreLabels={base:"bottom cracker",chocolate:"chocolate",marshmallow:"roasted marshmallow",top:"top cracker"};
function campSmoreTrayItems(){
  return [
    {type:"base",x:180,y:450,w:126,h:42},
    {type:"chocolate",x:355,y:450,w:110,h:34},
    {type:"marshmallow",x:545,y:450,w:100,h:48},
    {type:"top",x:760,y:450,w:126,h:42}
  ];
}
function campDrawSmoreIngredient(ctx,type,x,y,w,h,roast=55){
  ctx.save();ctx.translate(x,y);
  if(type==="base"||type==="top"){
    const g=ctx.createLinearGradient(-w/2,-h/2,w/2,h/2);g.addColorStop(0,"#f0d098");g.addColorStop(1,"#c99459");ctx.fillStyle=g;campRoundedRect(ctx,-w/2,-h/2,w,h,8);ctx.fill();ctx.fillStyle="rgba(107,69,33,.26)";for(let i=-2;i<=2;i++)for(let j=-1;j<=1;j++){ctx.beginPath();ctx.arc(i*17,j*10,2,0,Math.PI*2);ctx.fill();}
  } else if(type==="chocolate"){
    ctx.fillStyle="#6d402d";campRoundedRect(ctx,-w/2,-h/2,w,h,6);ctx.fill();ctx.strokeStyle="#8c5a42";ctx.lineWidth=2;for(let i=-1;i<=1;i++){ctx.beginPath();ctx.moveTo(i*w/3,-h/2);ctx.lineTo(i*w/3,h/2);ctx.stroke();}
  } else {
    const c=campRoastColor(roast);const g=ctx.createLinearGradient(-w/2,-h/2,w/2,h/2);g.addColorStop(0,"#fff");g.addColorStop(.3,c.base);g.addColorStop(1,c.edge);ctx.fillStyle=g;campRoundedRect(ctx,-w/2,-h/2,w,h,8);ctx.fill();
  }
  ctx.restore();
}
function campDrawSmoreScene(ctx,time){
  campDrawBackdrop(ctx,time);
  // picnic table foreground
  ctx.fillStyle="#6b4731";ctx.fillRect(0,292,CAMP_W,268);
  const wood=ctx.createLinearGradient(0,292,0,560);wood.addColorStop(0,"rgba(155,105,65,.92)");wood.addColorStop(1,"rgba(91,58,42,.98)");ctx.fillStyle=wood;ctx.fillRect(0,292,CAMP_W,268);
  ctx.strokeStyle="rgba(61,38,28,.35)";ctx.lineWidth=3;for(let y=330;y<560;y+=48){ctx.beginPath();ctx.moveTo(0,y);ctx.lineTo(CAMP_W,y+Math.sin(y)*4);ctx.stroke();}
  ctx.fillStyle="rgba(25,18,18,.18)";ctx.beginPath();ctx.ellipse(480,365,165,44,0,0,Math.PI*2);ctx.fill();
  ctx.fillStyle="#e8edf4";ctx.beginPath();ctx.ellipse(480,350,145,38,0,0,Math.PI*2);ctx.fill();ctx.strokeStyle="#b8c6d9";ctx.lineWidth=5;ctx.stroke();

  // move the s'more title away from the plate and hide it once building starts
  const placedCount = campGame.smore.placed.length;
  if(campGame.smore.complete){
    ctx.fillStyle="rgba(23,38,67,.90)";ctx.font="700 22px Georgia";ctx.textAlign="center";ctx.fillText("S'more complete ♡",480,110);
  } else if(placedCount===0){
    ctx.fillStyle="rgba(11,23,46,.78)";campRoundedRect(ctx,38,316,220,48,18);ctx.fill();
    ctx.fillStyle="#f3f7ff";ctx.font="700 20px Georgia";ctx.textAlign="left";ctx.fillText("Build your s'more",58,346);
    ctx.fillStyle="rgba(243,247,255,.82)";ctx.font="600 13px system-ui";ctx.fillText("Drag ingredients to the plate",58,363);
  }

  const stackX=480,baseY=350;
  campGame.smore.placed.forEach((type,i)=>{
    const dims=type==="chocolate"?[118,25]:type==="marshmallow"?[104,42]:[132,34];
    const yy=baseY-16-i*30;
    const roast=type==="marshmallow"?(campGame.smore.roastSnapshot||55):55;
    campDrawSmoreIngredient(ctx,type,stackX,yy,dims[0],dims[1],roast);
  });

  const tray=campSmoreTrayItems();
  tray.forEach(item=>{
    if(campGame.smore.placed.includes(item.type)) return;
    if(campGame.smore.dragging?.type===item.type) return;
    campDrawSmoreIngredient(ctx,item.type,item.x,item.y,item.w,item.h,campGame.savedMarshmallows[0]?.roast||55);
    ctx.fillStyle="rgba(246,250,255,.82)";ctx.font="700 13px system-ui";ctx.fillText(smoreLabels[item.type],item.x,item.y+42);
  });
  if(campGame.smore.dragging){
    const d=campGame.smore.dragging;campDrawSmoreIngredient(ctx,d.type,campGame.smore.dragX,campGame.smore.dragY,d.w,d.h,campGame.savedMarshmallows[0]?.roast||55);
  }
  for(const p of campCelebration){ctx.save();ctx.translate(p.x,p.y);ctx.rotate(p.rot);ctx.fillStyle=p.color;ctx.fillRect(-4,-7,8,14);ctx.restore();}
}

function campHeatFactor(){
  const dx=campGame.marsh.x-480,dy=campGame.marsh.y-355;
  const d=Math.hypot(dx,dy);
  let heat=campClamp(1-(d-55)/205,0,1)*(campGame.fire/100);
  if(d<86) heat*=1.55;
  return heat;
}
function campUpdate(dt){
  if(campGame.started){
    campGame.fire=campClamp(campGame.fire-dt*.30,10,100);
    campGame.cocoaTemp=campClamp(campGame.cocoaTemp-dt*.055,24,92);
    campGame.firePulse=Math.max(0,campGame.firePulse-dt*1.8);
    campGame.handWarm=Math.max(0,campGame.handWarm-dt*.75);
    if(campGame.scene==="roast"){
      const heat=campHeatFactor();
      if(heat>.03) campGame.roast=campClamp(campGame.roast+heat*dt*8.4,0,100);
    }
  }
  campUpdateParticles(dt);
  campUpdateHud();
}
function campFireLabel(){return campGame.fire>82?"roaring":campGame.fire>60?"cozy":campGame.fire>38?"gentle":"low";}
function campRoastLabel(){return campGame.roast<10?"raw":campGame.roast<32?"warming":campGame.roast<58?"golden":campGame.roast<83?"toasted":"charred";}
function campCocoaLabel(){const t=campGame.cocoaTemp>74?"steaming":campGame.cocoaTemp>55?"warm":campGame.cocoaTemp>38?"cozy":"cool";return `${t} · ${Math.round(campGame.cocoaLevel*100)}%`;}
function campUpdateHud(){
  campUI.fire.textContent=campFireLabel();campUI.roast.textContent=campRoastLabel();campUI.cocoa.textContent=campCocoaLabel();campUI.inventory.textContent=`${campGame.savedMarshmallows.length} marshmallow${campGame.savedMarshmallows.length===1?"":"s"}`;
}
function campDrawFrame(time){
  campCtx.setTransform(campDpr,0,0,campDpr,0,0);
  campCtx.clearRect(0,0,CAMP_W,CAMP_H);
  if(!campGame.started || campGame.scene==="roast") campDrawRoastScene(campCtx,time); else campDrawSmoreScene(campCtx,time);
}
function campLoop(time){
  const dt=Math.min(.05,(time-campLastTime)/1000||.016);campLastTime=time;campUpdate(dt);campDrawFrame(time);campFrameId=requestAnimationFrame(campLoop);
}

function campShowScene(scene){
  campGame.scene=scene;
  campUI.badge.textContent=scene==="roast"?"Roasting by the fire":"S'more station";
  const roastIds=["campAddLogBtn","campStokeBtn","campWarmHandsBtn","campFreshMarshBtn","campTakeMarshBtn","campDrinkCocoaBtn","campRefillCocoaBtn","campReheatCocoaBtn","campSmoreStationBtn","campNudgeFartherBtn","campNudgeCloserBtn"];
  roastIds.forEach(id=>document.getElementById(id).classList.toggle("hidden",scene!=="roast"));
  document.getElementById("campBackToFireBtn").classList.toggle("hidden",scene!=="smore");
  document.getElementById("campPlaceNextBtn").classList.toggle("hidden",scene!=="smore");
  if(scene==="smore") campSetStatus(campGame.savedMarshmallows.length?"Drag the ingredients onto the plate in order: cracker, chocolate, marshmallow, cracker.":"You can set up the crackers and chocolate, but roast and save a marshmallow before adding it.");
  else campSetStatus("Drag the marshmallow toward the flame. Pull it back when it looks just right.");
}
function campStart(){
  campGame.started=true;campUI.menu.classList.add("hidden");campUI.how.classList.add("hidden");campUI.hud.classList.remove("hidden");campUI.controls.classList.remove("hidden");campUI.badge.classList.remove("hidden");campShowScene("roast");campUpdateHud();
}
function campReturnMenu(){campGame.started=false;campUI.menu.classList.remove("hidden");campUI.hud.classList.add("hidden");campUI.controls.classList.add("hidden");campUI.badge.classList.add("hidden");campUI.how.classList.add("hidden");campSetStatus("Press Begin whenever you want to sit by the fire.");}

function campSaveMarshmallow(event){
  if(campGame.roast<24){campSetStatus("It is still mostly raw. Give it a little longer over the fire first.");return;}
  campGame.savedMarshmallows.push({roast:campGame.roast,label:campRoastLabel()});
  campSetStatus(`${campRoastLabel()[0].toUpperCase()+campRoastLabel().slice(1)} marshmallow saved for a s'more.`);campGame.roast=0;campGame.marsh.x=265;campGame.marsh.y=370;campUpdateHud();if(event)floatHeart(event,"☁");
}
function campResetSmore(){campGame.smore.placed=[];campGame.smore.dragging=null;campGame.smore.complete=false;campGame.smore.roastSnapshot=0;}
function campPlaceSmoreLayer(type){
  const expected=smoreOrder[campGame.smore.placed.length];
  if(campGame.smore.complete){campResetSmore();campSetStatus("Fresh plate ready. Start with the bottom cracker again.");return true;}
  if(type!==expected){campSetStatus(`That layer comes later. Next is the ${smoreLabels[expected]}.`);return false;}
  if(type==="marshmallow" && !campGame.savedMarshmallows.length){campSetStatus("No roasted marshmallow saved yet. Go back to the fire and roast one first.");return false;}
  if(type==="marshmallow"){const saved=campGame.savedMarshmallows.shift();campGame.smore.roastSnapshot=saved.roast;}
  campGame.smore.placed.push(type);
  if(campGame.smore.placed.length===4){campGame.smore.complete=true;campGame.smoresMade++;campSetStatus(`S'more #${campGame.smoresMade} assembled by hand ♡`);for(let i=0;i<34;i++)campCelebration.push({x:480,y:260,vx:(Math.random()-.5)*170,vy:-70-Math.random()*100,life:1,rot:0,spin:(Math.random()-.5)*8,color:["#ffd680","#d4e4ff","#f2bcd1","#fff4c2"][i%4]});}
  else campSetStatus(`${smoreLabels[type][0].toUpperCase()+smoreLabels[type].slice(1)} placed. Next: ${smoreLabels[smoreOrder[campGame.smore.placed.length]]}.`);
  campUpdateHud();return true;
}

campCanvas.addEventListener("pointerdown",event=>{
  if(!campGame.started)return;
  const p=campPointerPosition(event);campGame.pointer=p;
  if(campGame.scene==="roast"){
    if(Math.hypot(p.x-campGame.marsh.x,p.y-campGame.marsh.y)<55){campGame.marsh.dragging=true;campCanvas.setPointerCapture?.(event.pointerId);event.preventDefault();}
  } else {
    const items=campSmoreTrayItems();
    for(const item of items){
      if(campGame.smore.placed.includes(item.type))continue;
      if(Math.abs(p.x-item.x)<=item.w/2+10&&Math.abs(p.y-item.y)<=item.h/2+12){campGame.smore.dragging={...item};campGame.smore.dragX=p.x;campGame.smore.dragY=p.y;campCanvas.setPointerCapture?.(event.pointerId);event.preventDefault();break;}
    }
  }
});
campCanvas.addEventListener("pointermove",event=>{
  if(!campGame.started)return;const p=campPointerPosition(event);campGame.pointer=p;
  if(campGame.scene==="roast"&&campGame.marsh.dragging){campGame.marsh.x=campClamp(p.x,120,745);campGame.marsh.y=campClamp(p.y,250,450);event.preventDefault();}
  if(campGame.scene==="smore"&&campGame.smore.dragging){campGame.smore.dragX=p.x;campGame.smore.dragY=p.y;event.preventDefault();}
});
function campReleasePointer(event){
  if(campGame.marsh.dragging){campGame.marsh.dragging=false;}
  if(campGame.smore.dragging){const d=campGame.smore.dragging;const onPlate=Math.hypot(campGame.smore.dragX-480,(campGame.smore.dragY-350)*1.8)<165;if(onPlate)campPlaceSmoreLayer(d.type);campGame.smore.dragging=null;}
  if(event&&campCanvas.hasPointerCapture?.(event.pointerId))campCanvas.releasePointerCapture(event.pointerId);
}
campCanvas.addEventListener("pointerup",campReleasePointer);campCanvas.addEventListener("pointercancel",campReleasePointer);
campCanvas.addEventListener("keydown",event=>{
  if(!campGame.started||campGame.scene!=="roast")return;const step=event.shiftKey?18:9;
  if(event.key==="ArrowLeft")campGame.marsh.x-=step;else if(event.key==="ArrowRight")campGame.marsh.x+=step;else if(event.key==="ArrowUp")campGame.marsh.y-=step;else if(event.key==="ArrowDown")campGame.marsh.y+=step;else return;
  campGame.marsh.x=campClamp(campGame.marsh.x,120,745);campGame.marsh.y=campClamp(campGame.marsh.y,250,450);event.preventDefault();
});

document.getElementById("campBeginBtn").addEventListener("click",campStart);
document.getElementById("campHowBtn").addEventListener("click",()=>campUI.how.classList.remove("hidden"));
document.getElementById("campHowCloseBtn").addEventListener("click",()=>campUI.how.classList.add("hidden"));
document.getElementById("campMenuBtn").addEventListener("click",campReturnMenu);
document.getElementById("campAddLogBtn").addEventListener("click",event=>{campGame.fire=campClamp(campGame.fire+18,0,100);campGame.firePulse=.7;campSetStatus("A fresh log catches and the campfire brightens.");floatHeart(event,"🪵");});
document.getElementById("campStokeBtn").addEventListener("click",event=>{campGame.fire=campClamp(campGame.fire+8,0,100);campGame.firePulse=1;campSetStatus("The embers glow brighter after a gentle stoke.");floatHeart(event,"🔥");});
document.getElementById("campWarmHandsBtn").addEventListener("click",event=>{campGame.handWarm=1;campSetStatus("Hands warmed. Nothing else is required for a minute.");floatHeart(event,"♡");});
document.getElementById("campFreshMarshBtn").addEventListener("click",event=>{campGame.roast=0;campGame.marsh.x=265;campGame.marsh.y=370;campSetStatus("Fresh marshmallow on the stick. Keep it a little away from the flame at first.");floatHeart(event,"☁");});
document.getElementById("campTakeMarshBtn").addEventListener("click",campSaveMarshmallow);
document.getElementById("campDrinkCocoaBtn").addEventListener("click",event=>{if(campGame.cocoaLevel<=.05){campSetStatus("The mug is empty. Refill time.");return;}campGame.cocoaLevel=campClamp(campGame.cocoaLevel-.14,0,1);campGame.cocoaTemp=campClamp(campGame.cocoaTemp-3,24,92);campSetStatus(randomFrom(COCOA_LINES));floatHeart(event,"☕");});
document.getElementById("campRefillCocoaBtn").addEventListener("click",event=>{campGame.cocoaLevel=1;campGame.cocoaTemp=84;campSetStatus("Hot choco refilled to the rim. Fresh steam included.");floatHeart(event,"☕");});
document.getElementById("campReheatCocoaBtn").addEventListener("click",event=>{campGame.cocoaTemp=campClamp(campGame.cocoaTemp+16,24,92);campSetStatus("The mug warms beside the fire again.");floatHeart(event,"♨");});
document.getElementById("campSmoreStationBtn").addEventListener("click",()=>{campShowScene("smore");});
document.getElementById("campBackToFireBtn").addEventListener("click",()=>campShowScene("roast"));
document.getElementById("campPlaceNextBtn").addEventListener("click",()=>{if(campGame.smore.complete){campResetSmore();campSetStatus("Fresh plate ready. Start with the bottom cracker.");return;}campPlaceSmoreLayer(smoreOrder[campGame.smore.placed.length]);});
document.getElementById("campNudgeCloserBtn").addEventListener("click",()=>{campGame.marsh.x=campClamp(campGame.marsh.x+34,120,745);campGame.marsh.y=campClamp(campGame.marsh.y-6,250,450);campSetStatus("Moved a little closer to the heat.");});
document.getElementById("campNudgeFartherBtn").addEventListener("click",()=>{campGame.marsh.x=campClamp(campGame.marsh.x-34,120,745);campGame.marsh.y=campClamp(campGame.marsh.y+6,250,450);campSetStatus("Pulled back from the flame.");});
document.getElementById("companyBtn").addEventListener("click",()=>{companyIndex=(companyIndex+1)%COMPANY_MESSAGES.length;document.getElementById("companyMessage").textContent=COMPANY_MESSAGES[companyIndex];});

resizeCampfireCanvas();
campUpdateHud();
if (campFrameId) cancelAnimationFrame(campFrameId);
campLastTime=performance.now();
campFrameId=requestAnimationFrame(campLoop);


// ---------- Playlist ----------
function renderPlaylist() {
  playlistCount.textContent = `${PLAYLIST.length} song${PLAYLIST.length === 1 ? "" : "s"}`;
  playlistEl.innerHTML = PLAYLIST.map((track, index) => `
    <button class="song-row ${index === currentTrack ? "active" : ""}" type="button" data-track="${index}">
      <div class="song-cover">
        <span>♫</span>
        <img src="${track.cover}" alt="" loading="lazy" />
      </div>
      <div class="song-info">
        <strong>${track.title}</strong>
        <small>${track.artist}</small>
      </div>
      <span class="song-number">${String(index + 1).padStart(2, "0")}</span>
    </button>
  `).join("");

  playlistEl.querySelectorAll("img").forEach(img => {
    img.addEventListener("error", () => { img.style.display = "none"; }, { once: true });
  });

  playlistEl.querySelectorAll("[data-track]").forEach(row => {
    row.addEventListener("click", () => {
      loadTrack(Number(row.dataset.track), true);
    });
  });
}

function loadTrack(index, shouldPlay = false) {
  if (!PLAYLIST.length) return;

  currentTrack = (index + PLAYLIST.length) % PLAYLIST.length;
  const track = PLAYLIST[currentTrack];

  audio.src = track.src;
  audio.load();

  currentTitle.textContent = track.title;
  currentArtist.textContent = track.artist;
  miniTitle.textContent = track.title;
  miniArtist.textContent = track.artist;
  mainCover.src = track.cover;
  miniCover.src = track.cover;
  mainCover.style.display = "block";
  miniCover.style.display = "block";
  mainCoverFallback.style.display = "grid";
  miniCoverFallback.style.display = "grid";
  currentTimeEl.textContent = "0:00";
  durationEl.textContent = "0:00";
  seekBar.value = 0;
  miniPlayer.classList.remove("hidden");

  updatePlaylistActive();
  updatePlayerButtons();

  if (shouldPlay) playAudio();
}

mainCover.addEventListener("error", () => { mainCover.style.display = "none"; });
miniCover.addEventListener("error", () => { miniCover.style.display = "none"; });

function playAudio() {
  if (!audio.src) loadTrack(currentTrack, false);

  const promise = audio.play();
  if (promise && typeof promise.then === "function") {
    promise.then(() => {
      autoplayBlocked = false;
      autoplayPrompt.classList.add("hidden");
      updatePlayerButtons();
    }).catch(error => {
      autoplayBlocked = true;
      autoplayPrompt.classList.remove("hidden");
      updatePlayerButtons();
      console.info("Autoplay was blocked or the audio file is missing:", error.message);
    });
  }
}

function pauseAudio() {
  audio.pause();
  updatePlayerButtons();
}

function togglePlay() {
  if (audio.paused) playAudio();
  else pauseAudio();
}

function getNextIndex(direction = 1) {
  if (shuffleOn && PLAYLIST.length > 1) {
    let randomIndex = currentTrack;
    while (randomIndex === currentTrack) {
      randomIndex = Math.floor(Math.random() * PLAYLIST.length);
    }
    return randomIndex;
  }
  return (currentTrack + direction + PLAYLIST.length) % PLAYLIST.length;
}

function nextTrack() { loadTrack(getNextIndex(1), true); }
function previousTrack() {
  if (audio.currentTime > 4) {
    audio.currentTime = 0;
    return;
  }
  loadTrack(getNextIndex(-1), true);
}

function updatePlaylistActive() {
  playlistEl.querySelectorAll(".song-row").forEach(row => {
    row.classList.toggle("active", Number(row.dataset.track) === currentTrack);
  });
}

function updatePlayerButtons() {
  const playing = !audio.paused;
  playBtn.textContent = playing ? "❚❚" : "▶";
  miniState.textContent = playing ? "❚❚" : "▶";
  shuffleBtn.classList.toggle("active", shuffleOn);
  repeatBtn.classList.toggle("active", repeatOn);
  shuffleBadge.classList.toggle("on", shuffleOn);
  shuffleBadge.textContent = shuffleOn ? "shuffle on" : "shuffle off";
}

function formatTime(seconds) {
  if (!Number.isFinite(seconds)) return "0:00";
  const minutes = Math.floor(seconds / 60);
  const secs = Math.floor(seconds % 60).toString().padStart(2, "0");
  return `${minutes}:${secs}`;
}

playBtn.addEventListener("click", togglePlay);
prevBtn.addEventListener("click", previousTrack);
nextBtn.addEventListener("click", nextTrack);

shuffleBtn.addEventListener("click", () => {
  shuffleOn = !shuffleOn;
  updatePlayerButtons();
  toast(shuffleOn ? "Shuffle is on" : "Shuffle is off", shuffleOn ? "The next track will be random." : "Back to playlist order.");
});

repeatBtn.addEventListener("click", () => {
  repeatOn = !repeatOn;
  updatePlayerButtons();
  toast(repeatOn ? "Repeat is on" : "Repeat is off", repeatOn ? "This song will stay with you." : "The playlist will keep moving.");
});

volumeBar.addEventListener("input", () => {
  audio.volume = Number(volumeBar.value);
});

seekBar.addEventListener("input", () => {
  isSeeking = true;
  if (Number.isFinite(audio.duration)) {
    const preview = (Number(seekBar.value) / 100) * audio.duration;
    currentTimeEl.textContent = formatTime(preview);
  }
});

seekBar.addEventListener("change", () => {
  if (Number.isFinite(audio.duration)) {
    audio.currentTime = (Number(seekBar.value) / 100) * audio.duration;
  }
  isSeeking = false;
});

audio.addEventListener("loadedmetadata", () => {
  durationEl.textContent = formatTime(audio.duration);
});

audio.addEventListener("timeupdate", () => {
  if (!isSeeking && Number.isFinite(audio.duration) && audio.duration > 0) {
    seekBar.value = (audio.currentTime / audio.duration) * 100;
    currentTimeEl.textContent = formatTime(audio.currentTime);
  }
});

audio.addEventListener("play", updatePlayerButtons);
audio.addEventListener("pause", updatePlayerButtons);
audio.addEventListener("ended", () => {
  if (repeatOn) {
    audio.currentTime = 0;
    playAudio();
  } else {
    nextTrack();
  }
});

audio.addEventListener("error", () => {
  const track = PLAYLIST[currentTrack];
  toast("Song file not found", `Add ${track?.src || "the MP3 file"} to the website folder.`);
  updatePlayerButtons();
});

miniPlayer.addEventListener("click", () => switchTab("music"));

function attemptAutoplay() {
  if (!PLAYLIST.length) return;
  loadTrack(0, false);
  audio.volume = Number(volumeBar.value);
  playAudio();
}

function firstInteractionResume() {
  if (autoplayBlocked && audio.paused) {
    playAudio();
  }
}

document.addEventListener("pointerdown", firstInteractionResume, { once: true, capture: true });
document.addEventListener("keydown", firstInteractionResume, { once: true, capture: true });

document.getElementById("keepLetterBtn").addEventListener("click", event => {
  floatHeart(event, "♡");
  toast("Saved where it already belongs", "This note will still be here the next time you open the site.");
});

// ---------- Start ----------
renderLetters();
renderMemories();
buildConstellation();
makeWindowSnow();
updateOpenWhenPreview(OPEN_WHEN_NOTES[0]);
fillMessageGlobe(OPEN_WHEN_NOTES[0]);
renderPlaylist();
attemptAutoplay();


// Runtime health marker used for verification.
document.documentElement.dataset.appReady = "true";
