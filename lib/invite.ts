/**
 * THE ONE FILE TO EDIT.
 *
 * Every word on the invitation comes from here, written exactly as it is on
 * the printed card (NBS Card 7x9, Hindi). Change a line once here and the
 * site follows. Times are read in India Standard Time.
 */

export const invite = {
  /** Shown in the browser tab and when the link is shared. */
  title: 'जय ❤ अदिति · शुभ विवाह निमंत्रण',
  description: 'चि. जय एवं सौ. कां. अदिति के शुभ विवाह का सप्रेम निमंत्रण — रविवार, २४ जनवरी २०२७',

  invocation: 'श्री गणेशाय नमः',

  /** The opening screen, before the invitation is opened. */
  gate: {
    eyebrow: 'शुभ विवाह',
    groom: 'जय',
    bride: 'अदिति',
    joiner: 'संग',
    date: 'रविवार, २४ जनवरी २०२७',
    open: 'निमंत्रण खोलें',
  },

  /** Page one of the card. */
  invitation: {
    heading: 'सप्रेम निमंत्रण',
    intro: ['हर्ष के साथ सूचित करते हैं कि हमारी कुलदेवी', 'श्री बालाचंडी माँ की असीम कृपा से हमारे सुपुत्र'],
    groom: {
      honorific: 'चि.',
      name: 'जय',
      family: [
        '( सौ. दिप्ती एवं श्री विकाशभाई महेशभाई बजानीया के सुपुत्र )',
        '( सौ. कुसुमबेन एवं श्री महेशभाई चंदुलाल बजानीया के पौत्र )',
      ],
    },
    joiner: 'का शुभ विवाह',
    bride: {
      honorific: 'सौ. कां.',
      name: 'अदिति',
      family: [
        '( सौ. भावनाबेन एवं श्री हर्षदभाई मनसुखभाई हलवदीया की सुपुत्री )',
        '( स्व. रसीलाबेन एवं स्व. मनसुखलाल कपूरचंद हलवदीया की पौत्री )',
      ],
    },
    date: 'रविवार, दिनांक २४-०१-२०२७',
    blessing: [
      'के शुभ दिन निश्चित हुआ है। इस मंगल अवसर पर नव–दम्पति को',
      'इस शुभ अवसर पर आपकी शुभ उपस्थिति सादर आमंत्रित है।',
    ],
    hostsHeading: 'निमंत्रक',
    hosts: {
      left: ['श्री महेशभाई चंदुलाल बजानीया', 'श्री नितेशभाई महेशभाई बजानीया', 'श्री चिराग नितेशभाई बजानीया'],
      right: ['सौ. कुसुमबेन महेशभाई बजानीया', 'सौ. ममता नितेशभाई बजानीया', 'सौ. मानसी चिरागभाई बजानीया'],
      children: ['चि. दीप विकासभाई बजानीया', 'चि. पार्थ चिरागभाई बजानीया', 'चि. वंश चिरागभाई बजानीया'],
    },
  },

  /** Page two of the card. */
  ceremonies: {
    heading: ['मांगलिक', 'कार्यक्रम'],
    welcome: ['हमारे परिवार के इस शुभ अवसर पर', 'आपका हार्दिक स्वागत है।'],
    days: [
      {
        date: '२२ जनवरी, २०२७ (शनिवार)',
        events: [
          { name: 'सगाई', time: 'शाम ५:३०', icon: 'rings', startsAt: '2027-01-22T17:30:00+05:30' },
          { name: 'रास गरबा', time: 'शाम ६:३०', icon: 'dandiya', startsAt: '2027-01-22T18:30:00+05:30' },
        ],
      },
      {
        date: '२४ जनवरी, २०२७ (रविवार)',
        events: [
          { name: 'बारात', time: 'सुबह १०:३०', icon: 'dhol', startsAt: '2027-01-24T10:30:00+05:30' },
          { name: 'जयमाला', time: 'दोपहर १२:००', icon: 'couple', startsAt: '2027-01-24T12:00:00+05:30' },
          { name: 'विवाह संस्कार', time: 'दोपहर १:००', icon: 'mandap', startsAt: '2027-01-24T13:00:00+05:30' },
          { name: 'प्रीतिभोज', time: 'शाम ७:००', icon: 'cloche', startsAt: '2027-01-24T19:00:00+05:30' },
        ],
      },
    ],
  },

  /** The countdown card after the programme. */
  countdown: {
    heading: 'शुभ घड़ी की प्रतीक्षा',
    /** The moment the countdown runs to: the wedding ceremony. */
    target: '2027-01-24T13:00:00+05:30',
    caption: ['विवाह संस्कार', 'रविवार, २४ जनवरी २०२७', 'दोपहर १:००'],
    units: ['दिन', 'घंटे', 'मिनट', 'सेकंड'],
    done: 'शुभ घड़ी आ गई है',
    signoff: 'आपके आगमन की प्रतीक्षा में',
    families: 'बजानीया परिवार',
  },

  footer: 'जय ❤ अदिति · २४.०१.२०२७',
} as const

export type EventIcon = (typeof invite.ceremonies.days)[number]['events'][number]['icon']

/** Writes a number with Devanagari digits, e.g. 24 -> "२४". */
export function hindiDigits(value: number | string, pad = 0) {
  const text = String(value).padStart(pad, '0')
  return text.replace(/[0-9]/g, (d) => '०१२३४५६७८९'[Number(d)])
}
