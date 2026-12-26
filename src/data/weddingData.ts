import { publicAsset } from '../utils/assets';

export type Language = 'mr' | 'en';

export interface BilingualText {
  mr: string;
  en: string;
}

export interface DeityInvocation {
  id: string;
  text: BilingualText;
  isPrimary?: boolean;
}

export interface WeddingEvent {
  id: string;
  title: BilingualText;
  subtitle: BilingualText;
  dayShort: BilingualText;
  dateDisplay: BilingualText;
  timeDisplay: BilingualText;
  venueNote: BilingualText;
  accent: 'haldi' | 'vivah' | 'bhojan';
  featured?: boolean;
}

export const WEDDING_DATA = {
  couple: {
    groom: { mr: 'चि. सूरज', en: 'Suraj' },
    bride: { mr: 'चि. सौ. कां. अदिती', en: 'Aditi' },
    groomFirstName: { mr: 'सूरज', en: 'Suraj' },
    brideFirstName: { mr: 'अदिती', en: 'Aditi' },
    shubhvivahTitle: { mr: '॥ शुभविवाह ॥', en: 'Shubh Vivah' },
    // Verbatim Marathi lineage/parent details shown right under the names in Marathi only
    groomLineageMr: [
      'कै. यादवराव विठ्ठल शिंदे (राजेगांवकर) यांचे नातू,',
      'सौ. सरोजनी व श्री. स्वामीराव यादवराव शिंदे (राजेगांवकर) यांचे सुपुत्र.',
    ],
    brideLineageMr: [
      'कै. तात्याराव सादु जेवळे यांची नात,',
      'श्री. सुरेखा व श्री. देविदास तात्याराव जेवळे यांची द्वितीय कन्या.',
    ],
    groomPhotoUrl: publicAsset('images/groom.jpg'),
    bridePhotoUrl: publicAsset('images/bride.jpg'),
  },

  // Exact wedding muhurat anchored to IST (+05:30) for accurate local-time countdown
  muhurat: {
    targetIso: '2027-01-29T12:07:00+05:30',
    dateDisplay: {
      mr: 'शुक्रवार, २९ जानेवारी २०२७',
      en: 'Friday, 29 January 2027',
    },
    timeDisplay: {
      mr: 'दुपारी १२:०७ वा.',
      en: '12:07 PM',
    },
  },

  // Sacred Marathi invocations
  deities: [
    {
      id: 'ganesh',
      text: { mr: '॥ श्री गणेशाय नमः ॥', en: 'Shree Ganeshaya Namah' },
      isPrimary: true,
    },
    {
      id: 'siddhayappa',
      text: { mr: '॥ श्री सिद्धयाप्पा प्रसन्न ॥', en: 'Shree Siddhayappa Prasanna' },
    },
    {
      id: 'tuljabhavani',
      text: { mr: '॥ श्री तुळजाभवानी प्रसन्न ॥', en: 'Shree Tuljabhavani Prasanna' },
    },
    {
      id: 'navnath',
      text: { mr: '॥ श्री नवनाथ प्रसन्न ॥', en: 'Shree Navnath Prasanna' },
    },
    {
      id: 'swami-samarth',
      text: { mr: '॥ श्री स्वामी समर्थ प्रसन्न ॥', en: 'Shree Swami Samarth Prasanna' },
    },
  ] satisfies DeityInvocation[],

  // Occasions presented directly in royal boxes (Date, Occasion, Time)
  events: [
    {
      id: 'haldi-devkarya',
      title: { mr: 'हळदी व देवकार्य', en: 'Haldi & Devkarya' },
      subtitle: {
        mr: 'मांगल्य आणि आनंदाचा सोहळा',
        en: 'Traditional Auspicious Rituals',
      },
      dayShort: { mr: 'गुरुवार', en: 'Thursday' },
      dateDisplay: {
        mr: '२८ जानेवारी २०२७',
        en: '28 January 2027',
      },
      timeDisplay: {
        mr: 'सायंकाळी ७:०० वा.',
        en: '7:00 PM',
      },
      venueNote: {
        mr: 'मधुरा मल्टिपर्पज हॉल, बाळे, सोलापूर',
        en: 'Madhura Multipurpose Hall, Bale, Solapur',
      },
      accent: 'haldi',
    },
    {
      id: 'wedding-ceremony',
      title: { mr: 'शुभविवाह सोहळा', en: 'Wedding Ceremony' },
      subtitle: {
        mr: 'गोरज व मंगलाष्टक शुभमुहूर्त',
        en: 'Sacred Vedic Vivah Muhurat',
      },
      dayShort: { mr: 'शुक्रवार', en: 'Friday' },
      dateDisplay: {
        mr: '२९ जानेवारी २०२७',
        en: '29 January 2027',
      },
      timeDisplay: {
        mr: 'दुपारी १२:०७ वा.',
        en: '12:07 PM',
      },
      venueNote: {
        mr: 'मधुरा मल्टिपर्पज हॉल, खेडपाटी, बार्शी रोड, बाळे, सोलापूर',
        en: 'Madhura Multipurpose Hall, Khedpati, Barshi Road, Bale, Solapur',
      },
      accent: 'vivah',
      featured: true,
    },
    {
      id: 'preeti-bhojan',
      title: { mr: 'प्रीती भोजन', en: 'Preeti Bhojan' },
      subtitle: {
        mr: 'स्नेहभोजन व शुभाशीर्वाद',
        en: 'Traditional Wedding Feast',
      },
      dayShort: { mr: 'शुक्रवार', en: 'Friday' },
      dateDisplay: {
        mr: '२९ जानेवारी २०२७',
        en: '29 January 2027',
      },
      timeDisplay: {
        mr: 'सकाळी ११:०० ते दुपारी ३:०० वा.',
        en: '11:00 AM – 3:00 PM',
      },
      venueNote: {
        mr: 'विवाह स्थळी — मधुरा मल्टिपर्पज हॉल, बाळे',
        en: 'At the Wedding Venue — Madhura Multipurpose Hall',
      },
      accent: 'bhojan',
    },
  ] satisfies WeddingEvent[],

  venue: {
    name: {
      mr: 'मधुरा मल्टिपर्पज हॉल',
      en: 'Madhura Multipurpose Hall',
    },
    addressLine1: {
      mr: 'खेडपाटी, बार्शी रोड,',
      en: 'Khedpati, Barshi Road,',
    },
    addressLine2: {
      mr: 'बाळे, सोलापूर.',
      en: 'Bale, Solapur.',
    },
    fullAddressQuery: 'Madhura Multipurpose Hall, Khedpati, Barshi Road, Bale, Solapur',
  },

  closing: {
    title: {
      mr: 'दोन कुटुंबे, एका सुंदर प्रवासाची सुरुवात',
      en: 'Two Families, One Beautiful Beginning',
    },
    message: {
      mr: 'आपल्या वडीलधाऱ्यांच्या आशीर्वादाने आणि दोन्ही कुटुंबांच्या स्नेहाने, या मंगलप्रसंगी आपली स्नेहपूर्ण उपस्थिती हीच आमच्यासाठी खरी भेट आहे.',
      en: 'With the blessings of our elders and the love of our families, we invite you to celebrate this beautiful occasion.',
    },
    signature: {
      mr: 'सूरज ❤️ अदिती',
      en: 'Suraj ❤️ Aditi',
    },
    mantra: {
      mr: '॥ शुभमंगल सावधान ॥',
      en: 'Shubhmangal Savdhan',
    },
  },

  audio: {
    src: publicAsset('audio/wedding-song.mp3'),
    title: {
      mr: 'मंगल शहनाई वादन',
      en: 'Wedding Melody',
    },
  },
} as const;
