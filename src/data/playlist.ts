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
  'bus-driver-playlist': {
    label: 'Bus Driver Playlist',
    hindi: 'बस ड्राइवर प्लेलिस्ट',
    tracks: [
      { id: '5MIGQBpVeqs', title: 'Mujhse Mohabbat Ka', hindi: 'मुझसे मोहब्बत का', film: 'Hum Hain Bemisaal', year: '1994' },
      { id: 'fXzm9F4S3d0', title: 'Tumsa Koi Pyaara', hindi: 'तुमसा कोई प्यारा', film: 'Khuddar', year: '1994' },
      { id: 'IIsLwlU7EcE', title: 'Pehli Pehli Baar Mohabbat Ki Hai', hindi: 'पहली पहली बार मोहब्बत की है', film: 'Sirf Tum', year: '1999' },
      { id: 'DvJFq1FUb4Q', title: 'Saaton Janam Main Tere', hindi: 'सातों जनम मैं तेरे', film: 'Dilwale', year: '1994' },
      { id: 'q6ZAv1Bp9S0', title: 'Tumhein Dekhen Meri Aankhen', hindi: 'तुम्हें देखें मेरी आँखें', film: 'Rang', year: '1993' },
      { id: 'LMpSZWT1O78', title: 'Tumhein Apna Banane Ki Kasam Khai Hai', hindi: 'तुम्हें अपना बनाने की कसम खाई है', film: 'Sadak', year: '1991' },
      { id: '-Tl_FVOx-cs', title: 'Raah Mein Unse Mulaqat', hindi: 'राह में उनसे मुलाक़ात', film: 'Vijaypath', year: '1994' },
      { id: 'z89sVzrF0nQ', title: 'Tu Jo Hans Hans Ke', hindi: 'तू जो हंस हंस के', film: 'Raja Bhaiya', year: '2003' },
      { id: '5SGxpmPt9j0', title: 'Kahin Mujhe Pyar Hua Toh Nahin', hindi: 'कहीं मुझे प्यार हुआ तो नहीं', film: 'Rang', year: '1993' },
      { id: 'JQ0XR8jpCb4', title: 'Dil Kehta Hai', hindi: 'दिल कहता है', film: 'Akele Hum Akele Tum', year: '1995' },
      { id: 'cVT3BKkPCc4', title: 'Is Tarah Aashiqui Ka', hindi: 'इस तरह आशिकी का', film: 'Imtihaan', year: '1994' },
      { id: 'NvVN5JyMrnI', title: 'Kitna Haseen Chehra', hindi: 'कितना हसीन चेहरा', film: 'Dilwale', year: '1994' },
      { id: 'KjH9trvWcKw', title: 'Pucho Zara Pucho', hindi: 'पूछो ज़रा पूछो', film: 'Raja Hindustani', year: '1996' },
      { id: 'q0bKtiVDJxQ', title: 'Woh Ladki Bahut Yaad Aati', hindi: 'वो लड़की बहुत याद आती', film: 'Qayamat', year: '2003' },
      { id: 'rSm4PnsUryE', title: 'Laal Dupatta', hindi: 'लाल दुपट्टा', film: 'Mujhse Shaadi Karogi', year: '2004' },
      { id: 'cp-aVe09H1k', title: 'Sona Kitna Sona Hai', hindi: 'सोना कितना सोना है', film: 'Hero No. 1', year: '1997' },
      { id: '9x9tR2DKLIk', title: 'Humko Deewana Kar Gaye', hindi: 'हमको दीवाना कर गये', film: 'Humko Deewana Kar Gaye', year: '2006' },
      { id: 'EpexZeHmAlU', title: 'Aisi Deewangi', hindi: 'ऐसी दीवानगी', film: 'Deewana', year: '1992' },
      { id: '_4w_aM6CMBI', title: 'Aate Jate Khoobsurat Awara', hindi: 'आते जाते खूबसूरत आवारा', film: 'Anurodh', year: '1977' },
      { id: '9Eg4d56rt-U', title: 'Neele Neele Ambar Par', hindi: 'नीले नीले अम्बर पर', film: 'Kalakaar', year: '1983' },
      { id: 'cQuSaM_qPsQ', title: 'Is Pyar Se Meri Taraf Na Dekho', hindi: 'इस प्यार से मेरी तरफ ना देखो', film: 'Chamatkar', year: '1992' },
      { id: '8Pn5fsrz0v0', title: 'Hum Laakh Chupaye', hindi: 'हम लाख छुपाए', film: 'Gunaah', year: '2002' },
      { id: '7Ny77gTsWGk', title: 'Hum Yaar Hai Tumhare', hindi: 'हम यार हैं तुम्हारे', film: 'Haan Maine Bhi Pyaar Kiya', year: '2002' },
      { id: '_dLXszk6jic', title: 'Tumse Milne Ko Dil', hindi: 'तुमसे मिलने को दिल', film: 'Phool Aur Kaante', year: '1991' },
      { id: 'EN_ydFzNoPk', title: 'Ab Tere Dil Mein To', hindi: 'अब तेरे दिल में तो', film: 'Aarzoo', year: '1999' },
      { id: 'Onel2nozSJ4', title: 'Dil Ka Aalam', hindi: 'दिल का आलम', film: 'Aashiqui', year: '1990' },
      { id: 'ooGFsfsSiYo', title: 'Nahin Yeh Ho Nahin Sakta', hindi: 'नहीं ये हो नहीं सकता', film: 'Barsaat', year: '1995' },
      { id: 'ER7RoDTT2_4', title: 'Barsaat Ke Mausam Mein', hindi: 'बरसात के मौसम में', film: 'Naajayaz', year: '1995' },
      { id: 'esbQ9uY-U1Q', title: 'Meri Mehbooba', hindi: 'मेरी महबूबा', film: 'Pardes', year: '1997' },
      { id: 'NWCG3MUDc0A', title: 'Aye Mere Humsafar', hindi: 'ऐ मेरे हमसफ़र', film: 'Qayamat Se Qayamat Tak', year: '1988' },
      { id: 'YSRQfSmi9pI', title: 'Aapke Pyaar Mein Hum', hindi: 'आपके प्यार में हम', film: 'Raaz', year: '2002' },
      { id: '4eKrYIJezNs', title: 'Tere Dar Par Sanam', hindi: 'तेरे दर पर सनम', film: 'Phir Teri Kahani Yaad Aayee', year: '1993' },
      { id: 'GCcyZi0dHXY', title: 'Tumse Milne Ki Tamanna Hai', hindi: 'तुमसे मिलने की तमन्ना है', film: 'Saajan', year: '1991' },
      { id: 'AIPeyDOQLBg', title: 'Taaron Ka Chamakta', hindi: 'तारों का चमकता', film: 'Hum Tumhare Hain Sanam', year: '2002' },
      { id: 'XFQCeehE7ns', title: 'Ding Dong', hindi: 'डिंग डोंग', film: 'Kuch To Hai', year: '2003' },
      { id: 'xmuLsxFqD2U', title: 'Dheere - Dheere - Dheere', hindi: 'धीरे - धीरे - धीरे', film: 'Imtihaan', year: '1994' },
      { id: 'm8SbXVuGLFY', title: 'Love Tujhe Love Main Karta', hindi: 'लव तुझे लव मैं करता', film: 'Barsaat', year: '1995' },
      { id: 'DIWJFRO1s9k', title: 'Dilbar Mere', hindi: 'दिलबर मेरे', film: 'Satte Pe Satta', year: '1982' },
      { id: 'O5qahfzGtc8', title: 'Jeeta Tha Jiske Liye', hindi: 'जीता था जिसके लिए', film: 'Dilwale', year: '1994' },
      { id: '3_cGT6rXp6w', title: 'O Dil Tod Ke Hansti Ho Mera', hindi: 'ओ दिल तोड़ के हंसती हो मेरा', film: 'Bewafa Sanam', year: '1995' },
      { id: 'hADBbsFPWBM', title: 'Sab Kuch Bhula Diya', hindi: 'सब कुछ भुला दिया', film: 'Hum Tumhare Hain Sanam', year: '2002' },
      { id: 'CrnRqE8hOIc', title: 'O Mere Dil Ke Chain', hindi: 'ओ मेरे दिल के चैन', film: 'Mere Jeevan Saathi', year: '1972' },
      { id: 'eAxK5tyahUM', title: 'Main Agar Saamne', hindi: 'मैं अगर सामने', film: 'Raaz', year: '2002' },
      { id: 'YhEdDnxHZt4', title: 'Jo Bhi Kasmein', hindi: 'जो भी कसमें', film: 'Raaz', year: '2002' },
      { id: 'jBHmpCuLJOQ', title: 'Pyaar Se Pyar Hum', hindi: 'प्यार से प्यार हम', film: 'Yeh Dil Aashiqana', year: '2002' },
      { id: 'gfcdq9cyxpI', title: 'Kyon Ki Itna Pyar', hindi: 'क्यूंकि इतना प्यार', film: 'Kyon Ki', year: '2005' },
      { id: 'mUmRgBzzpyg', title: 'Humko Sirf Tumse', hindi: 'हमको सिर्फ तुमसे', film: 'Barsaat', year: '1995' },
      { id: '1WI_ybqZ9cc', title: 'Mujhe Haq Hai', hindi: 'मुझे हक है', film: 'Vivah', year: '2006' },
      { id: 'MgkfGGNbkAU', title: 'Kyo Kisi Ko', hindi: 'क्यों किसी को', film: 'Tere Naam', year: '2003' },
      { id: 'XOj4ldIWbK8', title: 'Tum Dil Ki Dhadkan Mein', hindi: 'तुम दिल की धड़कन में', film: 'Dhadkan', year: '2000' },
      { id: '8-aagqHnx7M', title: 'Hum Tumko Nigahon Mein', hindi: 'हम तुमको निगाहों में', film: 'Garv', year: '2004' },
      { id: 'LMrgv7bRLQM', title: 'Pehli Pehli Baar Mohabbat Ki Hai', hindi: 'पहली पहली बार मोहब्बत की है', film: 'Sirf Tum', year: '1999' },
      { id: 'pX0O-t82zTg', title: 'Chhupana Bhi Nahin Aata', hindi: 'छुपाना भी नहीं आता', film: 'Baazigar', year: '1993' },
      { id: 'l-12ZVfUQps', title: 'Zindagi Ban Gaye Ho Tum', hindi: 'ज़िंदगी बन गए हो तुम', film: 'Kasoor', year: '2001' },
      { id: 'A1wZUXY--4U', title: 'Dil Laga Liya Maine', hindi: 'दिल लगा लिया मैंने', film: 'Dil Hai Tumhaara', year: '2002' },
      { id: 'qzj5e6CywRY', title: 'Milne Ki Tum Koshish Karna', hindi: 'मिलने की तुम कोशिश करना', film: 'Dil Ka Rishta', year: '2003' },
      { id: 'bkWpCme6JCo', title: 'Dil Ne Yeh Kaha Hain Dil Se', hindi: 'दिल ने ये कहा हैं दिल से', film: 'Dhadkan', year: '2000' },
      { id: '58VwkROgWGI', title: 'Mera Dil Bhi Kitna Pagal Hai', hindi: 'मेरा दिल भी कितना पागल है', film: 'Saajan', year: '1991' },
      { id: '_Aj1CVyMWn0', title: 'Jeeye to Jeeye Kaise', hindi: 'जीये तो जीये कैसे', film: 'Saajan', year: '1991' },
      { id: 'bT0ifxNDdJM', title: 'Main Duniya Bhula Doonga', hindi: 'मैं दुनिया भुला दूँगा', film: 'Aashiqui', year: '1990' },
      { id: 'u4m-EPPXqM0', title: 'Ajnabi Mujhko Itna Bata', hindi: 'अजनबी मुझको इतना बता', film: 'Pyaar To Hona Hi Tha', year: '1998' },
      { id: 't7QIMar8i9o', title: 'Sochenge Tumhe Pyar', hindi: 'सोचेंगे तुम्हें प्यार', film: 'Deewana', year: '1992' },
      { id: 'ar_m3IbjS4c', title: 'Tumse Milna', hindi: 'तुमसे मिलना', film: 'Tere Naam', year: '2003' },
      { id: 'eY34Z5OHUFI', title: 'Ek Sanam Chahiye Aashiqui Ke Liye', hindi: 'एक सनम चाहिए आशिकी के लिए', film: 'Aashiqui', year: '1990' },
      { id: 'wFYj1XpqlmE', title: 'Jeeye to Jeeye Kaise', hindi: 'जीये तो जीये कैसे', film: 'Saajan', year: '1991' },
      { id: 'v5VtxXxuoZk', title: 'Dil Hai Ke Manta Nahin', hindi: 'दिल है के मानता नहीं', film: 'Dil Hai Ke Manta Nahin', year: '1991' },
      { id: 'NI0Mg2J25jQ', title: 'Tum Dil Ki Dhadkan Mein', hindi: 'तुम दिल की धड़कन में', film: 'Dhadkan', year: '2000' },
      { id: '0vWhZssFtVs', title: 'Kitaben Bahut Si', hindi: 'किताबें बहुत सी', film: 'Baazigar', year: '1993' },
      { id: 'vmzbVgLShEw', title: 'Ladki Badi Anjani Hai', hindi: 'लड़की बड़ी अनजानी है', film: 'Kuch Kuch Hota Hai', year: '1998' },
      { id: 'vD7O3mSbXxQ', title: 'Tu Meri Zindagi Hai', hindi: 'तू मेरी ज़िंदगी है', film: 'Aashiqui', year: '1990' },
      { id: '5P3PGmRxPG0', title: 'Dil Kehta Hai', hindi: 'दिल कहता है', film: 'Akele Hum Akele Tum', year: '1995' },
      { id: 'xKb6lP3JxrA', title: 'Pardesi Pardesi', hindi: 'परदेसी परदेसी', film: 'Raja Hindustani', year: '1996' },
      { id: 'VoTnpKGUW8k', title: 'Aaye Ho Meri Zindagi Mein', hindi: 'आए हो मेरी ज़िंदगी में', film: 'Raja Hindustani', year: '1996' }
    ]
  }
};
