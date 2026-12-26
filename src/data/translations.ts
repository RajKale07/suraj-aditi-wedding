import type { Language } from './weddingData';

export interface TranslationStrings {
  envelope: {
    invocation: string;
    invited: string;
    coupleDisplay: string;
    subline: string;
    openButton: string;
    tapShort: string;
    chooseLanguagePrompt: string;
    continueMarathi: string;
    continueEnglish: string;
  };
  welcome: {
    badge: string;
    introQuote: string;
    scrollCue: string;
  };
  couple: {
    groomLabel: string;
    brideLabel: string;
    invitationText: string;
  };
  countdown: {
    heading: string;
    subheading: string;
    days: string;
    hours: string;
    minutes: string;
    seconds: string;
    muhuratBadge: string;
    weddingDayTitle: string;
    weddingDaySubtitle: string;
  };
  events: {
    heading: string;
    subheading: string;
    mainMuhuratTag: string;
    timeLabel: string;
    venueLabel: string;
  };
  venue: {
    heading: string;
    subheading: string;
    getDirections: string;
    mapTitle: string;
    addressLabel: string;
  };
  audio: {
    play: string;
    pause: string;
    mute: string;
    unmute: string;
    unavailableHint: string;
  };
  footer: {
    craftedWithBlessings: string;
    awaitingPresence: string;
    withRegards: string;
  };
}

