/* Sample dictations — 100% original matter, AI voice narration.
   Har dictation do awaazon me hai: female (Mahila) aur male (Purush).
   baseWpm = us audio ki asli measured speed (words / duration).
   Audio seedha ~90 WPM par record ki gayi hai (koi slow-down processing nahi,
   isliye awaaz saaf hai). Speed selector playbackRate = targetWpm / baseWpm. */
window.DICTATIONS = [
  {
    id: "court-en-01",
    title: "Court Matter — Order Set Aside (English)",
    category: "English Dictation",
    exam: "High Court / SSC",
    language: "en",
    voices: {
      female: { audio: "audio/dictation-court-en-female.mp3", baseWpm: 90, durationSec: 118 },
      male: { audio: "audio/dictation-court-en-male.mp3", baseWpm: 92, durationSec: 116 }
    },
    text: "The learned counsel appearing for the petitioner submitted before this Court that the impugned order was passed without affording a reasonable opportunity of hearing to his client. It was further argued that the authority concerned failed to consider the documents placed on record and recorded findings which are contrary to the evidence available. The respondent, on the other hand, contended that due procedure was followed at every stage and that the petitioner was given sufficient time to present his case. Having heard the submissions of both sides and having perused the material on record, this Court is of the opinion that the matter requires fresh consideration. The impugned order is therefore set aside and the case is remanded back to the authority for a decision afresh, after giving both parties an opportunity to be heard. The authority shall complete this exercise within a period of eight weeks from the date of receipt of a certified copy of this order. It is made clear that this Court has not expressed any opinion on the merits of the case."
  },
  {
    id: "office-en-01",
    title: "Office Circular — Training Programme (English)",
    category: "English Dictation",
    exam: "SSC Stenographer",
    language: "en",
    voices: {
      female: { audio: "audio/dictation-office-en-female.mp3", baseWpm: 89, durationSec: 111 },
      male: { audio: "audio/dictation-office-en-male.mp3", baseWpm: 88, durationSec: 112 }
    },
    text: "All officers and staff members of this department are hereby informed that a training programme on digital record management will be organised in the conference hall on the fifteenth of next month. The programme will begin at ten in the morning and will continue till four in the evening, with a short break for lunch in between. Every section is requested to nominate at least two officials who are presently handling files and registers in their respective branches. The names of the nominated officials, along with their designation and contact number, should reach the administration section latest by Friday evening. Participants are advised to bring their office identity cards and a notebook for taking down important points during the sessions. Certificates will be issued to all those who attend the full programme. It may be noted that attendance is compulsory for the nominated officials, and no leave will be sanctioned on that day except in cases of genuine emergency approved by the competent authority."
  },
  {
    id: "hindi-01",
    title: "शिक्षा का महत्व (Hindi Dictation)",
    category: "Hindi Dictation",
    exam: "SSC / Court Hindi Steno",
    language: "hi",
    voices: {
      female: { audio: "audio/dictation-hindi-female.mp3", baseWpm: 87, durationSec: 104 },
      male: { audio: "audio/dictation-hindi-male.mp3", baseWpm: 93, durationSec: 98 }
    },
    text: "शिक्षा किसी भी समाज की प्रगति की सबसे मजबूत नींव होती है। जब किसी गाँव में एक अच्छा विद्यालय खुलता है, तो वहाँ के बच्चों का भविष्य बदलने लगता है। पुस्तकें हमें केवल परीक्षा में सफल होना नहीं सिखातीं, बल्कि जीवन में सही निर्णय लेना भी सिखाती हैं। आज के समय में तकनीक ने पढ़ाई को बहुत आसान बना दिया है। अब विद्यार्थी घर बैठे ही देश भर के अच्छे शिक्षकों से पढ़ सकते हैं। फिर भी, केवल साधन होना ही पर्याप्त नहीं है; नियमित अभ्यास और अनुशासन ही सफलता की असली कुंजी है। जो विद्यार्थी प्रतिदिन थोड़ा-थोड़ा पढ़ता है, वह अंत में उस विद्यार्थी से आगे निकल जाता है जो केवल परीक्षा के समय जागता है। इसलिए हमें चाहिए कि हम समय का सम्मान करें, अपने लक्ष्य को स्पष्ट रखें और हर दिन एक छोटा कदम आगे बढ़ाएँ। यही आदत धीरे-धीरे बड़े परिणाम लाती है और जीवन को सफल बनाती है।"
  }
];
