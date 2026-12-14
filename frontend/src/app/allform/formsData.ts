export type FormCategory = "id_card" | "khidmat" | "welfare";

export type AddresseeType = "gadinashin" | "coordinator" | "welfare_secretary";

export interface DarbarFormConfig {
  id: number;
  code: string;
  category: FormCategory;
  categoryLabel: string;
  shortTitle: string;
  subject: string;
  addresseeType: AddresseeType;
  addresseeLines: string[];
  hasRegularCasualCheck?: boolean;
  hasVoluntaryKhidmatField?: boolean;
  dateBeforeSign?: boolean;
  idAfterMother?: boolean;
  blankFieldsHint?: string;
  // Body rendering mode
  bodyType:
    | "dotted_reason"
    | "location_change"
    | "welfare_increase"
    | "id_card_new"
    | "id_card_renew";
  introBeforeCheck?: string;
  introAfterCheck?: string;
  plainIntro?: string;
  closingText: string;
  reasonPlaceholder?: string;
}

const COMMON_OFFICE_LINES = [
  "চন্দ্রপাড়া পাক দরবার শরীফ",
  "চন্দ্রপাড়া শরীফ, সদরপুর, ফরিদপুর।",
  "কেন্দ্রীয় দপ্তর শরীফ : ৮৮ উত্তর বিশিল, ব্লক-ক, রোড নং-৭",
  "সেকশন-১ মিরপুর, ঢাকা-১২১৬।",
];

export const ADDRESSEE_MAP: Record<AddresseeType, string[]> = {
  gadinashin: [
    "হযরত গদীনশীন চন্দ্রপুরী (মা:আ:) আল-ওয়সী",
    ...COMMON_OFFICE_LINES,
  ],
  coordinator: ["প্রধান সমন্বয়কারী", ...COMMON_OFFICE_LINES],
  welfare_secretary: [
    "সচিব",
    "হযরত শাহ্ চন্দ্রপুরী জাকের কল্যাণ ফাউন্ডেশন",
    ...COMMON_OFFICE_LINES,
  ],
};

