// SAMPLE CONTENT for the prototype stage.
// Verse text and translations come from the Quran Foundation and need no review.
// Narrations, examples, action steps and rulings must be reviewed by a knowledgeable
// person before release. Set `reviewed: true` only after that review.

export type ContentType = 'verse' | 'prophetic' | 'generic';

export interface Entry {
  ref: string;
  arabic?: string;
  text: string;
  steps: string[];
  reviewed: boolean;
}

export interface Option {
  type: ContentType;
  title: string;
  hint: string;
}

export const OPTIONS: Option[] = [
  { type: 'verse', title: 'Quranic verse', hint: 'A verse for this moment' },
  { type: 'prophetic', title: 'Prophetic or scholar example', hint: 'From a real life' },
  { type: 'generic', title: 'Everyday example', hint: 'How to put it into action' },
];

export const FEELINGS = [
  { id: 'sad', title: 'Sad' },
  { id: 'angry', title: 'Angry' },
  { id: 'grief', title: 'Grief' },
  { id: 'happy', title: 'Happy' },
  { id: 'belittled', title: 'Belittled' },
  { id: 'humiliated', title: 'Humiliated' },
  { id: 'validation', title: 'Needing validation' },
  { id: 'depressed', title: 'Depressed' },
  { id: 'anxiety', title: 'Anxiety' },
  { id: 'oppressed', title: 'Oppressed' },
  { id: 'excusing', title: 'Excusing those who wrong me' },
  { id: 'apathetic', title: 'Apathetic' },
  { id: 'sexual', title: 'Triggered by sexual content' },
];

export const STAGES = [
  { id: 'pregnancy', title: 'Pregnancy', hint: 'Nausea, worry, missed prayers' },
  { id: 'delivery', title: 'Delivery', hint: 'Labor and surgery' },
  { id: 'postpartum', title: 'Postpartum', hint: 'Recovery and weakness' },
  { id: 'breastfeeding', title: 'Breastfeeding', hint: 'Tired but grateful' },
];

type Content = Record<string, Partial<Record<ContentType, Entry>>>;

