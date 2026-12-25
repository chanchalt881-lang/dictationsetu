/* Dictation sets — 40 original dictations (30 practice + 10 exam-pattern lambe) ke original groups.
   Koi book/series naam ya bahari content nahi; sirf language, category
   aur lambai ke aadhar par practice sets bane hain. */
(function (global) {
  "use strict";

  var SETS = [
    {
      id: "exam-800",
      name: "Exam Pattern Set — 800 Shabd (SSC Grade D)",
      short: "800",
      languageLabel: "English + Hindi",
      description: "80 WPM x 10 minute = 800 shabd. SSC Grade D, AIIMS aur DSSSB pattern ki poori lambi dictations.",
      criteria: { ids: ["exam800-court-en-01", "exam800-office-en-01", "exam800-general-en-01", "exam800-general-hi-01"] }
    },
    {
      id: "exam-1000",
      name: "Grade C Set — 1000 Shabd",
      short: "1000",
      languageLabel: "English + Hindi",
      description: "100 WPM x 10 minute = 1000 shabd. SSC Grade C aur AIIMS Personal Assistant pattern.",
      criteria: { ids: ["exam1000-office-en-01", "exam1000-general-hi-01"] }
    },
    {
      id: "exam-500",
      name: "Court Set — 500 Shabd (Delhi HC Pattern)",
      short: "500",
      languageLabel: "English",
      description: "Delhi High Court PA (500 shabd) aur SPA (550 shabd) pattern ki legal dictations.",
      criteria: { ids: ["exam500-court-en-01", "exam550-court-en-01"] }
    },
    {
      id: "exam-400",
      name: "400 Shabd Set (Allahabad/DSSSB Pattern)",
      short: "400",
      languageLabel: "English + Hindi",
      description: "80 WPM x 5 minute = 400 shabd. Allahabad HC Hindi aur DSSSB Grade D pattern.",
      criteria: { ids: ["exam400-court-hi-01", "exam400-office-en-01"] }
    },
    {
      id: "free",
      name: "Free Practice Set",
      short: "FREE",
      languageLabel: "English + Hindi",
      description: "Launch ke baad roz 2 free dictation (150–400 shabd) + ek 800-shabd trial. Abhi preview me saari 40 khuli hain.",
      criteria: {}
    },
    {
      id: "court",
      name: "Court Matter Set",
      short: "CRT",
      languageLabel: "English + Hindi",
      description: "Judgment, order aur legal bhasha wali dictations ek saath.",
      criteria: { category: "Court / Legal" }
    },
    {
      id: "office",
      name: "Office Matter Set",
      short: "OFF",
      languageLabel: "English + Hindi",
      description: "Circular, notice, order aur daftar ki roz-marra bhasha.",
      criteria: { category: "Office / Administrative" }
    },
    {
      id: "general",
      name: "General Matter Set",
      short: "GEN",
      languageLabel: "English + Hindi",
      description: "Samanya vishayon par saaf aur santulit dictation practice.",
      criteria: { category: "General" }
    },
    {
      id: "english",
      name: "English Dictation Set",
      short: "ENG",
      languageLabel: "English",
      description: "English shorthand aur transcription ke liye poora set.",
      criteria: { language: "en" }
    },
    {
      id: "hindi",
      name: "Hindi Dictation Set",
      short: "हिं",
      languageLabel: "Hindi",
      description: "Hindi shorthand ke liye court, office aur general matter.",
      criteria: { language: "hi" }
    },
    {
      id: "long",
      name: "Lambe Dictation Set",
      short: "400+",
      languageLabel: "English + Hindi",
      description: "400 se zyada shabdon wale dictations — exam stamina ke liye.",
      criteria: { minWords: 400 }
    },
    {
      id: "speed-builder",
      name: "Speed Builder Set",
      short: "SPD",
      languageLabel: "English + Hindi",
      description: "180 shabdon tak ke chhote dictations — roz speed drill ke liye.",
      criteria: { maxWords: 180 }
    },
    {
      id: "english-court",
      name: "English Court Set",
      short: "E-C",
      languageLabel: "English",
      description: "English legal matter ki focused practice.",
      criteria: { language: "en", category: "Court / Legal" }
    },
    {
      id: "english-office",
      name: "English Office Set",
      short: "E-O",
      languageLabel: "English",
      description: "English circular, notice aur office order matter.",
      criteria: { language: "en", category: "Office / Administrative" }
    },
    {
      id: "english-general",
      name: "English General Set",
      short: "E-G",
      languageLabel: "English",
      description: "English general topics par speed aur accuracy practice.",
      criteria: { language: "en", category: "General" }
    },
    {
      id: "english-long",
      name: "English Lambe Dictation",
      short: "E-L",
      languageLabel: "English",
      description: "Lambi English dictations se exam jaisi stamina banao.",
      criteria: { language: "en", minWords: 400 }
    },
    {
      id: "hindi-court",
      name: "Hindi Court Set",
      short: "ह-C",
      languageLabel: "Hindi",
      description: "Hindi nyayalaya bhasha aur aadesh-style matter.",
      criteria: { language: "hi", category: "Court / Legal" }
    },
    {
      id: "hindi-office",
      name: "Hindi Office Set",
      short: "ह-O",
      languageLabel: "Hindi",
      description: "Hindi paripatra, baithak aur karyalaya aadesh matter.",
      criteria: { language: "hi", category: "Office / Administrative" }
    },
    {
      id: "hindi-general",
      name: "Hindi General Set",
      short: "ह-G",
      languageLabel: "Hindi",
      description: "Hindi samanya vishayon par roz ki dictation practice.",
      criteria: { language: "hi", category: "General" }
    },
    {
      id: "hindi-long",
      name: "Hindi Lambe Dictation",
      short: "ह-L",
      languageLabel: "Hindi",
      description: "Lambi Hindi dictations se dhyaan aur stamina badhao.",
      criteria: { language: "hi", minWords: 400 }
    }
  ];

  function wordCount(dictation) {
    if (!dictation || !dictation.text) return 0;
    if (global.StenoChecker && global.StenoChecker.tokenize) {
      return global.StenoChecker.tokenize(dictation.text).length;
    }
    return dictation.text.trim().split(/\s+/).filter(Boolean).length;
  }

  function get(id) {
    for (var i = 0; i < SETS.length; i++) {
      if (SETS[i].id === id) return SETS[i];
    }
    return null;
  }

  function matches(set, dictation) {
    if (!set || !dictation) return false;
    var c = set.criteria || {};
    if (c.ids && c.ids.indexOf(dictation.id) === -1) return false;
    if (c.language && dictation.language !== c.language) return false;
    if (c.category && dictation.category !== c.category) return false;
    var words = wordCount(dictation);
    if (c.minWords && words < c.minWords) return false;
    if (c.maxWords && words > c.maxWords) return false;
    return true;
  }

  function filter(dictations, setId) {
    var set = get(setId);
    if (!set) return (dictations || []).slice();
    return (dictations || []).filter(function (d) { return matches(set, d); });
  }

  function count(dictations, setId) {
    return filter(dictations, setId).length;
  }

  var api = {
    all: SETS,
    get: get,
    matches: matches,
    filter: filter,
    count: count,
    wordCount: wordCount
  };

  if (typeof module !== "undefined" && module.exports) module.exports = api;
  global.DictationSets = api;
})(typeof window !== "undefined" ? window : globalThis);