export const DARBAR_FORMS: DarbarFormConfig[] = [
  {
    id: 1,
    code: "০১",
    category: "id_card",
    categoryLabel: "আনসার আইডি কার্ড",
    shortTitle: "আই ডি কার্ড ভাঙ্গা / নষ্ট / হারিয়ে যাওয়া",
    subject: "বিষয়ঃ আনসার আই ডি কার্ড ভাঙ্গা / নষ্ট / হারিয়ে যাওয়া প্রসঙ্গে।",
    addresseeType: "gadinashin",
    addresseeLines: ADDRESSEE_MAP.gadinashin,
    hasRegularCasualCheck: true,
    hasVoluntaryKhidmatField: true,
    bodyType: "dotted_reason",
    introBeforeCheck:
      "বিনীত নিবেদন এই যে আমি পাক দরবার শরীফে বিগত অনুষ্ঠান গুলোতে",
    introAfterCheck:
      "আনসার হিসেবে খেদমত করেছি। এখন আমার আনসার আই ডি কার্ডটি",
    closingText:
      "অতএব আগামী অনুষ্ঠান সমূহে খেদমত করার উদ্দেশ্যে সৈয়দজির পাক কদমে আরজী পেশ করছি।",
    reasonPlaceholder: "কার্ড ভাঙ্গা / নষ্ট / হারিয়ে যাওয়ার কারণ ও বিবরণ লিখুন...",
  },
  {
    id: 2,
    code: "০২",
    category: "khidmat",
    categoryLabel: "খেদমত ও স্থান পরিবর্তন",
    shortTitle: "যোগাযোগের স্থান পরিবর্তন",
    subject: "বিষয়ঃ যোগাযোগের স্থান পরিবর্তন প্রসঙ্গে।",
    addresseeType: "coordinator",
    addresseeLines: ADDRESSEE_MAP.coordinator,
    dateBeforeSign: true,
    bodyType: "location_change",
    closingText:
      "অতএব আপনার মাধ্যমে মহান সৈয়দজির পাক কদম মোবারকে খেদমত করার দয়া ভিক্ষা চাই।",
    reasonPlaceholder: "বর্তমান ঠিকানা ও নতুন যোগাযোগের স্থান সম্পর্কে লিখুন...",
  },
  {
    id: 3,
    code: "০৩",
    category: "welfare",
    categoryLabel: "জাকের কল্যাণ ফাউন্ডেশন",
    shortTitle: "কল্যাণ ফাউন্ডেশনের খেদমত থেকে স্থগিত",
    subject:
      "বিষয়ঃ হযরত শাহ্ চন্দ্রপুরী জাকের কল্যাণ ফাউন্ডেশন এর খেদমত থেকে স্থগিত প্রসঙ্গে।",
    addresseeType: "welfare_secretary",
    addresseeLines: ADDRESSEE_MAP.welfare_secretary,
    bodyType: "dotted_reason",
    plainIntro:
      "বিনীত নিবেদন এই যে আমি পাক দরবার শরীফে নিয়মিত কল্যাণ খেদমত করেছি। এখন আমার",
    closingText:
      "অতএব আমাকে জাকের কল্যাণ ফাউন্ডেশন খেদমত থেকে স্থগিত করার আরজী পেশ করছি।",
    reasonPlaceholder: "খেদমত থেকে স্থগিত হওয়ার কারণ লিখুন...",
  },
  {
    id: 4,
    code: "০৪",
    category: "welfare",
    categoryLabel: "জাকের কল্যাণ ফাউন্ডেশন",
    shortTitle: "কল্যাণ ফাউন্ডেশনের খেদমত বৃদ্ধি",
    subject:
      "বিষয়ঃ হযরত শাহ্ চন্দ্রপুরী জাকের কল্যাণ ফাউন্ডেশনের খেদমত বৃদ্ধি প্রসঙ্গে।",
    addresseeType: "welfare_secretary",
    addresseeLines: ADDRESSEE_MAP.welfare_secretary,
    bodyType: "welfare_increase",
    closingText:
      "অতএব আপনার মাধ্যমে মহান সৈয়দজির পাক কদম মোবারকে খেদমত করার দয়া ভিক্ষা চাই।",
  },
  {
    id: 5,
    code: "০৫",
    category: "id_card",
    categoryLabel: "আনসার আইডি কার্ড",
    shortTitle: "আনসার আই ডি কার্ড জমা দেওয়া",
    subject: "বিষয়ঃ আনসার আই ডি কার্ড জমা দেওয়া প্রসঙ্গে।",
    addresseeType: "gadinashin",
    addresseeLines: ADDRESSEE_MAP.gadinashin,
    hasRegularCasualCheck: true,
    idAfterMother: true,
    bodyType: "dotted_reason",
    introBeforeCheck:
      "বিনীত নিবেদন এই যে আমি পাক দরবার শরীফের বিগত অনুষ্ঠানগুলোতে",
    introAfterCheck: "আনসার হিসাবে খেদমত করেছি। এখন আমার",
    closingText:
      "অতএব আমার আনসার আই ডি কার্ডটি জমা রাখার জন্য আরজি পেশ করছি।",
    reasonPlaceholder: "আই ডি কার্ড জমা দেওয়ার কারণ লিখুন...",
  },
  {
    id: 6,
    code: "০৬",
    category: "id_card",
    categoryLabel: "আনসার আইডি কার্ড",
    shortTitle: "আনসার আই ডি কার্ড এর জন্য আবেদন",
    subject: "বিষয়ঃ আনসার আই ডি কার্ড এর জন্য আবেদন।",
    addresseeType: "gadinashin",
    addresseeLines: ADDRESSEE_MAP.gadinashin,
    hasRegularCasualCheck: true,
    hasVoluntaryKhidmatField: true,
    bodyType: "id_card_new",
    closingText:
      "অতএব আগামী অনুষ্ঠান সমূহে খেদমত করার উদ্দেশ্যে সৈয়দজির পাক কদমে আরজী পেশ করছি।",
  },
  {
    id: 7,
    code: "০৭",
    category: "id_card",
    categoryLabel: "আনসার আইডি কার্ড",
    shortTitle: "আনসার আই ডি কার্ড এর মেয়াদ বাড়ানো",
    subject: "বিষয়ঃ আনসার আই ডি কার্ড এর মেয়াদ বাড়ানো প্রসঙ্গে।",
    addresseeType: "gadinashin",
    addresseeLines: ADDRESSEE_MAP.gadinashin,
    hasRegularCasualCheck: true,
    hasVoluntaryKhidmatField: true,
    bodyType: "id_card_renew",
    closingText:
      "অতএব আগামী অনুষ্ঠান সমূহে খেদমত করার উদ্দেশ্যে সৈয়দজির পাক কদমে আরজী পেশ করছি।",
  },
  {
    id: 8,
    code: "০৮",
    category: "khidmat",
    categoryLabel: "খেদমত ও স্থান পরিবর্তন",
    shortTitle: "আনসার খেদমতে অনুপস্থিত থাকার প্রসঙ্গে",
    subject: "বিষয়ঃ আনসার খেদমতে অনুপস্থিত থাকার প্রসঙ্গে।",
    addresseeType: "coordinator",
    addresseeLines: ADDRESSEE_MAP.coordinator,
    hasRegularCasualCheck: true,
    bodyType: "dotted_reason",
    introBeforeCheck:
      "বিনীত নিবেদন এই যে আমি পাক দরবার শরীফের সকল অনুষ্ঠানে",
    introAfterCheck: "আনসার হিসাবে খেদমত করে আসছি। এখন আমার",
    closingText:
      "অতএব খেদমতে অনুপস্থিত থাকার কারনে সৈয়দজি পাক কদম মোবারকে ক্ষমা ভিক্ষা চাই।",
    reasonPlaceholder: "অনুপস্থিত থাকার কারণ লিখুন...",
  },
  {
    id: 9,
    code: "০৯",
    category: "khidmat",
    categoryLabel: "খেদমত ও স্থান পরিবর্তন",
    shortTitle: "পুনরায় খেদমত করা প্রসঙ্গে",
    subject: "বিষয়ঃ পুনরায় খেদমত করা প্রসঙ্গে।",
    addresseeType: "gadinashin",
    addresseeLines: ADDRESSEE_MAP.gadinashin,
    hasVoluntaryKhidmatField: true,
    bodyType: "dotted_reason",
    plainIntro:
      "বিনীত নিবেদন এই যে আমি পাক দরবার শরীফে নিয়মিত কল্যাণ ও আনসার খেদমত করে আসছি। কিন্তু বিগত দিনে",
    closingText:
      "অতএব আগামী অনুষ্ঠান সমূহে খেদমত করার উদ্দেশ্যে সৈয়দজির পাক কদমে আরজী পেশ করছি।",
    reasonPlaceholder: "বিগত দিনে অনুপস্থিতির কারণ ও পুনরায় খেদমতের বিবরণ লিখুন...",
  },
];