export const TRANSLATIONS: Record<Language, TranslationStrings> = {
  mr: {
    envelope: {
      invocation: '॥ श्री गणेशाय नमः ॥',
      invited: 'सस्नेह निमंत्रण',
      coupleDisplay: 'सूरज आणि अदिती',
      subline: 'शुक्रवार, २९ जानेवारी २०२७ • दुपारी १२:०७ वा.',
      openButton: 'निमंत्रण उघडा',
      tapShort: 'उघडण्यासाठी टॅप करा',
      chooseLanguagePrompt: 'पुढे जाण्यासाठी भाषा निवडा / Choose Language',
      continueMarathi: 'मराठी मध्ये पहा',
      continueEnglish: 'Continue in English',
    },
    welcome: {
      badge: 'मंगलमय आमंत्रण',
      introQuote:
        'ईश्वरकृपेने आणि वडीलधाऱ्यांच्या आशीर्वादाने, आमच्या कुटुंबातील या आनंदी सोहळ्यास आपली स्नेहपूर्ण उपस्थिती प्रार्थनीय आहे.',
      scrollCue: 'खाली पहा',
    },
    couple: {
      groomLabel: 'चि. वर',
      brideLabel: 'चि. सौ. कां. वधू',
      invitationText:
        'यांचा शुभविवाह सोहळा शुक्रवार, दि. २९ जानेवारी २०२७ रोजी दुपारी १२ वाजून ०७ मिनिटांनी आयोजित केला आहे. तरी आपण सहकुटुंब सहपरिवार उपस्थित राहून वधू-वरांस शुभाशीर्वाद द्यावेत, ही नम्र विनंती.',
    },
    countdown: {
      heading: 'शुभमुहूर्ताची प्रतीक्षा',
      subheading: 'मंगल परिणय सोहळ्यास उर्वरित कालावधी',
      days: 'दिवस',
      hours: 'तास',
      minutes: 'मिनिटे',
      seconds: 'सेकंद',
      muhuratBadge: 'शुभमुहूर्त: शुक्रवार, २९ जानेवारी २०२७ • दुपारी १२:०७ वा.',
      weddingDayTitle: '॥ शुभमंगल सावधान ॥ आजचा मंगल दिन!',
      weddingDaySubtitle:
        'सूरज आणि अदिती यांच्या नवजीवनाच्या सुंदर प्रवासास आपल्या आशीर्वादाने प्रारंभ होत आहे.',
    },
    events: {
      heading: 'मंगल सोहळे व वेळापत्रक',
      subheading: 'दिनांक, शुभप्रसंग आणि मुहूर्त वेळ',
      mainMuhuratTag: 'मुख्य विवाह मुहूर्त',
      timeLabel: 'वेळ',
      venueLabel: 'स्थळ',
    },
    venue: {
      heading: 'विवाह स्थळ',
      subheading: 'आपल्या स्वागतासाठी आम्ही आतुर आहोत',
      getDirections: 'दिशा पहा (Google Maps)',
      mapTitle: 'विवाह स्थळ नकाशा — मधुरा मल्टिपर्पज हॉल, बाळे, सोलापूर',
      addressLabel: 'पत्ता',
    },
    audio: {
      play: 'संगीत सुरू करा',
      pause: 'संगीत थांबवा',
      mute: 'आवाज बंद करा',
      unmute: 'आवाज सुरू करा',
      unavailableHint: 'मंगल संगीत',
    },
    footer: {
      craftedWithBlessings: '॥ श्री गणेशाय नमः ॥ • सूरज ❤️ अदिती • २९ जानेवारी २०२७',
      awaitingPresence: 'आपल्या स्नेहपूर्ण उपस्थितीची व शुभाशीर्वादाची नम्र प्रतीक्षा!',
      withRegards: 'आपले नम्र — शिंदे व जेवळे परिवार',
    },
  },
  en: {
    envelope: {
      invocation: '॥ श्री गणेशाय नमः ॥',
      invited: "You're Invited",
      coupleDisplay: 'Suraj & Aditi',
      subline: 'Friday, 29 January 2027 • 12:07 PM',
      openButton: 'OPEN INVITATION',
      tapShort: 'TAP TO OPEN',
      chooseLanguagePrompt: 'Choose Language / भाषा निवडा',
      continueMarathi: 'मराठी मध्ये पहा',
      continueEnglish: 'Continue in English',
    },
    welcome: {
      badge: 'Auspicious Invitation',
      introQuote:
        'With the grace of the Almighty and the blessings of our elders, we warmly invite you to grace the sacred wedding celebration of our families.',
      scrollCue: 'Scroll down',
    },
    couple: {
      groomLabel: 'Groom',
      brideLabel: 'Bride',
      invitationText:
        'Solicit your gracious presence and blessings on the auspicious occasion of their wedding ceremony on Friday, 29 January 2027 at 12:07 PM.',
    },
    countdown: {
      heading: 'Counting Down to the Muhurat',
      subheading: 'Every moment brings us closer to the sacred union',
      days: 'Days',
      hours: 'Hours',
      minutes: 'Minutes',
      seconds: 'Seconds',
      muhuratBadge: 'Muhurat: Friday, 29 January 2027 • 12:07 PM IST',
      weddingDayTitle: '॥ शुभमंगल सावधान ॥ The Auspicious Day is Here!',
      weddingDaySubtitle:
        'Suraj and Aditi begin their lifelong journey together surrounded by your blessings and love.',
    },
    events: {
      heading: 'Wedding Occasions & Timings',
      subheading: 'Dates, auspicious ceremonies, and schedule',
      mainMuhuratTag: 'Wedding Muhurat',
      timeLabel: 'Time',
      venueLabel: 'Venue',
    },
    venue: {
      heading: 'Wedding Venue',
      subheading: 'We look forward to welcoming you with warmth',
      getDirections: 'Get Directions',
      mapTitle: 'Wedding Venue Map — Madhura Multipurpose Hall, Bale, Solapur',
      addressLabel: 'Venue Address',
    },
    audio: {
      play: 'Play music',
      pause: 'Pause music',
      mute: 'Mute music',
      unmute: 'Unmute music',
      unavailableHint: 'Wedding Melody',
    },
    footer: {
      craftedWithBlessings: '॥ श्री गणेशाय नमः ॥ • Suraj ❤️ Aditi • 29 January 2027',
      awaitingPresence: 'Eagerly awaiting your gracious presence & heartfelt blessings!',
      withRegards: 'Warmest Regards — Both Families',
    },
  },
};