export const CONTENT: Content = {
  sad: {
    verse: {
      ref: 'Quran 3:139',
      arabic: 'وَلَا تَهِنُوا وَلَا تَحْزَنُوا',
      text: 'Do not lose heart and do not grieve.',
      steps: ['Tell Allah how you feel, in your own words', 'Do one small good deed today', 'Message someone you trust'],
      reviewed: false,
    },
    generic: {
      ref: 'Everyday example',
      text: 'After a heavy week, Sara felt flat and far from Allah. She stopped waiting to feel better, prayed two rakʿahs anyway, then called her sister.',
      steps: ['Pray, even if it feels empty', 'Reach out to one person', 'Be gentle with the pace of healing'],
      reviewed: false,
    },
  },
  angry: {
    verse: {
      ref: 'Quran 3:134',
      arabic: 'وَٱلْكَـٰظِمِينَ ٱلْغَيْظَ وَٱلْعَافِينَ عَنِ ٱلنَّاسِ',
      text: 'Those who hold back their anger and pardon people.',
      steps: ['Pause before you reply', 'Change your position or leave the room', 'Make wudu'],
      reviewed: false,
    },
    prophetic: {
      ref: 'Sahih al-Bukhari and Muslim',
      text: 'The Prophet ﷺ taught that the strong person is the one who controls himself in anger.',
      steps: ['Count to ten, then speak', 'Say what you need calmly', 'Return to the issue when you are steady'],
      reviewed: false,
    },
    generic: {
      ref: 'Everyday example',
      text: 'Omar was about to send an angry message to a coworker. He put his phone down, made wudu, and wrote a calm reply an hour later.',
      steps: ['Delay your reaction', 'Write it, then wait', 'Reply with the facts only'],
      reviewed: false,
    },
  },
  grief: {
    verse: {
      ref: 'Quran 12:86',
      arabic: 'إِنَّمَآ أَشْكُوا۟ بَثِّى وَحُزْنِىٓ إِلَى ٱللَّهِ',
      text: 'I only complain of my sorrow and grief to Allah.',
      steps: ['Cry; it is not a lack of faith', 'Pour your heart out in dua', 'Let people help you'],
      reviewed: false,
    },
    prophetic: {
      ref: 'Sahih al-Bukhari and Muslim',
      text: 'When his infant son Ibrahim died, the Prophet ﷺ wept and said the eyes shed tears and the heart grieves, and we say only what pleases our Lord.',
      steps: ['Allow yourself to cry', 'Say what pleases Allah, and be honest with Him', 'Remember that grief and faith can sit together'],
      reviewed: false,
    },
    generic: {
      ref: 'Everyday example',
      text: 'After losing her father, Huda could not focus in prayer for weeks. She kept showing up, even for short prayers, and her grief slowly became part of her dua.',
      steps: ['Keep prayers short, but keep them', 'Make dua for the one you lost', 'Share memories with family'],
      reviewed: false,
    },
  },
  humiliated: {
    verse: {
      ref: 'Quran 63:8',
      arabic: 'وَلِلَّهِ ٱلْعِزَّةُ وَلِرَسُولِهِۦ وَلِلْمُؤْمِنِينَ',
      text: 'Honor belongs to Allah, to His Messenger, and to the believers.',
      steps: ['Remember your worth does not come from people', 'Make dua for dignity', 'Step away from those who degrade you'],
      reviewed: false,
    },
    prophetic: {
      ref: 'Seerah: the day at Taif',
      text: 'After he was rejected and stoned at Taif, the Prophet ﷺ turned to Allah in dua, admitting his weakness and asking for His pleasure.',
      steps: ['Take it to Allah first', 'Admit your hurt honestly', 'Ask for strength, not revenge'],
      reviewed: false,
    },
    generic: {
      ref: 'Everyday example',
      text: 'Mariam was mocked in a meeting. Instead of replaying it all night, she prayed, wrote down what she would say next time, and let the rest go.',
      steps: ['Pray, then plan', 'Speak calmly next time', 'Let it go once it is addressed'],
      reviewed: false,
    },
  },
  anxiety: {
    verse: {
      ref: 'Quran 13:28',
      arabic: 'أَلَا بِذِكْرِ ٱللَّهِ تَطْمَئِنُّ ٱلْقُلُوبُ',
      text: 'Truly, in the remembrance of Allah hearts find rest.',
      steps: ['Breathe slowly while saying a short dhikr', 'Write down what you can and cannot control', 'Hand the rest to Allah'],
      reviewed: false,
    },
    generic: {
      ref: 'Everyday example',
      text: 'Before an exam, Bilal’s chest was tight. He wrote down two things he could do, did them, and said tawakkul after each one.',
      steps: ['Do your part', 'Then trust Allah with the result', 'Repeat when the worry returns'],
      reviewed: false,
    },
  },
  pregnancy: {
    verse: {
      ref: 'Quran 2:286',
      arabic: 'لَا يُكَلِّفُ ٱللَّهُ نَفْسًا إِلَّا وُسْعَهَا',
      text: 'Allah does not burden a soul beyond what it can bear.',
      steps: ['Do what you can, and let the rest be forgiven', 'Make short dua while resting', 'Ask a qualified scholar about your situation'],
      reviewed: false,
    },
    generic: {
      ref: 'Everyday example',
      text: 'Aisha was too sick in her first trimester to pray as she used to. She made quiet dua between waves of nausea and felt closer than she expected.',
      steps: ['Remember Allah with your heart', 'Keep dua simple', 'Rest without guilt'],
      reviewed: false,
    },
  },
  delivery: {
    verse: {
      ref: 'Quran 19:25',
      arabic: 'وَهُزِّىٓ إِلَيْكِ بِجِذْعِ ٱلنَّخْلَةِ تُسَـٰقِطْ عَلَيْكِ رُطَبًا جَنِيًّا',
      text: 'Maryam, in labor, was told to shake the palm tree and fresh dates would fall to her.',
      steps: ['Small effort, from the exhausted, is still seen', 'Ask for ease in dua', 'Let others carry what you cannot'],
      reviewed: false,
    },
    generic: {
      ref: 'Everyday example',
      text: 'Before surgery, Layla repeated one short dua with her husband and felt calmer going in.',
      steps: ['Choose one short dua', 'Share it with someone beside you', 'Ask them to recite it for you'],
      reviewed: false,
    },
  },
  postpartum: {
    verse: {
      ref: 'Quran 65:7',
      arabic: 'سَيَجْعَلُ ٱللَّهُ بَعْدَ عُسْرٍ يُسْرًا',
      text: 'Allah will bring ease after hardship.',
      steps: ['Rest is part of recovery', 'Whisper dhikr while lying down', 'Accept help with the baby and the home'],
      reviewed: false,
    },
    generic: {
      ref: 'Everyday example',
      text: 'Ten days after her baby arrived, Noor felt far from Allah. She named it, made dua, and her mother took the night feed so she could rest.',
      steps: ['Say it out loud to someone', 'Ask for one specific help', 'Be patient with your body'],
      reviewed: false,
    },
  },
  breastfeeding: {
    verse: {
      ref: 'Quran 2:153',
      arabic: 'إِنَّ ٱللَّهَ مَعَ ٱلصَّـٰبِرِينَ',
      text: 'Indeed, Allah is with the patient.',
      steps: ['Use feeds for quiet dhikr', 'Keep a dua within reach', 'You are worshipping while you care'],
      reviewed: false,
    },
    generic: {
      ref: 'Everyday example',
      text: 'During 3 a.m. feeds, Amna started saying one short dhikr for each minute. It became the part of the day she looked forward to.',
      steps: ['Pick one dhikr', 'Repeat it while you feed', 'Let the routine carry you'],
      reviewed: false,
    },
  },
};

