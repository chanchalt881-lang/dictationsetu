/* Dictations — 100% original matter, AI voice narration.
   Har dictation do awaazon me hai: female (Mahila) aur male (Purush).
   baseWpm = us audio ki asli measured speed (words / duration).
   Audio seedha ~90 WPM par record ki gayi hai (koi slow-down processing nahi,
   isliye awaaz saaf hai). Speed selector playbackRate = targetWpm / baseWpm.
   Kul 40 dictations: 30 practice (16 English + 14 Hindi) + 10 exam-pattern
   lambe (800/1000/500/400 shabd, SSC/Delhi HC/Allahabad/DSSSB/AIIMS pattern). */
window.DICTATIONS = [
  {
    "id": "court-en-01",
    "title": "Court Matter — Order Set Aside (English)",
    "category": "Court / Legal",
    "exam": "High Court / SSC",
    "language": "en",
    "wordCount": 177,
    "voices": {
      "female": {
        "audio": "audio/dictation-court-en-female.mp3",
        "baseWpm": 90,
        "durationSec": 118
      },
      "male": {
        "audio": "audio/dictation-court-en-male.mp3",
        "baseWpm": 92,
        "durationSec": 116
      }
    },
    "text": "The learned counsel appearing for the petitioner submitted before this Court that the impugned order was passed without affording a reasonable opportunity of hearing to his client. It was further argued that the authority concerned failed to consider the documents placed on record and recorded findings which are contrary to the evidence available. The respondent, on the other hand, contended that due procedure was followed at every stage and that the petitioner was given sufficient time to present his case. Having heard the submissions of both sides and having perused the material on record, this Court is of the opinion that the matter requires fresh consideration. The impugned order is therefore set aside and the case is remanded back to the authority for a decision afresh, after giving both parties an opportunity to be heard. The authority shall complete this exercise within a period of eight weeks from the date of receipt of a certified copy of this order. It is made clear that this Court has not expressed any opinion on the merits of the case."
  },
  {
    "id": "office-en-01",
    "title": "Office Circular — Training Programme (English)",
    "category": "Office / Administrative",
    "exam": "SSC Stenographer",
    "language": "en",
    "wordCount": 164,
    "voices": {
      "female": {
        "audio": "audio/dictation-office-en-female.mp3",
        "baseWpm": 89,
        "durationSec": 111
      },
      "male": {
        "audio": "audio/dictation-office-en-male.mp3",
        "baseWpm": 88,
        "durationSec": 112
      }
    },
    "text": "All officers and staff members of this department are hereby informed that a training programme on digital record management will be organised in the conference hall on the fifteenth of next month. The programme will begin at ten in the morning and will continue till four in the evening, with a short break for lunch in between. Every section is requested to nominate at least two officials who are presently handling files and registers in their respective branches. The names of the nominated officials, along with their designation and contact number, should reach the administration section latest by Friday evening. Participants are advised to bring their office identity cards and a notebook for taking down important points during the sessions. Certificates will be issued to all those who attend the full programme. It may be noted that attendance is compulsory for the nominated officials, and no leave will be sanctioned on that day except in cases of genuine emergency approved by the competent authority."
  },
  {
    "id": "hindi-01",
    "title": "शिक्षा का महत्व (Hindi Dictation)",
    "category": "General",
    "exam": "SSC / Court Hindi Steno",
    "language": "hi",
    "wordCount": 152,
    "voices": {
      "female": {
        "audio": "audio/dictation-hindi-female.mp3",
        "baseWpm": 87,
        "durationSec": 104
      },
      "male": {
        "audio": "audio/dictation-hindi-male.mp3",
        "baseWpm": 93,
        "durationSec": 98
      }
    },
    "text": "शिक्षा किसी भी समाज की प्रगति की सबसे मजबूत नींव होती है। जब किसी गाँव में एक अच्छा विद्यालय खुलता है, तो वहाँ के बच्चों का भविष्य बदलने लगता है। पुस्तकें हमें केवल परीक्षा में सफल होना नहीं सिखातीं, बल्कि जीवन में सही निर्णय लेना भी सिखाती हैं। आज के समय में तकनीक ने पढ़ाई को बहुत आसान बना दिया है। अब विद्यार्थी घर बैठे ही देश भर के अच्छे शिक्षकों से पढ़ सकते हैं। फिर भी, केवल साधन होना ही पर्याप्त नहीं है; नियमित अभ्यास और अनुशासन ही सफलता की असली कुंजी है। जो विद्यार्थी प्रतिदिन थोड़ा-थोड़ा पढ़ता है, वह अंत में उस विद्यार्थी से आगे निकल जाता है जो केवल परीक्षा के समय जागता है। इसलिए हमें चाहिए कि हम समय का सम्मान करें, अपने लक्ष्य को स्पष्ट रखें और हर दिन एक छोटा कदम आगे बढ़ाएँ। यही आदत धीरे-धीरे बड़े परिणाम लाती है और जीवन को सफल बनाती है।"
  },
  {
    "id": "court-en-02",
    "title": "Court Matter — Bail Application (English)",
    "category": "Court / Legal",
    "exam": "High Court / SSC",
    "language": "en",
    "wordCount": 185,
    "voices": {
      "female": {
        "audio": "audio/court-en-02-female.mp3",
        "baseWpm": 89,
        "durationSec": 125
      },
      "male": {
        "audio": "audio/court-en-02-male.mp3",
        "baseWpm": 92,
        "durationSec": 121
      }
    },
    "text": "The learned counsel for the applicant submitted that his client has been in custody for more than four months and that the investigation in the case is now complete. It was argued that the applicant has no previous criminal record, that he is the sole earning member of his family, and that there is no likelihood of his absconding or tampering with the evidence. The learned public prosecutor opposed the application and contended that the offence alleged is serious in nature and that some material witnesses are yet to be examined. Having considered the rival submissions, the nature of the allegations, and the period of custody already undergone, this Court is inclined to grant bail to the applicant. He shall be released on furnishing a personal bond with two sureties to the satisfaction of the trial court. The applicant shall appear before the trial court on every date of hearing, shall not leave the district without prior permission, and shall not contact any witness in the case. In case of breach of any condition, the prosecution shall be at liberty to seek cancellation of bail."
  },
  {
    "id": "court-en-03",
    "title": "Court Matter — Civil Suit and Property Dispute (English)",
    "category": "Court / Legal",
    "exam": "High Court / SSC",
    "language": "en",
    "wordCount": 183,
    "voices": {
      "female": {
        "audio": "audio/court-en-03-female.mp3",
        "baseWpm": 88,
        "durationSec": 125
      },
      "male": {
        "audio": "audio/court-en-03-male.mp3",
        "baseWpm": 87,
        "durationSec": 126
      }
    },
    "text": "The plaintiff has filed the present suit seeking a declaration that he is the lawful owner of the suit property and a permanent injunction restraining the defendants from interfering with his possession. It is pleaded that the property was purchased by his father through a registered sale deed and that the family has remained in continuous possession ever since. The defendants, in their written statement, denied the claim and asserted that the property had been partitioned many years ago and that their share was wrongly recorded in the revenue records. Issues were framed and both parties led oral as well as documentary evidence in support of their respective cases. On a careful examination of the sale deed, the revenue entries, and the testimony of the witnesses, this Court finds that the plaintiff has proved his title and possession over the suit property. The defendants have failed to produce any reliable document showing partition or transfer in their favour. The suit is therefore decreed as prayed for, and the defendants are restrained from disturbing the possession of the plaintiff except in accordance with law."
  },
  {
    "id": "court-en-04",
    "title": "Court Matter — Service Matter and Promotion (English)",
    "category": "Court / Legal",
    "exam": "High Court / SSC",
    "language": "en",
    "wordCount": 177,
    "voices": {
      "female": {
        "audio": "audio/court-en-04-female.mp3",
        "baseWpm": 90,
        "durationSec": 118
      },
      "male": {
        "audio": "audio/court-en-04-male.mp3",
        "baseWpm": 90,
        "durationSec": 119
      }
    },
    "text": "The petitioner, who is working as a senior assistant in the department, has approached this Court against the order by which his claim for promotion was rejected. Learned counsel submitted that the petitioner fulfilled all the conditions prescribed in the service rules, that his annual confidential reports were consistently good, and that juniors to him were promoted while his case was overlooked without any reason. The respondents contended that the departmental promotion committee had considered the record of all eligible employees and found the petitioner unsuitable on the basis of an adverse entry. It was, however, admitted that the adverse entry was never communicated to the petitioner and that he was given no opportunity to represent against it. Such a course is clearly contrary to the principles of natural justice and the settled law on the subject. The impugned order is accordingly quashed. The respondents are directed to reconsider the case of the petitioner for promotion from the date his juniors were promoted, ignoring the uncommunicated adverse entry, and to pass a reasoned order within three months."
  },
  {
    "id": "court-en-05",
    "title": "Court Matter — Criminal Appeal Against Conviction (English)",
    "category": "Court / Legal",
    "exam": "High Court / SSC",
    "language": "en",
    "wordCount": 182,
    "voices": {
      "female": {
        "audio": "audio/court-en-05-female.mp3",
        "baseWpm": 89,
        "durationSec": 123
      },
      "male": {
        "audio": "audio/court-en-05-male.mp3",
        "baseWpm": 91,
        "durationSec": 121
      }
    },
    "text": "This appeal is directed against the judgment of the trial court by which the appellant was convicted for the offence of theft and sentenced to undergo rigorous imprisonment for a period of two years. Learned counsel for the appellant argued that the prosecution case rests entirely on the testimony of a single witness whose statement suffers from material contradictions. It was further submitted that the alleged recovery was not proved in accordance with law and that no independent witness was examined despite availability. The learned counsel for the State supported the conviction and contended that minor discrepancies in the evidence should not be given undue importance. This Court has carefully gone through the entire evidence on record. The sole eyewitness changed his version on material particulars, and the recovery memo does not bear the signature of any independent witness. In a criminal case, the prosecution must prove its case beyond reasonable doubt, and the benefit of doubt must go to the accused. The appeal is therefore allowed, the conviction and sentence are set aside, and the appellant is acquitted of the charge."
  },
  {
    "id": "court-en-06",
    "title": "Court Matter — Writ Petition on Public Land (English)",
    "category": "Court / Legal",
    "exam": "High Court / SSC",
    "language": "en",
    "wordCount": 427,
    "voices": {
      "female": {
        "audio": "audio/court-en-06-female.mp3",
        "baseWpm": 87,
        "durationSec": 294
      },
      "male": {
        "audio": "audio/court-en-06-male.mp3",
        "baseWpm": 87,
        "durationSec": 293
      }
    },
    "text": "The present writ petition has been filed by the residents of a village seeking directions to the authorities to remove encroachments from the common land situated near the village pond. It is stated in the petition that the land in question was reserved for public purposes, that it was used by the villagers for grazing cattle and for holding community functions, and that over the past few years certain persons have raised unauthorised constructions upon it. The petitioners submitted representations to the district administration on several occasions, but no effective action was taken, which compelled them to approach this Court. Learned counsel for the petitioners argued that public land belongs to the community as a whole and that no individual can be permitted to occupy it for private benefit. He further submitted that the pond, which is an important source of water for the village, is also being polluted because of the encroachments around it. The learned counsel appearing for the State fairly admitted that, as per the revenue record, the land is shown as common land of the village. He, however, sought time to verify the extent of encroachment and to take action in accordance with law after giving notice to the persons concerned. Some of the private respondents contended that they have been in possession for a long time and that their houses should not be demolished without following due procedure. Having heard learned counsel for the parties and having perused the revenue record placed before this Court, we are of the opinion that encroachments on public land cannot be allowed to continue indefinitely. At the same time, no person can be dispossessed without being given an opportunity of hearing and without following the procedure prescribed by law. The district administration is therefore directed to conduct a proper survey of the land in the presence of the parties, to identify the encroachments, and to issue notices to the unauthorised occupants. After considering their replies, the authorities shall pass reasoned orders and remove the encroachments found to be illegal, within a period of four months from today. The authorities shall also ensure that the pond is cleaned and protected, and that no fresh encroachment is permitted in future. A compliance report shall be filed before this Court after the expiry of the period mentioned above. It is clarified that this order shall not affect the rights of any person who holds a valid title or permission in accordance with law. The writ petition is disposed of in the above terms, with no order as to costs."
  },
  {
    "id": "office-en-02",
    "title": "Office Circular — Leave and Attendance (English)",
    "category": "Office / Administrative",
    "exam": "SSC Stenographer",
    "language": "en",
    "wordCount": 168,
    "voices": {
      "female": {
        "audio": "audio/office-en-02-female.mp3",
        "baseWpm": 88,
        "durationSec": 114
      },
      "male": {
        "audio": "audio/office-en-02-male.mp3",
        "baseWpm": 89,
        "durationSec": 113
      }
    },
    "text": "All officers and staff members of this office are hereby informed that the attendance register will be closed at ten fifteen in the morning with effect from the first day of the coming month. Any official who arrives after the prescribed time shall mark attendance before the section officer and record the reason for late arrival in the register. Repeated late coming without prior intimation will be viewed seriously and may be treated as unauthorised absence for half a day. Leave of any kind should be applied for well in advance through the proper channel, and no official should proceed on leave without obtaining prior sanction from the competent authority. In cases of sudden illness or family emergency, intimation must be sent to the section officer on the same morning, and the formal application should be submitted immediately after joining duty. Heads of sections are requested to bring these instructions to the notice of all officials working under them and to ensure strict compliance in their respective sections."
  },
  {
    "id": "office-en-03",
    "title": "Office Notice — Tender for Office Furniture (English)",
    "category": "Office / Administrative",
    "exam": "SSC Stenographer",
    "language": "en",
    "wordCount": 183,
    "voices": {
      "female": {
        "audio": "audio/office-en-03-female.mp3",
        "baseWpm": 88,
        "durationSec": 125
      },
      "male": {
        "audio": "audio/office-en-03-male.mp3",
        "baseWpm": 86,
        "durationSec": 128
      }
    },
    "text": "Sealed tenders are invited from reputed and registered firms for the supply of office furniture and storage cabinets required for the newly renovated record room of this department. The tender documents, containing detailed specifications, terms and conditions, and the schedule of quantities, may be obtained from the purchase section on any working day during office hours. Interested firms may also inspect the record room before submitting their rates so that the size and quality of the required items are clearly understood. Completed tenders, duly signed on every page, should be placed in a sealed envelope and dropped in the tender box kept near the reception counter before three in the afternoon on the closing date. Tenders received after the prescribed time will not be entertained under any circumstances. The department reserves the right to accept or reject any tender, in whole or in part, without assigning any reason. The successful firm will be required to complete the supply within thirty days from the date of issue of the supply order, failing which suitable action may be taken under the terms of the contract."
  },
  {
    "id": "office-en-04",
    "title": "Office Order — Transfer and Posting (English)",
    "category": "Office / Administrative",
    "exam": "SSC Stenographer",
    "language": "en",
    "wordCount": 175,
    "voices": {
      "female": {
        "audio": "audio/office-en-04-female.mp3",
        "baseWpm": 86,
        "durationSec": 123
      },
      "male": {
        "audio": "audio/office-en-04-male.mp3",
        "baseWpm": 95,
        "durationSec": 111
      }
    },
    "text": "With the approval of the competent authority, the following transfers and postings are hereby ordered with immediate effect in the interest of public service. The senior assistant presently working in the accounts section is transferred to the establishment section against the vacant post, and the official holding charge of the establishment section will move to the general administration section. The stenographer attached to the planning branch is posted to the office of the deputy director, where she will assist in the preparation of reports and meeting notes. All the officials concerned are directed to hand over complete charge of their present duties, including pending files, registers, and office equipment, to their successors and to submit a charge report to the administration section. No representation against these transfers will ordinarily be entertained, as the postings have been made keeping in view the workload of different sections and the experience of the officials concerned. The heads of sections are requested to relieve the transferred officials at the earliest and to report compliance to this office without delay."
  },
  {
    "id": "office-en-05",
    "title": "Office Letter — Budget Estimates and Expenditure (English)",
    "category": "Office / Administrative",
    "exam": "SSC Stenographer",
    "language": "en",
    "wordCount": 178,
    "voices": {
      "female": {
        "audio": "audio/office-en-05-female.mp3",
        "baseWpm": 88,
        "durationSec": 122
      },
      "male": {
        "audio": "audio/office-en-05-male.mp3",
        "baseWpm": 95,
        "durationSec": 112
      }
    },
    "text": "Dear Sir, I am directed to refer to the subject noted above and to state that the budget estimates for the coming financial year are required to be submitted to this department by the end of this month. You are requested to prepare the estimates carefully, keeping in view the actual expenditure incurred during the previous year and the programmes proposed to be taken up during the next year. Every item of expenditure should be supported by a brief justification, and no provision should be made for schemes which have not yet received the approval of the competent authority. It has been observed in the past that large savings remained unutilised at the close of the financial year, while urgent demands were raised at the last moment. Such a practice should be avoided, and the estimates should reflect the real requirements of your office. The completed statements, duly signed by the head of office, may be sent to the budget section in duplicate so that the proposals can be examined and consolidated in time. Yours faithfully, Administrative Officer."
  },
  {
    "id": "office-en-06",
    "title": "Office Minutes — Cleanliness and Digital Initiative Drive (English)",
    "category": "Office / Administrative",
    "exam": "SSC Stenographer",
    "language": "en",
    "wordCount": 478,
    "voices": {
      "female": {
        "audio": "audio/office-en-06-female.mp3",
        "baseWpm": 90,
        "durationSec": 320
      },
      "male": {
        "audio": "audio/office-en-06-male.mp3",
        "baseWpm": 91,
        "durationSec": 316
      }
    },
    "text": "A meeting of all heads of sections was held in the conference hall on Monday morning under the chairmanship of the director to review the progress of the cleanliness and digital initiative drive launched in this office during the previous month. At the outset, the chairman welcomed the members present and observed that a clean and well organised workplace not only improves the efficiency of the staff but also creates a favourable impression on the members of the public who visit the office every day. He emphasised that cleanliness should not be treated as a one day activity, but should become a part of the daily routine of every official. The administration officer informed the meeting that old records, broken furniture, and unused stationery had been identified in different sections, and that a large quantity of waste material had already been removed from the corridors and store rooms. He further stated that colour coded dustbins had been placed on every floor for the separate collection of paper waste and other refuse, and that the housekeeping staff had been instructed to clear them twice a day. Some section heads pointed out that drinking water points and washrooms required more frequent attention, particularly during the afternoon hours when the number of visitors is generally high. The chairman directed the caretaker to prepare a daily inspection schedule and to submit a brief report to the administration section every evening. Turning to the digital initiative, the officer in charge of computerisation reported that a considerable number of files had been scanned and uploaded on the electronic office system, and that new files were now being created only in electronic form in most sections. He explained that this change had reduced the movement of physical files and had made it easier to trace the present position of any case. At the same time, he brought to the notice of the meeting that some officials were still hesitant to work on the electronic system and were maintaining parallel paper registers. The chairman advised that short practical training sessions should be arranged section wise during the coming fortnight, and that no official should be left without basic training in the new system. It was decided that every section would nominate one official as cleanliness and digital coordinator, who would ensure that the workstations in the section are kept tidy, that unwanted papers are weeded out every Friday, and that all important documents are scanned before they are placed on file. The meeting also agreed that the best maintained section would be appreciated in the monthly review meeting, so that healthy competition may be encouraged among the sections. In conclusion, the chairman thanked all members for their cooperation and requested them to convey the decisions taken in the meeting to every official working under them. The meeting ended with a vote of thanks to the chair."
  },
  {
    "id": "general-en-01",
    "title": "General — Digital Payments in Rural India (English)",
    "category": "General",
    "exam": "SSC Stenographer",
    "language": "en",
    "wordCount": 195,
    "voices": {
      "female": {
        "audio": "audio/general-en-01-female.mp3",
        "baseWpm": 92,
        "durationSec": 127
      },
      "male": {
        "audio": "audio/general-en-01-male.mp3",
        "baseWpm": 89,
        "durationSec": 131
      }
    },
    "text": "Digital payments have quietly changed the way money moves in the villages of India. A few years ago, a farmer had to travel to the nearest town, stand in a long queue at the bank, and lose a full day of work merely to deposit or withdraw a small amount. Today, the same farmer can receive payment for his crop directly into his bank account and pay the shopkeeper by scanning a simple code with his mobile phone. This change has brought speed, safety and transparency to rural transactions. Cash carried over long distances was always a risk, whereas a digital record protects both the buyer and the seller in case of any dispute. Small shopkeepers, vegetable vendors and artisans have also begun to accept payments through mobile applications, which has widened their customer base. However, challenges still remain. Internet connectivity is weak in many remote areas, and elderly people often find new technology difficult to use. Awareness about fraud is equally important, because a single careless click can empty a poor family's savings. With better networks, simple training and strong security, digital payments can become a powerful tool for financial inclusion in every village."
  },
  {
    "id": "general-en-02",
    "title": "General — Solar Energy for a Cleaner Future (English)",
    "category": "General",
    "exam": "SSC Stenographer",
    "language": "en",
    "wordCount": 199,
    "voices": {
      "female": {
        "audio": "audio/general-en-02-female.mp3",
        "baseWpm": 89,
        "durationSec": 134
      },
      "male": {
        "audio": "audio/general-en-02-male.mp3",
        "baseWpm": 88,
        "durationSec": 135
      }
    },
    "text": "Clean energy has become one of the most important subjects of discussion in the modern world. Among all renewable sources, solar energy holds a special place for a country like India, where sunlight is available in abundance for most parts of the year. Solar panels installed on rooftops can meet the daily electricity needs of a household and reduce the monthly bill to a great extent. In villages where power supply is irregular, solar lamps and solar pumps have brought real relief to families and farmers. A solar pump allows a farmer to irrigate his fields during the day without depending on diesel, which is both costly and harmful to the environment. The initial cost of installation is still a concern for many people, but prices have fallen steadily over the years, and government support has made the technology more accessible. Large solar parks are also being developed on barren land, creating employment for local youth in installation and maintenance work. Every unit of electricity generated from the sun reduces our dependence on coal and helps in controlling air pollution. If used wisely, solar energy can light up homes, support agriculture and protect the environment at the same time."
  },
  {
    "id": "general-en-03",
    "title": "General — The Role of Public Libraries (English)",
    "category": "General",
    "exam": "SSC Stenographer",
    "language": "en",
    "wordCount": 187,
    "voices": {
      "female": {
        "audio": "audio/general-en-03-female.mp3",
        "baseWpm": 89,
        "durationSec": 126
      },
      "male": {
        "audio": "audio/general-en-03-male.mp3",
        "baseWpm": 94,
        "durationSec": 120
      }
    },
    "text": "A public library is much more than a building filled with books. It is a place where knowledge is available to everyone, whether rich or poor, young or old. In a country where many students cannot afford to buy costly books, the library becomes their greatest support. A student preparing for a competitive examination can sit in the reading room for long hours and study in a peaceful atmosphere. For elderly citizens, newspapers and magazines keep them connected with the events of the world. Children who develop the habit of reading at an early age generally perform better in their studies and grow into thoughtful adults. In recent years, many libraries have added computers and internet facilities, turning themselves into centres of digital learning. People visit them to fill online forms, search for employment and learn new skills. Unfortunately, some libraries suffer from a shortage of funds, outdated collections and a lack of trained staff. Local bodies and citizens must come forward to protect these institutions. A well maintained library strengthens education, promotes equality and keeps the reading culture of a society alive for generations to come."
  },
  {
    "id": "general-en-04",
    "title": "General — Road Safety Is a Shared Responsibility (English)",
    "category": "General",
    "exam": "SSC Stenographer",
    "language": "en",
    "wordCount": 195,
    "voices": {
      "female": {
        "audio": "audio/general-en-04-female.mp3",
        "baseWpm": 91,
        "durationSec": 128
      },
      "male": {
        "audio": "audio/general-en-04-male.mp3",
        "baseWpm": 87,
        "durationSec": 134
      }
    },
    "text": "Road accidents claim thousands of lives every year, and most of these tragedies can be prevented with a little care and discipline. Overspeeding, driving under the influence of alcohol and ignoring traffic signals are among the main causes of fatal accidents on our roads. The use of a mobile phone while driving has emerged as another serious danger, as even a moment of distraction can prove deadly. Wearing a helmet on a two wheeler and fastening the seat belt in a car are simple habits that save lives every single day. Pedestrians also have a responsibility to use zebra crossings and footpaths wherever they are available. Good roads, clear sign boards and proper street lighting are equally necessary, and the authorities must ensure that damaged stretches are repaired without delay. Schools should teach children the basic rules of traffic from an early age so that safe behaviour becomes a natural habit. Awareness campaigns, strict enforcement of law and quick medical help for the injured can together reduce the number of deaths. Road safety is not the duty of the government alone; it is a shared responsibility of every citizen who steps out on the road."
  },
  {
    "id": "office-hi-01",
    "title": "कार्यालय परिपत्र — समय पालन एवं उपस्थिति (Hindi Dictation)",
    "category": "Office / Administrative",
    "exam": "SSC / Court Hindi Steno",
    "language": "hi",
    "wordCount": 178,
    "voices": {
      "female": {
        "audio": "audio/office-hi-01-female.mp3",
        "baseWpm": 93,
        "durationSec": 116
      },
      "male": {
        "audio": "audio/office-hi-01-male.mp3",
        "baseWpm": 91,
        "durationSec": 118
      }
    },
    "text": "समस्त अधिकारियों एवं कर्मचारियों को सूचित किया जाता है कि कार्यालय में समय पालन को लेकर पिछले कुछ समय से अनियमितता देखी जा रही है। कई कर्मचारी निर्धारित समय के बाद कार्यालय पहुँचते हैं, जिससे दैनिक कार्य प्रभावित होता है और आगंतुकों को भी असुविधा का सामना करना पड़ता है। अतः निर्देश दिए जाते हैं कि सभी कर्मचारी प्रातः नौ बजकर तीस मिनट तक कार्यालय में उपस्थित होकर अपनी उपस्थिति दर्ज कराएँ। किसी अपरिहार्य कारण से विलंब होने की स्थिति में संबंधित अनुभाग अधिकारी को पूर्व में सूचना देना अनिवार्य होगा। बिना सूचना के बार-बार विलंब से आने वाले कर्मचारियों के विरुद्ध नियमानुसार कार्यवाही की जाएगी। सभी अनुभाग प्रमुखों से अनुरोध है कि वे अपने अधीनस्थ कर्मचारियों की उपस्थिति पर नियमित रूप से ध्यान दें तथा साप्ताहिक रिपोर्ट प्रशासन अनुभाग को भेजें। यह भी स्पष्ट किया जाता है कि कार्यालय समय के दौरान निजी कार्यों के लिए बाहर जाने से पहले सक्षम अधिकारी की अनुमति लेना आवश्यक है। आशा है कि सभी कर्मचारी अनुशासन का पालन करते हुए कार्यालय की कार्य संस्कृति को बेहतर बनाने में सहयोग करेंगे।"
  },
  {
    "id": "office-hi-02",
    "title": "बैठक सूचना — मासिक समीक्षा बैठक (Hindi Dictation)",
    "category": "Office / Administrative",
    "exam": "SSC / Court Hindi Steno",
    "language": "hi",
    "wordCount": 173,
    "voices": {
      "female": {
        "audio": "audio/office-hi-02-female.mp3",
        "baseWpm": 88,
        "durationSec": 117
      },
      "male": {
        "audio": "audio/office-hi-02-male.mp3",
        "baseWpm": 91,
        "durationSec": 114
      }
    },
    "text": "सभी अनुभाग प्रमुखों को सूचित किया जाता है कि विभाग की मासिक समीक्षा बैठक आगामी सोमवार को अपराह्न तीन बजे मुख्य सभागार में आयोजित की जाएगी। बैठक की अध्यक्षता विभागाध्यक्ष महोदय द्वारा की जाएगी। इस बैठक में पिछले माह के कार्यों की प्रगति, लंबित प्रकरणों की स्थिति तथा आगामी माह की कार्य योजना पर विस्तार से चर्चा की जाएगी। प्रत्येक अनुभाग प्रमुख से अपेक्षा की जाती है कि वे अपने अनुभाग से संबंधित अद्यतन जानकारी, लंबित फाइलों की सूची तथा आवश्यक आँकड़े साथ लेकर आएँ। जिन प्रकरणों में निर्णय लंबित है, उनके संबंध में संक्षिप्त टिप्पणी तैयार करके बैठक से एक दिन पूर्व प्रशासन अनुभाग को उपलब्ध कराई जाए, ताकि अध्यक्ष महोदय उनका पूर्व अध्ययन कर सकें। बैठक में उपस्थिति अनिवार्य है। यदि कोई अधिकारी किसी विशेष कारण से उपस्थित नहीं हो सकता, तो वह अपने स्थान पर वरिष्ठतम कर्मचारी को आवश्यक जानकारी सहित भेजना सुनिश्चित करेगा। बैठक के कार्यवृत्त का अभिलेख प्रशासन अनुभाग द्वारा तैयार किया जाएगा तथा सभी संबंधितों को भेजा जाएगा। कृपया समय पर उपस्थित होकर बैठक को सफल बनाएँ।"
  },
  {
    "id": "office-hi-03",
    "title": "कार्यालय आदेश — अभिलेखों का डिजिटलीकरण (Hindi Dictation)",
    "category": "Office / Administrative",
    "exam": "SSC / Court Hindi Steno",
    "language": "hi",
    "wordCount": 173,
    "voices": {
      "female": {
        "audio": "audio/office-hi-03-female.mp3",
        "baseWpm": 91,
        "durationSec": 114
      },
      "male": {
        "audio": "audio/office-hi-03-male.mp3",
        "baseWpm": 93,
        "durationSec": 112
      }
    },
    "text": "कार्यालय के पुराने अभिलेखों की सुरक्षा तथा त्वरित उपलब्धता सुनिश्चित करने के उद्देश्य से यह निर्णय लिया गया है कि सभी महत्वपूर्ण फाइलों का डिजिटलीकरण किया जाएगा। इस कार्य के लिए प्रत्येक अनुभाग अपने यहाँ उपलब्ध अभिलेखों की सूची तैयार करेगा तथा उन्हें वर्षवार क्रम में व्यवस्थित करेगा। जो फाइलें अत्यधिक पुरानी अथवा क्षतिग्रस्त अवस्था में हैं, उनकी विशेष सूची बनाकर प्रशासन अनुभाग को भेजी जाएगी। डिजिटलीकरण का कार्य आगामी माह की पहली तारीख से प्रारंभ होगा तथा इसे तीन माह की अवधि में पूर्ण करना होगा। इस हेतु गठित समिति प्रत्येक सप्ताह कार्य की प्रगति की समीक्षा करेगी और अपनी रिपोर्ट विभागाध्यक्ष को प्रस्तुत करेगी। सभी कर्मचारियों से अपेक्षा है कि वे इस कार्य में पूर्ण सहयोग प्रदान करें तथा किसी भी प्रकार की जानकारी छिपाकर न रखें। डिजिटल अभिलेख तैयार हो जाने के बाद मूल फाइलों को अभिलेख कक्ष में सुरक्षित रखा जाएगा तथा किसी भी फाइल को बिना अनुमति बाहर नहीं ले जाया जाएगा। यह व्यवस्था कार्यालय के कार्य को अधिक पारदर्शी, सुरक्षित और कुशल बनाने में सहायक सिद्ध होगी।"
  },
  {
    "id": "general-hi-01",
    "title": "पर्यावरण संरक्षण (Hindi Dictation)",
    "category": "General",
    "exam": "SSC / Court Hindi Steno",
    "language": "hi",
    "wordCount": 168,
    "voices": {
      "female": {
        "audio": "audio/general-hi-01-female.mp3",
        "baseWpm": 91,
        "durationSec": 111
      },
      "male": {
        "audio": "audio/general-hi-01-male.mp3",
        "baseWpm": 94,
        "durationSec": 107
      }
    },
    "text": "पर्यावरण हमारे जीवन का आधार है, क्योंकि हम जो हवा साँस में लेते हैं, जो पानी पीते हैं और जिस धरती पर खेती करते हैं, वह सब प्रकृति की ही देन है। आज बढ़ते प्रदूषण के कारण नदियों का पानी गंदा हो रहा है, शहरों की हवा में धुआँ घुल रहा है और जंगलों का क्षेत्र लगातार घट रहा है। यदि यही स्थिति बनी रही, तो आने वाली पीढ़ियों को स्वच्छ हवा और शुद्ध पानी के लिए तरसना पड़ेगा। इसलिए पर्यावरण की रक्षा केवल सरकार का काम नहीं है, बल्कि हर नागरिक का कर्तव्य है। हम अपने घरों के आसपास पेड़ लगा सकते हैं, प्लास्टिक का प्रयोग कम कर सकते हैं और कूड़ा हमेशा उचित स्थान पर ही डाल सकते हैं। छोटे छोटे प्रयास भी मिलकर बड़ा परिवर्तन ला सकते हैं। विद्यालयों में बच्चों को प्रकृति के प्रति प्रेम सिखाना चाहिए, ताकि वे बड़े होकर जिम्मेदार नागरिक बन सकें। जब हर व्यक्ति अपने हिस्से की जिम्मेदारी निभाएगा, तभी हमारा पर्यावरण सुरक्षित रहेगा और धरती हरी भरी बनी रहेगी।"
  },
  {
    "id": "general-hi-02",
    "title": "डिजिटल भारत और तकनीक (Hindi Dictation)",
    "category": "General",
    "exam": "SSC / Court Hindi Steno",
    "language": "hi",
    "wordCount": 175,
    "voices": {
      "female": {
        "audio": "audio/general-hi-02-female.mp3",
        "baseWpm": 89,
        "durationSec": 118
      },
      "male": {
        "audio": "audio/general-hi-02-male.mp3",
        "baseWpm": 86,
        "durationSec": 122
      }
    },
    "text": "आज का भारत तेजी से डिजिटल दिशा में आगे बढ़ रहा है। गाँव गाँव तक मोबाइल फोन और इंटरनेट की पहुँच हो चुकी है, जिससे आम नागरिक भी घर बैठे अनेक सुविधाओं का लाभ उठा रहा है। अब बैंक का काम हो या रेल का टिकट, बिजली का बिल भरना हो या परीक्षा का आवेदन, अधिकांश कार्य ऑनलाइन ही संपन्न हो जाते हैं। इससे समय की बचत होती है और लंबी कतारों में खड़े होने की परेशानी भी समाप्त हो जाती है। किसानों को मौसम की जानकारी और फसल के भाव अपने फोन पर ही मिल जाते हैं, जिससे वे सही समय पर सही निर्णय ले पाते हैं। विद्यार्थियों के लिए भी तकनीक वरदान सिद्ध हुई है, क्योंकि वे किसी भी विषय की जानकारी तुरंत प्राप्त कर सकते हैं। फिर भी तकनीक का प्रयोग सोच समझकर करना चाहिए। अनजान लोगों के साथ अपनी निजी जानकारी साझा नहीं करनी चाहिए और संदिग्ध संदेशों से सावधान रहना चाहिए। यदि हम तकनीक का सही उपयोग करें, तो यह हमारे जीवन को सरल, सुरक्षित और समृद्ध बना सकती है।"
  },
  {
    "id": "general-hi-03",
    "title": "स्वास्थ्य और योग (Hindi Dictation)",
    "category": "General",
    "exam": "SSC / Court Hindi Steno",
    "language": "hi",
    "wordCount": 161,
    "voices": {
      "female": {
        "audio": "audio/general-hi-03-female.mp3",
        "baseWpm": 94,
        "durationSec": 102
      },
      "male": {
        "audio": "audio/general-hi-03-male.mp3",
        "baseWpm": 93,
        "durationSec": 104
      }
    },
    "text": "स्वास्थ्य को जीवन की सबसे बड़ी संपत्ति कहा गया है, क्योंकि स्वस्थ शरीर में ही स्वस्थ मन का निवास होता है। आज की भागदौड़ भरी जिंदगी में लोग अपने स्वास्थ्य की ओर ध्यान नहीं दे पाते, जिसका परिणाम अनेक बीमारियों के रूप में सामने आता है। देर रात तक जागना, बाहर का तला हुआ भोजन खाना और घंटों बैठकर काम करना हमारी दिनचर्या का हिस्सा बन गया है। ऐसे में योग हमारे लिए एक सरल और प्रभावी उपाय है। प्रतिदिन प्रातःकाल कुछ समय योग और प्राणायाम करने से शरीर में स्फूर्ति आती है, मन शांत रहता है और रोगों से लड़ने की शक्ति बढ़ती है। योग के लिए किसी विशेष साधन की आवश्यकता नहीं होती, केवल नियमितता और धैर्य चाहिए। इसके साथ ही संतुलित भोजन, पर्याप्त नींद और स्वच्छता का ध्यान रखना भी उतना ही आवश्यक है। जो व्यक्ति अपने स्वास्थ्य की रक्षा करता है, वह जीवन के हर क्षेत्र में अधिक ऊर्जा और उत्साह के साथ आगे बढ़ सकता है।"
  },
  {
    "id": "general-hi-04",
    "title": "कृषि और किसान (Hindi Dictation)",
    "category": "General",
    "exam": "SSC / Court Hindi Steno",
    "language": "hi",
    "wordCount": 154,
    "voices": {
      "female": {
        "audio": "audio/general-hi-04-female.mp3",
        "baseWpm": 91,
        "durationSec": 102
      },
      "male": {
        "audio": "audio/general-hi-04-male.mp3",
        "baseWpm": 91,
        "durationSec": 101
      }
    },
    "text": "भारत एक कृषि प्रधान देश है और किसान को यहाँ अन्नदाता कहा जाता है। देश की बड़ी जनसंख्या आज भी खेती पर निर्भर है, फिर भी किसान का जीवन अनेक कठिनाइयों से भरा रहता है। कभी वर्षा कम होती है तो फसल सूख जाती है, और कभी अधिक वर्षा से खेतों में पानी भर जाता है। इसके अलावा बीज, खाद और दवाओं के बढ़ते दाम भी किसान की चिंता बढ़ा देते हैं। यदि फसल अच्छी हो भी जाए, तो कई बार उसे उचित मूल्य नहीं मिल पाता। ऐसी स्थिति में आधुनिक तकनीक किसान की सहायता कर सकती है। उन्नत बीजों का प्रयोग, समय पर सिंचाई और मिट्टी की जाँच से उत्पादन बढ़ाया जा सकता है। सरकार द्वारा दी जाने वाली योजनाओं की जानकारी भी हर किसान तक पहुँचनी चाहिए। जब किसान समृद्ध होगा, तभी गाँव समृद्ध होगा और देश की अर्थव्यवस्था भी मजबूत बनेगी। इसलिए कृषि को सम्मान और सहयोग दोनों की आवश्यकता है।"
  },
  {
    "id": "general-hi-05",
    "title": "महिला सशक्तिकरण (Hindi Dictation)",
    "category": "General",
    "exam": "SSC / Court Hindi Steno",
    "language": "hi",
    "wordCount": 159,
    "voices": {
      "female": {
        "audio": "audio/general-hi-05-female.mp3",
        "baseWpm": 94,
        "durationSec": 102
      },
      "male": {
        "audio": "audio/general-hi-05-male.mp3",
        "baseWpm": 87,
        "durationSec": 110
      }
    },
    "text": "किसी भी समाज की प्रगति का सही मापदंड यह है कि वहाँ महिलाओं को कितना सम्मान और कितने अवसर मिलते हैं। आज महिलाएँ शिक्षा, चिकित्सा, प्रशासन, खेल और व्यापार जैसे अनेक क्षेत्रों में अपनी प्रतिभा का परिचय दे रही हैं। फिर भी कई स्थानों पर लड़कियों की पढ़ाई बीच में ही छुड़ा दी जाती है, जो समाज के लिए हानिकारक है। जब एक लड़की शिक्षित होती है, तो उसका पूरा परिवार शिक्षित होने की दिशा में आगे बढ़ता है। महिलाओं को आर्थिक रूप से आत्मनिर्भर बनाना भी उतना ही आवश्यक है, ताकि वे अपने निर्णय स्वयं ले सकें। इसके लिए कौशल प्रशिक्षण, स्वरोजगार के अवसर और सुरक्षित कार्य वातावरण उपलब्ध कराना होगा। घर के भीतर भी महिलाओं के श्रम का सम्मान होना चाहिए और निर्णयों में उनकी भागीदारी बढ़नी चाहिए। महिला सशक्तिकरण का अर्थ केवल अधिकार देना नहीं है, बल्कि सोच में परिवर्तन लाना है। जब स्त्री और पुरुष मिलकर आगे बढ़ेंगे, तभी समाज का संतुलित विकास संभव होगा।"
  },
  {
    "id": "general-hi-06",
    "title": "जल संरक्षण (Hindi Dictation)",
    "category": "General",
    "exam": "SSC / Court Hindi Steno",
    "language": "hi",
    "wordCount": 433,
    "voices": {
      "female": {
        "audio": "audio/general-hi-06-female.mp3",
        "baseWpm": 91,
        "durationSec": 285
      },
      "male": {
        "audio": "audio/general-hi-06-male.mp3",
        "baseWpm": 88,
        "durationSec": 297
      }
    },
    "text": "जल जीवन का आधार है। मनुष्य हो या पशु पक्षी, पेड़ पौधे हों या खेत खलिहान, जल के बिना किसी का भी अस्तित्व संभव नहीं है। हमारी धरती का बड़ा भाग पानी से घिरा है, फिर भी पीने योग्य स्वच्छ जल की मात्रा बहुत सीमित है। यही कारण है कि आज विश्व के अनेक भागों में जल संकट गहराता जा रहा है। भारत में भी गर्मी के मौसम में कई शहरों और गाँवों में पानी की भारी कमी देखी जाती है। लोगों को दूर दूर से पानी लाना पड़ता है और कई बार उन्हें गंदा पानी पीने के लिए विवश होना पड़ता है, जिससे बीमारियाँ फैलती हैं। इस संकट का एक बड़ा कारण जल का अंधाधुंध और लापरवाही भरा उपयोग है। घरों में नल खुला छोड़ देना, आवश्यकता से अधिक पानी बहाना और रिसाव की मरम्मत न कराना जैसी छोटी छोटी लापरवाहियाँ मिलकर भारी मात्रा में जल नष्ट कर देती हैं। खेतों में भी पारंपरिक तरीकों से सिंचाई करने पर बहुत सा पानी व्यर्थ चला जाता है। इसके साथ ही नदियों और तालाबों में कूड़ा तथा रसायन डालने से उपलब्ध जल भी प्रदूषित हो जाता है। जल संरक्षण का अर्थ केवल पानी बचाना नहीं है, बल्कि उसे स्वच्छ रखना और भविष्य के लिए सुरक्षित करना भी है। वर्षा जल संचयन इस दिशा में एक अत्यंत प्रभावी उपाय है। यदि हर घर की छत पर गिरने वाला वर्षा जल भूमि के भीतर पहुँचाया जाए, तो भूजल का स्तर धीरे धीरे ऊपर उठ सकता है। गाँवों में पुराने तालाबों और कुओं का पुनरुद्धार करना भी आवश्यक है, क्योंकि ये जल स्रोत सदियों से हमारी प्यास बुझाते आए हैं। किसानों को बूंद बूंद सिंचाई जैसी आधुनिक पद्धतियाँ अपनानी चाहिए, जिनसे कम पानी में अधिक उत्पादन संभव होता है। उद्योगों को भी अपने अपशिष्ट जल को शुद्ध करके ही बाहर छोड़ना चाहिए, ताकि नदियाँ प्रदूषित न हों। विद्यालयों और महाविद्यालयों में विद्यार्थियों को जल के महत्व के प्रति जागरूक करना चाहिए, क्योंकि बचपन में पड़ी आदतें जीवन भर साथ रहती हैं। सरकार योजनाएँ बना सकती है और नियम भी लागू कर सकती है, परंतु जब तक प्रत्येक नागरिक अपने व्यवहार में परिवर्तन नहीं लाएगा, तब तक कोई योजना पूर्ण रूप से सफल नहीं हो सकती। हमें यह समझना होगा कि जल प्रकृति की अनमोल देन है और इसे व्यर्थ करना आने वाली पीढ़ियों के साथ अन्याय है। यदि आज हम संभल गए और जल की हर बूंद का सम्मान करने लगे, तो कल हमारी धरती हरी भरी रहेगी, खेतों में फसलें लहलहाएँगी और किसी को प्यासा नहीं रहना पड़ेगा। जल बचाना ही जीवन बचाना है, और यही संकल्प हर नागरिक को अपने मन में धारण करना चाहिए।"
  },
  {
    "id": "court-hi-01",
    "title": "न्यायालय विषय — जमानत अर्जी पर आदेश (Hindi Dictation)",
    "category": "Court / Legal",
    "exam": "High Court / Court Hindi Steno",
    "language": "hi",
    "wordCount": 226,
    "voices": {
      "female": {
        "audio": "audio/court-hi-01-female.mp3",
        "baseWpm": 89,
        "durationSec": 152
      },
      "male": {
        "audio": "audio/court-hi-01-male.mp3",
        "baseWpm": 90,
        "durationSec": 151
      }
    },
    "text": "आवेदक की ओर से उपस्थित विद्वान अधिवक्ता ने न्यायालय के समक्ष यह निवेदन किया कि आवेदक को इस प्रकरण में झूठा फँसाया गया है और उसके विरुद्ध कोई ठोस साक्ष्य उपलब्ध नहीं है। अधिवक्ता का कहना था कि आवेदक का कोई पूर्व आपराधिक इतिहास नहीं है तथा वह अपने परिवार का एकमात्र कमाने वाला सदस्य है। उन्होंने आगे कहा कि आवेदक जाँच में पूर्ण सहयोग करने को तैयार है और न्यायालय द्वारा लगाई गई प्रत्येक शर्त का पालन करेगा। इसके विपरीत, अभियोजन पक्ष की ओर से यह तर्क प्रस्तुत किया गया कि आरोप गंभीर प्रकृति के हैं और आवेदक को जमानत पर छोड़े जाने से साक्षियों को प्रभावित करने की संभावना से इनकार नहीं किया जा सकता। दोनों पक्षों की बहस सुनने तथा प्रकरण के अभिलेख का अवलोकन करने के पश्चात न्यायालय का यह मत है कि इस चरण पर आवेदक को सशर्त जमानत प्रदान करना न्यायोचित होगा। अतः यह आदेश दिया जाता है कि आवेदक को निर्धारित राशि का व्यक्तिगत बंध पत्र तथा समान राशि की एक जमानत प्रस्तुत करने पर जमानत पर रिहा किया जाए। आवेदक प्रत्येक सुनवाई तिथि पर न्यायालय में उपस्थित रहेगा और बिना पूर्व अनुमति के न्यायालय के क्षेत्राधिकार से बाहर नहीं जाएगा। वह किसी भी साक्षी से संपर्क नहीं करेगा और जाँच में किसी प्रकार का हस्तक्षेप नहीं करेगा। शर्तों का उल्लंघन पाए जाने पर जमानत निरस्त की जा सकेगी।"
  },
  {
    "id": "court-hi-02",
    "title": "न्यायालय विषय — भूमि विवाद में अंतरिम आदेश (Hindi Dictation)",
    "category": "Court / Legal",
    "exam": "High Court / Court Hindi Steno",
    "language": "hi",
    "wordCount": 229,
    "voices": {
      "female": {
        "audio": "audio/court-hi-02-female.mp3",
        "baseWpm": 90,
        "durationSec": 153
      },
      "male": {
        "audio": "audio/court-hi-02-male.mp3",
        "baseWpm": 93,
        "durationSec": 149
      }
    },
    "text": "वादी की ओर से प्रस्तुत वाद में यह कथन किया गया है कि विवादित भूमि उसके पिता के नाम पर दर्ज थी और पिता की मृत्यु के पश्चात वह अपने भाइयों सहित उस भूमि का सहस्वामी है। वादी का आरोप है कि प्रतिवादी ने बिना किसी अधिकार के उक्त भूमि के एक भाग पर निर्माण कार्य प्रारंभ कर दिया है, जिससे वादी के स्वामित्व और कब्जे में बाधा उत्पन्न हो रही है। प्रतिवादी की ओर से लिखित कथन में यह कहा गया है कि विवादित भूमि पर उसका कब्जा लंबे समय से चला आ रहा है और वादी ने जानबूझकर तथ्यों को छिपाते हुए यह वाद प्रस्तुत किया है। न्यायालय ने दोनों पक्षों के अधिवक्ताओं की बहस सुनी और उपलब्ध राजस्व अभिलेखों का परीक्षण किया। प्रथम दृष्टया यह प्रतीत होता है कि भूमि के स्वामित्व को लेकर गंभीर विवाद विद्यमान है, जिसका अंतिम निर्णय साक्ष्य प्रस्तुत किए जाने के पश्चात ही संभव होगा। इस बीच, यदि निर्माण कार्य जारी रहता है, तो वादी को अपूरणीय क्षति पहुँच सकती है और वाद का उद्देश्य ही विफल हो सकता है। अतः न्यायालय यह अंतरिम आदेश पारित करता है कि आगामी सुनवाई तक दोनों पक्ष विवादित भूमि की वर्तमान स्थिति बनाए रखेंगे और किसी प्रकार का नया निर्माण अथवा स्वामित्व परिवर्तन नहीं करेंगे। प्रकरण को साक्ष्य हेतु नियत तिथि पर सूचीबद्ध किया जाए तथा दोनों पक्ष अपने-अपने दस्तावेज समय पर प्रस्तुत करें।"
  },
  {
    "id": "court-hi-03",
    "title": "न्यायालय विषय — सेवा मामले में पदोन्नति विवाद (Hindi Dictation)",
    "category": "Court / Legal",
    "exam": "High Court / Court Hindi Steno",
    "language": "hi",
    "wordCount": 219,
    "voices": {
      "female": {
        "audio": "audio/court-hi-03-female.mp3",
        "baseWpm": 91,
        "durationSec": 145
      },
      "male": {
        "audio": "audio/court-hi-03-male.mp3",
        "baseWpm": 91,
        "durationSec": 145
      }
    },
    "text": "याचिकाकर्ता ने इस याचिका के माध्यम से विभाग द्वारा पारित उस आदेश को चुनौती दी है, जिसके द्वारा उसकी पदोन्नति रोक दी गई थी और उसे कनिष्ठ पद पर कार्य करने का निर्देश दिया गया था। याचिकाकर्ता के विद्वान अधिवक्ता ने तर्क दिया कि याचिकाकर्ता ने सेवा के दौरान सदैव निष्ठापूर्वक कार्य किया है और उसके विरुद्ध कोई विभागीय जाँच लंबित नहीं थी। उनका कहना था कि बिना सुनवाई का अवसर दिए पारित किया गया आदेश प्राकृतिक न्याय के सिद्धांतों के विरुद्ध है। विभाग की ओर से उपस्थित अधिवक्ता ने उत्तर में कहा कि पदोन्नति किसी कर्मचारी का अधिकार नहीं है और प्रशासनिक आवश्यकताओं को देखते हुए सक्षम अधिकारी ने यह निर्णय लिया था। न्यायालय ने अभिलेखों का अवलोकन करने के पश्चात यह पाया कि विवादित आदेश में कोई स्पष्ट कारण दर्ज नहीं किया गया है और याचिकाकर्ता को अपना पक्ष रखने का अवसर भी प्रदान नहीं किया गया। किसी भी प्रशासनिक निर्णय में पारदर्शिता और तर्कसंगतता आवश्यक है, अन्यथा ऐसा निर्णय मनमाना माना जा सकता है। अतः विवादित आदेश को निरस्त किया जाता है और विभाग को निर्देश दिया जाता है कि वह याचिकाकर्ता को सुनवाई का समुचित अवसर प्रदान करते हुए दो माह के भीतर नया निर्णय पारित करे। यह स्पष्ट किया जाता है कि न्यायालय ने प्रकरण के गुण-दोष पर कोई राय व्यक्त नहीं की है।"
  },
  {
    "id": "court-hi-04",
    "title": "न्यायालय विषय — उपभोक्ता विवाद पर निर्णय (Hindi Dictation)",
    "category": "Court / Legal",
    "exam": "High Court / Court Hindi Steno",
    "language": "hi",
    "wordCount": 480,
    "voices": {
      "female": {
        "audio": "audio/court-hi-04-female.mp3",
        "baseWpm": 91,
        "durationSec": 320
      },
      "male": {
        "audio": "audio/court-hi-04-male.mp3",
        "baseWpm": 88,
        "durationSec": 330
      }
    },
    "text": "परिवादी ने इस परिवाद में यह कथन किया है कि उसने विपक्षी कंपनी से अपने घर के लिए एक जल शोधक यंत्र खरीदा था, जिसके लिए उसने पूर्ण मूल्य का भुगतान उसी दिन कर दिया था। कंपनी के विक्रेता ने उसे आश्वासन दिया था कि यंत्र पर दो वर्ष की वारंटी रहेगी और किसी भी खराबी की स्थिति में निःशुल्क मरम्मत अथवा नया यंत्र उपलब्ध कराया जाएगा। परिवादी का कहना है कि खरीद के कुछ ही सप्ताह पश्चात यंत्र से पानी का रिसाव प्रारंभ हो गया और शुद्ध जल प्राप्त होना बंद हो गया। उसने कंपनी के सेवा केंद्र में कई बार शिकायत दर्ज कराई, किंतु प्रत्येक बार उसे केवल आश्वासन दिया गया और कोई स्थायी समाधान नहीं किया गया। एक बार तकनीशियन घर पर आया भी, परंतु उसने केवल अस्थायी मरम्मत करके यंत्र को उसी स्थिति में छोड़ दिया। परिवादी ने अंततः लिखित नोटिस भेजकर या तो यंत्र बदलने अथवा धनराशि वापस करने की माँग की, किंतु कंपनी की ओर से कोई संतोषजनक उत्तर प्राप्त नहीं हुआ। इसके विपरीत, विपक्षी कंपनी की ओर से प्रस्तुत उत्तर में यह कहा गया है कि यंत्र में कोई निर्माण संबंधी दोष नहीं था और खराबी परिवादी द्वारा अनुचित उपयोग के कारण उत्पन्न हुई थी। कंपनी का यह भी तर्क था कि परिवादी ने निर्धारित प्रक्रिया के अनुसार शिकायत दर्ज नहीं कराई, इसलिए वह किसी क्षतिपूर्ति का अधिकारी नहीं है। आयोग ने दोनों पक्षों की बहस सुनी तथा प्रस्तुत दस्तावेजों, जिनमें क्रय रसीद, वारंटी कार्ड और शिकायतों की प्रतियाँ सम्मिलित हैं, का सावधानीपूर्वक परीक्षण किया। अभिलेखों से यह स्पष्ट होता है कि परिवादी ने समय पर शिकायतें दर्ज कराई थीं और सेवा केंद्र की ओर से उन्हें गंभीरता से नहीं लिया गया। कंपनी यह सिद्ध करने में असफल रही है कि यंत्र की खराबी परिवादी के अनुचित उपयोग का परिणाम थी। उपभोक्ता को गुणवत्तापूर्ण वस्तु और समय पर सेवा प्राप्त करने का अधिकार है, और वारंटी अवधि में बार-बार खराबी आना सेवा में कमी को दर्शाता है। किसी भी व्यापारिक संस्था का यह दायित्व है कि वह अपने उत्पाद की गुणवत्ता बनाए रखे और ग्राहक की उचित शिकायत का शीघ्र निवारण करे। यदि ऐसा नहीं किया जाता, तो उपभोक्ता का विश्वास समाप्त होता है और उसे अनावश्यक मानसिक कष्ट तथा आर्थिक हानि उठानी पड़ती है। वर्तमान प्रकरण में परिवादी को लंबे समय तक शुद्ध पेयजल से वंचित रहना पड़ा और उसे बार-बार सेवा केंद्र के चक्कर लगाने पड़े। अतः आयोग यह आदेश पारित करता है कि विपक्षी कंपनी एक माह के भीतर परिवादी को नया जल शोधक यंत्र उपलब्ध कराए अथवा यंत्र का पूर्ण मूल्य वापस करे। इसके अतिरिक्त, मानसिक कष्ट और वाद व्यय के रूप में परिवादी को उचित क्षतिपूर्ति भी प्रदान की जाए। यदि निर्धारित अवधि में आदेश का पालन नहीं किया जाता है, तो परिवादी विधि अनुसार कार्यवाही करने के लिए स्वतंत्र होगा। परिवाद को उपर्युक्त निर्देशों के साथ स्वीकार किया जाता है और प्रकरण का निस्तारण किया जाता है।"
  },
  {
    "id": "exam800-court-en-01",
    "title": "Exam Pattern 800 Shabd — Court Matter (English)",
    "category": "Court / Legal",
    "exam": "SSC Grade D / AIIMS / DSSSB",
    "language": "en",
    "wordCount": 808,
    "voices": {
      "female": {
        "audio": "audio/exam800-court-en-01-female.mp3",
        "baseWpm": 94,
        "durationSec": 516
      },
      "male": {
        "audio": "audio/exam800-court-en-01-male.mp3",
        "baseWpm": 91,
        "durationSec": 531
      }
    },
    "text": "This appeal has been filed against the order passed by the learned Tribunal, by which the claim of the appellant for restoration of his seniority was rejected. The appellant was initially appointed as a clerk in the department after following the prescribed procedure of selection. During the course of his employment, a departmental enquiry was initiated against him on the allegation that he had remained absent from duty without prior permission. The enquiry officer, after recording the evidence of the witnesses, submitted a report holding that the charge had not been proved against the appellant. The disciplinary authority, however, did not agree with the findings of the enquiry officer and imposed a penalty of withholding of increments for a period of three years. Aggrieved by the said penalty, the appellant approached the Tribunal, which dismissed his application on the ground that the punishment was not disproportionate to the misconduct alleged against him.\n\nLearned counsel appearing on behalf of the appellant has submitted that the impugned order suffers from a serious legal infirmity and cannot be sustained in the eyes of law. It has been argued that when the enquiry officer had exonerated the appellant from all the charges, the disciplinary authority was required to record cogent reasons for taking a different view. No such reasons were recorded in the order of punishment, and the appellant was also not given an opportunity to represent against the proposed disagreement. Counsel has further submitted that the absence of the appellant was neither wilful nor deliberate, as he had submitted a medical certificate duly issued by a government hospital. It is, therefore, contended that the entire proceedings stand vitiated for violation of the principles of natural justice and fair play.\n\nOn the other hand, learned counsel for the respondents has supported the order passed by the Tribunal and has submitted that no interference is called for in the exercise of appellate jurisdiction. According to the respondents, the appellant remained absent for a long period without obtaining leave in advance, and such conduct amounts to a serious breach of discipline in a public office. It has been argued that the disciplinary authority is the sole judge of the facts, and the court should not substitute its own opinion for the opinion of the competent authority. It is further contended that the punishment imposed upon the appellant is minor in nature and does not call for any interference by this court.\n\nWe have heard learned counsel for the parties at length and have carefully perused the record placed before us. The central question which arises for consideration is whether the disciplinary authority could impose a penalty upon the appellant without recording reasons for disagreeing with the findings of the enquiry officer. It is now well settled that where the enquiry officer exonerates an employee, the disciplinary authority may still take a different view, but it must do so after applying its mind to the evidence on record. The authority is also required to communicate the tentative reasons for disagreement to the employee and to consider the representation submitted by him before passing the final order. In the present case, the order of punishment does not disclose any reason whatsoever for rejecting the findings recorded in favour of the appellant. Such a course is plainly contrary to the requirements of fairness which must govern every departmental proceeding against a government servant.\n\nWe are also of the considered view that the Tribunal failed to examine the matter from this important legal angle. The Tribunal proceeded merely on the assumption that the punishment was proportionate, without considering whether the procedure adopted by the authority was valid in law. If the procedure itself is defective, the resulting order cannot be sustained merely because the penalty appears to be small or moderate. The medical certificate produced by the appellant also deserved a fair consideration, particularly when the charge related only to absence from duty during the period of illness.\n\nFor the reasons recorded above, we are satisfied that the impugned orders cannot be allowed to stand and deserve to be set aside. Accordingly, the appeal is allowed, and the order passed by the Tribunal as well as the order of punishment are hereby quashed. The respondents are directed to restore the seniority of the appellant and to grant him all consequential benefits arising from the setting aside of the penalty. The arrears, if any, shall be calculated and paid to the appellant within a period of three months from the date of receipt of a certified copy of this order. It is, however, made clear that the respondents shall be at liberty to proceed afresh in accordance with law, if they so desire, after giving due opportunity of hearing to the appellant. There shall be no order as to costs in the facts and circumstances of the present case."
  },
  {
    "id": "exam800-office-en-01",
    "title": "Exam Pattern 800 Shabd — Office Matter (English)",
    "category": "Office / Administrative",
    "exam": "SSC Grade D / AIIMS / DSSSB",
    "language": "en",
    "wordCount": 808,
    "voices": {
      "female": {
        "audio": "audio/exam800-office-en-01-female.mp3",
        "baseWpm": 93,
        "durationSec": 520
      },
      "male": {
        "audio": "audio/exam800-office-en-01-male.mp3",
        "baseWpm": 88,
        "durationSec": 549
      }
    },
    "text": "Subject: Digitisation of office records and instructions for proper maintenance of files in all sections.\n\nAll heads of sections are hereby informed that a special drive for the digitisation of office records will commence from the first working day of the next month. The drive has been approved by the competent authority with a view to reducing dependence on paper files, improving the speed of disposal, and ensuring safe preservation of important official documents. Every section will be required to identify the files which are pending, the files which have been closed during the last five years, and the records which are required to be preserved permanently under the existing instructions. Section heads will nominate one official from their respective sections who will act as the nodal person for coordination with the record room and the computer cell.\n\nIt has been observed during recent inspections that many files are being maintained without proper numbering, indexing, and noting of page numbers. In several cases, correspondence received from other offices has not been placed in the concerned file, resulting in delay in taking decisions and unnecessary duplication of work. All officials are, therefore, directed to ensure that every paper received in the section is diarised on the same day and placed in the relevant file without delay. Whenever a file is sent to another section or to a senior officer, its movement should be entered in the file movement register so that its location can be traced at any time.\n\nA meeting of all section heads was held under the chairmanship of the Deputy Director to review the progress of pending references and to discuss the arrangements for the proposed digitisation drive. During the meeting, it was decided that each section would complete the listing of its records within fifteen days and submit the list to the administration branch in the prescribed format. It was also decided that no original record would be destroyed merely because its scanned copy has been prepared, unless specific approval is obtained from the competent authority in accordance with the record retention schedule.\n\nThe administration branch will arrange additional scanners and will prepare a weekly roster so that every section gets adequate time for scanning its records. Officials engaged in this work should take due care to ensure that the scanned image is clear, complete, and readable, and that no page is missed during the process. After scanning, the nodal official will verify the electronic copy with the original file and will record a certificate to that effect in the register maintained for this purpose. Confidential and secret files will not be scanned on the common facility and will be dealt with separately as per the instructions issued from time to time.\n\nAll sections are further requested to review the pendency of letters and references received from the public and from other government offices. It has been decided that every reference should ordinarily be disposed of within thirty days of its receipt, and where a final reply cannot be sent within this period, an interim reply should invariably be issued. Section heads will submit a monthly statement showing the number of references received, the number disposed of, and the number still pending with reasons for pendency. The statement should reach the administration branch by the fifth day of every month so that it can be placed before the senior officers for review. Cases involving court matters, audit objections, and grievances of employees should be given priority and should not be allowed to remain pending without valid reasons.\n\nIn order to improve discipline and punctuality in the office, all officials are reminded that attendance should be marked through the biometric system immediately on arrival and before departure. Applications for leave should be submitted well in advance through the proper channel, except in cases of sudden illness or unavoidable emergency. Officials proceeding on leave should hand over charge of their pending work to the official nominated by the section head and should also inform the dealing assistant about urgent matters requiring attention during their absence. No official should leave the headquarters during holidays without obtaining prior permission from the competent authority, where such permission is required under the rules.\n\nThis circular may be brought to the notice of all officials working in the sections, and a copy thereof may be placed on the notice board for general information. Compliance with these instructions will be reviewed in the next monthly meeting, and section heads will be required to report the progress made by their respective sections. Any difficulty faced in implementation of these instructions may be brought to the notice of the undersigned so that suitable clarification can be issued at the earliest. It is expected that all officials will extend their full cooperation in making this drive successful and in improving the overall efficiency of the office."
  },
  {
    "id": "exam800-general-en-01",
    "title": "Exam Pattern 800 Shabd — General Matter (English)",
    "category": "General",
    "exam": "SSC Grade D / AIIMS / DSSSB",
    "language": "en",
    "wordCount": 783,
    "voices": {
      "female": {
        "audio": "audio/exam800-general-en-01-female.mp3",
        "baseWpm": 87.0,
        "durationSec": 540.2
      },
      "male": {
        "audio": "audio/exam800-general-en-01-male.mp3",
        "baseWpm": 87.9,
        "durationSec": 534.4
      }
    },
    "text": "In recent years, the idea of a smart and sustainable city has moved from discussion in seminars to practical work on the ground in many parts of the country. A city is not judged only by the height of its buildings or the width of its roads. It is judged by the quality of daily life it offers to ordinary citizens. Clean drinking water, safe streets, reliable public transport, green public spaces, and honest administration together decide whether people feel proud of the place where they live. When these basic services improve, confidence grows, and citizens begin to cooperate more willingly with public institutions.\nOne of the most visible changes is taking place in public transport. Electric buses, better footpaths, cycle tracks, and integrated ticketing systems are slowly reducing dependence on private vehicles. The benefit is not limited to lower pollution. Travel becomes cheaper for students and workers, roads become less crowded, and accidents decline when traffic is organised with care. However, technology alone cannot solve every problem. A bus service succeeds only when buses arrive on time, stops are clean and safe, routes serve real needs, and information is available in simple language. Planning must therefore begin with the experience of the passenger, not merely with the purchase of new vehicles.\nWater management is another area where careful planning has become urgent. Many towns receive enough rainfall during the monsoon, yet face shortages during summer because rainwater is allowed to flow away without being stored. Rooftop harvesting, restoration of ponds, protection of wetlands, and repair of leaking pipelines can together make a meaningful difference. Equally important is the treatment and reuse of waste water for gardens, construction, and industry. Such measures save fresh water for drinking and reduce the burden on rivers. Citizens also have a role to play by avoiding waste, reporting leakages, and keeping drains free from plastic and household refuse.\nSolid waste management shows how public habits and municipal systems must work together. Segregation of waste at home into wet waste, dry waste, and hazardous waste makes recycling easier and reduces the quantity reaching landfill sites. Composting of kitchen waste can produce useful manure for parks and farms, while paper, metal, glass, and plastic can return to industry through proper channels. The success of any such programme depends on regular collection, fair payment to sanitation workers, and clear communication with residents. When people see that separated waste is actually processed separately, their trust increases and participation improves.\nDigital services have also changed the relationship between citizens and government offices. Birth certificates, land records, tax payments, licences, and grievance registration can now be completed online in many places, saving time and reducing unnecessary visits. Yet digital access must not become a new barrier for the elderly, the poor, or those living in remote areas. Service centres, help desks, and training programmes remain necessary so that no citizen is excluded. Privacy and data security must receive equal attention, because public trust is damaged quickly when personal information is misused or leaked.\nEducation and public health form the foundation of long term development. A good school does more than prepare children for examinations. It builds curiosity, discipline, language skills, and respect for others. Similarly, a primary health centre that provides timely treatment, vaccination, and guidance on nutrition prevents small illnesses from becoming serious and expensive. Investment in teachers, nurses, doctors, and supporting staff is therefore not an expense to be postponed, but a responsibility that shapes the future of the nation. Community participation through parent committees and local health groups helps keep these institutions accountable and responsive.\nEmployment opportunities grow when cities support small enterprises, skill training, and honest markets. Young people need practical skills that match the needs of industry, agriculture, services, and the growing digital economy. Short courses in accounting, machine operation, hospitality, health care support, computer applications, and repair work can open doors for those who could not pursue long formal education. At the same time, fair wages, safe workplaces, and social security must be protected so that growth does not leave workers behind. Development is meaningful only when its benefits reach every section of society.\nIn conclusion, progress should be measured not merely by announcements and inaugurations, but by steady improvement in the lives of citizens. Clean air, dependable services, equal opportunity, and accountable governance are achievable goals when planning is honest, execution is transparent, and citizens participate with a sense of shared responsibility. The future of our towns and cities will depend on decisions taken today in homes, offices, schools, and public institutions. If each person performs his or her duty with sincerity, development will become a living reality rather than a promise repeated on public platforms."
  },
  {
    "id": "exam800-general-hi-01",
    "title": "Exam Pattern 800 Shabd — Samanya Vishay (Hindi)",
    "category": "General",
    "exam": "SSC Grade D / AIIMS / DSSSB",
    "language": "hi",
    "wordCount": 783,
    "voices": {
      "female": {
        "audio": "audio/exam800-general-hi-01-female.mp3",
        "baseWpm": 90.8,
        "durationSec": 517.2
      },
      "male": {
        "audio": "audio/exam800-general-hi-01-male.mp3",
        "baseWpm": 91.4,
        "durationSec": 514.2
      }
    },
    "text": "आधुनिक समय में किसी भी देश की प्रगति केवल बड़ी इमारतों, चौड़ी सड़कों और तेज़ मशीनों से नहीं मापी जाती। असली प्रगति तब दिखाई देती है जब सामान्य नागरिक को स्वच्छ पानी, अच्छी शिक्षा, समय पर चिकित्सा, सुरक्षित यात्रा और ईमानदार प्रशासन उपलब्ध हो। जब जनता को यह विश्वास हो जाता है कि सरकारी व्यवस्था उनके हित में काम कर रही है, तब वे भी अपने कर्तव्यों का पालन अधिक जिम्मेदारी से करने लगते हैं। इसलिए विकास का अर्थ केवल आर्थिक वृद्धि नहीं है, बल्कि जीवन की गुणवत्ता में निरंतर सुधार है।\nशिक्षा किसी भी समाज की सबसे मजबूत नींव होती है। विद्यालय में बच्चे केवल पुस्तकों का ज्ञान नहीं प्राप्त करते, बल्कि अनुशासन, सहयोग, समय का सम्मान और प्रश्न पूछने की आदत भी सीखते हैं। अच्छे शिक्षक विद्यार्थियों में जिज्ञासा जगाते हैं और उन्हें अपने विचार स्पष्ट रूप से व्यक्त करना सिखाते हैं। ग्रामीण क्षेत्रों में भी गुणवत्तापूर्ण शिक्षा उपलब्ध कराना सरकार और समाज दोनों की साझा जिम्मेदारी है। पुस्तकालय, प्रयोगशाला, खेल का मैदान और स्वच्छ शौचालय जैसी सुविधाएँ शिक्षा के वातावरण को बेहतर बनाती हैं। बालिकाओं की शिक्षा पर विशेष ध्यान देना आवश्यक है, क्योंकि शिक्षित माता पूरे परिवार के स्वास्थ्य और भविष्य को सुधारती है।\nस्वास्थ्य सेवाओं का महत्व भी शिक्षा से कम नहीं है। प्राथमिक स्वास्थ्य केंद्र यदि समय पर उपचार, टीकाकरण और पोषण संबंधी सलाह उपलब्ध कराएँ, तो अनेक गंभीर बीमारियों को प्रारंभ में ही रोका जा सकता है। स्वच्छता, संतुलित आहार, नियमित व्यायाम और शुद्ध पेयजल अच्छे स्वास्थ्य की बुनियादी शर्तें हैं। अस्पतालों में डॉक्टरों, नर्सों और अन्य कर्मचारियों की पर्याप्त संख्या होनी चाहिए, ताकि मरीजों को लंबी प्रतीक्षा न करनी पड़े। ग्रामीण क्षेत्रों में चिकित्सा सुविधाएँ बढ़ाने से लोगों को छोटे उपचार के लिए भी दूर शहरों की यात्रा नहीं करनी पड़ेगी।\nपर्यावरण संरक्षण आज प्रत्येक नागरिक का कर्तव्य बन गया है। वृक्षारोपण केवल एक दिन का कार्यक्रम नहीं होना चाहिए, बल्कि लगाए गए पौधों की देखभाल भी नियमित रूप से की जानी चाहिए। नदियों, तालाबों और अन्य जल स्रोतों को प्रदूषण से बचाना आवश्यक है, क्योंकि जल ही जीवन का आधार है। वर्षा जल संचयन, कचरे का पृथक्करण और प्लास्टिक के अनावश्यक उपयोग में कमी लाकर हम पर्यावरण की रक्षा में महत्वपूर्ण योगदान दे सकते हैं। सार्वजनिक परिवहन का उपयोग बढ़ाने से ईंधन की बचत होती है और वायु प्रदूषण भी घटता है।\nडिजिटल सेवाओं ने सरकारी कार्यालयों और नागरिकों के बीच संबंधों को सरल बनाया है। अब अनेक प्रमाण पत्र, आवेदन और भुगतान घर बैठे किए जा सकते हैं, जिससे समय और धन दोनों की बचत होती है। फिर भी यह ध्यान रखना आवश्यक है कि वृद्ध नागरिकों और दूरदराज के क्षेत्रों में रहने वाले लोगों को तकनीक के कारण कठिनाई न हो। सेवा केंद्रों पर सहायता उपलब्ध कराना और लोगों को डिजिटल साक्षरता का प्रशिक्षण देना इस दिशा में उपयोगी कदम हैं। व्यक्तिगत जानकारी की सुरक्षा भी उतनी ही महत्वपूर्ण है, क्योंकि विश्वास टूटने पर लोग नई व्यवस्था से दूर हो जाते हैं।\nरोजगार के अवसर बढ़ाना युवाओं के भविष्य के लिए अत्यंत आवश्यक है। कौशल विकास कार्यक्रमों के माध्यम से युवाओं को लेखा, कंप्यूटर, मशीन संचालन, स्वास्थ्य सेवा, आतिथ्य और मरम्मत जैसे व्यावहारिक कार्यों का प्रशिक्षण दिया जा सकता है। छोटे उद्योगों और स्वयं सहायता समूहों को ऋण तथा विपणन संबंधी सहायता मिलने से स्थानीय स्तर पर रोजगार बढ़ता है। महिलाओं को आर्थिक रूप से आत्मनिर्भर बनाना परिवार और समाज दोनों के लिए लाभदायक है। कार्यस्थल पर सुरक्षा, उचित वेतन और सम्मानजनक व्यवहार प्रत्येक श्रमिक का अधिकार होना चाहिए।\nकृषि और ग्रामीण विकास का क्षेत्र भी राष्ट्रीय प्रगति में महत्वपूर्ण भूमिका निभाता है। किसानों को समय पर बीज, उर्वरक, सिंचाई और उचित मूल्य उपलब्ध हो, तो उनकी आय बढ़ती है और गाँवों में खुशहाली आती है। आधुनिक तकनीक, मृदा परीक्षण और मौसम संबंधी जानकारी का उपयोग करके खेती को अधिक लाभदायक बनाया जा सकता है। भंडारण और परिवहन की अच्छी व्यवस्था से फसल की बर्बादी घटती है तथा उपभोक्ताओं को भी उचित दाम पर खाद्य पदार्थ मिलते हैं। सहकारी समितियाँ किसानों को सामूहिक शक्ति प्रदान करती हैं और उन्हें बिचौलियों पर निर्भरता से मुक्ति दिलाने में सहायता करती हैं। ग्रामीण सड़कों, बिजली और संचार सुविधाओं के विस्तार से गाँव शहरों से जुड़ते हैं और नए अवसर उत्पन्न होते हैं।\nअंत में यह कहा जा सकता है कि देश का उज्ज्वल भविष्य केवल सरकारी योजनाओं से नहीं बनेगा, बल्कि नागरिकों की सक्रिय भागीदारी से बनेगा। जब प्रत्येक व्यक्ति अपने कर्तव्य का पालन ईमानदारी से करेगा, नियमों का सम्मान करेगा और दूसरों के अधिकारों का ध्यान रखेगा, तब विकास का लाभ समाज के अंतिम व्यक्ति तक पहुँचेगा। शिक्षा, स्वास्थ्य, पर्यावरण और रोजगार के क्षेत्र में निरंतर प्रयास ही हमें एक स्वच्छ, सुरक्षित और समृद्ध समाज की ओर ले जा सकते हैं। यही सच्ची प्रगति का मार्ग है और यही हमारी सामूहिक जिम्मेदारी भी है।"
  },
  {
    "id": "exam400-court-hi-01",
    "title": "400 Shabd — Nyayalaya Matter (Hindi)",
    "category": "Court / Legal",
    "exam": "Allahabad HC / DSSSB",
    "language": "hi",
    "wordCount": 408,
    "voices": {
      "female": {
        "audio": "audio/exam400-court-hi-01-female.mp3",
        "baseWpm": 86.2,
        "durationSec": 284.0
      },
      "male": {
        "audio": "audio/exam400-court-hi-01-male.mp3",
        "baseWpm": 87.1,
        "durationSec": 280.9
      }
    },
    "text": "माननीय न्यायालय के समक्ष प्रस्तुत इस प्रकरण में मुख्य प्रश्न यह है कि क्या संबंधित पक्ष को सुनवाई का पर्याप्त अवसर प्रदान किया गया था अथवा नहीं। याचिकाकर्ता के विद्वान अधिवक्ता का कथन है कि आदेश पारित करने से पूर्व उन्हें आवश्यक दस्तावेज उपलब्ध नहीं कराए गए और उनकी आपत्तियों पर विचार भी नहीं किया गया। दूसरी ओर, प्रतिवादी पक्ष का तर्क है कि सभी नोटिस नियमानुसार भेजे गए थे और याचिकाकर्ता स्वयं निर्धारित तिथियों पर उपस्थित नहीं हुए। दोनों पक्षों के तर्क सुनने के पश्चात न्यायालय ने अभिलेख का सावधानीपूर्वक परीक्षण किया।\nअभिलेख से यह स्पष्ट होता है कि नोटिस पंजीकृत डाक द्वारा भेजा गया था और उसकी प्राप्ति की सूचना भी कार्यालय में उपलब्ध है। किंतु जिस रिपोर्ट के आधार पर अंतिम आदेश पारित किया गया, उसकी प्रति याचिकाकर्ता को उपलब्ध कराए जाने का कोई स्पष्ट प्रमाण अभिलेख में नहीं है। न्याय के सिद्धांत के अनुसार, किसी भी व्यक्ति के विरुद्ध निर्णय लेने से पूर्व उसे उन तथ्यों की जानकारी दी जानी चाहिए जिनके आधार पर निर्णय लिया जा रहा है। प्राकृतिक न्याय का यह सिद्धांत प्रशासनिक और न्यायिक दोनों प्रकार की कार्यवाहियों में समान रूप से लागू होता है।\nन्यायालय का मत है कि केवल औपचारिक नोटिस भेज देना ही पर्याप्त नहीं होता। संबंधित पक्ष को अपना पक्ष प्रभावी ढंग से प्रस्तुत करने का वास्तविक अवसर मिलना चाहिए। यदि महत्वपूर्ण दस्तावेज उपलब्ध न कराए जाएँ, तो सुनवाई का उद्देश्य ही समाप्त हो जाता है। साथ ही यह भी आवश्यक है कि प्रत्येक पक्ष निर्धारित तिथि पर उपस्थित होकर कार्यवाही में सहयोग करे।\nइन परिस्थितियों को ध्यान में रखते हुए न्यायालय ने विवादित आदेश को निरस्त कर दिया और प्रकरण को संबंधित प्राधिकारी के समक्ष पुनः विचार हेतु भेज दिया। प्राधिकारी को निर्देश दिया गया है कि वह सभी आवश्यक दस्तावेजों की प्रति याचिकाकर्ता को उपलब्ध कराए, लिखित आपत्तियाँ प्राप्त करे और सुनवाई का उचित अवसर देने के पश्चात कारण सहित नया आदेश पारित करे। यह संपूर्ण कार्यवाही निर्धारित समय सीमा के भीतर पूरी की जाएगी, ताकि प्रकरण अनावश्यक रूप से लंबित न रहे।\nन्यायालय ने यह भी स्पष्ट किया कि इस आदेश से प्रकरण के गुण दोष पर कोई अंतिम मत व्यक्त नहीं किया गया है। संबंधित प्राधिकारी सभी तथ्यों और साक्ष्यों पर स्वतंत्र रूप से विचार करेगा तथा विधि के अनुसार निर्णय लेगा। दोनों पक्षों को निर्देश दिया जाता है कि वे कार्यवाही में पूर्ण सहयोग करें और अनावश्यक विलंब से बचें। इस प्रकार याचिका का निस्तारण उपरोक्त निर्देशों के साथ किया जाता है।"
  },
  {
    "id": "exam400-office-en-01",
    "title": "400 Shabd — Office Matter (English)",
    "category": "Office / Administrative",
    "exam": "DSSSB Grade D / Allahabad HC",
    "language": "en",
    "wordCount": 418,
    "voices": {
      "female": {
        "audio": "audio/exam400-office-en-01-female.mp3",
        "baseWpm": 94.5,
        "durationSec": 265.3
      },
      "male": {
        "audio": "audio/exam400-office-en-01-male.mp3",
        "baseWpm": 92.0,
        "durationSec": 272.7
      }
    },
    "text": "The annual review meeting of the department was held on Monday in the conference hall under the chairmanship of the Director. Officers from all sections attended the meeting and presented reports on the work completed during the previous quarter. The Director appreciated the efforts made by the staff in clearing pending files and improving the response time for public grievances. At the same time, he pointed out that delays still occur in cases where information is awaited from field offices. He directed all section officers to review such cases every week and to bring serious difficulties to the notice of the administration without delay.\nIt was decided that a central register will be maintained for recording the receipt and disposal of important references. Each section will update the register daily and the supervisory officer will examine it every Friday. Special attention will be given to references received from senior offices and to matters involving court directions or public complaints. The Director also emphasised that noting on files should be clear, brief, and based on facts. Unnecessary correspondence should be avoided, and decisions should be recorded with reasons so that the record remains complete and transparent.\nThe meeting also discussed the training needs of newly recruited staff. It was agreed that a short orientation programme will be organised next month covering office procedure, record management, computer applications, and conduct rules. Senior officers will act as resource persons and will share practical experience with the participants. In addition, a help desk will be set up in the establishment section to guide employees regarding leave, service records, and welfare matters.\nThe finance section reported that expenditure during the quarter remained within the sanctioned budget and that no major audit objection was pending. Officers were requested to submit bills and supporting documents in time so that payments to vendors and employees are not delayed. It was also decided that monthly statements will be circulated to all sections for verification before final submission.\nRegarding infrastructure, the administration informed that repair work in the record room will begin shortly and alternative arrangements have been made for safe storage of files. All sections were asked to complete the weeding out of old records according to the prescribed schedule and to prepare lists of files due for review. The Director concluded the meeting by reminding everyone that courtesy towards visitors, punctuality, and teamwork are essential for maintaining public trust. The next review meeting will be held after three months to assess progress on the decisions taken."
  },
  {
    "id": "exam1000-office-en-01",
    "title": "Grade C Pattern 1000 Shabd — Office Matter (English)",
    "category": "Office / Administrative",
    "exam": "SSC Grade C / AIIMS PA",
    "language": "en",
    "wordCount": 999,
    "voices": {
      "female": {
        "audio": "audio/exam1000-office-en-01-female.mp3",
        "baseWpm": 87,
        "durationSec": 692
      },
      "male": {
        "audio": "audio/exam1000-office-en-01-male.mp3",
        "baseWpm": 89,
        "durationSec": 675
      }
    },
    "text": "Good administration is not measured only by the number of schemes that are announced from time to time. It is measured by the manner in which ordinary work is performed in offices every day, by the courtesy shown to visitors, and by the promptness with which files are examined and decisions are communicated to the persons concerned. In a large public office, thousands of letters, applications, reports and proposals are received during the course of a year. If these papers are allowed to accumulate without proper examination, delay becomes a habit and public confidence begins to decline. Therefore, every officer and every member of the staff must understand that timely disposal is not a favour to the citizen but a basic duty of the administration.\n\nThe first requirement of an efficient office is a clear and simple system of work. Every section should know the subjects allotted to it, the authority competent to take a decision, and the time within which a case should ordinarily be disposed of. A well maintained register, whether in physical form or on a computer, helps the office to trace the movement of every file. It should be possible at any moment to know where a particular case is pending, since when it has been pending, and what action is required next. Such transparency not only improves supervision but also protects honest employees, because the record speaks for itself.\n\nWith the growth of digital technology, the nature of office work has changed considerably during the last few years. Many services which earlier required repeated visits to government buildings are now available through online portals. Applications can be submitted from home, fees can be paid through electronic means, and the progress of a request can be watched without standing in a queue. This change has brought convenience to the public, but it has also placed a new responsibility upon the administration. Online systems must remain simple, reliable and accessible to persons who are not very familiar with computers. Help desks should be maintained at suitable places, and clear instructions should be displayed in easy language.\n\nAt the same time, the introduction of computers does not by itself guarantee efficiency. If old procedures are merely transferred to a new machine, the same delays will continue in a different form. The real benefit of digitisation is obtained when unnecessary steps are removed, duplicate records are avoided, and information already available with one section is not demanded again from the applicant. Departments should examine their forms and procedures from time to time and ask whether every column, every certificate and every signature is truly necessary.\n\nTraining of personnel is another important aspect of administrative reform. Rules and instructions change frequently, and new schemes are introduced with new conditions and new methods of reporting. Unless employees are given proper training, they cannot be expected to implement these changes correctly. It should help the staff to understand the purpose of a scheme, the difficulties likely to arise in the field, and the manner in which those difficulties should be reported to higher authorities. Officers who work in direct contact with the public require special attention, because their conduct creates the first impression of the administration. Patience, clarity and respectful behaviour are as important as knowledge of rules.\n\nCoordination between different departments is often the weakest link in the chain of administration. The construction of a school building, for example, may require land from one authority, funds from another, teachers from a third, and water and electricity from still others. If these agencies work without consultation, the building may remain incomplete or may remain unused for want of staff. Regular meetings at the district level, with a clear agenda and recorded decisions, can prevent such waste. Each department should nominate a responsible officer for coordination, and the progress of joint works should be reviewed every month. Where a difficulty cannot be resolved locally, it should be referred promptly to the competent authority instead of being allowed to linger.\n\nFinancial discipline is equally essential for good administration. Public money is collected from the people and must be spent with the same care with which a prudent person spends his own income. Every proposal involving expenditure should clearly state its necessity, its estimated cost, and the benefit expected from it. Purchases should be made through transparent procedures so that fair prices are obtained and no suspicion arises. Accounts must be maintained up to date, and audit objections should be settled without delay. It is sometimes observed that funds are spent hurriedly at the end of the financial year merely to avoid surrender.\n\nGrievance redressal deserves special attention in every office. A name may be wrongly entered, a payment may be delayed, or an application may be rejected for a reason which the applicant does not understand. What matters is how quickly and how fairly the mistake is corrected once it is brought to notice. Every office should provide an easy method for lodging complaints, should acknowledge each complaint, and should inform the complainant about the action taken. Complaints should also be studied as a whole, because a large number of complaints on the same subject usually indicates a defect in the procedure itself.\n\nFinally, it must be remembered that administration is ultimately a human activity. Behind every file there is a person, and behind every rule there is a purpose. Officers should apply rules with understanding and should not allow procedure to defeat the very object for which the procedure was created. Where discretion is available, it should be exercised fairly, consistently and in the public interest. Regular inspection, honest reporting and recognition of good work can create an atmosphere in which employees take pride in their duties. If offices become prompt, transparent and courteous, the citizen will naturally develop trust in public institutions. That trust is the greatest strength of a democratic administration, and it can be earned only through daily conduct, careful work and a sincere desire to serve the people."
  },
  {
    "id": "exam1000-general-hi-01",
    "title": "Grade C Pattern 1000 Shabd — Samanya Vishay (Hindi)",
    "category": "General",
    "exam": "SSC Grade C / AIIMS PA",
    "language": "hi",
    "wordCount": 1000,
    "voices": {
      "female": {
        "audio": "audio/exam1000-general-hi-01-female.mp3",
        "baseWpm": 92,
        "durationSec": 653
      },
      "male": {
        "audio": "audio/exam1000-general-hi-01-male.mp3",
        "baseWpm": 92,
        "durationSec": 653
      }
    },
    "text": "किसी भी समाज की प्रगति केवल उसकी आर्थिक स्थिति से नहीं आंकी जा सकती। वास्तविक प्रगति वह है जिसमें प्रत्येक व्यक्ति को शिक्षा का अवसर मिले, उसका स्वास्थ्य सुरक्षित रहे, उसे स्वच्छ वातावरण प्राप्त हो और वह अपने जीवन के संबंध में सोच समझकर निर्णय ले सके। यदि देश के नागरिक शिक्षित, स्वस्थ और जागरूक होंगे तो वे अपने परिवार, अपने गांव या शहर और अंततः पूरे देश के विकास में सकारात्मक योगदान दे सकेंगे। इसलिए विकास की चर्चा करते समय हमें केवल बड़ी योजनाओं और बड़े भवनों की ओर नहीं देखना चाहिए, बल्कि उन मूलभूत सुविधाओं पर भी ध्यान देना चाहिए जो सामान्य व्यक्ति के दैनिक जीवन को प्रभावित करती हैं।\n\nशिक्षा मनुष्य के जीवन का सबसे महत्वपूर्ण आधार है। शिक्षा केवल पुस्तकों का ज्ञान प्राप्त करना नहीं है, बल्कि यह व्यक्ति को सोचने, समझने और सही तथा गलत के बीच अंतर करने की क्षमता प्रदान करती है। एक शिक्षित व्यक्ति अपने अधिकारों को जानता है, अपने कर्तव्यों को समझता है और समाज में होने वाले परिवर्तनों के प्रति सजग रहता है। प्राथमिक शिक्षा प्रत्येक बच्चे का अधिकार होना चाहिए, क्योंकि यही वह नींव है जिस पर उसका भविष्य खड़ा होता है। यदि बचपन में पढ़ने लिखने और गणित की मूल बातें अच्छी तरह सीख ली जाएं तो आगे की पढ़ाई सरल हो जाती है। इसके विपरीत, प्रारंभिक शिक्षा में कमजोरी रहने पर विद्यार्थी धीरे धीरे पढ़ाई से दूर होने लगता है।\n\nविद्यालयों का वातावरण भी शिक्षा की गुणवत्ता में महत्वपूर्ण भूमिका निभाता है। वहां योग्य शिक्षक, स्वच्छ पेयजल, शौचालय, पुस्तकालय और खेल का मैदान भी होना चाहिए। शिक्षक का व्यवहार विद्यार्थियों के मन पर गहरा प्रभाव डालता है। यदि शिक्षक धैर्य, स्नेह और अनुशासन के साथ पढ़ाए तो बच्चे विद्यालय आने में रुचि लेते हैं। अभिभावकों को भी चाहिए कि वे बच्चों की पढ़ाई पर नियमित ध्यान दें, उनके प्रश्नों का उत्तर देने का प्रयास करें और उन्हें घर पर पढ़ने का उपयुक्त वातावरण उपलब्ध कराएं। शिक्षा केवल विद्यालय की जिम्मेदारी नहीं है, यह परिवार और समाज की साझा जिम्मेदारी है।\n\nस्वास्थ्य भी विकास का उतना ही महत्वपूर्ण पक्ष है। स्वस्थ व्यक्ति ही नियमित रूप से कार्य कर सकता है, पढ़ाई में मन लगा सकता है और अपने परिवार की देखभाल कर सकता है। बीमारी के कारण न केवल धन का व्यय होता है, बल्कि समय और श्रम की भी हानि होती है। इसलिए रोग होने के बाद उपचार की व्यवस्था के साथ साथ रोगों की रोकथाम पर भी ध्यान देना आवश्यक है। स्वच्छ जल पीना, पौष्टिक भोजन करना, नियमित व्यायाम करना और पर्याप्त नींद लेना अच्छे स्वास्थ्य के सरल उपाय हैं। हाथ धोने जैसी छोटी आदतें भी अनेक संक्रामक रोगों से बचाव कर सकती हैं। गांवों और छोटे शहरों में प्राथमिक स्वास्थ्य केंद्रों की स्थिति मजबूत करना विशेष रूप से आवश्यक है, ताकि सामान्य रोगों का उपचार समय पर और निकट स्थान पर मिल सके।\n\nपर्यावरण का संरक्षण आज के समय की सबसे बड़ी आवश्यकताओं में से एक है। पेड़ पौधे हमें शुद्ध वायु देते हैं, वर्षा में सहायता करते हैं, मिट्टी को कटने से बचाते हैं और अनेक जीव जंतुओं को आश्रय प्रदान करते हैं। परंतु बढ़ती जनसंख्या, अनियंत्रित निर्माण और वनों की कटाई के कारण पर्यावरण पर निरंतर दबाव बढ़ रहा है। प्रत्येक नागरिक का कर्तव्य है कि वह कचरा उचित स्थान पर डाले, प्लास्टिक का प्रयोग कम करे, जल का अपव्यय रोके और अपने आस पास हरियाली बढ़ाने में सहयोग करे। पर्यावरण की रक्षा केवल सरकार का कार्य नहीं है, इसमें समाज के प्रत्येक वर्ग की भागीदारी आवश्यक है।\n\nयुवा वर्ग किसी भी देश की सबसे बड़ी शक्ति होता है। युवाओं में ऊर्जा, उत्साह और नई बातें सीखने की क्षमता होती है। यदि उन्हें उचित शिक्षा, कौशल प्रशिक्षण और रोजगार के अवसर मिलें तो वे देश को आगे ले जाने में महत्वपूर्ण भूमिका निभा सकते हैं। आज के समय में केवल डिग्री प्राप्त करना पर्याप्त नहीं है, व्यावहारिक कौशल का महत्व भी बढ़ गया है। कंप्यूटर, तकनीकी कार्य, कृषि की नई विधियां, हस्तशिल्प और सेवा क्षेत्र से जुड़े कौशल युवाओं को आत्मनिर्भर बना सकते हैं। साथ ही युवाओं को समय का सदुपयोग करना चाहिए और नशे तथा अन्य बुरी आदतों से दूर रहना चाहिए। अनुशासन और परिश्रम के बिना प्रतिभा भी अपना पूर्ण फल नहीं दे पाती।\n\nमहिलाओं की शिक्षा और भागीदारी समाज के संतुलित विकास के लिए अनिवार्य है। जब महिलाएं शिक्षित होती हैं तो पूरे परिवार का स्वास्थ्य, बच्चों की शिक्षा और घर की आर्थिक स्थिति में सुधार होता है। महिलाओं को अपने निर्णय स्वयं लेने का अवसर मिलना चाहिए और उन्हें सुरक्षा तथा सम्मान का वातावरण प्राप्त होना चाहिए। ग्रामीण क्षेत्रों में स्व सहायता समूहों के माध्यम से अनेक महिलाएं छोटा व्यवसाय चला रही हैं और परिवार की आय में योगदान दे रही हैं। समाज तभी आगे बढ़ सकता है जब उसके सभी वर्गों को समान अवसर प्राप्त हों और किसी के साथ केवल जन्म या लिंग के आधार पर भेदभाव न किया जाए।\n\nविज्ञान और तकनीक ने हमारे जीवन को अनेक प्रकार से सरल बनाया है। संचार के साधनों से दूर बैठे व्यक्ति से तुरंत संपर्क किया जा सकता है, किसान मौसम की जानकारी प्राप्त कर सकता है और विद्यार्थी घर बैठे अध्ययन सामग्री देख सकता है। मोबाइल फोन और इंटरनेट का अत्यधिक प्रयोग पढ़ाई, नींद और पारिवारिक संबंधों को प्रभावित कर सकता है। झूठी खबरों और भ्रामक संदेशों से भी सावधान रहने की आवश्यकता है। किसी सूचना को आगे बढ़ाने से पहले उसकी सत्यता की जांच कर लेनी चाहिए। तकनीक मनुष्य की सेवा के लिए है, मनुष्य को उसका दास नहीं बनना चाहिए।\n\nअंत में यह कहा जा सकता है कि एक अच्छे समाज का निर्माण केवल कानूनों और योजनाओं से नहीं होता, बल्कि नागरिकों के आचरण से होता है। यदि प्रत्येक व्यक्ति ईमानदारी से अपना कार्य करे, सार्वजनिक संपत्ति की रक्षा करे, दूसरों के अधिकारों का सम्मान करे और आवश्यकता पड़ने पर सहायता के लिए आगे आए तो समाज में विश्वास और सहयोग का वातावरण बनेगा। शिक्षा, स्वास्थ्य, पर्यावरण और नैतिक मूल्यों को साथ लेकर चलने वाला समाज ही स्थायी प्रगति कर सकता है और आने वाली पीढ़ियों के लिए एक बेहतर भविष्य का निर्माण कर सकता है।"
  },
  {
    "id": "exam500-court-en-01",
    "title": "Court Pattern 500 Shabd — Legal Matter (English)",
    "category": "Court / Legal",
    "exam": "Delhi HC PA / Allahabad HC",
    "language": "en",
    "wordCount": 508,
    "voices": {
      "female": {
        "audio": "audio/exam500-court-en-01-female.mp3",
        "baseWpm": 88.7,
        "durationSec": 343.7
      },
      "male": {
        "audio": "audio/exam500-court-en-01-male.mp3",
        "baseWpm": 90.9,
        "durationSec": 335.5
      }
    },
    "text": "This appeal has been filed by the landowners against the award passed by the learned Reference Court, whereby their claim for enhancement of compensation was partly allowed. The land in question was acquired by the State for construction of a public road, and possession was taken after issuance of the requisite notification. The Collector had assessed compensation on the basis of average sale prices of the surrounding area, but the appellants contended that the assessment did not reflect the true market value of the land on the relevant date. It was submitted by learned counsel for the appellants that the acquired land was situated near a developed residential colony and had considerable potential for future development. He further argued that the sale instances relied upon by the Reference Court related to small and inferior parcels, whereas the land of the appellants was level, fertile, and accessible from the main road. According to him, the deduction applied towards development charges was excessive, and no compensation was granted for the trees, tube well, and boundary wall existing on the land at the time of acquisition. Learned counsel appearing for the State, on the other hand, submitted that compensation had been assessed fairly after considering all relevant factors. He contended that the appellants had failed to produce any comparable sale deed of the relevant period and that the enhancement already granted by the Reference Court was more than adequate. It was also argued that a reasonable deduction was necessary because the acquired land required substantial expenditure for levelling, laying of roads, and provision of basic amenities before it could be used for residential purposes. Having heard learned counsel for the parties and having examined the evidence on record, this Court finds that the location and potential of the acquired land were not given due weight by the courts below. The evidence clearly shows that residential houses, shops, and a school existed in the vicinity before the notification was issued. At the same time, the appellants cannot claim the price of a fully developed plot for agricultural land, and a moderate deduction towards development is therefore justified. This Court also notices that the appellants were deprived of their principal source of livelihood and were compelled to pursue prolonged litigation for securing just and fair compensation for the land acquired from them for a public purpose. In view of the above discussion, the market value of the acquired land is enhanced, and the appellants shall also be entitled to compensation for the trees and other structures proved on record. They shall further be entitled to solatium, additional amount, and interest in accordance with law from the date of taking possession until payment is made. The respondents are directed to calculate the enhanced amount and deposit the same before the executing court within a period of three months. The appeal is accordingly allowed in part, and the impugned award shall stand modified to the extent indicated above. There shall be no order as to costs in the facts and circumstances of the present case."
  },
  {
    "id": "exam550-court-en-01",
    "title": "Court Pattern 550 Shabd — Legal Matter (English)",
    "category": "Court / Legal",
    "exam": "Delhi HC SPA",
    "language": "en",
    "wordCount": 551,
    "voices": {
      "female": {
        "audio": "audio/exam550-court-en-01-female.mp3",
        "baseWpm": 92.8,
        "durationSec": 356.1
      },
      "male": {
        "audio": "audio/exam550-court-en-01-male.mp3",
        "baseWpm": 91.4,
        "durationSec": 361.6
      }
    },
    "text": "This criminal appeal has been preferred by the appellant against the judgment of the learned trial court, whereby he was convicted for the offence of causing grievous hurt and sentenced to undergo rigorous imprisonment for a period of three years. The case of the prosecution, in brief, was that a dispute arose between the appellant and the complainant over the use of a common passage, and during the course of the quarrel the appellant allegedly struck the complainant with an iron rod. The complainant was taken to the hospital, where the medical officer recorded injuries on his arm and shoulder and opined that one of the injuries was grievous in nature. After completion of investigation, a charge sheet was filed, charges were framed, and the appellant pleaded not guilty and claimed trial. Learned counsel for the appellant submitted that the prosecution had failed to prove its case beyond reasonable doubt. He pointed out that the two independent witnesses cited in the charge sheet did not support the prosecution version and were declared hostile during trial. It was further argued that there were material contradictions between the statement of the complainant recorded by the police and his deposition before the court regarding the time, place, and manner of the occurrence. According to learned counsel, the alleged weapon was never recovered, the medical evidence did not clearly establish the nature of the injury, and the possibility of the complainant having suffered injury in a fall could not be ruled out. Learned counsel for the State, on the other hand, contended that the testimony of the complainant was consistent on all material aspects and was duly corroborated by the medical record. He submitted that minor variations in the statements of witnesses were natural after a lapse of time and did not affect the core of the prosecution case. It was also argued that the hostility of independent witnesses, who belonged to the same village as the appellant, could not by itself discredit the injured witness, whose presence at the spot was not in dispute. Having carefully examined the entire evidence, this Court is of the opinion that the prosecution version suffers from serious infirmities. The complainant changed his account on important particulars, the independent witnesses did not support the allegation, and no recovery was effected at the instance of the appellant. The medical opinion was also expressed in guarded language and did not conclusively connect the injury with the alleged weapon. In a criminal trial, suspicion, however strong, cannot take the place of proof, and where two views are reasonably possible, the view favourable to the accused must be adopted. It is a settled principle that the prosecution must stand on its own legs and cannot derive advantage from the weakness, if any, in the defence version of the accused. The benefit of doubt must therefore go to the appellant. Accordingly, the appeal is allowed, the judgment of conviction and the order of sentence passed by the trial court are set aside, and the appellant is acquitted of the charge framed against him. His bail bonds shall stand discharged, and the fine, if already deposited by him, shall be refunded in accordance with law. The trial court record be sent back forthwith along with a copy of this judgment for necessary compliance and information."
  }
];
