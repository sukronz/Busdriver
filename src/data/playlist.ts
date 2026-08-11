export interface Track {
  id: string; // youtubeId
  title: string;
  hindi: string;
  film: string;
  year: string;
}

export interface Rotation {
  label: string;
  hindi: string;
  tracks: Track[];
}

export const ROTATIONS_DATA: Record<string, Rotation> = {
  'highway-raat': {
    label: 'Highway Raat',
    hindi: 'हाईवे रात',
    tracks: [
      { id: '18g-mVfxQIQ', title: 'Chitthi Aayi Hai', hindi: 'चिट्ठी आई है', film: 'Naam', year: '1986' },
      { id: 'u0OKVB3Yp-U', title: 'Sandese Aate Hain', hindi: 'संदेसे आते हैं', film: 'Border', year: '1997' },
      { id: 'FfVmmnv-JTg', title: 'Jab Koi Baat Bigad Jaye', hindi: 'जब कोई बात बिगड़ जाए', film: 'Jurm', year: '1990' },
      { id: 'JS68-1RVTNY', title: 'Chaiyya Chaiyya', hindi: 'छैयाँ छैयाँ', film: 'Dil Se..', year: '1998' },
      { id: 'DEU1phkgmbE', title: 'Tanha Tanha', hindi: 'तनहा तनहा', film: 'Rangeela', year: '1995' }
    ]
  },
  'saloon-classics': {
    label: 'Saloon Classics',
    hindi: 'सैलून क्लासिक्स',
    tracks: [
      { id: 'O-YPVpUpIh4', title: 'Pehla Nasha', hindi: 'पहला नशा', film: 'Jo Jeeta Wohi Sikandar', year: '1992' },
      { id: 'Gc8dqXVjfgg', title: 'Tujhe Dekha To Ye Jaana Sanam', hindi: 'तुझे देखा तो ये जाना सनम', film: 'Dilwale Dulhania Le Jayenge', year: '1995' },
      { id: 'eJF4DSekiKU', title: 'Kuch Kuch Hota Hai', hindi: 'कुछ कुछ होता है', film: 'Kuch Kuch Hota Hai', year: '1998' },
      { id: 'arK4ybYfH4k', title: 'Ghar Se Nikalte Hi', hindi: 'घर से निकलते ही', film: 'Papa Kehte Hain', year: '1996' }
    ]
  },
  'dard-90s': {
    label: '90s Dard',
    hindi: 'नब्बे का दर्द',
    tracks: [
      { id: 'NIIxVqAFoJM', title: 'Sochenge Tumhe Pyar', hindi: 'सोचेंगे तुम्हें प्यार', film: 'Deewana', year: '1992' },
      { id: 'H-1fYFze6Mg', title: 'Dekha Hai Pehli Baar', hindi: 'देखा है पहली बार', film: 'Saajan', year: '1991' },
      { id: 'RlSRxyxFwXI', title: 'Aankhon Se Tune Ye Kya Keh Diya', hindi: 'आँखों से तूने ये क्या कह दिया', film: 'Ghulam', year: '1998' },
      { id: 'ajJ-C7L5Bjs', title: 'Neend Churayee Meri', hindi: 'नींद चुराई मेरी', film: 'Ishq', year: '1997' }
    ]
  },
  'shaadi-sunday': {
    label: 'Shaadi & Sunday',
    hindi: 'शादी और इतवार',
    tracks: [
      { id: 'a1tVvBxs4rk', title: 'Kabootar Ja Ja', hindi: 'कबूतर जा जा', film: 'Maine Pyar Kiya', year: '1989' },
      { id: 'hR-0OtU6gxw', title: 'Mehndi Laga Ke Rakhna', hindi: 'मेहंदी लगा के रखना', film: 'Dilwale Dulhania Le Jayenge', year: '1995' },
      { id: 'SnPbVSvdlko', title: 'Didi Tera Devar Deewana', hindi: 'दीदी तेरा देवर दीवाना', film: 'Hum Aapke Hain Koun..!', year: '1994' },
      { id: 'wPEKdvkHyMo', title: 'Jumma Chumma De De', hindi: 'जुम्मा चुम्मा दे दे', film: 'Hum', year: '1991' }
    ]
  }
};