// More sample content (Day 2). Verse entries here carry no bundled text: the
// Arabic and the translation come only from the Quran Foundation API.
// Prophetic and scholar examples are short paraphrases of well-known reports
// and still need scholar review before release.
const MORE: Content = {
  sad: {
    prophetic: {
      ref: 'Seerah: the Year of Sorrow',
      text: 'In one year the Prophet ﷺ lost his wife Khadijah and his uncle Abu Talib, the two people who supported him most. He kept turning to Allah, and soon after came the night journey of al-Isra and al-Miraj.',
      steps: ['Name your loss to Allah honestly', 'Keep your daily prayers, even short ones', 'Remember that relief often follows the hardest season'],
      reviewed: false,
    },
  },
  happy: {
    verse: {
      ref: 'Quran 14:7',
      text: '',
      steps: ['Say alhamdulillah and mean it', 'Share your good news with someone who will be happy for you', 'Give a small charity as thanks'],
      reviewed: false,
    },
    prophetic: {
      ref: 'Sunan Abi Dawud',
      text: 'When good news reached the Prophet ﷺ, he would fall into prostration to thank Allah.',
      steps: ['Pause and thank Allah before you celebrate', 'Pray two rakʿahs or make a prostration of thanks', 'Remember who gave you this blessing'],
      reviewed: false,
    },
    generic: {
      ref: 'Everyday example',
      text: 'Yusra got the job she had prayed for. Before calling anyone, she sat for a minute and thanked Allah, then sent a small charity that evening.',
      steps: ['Thank Allah first', 'Celebrate without showing off', 'Help someone else with part of your blessing'],
      reviewed: false,
    },
  },
  belittled: {
    verse: {
      ref: 'Quran 49:13',
      text: '',
      steps: ['Your worth is in your heart and deeds, not in what people say', 'Make dua for those who look down on you', 'Spend time with people who respect you'],
      reviewed: false,
    },
    prophetic: {
      ref: 'Sahih al-Bukhari',
      text: 'When a companion insulted Bilal by mentioning his mother, the Prophet ﷺ corrected him firmly, saying he still had traits of ignorance in him. Bilal, once enslaved, was the one chosen to call the adhan.',
      steps: ['Remember that Allah raised people others looked down on', 'Speak up calmly when you are disrespected', 'Hold on to what Allah values in you'],
      reviewed: false,
    },
    generic: {
      ref: 'Everyday example',
      text: 'Ibrahim kept being talked over by his older cousins. He stopped trying to prove himself to them and focused on his studies and his prayers. Their opinion mattered less each month.',
      steps: ['Notice whose approval you are chasing', 'Put that energy into something that pleases Allah', 'Set a calm boundary if it continues'],
      reviewed: false,
    },
  },
  validation: {
    verse: {
      ref: 'Quran 50:16',
      text: '',
      steps: ['Tell Allah what you wish someone would notice', 'Do one good deed today that no one sees', 'Write down three things Allah has given you'],
      reviewed: false,
    },
    prophetic: {
      ref: 'Sahih Muslim',
      text: 'The Prophet ﷺ taught that Allah does not look at your appearance or your wealth, but He looks at your hearts and your deeds.',
      steps: ['Check your intention before you post or share', 'Do some good in secret', 'Let Allah be the one you want to please'],
      reviewed: false,
    },
    generic: {
      ref: 'Everyday example',
      text: 'Hana checked her phone every few minutes after posting. She decided to keep one good deed a week completely private, and found it brought a calm that likes never did.',
      steps: ['Take a short break from social media', 'Keep one deed just between you and Allah', 'Notice how it feels'],
      reviewed: false,
    },
  },
  depressed: {
    verse: {
      ref: 'Quran 39:53',
      text: '',
      steps: ['Remember that Allah’s mercy is bigger than this feeling', 'Do one small thing: wudu, a glass of water, a short walk', 'Talk to a doctor or counselor as well; seeking help is part of tawakkul'],
      reviewed: false,
    },
    prophetic: {
      ref: 'Jami at-Tirmidhi',
      text: 'Prophet Yunus called out from the darkness inside the whale: there is no god but You, glory be to You, I was among the wrongdoers. The Prophet ﷺ said no Muslim calls with this dua except that Allah answers him.',
      steps: ['Learn the dua of Yunus', 'Say it when the darkness feels heavy', 'Reach out to someone you trust today'],
      reviewed: false,
    },
    generic: {
      ref: 'Everyday example',
      text: 'For weeks Khalid could barely get out of bed. He told his brother, saw his doctor, and set one goal a day: pray Fajr. Slowly, small steps added up.',
      steps: ['Tell one person how you really are', 'Get professional help', 'Choose one tiny goal for tomorrow'],
      reviewed: false,
    },
  },
  anxiety: {
    prophetic: {
      ref: 'Quran 9:40 and the Seerah',
      text: 'Hiding in the cave of Thawr during the migration, with enemies at the entrance, the Prophet ﷺ told Abu Bakr: do not grieve, Allah is with us.',
      steps: ['Say: Allah is with me', 'Do the next sensible step', 'Leave the outcome to Him'],
      reviewed: false,
    },
  },
  oppressed: {
    verse: {
      ref: 'Quran 14:42',
      text: '',
      steps: ['Know that Allah sees what is being done to you', 'Make dua; the dua of the oppressed is heard', 'Seek help from people who can protect you'],
      reviewed: false,
    },
    prophetic: {
      ref: 'Sahih al-Bukhari and Muslim',
      text: 'The Prophet ﷺ warned: beware of the dua of the one who is wronged, for there is no barrier between it and Allah.',
      steps: ['Pour your heart out to Allah', 'Write down what happened, with dates', 'Contact someone who can help you stay safe'],
      reviewed: false,
    },
    generic: {
      ref: 'Everyday example',
      text: 'Samira was treated unfairly at work for months. She kept a record, made dua every night, and finally took it to someone who could act.',
      steps: ['Keep a record', 'Find a trusted person or organization', 'Do not carry it alone'],
      reviewed: false,
    },
  },
  excusing: {
    verse: {
      ref: 'Quran 24:22',
      text: '',
      steps: ['Ask yourself: do I want Allah to forgive me?', 'Forgive for Allah’s sake, even if you keep a boundary', 'Make dua for the person who hurt you'],
      reviewed: false,
    },
    prophetic: {
      ref: 'Seerah: the conquest of Makkah',
      text: 'When the Prophet ﷺ returned to Makkah in strength, he faced the people who had fought and expelled him, and he forgave them, saying there is no blame on you today.',
      steps: ['Forgiving is strength, not weakness', 'You can forgive and still stay safe', 'Let go a little at a time'],
      reviewed: false,
    },
    generic: {
      ref: 'Everyday example',
      text: 'Reem’s friend broke a promise that hurt her badly. Reem told her honestly how it felt, then chose to forgive, while being more careful about what she shared.',
      steps: ['Say how it hurt, once and calmly', 'Choose to forgive', 'Keep a healthy boundary'],
      reviewed: false,
    },
  },
  apathetic: {
    verse: {
      ref: 'Quran 57:16',
      text: '',
      steps: ['Read one page of Quran slowly today', 'Make one sincere dua in your own language', 'Spend time with people who remind you of Allah'],
      reviewed: false,
    },
    prophetic: {
      ref: 'Sahih Muslim',
      text: 'Hanzalah feared he was a hypocrite because he felt close to Allah with the Prophet ﷺ but distracted at home. The Prophet ﷺ reassured him: there is a time for this and a time for that.',
      steps: ['Do not give up because your heart feels cold', 'Keep small, steady deeds', 'Faith rises and falls; keep showing up'],
      reviewed: false,
    },
    generic: {
      ref: 'Everyday example',
      text: 'Adam felt nothing in his prayers for months. He started arriving five minutes early to the masjid just to sit quietly, and one day he noticed the stillness had returned.',
      steps: ['Add a few quiet minutes before prayer', 'Pick one dhikr for the day', 'Be patient with your heart'],
      reviewed: false,
    },
  },
  sexual: {
    verse: {
      ref: 'Quran 24:30',
      text: '',
      steps: ['Look away straight away', 'Leave the app or page', 'Make wudu or go somewhere with other people'],
      reviewed: false,
    },
    prophetic: {
      ref: 'Quran 12:23 to 12:33',
      text: 'Prophet Yusuf was alone and tempted, and he said: I seek refuge in Allah. He chose hardship over disobeying Allah, and Allah protected him.',
      steps: ['Say: I seek refuge in Allah', 'Remove yourself from the situation', 'Remember you can repent, and Allah forgives'],
      reviewed: false,
    },
    generic: {
      ref: 'Everyday example',
      text: 'Tariq kept coming across things he regretted seeing late at night. He moved his phone out of the bedroom, installed a filter, and told a friend he trusted.',
      steps: ['Change the setting, not just the willpower', 'Use filters and limits', 'Do not despair; turn back to Allah each time'],
      reviewed: false,
    },
  },
  pregnancy: {
    prophetic: {
      ref: 'Quran 3:35',
      text: 'The wife of Imran, while pregnant, dedicated her unborn child to Allah and asked Him to accept it from her. That child was Maryam.',
      steps: ['Make dua for your baby now', 'Ask Allah to accept your effort', 'Talk to your baby with kind words'],
      reviewed: false,
    },
  },
  postpartum: {
    prophetic: {
      ref: 'Sahih al-Bukhari',
      text: 'Hajar was left alone in a dry valley with her baby Ismail. She trusted Allah, ran between Safa and Marwa searching for water, and Allah brought out the spring of Zamzam.',
      steps: ['Do what you can, then trust Allah', 'Your tiring effort for your baby is seen', 'Ask for help; you are not meant to do it alone'],
      reviewed: false,
    },
  },
  breastfeeding: {
    prophetic: {
      ref: 'Seerah: Halimah as-Saʿdiyyah',
      text: 'Halimah nursed the Prophet ﷺ as a baby. She later described how her home was filled with blessing in the time she cared for him.',
      steps: ['See your feeding as worship', 'Ask Allah to bless your milk and your baby', 'Rest whenever you can'],
      reviewed: false,
    },
  },
};

for (const [id, entries] of Object.entries(MORE)) {
  CONTENT[id] = { ...(CONTENT[id] ?? {}), ...entries };
}

/** "Quran 2:286" -> "2:286". Only plain single-verse references. */
export function verseKeyOf(entry: Entry): string | undefined {
  const m = /^Quran (\d{1,3}:\d{1,3})$/.exec(entry.ref.trim());
  return m?.[1];
}

export function titleOf(id: string): string {
  const f = FEELINGS.find((x) => x.id === id);
  if (f) return f.title;
  return STAGES.find((x) => x.id === id)?.title ?? '';
}

export function hasEntry(id: string, type: ContentType): boolean {
  return !!CONTENT[id]?.[type];
}

export function availableTypes(id: string): ContentType[] {
  return OPTIONS.map((o) => o.type).filter((t) => hasEntry(id, t));
}
