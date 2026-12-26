/* jazariyyah — dibangun dari src/jazariyyah */
(function(){
const SH='https://shamela.ws/book/';
const DQ=(h,m)=>({kitab:'Ad-Daqa\'iq al-Muhkamah fi Syarh al-Muqaddimah — Syaikhul Islam Zakariyya al-Anshari (w. 926 H)'+(m?'; catatan muhaqqiq':'')+', tahqiq Muhammad Ghiyats ash-Shabbagh',hal:'hlm. '+h});
const IHJ=h=>'al-Ihkam, hlm. '+h;
const MMN=b=>typeof b==='string'?{t:b}:(Array.isArray(b)?{t:b[0],c:(b.length===2&&Array.isArray(b[1])?b[1]:b.slice(1)).map(MMN)}:b);
const MM=(t,...br)=>({t,c:br.map(MMN)});
const T={
 id:'jazariyyah',short:'Al-Jazariyyah',ar:'الْمُقَدِّمَةُ فِيمَا يَجِبُ عَلَى قَارِئِ الْقُرْآنِ أَنْ يَعْلَمَهُ',
 author:'Imam Syamsuddin Abul Khair Muhammad bin Muhammad Ibnul Jazari (751–833 H)',
 intro:'Manzhumah rajaz 107 bait karya Imam Ibnul Jazari tentang hal-hal yang wajib diketahui pembaca Al-Qur\'an: makharij, sifat huruf, hakikat tajwid, tarqiq dan tafkhim, kaidah-kaidah ketelitian pengucapan, dhad dan zha\', hukum nun dan mim, mad, waqaf dan ibtida\', maqthu\' dan maushul, ta\' marbuthah yang ditulis panjang, hamzah washal, serta raum dan isymam. Teks bait mengikuti dhabth **al-Ihkam** (Muhammad bin Falah al-Muthairi). Syarah merujuk **Ad-Daqa\'iq al-Muhkamah** karya Syaikhul Islam Zakariyya al-Anshari, diperkaya faidah daurah Syaikh Abdul Hamid Ahmad Isa (sesi 7–10). Dua bait terakhir (108–109) berada dalam kurung siku di al-Ihkam karena di luar Muqaddimah asli.',
 refs:[
  {title:'Ad-Daqa\'iq al-Muhkamah fi Syarh al-Muqaddimah',ar:'الدَّقَائِقُ الْمُحْكَمَةُ فِي شَرْحِ الْمُقَدِّمَةِ',author:'Syaikhul Islam Zakariyya bin Muhammad al-Anshari (823–926 H); tahqiq Muhammad Ghiyats ash-Shabbagh',note:'Syarah ringkas yang menyatu dengan teks nazham (syarh mamzuj). Rujukan utama syarah per bait di sini; nomor halaman mengikuti cetakan tahqiq (halaman cetak = halaman PDF − 1). Catatan bertanda "muhaqqiq" berasal dari ash-Shabbagh.'},
  {title:'Al-Ihkam fi Dhabth al-Muqaddimah al-Jazariyyah wa Tuhfatil Athfal',ar:'الْإِحْكَامُ فِي ضَبْطِ «الْمُقَدِّمَةِ الْجَزَرِيَّةِ»',author:'Dhabth & tahqiq: Muhammad bin Falah al-Muthairi',note:'Acuan teks bait (hlm. 65–72) beserta perbedaan naskah.'},
  {title:'Transkrip Daurah Syarah Tuhfatul Athfal & Al-Jazariyyah (Sesi 4–10)',ar:'',author:'Syaikh Abdul Hamid Ahmad Isa',note:'Faidah sesi 7–10 ditampilkan per bait pada bagian "Faidah daurah".'},
  {title:'Al-Muqaddimah al-Jazariyyah (Mutun Thalib al-\'Ilm)',ar:'الْمُقَدِّمَةُ الْجَزَرِيَّةُ',author:'ed. \'Abdul Muhsin al-Qasim',note:'Edisi matan di Maktabah Syamilah untuk perbandingan.',url:SH+'1096/9'},
  {title:'Hidayatul Qari ila Tajwid Kalam al-Bari',ar:'هِدَايَةُ الْقَارِي',author:'Syaikh \'Abdul Fattah al-Murshifi',note:'Rujukan pelengkap untuk rincian hukum riwayat Hafsh.',url:SH+'22869/49'}
 ],
 babs:[],baits:[],quiz:[]
};
const B=(o)=>T.baits.push(o);
const BAB=(o)=>T.babs.push(o);

const SYJ=(s,f)=>({src:'Daurah Syarah Tuhfatul Athfal & Al-Jazariyyah — Syaikh Abdul Hamid Ahmad Isa, Sesi '+s+' (rekonstruksi transkrip, dokumen Project)',f});

BAB({id:'muqaddimah',title:'Muqaddimah',ar:'مُقَدِّمَةُ «الْجَزَرِيَّةِ»',from:1,to:8,
 mindmap:MM('Muqaddimah al-Jazariyyah',['Penazham',['Ibnul Jazari asy-Syafi\'i','Mengharap ampunan']],['Pembuka',['Hamdalah','Shalawat: Nabi, keluarga, sahabat','Doa untuk muqri\' & pecintanya']],['Isi kitab',['Yang wajib diketahui qari\'']],['Wajib sebelum mulai',['Makharij','Sifat','Tajwid','Waqaf','Rasm: maqthu\'-maushul','Ta\' ta\'nits ditulis panjang']])});

B({n:1,judul:'Penazham memperkenalkan diri',
 s1:'يَقُولُ رَاجِي عَفْوِ رَبٍّ سَامِعِ',s2:'مُحَمَّدُ ابْنُ الْجَزَرِيِّ الشَّافِعِي',
 terjemah:'Berkata orang yang mengharap ampunan Rabb Yang Maha Mendengar, Muhammad Ibnul Jazari asy-Syafi\'i.',
 mufradat:[['رَاجِي','yang mengharap','isim fa\'il dari الرَّجَاء'],['عَفْوِ','ampunan, penghapusan dosa','lebih dari sekadar ditutupi'],['سَامِعِ','Yang Maha Mendengar','kasrah \'ain di-isyba\' karena wazan'],['الشَّافِعِي','bermazhab Syafi\'i','nisbah mazhab, bukan nasab']],
 syarah:'Imam Ibnul Jazari membuka manzhumahnya dengan memperkenalkan diri sebagai **orang yang mengharap ampunan** Rabb-nya. Ia memilih nama Allah **سَامِع** (Yang Maha Mendengar) karena serasi dengan permohonan: Dia mendengar harapan hamba-Nya lalu mengabulkannya.\n\nZakariyya al-Anshari menjelaskan i\'rab: **مُحَمَّدُ** adalah \'athaf bayan atau badal dari **رَاجِي**, sedangkan **الْجَزَرِي** adalah nisbah kepada **Jazirah Ibnu \'Umar**, kota di atas Mosul. Nisbah **الشَّافِعِي** menunjukkan mazhab fiqihnya.\n\nPenyebutan nama di awal adalah adab para penulis: ilmu dikenal dari siapa ia berasal, sehingga pembaca dapat menimbang sanad dan kedudukannya.',
 nukilan:[{ar:'«مُحَمَّدٌ» عَطْفُ بَيَانٍ عَلَى رَاجِي أَوْ بَدَلٌ مِنْهُ ... «الْجَزَرِيُّ» نِسْبَةٌ إِلَى جَزِيرَةِ ابْنِ عُمَرَ بِبِلَادِ الْمَشْرِقِ',id:'«مُحَمَّد» adalah \'athaf bayan bagi «رَاجِي» atau badal darinya. «الْجَزَرِي» dinisbahkan kepada Jazirah Ibnu \'Umar di negeri Masyriq.',...DQ(41)}],
 tahqiq:'**Ibnul Jazari** (751–833 H): imam qira\'at sepanjang masa, penulis An-Nasyr, Thayyibah an-Nasyr, ad-Durrah, dan Ghayah an-Nihayah. Muqaddimah ini disusun untuk para pemula sebelum masuk ke ilmu qira\'at.\n\nPenulisan yang masyhur: **ابْنُ الْجَزَرِيِّ** dengan hamzah washal pada ابْن karena ia sifat di antara dua nama.',
 contoh:[],
 lahn:'Jangan membaca **سَامِعٍ** dengan tanwin; ia majrur sebagai sifat bagi رَبٍّ dan kasrahnya dipanjangkan (isyba\') untuk qafiyah: سَامِعِي.',
 mindmap:MM('Bait 1',['يَقُولُ',['Penazham berbicara']],['Sifat',['رَاجِي عَفْوِ رَبٍّ','سَامِع: Maha Mendengar']],['Identitas',['Muhammad Ibnul Jazari','Jazirah Ibnu \'Umar','Bermazhab Syafi\'i']]),
 syaikh:SYJ(7,[{t:'Latar penulisan',k:'Matan ini disusun Ibnul Jazari ketika berusia sekitar 49 tahun di **Bursa** (Turki Utsmani), sebelum beliau ditawan pasukan Timur Lenk setelah Pertempuran Ankara (1402 M).'}])
});

B({n:2,judul:'Hamdalah dan shalawat',
 s1:'الْحَمْدُ لِلَّهِ وَصَلَّى اللَّهُ',s2:'عَلَى نَبِيِّهِ وَمُصْطَفَاهُ',
 terjemah:'Segala puji bagi Allah, dan semoga Allah bershalawat atas Nabi-Nya dan pilihan-Nya.',
 mufradat:[['الْحَمْدُ','pujian','alif-lam istighraq, jinsi, atau \'ahdi'],['وَصَلَّى اللَّهُ','semoga Allah bershalawat','jumlah khabariyyah bermakna doa'],['نَبِيِّهِ','Nabi-Nya','dengan atau tanpa hamzah (نَبِيء)'],['مُصْطَفَاهُ','pilihan-Nya','dari الصَّفْوَة: kemurnian']],
 syarah:'Setelah memperkenalkan diri, penazham memuji Allah, lalu bershalawat atas Nabi ﷺ. Zakariyya al-Anshari menjelaskan bahwa alif-lam pada **الْحَمْدُ** bisa bermakna istighraq, jinsi, atau \'ahdi, dan pada semua kemungkinan itu ia menunjukkan bahwa pujian hanya milik Allah.\n\nShalawat dari Allah berarti rahmat, dari malaikat berarti istighfar, dan dari manusia berarti doa. Al-Anshari memberi catatan: semestinya **salam** juga disebut, karena memisahkan shalawat dari salam hukumnya makruh, mengingat keduanya disandingkan dalam ﴿صَلُّوا عَلَيْهِ وَسَلِّمُوا تَسْلِيمًا﴾. Lalu ia berprasangka baik: barangkali penazham mengucapkan salam secara lisan.\n\n**مُصْطَفَاهُ** dari الصَّفْوَة, artinya hamba pilihan-Nya.',
 nukilan:[{ar:'وَكَانَ يَنْبَغِي لَهُ ذِكْرُ السَّلَامِ؛ لِأَنَّ إِفْرَادَ الصَّلَاةِ عَنْهُ مَكْرُوهٌ كَعَكْسِهِ، لِاقْتِرَانِهِمَا فِي قَوْلِهِ تَعَالَى: ﴿صَلُّوا عَلَيْهِ وَسَلِّمُوا تَسْلِيمًا﴾',id:'Semestinya penazham juga menyebut salam, karena menyendirikan shalawat tanpa salam itu makruh, begitu pula sebaliknya, sebab keduanya disandingkan dalam firman Allah ﴿صَلُّوا عَلَيْهِ وَسَلِّمُوا تَسْلِيمًا﴾.',...DQ(45)}],
 tahqiq:'Kekurangan salam ini dilengkapi pada **bait 107**: «ثُمَّ الصَّلَاةُ بَعْدُ وَالسَّلَامُ», sehingga shalawat dan salam bertemu dalam satu manzhumah.\n\n**النَّبِيّ** dibaca tanpa hamzah oleh mayoritas qurra\'; Nafi\' membacanya dengan hamzah (النَّبِيء).',
 contoh:[{ayat:'إِنَّ اللَّهَ وَمَلَائِكَتَهُ يُصَلُّونَ عَلَى النَّبِيِّ',hl:'يُصَلُّونَ عَلَى النَّبِيِّ',surah:'QS. Al-Ahzab: 56',ket:'Dasar perintah shalawat dan salam.'}],
 mindmap:MM('Bait 2',['Hamdalah',['Alif-lam: istighraq/jinsi/\'ahdi','Pujian khusus milik Allah']],['Shalawat',['Allah: rahmat','Malaikat: istighfar','Manusia: doa']],['Catatan al-Anshari',['Salam tidak disebut','Makruh memisahkan','Dilengkapi bait 107']],['Sifat Nabi',['نَبِيّ','مُصْطَفَى: pilihan']])
});

B({n:3,judul:'Keluarga, sahabat, dan ahli Al-Qur\'an',
 s1:'مُحَمَّدٍ وَآلِهِ وَصَحْبِهِ',s2:'وَمُقْرِئِ الْقُرْآنِ مَعْ مُحِبِّهِ',
 terjemah:'(Yaitu) Muhammad, keluarganya, para sahabatnya, dan pengajar Al-Qur\'an beserta pecintanya.',
 mufradat:[['آلِهِ','keluarganya','menurut fuqaha Syafi\'iyyah: mukmin Bani Hasyim & Bani al-Muththalib'],['صَحْبِهِ','sahabatnya','isim jamak dari صَاحِب'],['مُقْرِئِ الْقُرْآنِ','pengajar Al-Qur\'an','yang mengajarkan bacaan dengan sanad'],['مُحِبِّهِ','pecintanya','pecinta Al-Qur\'an atau pecinta muqri\'']],
 syarah:'**مُحَمَّدٍ** adalah badal dari نَبِيِّهِ pada bait sebelumnya. Shalawat diperluas kepada **keluarga** beliau, yang menurut al-Anshari adalah orang-orang beriman dari Bani Hasyim dan Bani al-Muththalib, kemudian kepada **para sahabat**, yaitu setiap muslim yang pernah berjumpa Nabi ﷺ walau sesaat dan wafat dalam keislaman.\n\nKeistimewaan bait ini adalah doa bagi **muqri\' (pengajar Al-Qur\'an)** beserta **pecintanya**. Penazham sendiri seorang muqri\', sehingga ia mendoakan sesama ahli Al-Qur\'an dan siapa pun yang mencintai mereka.\n\nAl-Anshari menyebut dua pendapat tentang asal kata **آل**: dari أَهْل (karena tashghir-nya أُهَيْل) atau dari أَوْل (tashghir-nya أُوَيْل). Kata ini hanya dipakai untuk orang-orang mulia.',
 nukilan:[{ar:'«وَ» عَلَى «آلِهِ» وَهُمْ مُؤْمِنُو بَنِي هَاشِمٍ وَبَنِي الْمُطَّلِبِ عَلَى الْأَصَحِّ، وَأَصْلُهُ: «أَهْلٌ» لِتَصْغِيرِهِ عَلَى «أُهَيْلٍ»',id:'"Dan atas keluarganya", yaitu orang-orang beriman dari Bani Hasyim dan Bani al-Muththalib menurut pendapat yang paling sahih. Asal kata آل adalah أَهْل, karena bentuk tashghir-nya أُهَيْل.',...DQ(49)}],
 tahqiq:'Kata **مَعْ** disukunkan \'ain-nya (lughah Rabi\'ah) demi wazan.\n\nDengan doa bagi muqri\' dan pecintanya, Ibnul Jazari mengajarkan adab: menghormati dan mendoakan orang yang mengajarkan Al-Qur\'an, karena melalui merekalah bacaan sampai bersanad hingga Rasulullah ﷺ.',
 contoh:[],
 mindmap:MM('Bait 3',['مُحَمَّدٍ',['Badal dari نَبِيِّهِ']],['آل',['Mukmin Bani Hasyim & Muththalib','Asal: أَهْل / أَوْل']],['صَحْب',['Berjumpa Nabi walau sesaat']],['Ahli Al-Qur\'an',['Muqri\' (pengajar)','Pecintanya']])
});

B({n:4,judul:'Nama dan tujuan kitab',
 s1:'وَبَعْدُ: إِنَّ هَذِهِ «مُقَدِّمَهْ»',s2:'فِيمَا عَلَى قَارِئِهِ أَنْ يَعْلَمَهْ',
 terjemah:'Adapun sesudah itu: sesungguhnya ini adalah sebuah "Muqaddimah" tentang hal-hal yang wajib diketahui oleh pembaca Al-Qur\'an.',
 mufradat:[['وَبَعْدُ','adapun sesudah itu','pemisah dari khutbah ke inti'],['مُقَدِّمَهْ','pengantar','dal kasrah (lebih masyhur) atau fathah'],['قَارِئِهِ','pembacanya','dhamir kembali kepada Al-Qur\'an'],['يَعْلَمَهْ','mengetahuinya','hal yang dianggap dalam tajwid']],
 syarah:'Dengan **وَبَعْدُ**, yaitu sesudah basmalah, hamdalah, dan shalawat, penazham masuk ke inti. Isyarat **هَذِهِ** menunjuk kepada isi manzhumah: bisa sesuatu yang konkret bila khutbah ditulis setelah nazham selesai, atau sesuatu yang ada di pikiran bila ditulis sebelumnya.\n\nAl-Anshari menjelaskan bahwa **مُقَدِّمَة** dengan dal kasrah lebih masyhur, diambil dari مُقَدِّمَةُ الْجَيْشِ (barisan terdepan pasukan), dari fi\'il lazim قَدِمَ yang bermakna تَقَدَّمَ. Boleh juga dengan fathah (مُقَدَّمَة) seperti مُقَدَّمَةُ الرَّحْلِ. Maksudnya, kitab ini adalah **pengantar ringkas** tentang hal-hal yang harus diketahui pembaca Al-Qur\'an untuk mentajwidkan bacaannya.',
 nukilan:[{ar:'وَالْمُرَادُ أَنَّ هَذِهِ أُرْجُوزَةٌ لَطِيفَةٌ ... «عَلَى قَارِئِهِ» أَيِ: الْقُرْآنِ «أَنْ يَعْلَمَهُ» مِمَّا يُعْتَبَرُ فِي تَجْوِيدِهِ',id:'Maksudnya: ini adalah urjuzah (nazham rajaz) yang ringkas tentang apa yang wajib diketahui pembaca Al-Qur\'an, yakni hal-hal yang diperhitungkan dalam mentajwidkannya.',...DQ(52)}],
 tahqiq:'Nama lengkap manzhumah: **«الْمُقَدِّمَةُ فِيمَا يَجِبُ عَلَى قَارِئِ الْقُرْآنِ أَنْ يَعْلَمَهُ»**, dan lebih dikenal sebagai **al-Muqaddimah al-Jazariyyah**. Pada **مُقَدِّمَهْ** dan **يَعْلَمَهْ**, ha\' disukunkan untuk qafiyah.',
 contoh:[],
 mindmap:MM('Bait 4',['وَبَعْدُ',['Masuk inti']],['هَذِهِ',['Isyarat konkret / di pikiran']],['مُقَدِّمَهْ',['Kasrah dal: lebih masyhur','Dari مُقَدِّمَةُ الْجَيْش','Fathah: boleh']],['Isi',['Yang wajib diketahui qari\'','Untuk tajwid bacaan']])
});

B({n:5,judul:'Kewajiban sebelum memulai',
 s1:'إِذْ وَاجِبٌ عَلَيْهِمُ مُحَتَّمُ',s2:'قَبْلَ الشُّرُوعِ أَوَّلًا أَنْ يَعْلَمُوا',
 terjemah:'Karena sesungguhnya wajib lagi pasti atas mereka, sebelum memulai, pertama-tama untuk mengetahui …',
 mufradat:[['إِذْ','karena','huruf ta\'lil'],['وَاجِبٌ مُحَتَّمُ','wajib dan pasti','penegasan makna wajib'],['قَبْلَ الشُّرُوعِ','sebelum memulai','sebelum masuk qira\'at/talaqqi'],['عَلَيْهِمُ','atas mereka','mim dhammah, di-isyba\' untuk wazan']],
 syarah:'Bait ini menjelaskan **alasan** penulisan kitab: para pembaca Al-Qur\'an **wajib** lebih dahulu mengetahui dasar-dasar yang disebut pada bait berikutnya, sebelum mereka memulai membaca dan mengambil qira\'at dari guru.\n\nMuhaqqiq Ad-Daqa\'iq menukil pembagian **wajib** dalam ilmu tajwid (dari Nihayah al-Qaul al-Mufid):\n• **Wajib syar\'i**: menjaga huruf dari perubahan bentuk dan rusaknya makna. Yang meninggalkannya berdosa, misalnya membaca أَنْعَمْتُ dengan dhammah ta\' di al-Fatihah, atau mengubah i\'rab.\n• **Wajib shina\'i**: seperti idgham, ikhfa\', iqlab, tarqiq, dan tafkhim. Menurut pilihan ulama muta\'akhkhirin, yang meninggalkannya tidak berdosa (tetapi tercela menurut ahli fan ini), sedangkan ulama mutaqaddimin memandang semuanya wajib secara syar\'i.',
 nukilan:[{ar:'يَنْقَسِمُ الْوَاجِبُ فِي عِلْمِ التَّجْوِيدِ إِلَى: وَاجِبٍ شَرْعِيٍّ ... وَوَاجِبٍ صِنَاعِيٍّ ... كَالْإِدْغَامِ وَالْإِخْفَاءِ وَالْإِقْلَابِ وَالتَّرْقِيقِ وَالتَّفْخِيمِ، فَلَا يَأْثَمُ تَارِكُهُ عَلَى اخْتِيَارِ الْمُتَأَخِّرِينَ، وَأَمَّا الْمُتَقَدِّمُونَ فَاخْتَارُوا وُجُوبَ الْجَمِيعِ',id:'Wajib dalam ilmu tajwid terbagi menjadi wajib syar\'i dan wajib shina\'i, seperti idgham, ikhfa\', iqlab, tarqiq, dan tafkhim. Yang meninggalkan wajib shina\'i tidak berdosa menurut pilihan ulama muta\'akhkhirin, sedangkan ulama mutaqaddimin memilih bahwa semuanya wajib.',...DQ(52,true)}],
 tahqiq:'Kewajiban mempelajari ilmu tajwid secara teori hukumnya **fardhu kifayah**, sedangkan membaca dengan tajwid (praktik) hukumnya **fardhu \'ain** atas setiap pembaca Al-Qur\'an, sebagaimana akan ditegaskan pada bait 27.',
 contoh:[{ayat:'صِرَاطَ الَّذِينَ أَنْعَمْتَ عَلَيْهِمْ',hl:'أَنْعَمْتَ',surah:'QS. Al-Fatihah: 7',ket:'Mengubah fathah ta\' menjadi dhammah adalah lahn jali yang merusak makna.'}],
 mindmap:MM('Bait 5',['Alasan (إِذْ)',['Wajib & pasti']],['Waktu',['Sebelum memulai qira\'at']],['Jenis wajib',['Syar\'i: menjaga huruf & makna','Shina\'i: idgham, ikhfa\', tafkhim…']],['Khilaf',['Muta\'akhkhirin: shina\'i tidak berdosa','Mutaqaddimin: semua wajib']]),
 syaikh:SYJ(7,[{t:'Makna «وَاجِبٌ مُحَتَّمُ»',k:'Mempelajari makharij dan sifat adalah **wajib syar\'i** bagi setiap pembaca Al-Qur\'an agar mampu melafalkan bahasa Arab yang murni dan terhindar dari **lahn jali**, yaitu kesalahan fatal yang merusak makna atau harakat i\'rab.'}])
});

B({n:6,judul:'Makharij dan sifat: dasar kefasihan',
 s1:'مَخَارِجَ الْحُرُوفِ وَالصِّفَاتِ',s2:'لِيَنْطِقُوا بِأَفْصَحِ اللُّغَاتِ',
 terjemah:'… makharij huruf dan sifat-sifatnya, agar mereka berbicara dengan bahasa yang paling fasih.',
 mufradat:[['مَخَارِجَ','tempat keluar huruf','jamak مَخْرَج'],['الصِّفَاتِ','sifat huruf','yang masyhur: 17 sifat'],['لِيَنْطِقُوا','agar mereka mengucapkan','naskah lain: لِيَلْفِظُوا'],['أَفْصَحِ اللُّغَاتِ','bahasa paling fasih','bahasa Arab, bahasa Al-Qur\'an']],
 syarah:'Hal pertama yang wajib diketahui adalah **makharij huruf** (tempat keluarnya) dan **sifat-sifatnya**. Al-Anshari mendefinisikan: **makhraj huruf** adalah tempat keluarnya huruf melalui suara, sedangkan **huruf** adalah suara yang bersandar pada makhraj yang nyata (seperti tenggorokan) atau perkiraan (seperti rongga mulut untuk huruf mad).\n\nYang dimaksud dengan sifat di sini adalah yang masyhur, yaitu **17 sifat**. Tujuannya agar pembaca berbicara dengan **bahasa paling fasih**, yaitu bahasa Arab yang menjadi bahasa turunnya Al-Qur\'an.\n\nAl-Anshari juga menyebut huruf-huruf cabang (far\'iyyah) yang terlahir dari huruf asli. Yang fasih dan ada dalam Al-Qur\'an ada lima: alif mumalah, hamzah musahhalah, lam mufakhkhamah, shad yang di-isymam-kan suara zai, dan nun mukhfah.',
 nukilan:[{ar:'«لِيَنْطِقُوا» وَفِي نُسْخَةٍ «لِيَلْفِظُوا» «بِأَفْصَحِ اللُّغَاتِ» وَهِيَ لُغَةُ الْعَرَبِ الَّتِي نَزَلَ الْقُرْآنُ بِهَا',id:'«لِيَنْطِقُوا», dalam naskah lain «لِيَلْفِظُوا», "dengan bahasa yang paling fasih", yaitu bahasa Arab yang dengannya Al-Qur\'an diturunkan.',...DQ(55)}],
 tahqiq:'**Perbedaan naskah:** al-Ihkam (hlm. 65) menetapkan **لِيَنْطِقُوا**; Ad-Daqa\'iq mencatat naskah **لِيَلْفِظُوا**, dan bentuk ini yang tertulis dalam transkrip daurah. Maknanya sama.\n\nHadits "Cintailah bahasa Arab karena tiga hal: aku orang Arab, Al-Qur\'an berbahasa Arab, dan bahasa penghuni surga adalah Arab" disebut dalam syarah. Muhaqqiq menukil penilaian al-\'Uqaili ("munkar, tidak ada asalnya") dan Ibnul Jauzi ("maudhu\'"). Maka ia tidak dijadikan dalil.',
 contoh:[{ayat:'إِنَّا أَنْزَلْنَاهُ قُرْآنًا عَرَبِيًّا',hl:'قُرْآنًا عَرَبِيًّا',surah:'QS. Yusuf: 2',ket:'Al-Qur\'an diturunkan dalam bahasa Arab yang fasih.'}],
 mindmap:MM('Bait 6',['Makharij',['Tempat keluar huruf','Nyata / perkiraan']],['Sifat',['17 sifat masyhur']],['Tujuan',['Bahasa paling fasih','Bahasa Al-Qur\'an']],['Huruf far\'iyyah fasih',['Alif mumalah','Hamzah musahhalah','Lam tafkhim','Shad isymam','Nun mukhfah']],['Naskah',['لِيَنْطِقُوا / لِيَلْفِظُوا']])
});

B({n:7,judul:'Tajwid, waqaf, dan rasm',
 s1:'مُحَرِّرِي التَّجْوِيدِ وَالْمَوَاقِفِ',s2:'وَمَا الَّذِي رُسِمَ فِي الْمَصَاحِفِ',
 terjemah:'(Dalam keadaan) menguasai tajwid dan tempat-tempat waqaf, serta apa yang ditulis dalam mushaf-mushaf.',
 mufradat:[['مُحَرِّرِي','para penguasa (tahqiq)','hal dari fa\'il يَعْلَمُوا; nun dibuang karena idhafah'],['الْمَوَاقِف','tempat-tempat waqaf','dan tempat ibtida\''],['رُسِمَ','ditulis','rasm \'Utsmani'],['الْمَصَاحِف','mushaf-mushaf','enam mushaf \'Utsmani']],
 syarah:'Selain makharij dan sifat, pembaca harus menguasai tiga hal lagi:\n• **التَّجْوِيد**: memberi setiap huruf haknya dalam pengucapan.\n• **الْمَوَاقِف**: tempat-tempat waqaf dan ibtida\'.\n• **الرَّسْم**: cara penulisan dalam **mushaf \'Utsmani**.\n\nAl-Anshari menafsirkan **مُحَرِّرِي** sebagai hal (keterangan keadaan): mereka wajib mengetahui semua itu **dalam keadaan** mentahqiq tajwid dan mawaqif.\n\nMuhaqqiq menjelaskan sejarah mushaf: Khalifah \'Utsman رضي الله عنه memerintahkan penulisan beberapa mushaf yang dikirim ke Syam, Makkah, Kufah, dan Bashrah, dan dua disimpan di Madinah. Bila disebut **al-Mushaf al-Imam**, yang dimaksud adalah mushaf khusus milik \'Utsman.',
 nukilan:[{ar:'«مُحَرِّرِي» أَيْ: وَاجِبٌ عَلَيْهِمْ أَنْ يَعْلَمُوا مَا ذُكِرَ حَالَةَ كَوْنِهِمْ مُحَقِّقِي «التَّجْوِيدِ» لِلْقُرْآنِ وَ«الْمَوَاقِفِ» أَيْ: مَحَالِّ الْوَقْفِ وَمَحَالِّ الِابْتِدَاءِ',id:'«مُحَرِّرِي»: mereka wajib mengetahui hal-hal tersebut dalam keadaan menguasai tajwid Al-Qur\'an dan «الْمَوَاقِف», yaitu tempat-tempat waqaf dan ibtida\'.',...DQ(57)}],
 tahqiq:'Ketiga hal ini dibahas di akhir manzhumah: **waqaf dan ibtida\'** (bait 73–78), **maqthu\' dan maushul** (bait 79–93), dan **ta\' ta\'nits** (bait 94–100). Inilah peta isi kitab yang disebut di muqaddimah.',
 contoh:[],
 mindmap:MM('Bait 7',['مُحَرِّرِي',['Hal: dalam keadaan menguasai']],['Tajwid',['Hak huruf']],['Mawaqif',['Waqaf & ibtida\'','→ bait 73–78']],['Rasm',['Mushaf \'Utsmani','Mushaf al-Imam']])
});

B({n:8,judul:'Maqthu\', maushul, dan ta\' ta\'nits',
 s1:'مِنْ كُلِّ مَقْطُوعٍ وَمَوْصُولٍ بِهَا',s2:'وَتَاءِ أُنْثَى لَمْ تَكُنْ تُكْتَبْ بِـ«هَا»',
 terjemah:'Yaitu setiap kata yang ditulis terpisah dan bersambung di dalamnya, serta ta\' ta\'nits yang tidak ditulis dengan ha\'.',
 mufradat:[['مَقْطُوع','terpisah','seperti أَنْ لَا di sebagian tempat'],['مَوْصُول','bersambung','seperti أَلَّا di tempat lain'],['تَاءِ أُنْثَى','ta\' ta\'nits','yang biasanya ditulis marbuthah'],['بِـ«هَا»','dengan ha\'','asalnya بِهَاء; hamzah dibuang saat waqaf']],
 syarah:'Bagian rasm yang harus diketahui diperinci menjadi dua:\n1. **Maqthu\' dan maushul**: kata-kata yang ditulis terpisah di suatu tempat tetapi bersambung di tempat lain, misalnya أَنْ لَا dan أَلَّا, كُلَّ مَا dan كُلَّمَا.\n2. **Ta\' ta\'nits yang ditulis panjang (mabsuthah)**: kata-kata seperti رَحْمَت، نِعْمَت، امْرَأَت، سُنَّت yang di sebagian tempat ditulis dengan ta\' terbuka, padahal kaidah umumnya ditulis dengan ta\' marbuthah.\n\nPengetahuan ini penting untuk **waqaf**: kata yang ditulis terpisah boleh diwaqafkan pada kata pertamanya ketika darurat atau ikhtibar, sedangkan yang bersambung tidak. Ta\' mabsuthah diwaqafkan dengan ta\' bagi Hafsh, sedangkan ta\' marbuthah diwaqafkan dengan ha\'.',
 nukilan:[{ar:'هُنَاكَ مَوَاضِعُ فِي كِتَابِ اللَّهِ ... لِبَعْضِ الْأَسْمَاءِ الْمُنْتَهِيَةِ بِتَاءِ التَّأْنِيثِ الْمَرْبُوطَةِ كَامْرَأَةٍ وَسُنَّةٍ وَرَحْمَةٍ وَنِعْمَةٍ كُتِبَتْ بِالتَّاءِ الْمَجْرُورَةِ (الْمَبْسُوطَةِ) عَلَى خِلَافِ الْأَصْلِ، فَلَا بُدَّ لِلْقَارِئِ مِنْ مَعْرِفَتِهَا',id:'Ada tempat-tempat dalam Kitabullah di mana sebagian isim yang berakhir dengan ta\' ta\'nits marbuthah, seperti امْرَأَة، سُنَّة، رَحْمَة، نِعْمَة, ditulis dengan ta\' terbuka (mabsuthah), menyelisihi asalnya. Maka qari\' wajib mengetahuinya.',...DQ(58,true)}],
 tahqiq:'**Dhabth akhir bait:** al-Ihkam menulis **«بِـ«هَا»»**, yaitu بِهَاء dengan hamzah dibuang karena waqaf (dialek yang membuang hamzah di akhir kata saat waqaf, seperti qira\'at Hamzah). Sebagian edisi menulis «تُكْتَبْ بِتَا»; maknanya terbalik dan menyelisihi naskah yang muktamad.\n\n**تُكْتَبْ** asalnya marfu\' (تُكْتَبُ), tetapi disukunkan karena darurat nazham.',
 contoh:[{ayat:'إِنَّ رَحْمَتَ اللَّهِ قَرِيبٌ مِنَ الْمُحْسِنِينَ',hl:'رَحْمَتَ',surah:'QS. Al-A\'raf: 56',ket:'Ditulis dengan ta\' mabsuthah; Hafsh waqaf dengan ta\'.'}],
 mindmap:MM('Bait 8',['Maqthu\' & maushul',['أَنْ لَا / أَلَّا','كُلَّ مَا / كُلَّمَا','→ bait 79–93']],['Ta\' ta\'nits mabsuthah',['رَحْمَت، نِعْمَت…','→ bait 94–100']],['Faedah',['Menentukan cara waqaf']],['Dhabth',['بِـ«هَا» = بِهَاء']])
});

BAB({id:'makharij',title:'Makharij Huruf',ar:'بَابُ مَخَارِجِ الْحُرُوفِ',from:9,to:19,
 mindmap:MM('17 makhraj (5 area)',['Jauf (1)',['ا و ي mad']],['Halq (3)',['ء ه','ع ح','غ خ']],['Lisan (10)',['ق','ك','ج ش ي','ض','ل','ن','ر','ط د ت','ص ز س','ظ ذ ث']],['Syafatan (2)',['ف','و ب م']],['Khaisyum (1)',['Ghunnah']])});

B({n:9,judul:'Jumlah makhraj: tujuh belas',
 s1:'مَخَارِجُ الْحُرُوفِ سَبْعَةَ عَشَرْ',s2:'عَلَى الَّذِي يَخْتَارُهُ مَنِ اخْتَبَرْ',
 terjemah:'Makhraj huruf ada tujuh belas, menurut (pendapat) yang dipilih oleh orang yang telah mengujinya.',
 mufradat:[['سَبْعَةَ عَشَرْ','tujuh belas','tamyiz مَخْرَجًا dibuang'],['يَخْتَارُهُ','memilihnya','pendapat terpilih'],['مَنِ اخْتَبَرْ','yang menguji','ahli yang meneliti makharij']],
 syarah:'Penazham menetapkan jumlah makhraj **17**, mengikuti pendapat al-Khalil bin Ahmad yang dipilih oleh para peneliti. Al-Anshari menyebut dua pendapat lain:\n• **16 makhraj** (Sibawaih dan pengikutnya): menggugurkan makhraj **al-jauf** dan membagi huruf-hurufnya ke makhraj lain.\n• **14 makhraj** (al-Farra\' dan pengikutnya): selain menggugurkan al-jauf, juga menjadikan **lam, nun, dan ra\'** satu makhraj.\n\nKe-17 makhraj ini terkumpul dalam **lima area umum**: al-jauf, al-halq (tenggorokan), al-lisan (lidah), asy-syafatan (dua bibir), dan al-khaisyum (rongga hidung).\n\nCara mengetahui makhraj sebuah huruf: sukunkan atau tasydidkan huruf itu, masukkan hamzah washal sebelumnya, lalu dengarkan di mana suara berhenti. Itulah makhrajnya.',
 nukilan:[{ar:'«مَخَارِجُ الْحُرُوفِ سَبْعَةَ عَشَرَ» مَخْرَجًا «عَلَى» الْقَوْلِ «الَّذِي يَخْتَارُهُ مَنِ اخْتَبَرَ» ذَلِكَ مِنْ أَهْلِ الْمَعْرِفَةِ بِهَا',id:'Makhraj huruf ada tujuh belas menurut pendapat yang dipilih oleh orang yang telah mengujinya dari kalangan ahli yang mengetahuinya.',...DQ(60)},
  {ar:'مَخَارِجُ الْحُرُوفِ سَبْعَةَ عَشَرْ … عَلَى الَّذِي يَخْتَارُهُ مَنِ اخْتَبَرْ',id:'Teks bait sebagaimana dalam edisi Mutun Thalib al-\'Ilm.',kitab:'Al-Muqaddimah al-Jazariyyah — Mutun Thalib al-\'Ilm',url:SH+'1096/9',hal:'hlm. 13'}],
 tahqiq:'Pendapat 17 makhraj adalah **pendapat yang diamalkan** (\'alaihil \'amal) di kalangan ahli qira\'at, karena paling rinci dan sesuai dengan kenyataan pengucapan.',
 contoh:[],
 mindmap:MM('Bait 9',['17 makhraj',['Al-Khalil','Ibnul Jazari','Dipilih ahli']],['16 makhraj',['Sibawaih, asy-Syathibi','Tanpa al-jauf']],['14 makhraj',['Al-Farra\'','ل ن ر satu makhraj']],['5 area umum',['Jauf','Halq','Lisan','Syafatan','Khaisyum']],['Cara menguji',['Sukunkan + hamzah washal']]),
 syaikh:SYJ(7,[{t:'Tiga mazhab makhraj',k:'(1) **17 makhraj**: al-Khalil bin Ahmad dan Ibnul Jazari, menetapkan makhraj al-jauf untuk tiga huruf mad. (2) **16 makhraj**: Sibawaih, asy-Syathibi, Makki bin Abi Thalib, dan Abu \'Amr ad-Dani; al-jauf digugurkan, alif dikembalikan ke pangkal tenggorokan, ya\' ke tengah lidah, dan wau ke dua bibir. (3) **14 makhraj**: al-Farra\', Quthrub, dan al-Jarmi; al-jauf digugurkan dan lam, nun, ra\' disatukan di ujung lidah.'}])
});

B({n:10,judul:'Makhraj al-jauf: huruf mad',
 s1:'فَأَلِفُ الْجَوْفِ وَأُخْتَاهَا، وَهِيْ',s2:'حُرُوفُ مَدٍّ لِلْهَوَاءِ تَنْتَهِي',
 terjemah:'Maka alif (keluar dari) al-jauf, demikian pula dua saudaranya; ketiganya adalah huruf mad yang berakhir bersama udara.',
 mufradat:[['الْجَوْف','rongga (tenggorokan & mulut)','makhraj perkiraan (muqaddar)'],['أُخْتَاهَا','dua saudaranya','wau sukun berdhammah sebelumnya, ya\' sukun berkasrah sebelumnya'],['لِلْهَوَاءِ','bersama udara','udara mulut, yakni suara'],['تَنْتَهِي','berakhir','selesai bersama habisnya suara']],
 syarah:'Makhraj pertama adalah **al-jauf**, yaitu rongga tenggorokan dan mulut. Dari sini keluar **tiga huruf mad**: alif, wau sukun yang didahului dhammah, dan ya\' sukun yang didahului kasrah. Ketiganya dihimpun dalam kata **نُوحِيهَا**.\n\nAl-Anshari menjelaskan bahwa huruf-huruf ini tidak memiliki tempat tertentu (hayyiz muhaqqaq) tempat suara berhenti; ia **berakhir bersama habisnya udara (suara)**. Karena itu dinamai huruf mad dan lin: keluar dengan panjang dan lunak tanpa beban pada lidah, karena makhrajnya luas. Bila makhraj luas, suara menyebar dan memanjang.\n\nBila wau dan ya\' berharakat, atau sukun tetapi tidak didahului harakat yang sejenis, keduanya memiliki makhraj tertentu: **wau** dari dua bibir dan **ya\'** dari tengah lidah.',
 nukilan:[{ar:'«وَهِيَ» بِكَسْرِ الْهَاءِ، أَيِ: الْأَلِفُ وَأُخْتَاهَا «حُرُوفُ مَدٍّ» وَلِينٍ «لِلْهَوَاءِ» أَيْ: هَوَاءِ الْفَمِ، وَهُوَ: الصَّوْتُ ... «تَنْتَهِي» ... أَيْ: تَرْجِعُ إِلَيْهِ فَهِيَ بِهِ أَشْبَهُ',id:'"Ia", yaitu alif dan dua saudaranya, adalah huruf mad dan lin yang berakhir bersama udara mulut, yakni suara. Ia kembali kepada suara, sehingga lebih mirip dengannya.',...DQ(63)}],
 tahqiq:'Al-Anshari menambahkan cara membedakan ketiganya meski satu makhraj: alif **naik** (tasha\'\'ud), ya\' **turun** (tasaffful), dan wau **di tengah** (i\'tiradh).\n\nMuhaqqiq menukil Mulla \'Ali al-Qari: huruf-huruf ini disebut **huruf \'illah** dalam makna umum (berharakat atau sukun), **huruf mad** bila sukun dan didahului harakat sejenis, dan **huruf lin** secara khusus untuk wau dan ya\' sukun yang didahului fathah.',
 contoh:[{ayat:'نُوحِيهَا إِلَيْكَ',hl:'نُوحِيهَا',surah:'QS. Hud: 49',ket:'Satu kata yang menghimpun ketiga huruf mad.'}],
 lahn:'Kesalahan umum: memberi "tekanan" pada huruf mad seolah-olah ia punya makhraj di lidah, misalnya alif ditebalkan di pangkal tenggorokan. Huruf mad cukup dialirkan bersama suara sesuai kadar mad-nya.',
 mindmap:MM('Bait 10',['Al-jauf',['Rongga tenggorokan & mulut','Makhraj muqaddar']],['3 huruf mad',['Alif','Wau sukun + dhammah','Ya\' sukun + kasrah','نُوحِيهَا']],['Sifat',['Berakhir bersama udara','Mad & lin: tanpa beban']],['Pembeda',['Alif naik','Ya\' turun','Wau di tengah']],['Bila berharakat',['Wau: bibir','Ya\': tengah lidah']])
});

B({n:11,judul:'Pangkal dan tengah tenggorokan',
 s1:'ثُمَّ لِأَقْصَى الْحَلْقِ: هَمْزٌ هَاءُ',s2:'ثُمَّ لِوَسْطِهِ: فَعَيْنٌ حَاءُ',
 terjemah:'Kemudian dari pangkal tenggorokan: hamzah dan ha\'; kemudian dari tengahnya: \'ain dan ha\'.',
 mufradat:[['أَقْصَى الْحَلْقِ','tenggorokan terjauh','yang paling dekat ke dada'],['هَمْزٌ هَاءُ','hamzah, ha\'','ha\' bertitik bundar (ه)'],['وَسْطِهِ','tengahnya','sin disukunkan: lughah dha\'ifah demi wazan'],['عَيْنٌ حَاءُ','\'ain, ha\'','keduanya muhmal (tanpa titik)']],
 syarah:'Makhraj kedua: **pangkal tenggorokan** (aqshal halq), bagian yang paling jauh dari mulut. Darinya keluar **hamzah** lalu **ha\'** (ه). Hamzah lebih dalam daripada ha\'.\n\nMakhraj ketiga: **tengah tenggorokan** (wasthul halq). Darinya keluar **\'ain** lalu **ha\'** (ح). Keduanya disebut **muhmalatan** karena tidak bertitik.\n\nAl-Anshari menjelaskan bahwa **وَسْط** dengan sin sukun adalah lughah yang lemah; yang masyhur **وَسَط** dengan fathah. Penazham memakainya demi wazan. Muhaqqiq menyebut kaidah: bila kata itu bisa diganti dengan «بَيْن», ia dibaca sukun (جَلَسْتُ وَسْطَ الْقَوْمِ); bila tidak, dibaca fathah (وَسَطَ الدَّارِ). Ada pula naskah «وَمِنْ وَسَطِهِ».',
 nukilan:[{ar:'«ثُمَّ لِوَسْطِهِ» بِإِسْكَانِ السِّينِ لُغَةٌ ضَعِيفَةٌ فِي فَتْحِهِ ... «فَعَيْنٌ حَاءُ» أَيْ: ثُمَّ لِوَسَطِ الْحَلْقِ حَرْفَانِ: عَيْنٌ فَحَاءٌ مُهْمَلَتَانِ',id:'"Kemudian dari tengahnya": sin disukunkan, sebuah lughah yang lemah dibanding fathah. "\'Ain dan ha\'": dari tengah tenggorokan keluar dua huruf, \'ain lalu ha\', keduanya muhmal (tanpa titik).',...DQ(67)}],
 tahqiq:'Urutan dalam satu makhraj (hamzah sebelum ha\', \'ain sebelum ha\') mengikuti pendapat yang memandang adanya perbedaan kedalaman di dalam satu makhraj. Sebagian ulama memandang keduanya sejajar.',
 contoh:[{ayat:'مَنْ آمَنَ',hl:'آمَنَ',surah:'QS. Al-Baqarah: 62',ket:'Hamzah: pangkal tenggorokan.'},{ayat:'أَنْعَمْتَ عَلَيْهِمْ',hl:'عَلَيْهِمْ',surah:'QS. Al-Fatihah: 7',ket:'\'Ain: tengah tenggorokan.'}],
 lahn:'Lahn yang sering terjadi: mengucapkan **ح** seperti **ه** (keduanya terdengar ringan), atau **ع** seperti hamzah. Perbedaan ini bisa mengubah makna: حَلَّ vs هَلَّ, عَلِمَ vs أَلِمَ.',
 mindmap:MM('Bait 11',['Aqshal halq',['ء (lebih dalam)','ه']],['Wasthul halq',['ع','ح','Muhmal: tanpa titik']],['Bahasa',['وَسْط: lughah lemah','Naskah: وَمِنْ وَسَطِهِ']])
});

B({n:12,judul:'Ujung tenggorokan, qaf, dan kaf',
 s1:'أَدْنَاهُ: غَيْنٌ خَاؤُهَا، وَالْقَافُ:',s2:'أَقْصَى اللِّسَانِ فَوْقُ، ثُمَّ الْكَافُ',
 terjemah:'Ujung tenggorokan (paling dekat ke mulut): ghain dan kha\'. Qaf: pangkal lidah bagian atas, kemudian kaf …',
 mufradat:[['أَدْنَاهُ','yang terdekat','bagian tenggorokan terdekat ke mulut'],['غَيْنٌ خَاؤُهَا','ghain dan kha\'','keduanya mu\'jam (bertitik)'],['أَقْصَى اللِّسَانِ','pangkal lidah','bagian yang dekat ke tenggorokan'],['فَوْقُ','di atas','mabni dhammah: atas relatif terhadap kaf']],
 syarah:'Makhraj keempat: **ujung tenggorokan** (adnal halq), bagian yang paling dekat ke mulut. Darinya keluar **ghain** dan **kha\'**, keduanya bertitik. Al-Anshari menyebut bahwa penazham menisbahkan kha\' kepada ghain (خَاؤُهَا) karena keduanya serupa dalam semua sifat kecuali jahr: ghain majhur sedangkan kha\' mahmus. Dengan demikian makharij halq ada **tiga** untuk **enam huruf**.\n\nKemudian dimulai makharij lisan. Makhraj kelima: **qaf**, keluar dari **pangkal lidah** bersama langit-langit lunak yang ada di atasnya. Disebut **فَوْق** karena bagian lidah yang dekat ke tenggorokan dianggap "atas".\n\nMakhraj keenam: **kaf**, yang menyempurnakan bait berikutnya (أَسْفَلُ): sedikit lebih rendah dari qaf, yakni lebih dekat ke mulut. Qaf dan kaf disebut **lahawiyyah**, dinisbahkan kepada **lahat** (anak lidah).',
 nukilan:[{ar:'وَأَضَافَ الْخَاءَ إِلَى الْغَيْنِ لِمُشَارَكَتِهَا لَهَا فِي صِفَاتِهَا إِلَّا فِي الْجَهْرِ، فَإِنَّهَا مَهْمُوسَةٌ وَالْغَيْنُ مَجْهُورَةٌ',id:'Penazham menisbahkan kha\' kepada ghain karena kha\' menyerupai ghain dalam sifat-sifatnya, kecuali jahr: kha\' mahmus, sedangkan ghain majhur.',...DQ(68)}],
 tahqiq:'**Rincian makharij halq** (dari catatan muhaqqiq): (1) aqshal halq: hamzah dan ha\'; (2) wasthul halq: \'ain dan ha\'; (3) adnal halq: ghain dan kha\'.\n\nPerbedaan qaf dan kaf: makhraj qaf **lebih dalam** dan lidah bersentuhan dengan langit-langit lunak; kaf **sedikit lebih ke depan** dan menyentuh langit-langit keras.',
 contoh:[{ayat:'مِنْ غِلٍّ',hl:'غِلٍّ',surah:'QS. Al-A\'raf: 43',ket:'Ghain: ujung tenggorokan.'},{ayat:'قُلْ هُوَ اللَّهُ أَحَدٌ',hl:'قُلْ',surah:'QS. Al-Ikhlas: 1',ket:'Qaf: pangkal lidah.'}],
 lahn:'Mengucapkan **ق** dari tenggorokan sehingga menyerupai **ء** (seperti logat sebagian Mesir) atau seperti **ك**, adalah lahn jali.',
 mindmap:MM('Bait 12',['Adnal halq',['غ','خ','Mu\'jam: bertitik','خَاؤُهَا: serupa kecuali jahr']],['Qaf',['Pangkal lidah + langit-langit lunak','فَوْقُ']],['Kaf',['Sedikit di bawah qaf','→ bait 13']],['Lahawiyyah',['Qaf & kaf']])
});

B({n:13,judul:'Kaf, tengah lidah, dan dhad',
 s1:'أَسْفَلُ، وَالْوَسْطُ: فَجِيمُ الشِّينُ يَا،',s2:'وَالضَّادُ: مِنْ حَافَتِهِ إِذْ وَلِيَا',
 terjemah:'… (kaf) lebih ke bawah. Tengah (lidah): jim, syin, dan ya\'. Dhad: dari tepinya, ketika ia bersebelahan …',
 mufradat:[['أَسْفَلُ','lebih rendah','kaf di bawah qaf (lebih ke mulut)'],['الْوَسْطُ','tengah lidah','bersama langit-langit atasnya'],['حَافَتِهِ','tepinya','tepi lidah'],['وَلِيَا','berdampingan','alif ithlaq; dengan geraham']],
 syarah:'**أَسْفَلُ** menyempurnakan bait sebelumnya: makhraj **kaf** sedikit lebih rendah dari qaf (lebih dekat ke mulut).\n\nMakhraj ketujuh: **tengah lidah** bersama langit-langit atas di hadapannya. Darinya keluar **jim, syin, dan ya\'** (yang tidak bermad). Ketiganya disebut **syajariyyah**, dari **syajr al-fam**, yaitu celah di tengah mulut.\n\nMakhraj kedelapan: **dhad**, huruf yang paling sulit. Ia keluar dari **tepi lidah** ketika tepi itu menempel pada **gigi geraham atas**, dari sisi kiri, kanan, atau keduanya. Penjelasannya bersambung ke bait berikutnya.',
 nukilan:[{ar:'«أَسْفَلُ» أَيْ: مِمَّا يَلِي الْحَلْقَ وَالْفَمَ ... وَيُسَمَّى الْحَرْفَانِ: «لَهَوِيَّيْنِ» لِأَنَّهُمَا يَخْرُجَانِ مِنْ آخِرِ اللِّسَانِ عِنْدَ اللَّهَاةِ',id:'"Lebih rendah", yaitu dari bagian yang mengarah ke mulut. Kedua huruf ini (qaf dan kaf) disebut **lahawiyyah** karena keluar dari pangkal lidah di dekat lahat (anak lidah).',...DQ(69)}],
 tahqiq:'Bagi ya\' di sini yang dimaksud adalah **ya\' berharakat atau ya\' lin**, karena ya\' mad telah disebut di al-jauf.\n\nDhad dari sisi **kiri** lebih mudah dan lebih banyak; dari sisi **kanan** lebih sulit; dari **kedua sisi** sekaligus paling sulit, dan konon \'Umar bin al-Khaththab رضي الله عنه mengucapkannya dari kedua sisi.',
 contoh:[{ayat:'وَلَا الضَّالِّينَ',hl:'الضَّالِّينَ',surah:'QS. Al-Fatihah: 7',ket:'Dhad dari tepi lidah bersama geraham atas.'}],
 lahn:'Lahn berat pada dhad: (1) diucapkan seperti **dal tebal** (دْ مُفَخَّمَة), (2) seperti **zha\'** (ظ), atau (3) dari ujung lidah. Ketiganya mengubah huruf dan bisa mengubah makna.',
 mindmap:MM('Bait 13',['Kaf',['Di bawah qaf']],['Tengah lidah',['ج','ش','ي (non-mad)','Syajariyyah']],['Dhad',['Tepi lidah','+ geraham atas','Kiri / kanan / keduanya']]),
 syaikh:SYJ(7,[{t:'Tahqiq makhraj dhad',k:'Dhad keluar dari **tepi lidah** (haffatul lisan) yang menempel pada dinding geraham atas: sisi kiri lebih mudah, kanan, atau keduanya. Syaikh mengecam keras praktik membaca dhad dari ujung lidah hingga suaranya berubah menjadi **zha\'** atau **dal tebal**, karena hal itu dapat **membatalkan shalat**.'}])
});

B({n:14,judul:'Dhad dan lam',
 s1:'الْأَضْرَاسَ مِنْ أَيْسَرَ أَوْ يُمْنَاهَا،',s2:'وَاللَّامُ: أَدْنَاهَا لِمُنْتَهَاهَا',
 terjemah:'… gigi geraham, dari (sisi) kiri atau kanannya. Lam: dari tepi terdekat (lidah) hingga ujungnya.',
 mufradat:[['الْأَضْرَاسَ','gigi geraham','maf\'ul bagi وَلِيَا; hamzahnya dibaca washal'],['أَيْسَرَ','kiri','lebih mudah'],['يُمْنَاهَا','kanannya',''],['أَدْنَاهَا لِمُنْتَهَاهَا','dari yang terdekat sampai ujungnya','لِ bermakna إِلَى']],
 syarah:'Penyempurnaan makhraj **dhad**: tepi lidah menempel pada **gigi geraham atas**, dari sisi kiri atau kanan.\n\nMakhraj kesembilan: **lam**. Ia keluar dari **bagian depan tepi lidah**, dari awal tepi hingga **ujungnya**, bersama gusi gigi atas: gigi dhahik, nab, ruba\'iyyah, dan tsaniyyah.\n\nAl-Anshari menjelaskan bahwa huruf **لِ** pada «لِمُنْتَهَاهَا» bermakna **إِلَى**: dari bagian tepi yang terdekat sampai ujungnya. Lam adalah huruf yang makhrajnya paling luas di antara huruf-huruf lidah.\n\nMuhaqqiq merinci jenis gigi: 4 **tsanaya** (gigi seri tengah), 4 **ruba\'iyyat**, 4 **anyab** (taring), 4 **dhawahik**, 12 **thawahin**, dan 4 **nawajidz** (geraham bungsu).',
 nukilan:[{ar:'«وَاللَّامُ أَدْنَاهَا لِمُنْتَهَاهَا» أَيْ: وَاللَّامُ مَخْرَجُهَا مِنْ أَوَّلِ حَافَةِ اللِّسَانِ مَعَ مَا يَلِيهَا مِنَ الْحَنَكِ الْأَعْلَى إِلَى آخِرِهَا',id:'"Lam: dari yang terdekat sampai ujungnya", yaitu makhraj lam dari awal tepi lidah bersama langit-langit atas yang ada di hadapannya, sampai ke ujung tepi itu.',...DQ(73)}],
 tahqiq:'**الْأَضْرَاسَ** dibaca dengan hamzah washal (لَاضْرَاسَ) karena wazan; demikian dalam sebagian edisi (Mutun Thalib al-\'Ilm menulis «لَاضْرَاسَ»).',
 contoh:[{ayat:'قُلْ هُوَ',hl:'قُلْ',surah:'QS. Al-Ikhlas: 1',ket:'Lam sukun: tepi depan lidah sampai ujungnya.'}],
 mindmap:MM('Bait 14',['Dhad (lanjutan)',['Geraham atas','Kiri lebih mudah','Kanan / keduanya']],['Lam',['Awal tepi lidah → ujung','Bersama gusi gigi atas','لِ = إِلَى']],['Gigi (32)',['Tsanaya 4','Ruba\'iyyat 4','Anyab 4','Dhawahik 4','Thawahin 12','Nawajidz 4']])
});

B({n:15,judul:'Nun dan ra\'',
 s1:'وَالنُّونُ: مِنْ طَرَفِهِ تَحْتُ اجْعَلُوا',s2:'وَالرَّا: يُدَانِيهِ لِظَهْرٍ أَدْخَلُ',
 terjemah:'Nun: jadikanlah dari ujung (lidah), di bawah (makhraj lam). Ra\': berdekatan dengannya, lebih masuk ke punggung (lidah).',
 mufradat:[['طَرَفِهِ','ujungnya','ujung lidah'],['تَحْتُ','di bawah','di bawah makhraj lam sedikit'],['يُدَانِيهِ','berdekatan dengannya','dekat makhraj nun'],['لِظَهْرٍ أَدْخَلُ','lebih masuk ke punggung','punggung lidah']],
 syarah:'Makhraj kesepuluh: **nun**, keluar dari **ujung lidah** bersama gusi gigi seri atas, sedikit **di bawah** makhraj lam. Sebagian ulama berkata sedikit di atasnya.\n\nMakhraj kesebelas: **ra\'**, berdekatan dengan makhraj nun, tetapi **lebih masuk ke punggung lidah**, karena ra\' condong ke arah lam.\n\nAl-Anshari mencatat konsekuensi urutan ini: ra\' semestinya disebut sebelum nun, sebab lebih dalam. Penazham mendahulukan nun karena tuntutan nazham. Menurut al-Farra\', Quthrub, al-Jarmi, dan Ibnu Kaisan, ketiga huruf ini (lam, nun, ra\') satu makhraj, yaitu ujung lidah. Ketiganya disebut **dzalqiyyah/dzauliqiyyah** karena keluar dari dzalaq (ujung) lidah.',
 nukilan:[{ar:'«وَالرَّا» بِالْقَصْرِ لِلْوَزْنِ مَخْرَجُهَا «يُدَانِيهِ» أَيْ: يُقَارِبُ مَخْرَجَ النُّونِ «لِظَهْرٍ أَدْخَلُ» أَيْ: وَهُوَ أَدْخَلُ إِلَى ظَهْرِ اللِّسَانِ قَلِيلًا لِانْحِرَافِهِ إِلَى اللَّامِ',id:'"Ra\'" (dipendekkan demi wazan): makhrajnya mendekati makhraj nun, tetapi sedikit lebih masuk ke punggung lidah karena ra\' condong ke arah lam.',...DQ(74)}],
 tahqiq:'**Ujung lidah** adalah area makhraj terbanyak: lam, nun, ra\', ta\'-dal-tha\', huruf shafir, dan huruf lisawiyyah keluar dari sekitar ujung lidah dengan perbedaan posisi.',
 contoh:[{ayat:'مِنْ رَبِّهِمْ',hl:'مِنْ رَبِّهِمْ',surah:'QS. Al-Baqarah: 5',ket:'Nun dan ra\' berdekatan makhraj; karena itu nun di-idgham-kan ke ra\'.'}],
 mindmap:MM('Bait 15',['Nun',['Ujung lidah','Di bawah lam (sedikit)','Pendapat lain: di atasnya']],['Ra\'',['Dekat makhraj nun','Lebih ke punggung lidah','Condong ke lam']],['Al-Farra\' dkk.',['ل ن ر satu makhraj']],['Dzalqiyyah',['Dari ujung lidah']])
});

B({n:16,judul:'Tha\', dal, ta\', dan huruf shafir',
 s1:'وَالطَّاءُ وَالدَّالُ وَتَا: مِنْهُ وَمِنْ',s2:'عُلْيَا الثَّنَايَا، وَالصَّفِيرُ: مُسْتَكِنْ',
 terjemah:'Tha\', dal, dan ta\': dari (ujung lidah) dan dari (pangkal) gigi seri atas. Huruf shafir menetap …',
 mufradat:[['مِنْهُ','dari ujung lidah','dhamir kembali ke طَرَف'],['عُلْيَا الثَّنَايَا','gigi seri atas','pangkalnya (gusi)'],['الصَّفِيرُ','huruf siulan','ص ز س'],['مُسْتَكِنْ','menetap','keluar dari']],
 syarah:'Makhraj kedua belas: **tha\', dal, dan ta\'**, dari **ujung lidah** bersama **pangkal gigi seri atas** (bagian yang dekat ke langit-langit). Ketiganya disebut **nith\'iyyah**, dinisbahkan kepada **nith\'**, yaitu kulit langit-langit atas yang berkerut.\n\nMakhraj ketiga belas: **huruf shafir**, yaitu shad, zai, dan sin. Ia "menetap" (keluar) dari ujung lidah bersama ... (bersambung ke bait berikutnya).\n\nKeterangan ta\' dan tsa\' dibaca dengan qashr (تَا، ثَا) karena wazan.',
 nukilan:[{ar:'«وَالطَّاءُ وَالدَّالُ» الْمُهْمَلَتَانِ «وَتَا» بِالْقَصْرِ لِلْوَزْنِ ... «مِنْهُ» أَيْ: مِنْ طَرَفِ اللِّسَانِ «وَمِنْ» أُصُولِ «عُلْيَا الثَّنَايَا»',id:'Tha\' dan dal (muhmal) serta ta\' (dipendekkan karena wazan) keluar dari ujung lidah dan dari pangkal gigi seri atas.',...DQ(75)}],
 tahqiq:'Huruf nith\'iyyah memiliki makhraj yang sama tetapi berbeda sifat: **tha\'** muthbaq dan musta\'li (tebal), **dal** majhur, dan **ta\'** mahmus. Karena itu ketiganya **mutajanisain**, sehingga ada idgham seperti قَدْ تَبَيَّنَ dan أَحَطتُ.',
 contoh:[{ayat:'قَدْ تَبَيَّنَ الرُّشْدُ',hl:'قَدْ تَبَيَّنَ',surah:'QS. Al-Baqarah: 256',ket:'Dal ke ta\' satu makhraj (mutajanisain): idgham.'}],
 mindmap:MM('Bait 16',['Nith\'iyyah',['ط د ت','Ujung lidah + pangkal gigi seri atas']],['Perbedaan sifat',['ط: tebal','د: jahr','ت: hams']],['Shafir',['ص ز س','→ bait 17']])
});

B({n:17,judul:'Huruf shafir dan huruf lisawiyyah',
 s1:'مِنْهُ وَمِنْ فَوْقِ الثَّنَايَا السُّفْلَى،',s2:'وَالظَّاءُ وَالذَّالُ وَثَا: لِلْعُلْيَا',
 terjemah:'… dari (ujung lidah) dan dari atas gigi seri bawah. Zha\', dzal, dan tsa\': (dari ujung lidah dan ujung) gigi seri atas …',
 mufradat:[['فَوْقِ الثَّنَايَا السُّفْلَى','di atas gigi seri bawah','celah di antara gigi seri'],['الظَّاءُ وَالذَّالُ وَثَا','zha\', dzal, tsa\'','lisawiyyah'],['لِلْعُلْيَا','gigi seri atas','ujungnya']],
 syarah:'Penyempurnaan makhraj **huruf shafir** (ص ز س): dari **ujung lidah** dan **di atas gigi seri bawah**, dengan celah sempit di antara gigi seri atas dan bawah tempat suara siulan keluar. Ketiganya disebut **asaliyyah**, dari **asalah al-lisan**, yaitu ujung lidah yang runcing.\n\nMakhraj keempat belas: **zha\', dzal, dan tsa\'**, dari **ujung lidah** bersama **ujung gigi seri atas**. Ketiganya disebut **litsawiyyah**, dinisbahkan kepada **litsah** (gusi) karena berdekatan dengannya, bukan karena keluar dari gusi.\n\nDengan demikian makharij lisan berjumlah **sepuluh** untuk **delapan belas** huruf.',
 nukilan:[{ar:'وَتُسَمَّى الثَّلَاثَةُ: «أَسَلِيَّةً»؛ لِأَنَّهَا مِنْ أَسَلَةِ اللِّسَانِ ... «وَالظَّاءُ وَالذَّالُ» الْمُعْجَمَتَانِ «وَثَا» بِالْقَصْرِ لِلْوَزْنِ ... وَتُسَمَّى الثَّلَاثَةُ: «لِثَوِيَّةً»',id:'Ketiga huruf shafir dinamai **asaliyyah** karena keluar dari asalah (ujung runcing) lidah. Zha\' dan dzal (bertitik) serta tsa\' (dipendekkan karena wazan) dinamai **litsawiyyah**.',...DQ(77)}],
 tahqiq:'Muhaqqiq menegaskan: penamaan litsawiyyah bukan berarti hurufnya keluar dari gusi, melainkan dari dekatnya.\n\n**Hati-hati** membedakan **ذ** dari **ز** dan **ث** dari **س**: ujung lidah harus menyentuh ujung gigi seri atas untuk ذ dan ث, sedangkan untuk ز dan س lidah berada di belakang gigi bawah tanpa menyentuh gigi atas.',
 contoh:[{ayat:'ظِلًّا ظَلِيلًا',hl:'ظِلًّا ظَلِيلًا',surah:'QS. An-Nisa\': 57',ket:'Zha\' (lisawiyyah): ujung lidah + ujung gigi seri atas.'}],
 lahn:'Lahn umum penutur Indonesia: **ذ** dibaca **ز** (الَّذِينَ → الَّزِينَ) dan **ث** dibaca **س** (ثُمَّ → سُمَّ). Ini mengubah huruf (lahn jali).',
 mindmap:MM('Bait 17',['Shafir',['ص ز س','Ujung lidah + di atas gigi seri bawah','Asaliyyah']],['Litsawiyyah',['ظ ذ ث','Ujung lidah + ujung gigi seri atas']],['Rekap lisan',['10 makhraj','18 huruf']])
});

B({n:18,judul:'Makhraj fa\'',
 s1:'مِنْ طَرَفَيْهِمَا، وَمِنْ بَطْنِ الشَّفَهْ:',s2:'فَالْفَا مَعَ اطْرَافِ الثَّنَايَا الْمُشْرِفَهْ',
 terjemah:'… dari ujung keduanya (lidah dan gigi). Dari bagian dalam bibir (bawah): fa\', bersama ujung gigi seri yang di atas.',
 mufradat:[['طَرَفَيْهِمَا','ujung keduanya','ujung lidah dan ujung gigi seri atas'],['بَطْنِ الشَّفَهْ','bagian dalam bibir','bibir bawah'],['اطْرَافِ','ujung-ujung','hamzahnya dinaqal: مَعَ اطْرَافِ'],['الْمُشْرِفَهْ','yang di atas','gigi seri atas']],
 syarah:'**مِنْ طَرَفَيْهِمَا** menyempurnakan makhraj zha\', dzal, dan tsa\': dari ujung lidah dan ujung gigi seri atas.\n\nMakhraj kelima belas: **fa\'**, keluar dari **bagian dalam bibir bawah** bersama **ujung gigi seri atas**. Al-Anshari menegaskan bahwa yang dimaksud adalah bibir bawah, karena fa\' tidak mungkin diucapkan dengan bibir atas.\n\nKata **مَعَ اطْرَافِ** dibaca dengan **naql** harakat hamzah ke \'ain (مَعَ ‌اطْرَافِ), demi wazan.',
 nukilan:[{ar:'«وَمِنْ بَطْنِ الشَّفَهْ فَالْفَا» بِالْقَصْرِ لِلْوَزْنِ ... «مَعَ أَطْرَافِ» بِإِسْكَانِ الْعَيْنِ وَنَقْلِ حَرَكَةِ الْهَمْزَةِ إِلَيْهَا ... «الثَّنَايَا الْمُشْرِفَةِ» أَيِ: الْعُلْيَا',id:'"Dari bagian dalam bibir: fa\'" (dipendekkan karena wazan), "bersama ujung-ujung" (\'ain disukunkan lalu harakat hamzah dipindahkan kepadanya) "gigi seri yang di atas", yaitu gigi seri atas.',...DQ(78)}],
 tahqiq:'Fa\' satu-satunya huruf yang keluar dari pertemuan **bibir dan gigi**. Ia disebut **syafawiyyah** bersama ب م و.',
 contoh:[{ayat:'فِيهِ هُدًى لِلْمُتَّقِينَ',hl:'فِيهِ',surah:'QS. Al-Baqarah: 2',ket:'Fa\': bagian dalam bibir bawah + ujung gigi seri atas.'}],
 lahn:'Jangan membaca **ف** seperti **p** atau seperti **v** (berdesis keras). Fa\' adalah huruf mahmus yang ringan dengan aliran napas.',
 mindmap:MM('Bait 18',['Lisawiyyah (lanjutan)',['Ujung lidah + ujung gigi seri atas']],['Fa\'',['Dalam bibir bawah','+ ujung gigi seri atas','Bukan bibir atas']],['Bacaan',['مَعَ اطْرَافِ: naql']])
});

B({n:19,judul:'Dua bibir dan khaisyum',
 s1:'لِلشَّفَتَيْنِ: الْوَاوُ بَاءٌ مِيمُ،',s2:'وَغُنَّةٌ: مَخْرَجُهَا الْخَيْشُومُ',
 terjemah:'Bagi dua bibir: wau, ba\', dan mim. Ghunnah: makhrajnya adalah khaisyum (rongga hidung).',
 mufradat:[['الشَّفَتَيْن','dua bibir',''],['الْوَاوُ','wau','non-mad: bibir terbuka (membulat)'],['بَاءٌ مِيمُ','ba\', mim','bibir tertutup'],['الْخَيْشُوم','rongga hidung','pangkal hidung bagian dalam']],
 syarah:'Makhraj keenam belas: **dua bibir**. Darinya keluar **wau** (non-mad), **ba\'**, dan **mim**. Al-Anshari menjelaskan perbedaannya: wau dengan **terbukanya** kedua bibir (membulat), sedangkan ba\' dan mim dengan **tertutupnya** kedua bibir. Ba\' lebih basah (bibir menempel kuat) daripada mim. Dengan fa\', makharij syafatain berjumlah **dua** untuk **empat huruf**.\n\nMakhraj ketujuh belas: **khaisyum**, rongga hidung bagian dalam. Darinya keluar **ghunnah**, yaitu suara dengung yang ada pada nun dan mim (termasuk tanwin), terutama ketika ikhfa\', idgham bighunnah, dan tasydid.',
 nukilan:[{ar:'«لِلشَّفَتَيْنِ الْوَاوُ بَاءٌ مِيمُ» أَيْ: الْوَاوُ وَالْبَاءُ الْمُوَحَّدَةُ وَالْمِيمُ تَخْرُجُ مِنْ بَيْنِ الشَّفَتَيْنِ؛ لَكِنْ بِانْفِتَاحِهِمَا فِي الْأَوَّلِ وَانْطِبَاقِهِمَا فِي الْآخَرَيْنِ',id:'"Bagi dua bibir: wau, ba\', mim": wau, ba\', dan mim keluar dari antara dua bibir; tetapi wau dengan terbukanya kedua bibir, sedangkan ba\' dan mim dengan tertutupnya.',...DQ(79)}],
 tahqiq:'Ghunnah dihitung sebagai makhraj tersendiri karena ia **sifat yang memiliki tempat keluar**. Ketika nun atau mim di-ikhfa\'-kan, zat hurufnya beralih dari lidah atau bibir ke khaisyum. Saat bertasydid, ghunnah menyertai huruf dari makhraj aslinya.\n\nUji khaisyum: tutup hidung ketika mengucapkan nun bertasydid; suaranya akan terputus.',
 contoh:[{ayat:'إِنَّ',hl:'إِنَّ',surah:'(mis. QS. Al-Baqarah: 6)',ket:'Ghunnah nun bertasydid keluar dari khaisyum.'}],
 mindmap:MM('Bait 19',['Syafatain',['و: bibir terbuka','ب م: bibir tertutup','+ ف → 2 makhraj, 4 huruf']],['Khaisyum',['Ghunnah','Nun & mim','Ikhfa\', idgham, tasydid']],['Uji',['Tutup hidung → suara putus']])
});

BAB({id:'sifat',title:'Sifat Huruf',ar:'بَابُ صِفَاتِ الْحُرُوفِ',from:20,to:26,
 mindmap:MM('17 sifat',['Berlawanan (5 pasang)',['Hams ↔ Jahr','Syiddah / Tawassuth ↔ Rakhawah','Isti\'la\' ↔ Istifal','Ithbaq ↔ Infitah','Idzlaq ↔ Ishmat']],['Tanpa lawan (7)',['Shafir','Qalqalah','Lin','Inhiraf','Takrir','Tafasysyi','Istithalah']])});

B({n:20,judul:'Sifat-sifat yang berlawanan',
 s1:'صِفَاتُهَا: جَهْرٌ وَرِخْوٌ مُسْتَفِلْ',s2:'مُنْفَتِحٌ مُصْمَتَةٌ، وَالضِّدَّ قُلْ',
 terjemah:'Sifat-sifatnya: jahr, rakhawah, istifal, infitah, dan ishmat; dan sebutkanlah lawannya.',
 mufradat:[['جَهْرٌ','jelas, tertahan napas','lawannya hams'],['رِخْوٌ','lunak','suara mengalir; lawannya syiddah'],['مُسْتَفِلْ','turun','lidah turun; lawannya isti\'la\''],['مُنْفَتِحٌ','terbuka','lawannya ithbaq'],['مُصْمَتَةٌ','berat','lawannya idzlaq'],['وَالضِّدَّ قُلْ','sebutkan lawannya','hams, syiddah, isti\'la\', ithbaq, idzlaq']],
 syarah:'Penazham menyebut **lima sifat** yang masing-masing memiliki **lawan**: jahr, rakhawah, istifal, infitah, dan ishmat. Lawannya: **hams, syiddah, isti\'la\', ithbaq, dan idzlaq**. Al-Anshari menjelaskan bahwa yang disebut lebih dahulu adalah sifat yang hurufnya **lebih banyak**, lalu penazham menyebut jumlah huruf lawannya yang lebih sedikit, sehingga jumlah huruf sifat pertama diketahui dengan mengurangkan.\n\nMuhaqqiq menambahkan dua catatan:\n• Penazham memulai dengan bentuk mashdar (جَهْرٌ وَرِخْوٌ) lalu beralih ke isim (مُسْتَفِلْ، مُنْفَتِحٌ); semestinya konsisten, tetapi nazham tidak memungkinkan.\n• **Idzlaq dan ishmat** tidak berpengaruh dalam pengucapan, sehingga sebenarnya bukan bahasan tajwid.',
 nukilan:[{ar:'«وَمُسْتَفِلٌ» وَ«مُنْفَتِحٌ» وَ«مُصْمَتَةٌ» ... «وَالضِّدَّ» لَهَا «قُلْ» وَهُوَ: الْهَمْسُ، وَالشِّدَّةُ، وَالِاسْتِعْلَاءُ، وَالِانْطِبَاقُ، وَالِانْذِلَاقُ',id:'"Istifal, infitah, dan ishmat … dan lawannya sebutkanlah", yaitu: hams, syiddah, isti\'la\', inthibaq (ithbaq), dan indzilaq (idzlaq).',...DQ(83)}],
 tahqiq:'**Ringkasan 17 sifat**: 5 pasang berlawanan (hams/jahr, syiddah/tawassuth/rakhawah, isti\'la\'/istifal, ithbaq/infitah, idzlaq/ishmat) dan 7 sifat tanpa lawan (shafir, qalqalah, lin, inhiraf, takrir, tafasysyi, istithalah). Setiap huruf pasti memiliki satu sifat dari setiap pasangan.',
 contoh:[],
 mindmap:MM('Bait 20',['Disebut',['Jahr','Rakhawah','Istifal','Infitah','Ishmat']],['Lawannya',['Hams','Syiddah','Isti\'la\'','Ithbaq','Idzlaq']],['Metode',['Sebut yang sedikit hurufnya','Sisanya = lawan']],['Catatan muhaqqiq',['Idzlaq/ishmat: tak berpengaruh pada bacaan']]),
 syaikh:SYJ(9,[{t:'Kritik atas idzlaq dan ishmat',k:'Sifat idzlaq (فِرَّ مِنْ لُبٍّ) dan lawannya ishmat murni kaidah morfologi (sharaf) untuk membedakan kata Arab asli dari kata serapan, misalnya kata \'asjad (emas). Keduanya **tidak berpengaruh hukum** dalam talaqqi tajwid.'}])
});

B({n:21,judul:'Huruf hams dan syiddah',
 s1:'مَهْمُوسُهَا: «فَحَثَّهُ شَخْصٌ سَكَتْ»',s2:'شَدِيدُهَا لَفْظُ: «أَجِدْ قَطٍ بَكَتْ»',
 terjemah:'Huruf hams-nya: «فَحَثَّهُ شَخْصٌ سَكَتْ». Huruf syiddah-nya: lafazh «أَجِدْ قَطٍ بَكَتْ».',
 mufradat:[['مَهْمُوسُهَا','huruf berbisik','10 huruf'],['فَحَثَّهُ شَخْصٌ سَكَتْ','lalu seseorang yang diam mendorongnya','ف ح ث ه ش خ ص س ك ت'],['شَدِيدُهَا','huruf kuat (tertahan suara)','8 huruf'],['أَجِدْ قَطٍ بَكَتْ','ء ج د ق ط ب ك ت','أَجِدْ: perintah "perbaguslah"; قَطٍ: cukup']],
 syarah:'**Hams** (berbisik): suara lemah karena **napas mengalir** bersama huruf akibat lemahnya tekanan pada makhraj. Hurufnya **10**: ف ح ث ه ش خ ص س ك ت. Sisanya, **19 huruf**, adalah **majhurah**: napas tertahan karena kuatnya tekanan pada makhraj.\n\n**Syiddah** (kuat): **suara tertahan** ketika huruf diucapkan sukun, karena kuatnya tekanan pada makhraj. Hurufnya **8**: ء ج د ق ط ب ك ت. Sisanya **21** bukan syadidah.\n\nMuhaqqiq menukil Makki (ar-Ri\'ayah): hams dinamai demikian karena الْهَمْس adalah suara samar yang lemah, sebagaimana ﴿فَلَا تَسْمَعُ إِلَّا هَمْسًا﴾ (bunyi langkah kaki). Jahr dinamai demikian karena الْجَهْر adalah suara keras dan kuat.',
 nukilan:[{ar:'«مَهْمُوسُهَا» عَشَرَةُ أَحْرُفٍ يَجْمَعُهَا لَفْظُ «فَحَثَّهُ شَخْصٌ سَكَتْ»، فَحُرُوفُ الْجَهْرِ تِسْعَةَ عَشَرَ، وَهِيَ: مَا عَدَا هَذِهِ',id:'Huruf hams ada sepuluh, terhimpun dalam «فَحَثَّهُ شَخْصٌ سَكَتْ». Maka huruf jahr ada sembilan belas, yaitu selain huruf-huruf ini.',...DQ(83)},
  {ar:'«أَجِدْ»: أَمْرٌ مِنَ الْإِجَادَةِ، وَ«قَطٍ» بِمَعْنَى «حَسْب»، وَ«بَكَتْ»: مِنَ التَّبْكِيتِ، يُقَالُ: بَكَّتَهُ إِذَا غَلَبَهُ بِالْحُجَّةِ',id:'«أَجِدْ» adalah perintah dari الْإِجَادَة (memperbagus); «قَطٍ» bermakna "cukup"; «بَكَتْ» dari التَّبْكِيت: membungkam lawan dengan hujjah.',...DQ(84,true)}],
 tahqiq:'**Kaf dan ta\'** memiliki dua sifat yang tampak berlawanan: **hams** dan **syiddah**. Suaranya tertahan (syiddah), lalu napas keluar sedikit (hams). Karena itu ketika sukun terdengar desah napas yang tipis, seperti pada ﴿يُدْرِكْكُمْ﴾ dan ﴿فِتْنَتُهُمْ﴾.',
 contoh:[{ayat:'أَفَلَا يَتَدَبَّرُونَ',hl:'يَتَدَبَّرُونَ',surah:'QS. An-Nisa\': 82',ket:'Ta\' (hams + syiddah) dan dal (jahr + syiddah).'}],
 lahn:'Kesalahan: menghilangkan hams pada **ت** dan **ك** sukun sehingga terdengar seperti **د** dan **ق**, atau sebaliknya memberi desah berlebihan seperti "kh". Hams pada keduanya tipis saja.',
 mindmap:MM('Bait 21',['Hams (10)',['فَحَثَّهُ شَخْصٌ سَكَتْ','Napas mengalir','Lawan: jahr (19)']],['Syiddah (8)',['أَجِدْ قَطٍ بَكَتْ','Suara tertahan','Sisanya 21']],['Kaf & ta\'',['Hams + syiddah']])
});

B({n:22,judul:'Tawassuth dan isti\'la\'',
 s1:'وَبَيْنَ رِخْوٍ وَالشَّدِيدِ: «لِنْ عُمَرْ»',s2:'وَسَبْعُ عُلْوٍ: «خُصَّ ضَغْطٍ قِظْ» حَصَرْ',
 terjemah:'Di antara rakhawah dan syiddah: «لِنْ عُمَرْ». Tujuh huruf isti\'la\' dihimpun dalam «خُصَّ ضَغْطٍ قِظْ».',
 mufradat:[['بَيْنَ رِخْوٍ وَالشَّدِيدِ','pertengahan','tawassuth: ل ن ع م ر'],['لِنْ عُمَرْ','lunaklah wahai \'Umar','5 huruf'],['عُلْوٍ','tinggi (isti\'la\')','\'ain dhammah atau kasrah'],['خُصَّ ضَغْطٍ قِظْ','khususkan (rumah) sempit di musim panas','خ ص ض غ ط ق ظ']],
 syarah:'**Tawassuth** (pertengahan antara rakhawah dan syiddah): hurufnya **5**: ل ن ع م ر, terhimpun dalam «لِنْ عُمَرْ». Suaranya tidak tertahan sempurna seperti syiddah dan tidak mengalir sempurna seperti rakhawah. Sisa huruf, **16**, adalah **rakhawah**.\n\n**Isti\'la\'** (terangkat): pangkal lidah terangkat ke langit-langit ketika mengucapkannya, sehingga hurufnya **tebal (mufakhkham)**. Hurufnya **7**: خ ص ض غ ط ق ظ, terhimpun dalam «خُصَّ ضَغْطٍ قِظْ». Sisanya, **22 huruf**, adalah **mustafilah**: lidah turun dari langit-langit, sehingga hurufnya tipis.\n\nKata **حَصَرْ** menunjukkan bahwa sebagian ulama telah menghimpunnya dalam kalimat ini.',
 nukilan:[{ar:'«وَسَبْعُ عُلْوٍ» بِضَمِّ الْعَيْنِ وَكَسْرِهَا، أَيْ: وَالْمُسْتَعْلِيَةُ سَبْعَةٌ يَجْمَعُهَا «خُصَّ ضَغْطٍ قِظْ» ... فَحُرُوفُ الِاسْتِفَالِ اثْنَانِ وَعِشْرُونَ حَرْفًا، وَهِيَ: مَا عَدَا هَذِهِ السَّبْعَةِ',id:'"Tujuh huruf \'uluw" (\'ain dhammah atau kasrah): huruf isti\'la\' ada tujuh, terhimpun dalam «خُصَّ ضَغْطٍ قِظْ». Maka huruf istifal ada dua puluh dua, yaitu selain ketujuh huruf ini.',...DQ(86)}],
 tahqiq:'**Martabat tafkhim** huruf isti\'la\': yang paling tebal adalah huruf **ithbaq** (ص ض ط ظ), dan yang terkuat adalah **ط**. Kemudian ق، غ، خ. Tafkhim juga dipengaruhi harakat: fathah dengan alif sesudahnya paling tebal, lalu fathah, dhammah, sukun, dan kasrah paling tipis.',
 contoh:[{ayat:'وَلَا الضَّالِّينَ',hl:'الضَّالِّينَ',surah:'QS. Al-Fatihah: 7',ket:'Dhad: isti\'la\' + ithbaq, tebal sekali.'}],
 mindmap:MM('Bait 22',['Tawassuth (5)',['لِنْ عُمَرْ','Rakhawah: 16']],['Isti\'la\' (7)',['خُصَّ ضَغْطٍ قِظْ','Pangkal lidah naik → tebal','Istifal: 22']],['Martabat tafkhim',['Ithbaq paling tebal','ط terkuat']])
});

B({n:23,judul:'Ithbaq dan idzlaq',
 s1:'وَصَادُ ضَادٌ طَاءُ ظَاءٌ: مُطْبَقَهْ',s2:'وَ«فِرَّ مِنْ لُبِّ»: الْحُرُوفُ الْمُذْلَقَهْ',
 terjemah:'Shad, dhad, tha\', dan zha\': (huruf-huruf) muthbaqah. «فِرَّ مِنْ لُبِّ»: huruf-huruf mudzlaqah.',
 mufradat:[['مُطْبَقَهْ','yang tertutup','ba\' fathah atau kasrah'],['فِرَّ مِنْ لُبِّ','larilah dari orang berakal','ف ر م ن ل ب'],['الْمُذْلَقَهْ','yang lancar','keluar dari ujung lidah/bibir']],
 syarah:'**Ithbaq** (tertutup): sebagian besar lidah **menempel** pada langit-langit atas sehingga suara terkurung di antara keduanya. Hurufnya **4**: ص ض ط ظ. Sisanya, **25 huruf**, adalah **munfatihah**: lidah terbuka dari langit-langit.\n\n**Idzlaq** (lancar): huruf yang ringan dan cepat diucapkan karena keluar dari **ujung** lidah atau bibir. Hurufnya **6**: ف ر م ن ل ب, terhimpun dalam «فِرَّ مِنْ لُبِّ». Sisanya, **23 huruf**, adalah **mushmatah** (berat).\n\nAl-Anshari: shad dan dhad dibaca tanpa tanwin (shad) dan dengan tanwin (dhad) karena wazan.',
 nukilan:[{ar:'«وَصَادٌ ضَادٌ طَاءٌ ظَاءٌ» أَرْبَعَتُهَا «مُطْبَقَةٌ» بِفَتْحِ الْبَاءِ وَكَسْرِهَا، فَالْمُنْفَتِحَةُ خَمْسَةٌ وَعِشْرُونَ، وَهِيَ مَا عَدَا هَذِهِ الْأَرْبَعَةِ',id:'Shad, dhad, tha\', dan zha\': keempatnya muthbaqah (ba\' fathah atau kasrah). Maka huruf munfatihah ada dua puluh lima, yaitu selain keempat huruf ini.',...DQ(87)}],
 tahqiq:'Setiap huruf ithbaq pasti isti\'la\', tetapi tidak setiap huruf isti\'la\' itu ithbaq (ق غ خ isti\'la\' tanpa ithbaq). Karena itu huruf ithbaq lebih tebal.\n\nHikmah idzlaq menurut ahli bahasa: setiap kata Arab asli yang terdiri dari empat atau lima huruf **pasti** mengandung salah satu huruf idzlaq; bila tidak, ia kata serapan.',
 contoh:[{ayat:'الصِّرَاطَ الْمُسْتَقِيمَ',hl:'الصِّرَاطَ',surah:'QS. Al-Fatihah: 6',ket:'Shad dan tha\': ithbaq.'}],
 mindmap:MM('Bait 23',['Ithbaq (4)',['ص ض ط ظ','Lidah menempel langit-langit','Infitah: 25']],['Idzlaq (6)',['فِرَّ مِنْ لُبِّ','Ringan, dari ujung lidah/bibir','Ishmat: 23']],['Kaidah',['Ithbaq ⊂ isti\'la\'']])
});

B({n:24,judul:'Shafir, qalqalah, dan lin',
 s1:'صَفِيرُهَا: صَادٌ وَزَايٌ سِينُ،',s2:'قَلْقَلَةٌ: «قُطْبُ جَدٍ»، وَاللِّينُ:',
 terjemah:'Huruf shafir: shad, zai, dan sin. Qalqalah: «قُطْبُ جَدٍ». Dan lin …',
 mufradat:[['صَفِيرُهَا','siulan','suara tambahan seperti siulan burung'],['قَلْقَلَةٌ','pantulan','getaran pada huruf sukun'],['قُطْبُ جَدٍ','poros keberuntungan','ق ط ب ج د; dal tanpa tasydid'],['اللِّينُ','lunak','→ bait 25']],
 syarah:'**Shafir** (siulan): suara tambahan yang keluar dari huruf, menyerupai siulan burung. Hurufnya **3**: ص ز س. Yang paling kuat siulannya adalah **shad** (karena ithbaq dan isti\'la\'), lalu **zai** (karena jahr), lalu **sin**.\n\n**Qalqalah** (pantulan): getaran pada makhraj ketika huruf **sukun** sehingga terdengar **pantulan yang kuat**. Hurufnya **5**: ق ط ب ج د, terhimpun dalam «قُطْبُ جَدٍ». Sebabnya: huruf-huruf ini menghimpun **syiddah dan jahr**. Syiddah menahan suara dan jahr menahan napas, sehingga perlu "dilepaskan" dengan pantulan.\n\nAl-Anshari mendefinisikan qalqalah sebagai bergetarnya huruf ketika sukun hingga terdengar nabrah (tekanan) yang kuat.',
 nukilan:[{ar:'وَالْقَلْقَلَةُ وَاللَّقْلَقَةُ لُغَةً: الْحَرَكَةُ، سُمِّيَتْ حُرُوفُهَا بِذَلِكَ لِأَنَّهَا حِينَ سُكُونِهَا تَتَقَلْقَلُ عِنْدَ خُرُوجِهَا حَتَّى يُسْمَعَ لَهَا نَبْرَةٌ قَوِيَّةٌ',id:'Qalqalah dan laqlaqah secara bahasa berarti gerakan. Huruf-hurufnya dinamai demikian karena ketika sukun ia bergetar saat keluar hingga terdengar nabrah (tekanan suara) yang kuat.',...DQ(90)}],
 tahqiq:'**Martabat qalqalah**: paling kuat pada huruf bertasydid yang diwaqafkan (الْحَقّ), lalu sukun karena waqaf (ﭐلْفَلَقِ), lalu sukun asli di tengah kata (يَقْطَعُونَ). Lihat juga bait 39.\n\n**Kaidah harakat pantulan**: menurut pendapat yang banyak diamalkan, pantulan mengikuti harakat sebelumnya; sebagian ulama memilih condong ke fathah. Semua sepakat bahwa ia tidak boleh menjadi harakat sempurna.',
 contoh:[{ayat:'قُلْ أَعُوذُ بِرَبِّ الْفَلَقِ',hl:'الْفَلَقِ',surah:'QS. Al-Falaq: 1',ket:'Qalqalah kubra saat waqaf pada qaf.'}],
 lahn:'Lahn qalqalah: (1) menghilangkannya sehingga huruf terdengar mati tanpa pantulan; (2) memberi harakat sempurna sehingga terdengar seperti huruf hidup (أَحَدُ → أَحَدَ).',
 mindmap:MM('Bait 24',['Shafir (3)',['ص (terkuat)','ز','س']],['Qalqalah (5)',['قُطْبُ جَدٍ','Syiddah + jahr','Pantulan saat sukun']],['Martabat',['Tasydid + waqaf','Waqaf','Sukun asli']],['Lin','→ bait 25'])
});

B({n:25,judul:'Lin dan inhiraf',
 s1:'وَاوٌ وَيَاءٌ سُكِّنَا، وَانْفَتَحَا',s2:'قَبْلَهُمَا، وَالِانْحِرَافُ: صُحِّحَا',
 terjemah:'(Lin adalah) wau dan ya\' yang sukun dan huruf sebelumnya berfathah. Inhiraf ditetapkan …',
 mufradat:[['سُكِّنَا','keduanya sukun','alif tatsniyah'],['وَانْفَتَحَا قَبْلَهُمَا','yang sebelumnya terbuka (fathah)',''],['الِانْحِرَافُ','condong','lidah condong ke arah lain'],['صُحِّحَا','dibenarkan (ditetapkan)','alif ithlaq; oleh jumhur']],
 syarah:'**Lin** (lunak): **wau dan ya\' sukun** yang huruf sebelumnya **berfathah**, seperti خَوْف dan بَيْت. Dinamai demikian karena keduanya keluar dengan lunak, tanpa beban pada lidah.\n\nAl-Anshari mencatat: sebagian ulama memperlakukan huruf lin seperti huruf mad dan lin, sehingga bila sesudahnya ada sukun karena waqaf atau idgham, **boleh mad** (thul, tawassuth) **dan qashr**. Inilah mad lin \'aridh lis-sukun.\n\n**Inhiraf** (condong): ditetapkan oleh jumhur bagi **lam dan ra\'** (bait 26), karena ketika diucapkan lidah condong dari makhrajnya.',
 nukilan:[{ar:'«وَاوٌ وَيَاءٌ سُكِّنَا وَانْفَتَحَا» بِأَلِفِ الْإِطْلَاقِ، أَيْ: وَانْفَتَحَ مَا «قَبْلَهُمَا» نَحْوُ: خَوْفٍ وَبَيْتٍ، وَسُمِّيَا بِذَلِكَ لِأَنَّهُمَا يَخْرُجَانِ فِي لِينٍ وَعَدَمِ كُلْفَةٍ عَلَى اللِّسَانِ',id:'"Wau dan ya\' yang sukun dan huruf sebelumnya terbuka", seperti خَوْف dan بَيْت. Keduanya dinamai demikian karena keluar dengan lunak, tanpa beban pada lidah.',...DQ(91)}],
 tahqiq:'**Mad lin bagi Hafsh**: hanya terjadi saat **waqaf** dengan sukun \'aridh (خَوْفٍ، الْبَيْتِ), boleh 2, 4, atau 6. Saat washal, huruf lin tidak dimad. Pengecualian: \'ain pada pembuka Maryam dan asy-Syura (mad lin lazim, 4 atau 6).',
 contoh:[{ayat:'وَآمَنَهُمْ مِنْ خَوْفٍ',hl:'خَوْفٍ',surah:'QS. Quraisy: 4',ket:'Huruf lin; saat waqaf boleh 2, 4, 6.'}],
 mindmap:MM('Bait 25',['Lin',['و ي sukun','Sebelumnya fathah','خَوْف، بَيْت']],['Hukum',['Waqaf: 2 / 4 / 6','Washal: tanpa mad']],['Inhiraf',['Lam & ra\'','→ bait 26']])
});

B({n:26,judul:'Inhiraf, takrir, tafasysyi, dan istithalah',
 s1:'فِي اللَّامِ وَالرَّا، وَبِتَكْرِيرٍ جُعِلْ،',s2:'وَلِلتَّفَشِّي: الشِّينُ، ضَادًا اسْتَطِلْ',
 terjemah:'… pada lam dan ra\'; dan dengan takrir (ra\') disifati. Bagi tafasysyi: syin. Dan dhad, panjangkanlah (istithalah).',
 mufradat:[['جُعِلْ','dijadikan (disifati)','dhamir: ra\''],['التَّكْرِير','pengulangan','getaran ujung lidah pada ra\''],['التَّفَشِّي','menyebar','napas menyebar di mulut: syin'],['اسْتَطِلْ','panjangkanlah','istithalah: dhad']],
 syarah:'**Inhiraf** pada **lam dan ra\'**: lidah condong. Pada lam, condong ke **tepi** lidah; pada ra\', sedikit condong ke **punggung** lidah, ke arah lam.\n\n**Takrir** (pengulangan): ujung lidah bergetar ketika mengucapkan **ra\'**. Sifat ini disebut **untuk dihindari**, bukan untuk ditampakkan. Al-Anshari menyebut bahwa ra\' "diulang" pada فَرَّ dan حَرَّ, maksudnya ia punya potensi berulang, sehingga qari\' harus menyembunyikannya (lihat bait 43).\n\n**Tafasysyi** (menyebar): napas menyebar di dalam mulut ketika mengucapkan **syin**.\n\n**Istithalah** (memanjang): suara **dhad** memanjang di sepanjang tepi lidah dari pangkal hingga ujungnya.',
 nukilan:[{ar:'وَالِانْحِرَافُ لُغَةً: الْمَيْلُ، سُمِّيَ حَرْفَاهُ مُنْحَرِفَيْنِ لِانْحِرَافِهِمَا إِلَى طَرَفِ اللِّسَانِ، إِلَّا أَنَّ الرَّاءَ فِيهَا انْحِرَافٌ قَلِيلٌ إِلَى ظَهْرِ اللِّسَانِ',id:'Inhiraf secara bahasa berarti condong. Kedua hurufnya dinamai munharif karena condong ke tepi lidah, hanya saja ra\' memiliki sedikit kecondongan ke arah punggung lidah.',...DQ(92)}],
 tahqiq:'**Perbedaan istithalah dan mad**: istithalah adalah memanjangnya suara **di dalam makhraj** dhad (tepi lidah), sedangkan mad adalah memanjangnya suara pada huruf mad yang mengalir di rongga mulut. Istithalah tidak diukur dengan harakat.',
 contoh:[{ayat:'وَلَا الضَّالِّينَ',hl:'الضَّالِّينَ',surah:'QS. Al-Fatihah: 7',ket:'Dhad: istithalah di sepanjang tepi lidah.'},{ayat:'مِنْ شَرِّ',hl:'شَرِّ',surah:'QS. Al-Falaq: 2',ket:'Syin (tafasysyi) dan ra\' bertasydid (takrir disembunyikan).'}],
 lahn:'Lahn takrir: menggetarkan ra\' berkali-kali, terutama ra\' bertasydid (شَرٍّ → شَرْرْرٍ). Yang benar, ujung lidah cukup sekali bergetar ringan, atau dipadatkan tanpa getaran berulang.',
 mindmap:MM('Bait 26',['Inhiraf',['Lam: ke tepi lidah','Ra\': ke punggung']],['Takrir',['Ra\'','Untuk disembunyikan']],['Tafasysyi',['Syin: napas menyebar']],['Istithalah',['Dhad: sepanjang tepi lidah','≠ mad']]),
 syaikh:SYJ(9,[{t:'Takrir untuk diketahui agar disembunyikan',k:'Makna «وَبِتَكْرِيرٍ جُعِلْ» menurut para pensyarah: takrir dipelajari **agar disembunyikan** (li-yukhfa), bukan untuk ditampakkan berulang-ulang. Getaran berkali-kali adalah lahn tercela.'},{t:'Mustathil dan mamdud',k:'Istithalah pada dhad mengalir **di dalam batas makhrajnya sendiri** (tepi lidah), sedangkan mad mengalir bebas melintasi rongga udara.'}])
});

BAB({id:'tajwid',title:'Hukum & Hakikat Tajwid',ar:'بَابُ التَّجْوِيدِ',from:27,to:33,
 mindmap:MM('Bab Tajwid',['Hukum',['Wajib (حَتْمٌ لَازِمُ)','Tidak tajwid → berdosa']],['Dalil',['Turun dengan tajwid','Sampai kepada kita bersanad']],['Keutamaan',['Perhiasan tilawah']],['Definisi',['Hak huruf (sifat)','Mustahaq (sifat \'aridh)','Kembalikan ke makhraj','Samakan yang serupa']],['Cara',['Sempurna tanpa takalluf','Latihan mulut (riyadhah)']])});

B({n:27,judul:'Hukum membaca dengan tajwid',
 s1:'وَالْأَخْذُ بِالتَّجْوِيدِ حَتْمٌ لَازِمُ',s2:'مَنْ لَمْ يُجَوِّدِ الْقُرَانَ آثِمُ',
 terjemah:'Mengamalkan tajwid adalah keharusan yang pasti; siapa yang tidak mentajwidkan Al-Qur\'an, ia berdosa.',
 mufradat:[['الْأَخْذُ','mengambil/mengamalkan',''],['حَتْمٌ لَازِمُ','pasti, wajib','penegasan'],['يُجَوِّدِ','mentajwidkan','naskah lain: يُصَحِّحِ'],['الْقُرَانَ','Al-Qur\'an','dibaca dengan naql (tanpa hamzah) demi wazan'],['آثِمُ','berdosa','']],
 syarah:'Bait ini menetapkan **hukum tajwid**: wajib dan pasti bagi qari\'. Al-Anshari menafsirkan ancaman **آثِمُ** dengan qaid: yaitu orang yang membacanya dengan **kesalahan yang merusak makna atau i\'rab**. Dalam naskah lain tertulis «مَنْ لَمْ يُصَحِّحِ الْقُرْآنَ».\n\nMuhaqqiq Ad-Daqa\'iq menukil dalil wajibnya tajwid dari Al-Qur\'an, sunnah, dan ijma\'. Dari Al-Qur\'an: ﴿وَرَتِّلِ الْقُرْآنَ تَرْتِيلًا﴾. Al-Baidhawi menafsirkannya: "tajwidkanlah dengan sebenar-benarnya". \'Ali رضي الله عنه berkata: «التَّرْتِيلُ: تَجْوِيدُ الْحُرُوفِ وَمَعْرِفَةُ الْوُقُوفِ».\n\nAl-Anshari juga menjelaskan pembagian **lahn**:\n• **Lahn jali**: kesalahan pada lafazh yang merusak makna atau i\'rab, seperti merafa\' kata yang majrur. Hukumnya haram.\n• **Lahn khafi**: kesalahan pada lafazh yang tidak merusak makna atau i\'rab, seperti meninggalkan ikhfa\', iqlab, atau ghunnah.',
 nukilan:[{ar:'«مَنْ لَمْ يُجَوِّدِ» وَفِي نُسْخَةٍ «يُصَحِّحِ» «الْقُرْآنَ» بِأَنْ قَرَأَهُ قِرَاءَةً تُخِلُّ بِالْمَعْنَى أَوْ بِالْإِعْرَابِ فَهُوَ «آثِمٌ»',id:'"Siapa yang tidak mentajwidkan" (naskah lain: "tidak membenarkan") "Al-Qur\'an", yaitu membacanya dengan cara yang merusak makna atau i\'rab, maka ia berdosa.',...DQ(97)},
  {ar:'فَالْجَلِيُّ: خَطَأٌ يَعْرِضُ لِلَّفْظِ وَيُخِلُّ بِالْمَعْنَى وَالْإِعْرَابِ، كَرَفْعِ الْمَجْرُورِ ... وَالْخَفِيُّ: خَطَأٌ يَعْرِضُ لِلَّفْظِ وَلَا يُخِلُّ بِالْمَعْنَى وَلَا بِالْإِعْرَابِ؛ كَتَرْكِ الْإِخْفَاءِ وَالْإِقْلَابِ وَالْغُنَّةِ',id:'Lahn jali: kesalahan pada lafazh yang merusak makna dan i\'rab, seperti merafa\' kata yang majrur. Lahn khafi: kesalahan pada lafazh yang tidak merusak makna dan i\'rab, seperti meninggalkan ikhfa\', iqlab, dan ghunnah.',...DQ(99)}],
 tahqiq:'**Dua tingkat hukum**: (1) mempelajari teori tajwid hukumnya **fardhu kifayah**; (2) membaca Al-Qur\'an dengan tajwid (praktik) hukumnya **fardhu \'ain** bagi setiap muslim yang membaca, sesuai kemampuan. Lahn jali **haram** menurut ijma\'. Lahn khafi diperselisihkan; ulama mutaqaddimin mengharamkannya, sedangkan sebagian muta\'akhkhirin memakruhkannya (lihat bait 5).',
 contoh:[{ayat:'وَرَتِّلِ الْقُرْآنَ تَرْتِيلًا',hl:'وَرَتِّلِ',surah:'QS. Al-Muzzammil: 4',ket:'Dalil perintah tartil (tajwid).'}],
 mindmap:MM('Bait 27',['Hukum',['حَتْمٌ لَازِمُ','Berdosa bila tidak']],['Qaid al-Anshari',['Merusak makna/i\'rab']],['Lahn',['Jali: haram','Khafi: diperselisihkan']],['Dalil',['وَرَتِّلِ الْقُرْآنَ','Atsar \'Ali: tajwid huruf + waqaf']],['Naskah',['يُجَوِّدِ / يُصَحِّحِ']]),
 syaikh:SYJ(9,[{t:'Fardhu \'ain tajwid',k:'Berdosa siapa saja yang membaca Al-Qur\'an tanpa tajwid hingga terjerumus dalam **lahn jali**.'}])
});

B({n:28,judul:'Dalil: Al-Qur\'an turun dengan tajwid',
 s1:'لِأَنَّهُ بِهِ الْإِلَهُ أَنْزَلَا',s2:'وَهَكَذَا مِنْهُ إِلَيْنَا وَصَلَا',
 terjemah:'Karena dengan tajwid itulah Allah menurunkannya, dan demikian pula ia sampai dari-Nya kepada kita.',
 mufradat:[['لِأَنَّهُ','karena ia (Al-Qur\'an)','ta\'lil hukum wajib'],['بِهِ','dengannya','dengan tajwid'],['أَنْزَلَا','menurunkan','alif ithlaq'],['وَصَلَا','sampai','melalui sanad mutawatir']],
 syarah:'Inilah **\'illat** (alasan) wajibnya tajwid: Al-Qur\'an **diturunkan** Allah dengan tajwid, dan **sampai** kepada kita dengan tajwid pula melalui sanad yang bersambung: dari Jibril, kepada Nabi ﷺ, kepada para sahabat, lalu dari generasi ke generasi.\n\nMaka membaca Al-Qur\'an tanpa tajwid berarti membacanya **tidak seperti ia diturunkan**. Al-Anshari mengaitkannya dengan ﴿وَرَتَّلْنَاهُ تَرْتِيلًا﴾ dan ﴿وَرَتِّلِ الْقُرْآنَ تَرْتِيلًا﴾.\n\nKarena itu tajwid **diambil dari mulut para guru** (talaqqi musyafahah), tidak cukup dari buku.',
 nukilan:[{ar:'«لِأَنَّهُ» أَيِ: الْقُرْآنَ «بِهِ» أَيْ: بِالتَّجْوِيدِ «الْإِلَهُ أَنْزَلَا، وَهَكَذَا مِنْهُ إِلَيْنَا وَصَلَا»',id:'"Karena ia", yaitu Al-Qur\'an, "dengannya", yaitu dengan tajwid, "Allah menurunkannya, dan demikian pula ia sampai dari-Nya kepada kita."',...DQ(97)}],
 tahqiq:'Atsar Ibnu Mas\'ud رضي الله عنه yang menegur seseorang membaca ﴿إِنَّمَا الصَّدَقَاتُ لِلْفُقَرَاءِ﴾ tanpa mad, lalu berkata "Bukan begini Rasulullah ﷺ membacakannya kepadaku", adalah bukti bahwa kaifiyat bacaan diterima dengan sanad.',
 contoh:[{ayat:'وَرَتَّلْنَاهُ تَرْتِيلًا',hl:'وَرَتَّلْنَاهُ',surah:'QS. Al-Furqan: 32',ket:'Al-Qur\'an diturunkan dengan tartil.'}],
 mindmap:MM('Bait 28',['\'Illat wajib',['Diturunkan dengan tajwid']],['Sanad',['Jibril → Nabi ﷺ → sahabat → kita']],['Konsekuensi',['Talaqqi musyafahah','Tidak cukup buku']])
});

B({n:29,judul:'Tajwid perhiasan bacaan',
 s1:'وَهُوَ أَيْضًا حِلْيَةُ التِّلَاوَةِ',s2:'وَزِينَةُ الْأَدَاءِ وَالْقِرَاءَةِ',
 terjemah:'Ia (tajwid) juga perhiasan tilawah, keindahan ada\' dan qira\'ah.',
 mufradat:[['حِلْيَةُ','perhiasan',''],['التِّلَاوَةِ','membaca berturut-turut','seperti wirid'],['الْأَدَاءِ','menyampaikan bacaan','dari guru'],['الْقِرَاءَةِ','qira\'ah','lebih umum']],
 syarah:'Selain wajib, tajwid juga merupakan **perhiasan** bacaan. Al-Anshari membedakan tiga istilah:\n• **التِّلَاوَة**: membaca Al-Qur\'an secara berurutan, seperti wirid harian.\n• **الْأَدَاء**: membaca di hadapan guru untuk diambil darinya.\n• **الْقِرَاءَة**: lebih umum dari keduanya.\n\nAl-Anshari juga menyebut tiga martabat kecepatan bacaan: **tahqiq** (pelan, untuk belajar; mazhab Warsy dan Hamzah), **hadr** (cepat; mazhab Ibnu Katsir, Abu \'Amr, dan Qalun), dan **tadwir** (pertengahan; mazhab Ibnu \'Amir dan al-Kisa\'i). Setiap qari\' boleh memakai ketiganya. Semuanya tetap harus dengan tajwid.',
 nukilan:[{ar:'«وَهُوَ» بِضَمِّ الْهَاءِ، أَيِ: التَّجْوِيدُ «أَيْضًا حِلْيَةُ التِّلَاوَةِ» ... «وَزِينَةُ الْأَدَاءِ وَالْقِرَاءَةِ» ... وَالْفَرْقُ بَيْنَ الثَّلَاثَةِ أَنَّ التِّلَاوَةَ: قِرَاءَةُ الْقُرْآنِ مُتَتَابِعًا كَالْأَوْرَادِ وَالْأَسْبَاعِ وَالدِّرَاسَةِ',id:'"Ia", yaitu tajwid, "juga perhiasan tilawah dan keindahan ada\' serta qira\'ah". Perbedaan ketiganya: tilawah adalah membaca Al-Qur\'an berurutan, seperti wirid, sepertujuh Al-Qur\'an, dan muraja\'ah.',...DQ(99)}],
 tahqiq:'**Tingkatan bacaan** (maratib al-qira\'ah): tahqiq, tadwir, hadr; sebagian menambahkan **tartil** sebagai bagian dari tahqiq. Namun Syaikh Abdul Hamid menegaskan bahwa tartil adalah sifat batin (tadabbur) yang menyertai semua tingkatan (lihat bait 33).',
 contoh:[],
 mindmap:MM('Bait 29',['Tajwid = perhiasan',['Tilawah','Ada\'','Qira\'ah']],['Beda istilah',['Tilawah: berurutan','Ada\': di depan guru','Qira\'ah: umum']],['Martabat',['Tahqiq','Tadwir','Hadr']])
});

B({n:30,judul:'Definisi tajwid (1)',
 s1:'وَهُوَ: إِعْطَاءُ الْحُرُوفِ حَقَّهَا',s2:'مِنْ صِفَةٍ لَهَا وَمُسْتَحَقَّهَا',
 terjemah:'Tajwid adalah memberi huruf-huruf haknya, berupa sifat yang lazim baginya, dan apa yang menjadi mustahaq-nya.',
 mufradat:[['حَقَّهَا','haknya','sifat lazim: jahr, hams, syiddah, dsb.'],['صِفَةٍ لَهَا','sifat yang melekat','dzatiyyah'],['مُسْتَحَقَّهَا','yang berhak didapatnya','sifat \'aridhah: tarqiq, tafkhim, idgham, dsb.']],
 syarah:'Inilah **definisi tajwid** menurut penazham. Unsur pertama: **memberi huruf haknya**, yaitu **sifat-sifat lazim** (dzatiyyah) yang tidak pernah lepas darinya, seperti hams, jahr, syiddah, rakhawah, dan sifat lain yang telah dibahas.\n\nUnsur kedua: **mustahaq**-nya, yaitu **sifat \'aridhah** yang timbul dari sifat lazim atau dari keadaan tertentu, seperti **tarqiq** huruf istifal, **tafkhim** huruf isti\'la\', idgham, ikhfa\', dan sebagainya.\n\nMuhaqqiq memberi contoh: hak huruf «خُصَّ ضَغْطٍ قِظْ» adalah isti\'la\', sedangkan mustahaq-nya adalah tafkhim.',
 nukilan:[{ar:'«وَهُوَ» ... أَيِ: التَّجْوِيدُ «إِعْطَاءُ الْحُرُوفِ حَقَّهَا مِنْ صِفَةٍ» لَازِمَةٍ «لَهَا» مِنْ هَمْسٍ وَجَهْرٍ وَشِدَّةٍ وَرَخَاوَةٍ وَنَحْوِهَا مِمَّا مَرَّ «وَ» إِعْطَاؤُهَا «مُسْتَحَقَّهَا» مِمَّا يَنْشَأُ عَنِ الصِّفَاتِ الْمَذْكُورَةِ، كَتَرْقِيقِ الْمُسْتَفِلِ وَتَفْخِيمِ الْمُسْتَعْلِي',id:'Tajwid adalah memberi huruf haknya berupa sifat yang lazim baginya, seperti hams, jahr, syiddah, rakhawah, dan sebagainya; serta memberinya apa yang menjadi mustahaq-nya, yaitu yang timbul dari sifat-sifat tersebut, seperti tarqiq huruf istifal dan tafkhim huruf isti\'la\'.',...DQ(102)}],
 tahqiq:'Definisi masyhur dalam kitab-kitab: «إِعْطَاءُ كُلِّ حَرْفٍ حَقَّهُ وَمُسْتَحَقَّهُ مِنَ الصِّفَاتِ وَالْأَحْكَامِ». Ibnul Jazari dalam an-Nasyr: «هُوَ إِعْطَاءُ الْحُرُوفِ حُقُوقَهَا وَتَرْتِيبُهَا مَرَاتِبَهَا».',
 contoh:[{ayat:'قَالَ',hl:'قَالَ',surah:'(mis. QS. Al-Baqarah: 30)',ket:'Hak qaf: isti\'la\'; mustahaq-nya: tafkhim.'}],
 mindmap:MM('Bait 30',['Definisi tajwid',['Beri hak huruf','Beri mustahaq-nya']],['Hak',['Sifat lazim (dzatiyyah)','Jahr, hams, syiddah…']],['Mustahaq',['Sifat \'aridhah','Tarqiq, tafkhim, idgham…']])
});

B({n:31,judul:'Definisi tajwid (2): makhraj dan konsistensi',
 s1:'وَرَدُّ كُلِّ وَاحِدٍ لِأَصْلِهِ',s2:'وَاللَّفْظُ فِي نَظِيرِهِ كَمِثْلِهِ',
 terjemah:'Dan mengembalikan setiap huruf ke asalnya (makhrajnya), serta melafalkan padanannya seperti (melafalkan) huruf itu.',
 mufradat:[['رَدُّ','mengembalikan',''],['لِأَصْلِهِ','ke asalnya','makhraj aslinya'],['نَظِيرِهِ','padanannya','kemunculan berikutnya dari huruf yang sama'],['كَمِثْلِهِ','seperti itu','kaf zaidah (tambahan)']],
 syarah:'Unsur ketiga definisi tajwid: **mengembalikan setiap huruf ke makhrajnya** yang asli, sehingga tidak bergeser ke makhraj lain.\n\nUnsur keempat: **konsistensi**. Bila engkau melafalkan sebuah huruf dengan cara tertentu, maka padanannya yang datang kemudian dalam kondisi yang sama harus dilafalkan **sama persis**. Al-Anshari menjelaskan: bila huruf pertama diucapkan tipis, padanannya pun tipis; bila tebal, padanannya pun tebal.\n\nKaidah ini berlaku pula pada kadar **mad** dan **ghunnah**: bila munfashil dibaca 4 harakat, semua munfashil dalam bacaan itu dibaca 4 harakat; bila \'aridh dibaca 6, maka semuanya 6.',
 nukilan:[{ar:'«وَرَدُّ كُلِّ وَاحِدٍ» مِنَ الْحُرُوفِ «لِأَصْلِهِ» أَيْ: حَيِّزِهِ مِنْ مَخْرَجِهِ. وَقَوْلُهُ: «وَاللَّفْظُ فِي نَظِيرِهِ» أَيْ: نَظِيرِ ذَلِكَ الْحَرْفِ «كَمِثْلِهِ» بِزِيَادَةِ الْكَافِ، أَيْ: وَأَنْ تَلْفِظَ بِنَظِيرِهِ ... مِثْلَ لَفْظِكَ بِهِ أَوَّلًا',id:'"Dan mengembalikan setiap" huruf "ke asalnya", yaitu tempatnya di makhrajnya. "Dan pelafalan pada padanannya seperti itu" (kaf tambahan): engkau melafalkan padanannya sama seperti engkau melafalkannya pertama kali.',...DQ(103)}],
 tahqiq:'Inilah dasar **mazhab taswiyah** (penyamaan) dalam kadar mad dan ghunnah dalam satu bacaan. Syaikh Abdul Hamid menjadikannya landasan bagi kebolehan memilih kadar mad \'aridh selama konsisten (lihat bait 72).',
 contoh:[],
 mindmap:MM('Bait 31',['Makhraj',['Kembalikan huruf ke asalnya']],['Konsistensi',['Padanan = sama','Tarqiq/tafkhim','Kadar mad & ghunnah']],['Dasar',['Mazhab taswiyah']])
});

B({n:32,judul:'Sempurna tanpa memaksakan diri',
 s1:'مُكَمَّلًا مِنْ غَيْرِ مَا تَكَلُّفِ',s2:'بِاللُّطْفِ فِي النُّطْقِ بِلَا تَعَسُّفِ',
 terjemah:'Dengan sempurna, tanpa dibuat-buat, dengan kelembutan dalam pengucapan, tanpa dipaksakan.',
 mufradat:[['مُكَمَّلًا','disempurnakan','hal dari اللَّفْظ'],['مَا','zaidah','penegasan'],['تَكَلُّف','dibuat-buat',''],['بِاللُّطْفِ','dengan lembut','naskah lain: بِاللَّفْظِ'],['تَعَسُّف','dipaksakan, kasar','']],
 syarah:'Bait ini mengatur **cara** mentajwidkan: bacaan harus **sempurna** (memenuhi semua hak huruf), tetapi **tidak dibuat-buat** (takalluf) dan **tidak dipaksakan** (ta\'assuf). Ia diucapkan dengan **lembut**, seperti ucapan alami penutur Arab yang fasih.\n\nInilah yang disebut ulama **as-sahl al-mumtani\'**: mudah didengar tetapi sulit ditiru. Tajwid yang benar tidak terdengar berat, tegang, atau berlebihan.\n\nAl-Anshari mencatat bahwa **مَا** di sini zaidah untuk penegasan, dan dalam satu naskah tertulis «بِاللَّفْظِ» sebagai ganti «بِاللُّطْفِ».',
 nukilan:[{ar:'«مُكَمَّلًا» ... «مِنْ غَيْرِ مَا تَكَلُّفٍ» فِي الْقِرَاءَةِ، وَ«مَا» زَائِدَةٌ لِلتَّأْكِيدِ، وَلْتَكُنِ الْقِرَاءَةُ «بِاللُّطْفِ» وَفِي نُسْخَةٍ «بِاللَّفْظِ»',id:'"Dengan sempurna, tanpa dibuat-buat" dalam membaca; «مَا» adalah tambahan untuk penegasan. Hendaklah bacaan itu "dengan kelembutan"; dalam naskah lain "dengan lafazh".',...DQ(104)}],
 tahqiq:'Ibnul Jazari dalam an-Nasyr mengecam pembaca yang berlebihan: menebalkan huruf secara berlebihan, memanjangkan ghunnah, menekan hamzah hingga seperti muntah, dan memantulkan qalqalah seperti huruf berharakat.',
 contoh:[],
 lahn:'Contoh takalluf: menekan hamzah hingga terdengar seperti tersedak, memanjangkan ghunnah lebih dari dua harakat, atau menebalkan alif sesudah huruf tipis.',
 mindmap:MM('Bait 32',['Sempurna',['Penuhi hak huruf']],['Tanpa',['Takalluf (dibuat-buat)','Ta\'assuf (dipaksakan)']],['Dengan',['Kelembutan (لُطْف)']],['As-sahl al-mumtani\'',['Mudah didengar','Sulit ditiru']]),
 syaikh:SYJ(9,[{t:'Analogi kain putih',k:'Bacaan Al-Qur\'an bagaikan kain putih: bila kurang (tafrith) ia menjadi kusam, dan bila dipaksakan berlebihan (ifrath/takalluf) ia berubah menjadi belang.'},{t:'Lima cacat tilawah',k:'Peringatan keras atas **tarqish** (menyentak huruf mati), **tathrib** (mempermainkan cengkok hingga merusak mad), **tar\'id** (menggetarkan suara seperti kedinginan), **tahzin** (meratap yang dibuat-buat), dan **taqthi\'/tahrif** (memenggal harakat akhir kata). Syaikh melarang formalisasi tangga nada musik (bayati, shaba, hijaz, nahawand, rast, sikah, jiharkah) dalam tilawah, dan menukil kecaman Imam Malik terhadap pelantun bacaan yang mengejar dunia.'}])
});

B({n:33,judul:'Kuncinya latihan',
 s1:'وَلَيْسَ بَيْنَهُ وَبَيْنَ تَرْكِهِ','s2':'إِلَّا رِيَاضَةُ امْرِئٍ بِفَكِّهِ',
 terjemah:'Tidak ada (pemisah) antara tajwid dan meninggalkannya, kecuali latihan seseorang dengan mulutnya.',
 mufradat:[['رِيَاضَةُ','latihan terus-menerus',''],['امْرِئٍ','seseorang',''],['بِفَكِّهِ','dengan rahangnya','fakk: tulang rahang; maksudnya mulut']],
 syarah:'Bait penutup bab tajwid ini memberi kabar gembira sekaligus peringatan: yang memisahkan antara bacaan bertajwid dan tidak bertajwid **hanyalah latihan**, yaitu terus-menerus membaca, mengulang, dan **mendengar dari mulut para guru**.\n\nAl-Anshari menegaskan bahwa latihan ini dilakukan "dengan mengulang dan mendengar dari mulut para syaikh, bukan dengan sekadar menukil (dari buku)". Kata **فَكّ** berarti rahang (tempat tumbuh jenggot), dipakai untuk mulut: menyebut bagian untuk keseluruhan.',
 nukilan:[{ar:'«إِلَّا رِيَاضَةُ امْرِئٍ» أَيْ: مُدَاوَمَتُهُ عَلَى الْقِرَاءَةِ «بِفَكِّهِ» أَيْ: بِفَمِهِ بِالتَّكْرَارِ وَالسَّمَاعِ مِنْ أَفْوَاهِ الْمَشَايِخِ، لَا بِمُجَرَّدِ النَّقْلِ',id:'"Kecuali latihan seseorang", yaitu terus-menerus membaca, "dengan rahangnya", yaitu dengan mulutnya, dengan mengulang-ulang dan mendengar dari mulut para guru, bukan dengan sekadar menukil.',...DQ(108)}],
 tahqiq:'Ibnul Jazari dalam an-Nasyr: "Aku tidak mengetahui sesuatu untuk mencapai puncak tajwid yang lebih baik daripada **riyadhah al-alsun** (melatih lisan) dan mengulang-ulang lafazh yang diterima dari mulut guru yang mahir."',
 contoh:[],
 mindmap:MM('Bait 33',['Pemisah',['Hanya latihan']],['Caranya',['Mengulang','Mendengar dari guru','Bukan sekadar buku']],['فَكّ',['Rahang → mulut']]),
 syaikh:SYJ(9,[{t:'Empat rukun tajwid (al-Muradi)',k:'(1) Ma\'rifatul makharij, (2) ma\'rifatush shifat, (3) **ahkamut tarkib** (memisahkan huruf tebal dari tipis saat bersambung, seperti وَلْيَتَلَطَّفْ، حَصْحَصَ، مَخْمَصَة), dan (4) **husnul ada\'**: latihan lisan terus-menerus.'},{t:'Hakikat tartil',k:'Tartil bukan salah satu tingkatan tempo (tahqiq, hadr, tadwir), melainkan **sifat batin** yang menuntut tadabbur dan wajib menyertai semua tempo bacaan.'}])
});

BAB({id:'istimal',title:'Tarqiq & Ketelitian Huruf',ar:'بَابُ التَّرْقِيقِ وَاسْتِعْمَالِ الْحُرُوفِ',from:34,to:40,
 mindmap:MM('Tarqiq & isti\'mal',['Tarqiq istifal',['Alif ikut sebelumnya']],['Hamzah',['الْحَمْدُ، أَعُوذُ، اهْدِنَا، اللَّهُ']],['Lam',['لِلَّهِ، لَنَا، وَلْيَتَلَطَّفْ…']],['Mim & ba\'',['مَخْمَصَة، مَرَض','بَرْق، بَاطِل…']],['Syiddah & jahr',['ب ج']],['Qalqalah',['Sukun, lebih jelas saat waqaf']],['Ha\' & sin',['حَصْحَصَ، أَحَطتُ','مُسْتَقِيم، يَسْطُو']])});

B({n:34,judul:'Tarqiq huruf istifal dan alif',
 s1:'فَرَقِّقَنْ مُسْتَفِلًا مِنْ أَحْرُفِ',s2:'وَحَاذِرَنْ تَفْخِيمَ لَفْظِ الْأَلِفِ',
 terjemah:'Maka tipiskanlah huruf-huruf istifal, dan waspadalah menebalkan pengucapan alif.',
 mufradat:[['فَرَقِّقَنْ','tipiskanlah','nun taukid khafifah'],['مُسْتَفِلًا','huruf istifal','22 huruf'],['حَاذِرَنْ','waspadalah',''],['تَفْخِيمَ لَفْظِ الْأَلِفِ','menebalkan alif','setelah huruf tipis']],
 syarah:'Kaidah umum: semua **huruf istifal** (22 huruf selain «خُصَّ ضَغْطٍ قِظْ») **ditipiskan**. Tidak boleh menebalkan satu pun darinya, kecuali **lam** pada lafzhul jalalah dan **ra\'** pada keadaan tertentu (dibahas di bab ra\' dan lam).\n\nKemudian penazham memperingatkan agar **tidak menebalkan alif**. Al-Anshari menjelaskan: alif tidak memiliki sifat tebal atau tipis sendiri; ia **mengikuti huruf sebelumnya**. Bila sebelumnya huruf tipis, alif ditipiskan (قَالَ dengan qaf tebal → alif tebal; نَارٌ dengan nun tipis → alif tipis). Kesalahan banyak orang adalah menebalkan alif sesudah huruf tipis, terutama sesudah lam dan mim.',
 nukilan:[{ar:'«وَحَاذِرَنْ» أَيْ: وَاحْذَرْ «تَفْخِيمَ لَفْظِ الْأَلِفِ» إِذَا وَقَعَتْ بَعْدَ حَرْفٍ مُسْتَفِلٍ',id:'"Dan waspadalah", yaitu hati-hatilah, "menebalkan pengucapan alif" bila ia jatuh sesudah huruf istifal.',...DQ(109)}],
 tahqiq:'**Kaidah alif**: alif mengikuti huruf sebelumnya dalam tafkhim dan tarqiq. Demikian pula ghunnah mengikuti huruf sesudahnya pada ikhfa\' (مِنْ قَبْلِ: ghunnah tebal; مِنْ تَحْتِهَا: ghunnah tipis).',
 contoh:[{ayat:'مَالِكِ يَوْمِ الدِّينِ',hl:'مَالِكِ',surah:'QS. Al-Fatihah: 4',ket:'Alif sesudah mim (tipis) → alif tipis.'},{ayat:'قَالَ',hl:'قَالَ',surah:'(mis. QS. Al-Baqarah: 30)',ket:'Alif sesudah qaf (tebal) → alif tebal.'}],
 lahn:'Lahn yang sangat sering: membaca **مَالِكِ** dengan "mo-" (alif tebal), atau **الرَّحْمَانِ** dengan "mon". Alif sesudah mim dan nun wajib tipis.',
 mindmap:MM('Bait 34',['Tarqiq',['22 huruf istifal','Kecuali lam jalalah & ra\'']],['Alif',['Tidak punya sifat sendiri','Ikut huruf sebelumnya']],['Contoh',['مَالِكِ: tipis','قَالَ: tebal']])
});

B({n:35,judul:'Tarqiq hamzah dan lam',
 s1:'وَهَمْزَ: (الْحَمْدُ) (أَعُوذُ) (اهْدِنَا)',s2:'(اللَّهُ)، ثُمَّ لَامَ: (لِلَّهِ) (لَنَا)',
 terjemah:'Dan (waspadalah menebalkan) hamzah pada: الْحَمْدُ، أَعُوذُ، اهْدِنَا، اللَّهُ; kemudian lam pada: لِلَّهِ، لَنَا.',
 mufradat:[['وَهَمْزَ','dan hamzah','manshub: \'athaf kepada تَفْخِيمَ'],['الْحَمْدُ … اللَّهُ','contoh-contoh','saat ibtida\''],['لَامَ','lam','manshub'],['لِلَّهِ، لَنَا','contoh lam','']],
 syarah:'Penazham memberi contoh tempat-tempat yang sering **salah ditebalkan**.\n\n**Hamzah** pada الْحَمْدُ، أَعُوذُ، اهْدِنَا، اللَّهُ ketika ibtida\'. Al-Anshari menjelaskan sebabnya: hamzah memiliki syiddah yang sempurna, lalu ia bertetangga dengan \'ain dan ha\' yang satu makhraj dengannya, atau dengan lam yang tebal pada lafzhul jalalah. Lidah cenderung menebalkannya. Yang benar, hamzah tetap **tipis** apa pun tetangganya.\n\n**Lam** pada **لِلَّهِ** karena kasrahnya, meski bertetangga dengan lam jalalah yang tebal; dan **لَنَا** karena bertetangga dengan nun.',
 nukilan:[{ar:'«وَ» حَاذِرَنْ تَفْخِيمَ «هَمْزِ» كُلٍّ مِنَ «الْحَمْدُ» وَ«أَعُوذُ» وَ«اهْدِنَا» وَ«اللَّهُ» عِنْدَ الِابْتِدَاءِ بِذَلِكَ لِمَا فِيهَا مِنْ كَمَالِ الشِّدَّةِ',id:'"Dan" waspadalah menebalkan "hamzah" pada الْحَمْدُ، أَعُوذُ، اهْدِنَا، اللَّهُ ketika memulai bacaan dengannya, karena hamzah memiliki syiddah yang sempurna.',...DQ(111)}],
 tahqiq:'Muhaqqiq: hamzah **selalu tipis**, baik bertetangga dengan huruf tebal, tipis, maupun pertengahan. Contoh-contoh ini disebut khusus karena di sinilah biasanya terjadi kelalaian.',
 contoh:[{ayat:'الْحَمْدُ لِلَّهِ رَبِّ الْعَالَمِينَ',hl:'الْحَمْدُ لِلَّهِ',surah:'QS. Al-Fatihah: 2',ket:'Hamzah ibtida\' tipis; lam لِلَّهِ tipis.'}],
 lahn:'Kesalahan umum: "Al-hamdu" diucapkan "Ol-hamdu" atau "Allahu" dengan hamzah tebal ("Ollohu"). Hamzah tetap tipis; yang tebal hanya lam jalalah.',
 mindmap:MM('Bait 35',['Hamzah tipis',['الْحَمْدُ','أَعُوذُ','اهْدِنَا','اللَّهُ']],['Sebab tergelincir',['Syiddah hamzah','Tetangga ع ه / lam jalalah']],['Lam tipis',['لِلَّهِ (kasrah)','لَنَا']])
});

B({n:36,judul:'Tarqiq lam dan mim',
 s1:'وَ(لْيَتَلَطَّفْ) (وَعَلَى اللَّهِ) (وَلَا الضْ)',s2:'وَالْمِيمَ مِنْ (مَخْمَصَةٍ) وَمِنْ (مَرَضْ)',
 terjemah:'(Juga lam pada) وَلْيَتَلَطَّفْ، وَعَلَى اللَّهِ، وَلَا الضَّالِّينَ; dan mim pada مَخْمَصَةٍ dan مَرَضٍ.',
 mufradat:[['وَلْيَتَلَطَّفْ','dan hendaklah ia berlaku lembut','QS. Al-Kahfi: 19; dua lam'],['وَعَلَى اللَّهِ','dan kepada Allah','lam عَلَى sebelum lam jalalah'],['وَلَا الضْ','dan bukan (orang yang) sesat','lam sebelum dhad'],['مَخْمَصَةٍ، مَرَضٍ','kelaparan, penyakit','mim bertetangga huruf tebal']],
 syarah:'Lanjutan contoh lam yang wajib tipis:\n• **وَلْيَتَلَطَّفْ**: lam pertama karena bertetangga dengan ya\' yang rakhawah, dan lam kedua karena bertetangga dengan tha\' yang tebal.\n• **وَعَلَى اللَّهِ**: lam عَلَى karena bertetangga dengan lam jalalah yang tebal.\n• **وَلَا الضَّالِّينَ**: lam karena bertetangga dengan dhad yang tebal.\n\n**Mim** pada **مَخْمَصَةٍ** (kedua mimnya) dan **مَرَضٍ** juga wajib tipis, meski bertetangga dengan kha\', shad, dan ra\' yang tebal.\n\nKaidahnya: **huruf tipis tetap tipis** meski bertetangga dengan huruf tebal. Inilah yang disebut **takhlish al-huruf** (memurnikan huruf).',
 nukilan:[{ar:'وَلَامِ «وَعَلَى اللَّهِ» لِمُجَاوَرَتِهَا اللَّامَ الْمُفَخَّمَةَ فِي اسْمِ اللَّهِ',id:'Dan (waspadalah menebalkan) lam «وَعَلَى اللَّهِ» karena ia bertetangga dengan lam yang ditebalkan pada nama Allah.',...DQ(112)}],
 tahqiq:'Penulisan «وَلَا الضْ» dalam nazham: memotong kata الضَّالِّينَ demi wazan, sebagai isyarat.',
 contoh:[{ayat:'وَلْيَتَلَطَّفْ وَلَا يُشْعِرَنَّ بِكُمْ أَحَدًا',hl:'وَلْيَتَلَطَّفْ',surah:'QS. Al-Kahfi: 19',ket:'Dua lam tipis meski bertetangga tha\' tebal.'},{ayat:'فِي مَخْمَصَةٍ',hl:'مَخْمَصَةٍ',surah:'QS. Al-Ma\'idah: 3',ket:'Mim tipis meski di antara kha\' dan shad.'}],
 lahn:'Menebalkan lam pada **وَلَا الضَّالِّينَ** karena terpengaruh dhad, atau mim pada **مَرَضٌ** karena terpengaruh ra\'. Pertahankan tarqiq huruf istifal.',
 mindmap:MM('Bait 36',['Lam tipis',['وَلْيَتَلَطَّفْ','وَعَلَى اللَّهِ','وَلَا الضَّالِّينَ']],['Mim tipis',['مَخْمَصَة','مَرَض']],['Kaidah',['Takhlish al-huruf','Tipis tetap tipis']])
});

B({n:37,judul:'Tarqiq ba\', syiddah dan jahr',
 s1:'وَبَاءَ: (بَرْقٍ) (بَاطِلٍ) (بِهِمْ) (بِذِي)',s2:'وَاحْرِصْ عَلَى الشِّدَّةِ وَالْجَهْرِ الَّذِي',
 terjemah:'Dan ba\' pada بَرْقٍ، بَاطِلٍ، بِهِمْ، بِذِي; dan jagalah syiddah dan jahr yang …',
 mufradat:[['بَرْقٍ','kilat','ba\' sebelum ra\' tebal'],['بَاطِلٍ','batil','ba\' sebelum alif dan tha\''],['بِهِمْ، بِذِي','dengan mereka, dengan yang …','ba\' sebelum ha\' dan dzal (rakhawah)'],['احْرِصْ','jagalah','']],
 syarah:'**Ba\'** juga wajib tipis dan murni pada:\n• **بَرْقٍ**: karena bertetangga dengan ra\' tebal.\n• **بَاطِلٍ**: karena sesudahnya alif lalu tha\' tebal.\n• **بِهِمْ** dan **بِذِي**: karena bertetangga dengan huruf yang lemah (ha\', dzal), sehingga ba\' bisa melemah dan kehilangan syiddah serta jahr-nya.\n\nKemudian penazham memerintahkan untuk **menjaga syiddah dan jahr** yang ada pada ba\' (dan jim, pada bait berikutnya). Ba\' adalah huruf syadid dan majhur; bila diucapkan lemah, ia bisa berubah menjadi seperti "p" atau kehilangan kejelasannya.',
 nukilan:[{ar:'«وَبَاءَ» «بَرْقٍ» لِمُجَاوَرَتِهَا الرَّاءَ الْمُفَخَّمَةَ، وَبَاءَ «بَاطِلٍ» لِمُجَاوَرَتِهَا الْأَلِفَ ... وَبَاءَ «بِهِمْ» وَبَاءَ «بِذِي»',id:'"Dan ba\'" pada «بَرْقٍ» karena bertetangga dengan ra\' yang tebal, ba\' pada «بَاطِلٍ» karena bertetangga dengan alif (yang mengikuti tha\' tebal), serta ba\' pada «بِهِمْ» dan «بِذِي».',...DQ(113)}],
 tahqiq:'Huruf yang syadid dan majhur (ب ج د) mudah berubah sifat ketika bertetangga dengan huruf yang lemah (rakhawah dan hams). Karena itu penazham menekankan **menjaga syiddah dan jahr**.',
 contoh:[{ayat:'وَرَعْدٌ وَبَرْقٌ',hl:'وَبَرْقٌ',surah:'QS. Al-Baqarah: 19',ket:'Ba\' tipis meski sebelum ra\' tebal.'}],
 mindmap:MM('Bait 37',['Ba\' tipis & murni',['بَرْق','بَاطِل','بِهِمْ','بِذِي']],['Jaga',['Syiddah','Jahr','→ bait 38']])
});

B({n:38,judul:'Syiddah dan jahr pada ba\' dan jim',
 s1:'فِيهَا وَفِي الْجِيمِ كَـ(حُبِّ) (الصَّبْرِ)',s2:'(رَبْوَةٍ) (اجْتُثَّتْ) وَ(حَجٍّ) (الْفَجْرِ)',
 terjemah:'… pada (ba\') dan pada jim, seperti حُبِّ، الصَّبْرِ، رَبْوَةٍ، اجْتُثَّتْ، حَجٍّ، الْفَجْرِ.',
 mufradat:[['فِيهَا','padanya','pada ba\''],['حُبِّ، الصَّبْرِ، رَبْوَةٍ','contoh ba\'','ba\' bertasydid atau sukun'],['اجْتُثَّتْ، حَجٍّ، الْفَجْرِ','contoh jim','jim sukun atau bertasydid']],
 syarah:'Contoh-contoh ini menunjukkan tempat ba\' dan jim yang perlu dijaga **syiddah dan jahr**-nya:\n• **Ba\'**: **حُبِّ** (bertasydid), **الصَّبْرِ** (sukun sesudah shad), **رَبْوَةٍ** (sukun sebelum wau).\n• **Jim**: **اجْتُثَّتْ** (sukun sebelum ta\' yang mahmus), **حَجٍّ** (bertasydid), **الْفَجْرِ** (sukun sesudah fa\').\n\nPada keadaan sukun, kedua huruf ini juga harus **diqalqalahkan** (bait 39). Jim yang lemah sering terdengar seperti **syin** atau "zh"; ba\' yang lemah terdengar seperti "p".',
 nukilan:[{ar:'«وَاحْرِصْ عَلَى الشِّدَّةِ وَالْجَهْرِ الَّذِي فِيهَا وَفِي الْجِيمِ كَحُبِّ» وَ«الصَّبْرِ» وَ«رَبْوَةٍ» وَ«اجْتُثَّتْ» وَ«حَجٍّ» وَ«الْفَجْرِ»',id:'"Dan jagalah syiddah dan jahr yang ada padanya (ba\') dan pada jim, seperti حُبِّ، الصَّبْرِ، رَبْوَةٍ، اجْتُثَّتْ، حَجٍّ، الْفَجْرِ."',...DQ(113)}],
 tahqiq:'**Jim** adalah huruf syajariyyah yang syadid dan majhur. Di sebagian lisan Arab modern ia diucapkan seperti ج dalam bahasa Prancis (zh) atau seperti g; keduanya **lahn** dalam tilawah.',
 contoh:[{ayat:'اجْتُثَّتْ مِنْ فَوْقِ الْأَرْضِ',hl:'اجْتُثَّتْ',surah:'QS. Ibrahim: 26',ket:'Jim sukun sebelum ta\': jaga syiddah, jahr, dan qalqalah.'},{ayat:'وَالْفَجْرِ',hl:'وَالْفَجْرِ',surah:'QS. Al-Fajr: 1',ket:'Jim sukun: qalqalah.'}],
 lahn:'Jim pada **اجْتُثَّتْ** sering terdengar seperti syin karena diikuti ta\' yang mahmus. Tekankan syiddah jim dan qalqalahkan.',
 mindmap:MM('Bait 38',['Ba\'',['حُبّ','الصَّبْر','رَبْوَة']],['Jim',['اجْتُثَّتْ','حَجّ','الْفَجْر']],['Jaga',['Syiddah','Jahr','Qalqalah saat sukun']])
});

B({n:39,judul:'Menjelaskan qalqalah',
 s1:'وَبَيِّنَنْ مُقَلْقَلًا إِنْ سَكَنَا',s2:'وَإِنْ يَكُنْ فِي الْوَقْفِ كَانَ أَبْيَنَا',
 terjemah:'Dan jelaskanlah huruf qalqalah bila ia sukun; bila sukunnya karena waqaf, ia lebih jelas lagi.',
 mufradat:[['بَيِّنَنْ','jelaskanlah','nun taukid khafifah'],['مُقَلْقَلًا','huruf qalqalah','قُطْبُ جَدٍ'],['سَكَنَا','sukun','alif ithlaq'],['أَبْيَنَا','lebih jelas','qalqalah kubra']],
 syarah:'Qalqalah harus **dijelaskan** pada huruf «قُطْبُ جَدٍ» ketika **sukun**, baik di tengah maupun di akhir kata.\n\nBila sukunnya karena **waqaf**, qalqalahnya **lebih jelas** (lebih kuat). Inilah yang kemudian disebut **qalqalah kubra**; qalqalah pada sukun asli di tengah kata disebut **qalqalah shughra**.\n\nBila huruf itu **bertasydid** lalu diwaqafkan (الْحَقّ، تَبَّ), qalqalahnya paling kuat.',
 nukilan:[{ar:'«وَبَيِّنَنْ» حَرْفًا «مُقَلْقَلًا» أَيْ: بَيِّنْ قَلْقَلَتَهُ «إِنْ سَكَنَا» ... «وَإِنْ يَكُنْ فِي الْوَقْفِ كَانَ أَبْيَنَا»',id:'"Dan jelaskanlah" huruf "qalqalah", yaitu jelaskan qalqalahnya, "bila ia sukun"; "bila sukunnya karena waqaf, ia lebih jelas."',...DQ(115)}],
 tahqiq:'Qalqalah berlaku pada huruf **sukun** saja (asli atau karena waqaf). Huruf qalqalah yang berharakat tidak diqalqalahkan.',
 contoh:[{ayat:'وَجَعَلْنَا ابْنَ مَرْيَمَ وَأُمَّهُ آيَةً وَآوَيْنَاهُمَا إِلَى رَبْوَةٍ',hl:'رَبْوَةٍ',surah:'QS. Al-Mu\'minun: 50',ket:'Ba\' sukun di tengah kata: qalqalah.'},{ayat:'تَبَّتْ يَدَا أَبِي لَهَبٍ وَتَبَّ',hl:'وَتَبَّ',surah:'QS. Al-Lahab: 1',ket:'Ba\' bertasydid diwaqafkan: qalqalah terkuat.'}],
 mindmap:MM('Bait 39',['Qalqalah',['Huruf sukun','قُطْبُ جَدٍ']],['Martabat',['Shughra: sukun asli','Kubra: waqaf (lebih jelas)','Terkuat: tasydid + waqaf']],['Berharakat','Tidak diqalqalahkan'])
});

B({n:40,judul:'Ha\' dan sin',
 s1:'وَحَاءَ: (حَصْحَصَ) (أَحَطتُ) (الْحَقُّ)',s2:'وَسِينَ: (مُسْتَقِيمِ) (يَسْطُو) (يَسْقُو)',
 terjemah:'Dan (jelaskan) ha\' pada حَصْحَصَ، أَحَطتُ، الْحَقُّ; dan sin pada مُسْتَقِيمِ، يَسْطُو، يَسْقُو.',
 mufradat:[['حَصْحَصَ','menjadi jelas','QS. Yusuf: 51'],['أَحَطتُ','aku mengetahui','QS. An-Naml: 22'],['يَسْطُو','menyerang','يَسْطُونَ QS. Al-Hajj: 72'],['يَسْقُو','memberi minum','يَسْقُونَ/تَسْقِي QS. Al-Qashash']],
 syarah:'**Ha\'** (ح) wajib dijelaskan dan dimurnikan ketika bertetangga dengan huruf tebal atau sejenisnya:\n• **حَصْحَصَ**: ha\' bertetangga dengan shad yang tebal dan diulang.\n• **أَحَطتُ**: ha\' sebelum tha\' tebal.\n• **الْحَقُّ**: ha\' sebelum qaf tebal.\nAl-Anshari: karena kedua ha\' di sini bertetangga dengan tha\' dan qaf yang syadid, ha\' bisa ikut menebal atau hilang kejelasannya.\n\n**Sin** juga wajib dijelaskan dan tipis ketika sebelum huruf tebal: **مُسْتَقِيمِ** (sebelum ta\' lalu qaf), **يَسْطُو** (sebelum tha\'), **يَسْقُو** (sebelum qaf). Jika tidak dijaga, sin bisa berubah menjadi **shad**.',
 nukilan:[{ar:'وَالْحَاءُ تَجِبُ الْعِنَايَةُ بِإِظْهَارِهَا إِذَا وَقَعَ بَعْدَهَا مُجَانِسُهَا أَوْ مُقَارِبُهَا لَا سِيَّمَا إِذَا سَكَنَتْ',id:'(Dinukil muhaqqiq dari an-Nasyr melalui al-Minah al-Fikriyyah) Ha\' wajib diperhatikan kejelasannya bila sesudahnya ada huruf yang sejenis atau berdekatan makhrajnya, terutama bila ia sukun.',...DQ(117,true)}],
 tahqiq:'Contoh ha\' sukun sebelum huruf yang berdekatan: ﴿فَاصْفَحْ عَنْهُمْ﴾، ﴿وَسَبِّحْهُ﴾. Ha\' harus jelas dan tidak boleh di-idgham-kan (lihat bait 51).',
 contoh:[{ayat:'الْآنَ حَصْحَصَ الْحَقُّ',hl:'حَصْحَصَ الْحَقُّ',surah:'QS. Yusuf: 51',ket:'Ha\' murni meski bertetangga shad dan qaf.'},{ayat:'اهْدِنَا الصِّرَاطَ الْمُسْتَقِيمَ',hl:'الْمُسْتَقِيمَ',surah:'QS. Al-Fatihah: 6',ket:'Sin tipis meski sebelum ta\'-qaf.'}],
 lahn:'Lahn umum: sin pada **الْمُسْتَقِيمَ** terdengar seperti shad (الْمُصْتَقِيمَ) karena pengaruh qaf. Atau ha\' pada **حَصْحَصَ** terdengar seperti kha\'.',
 mindmap:MM('Bait 40',['Ha\' murni',['حَصْحَصَ','أَحَطتُ','الْحَقُّ']],['Sin tipis',['مُسْتَقِيم','يَسْطُو','يَسْقُو']],['Bahaya',['Sin → shad','Ha\' → kha\'/tebal']])
});

BAB({id:'raat',title:'Hukum Ra\'',ar:'بَابُ الرَّاءَاتِ',from:41,to:43,
 mindmap:MM('Ra\'',['Tarqiq',['Berharakat kasrah','Sukun setelah kasrah asli']],['Syarat tarqiq sukun',['Bukan sebelum isti\'la\'','Kasrah asli (bukan \'aridh)']],['Khilaf',['فِرْقٍ: dua wajah']],['Takrir',['Disembunyikan, terutama bertasydid']])});

B({n:41,judul:'Kapan ra\' ditipiskan',
 s1:'وَرَقِّقِ الرَّاءَ إِذَا مَا كُسِرَتْ',s2:'كَذَاكَ بَعْدَ الْكَسْرِ حَيْثُ سَكَنَتْ',
 terjemah:'Tipiskanlah ra\' bila ia berkasrah; demikian pula sesudah kasrah, bila ia sukun.',
 mufradat:[['رَقِّقِ','tipiskanlah',''],['كُسِرَتْ','berkasrah','baik di awal, tengah, atau akhir'],['بَعْدَ الْكَسْرِ','sesudah kasrah',''],['سَكَنَتْ','sukun','asli atau karena waqaf']],
 syarah:'Asal ra\' adalah **tafkhim**. Ia ditipiskan dalam dua keadaan:\n1. **Ra\' berkasrah**, baik kasrah asli maupun \'aridh, baik huruf sebelumnya sukun atau berharakat, dan meski sesudahnya huruf isti\'la\': رِجَالًا، الْغَارِمِينَ، وَفِي الرِّقَابِ.\n2. **Ra\' sukun sesudah kasrah**: فِرْعَوْنَ، مِرْيَةٍ، أَنْذِرْهُمْ (dengan syarat-syarat pada bait 42).\n\nAl-Anshari menyebut juga ra\' yang ditipiskan karena **imalah** (bagi yang membacanya) atau ikhtilas. Adapun ra\' berfathah atau berdhammah, atau ra\' sukun yang tidak didahului kasrah, tetap ditebalkan sesuai asalnya.',
 nukilan:[{ar:'وَأَمَّا إِذَا فُتِحَتْ أَوْ ضُمَّتْ أَوْ سُكِّنَتْ وَلَمْ يَكُنْ قَبْلَهَا ... كَسْرَةٌ ... فَتُفَخَّمُ عَلَى أَصْلِهَا',id:'Adapun bila ra\' berfathah, berdhammah, atau sukun tanpa kasrah sebelumnya, maka ia ditebalkan sesuai asalnya.',...DQ(121)}],
 tahqiq:'**Ra\' sukun karena waqaf**: dilihat huruf sebelumnya. Bila sebelumnya kasrah, atau ya\' sukun (خَيْرٌ، قَدِيرٌ), ra\' ditipiskan; bila tidak, ditebalkan. Bila sebelumnya huruf sukun yang didahului kasrah (السِّحْرِ), ra\' juga ditipiskan, kecuali bila huruf sukun itu isti\'la\' (مِصْرَ: dua wajah, yang diutamakan tafkhim; الْقِطْرِ: dua wajah, yang diutamakan tarqiq, menurut tahrir an-Nasyr).',
 contoh:[{ayat:'رِجَالٌ لَا تُلْهِيهِمْ',hl:'رِجَالٌ',surah:'QS. An-Nur: 37',ket:'Ra\' berkasrah: tipis.'},{ayat:'فِرْعَوْنَ',hl:'فِرْعَوْنَ',surah:'(mis. QS. Al-Baqarah: 49)',ket:'Ra\' sukun sesudah kasrah asli, bukan sebelum isti\'la\': tipis.'}],
 mindmap:MM('Bait 41',['Asal ra\'','Tafkhim'],['Tarqiq',['Ra\' berkasrah','Ra\' sukun setelah kasrah']],['Waqaf',['Lihat huruf sebelumnya','ي sukun → tipis']]),
 syaikh:SYJ(8,[{t:'Waqaf pada يَسْرِ dan أَسْرِ',k:'Dalam dialek Hudzail, ya\' di akhir fi\'il mudhari\' dibuang (يَسْرِ، نَبْغِ). Karena itu saat waqaf pada **يَسْرِ** dan **أَسْرِ** boleh dua wajah: **tafkhim** (memandang sukun \'aridh) atau **tarqiq** (memandang ya\' yang dibuang).'}])
});

B({n:42,judul:'Syarat tarqiq ra\' sukun',
 s1:'إِنْ لَمْ تَكُنْ مِنْ قَبْلِ حَرْفِ اسْتِعْلَا',s2:'أَوْ كَانَتِ الْكَسْرَةُ لَيْسَتْ أَصْلَا',
 terjemah:'(Ra\' sukun sesudah kasrah ditipiskan) bila tidak berada sebelum huruf isti\'la\', atau bila kasrahnya bukan kasrah asli.',
 mufradat:[['قَبْلِ حَرْفِ اسْتِعْلَا','sebelum huruf isti\'la\'','dalam satu kata'],['الْكَسْرَةُ','kasrah sebelum ra\'',''],['لَيْسَتْ أَصْلَا','bukan asli','\'aridh, seperti hamzah washal']],
 syarah:'Ra\' sukun sesudah kasrah ditipiskan dengan **dua syarat**:\n1. **Tidak berada sebelum huruf isti\'la\'** dalam satu kata. Yang ada dalam Al-Qur\'an hanya tiga huruf: **qaf, tha\', shad**, pada قِرْطَاسٍ، فِرْقَةٍ، مِرْصَادًا، لَبِالْمِرْصَادِ، إِرْصَادًا. Pada kata-kata ini ra\' **ditebalkan**.\n2. **Kasrahnya asli dan lazim**. Bila kasrahnya \'aridh, seperti hamzah washal (ارْجِعُوا، ارْكَبْ، ارْتَابُوا) atau kasrah huruf di kata lain (الَّذِي ارْتَضَى، رَبِّ ارْجِعُونِ), ra\' **ditebalkan**.\n\nAl-Anshari memberi contoh kasrah lazim: فِرْعَوْنَ dan مِرْيَةٍ.',
 nukilan:[{ar:'«إِنْ لَمْ تَكُنْ» وَاقِعَةً «مِنْ قَبْلِ حَرْفِ اسْتِعْلَا أَوْ» مَا «كَانَتِ الْكَسْرَةُ لَيْسَتْ أَصْلَا» يَعْنِي: وَكَانَتِ الْكَسْرَةُ قَبْلَهَا لَازِمَةً نَحْوُ: «فِرْعَوْنَ» وَ«مِرْيَةٍ»',id:'"Bila ia tidak" berada "sebelum huruf isti\'la\', atau kasrahnya bukan kasrah asli", artinya bila kasrah sebelumnya lazim, seperti فِرْعَوْنَ dan مِرْيَةٍ.',...DQ(122)}],
 tahqiq:'Huruf isti\'la\' yang **sesudahnya terpisah kata** tidak berpengaruh: ﴿فَاصْبِرْ صَبْرًا﴾، ﴿أَنْذِرْ قَوْمَكَ﴾. Ra\' di sini tetap tipis.',
 contoh:[{ayat:'إِنَّ جَهَنَّمَ كَانَتْ مِرْصَادًا',hl:'مِرْصَادًا',surah:'QS. An-Naba\': 21',ket:'Ra\' sukun sebelum shad (isti\'la\'): tebal.'},{ayat:'ارْجِعُوا إِلَى أَبِيكُمْ',hl:'ارْجِعُوا',surah:'QS. Yusuf: 81',ket:'Kasrah \'aridh (hamzah washal): tebal.'}],
 mindmap:MM('Bait 42',['Syarat 1',['Bukan sebelum isti\'la\'','قِرْطَاس، فِرْقَة، مِرْصَاد → tebal']],['Syarat 2',['Kasrah asli & lazim','ارْجِعُوا → tebal']],['Terpisah kata',['أَنْذِرْ قَوْمَكَ → tipis']]),
 syaikh:SYJ(8,[{t:'Empat pengecualian',k:'Wajib tafkhim bila ra\' sukun didahului kasrah asli tetapi bertemu huruf isti\'la\' **berfathah** dalam satu kata: **قِرْطَاس، فِرْقَة، مِرْصَاد، إِرْصَادًا**.'}])
});

B({n:43,judul:'Khilaf فِرْقٍ dan menyembunyikan takrir',
 s1:'وَالْخُلْفُ فِي (فِرْقٍ) لِكَسْرٍ يُوجَدُ',s2:'وَأَخْفِ تَكْرِيرًا إِذَا تُشَدَّدُ',
 terjemah:'Khilaf terjadi pada فِرْقٍ karena kasrah (pada huruf isti\'la\'nya); dan sembunyikanlah takrir bila ra\' bertasydid.',
 mufradat:[['الْخُلْفُ','perbedaan wajah','tafkhim dan tarqiq'],['فِرْقٍ','bagian (laut)','QS. Asy-Syu\'ara\': 63'],['لِكَسْرٍ يُوجَدُ','karena kasrah yang ada','pada qaf'],['أَخْفِ تَكْرِيرًا','sembunyikan takrir','']],
 syarah:'**فِرْقٍ** dalam ﴿فَكَانَ كُلُّ فِرْقٍ كَالطَّوْدِ الْعَظِيمِ﴾ adalah satu-satunya kata di mana ra\' sukun sesudah kasrah berada sebelum huruf isti\'la\' yang **berkasrah**. Karena qaf berkasrah, kekuatan isti\'la\'-nya melemah, sehingga ada **dua wajah**: tafkhim dan tarqiq. Al-Anshari menjelaskan bahwa kata lain seperti فِرْقَةٍ dan قِرْطَاسٍ tidak diperselisihkan karena huruf isti\'la\'-nya tidak berkasrah.\n\nKemudian penazham memerintahkan untuk **menyembunyikan takrir** ra\', terutama ketika bertasydid. Al-Anshari menukil: "Qari\' wajib menyembunyikan takrir ra\'; bila menampakkannya, ia telah menjadikan satu huruf bertasydid menjadi beberapa huruf."',
 nukilan:[{ar:'«وَأَخْفِ تَكْرِيرًا» لِلرَّاءِ «إِذَا تُشَدَّدُ». قَالَ ... : يَجِبُ عَلَى الْقَارِئِ إِخْفَاءُ تَكْرِيرِ الرَّاءِ، فَمَتَى أَظْهَرَهُ فَقَدْ جَعَلَ مِنَ الْحَرْفِ الْمُشَدَّدِ حُرُوفًا',id:'"Dan sembunyikanlah takrir" ra\' "bila ia bertasydid". Qari\' wajib menyembunyikan takrir ra\'; bila ia menampakkannya, berarti ia telah menjadikan satu huruf bertasydid menjadi beberapa huruf.',...DQ(123)}],
 tahqiq:'**Saat waqaf** pada فِرْقٍ, muhaqqiq menyatakan tafkhim wajib (satu wajah), karena kasrah qaf hilang. **Saat washal**, bagi Hafsh thariq asy-Syathibiyyah ada dua wajah; tarqiq disebut lebih diutamakan oleh sebagian ulama tahrir.',
 contoh:[{ayat:'فَكَانَ كُلُّ فِرْقٍ كَالطَّوْدِ الْعَظِيمِ',hl:'فِرْقٍ',surah:'QS. Asy-Syu\'ara\': 63',ket:'Dua wajah saat washal.'}],
 lahn:'Ra\' bertasydid dibaca bergetar berulang: الرَّحْمَنِ → "arrrrahman". Ujung lidah cukup menyentuh langit-langit dengan padat, tanpa getar berulang.',
 mindmap:MM('Bait 43',['فِرْقٍ',['Qaf berkasrah','Washal: 2 wajah','Waqaf: tafkhim']],['Takrir',['Disembunyikan','Terutama bertasydid','Satu huruf ≠ beberapa huruf']]),
 syaikh:SYJ(8,[{t:'Khilaf فِرْقٍ berbasis thariq',k:'Perbedaan wajah pada **فِرْقٍ** bukan sekadar khilaf kaidah umum, melainkan khilaf thariq periwayatan. Thariq asy-Syathibiyyah membolehkan dua wajah (tarqiq didahulukan). Bila membaca thariq qashr munfashil melalui ath-Thayyibah, setiap jalurnya mewajibkan satu wajah sesuai kitab induknya.'}])
});

BAB({id:'lamat',title:'Lam & Hukum-Hukum Lain',ar:'بَابُ اللَّامَاتِ وَأَحْكَامٍ مُتَفَرِّقَةٍ',from:44,to:49,
 mindmap:MM('Lam & lain-lain',['Lam jalalah',['Tebal setelah fathah/dhammah','Tipis setelah kasrah']],['Huruf isti\'la\'',['Tebal; ithbaq lebih kuat']],['Ithbaq',['أَحَطتُ، بَسَطتَ','نَخْلُقْكُمْ: khilaf']],['Sukun murni',['جَعَلْنَا، أَنْعَمْتَ…']],['Infitah',['مَحْذُورًا ≠ مَحْظُورًا']],['Syiddah',['ك ت']])});

B({n:44,judul:'Lam lafzhul jalalah',
 s1:'وَفَخِّمِ اللَّامَ مِنِ اسْمِ (اللَّهِ)',s2:'عَنْ فَتْحٍ اوْ ضَمٍّ كَـ(عَبْدُ اللَّهِ)',
 terjemah:'Tebalkanlah lam pada nama "Allah" sesudah fathah atau dhammah, seperti عَبْدُ اللَّهِ.',
 mufradat:[['فَخِّمِ','tebalkanlah',''],['اسْمِ اللَّهِ','lafzhul jalalah','termasuk اللَّهُمَّ'],['عَنْ','sesudah','bermakna بَعْدَ'],['عَبْدُ اللَّهِ','hamba Allah','dal boleh fathah atau dhammah']],
 syarah:'Lam pada **lafzhul jalalah** (termasuk bila ditambah mim: اللَّهُمَّ) **ditebalkan** bila sebelumnya **fathah** atau **dhammah**, sebagai bentuk pengagungan dan karena sesuai dengan kedua harakat itu: قَالَ اللَّهُ، رُسُلُ اللَّهِ، وَإِذْ قَالُوا اللَّهُمَّ.\n\nBila sebelumnya **kasrah**, baik asli maupun \'aridh, lam **ditipiskan**: بِسْمِ اللَّهِ، قُلِ اللَّهُمَّ.\n\nAl-Anshari menyebut contoh **عَبْدُ اللَّهِ** boleh dibaca dengan dal fathah atau dhammah dalam nazham, karena keduanya menghasilkan tafkhim.',
 nukilan:[{ar:'«وَفَخِّمِ اللَّامَ مِنِ اسْمِ اللَّهِ» وَإِنْ زِيدَ عَلَيْهِ مِيمٌ ... «عَنْ» أَيْ: بَعْدَ «فَتْحٍ أَوْ ضَمٍّ كَعَبْدُ اللَّهِ» بِفَتْحِ الدَّالِ وَضَمِّهَا',id:'"Tebalkanlah lam pada nama Allah", meskipun ditambah mim (اللَّهُمَّ), "sesudah" fathah atau dhammah, "seperti عَبْدُ اللَّهِ", dengan dal fathah atau dhammah.',...DQ(124)}],
 tahqiq:'Bila sebelumnya **sukun** yang didahului fathah atau dhammah, lam tetap tebal: ﴿وَإِذْ قَالُوا اللَّهُمَّ﴾ (wau sukun didahului dhammah). Saat **ibtida\'** dengan lafzhul jalalah, hamzah washal berfathah, sehingga lam tebal.',
 contoh:[{ayat:'قُلْ هُوَ اللَّهُ أَحَدٌ',hl:'اللَّهُ',surah:'QS. Al-Ikhlas: 1',ket:'Sesudah dhammah: tebal.'},{ayat:'بِسْمِ اللَّهِ الرَّحْمَنِ الرَّحِيمِ',hl:'بِسْمِ اللَّهِ',surah:'QS. Al-Fatihah: 1',ket:'Sesudah kasrah: tipis.'}],
 mindmap:MM('Bait 44',['Tafkhim',['Setelah fathah','Setelah dhammah','Ibtida\'']],['Tarqiq',['Setelah kasrah asli/\'aridh']],['Termasuk','اللَّهُمَّ'])
});

B({n:45,judul:'Tafkhim huruf isti\'la\'',
 s1:'وَحَرْفَ الِاسْتِعْلَاءِ فَخِّمْ، وَاخْصُصَا',s2:'الِاطْبَاقَ أَقْوَى نَحْوُ: (قَالَ) وَ(الْعَصَا)',
 terjemah:'Tebalkanlah huruf isti\'la\', dan khususkanlah huruf ithbaq sebagai yang lebih kuat (tebalnya), seperti قَالَ dan الْعَصَا.',
 mufradat:[['حَرْفَ الِاسْتِعْلَاءِ','huruf isti\'la\'','خُصَّ ضَغْطٍ قِظْ'],['اخْصُصَا','khususkanlah','alif: pengganti nun taukid'],['الِاطْبَاقَ','huruf ithbaq','ص ض ط ظ; dibaca dengan naql'],['قَالَ، الْعَصَا','contoh','qaf non-ithbaq; shad ithbaq']],
 syarah:'Semua **huruf isti\'la\'** ditebalkan dalam semua keadaan. Namun huruf **ithbaq** (ص ض ط ظ) **lebih tebal** daripada huruf isti\'la\' lainnya (ق غ خ), karena menggabungkan isti\'la\' dan ithbaq.\n\nContoh: **قَالَ** (qaf, isti\'la\' tanpa ithbaq) dan **الْعَصَا** (shad, isti\'la\' dengan ithbaq).\n\nMuhaqqiq merinci **lima martabat tafkhim**: (1) berfathah dan sesudahnya alif (قَالَ), (2) berfathah tanpa alif (قَتَلَ), (3) berdhammah (قُتِلَ), (4) sukun (يَقْطَعُونَ), (5) berkasrah (قِتَالٌ).',
 nukilan:[{ar:'«وَاخْصُصَا» أَنْتَ «الْإِطْبَاقَ» بِنَقْلِ حَرَكَةِ الْهَمْزَةِ إِلَى اللَّامِ وَالِاكْتِفَاءِ بِهَا عَنْ هَمْزَةِ الْوَصْلِ، يَعْنِي: وَاخْصُصِ الْحُرُوفَ الْمُطْبَقَةَ مِنْ بَيْنِ سَائِرِ حُرُوفِ الِاسْتِعْلَاءِ بِكَوْنِهَا «أَقْوَى» تَفْخِيمًا',id:'"Dan khususkanlah" huruf "ithbaq" (dibaca dengan naql harakat hamzah ke lam, sehingga tidak perlu hamzah washal), yaitu khususkan huruf-huruf muthbaq dari antara huruf isti\'la\' lainnya sebagai yang lebih kuat tebalnya.',...DQ(126)}],
 tahqiq:'Sebagian ulama (seperti al-Mutawalli) membuat tiga martabat: fathah, dhammah, kasrah, dengan sukun mengikuti harakat sebelumnya. Kedua pembagian dipakai dalam pengajaran.',
 contoh:[{ayat:'قَالَ',hl:'قَالَ',surah:'(mis. QS. Al-Baqarah: 30)',ket:'Isti\'la\' tanpa ithbaq + alif: tebal.'},{ayat:'فَأَلْقَى عَصَاهُ',hl:'عَصَاهُ',surah:'QS. Al-A\'raf: 107',ket:'Shad: isti\'la\' + ithbaq, lebih tebal.'}],
 mindmap:MM('Bait 45',['Isti\'la\'',['Selalu tebal']],['Ithbaq lebih tebal',['ص ض ط ظ']],['Martabat',['Fathah + alif','Fathah','Dhammah','Sukun','Kasrah']])
});

B({n:46,judul:'Menjaga ithbaq; khilaf نَخْلُقْكُمْ',
 s1:'وَبَيِّنِ الْإِطْبَاقَ مِنْ (أَحَطتُ) مَعْ',s2:'(بَسَطتَ)، وَالْخُلْفُ بِـ(نَخْلُقْكُمْ) وَقَعْ',
 terjemah:'Jelaskanlah ithbaq pada أَحَطتُ beserta بَسَطتَ; dan khilaf terjadi pada نَخْلُقْكُمْ.',
 mufradat:[['بَيِّنِ الْإِطْبَاقَ','tampakkan ithbaq','pada tha\''],['أَحَطتُ','aku mengetahui','QS. An-Naml: 22'],['بَسَطتَ','engkau menjulurkan','QS. Al-Ma\'idah: 28'],['نَخْلُقْكُمْ','Kami menciptakan kalian','QS. Al-Mursalat: 20']],
 syarah:'Pada **أَحَطتُ**, **بَسَطتَ**, dan juga **فَرَّطتُ**, **فَرَّطتُمْ**, tha\' sukun bertemu ta\' (mutajanisain). Tha\' di-idgham-kan ke ta\' tetapi **sifat ithbaq dan isti\'la\'-nya tetap ditampakkan**. Inilah **idgham naqish**: ta\' diucapkan bertasydid, tetapi ketebalan tha\' masih terdengar.\n\nPada **نَخْلُقْكُمْ**, qaf sukun bertemu kaf (mutaqaribain). Terjadi **khilaf**: apakah sifat isti\'la\' qaf disisakan (idgham naqish) atau tidak (idgham kamil). Al-Anshari menyatakan, mengikuti penazham dalam at-Tamhid dan Abu \'Amr ad-Dani, bahwa **idgham kamil lebih utama**.',
 nukilan:[{ar:'«وَالْخُلْفُ بِنَخْلُقْكُمْ وَقَعْ» ... وَعَدَمُ إِبْقَائِهَا أَوْلَى كَمَا قَالَهُ النَّاظِمُ فِي «تَمْهِيدِهِ» تَبَعًا لِأَبِي عَمْرٍو الدَّانِيِّ',id:'"Dan khilaf terjadi pada نَخْلُقْكُمْ" (tentang menyisakan isti\'la\' qaf); tidak menyisakannya lebih utama, sebagaimana dikatakan penazham dalam at-Tamhid, mengikuti Abu \'Amr ad-Dani.',...DQ(128)}],
 tahqiq:'**Bagi Hafsh thariq asy-Syathibiyyah**: نَخْلُقْكُمْ dibaca **idgham kamil**, sehingga terdengar نَخْلُكُّمْ tanpa sisa isti\'la\'.',
 contoh:[{ayat:'أَحَطتُ بِمَا لَمْ تُحِطْ بِهِ',hl:'أَحَطتُ',surah:'QS. An-Naml: 22',ket:'Idgham naqish: ithbaq tha\' ditampakkan.'},{ayat:'أَلَمْ نَخْلُقْكُمْ مِنْ مَاءٍ مَهِينٍ',hl:'نَخْلُقْكُمْ',surah:'QS. Al-Mursalat: 20',ket:'Hafsh/Syathibiyyah: idgham kamil.'}],
 mindmap:MM('Bait 46',['Ithbaq dijaga',['أَحَطتُ','بَسَطتَ','فَرَّطتُ/فَرَّطتُمْ','Idgham naqish']],['نَخْلُقْكُمْ',['Khilaf: sisa isti\'la\'?','Kamil lebih utama','Hafsh Syathibiyyah: kamil']]),
 syaikh:SYJ(8,[{t:'Tahqiq jalur alam nakhluqkum',k:'Riwayat Hafsh jalur asy-Syathibiyyah hanya membaca **idgham kamil** pada ﴿أَلَمْ نَخْلُقْكُمْ﴾. Wajah idgham naqish berasal dari kitab at-Tabshirah (Makki) dan al-Ghayah (Ibnu Mihran), dan tidak boleh dicampurkan ke jalur asy-Syathibiyyah.'},{t:'Idgham naqish yang wajib',k:'Para ulama sepakat ada idgham naqish wajib pada pertemuan tha\' sukun dengan ta\': أَحَطتُ، بَسَطتَ، فَرَّطتُمْ، فَرَّطتُ.'}])
});

B({n:47,judul:'Memurnikan sukun',
 s1:'وَاحْرِصْ عَلَى السُّكُونِ فِي (جَعَلْنَا)',s2:'(أَنْعَمْتَ) وَ(الْمَغْضُوبِ) مَعْ (ضَلَلْنَا)',
 terjemah:'Jagalah sukun pada جَعَلْنَا، أَنْعَمْتَ، الْمَغْضُوبِ, beserta ضَلَلْنَا.',
 mufradat:[['احْرِصْ عَلَى السُّكُونِ','jagalah sukun','jangan diberi harakat atau di-idgham-kan'],['جَعَلْنَا','Kami menjadikan','lam sukun sebelum nun'],['أَنْعَمْتَ','Engkau beri nikmat','nun sukun sebelum \'ain'],['الْمَغْضُوبِ، ضَلَلْنَا','yang dimurkai, kami tersesat','ghain dan lam sukun']],
 syarah:'Penazham memerintahkan untuk **menjaga sukun** yang murni pada huruf-huruf berikut:\n• **جَعَلْنَا** dan **ضَلَلْنَا**: lam sukun sebelum nun. Jangan di-idgham-kan ke nun (karena makhrajnya berdekatan), dan jangan diberi harakat.\n• **أَنْعَمْتَ**: nun sukun sebelum \'ain. Jangan digerakkan dan jangan disamarkan.\n• **الْمَغْضُوبِ**: ghain sukun. Jangan digerakkan atau diberi qalqalah.\n\nAl-Anshari menyebut bahwa memberi harakat pada huruf-huruf ini, sebagaimana dilakukan sebagian qari\' yang lalai, termasuk **lahn yang buruk**.',
 nukilan:[{ar:'«وَاحْرِصْ عَلَى السُّكُونِ» ... فِي «أَنْعَمْتَ» وَ«الْمَغْضُوبِ» «مَعْ» لَامِ «ضَلَلْنَا»',id:'"Dan jagalah sukun" pada nun «أَنْعَمْتَ», ghain «الْمَغْضُوبِ», beserta lam «ضَلَلْنَا».',...DQ(128)}],
 tahqiq:'Huruf yang paling sering bermasalah adalah lam sukun sebelum nun (جَعَلْنَا، أَنْزَلْنَا، أَرْسَلْنَا). Ia **wajib izhar** karena lam fi\'il bertemu nun (lihat Tuhfah bait 29).',
 contoh:[{ayat:'وَجَعَلْنَا اللَّيْلَ لِبَاسًا',hl:'وَجَعَلْنَا',surah:'QS. An-Naba\': 10',ket:'Lam sukun murni, izhar.'},{ayat:'غَيْرِ الْمَغْضُوبِ عَلَيْهِمْ',hl:'الْمَغْضُوبِ',surah:'QS. Al-Fatihah: 7',ket:'Ghain sukun murni.'}],
 lahn:'Lahn: جَعَلْنَا dibaca جَعَنَّا (idgham), atau أَنْعَمْتَ dibaca أَنَعَمْتَ (nun diberi harakat).',
 mindmap:MM('Bait 47',['Sukun murni',['جَعَلْنَا','أَنْعَمْتَ','الْمَغْضُوبِ','ضَلَلْنَا']],['Jangan',['Diberi harakat','Di-idgham-kan']])
});

B({n:48,judul:'Memurnikan infitah',
 s1:'وَخَلِّصِ انْفِتَاحَ (مَحْذُورًا) (عَسَى)',s2:'خَوْفَ اشْتِبَاهِهِ بِـ(مَحْظُورًا) (عَصَى)',
 terjemah:'Murnikanlah infitah pada مَحْذُورًا dan عَسَى, karena dikhawatirkan tercampur dengan مَحْظُورًا dan عَصَى.',
 mufradat:[['خَلِّصِ','murnikan',''],['مَحْذُورًا','yang ditakuti','QS. Al-Isra\': 57; dzal'],['عَسَى','semoga','sin'],['مَحْظُورًا، عَصَى','terhalang, durhaka','zha\' dan shad']],
 syarah:'**مَحْذُورًا** (dengan dzal, ﴿إِنَّ عَذَابَ رَبِّكَ كَانَ مَحْذُورًا﴾) harus dijaga infitah-nya agar tidak terdengar seperti **مَحْظُورًا** (dengan zha\', ﴿وَمَا كَانَ عَطَاءُ رَبِّكَ مَحْظُورًا﴾). Demikian pula **عَسَى** (sin) agar tidak terdengar seperti **عَصَى** (shad).\n\nAl-Anshari menjelaskan: dzal dan zha\' satu makhraj, sin dan shad satu makhraj. Yang membedakan keduanya hanyalah **sifat**: dzal dan sin munfatih, sedangkan zha\' dan shad muthbaq. Maka qari\' harus memurnikan masing-masing dengan membuka mulut (infitah) atau merapatkannya (ithbaq). Demikian pula setiap dua huruf yang sama makhraj tetapi berbeda sifat.',
 nukilan:[{ar:'فَلَا يَتَمَيَّزُ كُلُّ وَاحِدٍ إِلَّا بِتَمْيِيزِ الصِّفَةِ ... فَيَنْبَغِي أَنْ يُخَلِّصَ كُلَّ وَاحِدٍ مِنَ الْآخَرِ بِانْفِتَاحِ الْفَمِ وَانْطِبَاقِهِ، وَكَذَا كُلُّ حَرْفٍ مَعَ آخَرَ مُتَّحِدَيِ الْمَخْرَجِ مُخْتَلِفَيِ الصِّفَةِ',id:'Masing-masing tidak dapat dibedakan kecuali dengan membedakan sifatnya. Maka hendaklah qari\' memurnikan yang satu dari yang lain dengan terbuka atau tertutupnya mulut; demikian pula setiap dua huruf yang sama makhrajnya tetapi berbeda sifatnya.',...DQ(130)}],
 tahqiq:'Kaidah ini sangat penting bagi penutur non-Arab: **perbedaan makna** antara مَحْذُور (ditakuti) dan مَحْظُور (terhalang), عَسَى (semoga) dan عَصَى (durhaka), sepenuhnya bergantung pada sifat huruf.',
 contoh:[{ayat:'إِنَّ عَذَابَ رَبِّكَ كَانَ مَحْذُورًا',hl:'مَحْذُورًا',surah:'QS. Al-Isra\': 57',ket:'Dzal: infitah.'},{ayat:'وَمَا كَانَ عَطَاءُ رَبِّكَ مَحْظُورًا',hl:'مَحْظُورًا',surah:'QS. Al-Isra\': 20',ket:'Zha\': ithbaq.'}],
 mindmap:MM('Bait 48',['Infitah dijaga',['مَحْذُورًا (ذ)','عَسَى (س)']],['Agar tidak menjadi',['مَحْظُورًا (ظ)','عَصَى (ص)']],['Kaidah',['Satu makhraj, beda sifat','Bedakan dengan sifat']])
});

B({n:49,judul:'Menjaga syiddah kaf dan ta\'',
 s1:'وَرَاعِ شِدَّةً بِكَافٍ وَبِتَا',s2:'كَـ(شِرْكِكُمْ) وَ(تَتَوَفَّى) (فِتْنَةَ)',
 terjemah:'Perhatikan syiddah pada kaf dan ta\', seperti شِرْكِكُمْ, تَتَوَفَّى, dan فِتْنَةَ.',
 mufradat:[['رَاعِ','perhatikan',''],['شِرْكِكُمْ','kesyirikan kalian','dua kaf berturut-turut'],['تَتَوَفَّى','mewafatkan','dua ta\' berturut-turut'],['فِتْنَةَ','fitnah','ta\' sebelum nun']],
 syarah:'Kaf dan ta\' adalah huruf **syadid** sekaligus **mahmus**. Ketika diucapkan, kadang syiddah-nya melemah, terutama bila hurufnya **berulang** (شِرْكِكُمْ، تَتَوَفَّاهُمُ) atau **sukun** di antara huruf lain (فِتْنَةً). Akibatnya suara mengalir seperti rakhawah, bahkan seperti huruf lain.\n\nMaka qari\' harus **menjaga syiddah** keduanya: suara tertahan sebentar, lalu dilepas dengan sedikit hams (desah napas) tanpa berlebihan.',
 nukilan:[{ar:'«وَرَاعِ شِدَّةً بِكَافٍ وَبِتَا» ... «كَشِرْكِكُمْ» وَ«تَتَوَفَّى» وَ«فِتْنَةَ»',id:'"Dan perhatikan syiddah pada kaf dan ta\'", seperti شِرْكِكُمْ, تَتَوَفَّى, dan فِتْنَةَ.',...DQ(130)}],
 tahqiq:'Penulisan **تَتَوَفَّى** dan **فِتْنَةَ** di akhir bait mengikuti kebutuhan wazan dan qafiyah (فِتْنَةَ dibaca tanpa tanwin).',
 contoh:[{ayat:'وَيَوْمَ الْقِيَامَةِ يَكْفُرُونَ بِشِرْكِكُمْ',hl:'بِشِرْكِكُمْ',surah:'QS. Fathir: 14',ket:'Dua kaf: jaga syiddah masing-masing.'},{ayat:'الَّذِينَ تَتَوَفَّاهُمُ الْمَلَائِكَةُ',hl:'تَتَوَفَّاهُمُ',surah:'QS. An-Nahl: 28',ket:'Dua ta\': jaga syiddah.'}],
 mindmap:MM('Bait 49',['Kaf & ta\'',['Syiddah + hams']],['Contoh',['شِرْكِكُمْ','تَتَوَفَّى','فِتْنَة']],['Bahaya',['Melemah jadi rakhawah']])
});

BAB({id:'idgham',title:'Idgham Mitslain & Mutajanisain',ar:'بَابُ إِدْغَامِ الْمُتَمَاثِلَيْنِ وَالْمُتَجَانِسَيْنِ',from:50,to:51,
 mindmap:MM('Idgham',['Wajib',['Mitslain sukun','Mutajanisain sukun','قُلْ رَبِّ، بَلْ لَا']],['Izhar',['Huruf mad: فِي يَوْمِ، قَالُوا وَهُمْ','Lam fi\'il + nun: قُلْ نَعَمْ','Halq: سَبِّحْهُ','لَا تُزِغْ قُلُوبَ','فَالْتَقَمَ']])});

B({n:50,judul:'Wajib idgham mitslain dan mutajanisain',
 s1:'وَأَوَّلَيْ مِثْلٍ وَجِنْسٍ إِنْ سَكَنْ',s2:'أَدْغِمْ كَـ(قُلْ رَبِّ) وَ(بَلْ لَا)، وَأَبِنْ',
 terjemah:'Huruf pertama dari dua huruf yang sama (mitslain) dan sejenis (mutajanisain), bila sukun, idghamkanlah, seperti قُلْ رَبِّ dan بَلْ لَا; dan tampakkanlah …',
 mufradat:[['أَوَّلَيْ','huruf pertama dari keduanya','mutsanna (dual): مِثْل dan جِنْس'],['مِثْلٍ','mitslain','sama makhraj & sifat'],['جِنْسٍ','mutajanisain','sama makhraj, beda sifat'],['أَبِنْ','tampakkanlah','izhar (bait 51)']],
 syarah:'Bila huruf pertama dari **mitslain** atau **mutajanisain** sukun (meskipun sukunnya \'aridh), ia **wajib di-idgham-kan** ke huruf kedua.\n\nAl-Anshari: idgham secara bahasa berarti memasukkan sesuatu ke dalam sesuatu (أَدْغَمْتُ اللِّجَامَ فِي فَمِ الْفَرَسِ). Secara istilah: menyambungkan huruf sukun dengan huruf berharakat sehingga keduanya menjadi satu huruf bertasydid.\n\nContoh penazham:\n• **قُلْ رَبِّ**: lam dan ra\'. Menurut al-Farra\' keduanya mutajanisain (satu makhraj); menurut jumhur keduanya mutaqaribain.\n• **بَلْ لَا**: dua lam (mitslain).\n\nKemudian penazham mulai menyebut pengecualian (أَبِنْ = izhar-kanlah) pada bait berikutnya.',
 nukilan:[{ar:'فَالْمُتَمَاثِلَانِ وَالْمُتَجَانِسَانِ الْخَالِيَانِ عَمَّا يَأْتِي إِذَا سَكَنَ الْأَوَّلُ مِنْهُمَا أُدْغِمَ فِي الثَّانِي «كَقُلْ رَبِّ» مِثَالٌ لِلْمُتَجَانِسَيْنِ عَلَى رَأْيِ الْفَرَّاءِ، وَ﴿بَلْ لَا يَخَافُونَ﴾ مِثَالٌ لِلْمُتَمَاثِلَيْنِ',id:'Mitslain dan mutajanisain yang bebas dari pengecualian berikut, bila huruf pertamanya sukun, di-idgham-kan ke huruf kedua. «قُلْ رَبِّ» adalah contoh mutajanisain menurut pendapat al-Farra\', dan ﴿بَلْ لَا يَخَافُونَ﴾ contoh mitslain.',...DQ(134)}],
 tahqiq:'**Perbedaan naskah**: al-Ihkam (hlm. 68) menetapkan **وَأَوَّلَيْ** (dual: huruf pertama dari mitslain dan mutajanisain). Syaikh Abdul Hamid membacanya «وَأَوَّلَ» (tunggal) dan menilainya lebih sesuai \'arudh. Keduanya bermakna sama.\n\nIdgham **mutaqaribain** (seperti قُلْ رَبِّ menurut jumhur) juga wajib bagi Hafsh pada lam dan ra\'.',
 contoh:[{ayat:'وَقُلْ رَبِّ ارْحَمْهُمَا',hl:'وَقُلْ رَبِّ',surah:'QS. Al-Isra\': 24',ket:'Lam ke ra\': idgham.'},{ayat:'بَلْ لَا يَخَافُونَ الْآخِرَةَ',hl:'بَلْ لَا',surah:'QS. Al-Muddatstsir: 53',ket:'Mitslain: idgham.'}],
 mindmap:MM('Bait 50',['Syarat',['Huruf pertama sukun','Mitslain / mutajanisain']],['Hukum','Wajib idgham'],['Contoh',['قُلْ رَبِّ','بَلْ لَا']],['Naskah',['أَوَّلَيْ (al-Ihkam)','أَوَّلَ (transkrip)']]),
 syaikh:SYJ(8,[{t:'Koreksi redaksi bait',k:'Syaikh mengoreksi bahwa redaksi yang lebih tepat menurut kaidah \'arudh adalah «وَأَوَّلَ مِثْلٍ وَجِنْسٍ إِنْ سَكَنْ».',v:'al-Ihkam (hlm. 68) menulis «وَأَوَّلَيْ» (bentuk dual). Makna keduanya sama.'}])
});

B({n:51,judul:'Pengecualian: wajib izhar',
 s1:'(فِي يَوْمِ) مَعْ (قَالُوا وَهُمْ) وَ(قُلْ نَعَمْ)',s2:'(سَبِّحْهُ) (لَا تُزِغْ قُلُوبَ) (فَالْتَقَمْ)',
 terjemah:'… pada فِي يَوْمٍ beserta قَالُوا وَهُمْ, قُلْ نَعَمْ, سَبِّحْهُ, لَا تُزِغْ قُلُوبَنَا, dan فَالْتَقَمَهُ.',
 mufradat:[['فِي يَوْمِ، قَالُوا وَهُمْ','huruf mad bertemu sejenisnya','izhar'],['قُلْ نَعَمْ','lam fi\'il + nun','izhar'],['سَبِّحْهُ','ha\' sebelum ha\'','izhar huruf halq'],['لَا تُزِغْ قُلُوبَ','ghain sebelum qaf','izhar'],['فَالْتَقَمْ','lam sebelum ta\'','izhar']],
 syarah:'Inilah tempat-tempat yang **wajib izhar** meski tampak memenuhi syarat idgham:\n• **فِي يَوْمٍ** dan **قَالُوا وَهُمْ**: huruf pertama adalah **huruf mad**. Bila di-idgham-kan, sifat mad-nya hilang. Maka wajib izhar.\n• **قُلْ نَعَمْ**: lam dan nun (mutaqaribain). Izhar.\n• **سَبِّحْهُ**: ha\' sukun sebelum ha\'. Izhar karena ha\' huruf halq yang lemah.\n• **لَا تُزِغْ قُلُوبَنَا**: ghain sebelum qaf (mutaqaribain). Izhar.\n• **فَالْتَقَمَهُ**: lam sebelum ta\'. Izhar.\n\nAl-Anshari menjelaskan setiap \'illat-nya.',
 nukilan:[{ar:'«وَأَبِنْ» أَيْ: أَظْهِرِ الْمِثْلَيْنِ ... «فِي يَوْمٍ» «مَعْ قَالُوا وَهُمْ» ... لِئَلَّا يَذْهَبَ الْمَدُّ بِالْإِدْغَامِ',id:'"Dan tampakkanlah", yaitu izhar-kan mitslain pada «فِي يَوْمٍ» beserta «قَالُوا وَهُمْ», agar mad tidak hilang karena idgham.',...DQ(134)}],
 tahqiq:'**Bagi Hafsh**: ﴿مَالِيَهْ ۝ هَلَكَ﴾ (al-Haqqah) dibaca dengan **saktah** pada ha\' مَالِيَهْ (wajah yang didahulukan), sehingga tidak di-idgham-kan; wajah idgham juga sah dari thariq asy-Syathibiyyah.',
 contoh:[{ayat:'فِي يَوْمٍ كَانَ مِقْدَارُهُ',hl:'فِي يَوْمٍ',surah:'QS. Al-Ma\'arij: 4',ket:'Ya\' mad + ya\': izhar.'},{ayat:'فَالْتَقَمَهُ الْحُوتُ',hl:'فَالْتَقَمَهُ',surah:'QS. Ash-Shaffat: 142',ket:'Lam + ta\': izhar.'},{ayat:'رَبَّنَا لَا تُزِغْ قُلُوبَنَا',hl:'لَا تُزِغْ قُلُوبَنَا',surah:'QS. Ali \'Imran: 8',ket:'Ghain + qaf: izhar.'}],
 mindmap:MM('Bait 51',['Huruf mad',['فِي يَوْمٍ','قَالُوا وَهُمْ']],['Mutaqaribain izhar',['قُلْ نَعَمْ','لَا تُزِغْ قُلُوبَ','فَالْتَقَمَ']],['Halq',['سَبِّحْهُ']])
});

BAB({id:'dhad',title:'Dhad & Zha\'',ar:'بَابُ الضَّادِ وَالظَّاءِ',from:52,to:59,
 mindmap:MM('Dhad & zha\'',['Pembeda',['Istithalah','Makhraj']],['Daftar zha\'',['Bait 53–59','Selebihnya dhad']],['Pengecualian',['عِضِينَ','وَيْلٌ، هَلْ أَتَى، نَاضِرَة','الرَّعْد، هُود (غَيْض)','الْحَضّ']],['Khilaf','ضَنِينٍ'])});

B({n:52,judul:'Membedakan dhad dan zha\'',
 s1:'وَالضَّادَ بِاسْتِطَالَةٍ وَمَخْرَجِ',s2:'مَيِّزْ مِنَ الظَّاءِ، وَكُلُّهَا تَجِي',
 terjemah:'Bedakanlah dhad dari zha\' dengan istithalah dan makhraj; dan semua (zha\') datang …',
 mufradat:[['اسْتِطَالَة','memanjang','sifat khas dhad'],['مَخْرَج','makhraj','dhad: tepi lidah; zha\': ujung lidah'],['مَيِّزْ','bedakanlah',''],['كُلُّهَا تَجِي','semuanya datang','semua zha\' dalam Al-Qur\'an, pada bait berikut']],
 syarah:'Dhad dan zha\' **sama dalam banyak sifat** (jahr, rakhawah, isti\'la\', ithbaq, ishmat). Keduanya dibedakan oleh:\n1. **Istithalah**: hanya dhad yang memanjang di sepanjang tepi lidah.\n2. **Makhraj**: dhad dari **tepi lidah** bersama geraham; zha\' dari **ujung lidah** bersama ujung gigi seri atas.\n\nKarena keduanya sering tertukar, penazham **mendaftar semua kata yang ditulis dengan zha\'** dalam Al-Qur\'an pada bait 53–59. Kata selain itu ditulis dengan dhad.\n\nMuhaqqiq mencatat: dalam bab ini al-Anshari keliru menghitung jumlah sebagian kata, dan muhaqqiq telah mengoreksinya dengan merujuk kitab lain.',
 nukilan:[{ar:'«وَالضَّادَ بِاسْتِطَالَةٍ وَمَخْرَجٍ مَيِّزْ» أَيْ: مَيِّزْهَا بِهِمَا «مِنَ الظَّاءِ وَكُلُّهَا» أَيِ: الظَّاءَاتُ الَّتِي فِي الْقُرْآنِ «تَجِي» فِي سَبْعَةِ أَبْيَاتٍ',id:'"Bedakanlah dhad dengan istithalah dan makhraj" dari zha\'. "Dan semuanya", yaitu semua zha\' dalam Al-Qur\'an, "datang" dalam tujuh bait (berikut).',...DQ(138)}],
 tahqiq:'Kata dengan zha\' dalam Al-Qur\'an terhimpun dalam sekitar **31 akar kata**. Hafalan bait-bait ini sangat membantu ketika menulis atau memeriksa mushaf, dan untuk memastikan pengucapan yang benar.',
 contoh:[],
 mindmap:MM('Bait 52',['Pembeda',['Istithalah (dhad)','Makhraj']],['Sama',['Jahr, rakhawah','Isti\'la\', ithbaq']],['Daftar zha\'',['7 bait berikut']]),
 syaikh:SYJ(8,[{t:'Filosofi inventarisasi',k:'Ibnul Jazari menginventarisasi seluruh kosakata zha\' dalam Al-Qur\'an (sekitar 31 bentuk kata). Kaidahnya: kata di luar daftar yang mengandung fonem tebal semacam itu dipastikan ditulis dengan **dhad**.'}])
});

B({n:53,judul:'Daftar zha\' (1)',
 s1:'فِي: (الظَّعْنِ) (ظِلٍّ) (الظُّهْرِ) (عُظْمِ) (الْحِفْظِ)',s2:'(أَيْقِظْ) وَ(أَنْظِرْ) (عَظْمِ) (ظَهْرِ) (اللَّفْظِ)',
 terjemah:'(Zha\' ada) pada: الظَّعْن، ظِلّ، الظُّهْر، عُظْم، الْحِفْظ، أَيْقِظْ، أَنْظِرْ، عَظْم، ظَهْر، اللَّفْظ.',
 mufradat:[['الظَّعْنِ','perjalanan','hanya يَوْمَ ظَعْنِكُمْ (An-Nahl: 80)'],['الظُّهْرِ','waktu zhuhur','تُظْهِرُونَ، الظَّهِيرَة'],['عُظْمِ','keagungan','عَظِيم dan turunannya'],['أَيْقِظْ','sadar','أَيْقَاظًا (Al-Kahfi: 18)'],['أَنْظِرْ','menangguhkan','أَنْظِرْنِي، مُنْظَرِينَ']],
 syarah:'Kata-kata dengan zha\' pada bait ini:\n• **الظَّعْن** (berpindah): hanya ﴿يَوْمَ ظَعْنِكُمْ﴾ (An-Nahl: 80).\n• **ظِلّ** (naungan) dan turunannya: ظِلَال، ظُلَّة، ظَلِيل.\n• **الظُّهْر** (waktu zhuhur): ﴿وَحِينَ تُظْهِرُونَ﴾، ﴿مِنَ الظَّهِيرَةِ﴾.\n• **عُظْم** (keagungan): عَظِيم dan semua turunannya.\n• **الْحِفْظ** (penjagaan): حَافِظ، حَفِيظ، مَحْفُوظ.\n• **أَيْقِظْ**: ﴿وَتَحْسَبُهُمْ أَيْقَاظًا﴾.\n• **أَنْظِرْ** (menangguhkan): أَنْظِرْنِي، مُنْظَرِينَ.\n• **عَظْم** (tulang): عِظَام.\n• **ظَهْر** (punggung): ظُهُور، ظَاهِر dalam makna punggung.\n• **اللَّفْظ**: ﴿مَا يَلْفِظُ مِنْ قَوْلٍ﴾.',
 nukilan:[{ar:'«فِي الظَّعْنِ» وَلَمْ يَأْتِ مِنْهُ فِي الْقُرْآنِ إِلَّا قَوْلُهُ تَعَالَى فِي سُورَةِ النَّحْلِ: ﴿يَوْمَ ظَعْنِكُمْ﴾',id:'«فِي الظَّعْنِ»: dari kata ini tidak ada dalam Al-Qur\'an kecuali firman Allah dalam surah An-Nahl: ﴿يَوْمَ ظَعْنِكُمْ﴾.',...DQ(139)}],
 tahqiq:'Perhatikan perbedaan dengan kata dhad yang mirip: **أَنْظِرْ** (tangguhkan, dengan zha\') dan **نَاضِرَة** (berseri, dengan dhad).',
 contoh:[{ayat:'وَهُوَ الْعَلِيُّ الْعَظِيمُ',hl:'الْعَظِيمُ',surah:'QS. Al-Baqarah: 255',ket:'عَظِيم: zha\'.'},{ayat:'مَا يَلْفِظُ مِنْ قَوْلٍ',hl:'يَلْفِظُ',surah:'QS. Qaf: 18',ket:'لَفْظ: zha\'.'}],
 mindmap:MM('Bait 53',['ظَعْن','ظِلّ','ظُهْر (waktu)','عُظْم','حِفْظ','أَيْقِظْ','أَنْظِرْ','عَظْم (tulang)','ظَهْر (punggung)','لَفْظ'])
});

B({n:54,judul:'Daftar zha\' (2)',
 s1:'(ظَاهِرْ) (لَظَى) (شُوَاظُ) (كَظْمِ) (ظَلَمَا)',s2:'(اغْلُظْ) (ظَلَامِ) (ظُفُرٍ) (انْتَظِرْ) (ظَمَا)',
 terjemah:'(Juga) ظَاهِر، لَظَى، شُوَاظ، كَظْم، ظُلْم، اغْلُظْ، ظَلَام، ظُفُر، انْتَظِرْ، ظَمَأ.',
 mufradat:[['ظَاهِرْ','yang tampak / menolong','ظَاهِر، ظَهِير'],['لَظَى','api yang bergejolak','Al-Ma\'arij: 15; Al-Lail: 14'],['شُوَاظُ','nyala api','Ar-Rahman: 35'],['كَظْمِ','menahan (amarah)','الْكَاظِمِينَ'],['ظُفُرٍ','kuku','Al-An\'am: 146']],
 syarah:'Lanjutan daftar zha\':\n• **ظَاهِر** (lawan batin) dan **ظَهِير** (penolong): al-Anshari menyebut enam tempat untuk makna "tampak" dan delapan tempat untuk makna "menolong".\n• **لَظَى**: ﴿كَلَّا إِنَّهَا لَظَى﴾، ﴿نَارًا تَلَظَّى﴾.\n• **شُوَاظ**: ﴿شُوَاظٌ مِنْ نَارٍ﴾.\n• **كَظْم**: الْكَاظِمِينَ، كَظِيم، مَكْظُوم.\n• **ظُلْم** dan turunannya, yang sangat banyak.\n• **اغْلُظْ**: غِلْظَة، غَلِيظ.\n• **ظَلَام** (gelap): ظُلُمَات، مُظْلِمُونَ.\n• **ظُفُر**: ﴿كُلَّ ذِي ظُفُرٍ﴾.\n• **انْتَظِرْ**: نَظَرَ dalam makna menunggu.\n• **ظَمَأ** (haus): ﴿لَا يُصِيبُهُمْ ظَمَأٌ﴾، ﴿لَا تَظْمَأُ﴾.',
 nukilan:[{ar:'«ظَاهِرْ» ضِدُّ الْبَاطِنِ، وَقَعَ مِنْهُ فِي الْقُرْآنِ سِتَّةُ مَوَاضِعَ ... وَبِمَعْنَى الْإِعَانَةِ وَقَعَ مِنْهُ فِي الْقُرْآنِ ثَمَانِيَةُ مَوَاضِعَ',id:'«ظَاهِر», lawan batin, terdapat di enam tempat dalam Al-Qur\'an; dan dalam makna menolong terdapat di delapan tempat.',...DQ(142)}],
 tahqiq:'**Perhatikan**: **ضَلَّ** (sesat, dhad) berbeda dengan **ظَلَّ** (terus-menerus, zha\'), dan **ضَلَالٌ** (kesesatan) berbeda dengan **ظِلَالٌ** (naungan).',
 contoh:[{ayat:'كَلَّا إِنَّهَا لَظَى',hl:'لَظَى',surah:'QS. Al-Ma\'arij: 15',ket:'Zha\'.'},{ayat:'وَالْكَاظِمِينَ الْغَيْظَ',hl:'وَالْكَاظِمِينَ الْغَيْظَ',surah:'QS. Ali \'Imran: 134',ket:'كَظْم dan غَيْظ: zha\'.'}],
 mindmap:MM('Bait 54',['ظَاهِر / ظَهِير','لَظَى','شُوَاظ','كَظْم','ظُلْم','غِلْظَة','ظَلَام','ظُفُر','انْتِظَار','ظَمَأ'])
});

B({n:55,judul:'Daftar zha\' (3)',
 s1:'(أَظْفَرَ) (ظَنًّا) كَيْفَ جَا، وَ(عِظْ) سِوَى','s2':'«عِضِينَ»، (ظَلَّ) النَّحْلِ زُخْرُفٍ سَوَا',
 terjemah:'(Juga) أَظْفَرَ dan ظَنّ bagaimanapun bentuknya, dan وَعْظ kecuali عِضِينَ; serta ظَلَّ di An-Nahl dan Az-Zukhruf sama …',
 mufradat:[['أَظْفَرَ','memenangkan','Al-Fath: 24'],['ظَنًّا كَيْفَ جَا','ظَنّ dalam segala bentuk',''],['عِظْ','nasihat','مَوْعِظَة، يَعِظُ'],['عِضِينَ','terpecah-pecah','Al-Hijr: 91; dengan dhad'],['ظَلَّ','menjadi (terus-menerus)','An-Nahl: 58; Az-Zukhruf: 17']],
 syarah:'Lanjutan daftar:\n• **أَظْفَرَ**: ﴿مِنْ بَعْدِ أَنْ أَظْفَرَكُمْ عَلَيْهِمْ﴾.\n• **ظَنّ** dalam semua bentuknya.\n• **وَعْظ** (nasihat): مَوْعِظَة، يَعِظُكُمْ، وَعَظْتَ, **kecuali عِضِينَ** (﴿جَعَلُوا الْقُرْآنَ عِضِينَ﴾) yang ditulis dengan **dhad**. Al-Anshari: عِضِينَ adalah jamak عِضَة, yaitu "bagian-bagian": mereka memecah-mecah Al-Qur\'an, sebagian mengatakan sihir, sebagian syair, sebagian perdukunan.\n• **ظَلَّ** (bermakna "terus-menerus menjadi"): di An-Nahl (﴿ظَلَّ وَجْهُهُ مُسْوَدًّا﴾) dan Az-Zukhruf dengan lafazh yang sama.',
 nukilan:[{ar:'«سِوَى عِضِينَ» مِنْ قَوْلِهِ تَعَالَى فِي الْحِجْرِ: ﴿الَّذِينَ جَعَلُوا الْقُرْآنَ عِضِينَ﴾ فَإِنَّهُ بِالضَّادِ، وَهُوَ جَمْعُ عِضَةٍ، أَيْ: فِرْقَةٍ',id:'"Kecuali عِضِينَ" dalam firman Allah di surah Al-Hijr ﴿الَّذِينَ جَعَلُوا الْقُرْآنَ عِضِينَ﴾, karena ia ditulis dengan dhad; ia jamak dari عِضَة, yaitu bagian.',...DQ(146)}],
 tahqiq:'Kata **ظَلَّ** di sini adalah fi\'il naqish bermakna "senantiasa/menjadi", berbeda dari **ضَلَّ** (sesat).',
 contoh:[{ayat:'وَإِذَا بُشِّرَ أَحَدُهُمْ بِالْأُنْثَى ظَلَّ وَجْهُهُ مُسْوَدًّا',hl:'ظَلَّ',surah:'QS. An-Nahl: 58',ket:'ظَلَّ: zha\'.'},{ayat:'الَّذِينَ جَعَلُوا الْقُرْآنَ عِضِينَ',hl:'عِضِينَ',surah:'QS. Al-Hijr: 91',ket:'Pengecualian: dhad.'}],
 mindmap:MM('Bait 55','أَظْفَرَ','ظَنّ (semua bentuk)',['وَعْظ',['Kecuali عِضِينَ (dhad)']],['ظَلَّ',['An-Nahl','Az-Zukhruf']])
});

B({n:56,judul:'Daftar zha\' (4): ظَلَّ dan turunannya',
 s1:'وَ(ظَلْتَ) (ظَلْتُمْ)، وَبِرُومٍ (ظَلُّوا)',s2:'كَالْحِجْرِ، (ظَلَّتْ) شُعَرَا (نَظَلُّ)',
 terjemah:'Juga ظَلْتَ، ظَلْتُمْ, dan di Ar-Rum ظَلُّوا sebagaimana di Al-Hijr; ظَلَّتْ di Asy-Syu\'ara\' dan نَظَلُّ.',
 mufradat:[['ظَلْتَ','engkau tetap','Thaha: 97'],['ظَلْتُمْ','kalian menjadi','Al-Waqi\'ah: 65'],['ظَلُّوا','mereka tetap','Ar-Rum: 51; Al-Hijr: 14'],['ظَلَّتْ، نَظَلُّ','tetap, kami tetap','Asy-Syu\'ara\': 4, 71']],
 syarah:'Lanjutan turunan **ظَلَّ** (tetap/senantiasa):\n• **ظَلْتَ**: ﴿الَّذِي ظَلْتَ عَلَيْهِ عَاكِفًا﴾ (Thaha: 97).\n• **ظَلْتُمْ**: ﴿فَظَلْتُمْ تَفَكَّهُونَ﴾ (Al-Waqi\'ah: 65).\n• **ظَلُّوا** di Ar-Rum: ﴿لَظَلُّوا مِنْ بَعْدِهِ يَكْفُرُونَ﴾, dan di Al-Hijr: ﴿فَظَلُّوا فِيهِ يَعْرُجُونَ﴾.\n• **ظَلَّتْ** di Asy-Syu\'ara\': ﴿فَظَلَّتْ أَعْنَاقُهُمْ﴾, dan **نَظَلُّ**: ﴿فَنَظَلُّ لَهَا عَاكِفِينَ﴾.',
 nukilan:[{ar:'قَوْلُهُ تَعَالَى فِي طه: ﴿ظَلْتَ عَلَيْهِ عَاكِفًا﴾ ... وَقَوْلُهُ فِي الْوَاقِعَةِ: «ظَلْتُمْ» مِنْ قَوْلِهِ: ﴿فَظَلْتُمْ تَفَكَّهُونَ﴾',id:'Firman Allah dalam Thaha ﴿ظَلْتَ عَلَيْهِ عَاكِفًا﴾, dan dalam Al-Waqi\'ah «ظَلْتُمْ» dari ﴿فَظَلْتُمْ تَفَكَّهُونَ﴾.',...DQ(147)}],
 tahqiq:'Semua bentuk ظَلَّ yang bermakna "tetap, senantiasa" dalam Al-Qur\'an ditulis dengan zha\'. Selain yang disebut di bait 55–56, tidak ada lagi.',
 contoh:[{ayat:'فَظَلَّتْ أَعْنَاقُهُمْ لَهَا خَاضِعِينَ',hl:'فَظَلَّتْ',surah:'QS. Asy-Syu\'ara\': 4',ket:'Zha\'.'}],
 mindmap:MM('Bait 56','ظَلْتَ (Thaha)','ظَلْتُمْ (Al-Waqi\'ah)',['ظَلُّوا',['Ar-Rum','Al-Hijr']],['Asy-Syu\'ara\'',['ظَلَّتْ','نَظَلُّ']])
});

B({n:57,judul:'Daftar zha\' (5)',
 s1:'(يَظْلَلْنَ) (مَحْظُورًا) مَعَ (الْمُحْتَظِرِ)',s2:'وَ(كُنْتَ فَظًّا)، وَجَمِيعَ (النَّظَرِ)',
 terjemah:'(Juga) يَظْلَلْنَ، مَحْظُورًا beserta الْمُحْتَظِرِ، كُنْتَ فَظًّا, dan semua kata النَّظَر.',
 mufradat:[['يَظْلَلْنَ','(kapal-kapal) tetap','Asy-Syura: 33'],['مَحْظُورًا','terhalang','Al-Isra\': 20'],['الْمُحْتَظِرِ','pembuat kandang','Al-Qamar: 31'],['فَظًّا','kasar','Ali \'Imran: 159'],['النَّظَرِ','melihat','semua turunannya']],
 syarah:'• **يَظْلَلْنَ**: ﴿فَيَظْلَلْنَ رَوَاكِدَ عَلَى ظَهْرِهِ﴾ (Asy-Syura: 33).\n• **مَحْظُورًا** dan **الْمُحْتَظِرِ**, dari الْحَظْر (mencegah). Hanya dua tempat: ﴿وَمَا كَانَ عَطَاءُ رَبِّكَ مَحْظُورًا﴾ dan ﴿فَكَانُوا كَهَشِيمِ الْمُحْتَظِرِ﴾, yaitu seperti ranting kering yang dikumpulkan pemilik kandang.\n• **فَظًّا**: ﴿وَلَوْ كُنْتَ فَظًّا غَلِيظَ الْقَلْبِ﴾.\n• **النَّظَر** (melihat, menunggu, merenung) dengan **semua** turunannya, dengan pengecualian pada bait berikutnya.',
 nukilan:[{ar:'«مَحْظُورًا» مِنَ الْحَظْرِ وَهُوَ الْمَنْعُ، وَقَعَ مِنْهُ فِي الْقُرْآنِ مَوْضِعَانِ',id:'«مَحْظُورًا» dari الْحَظْر, yaitu mencegah; ia terdapat di dua tempat dalam Al-Qur\'an.',...DQ(148)}],
 tahqiq:'**النَّظَر** mencakup ﴿انْظُرُوا﴾، ﴿يَنْظُرُونَ﴾، ﴿نَاظِرَةٌ﴾ (melihat). Ini dibedakan dari **نَاضِرَة** (berseri) dengan dhad pada bait 58.',
 contoh:[{ayat:'وَلَوْ كُنْتَ فَظًّا غَلِيظَ الْقَلْبِ',hl:'فَظًّا غَلِيظَ',surah:'QS. Ali \'Imran: 159',ket:'Dua zha\'.'}],
 mindmap:MM('Bait 57','يَظْلَلْنَ',['حَظْر',['مَحْظُورًا','الْمُحْتَظِرِ']],'فَظًّا',['النَّظَر',['Semua turunannya','Kecuali bait 58']])
});

B({n:58,judul:'Pengecualian نَظَر dan غَيْظ',
 s1:'إِلَّا بِـ(وَيْلٌ) (هَلْ) وَأُولَى (نَاضِرَهْ)',s2:'وَ(الْغَيْظُ) لَا (الرَّعْدُ) وَهُودُ قَاصِرَهْ',
 terjemah:'Kecuali (yang) di (surah) وَيْلٌ, هَلْ أَتَى, dan yang pertama dari نَاضِرَة. Dan (zha\' pada) الْغَيْظ, bukan di Ar-Ra\'d dan Hud, (yang) terbatas (pada keduanya).',
 mufradat:[['وَيْلٌ','surah Al-Muthaffifin','نَضْرَةَ النَّعِيمِ'],['هَلْ','surah Al-Insan','نَضْرَةً وَسُرُورًا'],['أُولَى نَاضِرَهْ','yang pertama dari نَاضِرَة','Al-Qiyamah: 22 (dhad)'],['الْغَيْظُ','amarah','zha\''],['الرَّعْدُ، هُودُ','غِيضَ: berkurang','dengan dhad']],
 syarah:'Pengecualian dari **النَّظَر**: kata dari **النَّضْرَة** (berseri, cerah), yang ditulis dengan **dhad**, ada di tiga tempat:\n• ﴿تَعْرِفُ فِي وُجُوهِهِمْ نَضْرَةَ النَّعِيمِ﴾ (surah وَيْلٌ لِلْمُطَفِّفِينَ).\n• ﴿وَلَقَّاهُمْ نَضْرَةً وَسُرُورًا﴾ (surah هَلْ أَتَى).\n• ﴿وُجُوهٌ يَوْمَئِذٍ نَاضِرَةٌ﴾, yang **pertama** di Al-Qiyamah. Yang kedua, ﴿إِلَى رَبِّهَا نَاظِرَةٌ﴾, dengan zha\'.\n\n**الْغَيْظ** (amarah) ditulis dengan zha\', **kecuali** di Ar-Ra\'d (﴿وَمَا تَغِيضُ الْأَرْحَامُ﴾) dan Hud (﴿وَغِيضَ الْمَاءُ﴾), karena keduanya dari **الْغَيْض** (berkurang) dengan dhad. Kata **قَاصِرَهْ** berarti pengecualian ini terbatas pada keduanya.',
 nukilan:[{ar:'«لَا الرَّعْدُ» أَيْ: قَوْلُهُ تَعَالَى: ﴿وَمَا تَغِيضُ الْأَرْحَامُ﴾ «وَ» لَا «هُودُ» أَيْ: قَوْلُهُ تَعَالَى فِيهَا: ﴿وَغِيضَ الْمَاءُ﴾ فَإِنَّهُمَا لِكَوْنِهِمَا مِنَ الْغَيْضِ بِمَعْنَى النَّقْصِ بِالضَّادِ',id:'"Bukan Ar-Ra\'d", yaitu ﴿وَمَا تَغِيضُ الْأَرْحَامُ﴾, "dan bukan Hud", yaitu ﴿وَغِيضَ الْمَاءُ﴾; keduanya dengan dhad karena berasal dari الْغَيْض yang bermakna berkurang.',...DQ(150)}],
 tahqiq:'Al-Qiyamah: 22–23 memuat **dua kata berdampingan**: ﴿وُجُوهٌ يَوْمَئِذٍ نَاضِرَةٌ ۝ إِلَى رَبِّهَا نَاظِرَةٌ﴾. Yang pertama dengan dhad (berseri), yang kedua dengan zha\' (memandang). Ini contoh terbaik pentingnya membedakan keduanya.',
 contoh:[{ayat:'وُجُوهٌ يَوْمَئِذٍ نَاضِرَةٌ ۝ إِلَى رَبِّهَا نَاظِرَةٌ',hl:'نَاضِرَةٌ',surah:'QS. Al-Qiyamah: 22–23',ket:'نَاضِرَة (dhad) lalu نَاظِرَة (zha\').'},{ayat:'وَغِيضَ الْمَاءُ',hl:'وَغِيضَ',surah:'QS. Hud: 44',ket:'Dhad: berkurang.'}],
 mindmap:MM('Bait 58',['نَضْرَة (dhad)',['Al-Muthaffifin','Al-Insan','نَاضِرَة pertama: Al-Qiyamah']],['غَيْظ (zha\')',['Kecuali غِيض: Ar-Ra\'d, Hud (dhad)']])
});

B({n:59,judul:'الْحَظّ dan khilaf ضَنِينٍ',
 s1:'وَ(الْحَظُّ) لَا (الْحَضُّ) عَلَى الطَّعَامِ',s2:'وَفِي (ضَنِينٍ) الْخِلَافُ سَامِي',
 terjemah:'(Zha\' pada) الْحَظّ (bagian), bukan الْحَضّ (anjuran) memberi makan. Dan pada ضَنِينٍ ada khilaf yang tinggi (masyhur).',
 mufradat:[['الْحَظُّ','bagian, keberuntungan','zha\''],['الْحَضُّ','anjuran','dhad: وَلَا يَحُضُّ عَلَى طَعَامِ'],['ضَنِينٍ','kikir / tertuduh','At-Takwir: 24'],['سَامِي','tinggi, masyhur','khilaf qira\'at mutawatir']],
 syarah:'**الْحَظّ** (bagian, nasib) dengan zha\': ﴿وَمَا يُلَقَّاهَا إِلَّا ذُو حَظٍّ عَظِيمٍ﴾, ﴿لِلذَّكَرِ مِثْلُ حَظِّ الْأُنْثَيَيْنِ﴾. Ini berbeda dari **الْحَضّ** (menganjurkan) dengan dhad: ﴿وَلَا يَحُضُّ عَلَى طَعَامِ الْمِسْكِينِ﴾.\n\n**ضَنِينٍ** pada ﴿وَمَا هُوَ عَلَى الْغَيْبِ بِضَنِينٍ﴾ (At-Takwir: 24) diperselisihkan secara mutawatir:\n• Dengan **zha\'** (بِظَنِينٍ): bacaan Ibnu Katsir, Abu \'Amr, al-Kisa\'i, dan Ruwais, bermakna "tertuduh".\n• Dengan **dhad** (بِضَنِينٍ): bacaan qurra\' lainnya, termasuk **Hafsh**, bermakna "kikir".\nPenazham menyebutnya karena kata ini termasuk daftar zha\' dalam salah satu bacaan.',
 nukilan:[{ar:'... بِمَعْنَى مُتَّهَمٍ، وَقِرَاءَةُ الْبَاقِينَ مِنَ السَّبْعَةِ بِالضَّادِ، بِمَعْنَى بَخِيلٍ',id:'(Bacaan dengan zha\') bermakna "tertuduh", sedangkan bacaan qurra\' tujuh lainnya dengan dhad bermakna "kikir".',...DQ(151)}],
 tahqiq:'**Rasm mushaf \'Utsmani** menulis kata ini dengan **dhad** di semua mushaf, dan bacaan dengan zha\' diriwayatkan dengan sanad yang sahih. Ini salah satu contoh qira\'at yang menyelisihi rasm secara lahiriah tetapi tetap diterima karena kemungkinan rasm dan kemutawatiran sanad.',
 contoh:[{ayat:'وَمَا هُوَ عَلَى الْغَيْبِ بِضَنِينٍ',hl:'بِضَنِينٍ',surah:'QS. At-Takwir: 24',ket:'Hafsh: dhad (kikir).'},{ayat:'وَلَا يَحُضُّ عَلَى طَعَامِ الْمِسْكِينِ',hl:'يَحُضُّ',surah:'QS. Al-Ma\'un: 3',ket:'الْحَضّ: dhad.'}],
 mindmap:MM('Bait 59',['حَظّ (zha\')',['Bagian, nasib']],['حَضّ (dhad)',['Menganjurkan']],['ضَنِين',['Zha\': Ibnu Katsir, Abu \'Amr, al-Kisa\'i, Ruwais','Dhad: lainnya, termasuk Hafsh']])
});

BAB({id:'tahdzir',title:'Peringatan-Peringatan',ar:'بَابُ التَّحْذِيرَاتِ',from:60,to:61,
 mindmap:MM('Tahdzirat',['Dhad + zha\'',['أَنْقَضَ ظَهْرَكَ','يَعَضُّ الظَّالِمُ']],['Dhad + ta\'/tha\'',['اضْطُرَّ','وَعَظْتَ','أَفَضْتُمْ']],['Ha\' berulang',['جِبَاهُهُمْ','عَلَيْهِمْ']])});

B({n:60,judul:'Bila dhad dan zha\' bertemu',
 s1:'وَإِنْ تَلَاقَيَا الْبَيَانُ لَازِمُ:',s2:'(أَنْقَضَ ظَهْرَكَ) (يَعَضُّ الظَّالِمُ)',
 terjemah:'Bila keduanya (dhad dan zha\') bertemu, menjelaskan (masing-masing) wajib, seperti أَنْقَضَ ظَهْرَكَ dan يَعَضُّ الظَّالِمُ.',
 mufradat:[['تَلَاقَيَا','keduanya bertemu','dhad dan zha\''],['الْبَيَانُ لَازِمُ','penjelasan wajib','izhar masing-masing'],['أَنْقَضَ ظَهْرَكَ','memberatkan punggungmu','Asy-Syarh: 3'],['يَعَضُّ الظَّالِمُ','orang zalim menggigit','Al-Furqan: 27']],
 syarah:'Bila **dhad** bertemu **zha\'**, masing-masing **wajib dijelaskan** (izhar) dengan makhraj dan sifatnya, agar tidak saling melebur karena kemiripannya.\n\nContoh:\n• ﴿الَّذِي أَنْقَضَ ظَهْرَكَ﴾ (Asy-Syarh: 3): dhad berfathah lalu zha\'.\n• ﴿وَيَوْمَ يَعَضُّ الظَّالِمُ عَلَى يَدَيْهِ﴾ (Al-Furqan: 27): dhad bertasydid lalu zha\'.\n\nTanpa kehati-hatian, dhad bisa terdengar seperti zha\' atau sebaliknya, dan maknanya bisa berubah.',
 nukilan:[{ar:'«وَإِنْ تَلَاقَيَا» أَيِ: الضَّادُ وَالظَّاءُ «الْبَيَانُ لَازِمُ» ... ﴿أَنْقَضَ ظَهْرَكَ﴾ ... ﴿يَعَضُّ الظَّالِمُ﴾',id:'"Bila keduanya bertemu", yaitu dhad dan zha\', "penjelasan wajib", seperti ﴿أَنْقَضَ ظَهْرَكَ﴾ dan ﴿يَعَضُّ الظَّالِمُ﴾.',...DQ(151)}],
 tahqiq:'Dalam praktik, setelah dhad qari\' harus **memindahkan lidah** dari tepi geraham ke ujung gigi seri atas untuk zha\'. Jeda kecil yang wajar tidak boleh menjadi waqaf.',
 contoh:[{ayat:'الَّذِي أَنْقَضَ ظَهْرَكَ',hl:'أَنْقَضَ ظَهْرَكَ',surah:'QS. Asy-Syarh: 3',ket:'Dhad lalu zha\': masing-masing jelas.'}],
 mindmap:MM('Bait 60',['Dhad + zha\'',['Wajib bayan (izhar)']],['Contoh',['أَنْقَضَ ظَهْرَكَ','يَعَضُّ الظَّالِمُ']]),
 syaikh:SYJ(8,[{t:'Bahaya peleburan',k:'Menjaga kejelasan artikulasi saat dhad berdampingan dengan zha\' (أَنْقَضَ ظَهْرَكَ، يَعَضُّ الظَّالِمُ) agar makhrajnya tidak melebur, karena hal itu dapat **membatalkan shalat**.'}])
});

B({n:61,judul:'Dhad sebelum ta\'/tha\'; ha\' berulang',
 s1:'وَ(اضْطُرَّ) مَعْ (وَعَظْتَ) مَعْ (أَفَضْتُمُ)',s2:'وَصَفِّ هَا: (جِبَاهُهُمْ) (عَلَيْهِمُ)',
 terjemah:'(Jelaskan pula) اضْطُرَّ beserta وَعَظْتَ dan أَفَضْتُمْ; dan murnikanlah ha\' (pada) جِبَاهُهُمْ dan عَلَيْهِمْ.',
 mufradat:[['اضْطُرَّ','terpaksa','dhad sebelum tha\''],['وَعَظْتَ','engkau menasihati','zha\' sebelum ta\''],['أَفَضْتُمْ','kalian bertolak','dhad sebelum ta\''],['صَفِّ','murnikanlah','perintah dari التَّصْفِيَة'],['جِبَاهُهُمْ، عَلَيْهِمْ','dahi mereka; atas mereka','ha\' berulang / ha\' lemah']],
 syarah:'Lanjutan peringatan:\n• **اضْطُرَّ**: dhad sukun sebelum tha\'. Dhad harus dijelaskan dan tidak di-idgham-kan ke tha\'.\n• **وَعَظْتَ**: zha\' sukun sebelum ta\'. Zha\' harus dijelaskan dengan isti\'la\' dan ithbaq-nya.\n• **أَفَضْتُمْ**: dhad sukun sebelum ta\'. Dhad harus dijelaskan.\n\n**Ha\'** (ه) adalah huruf yang lemah dan samar. Karena itu ha\' harus **dimurnikan** (dijelaskan), terutama bila berulang seperti **جِبَاهُهُمْ** (dua ha\') atau bila ia di antara huruf yang samar seperti **عَلَيْهِمْ**.',
 nukilan:[{ar:'وَيَلْزَمُ بَيَانُ الضَّادِ مِنَ الطَّاءِ فِي قَوْلِهِ تَعَالَى: ﴿فَمَنِ اضْطُرَّ﴾ ... وَ«وَعَظْتَ» ... ﴿فَإِذَا أَفَضْتُمْ مِنْ عَرَفَاتٍ﴾',id:'Wajib menjelaskan dhad dari tha\' pada ﴿فَمَنِ اضْطُرَّ﴾, demikian pula «وَعَظْتَ» dan ﴿فَإِذَا أَفَضْتُمْ مِنْ عَرَفَاتٍ﴾.',...DQ(152)}],
 tahqiq:'**Ha\'** adalah huruf hams dan rakhawah yang samar (khafiy). Bila diucapkan cepat, ia bisa hilang sama sekali. Contoh lain yang perlu dijaga: ﴿فِيهِ هُدًى﴾، ﴿وُجُوهُهُمْ﴾.',
 contoh:[{ayat:'فَمَنِ اضْطُرَّ غَيْرَ بَاغٍ',hl:'اضْطُرَّ',surah:'QS. Al-Baqarah: 173',ket:'Dhad jelas sebelum tha\'.'},{ayat:'فَتُكْوَى بِهَا جِبَاهُهُمْ',hl:'جِبَاهُهُمْ',surah:'QS. At-Taubah: 35',ket:'Dua ha\': jelaskan masing-masing.'}],
 mindmap:MM('Bait 61',['Jelaskan',['اضْطُرَّ (ض+ط)','وَعَظْتَ (ظ+ت)','أَفَضْتُمْ (ض+ت)']],['Murnikan ha\'',['جِبَاهُهُمْ','عَلَيْهِمْ']]),
 syaikh:SYJ(8,[{t:'Qira\'at syadzah pada اضْطُرَّ',k:'Peringatan keras agar tidak meleburkan dhad ke tha\' pada ﴿فَمَنِ اضْطُرَّ﴾, sebagaimana qira\'at syadzah Ibnu Muhaishin (فَمَنِ اطُّرَّ).'}])
});

BAB({id:'nunmim',title:'Nun & Mim Bertasydid dan Mim Sukun',ar:'بَابُ النُّونِ وَالْمِيمِ الْمُشَدَّدَتَيْنِ وَالْمِيمِ السَّاكِنَةِ',from:62,to:64,
 mindmap:MM('Nun, mim',['Bertasydid',['Ghunnah ditampakkan']],['Mim sukun',['Ikhfa\' di sisi ba\' (mukhtar)','Izhar di huruf lain','Hati-hati: wau & fa\'']])});

B({n:62,judul:'Ghunnah nun dan mim bertasydid',
 s1:'وَأَظْهِرِ الْغُنَّةَ مِنْ نُونٍ وَمِنْ',s2:'مِيمٍ إِذَا مَا شُدِّدَا، وَأَخْفِيَنْ',
 terjemah:'Tampakkanlah ghunnah pada nun dan mim bila keduanya bertasydid; dan samarkanlah …',
 mufradat:[['أَظْهِرِ الْغُنَّةَ','tampakkan ghunnah','sempurna, ±2 harakat'],['شُدِّدَا','keduanya bertasydid','alif tatsniyah'],['أَخْفِيَنْ','samarkanlah','nun taukid khafifah; → bait 63']],
 syarah:'**Ghunnah** wajib **ditampakkan** dengan sempurna pada nun dan mim bertasydid: ﴿إِنَّ﴾، ﴿ثُمَّ﴾، ﴿مِنَ الْجِنَّةِ وَالنَّاسِ﴾.\n\nAl-Anshari menjelaskan bahwa ghunnah adalah **sifat lazim** bagi nun dan mim, baik berharakat maupun sukun, izhar, idgham, maupun ikhfa\'. Tingkatnya berbeda-beda: pada huruf sukun lebih sempurna daripada yang berharakat; pada yang di-ikhfa\'-kan lebih sempurna daripada yang di-izhar-kan; dan pada yang di-idgham-kan lebih sempurna daripada yang di-ikhfa\'-kan.',
 nukilan:[{ar:'وَالْغُنَّةُ صِفَةٌ لَازِمَةٌ لَهُمَا ... سَاكِنَتَيْنِ، ظَاهِرَتَيْنِ أَوْ مُدْغَمَتَيْنِ أَوْ مُخْفَاتَيْنِ، وَهِيَ فِي السَّاكِنِ أَكْمَلُ مِنْهَا فِي الْمُتَحَرِّكِ، وَفِي الْمُخْفَى أَكْمَلُ مِنْهَا فِي الْمُظْهَرِ، وَفِي الْمُدْغَمِ',id:'Ghunnah adalah sifat lazim bagi nun dan mim, baik sukun, di-izhar-kan, di-idgham-kan, maupun di-ikhfa\'-kan. Ia lebih sempurna pada huruf sukun daripada yang berharakat, pada yang di-ikhfa\'-kan lebih sempurna daripada yang di-izhar-kan, dan (lebih sempurna lagi) pada yang di-idgham-kan.',...DQ(153)}],
 tahqiq:'**Martabat ghunnah** (urutan menurun): musyaddad → mudgham → mukhfa → sakin muzhhar → mutaharrik. Kadar ghunnah sempurna (tiga martabat pertama) **dua harakat**.',
 contoh:[{ayat:'مِنَ الْجِنَّةِ وَالنَّاسِ',hl:'الْجِنَّةِ وَالنَّاسِ',surah:'QS. An-Nas: 6',ket:'Nun bertasydid: ghunnah sempurna.'},{ayat:'ثُمَّ',hl:'ثُمَّ',surah:'(mis. QS. Al-Baqarah: 28)',ket:'Mim bertasydid: ghunnah sempurna.'}],
 mindmap:MM('Bait 62',['Nun & mim tasydid',['Ghunnah ditampakkan','±2 harakat']],['Ghunnah: sifat lazim',['Sakin > mutaharrik','Mukhfa > muzhhar','Mudgham paling sempurna (selain musyaddad)']]),
 syaikh:SYJ(10,[{t:'Lima martabat ghunnah',k:'(1) **Musyaddad**, paling sempurna (إِنَّ، ثُمَّ); (2) **mudgham** (idgham kamil bighunnah); (3) **makhfi** (ikhfa\' haqiqi, ikhfa\' syafawi, qalb); (4) **muzhhar**, naqishah, hanya asal sifat (أَنْعَمْتَ); (5) **mutaharrik**, paling berkurang (مَا أَصَابَكَ). Syaikh menjelaskannya dengan bait as-Salsabil: «وَغُنَّةٌ صَوْتٌ لَذِيذٌ رُكِّبَا…».'}])
});

B({n:63,judul:'Ikhfa\' syafawi',
 s1:'الْمِيمَ إِنْ تَسْكُنْ بِغُنَّةٍ لَدَى',s2:'بَاءٍ عَلَى الْمُخْتَارِ مِنْ أَهْلِ الْأَدَا',
 terjemah:'… mim bila sukun, dengan ghunnah, di sisi ba\', menurut pendapat terpilih dari ahli ada\'.',
 mufradat:[['الْمِيمَ','mim','maf\'ul bagi أَخْفِيَنْ'],['بِغُنَّةٍ','dengan ghunnah',''],['لَدَى بَاءٍ','di sisi ba\'',''],['الْمُخْتَار','pendapat terpilih','ada pendapat izhar dan idgham']],
 syarah:'Mim sukun yang bertemu **ba\'** di-**ikhfa\'**-kan dengan ghunnah: ﴿وَمَنْ يَعْتَصِمْ بِاللَّهِ﴾، ﴿تَرْمِيهِمْ بِحِجَارَةٍ﴾. Ini disebut **ikhfa\' syafawi**.\n\nAl-Anshari menyebut ada **tiga pendapat**: ikhfa\' (pendapat terpilih ahli ada\'), izhar, dan idgham. Pendapat terpilih, yaitu ikhfa\', adalah yang diamalkan.',
 nukilan:[{ar:'«الْمِيمَ إِنْ تَسْكُنْ بِغُنَّةٍ لَدَى» أَيْ: عِنْدَ «بَاءٍ عَلَى الْمُخْتَارِ مِنْ» قَوْلِ «أَهْلِ الْأَدَا» ... نَحْوُ: ﴿وَمَنْ يَعْتَصِمْ بِاللَّهِ فَقَدْ هُدِيَ﴾ وَقِيلَ بِإِظْهَارِهَا، وَقِيلَ بِإِدْغَامِهَا',id:'"Mim bila sukun, dengan ghunnah, di sisi ba\', menurut pendapat terpilih ahli ada\'", seperti ﴿وَمَنْ يَعْتَصِمْ بِاللَّهِ فَقَدْ هُدِيَ﴾. Ada yang berpendapat di-izhar-kan, dan ada yang berpendapat di-idgham-kan.',...DQ(154)}],
 tahqiq:'**Cara bibir pada ikhfa\' syafawi** diperselisihkan ulama kontemporer: sebagian mengajarkan **ithbaq** (bibir rapat lembut), sebagian **furjah** (celah tipis). Semua sepakat bibir tidak boleh ditekan keras. Lihat juga Tuhfah bait 20.',
 contoh:[{ayat:'تَرْمِيهِمْ بِحِجَارَةٍ مِنْ سِجِّيلٍ',hl:'تَرْمِيهِمْ بِحِجَارَةٍ',surah:'QS. Al-Fil: 4',ket:'Mim sukun + ba\': ikhfa\' syafawi.'}],
 mindmap:MM('Bait 63',['Mim sukun + ba\'',['Ikhfa\' + ghunnah']],['Tiga pendapat',['Ikhfa\' (mukhtar)','Izhar','Idgham']],['Bibir',['Ithbaq lembut / furjah','Tidak ditekan']])
});

B({n:64,judul:'Izhar syafawi; hati-hati wau dan fa\'',
 s1:'وَأَظْهِرَنْهَا عِنْدَ بَاقِي الْأَحْرُفِ',s2:'وَاحْذَرْ لَدَى وَاوٍ وَفَا أَنْ تَخْتَفِي',
 terjemah:'Tampakkanlah mim (sukun) pada huruf-huruf selebihnya; dan berhati-hatilah di sisi wau dan fa\' agar ia tidak tersamarkan.',
 mufradat:[['أَظْهِرَنْهَا','tampakkanlah ia','mim sukun'],['بَاقِي الْأَحْرُفِ','huruf selebihnya','selain ba\' dan mim'],['احْذَرْ','berhati-hatilah',''],['أَنْ تَخْتَفِي','agar tidak samar','hamzah أَنْ berfathah']],
 syarah:'Mim sukun di-**izhar**-kan pada semua huruf **selain ba\' dan mim** (izhar syafawi): ﴿أَنْعَمْتَ﴾، ﴿تُمْسُونَ﴾، ﴿وَلَهُمْ عَذَابٌ﴾.\n\nPenazham memberi peringatan khusus untuk **wau** dan **fa\'**, karena mim mudah tersamarkan di sisi keduanya. Al-Anshari menjelaskan: mim **satu makhraj** dengan wau (keduanya dari bibir) dan **dekat** dengan fa\'. Contoh: ﴿عَلَيْهِمْ وَلَا﴾، ﴿هُمْ فِيهَا﴾.',
 nukilan:[{ar:'«أَنْ تَخْتَفِي» بِفَتْحِ أَنْ، أَيْ: احْذَرْ إِخْفَاءَهَا ... لِاتِّحَادِهَا بِالْوَاوِ مَخْرَجًا وَقُرْبِهَا مِنَ الْفَاءِ',id:'«أَنْ تَخْتَفِي» (hamzah أَنْ berfathah): waspadalah agar tidak menyamarkannya, karena mim satu makhraj dengan wau dan dekat dengan fa\'.',...DQ(155)}],
 tahqiq:'Kesalahan di sini adalah menyamarkan mim sebelum wau dan fa\' seolah-olah ikhfa\'. Yang benar adalah izhar murni: kedua bibir menutup sempurna sebentar lalu terbuka.',
 contoh:[{ayat:'وَلَا الضَّالِّينَ … عَلَيْهِمْ وَلَا',hl:'عَلَيْهِمْ وَلَا',surah:'QS. Al-Fatihah: 7',ket:'Mim sukun + wau: izhar.'},{ayat:'هُمْ فِيهَا خَالِدُونَ',hl:'هُمْ فِيهَا',surah:'QS. Al-Baqarah: 39',ket:'Mim sukun + fa\': izhar.'}],
 lahn:'Lahn: menyamarkan mim sebelum wau/fa\' karena mengira ikhfa\'. Yang benar izhar murni.',
 mindmap:MM('Bait 64',['Izhar syafawi',['Selain ب م']],['Hati-hati',['و: satu makhraj','ف: dekat makhraj']])
});

BAB({id:'nuntanwin',title:'Nun Sukun & Tanwin',ar:'بَابُ أَحْكَامِ النُّونِ السَّاكِنَةِ وَالتَّنْوِينِ',from:65,to:68,
 mindmap:MM('Nun & tanwin',['Izhar',['Huruf halq']],['Idgham',['ل ر: tanpa ghunnah','يومن: dengan ghunnah','Kecuali satu kata']],['Qalb','ب'],['Ikhfa\'','Huruf lainnya'])});

B({n:65,judul:'Empat hukum nun sukun dan tanwin',
 s1:'وَحُكْمُ تَنْوِينٍ وَنُونٍ يُلْفَى:',s2:'إِظْهَارٌ ادْغَامٌ، وَقَلْبٌ، إِخْفَا',
 terjemah:'Hukum tanwin dan nun (sukun) didapati: izhar, idgham, qalb, dan ikhfa\'.',
 mufradat:[['يُلْفَى','didapati','dari أَلْفَى: mendapati'],['ادْغَامٌ','idgham','hamzah dibaca washal (naql)'],['قَلْبٌ','qalb','mengganti dengan mim'],['إِخْفَا','ikhfa\'','dipendekkan']],
 syarah:'Tanwin, menurut al-Anshari, adalah **nun sukun** yang mengikuti akhir kata secara lafazh, bukan tulisan, dan bukan untuk taukid. Hukum tanwin dan nun sukun bila bertemu huruf hijaiyyah terbatas pada **empat**: **izhar, idgham, qalb, ikhfa\'**.\n\nPenazham memakai istilah **قَلْب** (bukan iqlab), sesuai bahasa yang fasih.\n\nRincian keempat hukum ada pada bait 66–68.',
 nukilan:[{ar:'«وَحُكْمُ تَنْوِينٍ وَنُونٍ» سَاكِنَةٍ «يُلْفَى» أَيْ: يُوجَدُ عِنْدَ حُرُوفِ الْهِجَاءِ مَحْصُورًا فِي أَرْبَعَةِ أَقْسَامٍ وَهِيَ: إِظْهَارٌ، إِدْغَامٌ، وَقَلْبٌ، إِخْفَاءٌ',id:'"Hukum tanwin dan nun" sukun "didapati", yaitu ditemukan pada huruf-huruf hijaiyyah, terbatas dalam empat bagian: izhar, idgham, qalb, dan ikhfa\'.',...DQ(156)}],
 tahqiq:'Bandingkan dengan Tuhfah bait 6–16 yang membahas hal yang sama lebih rinci.',
 contoh:[],
 mindmap:MM('Bait 65',['Tanwin',['Nun sukun','Lafazh, bukan tulisan']],['4 hukum',['Izhar','Idgham','Qalb','Ikhfa\'']]),
 syaikh:SYJ(4,[{t:'Al-qalb lebih fasih',k:'Ibnul Jazari memakai **الْقَلْب** («وَالْقَلْبُ عِنْدَ الْبَا»), bentuk yang fasih dari قَلَبَ يَقْلِبُ قَلْبًا. Istilah al-iqlab (wazan أَفْعَلَ) dinilai lughah dha\'ifah.'}])
});

B({n:66,judul:'Izhar halqi dan idgham tanpa ghunnah',
 s1:'فَعِنْدَ حَرْفِ الْحَلْقِ أَظْهِرْ، وَادَّغِمْ',s2:'فِي اللَّامِ وَالرَّا لَا بِغُنَّةٍ لَزِمْ',
 terjemah:'Di sisi huruf halq, izhar-kanlah; dan idghamkanlah ke lam dan ra\' tanpa ghunnah secara lazim.',
 mufradat:[['حَرْفِ الْحَلْقِ','huruf tenggorokan','ء ه ع ح غ خ'],['ادَّغِمْ','idghamkanlah','wazan افْتَعَلَ'],['لَا بِغُنَّةٍ','tanpa ghunnah',''],['لَزِمْ','lazim, wajib','naskah lain: «لَا بِغُنَّةٍ لَزِمْ»']],
 syarah:'**Izhar** pada **huruf halq** (ء ه ع ح غ خ): ﴿مَنْ آمَنَ﴾، ﴿مِنْ هَادٍ﴾، ﴿مَنْ عَمِلَ﴾، ﴿عَزِيزٌ حَكِيمٌ﴾، ﴿مِنْ غِلٍّ﴾، ﴿مِنْ خَوْفٍ﴾. Sebabnya jauhnya makhraj.\n\n**Idgham tanpa ghunnah** pada **lam dan ra\'**: ﴿فَإِنْ لَمْ تَفْعَلُوا﴾، ﴿مِنْ رَبِّهِمْ﴾. Sebabnya dekatnya makhraj (atau satu makhraj menurut al-Farra\'), dan ghunnah dibuang untuk memperingan.\n\nAl-Anshari menyebut bahwa dalam satu naskah, bait ini menunjukkan **bolehnya** idgham dengan ghunnah pada lam dan ra\', dan sebagian qurra\' membaca demikian. Namun yang **masyhur dan diamalkan** adalah tanpa ghunnah.',
 nukilan:[{ar:'«لَا بِغُنَّةٍ» مُبَالَغَةً فِي التَّخْفِيفِ ... وَإِدْغَامُهُمَا فِي ذَلِكَ بِلَا غُنَّةٍ «لَزِمْ» أَيْ: لَازِمٌ ... فَيُفِيدُ جَوَازَ إِدْغَامِهِمَا فِي ذَلِكَ بِغُنَّةٍ، وَبِهِ قَرَأَ جَمَاعَةٌ، لَكِنِ الْمَشْهُورُ الْأَوَّلُ وَعَلَيْهِ الْعَمَلُ',id:'"Tanpa ghunnah" untuk memperingan sepenuhnya; idgham keduanya tanpa ghunnah "lazim". (Naskah lain) menunjukkan bolehnya idgham dengan ghunnah, dan sebagian qurra\' membaca demikian; tetapi yang masyhur adalah yang pertama, dan itulah yang diamalkan.',...DQ(159)}],
 tahqiq:'**Bagi Hafsh thariq asy-Syathibiyyah**: idgham ke lam dan ra\' **tanpa ghunnah** (wajib). Ghunnah pada keduanya adalah wajah dari thariq lain (ath-Thayyibah).',
 contoh:[{ayat:'مِنْ رَبِّهِمْ',hl:'مِنْ رَبِّهِمْ',surah:'QS. Al-Baqarah: 5',ket:'Idgham bilaghunnah.'},{ayat:'مَنْ آمَنَ',hl:'مَنْ آمَنَ',surah:'QS. Al-Baqarah: 62',ket:'Izhar halqi.'}],
 mindmap:MM('Bait 66',['Izhar halqi',['ء ه ع ح غ خ','Jauh makhraj']],['Idgham bilaghunnah',['ل ر','Dekat makhraj','Ghunnah dibuang']],['Naskah lain',['Boleh ghunnah (sebagian qurra\')','Masyhur: tanpa']])
});

B({n:67,judul:'Idgham bighunnah dan pengecualiannya',
 s1:'وَأَدْغِمَنْ بِغُنَّةٍ فِي (يُومِنُ)',s2:'إِلَّا بِكِلْمَةٍ كَـ(دُنْيَا) (عَنْوَنُوا)',
 terjemah:'Idghamkanlah dengan ghunnah pada (huruf) يُومِنُ, kecuali dalam satu kata, seperti دُنْيَا dan عَنْوَنُوا.',
 mufradat:[['يُومِنُ','ي و م ن','empat huruf idgham bighunnah'],['بِكِلْمَةٍ','dalam satu kata',''],['دُنْيَا','dunia','izhar muthlaq'],['عَنْوَنُوا','mereka memberi judul','kata contoh yang dibuat-buat untuk wazan']],
 syarah:'**Idgham dengan ghunnah** pada empat huruf **يُومِنُ** (ي و م ن): ﴿مَنْ يَقُولُ﴾، ﴿مِنْ وَالٍ﴾، ﴿مِنْ مَاءٍ﴾، ﴿مِنْ نُورٍ﴾.\n\n**Pengecualian**: bila nun sukun dan huruf idgham berada **dalam satu kata**, wajib **izhar**: ﴿الدُّنْيَا﴾، ﴿صِنْوَانٌ﴾، ﴿قِنْوَانٌ﴾، ﴿بُنْيَانٌ﴾. Sebabnya agar tidak tercampur dengan kata mudha\'af.\n\n**عَنْوَنُوا** bukan lafazh Al-Qur\'an, melainkan contoh yang dibentuk penazham (dari عَنْوَنَ الْكِتَابَ: memberi judul) untuk menggambarkan nun sukun sebelum wau dalam satu kata.',
 nukilan:[{ar:'«إِلَّا بِكِلْمَةٍ كَدُنْيَا» ... فَلَا يُدْغَمَانِ، بَلْ يُظْهَرَانِ لِئَلَّا يَلْتَبِسَ بِالْمُضَاعَفِ',id:'"Kecuali dalam satu kata, seperti دُنْيَا": keduanya tidak di-idgham-kan, melainkan di-izhar-kan agar tidak tercampur dengan kata mudha\'af.',...DQ(159)}],
 tahqiq:'**Pengecualian khusus Hafsh**: nun pada ﴿يس ۝ وَالْقُرْآنِ﴾ dan ﴿ن ۝ وَالْقَلَمِ﴾ dibaca **izhar** (menurut riwayat), meski dari dua kata. Juga ﴿مَنْ ۜ رَاقٍ﴾ dengan saktah.',
 contoh:[{ayat:'مَنْ يَقُولُ',hl:'مَنْ يَقُولُ',surah:'QS. Al-Baqarah: 8',ket:'Idgham bighunnah.'},{ayat:'الْحَيَاةُ الدُّنْيَا',hl:'الدُّنْيَا',surah:'QS. Al-Baqarah: 212',ket:'Satu kata: izhar muthlaq.'}],
 mindmap:MM('Bait 67',['Idgham bighunnah',['يُومِنُ: ي و م ن']],['Kecuali satu kata',['دُنْيَا، صِنْوَان، قِنْوَان، بُنْيَان','Izhar muthlaq']],['عَنْوَنُوا',['Contoh buatan penazham']],['Khusus Hafsh',['يس وَالْقُرْآنِ','ن وَالْقَلَمِ']])
});

B({n:68,judul:'Qalb dan ikhfa\'',
 s1:'وَالْقَلْبُ عِنْدَ الْبَا بِغُنَّةٍ، كَذَا',s2:'الِاخْفَا لَدَى بَاقِي الْحُرُوفِ أُخِذَا',
 terjemah:'Qalb (dilakukan) di sisi ba\' dengan ghunnah; demikian pula ikhfa\' di sisi huruf-huruf lainnya diambil (dengan ghunnah).',
 mufradat:[['الْقَلْب','mengganti','nun/tanwin menjadi mim'],['عِنْدَ الْبَا','di sisi ba\'','dipendekkan karena wazan'],['الِاخْفَا','ikhfa\'','hamzahnya dinaqal'],['أُخِذَا','diambil (dari para guru)','alif ithlaq']],
 syarah:'**Qalb**: nun sukun dan tanwin diganti menjadi **mim** di sisi **ba\'** dengan ghunnah: ﴿أَنْبِئْهُمْ﴾، ﴿أَنْ بُورِكَ﴾، ﴿عَلِيمٌ بِذَاتِ الصُّدُورِ﴾.\n\nAl-Anshari menjelaskan \'illat-nya: izhar terasa berat karena harus berpindah dari ghunnah lalu menutup bibir; idgham tidak mungkin karena makhrajnya berbeda dan kesesuaiannya kurang. Maka ikhfa\' ditempuh dengan mengganti nun menjadi mim, karena mim satu makhraj dengan ba\' dan sama-sama berghunnah dengan nun.\n\n**Ikhfa\'**: pada **15 huruf** selebihnya, dengan ghunnah.',
 nukilan:[{ar:'«وَالْقَلْبُ» ... لِلتَّنْوِينِ وَالنُّونِ مِيمًا وَاجِبٌ «عِنْدَ الْبَا» بِالْقَصْرِ لِلْوَزْنِ «بِغُنَّةٍ» ... لِعُسْرِ الْإِتْيَانِ بِالْغُنَّةِ ثُمَّ إِطْبَاقِ الشَّفَتَيْنِ مَعَ الْإِظْهَارِ، وَلِاخْتِلَافِ الْمَخْرَجِ وَقِلَّةِ التَّنَاسُبِ مَعَ الْإِدْغَامِ، فَتَعَيَّنَ الْإِخْفَاءُ بِقَلْبِهِمَا مِيمًا',id:'Qalb tanwin dan nun menjadi mim wajib di sisi ba\' (dipendekkan karena wazan), dengan ghunnah. Sebab: sulitnya mendatangkan ghunnah lalu menutup bibir bila di-izhar-kan, serta berbedanya makhraj dan kurangnya kesesuaian bila di-idgham-kan. Maka yang tersisa adalah ikhfa\' dengan menggantinya menjadi mim.',...DQ(162)}],
 tahqiq:'Huruf ikhfa\' (15): ت ث ج د ذ ز س ش ص ض ط ظ ف ق ك, terhimpun dalam awal kata bait Tuhfah «صِفْ ذَا ثَنَا كَمْ جَادَ شَخْصٌ قَدْ سَمَا ...».',
 contoh:[{ayat:'أَنْبِئْهُمْ بِأَسْمَائِهِمْ',hl:'أَنْبِئْهُمْ',surah:'QS. Al-Baqarah: 33',ket:'Qalb dalam satu kata.'},{ayat:'مِنْ قَبْلِ',hl:'مِنْ قَبْلِ',surah:'(mis. QS. Al-Baqarah: 25)',ket:'Ikhfa\' dengan ghunnah tebal.'}],
 mindmap:MM('Bait 68',['Qalb',['Di sisi ba\'','Nun/tanwin → mim','+ ghunnah']],['\'Illat',['Izhar berat','Idgham tak mungkin','→ ikhfa\' via mim']],['Ikhfa\'',['15 huruf','+ ghunnah']])
});

BAB({id:'mad',title:'Mad',ar:'بَابُ الْمَدِّ',from:69,to:72,
 mindmap:MM('Mad',['Lazim',['Sukun asli setelah mad','Thul (6)']],['Wajib',['Muttashil']],['Ja\'iz',['Munfashil','\'Aridh lis-sukun']])});

B({n:69,judul:'Tiga hukum mad',
 s1:'وَالْمَدُّ: لَازِمٌ، وَوَاجِبٌ أَتَى',s2:'وَجَائِزٌ، وَهْوَ وَقَصْرٌ ثَبَتَا',
 terjemah:'Mad itu ada yang lazim, ada yang wajib, dan ada yang ja\'iz; (pada ja\'iz) mad dan qashr sama-sama tetap.',
 mufradat:[['الْمَدُّ','memanjangkan','memperpanjang suara huruf mad'],['لَازِمٌ','lazim','6 harakat'],['وَاجِبٌ','wajib','muttashil'],['جَائِزٌ','ja\'iz','boleh mad atau qashr'],['قَصْرٌ','qashr','tidak menambah mad']],
 syarah:'Al-Anshari mendefinisikan **mad** secara bahasa sebagai tambahan, dan secara istilah sebagai memanjangkan suara dengan huruf mad. **Qashr** secara bahasa berarti menahan, dan secara istilah berarti meninggalkan mad (tambahan), dan inilah **asalnya**.\n\nMad terbagi tiga:\n1. **Lazim**: wajib dipanjangkan dengan satu kadar (bait 70).\n2. **Wajib**: muttashil (bait 71).\n3. **Ja\'iz**: boleh mad dan boleh qashr, yaitu munfashil dan \'aridh (bait 72).\n\nKata **وَهْوَ وَقَصْرٌ ثَبَتَا** berarti "pada ja\'iz, mad dan qashr sama-sama tetap (diriwayatkan)".',
 nukilan:[{ar:'وَالْمَدُّ لُغَةً: الزِّيَادَةُ. وَاصْطِلَاحًا: إِطَالَةُ الصَّوْتِ بِحَرْفِ مَدٍّ مِنْ حُرُوفِ الْعِلَّةِ ... «وَقَصْرٌ» وَهُوَ لُغَةً: الْحَبْسُ. وَاصْطِلَاحًا: تَرْكُ الْمَدِّ، وَهُوَ الْأَصْلُ',id:'Mad secara bahasa: tambahan. Secara istilah: memanjangkan suara dengan huruf mad dari huruf-huruf \'illah. Qashr secara bahasa: menahan; secara istilah: meninggalkan mad, dan qashr adalah asalnya.',...DQ(164)}],
 tahqiq:'Pembagian ini berbeda istilah dengan Tuhfah (bait 42: wajib, ja\'iz, lazim), tetapi isinya sama.',
 contoh:[],
 mindmap:MM('Bait 69',['Definisi',['Mad: memanjangkan','Qashr: asal']],['3 hukum',['Lazim','Wajib','Ja\'iz (mad & qashr)']]),
 syaikh:SYJ(10,[{t:'Teks yang dibaca di sesi 10',k:'Syaikh membaca bait ini bersama bait Tuhfah «وَعَيْنُ ذُو وَجْهَيْنِ وَالطُّولُ أَخَصّ», lalu menjelaskan \'ain fawatih dan tahrir al-\'awaridh (lihat bait 72).'}])
});

B({n:70,judul:'Mad lazim',
 s1:'فَلَازِمٌ: إِنْ جَاءَ بَعْدَ حَرْفِ مَدّْ',s2:'سَاكِنُ حَالَيْنِ، وَبِالطُّولِ يُمَدّْ',
 terjemah:'Lazim: bila sesudah huruf mad datang huruf yang sukun dalam dua keadaan; ia dipanjangkan dengan thul.',
 mufradat:[['سَاكِنُ حَالَيْنِ','sukun dua keadaan','washal dan waqaf; dengan idhafah'],['بِالطُّولِ','dengan panjang','thul: 6 harakat'],['يُمَدّْ','dipanjangkan','']],
 syarah:'**Mad lazim**: huruf mad yang sesudahnya ada **huruf sukun asli** yang tetap sukun ketika **washal maupun waqaf**. Ia dipanjangkan dengan **thul**. Al-Anshari menyebut kadarnya "dua alif" (tambahan), yang menurut hitungan masyhur adalah **6 harakat**.\n\nContoh: ﴿الْحَاقَّةُ﴾، ﴿الضَّالِّينَ﴾، ﴿آلْآنَ﴾ (dalam wajah ibdal), dan huruf-huruf pembuka surah seperti ﴿ق﴾، ﴿ص﴾.',
 nukilan:[{ar:'«فَلَازِمٌ إِنْ جَاءَ بَعْدَ حَرْفِ مَدٍّ» حَرْفٌ «سَاكِنُ حَالَيْنِ» بِالْإِضَافَةِ، أَيْ: سَاكِنٌ حَالَيِ الْوَصْلِ وَالْوَقْفِ ... «وَبِالطُّولِ يُمَدُّ» بِقَدْرِ أَلِفَيْنِ',id:'"Lazim: bila sesudah huruf mad datang" huruf yang "sukun dalam dua keadaan" (dengan idhafah), yaitu sukun saat washal dan waqaf, "ia dipanjangkan dengan thul", seukuran dua alif.',...DQ(165)}],
 tahqiq:'**Empat jenis mad lazim**: kilmi mutsaqqal (الضَّالِّينَ), kilmi mukhaffaf (آلْآنَ), harfi mutsaqqal (لَام dalam الم yang di-idgham-kan), dan harfi mukhaffaf (ق، ن). Lihat Tuhfah bait 48–57.',
 contoh:[{ayat:'وَلَا الضَّالِّينَ',hl:'الضَّالِّينَ',surah:'QS. Al-Fatihah: 7',ket:'Lazim kilmi mutsaqqal: 6 harakat.'},{ayat:'ق ۚ وَالْقُرْآنِ الْمَجِيدِ',hl:'ق',surah:'QS. Qaf: 1',ket:'Lazim harfi mukhaffaf.'}],
 mindmap:MM('Bait 70',['Syarat',['Huruf mad','+ sukun asli','Washal & waqaf']],['Kadar','Thul: 6 harakat'],['Jenis',['Kilmi','Harfi','Mutsaqqal / mukhaffaf']])
});

B({n:71,judul:'Mad wajib muttashil',
 s1:'وَوَاجِبٌ: إِنْ جَاءَ قَبْلَ هَمْزَةِ',s2:'مُتَّصِلًا إِنْ جُمِعَا بِكِلْمَةِ',
 terjemah:'Wajib: bila (huruf mad) datang sebelum hamzah, bersambung, bila keduanya terkumpul dalam satu kata.',
 mufradat:[['قَبْلَ هَمْزَةِ','sebelum hamzah',''],['مُتَّصِلًا','bersambung','hal'],['جُمِعَا','keduanya terkumpul','huruf mad dan hamzah'],['بِكِلْمَةِ','dalam satu kata','']],
 syarah:'**Mad wajib muttashil**: huruf mad dan hamzah sesudahnya dalam **satu kata**: ﴿جَاءَ﴾، ﴿بِالسُّوءِ﴾، ﴿سِيءَ﴾. Dinamai muttashil karena hamzah bersambung dengan huruf mad dalam satu kata.\n\nAl-Anshari menjelaskan:\n• **Titik kesepakatan**: semua qurra\' sepakat memperhitungkan pengaruh hamzah, yaitu menambah mad.\n• **Titik perbedaan**: kadar tambahannya. Abu \'Amr, Qalun, dan Ibnu Katsir: satu setengah alif; dan seterusnya sampai yang terpanjang (Warsy dan Hamzah).',
 nukilan:[{ar:'وَسُمِّيَ مُتَّصِلًا لِاتِّصَالِ الْهَمْزَةِ بِكَلِمَةِ حَرْفِ الْمَدِّ. وَلَهُ مَحَلُّ اتِّفَاقٍ: وَهُوَ اتِّفَاقُ الْقُرَّاءِ عَلَى اعْتِبَارِ أَثَرِ الْهَمْزَةِ مِنْ زِيَادَةِ الْمَدِّ، وَمَحَلُّ اخْتِلَافٍ: وَهُوَ تَفَاوُتُهُمْ فِي الزِّيَادَةِ',id:'Dinamai muttashil karena hamzah bersambung dengan kata huruf mad. Ia memiliki titik kesepakatan, yaitu semua qurra\' sepakat memperhitungkan pengaruh hamzah berupa tambahan mad, dan titik perbedaan, yaitu perbedaan mereka dalam kadar tambahan itu.',...DQ(167)}],
 tahqiq:'**Bagi Hafsh thariq asy-Syathibiyyah**: **4 atau 5 harakat**. Bila waqaf pada hamzah di akhir kata (السَّمَاءُ), boleh **6** karena berkumpulnya sebab hamzah dan sukun waqaf.',
 contoh:[{ayat:'إِذَا جَاءَ نَصْرُ اللَّهِ',hl:'جَاءَ',surah:'QS. An-Nashr: 1',ket:'Muttashil: 4/5 harakat bagi Hafsh.'}],
 mindmap:MM('Bait 71',['Muttashil',['Mad + hamzah satu kata']],['Ittifaq','Pengaruh hamzah diakui'],['Ikhtilaf','Kadar tambahan'],['Hafsh Syathibiyyah',['4/5','6 saat waqaf pada hamzah']])
});

B({n:72,judul:'Mad ja\'iz: munfashil dan \'aridh',
 s1:'وَجَائِزٌ: إِذَا أَتَى مُنْفَصِلَا',s2:'أَوْ عَرَضَ السُّكُونُ وَقْفًا مُسْجَلَا',
 terjemah:'Ja\'iz: bila datang terpisah (munfashil), atau bila sukun datang sementara karena waqaf, secara mutlak.',
 mufradat:[['مُنْفَصِلَا','terpisah','huruf mad di akhir kata, hamzah di awal kata berikut'],['عَرَضَ السُّكُونُ','sukun \'aridh','karena waqaf atau idgham'],['مُسْجَلَا','mutlak','dalam semua keadaan']],
 syarah:'**Mad ja\'iz** ada dua:\n1. **Munfashil**: huruf mad di akhir kata dan hamzah di awal kata berikutnya: ﴿بِمَا أُنْزِلَ﴾، ﴿يَا أَيُّهَا النَّاسُ﴾.\n2. **\'Aridh lis-sukun**: huruf mad atau lin sebelum huruf yang disukunkan karena **waqaf** (atau idgham kabir bagi Abu \'Amr): ﴿نَسْتَعِينُ﴾، ﴿الرَّحِيمِ﴾، ﴿خَوْفٍ﴾.\n\nDisebut ja\'iz karena **boleh mad dan boleh qashr**. Kata **مُسْجَلَا** (mutlak) menunjukkan bahwa kebolehan ini berlaku untuk semua qurra\'.',
 nukilan:[{ar:'«وَجَائِزٌ إِذَا أَتَى» حَالَ كَوْنِهِ «مُنْفَصِلَا» بِأَنْ يَكُونَ حَرْفُ الْمَدِّ آخِرَ كَلِمَةٍ وَالْهَمْزُ أَوَّلَ أُخْرَى ... «أَوْ عَرَضَ السُّكُونُ وَقْفًا» أَوْ إِدْغَامًا «مُسْجَلَا»',id:'"Ja\'iz bila datang" dalam keadaan "terpisah", yaitu huruf mad di akhir kata dan hamzah di awal kata lain, "atau bila sukun datang sementara karena waqaf" atau idgham, "secara mutlak".',...DQ(168)}],
 tahqiq:'**Bagi Hafsh thariq asy-Syathibiyyah**: munfashil **4 atau 5**; \'aridh **2, 4, atau 6**. Huruf lin \'aridh juga 2, 4, atau 6.',
 contoh:[{ayat:'يَا أَيُّهَا النَّاسُ',hl:'يَا أَيُّهَا',surah:'QS. Al-Baqarah: 21',ket:'Munfashil: 4/5 bagi Hafsh.'},{ayat:'وَإِيَّاكَ نَسْتَعِينُ',hl:'نَسْتَعِينُ',surah:'QS. Al-Fatihah: 5',ket:'\'Aridh saat waqaf: 2/4/6.'}],
 mindmap:MM('Bait 72',['Munfashil',['Mad akhir kata + hamzah awal kata berikut','Hafsh: 4/5']],['\'Aridh lis-sukun',['Karena waqaf','2 / 4 / 6']],['مُسْجَلَا','Untuk semua qurra\'']),
 syaikh:SYJ(10,[{t:'Meluruskan tahrir al-\'awaridh',k:'Syaikh meluruskan pengajar yang melarang \'aridh 2 harakat ketika munfashil dibaca 4. Mad \'aridh adalah **khilaf dirayah** (pilihan), bukan khilaf riwayah. Pembaca boleh membaca \'aridh 2 harakat saat munfashil 4 (misalnya dalam Tarawih), asalkan **konsisten** (mazhab taswiyah: وَاللَّفْظُ فِي نَظِيرِهِ كَمِثْلِهِ).'},{t:'Tujuh wajah waqaf akhir berdhammah',k:'Pada kata seperti نَسْتَعِينُ: 3 wajah sukun mahdh (2, 4, 6), 1 wajah raum (2 harakat), dan 3 wajah isymam (2, 4, 6).'}])
});

BAB({id:'waqf',title:'Waqaf & Ibtida\'',ar:'بَابُ مَعْرِفَةِ الْوَقْفِ وَالِابْتِدَاءِ',from:73,to:78,
 mindmap:MM('Waqaf & ibtida\'',['Tam',['Tidak ada kaitan lafazh & makna','Waqaf + ibtida\' sesudahnya']],['Kafi',['Kaitan makna saja','Waqaf + ibtida\' sesudahnya']],['Hasan',['Kaitan lafazh','Waqaf, ibtida\' mengulang','Kecuali ru\'us al-ay']],['Qabih',['Belum sempurna','Hanya darurat']],['Tidak ada wajib/haram','Kecuali karena sebab'])});

B({n:73,judul:'Pentingnya waqaf setelah tajwid',
 s1:'وَبَعْدَ تَجْوِيدِكَ لِلْحُرُوفِ',s2:'لَا بُدَّ مِنْ مَعْرِفَةِ الْوُقُوفِ',
 terjemah:'Setelah engkau mentajwidkan huruf-huruf, engkau harus mengetahui waqaf-waqaf …',
 mufradat:[['بَعْدَ تَجْوِيدِكَ','setelah (mengetahui) tajwidmu','urutan belajar'],['لَا بُدَّ','harus',''],['الْوُقُوفِ','tempat-tempat waqaf','jamak وَقْف']],
 syarah:'Setelah selesai membahas tajwid huruf, penazham beralih ke **waqaf dan ibtida\'**, karena keduanya pelengkap tajwid. Atsar \'Ali رضي الله عنه: «التَّرْتِيلُ: تَجْوِيدُ الْحُرُوفِ وَمَعْرِفَةُ الْوُقُوفِ».\n\nAl-Anshari: setelah mengetahui tajwid huruf, engkau harus mengetahui waqaf, karena tanpa itu bacaan bisa merusak makna: berhenti di tempat yang memutus makna, atau memulai dari tempat yang mengubahnya.',
 nukilan:[{ar:'وَلَمَّا فَرَغَ مِنَ التَّجْوِيدِ وَأَحْكَامِهِ عَقَّبَهُ بِذِكْرِ مُتَعَلِّقَاتِهِ مِنَ الْوَقْفِ وَالِابْتِدَاءِ ... «وَبَعْدَ» مَعْرِفَةِ «تَجْوِيدِكَ لِلْحُرُوفِ لَا بُدَّ» لَكَ مِنْ «مَعْرِفَةِ الْوُقُوفِ»',id:'Setelah selesai membahas tajwid dan hukum-hukumnya, penazham menyusulkannya dengan hal-hal yang berkaitan dengannya, yaitu waqaf dan ibtida\'. "Setelah" mengetahui "tajwidmu terhadap huruf-huruf, engkau harus mengetahui waqaf-waqaf."',...DQ(177)}],
 tahqiq:'Waqaf didefinisikan sebagai **memutus suara** pada akhir kata **sejenak untuk bernapas**, dengan niat melanjutkan bacaan. Ini dibedakan dari **saktah** (memutus suara tanpa bernapas) dan **qath\'** (berhenti total dari membaca).',
 contoh:[],
 mindmap:MM('Bait 73',['Urutan',['Tajwid huruf','Lalu waqaf']],['Dalil','Atsar \'Ali: tartil = tajwid + waqaf'],['Istilah',['Waqaf: putus + napas','Saktah: tanpa napas','Qath\': berhenti total']]),
 syaikh:SYJ(10,[{t:'Urgensi waqaf',k:'Mengutip Sajaqli Zadah al-Mar\'asyi (Juhd al-Muqill): ilmu waqaf dan ibtida\' adalah ilmu mandiri yang menuntut keahlian mufassir, ahli nahwu, dan ahli balaghah. Waqaf diibaratkan **masamir al-Qur\'an** (paku-paku Al-Qur\'an) yang menjaga keutuhan makna.'}])
});

B({n:74,judul:'Tiga macam waqaf ikhtiyari',
 s1:'وَالِابْتِدَاءِ، وَهْيَ تُقْسَمُ إِذَنْ',s2:'ثَلَاثَةً: تَامٌّ، وَكَافٍ، وَحَسَنْ',
 terjemah:'… dan ibtida\'. Waqaf itu dibagi menjadi tiga: tam, kafi, dan hasan.',
 mufradat:[['الِابْتِدَاءِ','memulai bacaan',''],['تُقْسَمُ','dibagi',''],['تَامٌّ','sempurna',''],['كَافٍ','cukup',''],['حَسَنْ','baik','']],
 syarah:'Ibtida\' juga harus diketahui, karena memulai dari tempat yang salah bisa merusak makna.\n\nWaqaf yang dipilih (ikhtiyari) dibagi **tiga**: **tam**, **kafi**, dan **hasan**. Definisi masing-masing dijelaskan pada bait 75–76. Waqaf yang tidak termasuk ketiganya adalah **qabih** (bait 77).',
 nukilan:[{ar:'«وَالِابْتِدَاءِ وَهْيَ» أَيِ: الْوُقُوفُ «تُقْسَمُ إِذَنْ ثَلَاثَةً: تَامٌّ، وَكَافٍ، وَحَسَنْ»',id:'"Dan ibtida\'. Ia", yaitu waqaf, "dibagi menjadi tiga: tam, kafi, dan hasan."',...DQ(177)}],
 tahqiq:'Selain waqaf ikhtiyari, ulama menyebut **waqaf idhthirari** (terpaksa: kehabisan napas, batuk), **waqaf ikhtibari** (untuk menguji/mengajarkan), dan **waqaf intizhari** (menunggu, untuk menghimpun qira\'at).',
 contoh:[],
 mindmap:MM('Bait 74',['Ibtida\' juga penting'],['Waqaf ikhtiyari',['Tam','Kafi','Hasan']],['Selebihnya','Qabih (bait 77)'])
});

B({n:75,judul:'Hakikat tam dan kafi',
 s1:'وَهْيَ لِمَا تَمَّ فَإِنْ لَمْ يُوجَدِ',s2:'تَعَلُّقٌ - أَوْ كَانَ مَعْنًى - فَابْتَدِي',
 terjemah:'Ketiganya untuk (kalimat) yang telah sempurna. Bila tidak ada keterkaitan, atau (keterkaitannya) hanya dalam makna, maka mulailah (dari sesudahnya).',
 mufradat:[['لِمَا تَمَّ','yang sempurna (maknanya)',''],['تَعَلُّقٌ','keterkaitan','lafazh atau makna'],['أَوْ كَانَ مَعْنًى','atau hanya makna','bukan lafazh'],['فَابْتَدِي','maka mulailah','dari kata sesudahnya']],
 syarah:'Ketiga waqaf ini dilakukan pada kalimat yang **telah sempurna maknanya**. Lalu dilihat hubungannya dengan sesudahnya:\n• **Tidak ada keterkaitan** sama sekali, baik lafazh maupun makna: **waqaf tam**. Boleh waqaf dan boleh memulai dari sesudahnya.\n• **Ada keterkaitan makna saja**, tidak lafazh: **waqaf kafi**. Juga boleh waqaf dan memulai dari sesudahnya.\n\nAl-Anshari menyebut bahwa waqaf tam banyak terdapat di akhir ayat dan akhir kisah.',
 nukilan:[{ar:'«فَإِنْ لَمْ يُوجَدْ تَعَلُّقٌ» بِمَا بَعْدَهُ لَا لَفْظًا وَلَا مَعْنًى «أَوْ كَانَ» فِيهِ تَعَلُّقٌ بِهِ «مَعْنًى» لَا لَفْظًا «فَابْتَدِي» بِمَا بَعْدَهُ',id:'"Bila tidak ada keterkaitan" dengan sesudahnya, baik lafazh maupun makna, "atau ada" keterkaitan dengannya "dalam makna" saja, bukan lafazh, "maka mulailah" dari sesudahnya.',...DQ(179)}],
 tahqiq:'Contoh **tam**: ﴿وَأُولَئِكَ هُمُ الْمُفْلِحُونَ﴾ (Al-Baqarah: 5), lalu dimulai ﴿إِنَّ الَّذِينَ كَفَرُوا﴾. Contoh **kafi**: ﴿لَا رَيْبَ فِيهِ﴾ lalu ﴿هُدًى لِلْمُتَّقِينَ﴾ (masih bersambung makna).',
 contoh:[{ayat:'أُولَئِكَ عَلَى هُدًى مِنْ رَبِّهِمْ وَأُولَئِكَ هُمُ الْمُفْلِحُونَ',hl:'الْمُفْلِحُونَ',surah:'QS. Al-Baqarah: 5',ket:'Waqaf tam: akhir sifat orang beriman.'}],
 mindmap:MM('Bait 75',['Syarat','Kalimat sempurna'],['Tam',['Tanpa kaitan lafazh & makna','Waqaf + ibtida\' sesudahnya']],['Kafi',['Kaitan makna saja','Waqaf + ibtida\' sesudahnya']])
});

B({n:76,judul:'Waqaf hasan',
 s1:'فَالتَّامُّ، فَالْكَافِي، وَلَفْظًا فَامْنَعَنْ',s2:'إِلَّا رُؤُوسَ الْآيِ جَوِّزْ، فَالْحَسَنْ',
 terjemah:'Maka itulah tam, lalu kafi. Bila (keterkaitannya) secara lafazh, maka cegahlah (ibtida\' sesudahnya), kecuali pada kepala-kepala ayat, bolehkanlah; itulah hasan.',
 mufradat:[['فَالتَّامُّ، فَالْكَافِي','itulah tam, lalu kafi','urutan sesuai bait sebelumnya'],['وَلَفْظًا','dan bila (terkait) secara lafazh',''],['فَامْنَعَنْ','cegahlah','ibtida\' dari sesudahnya'],['رُؤُوسَ الْآيِ','kepala ayat',''],['جَوِّزْ','bolehkanlah','']],
 syarah:'**فَالتَّامُّ فَالْكَافِي** adalah penamaan dua jenis pada bait sebelumnya: yang tanpa kaitan adalah tam, dan yang berkaitan makna adalah kafi.\n\nBila kalimat sudah sempurna tetapi **berkaitan secara lafazh** (i\'rab) dengan sesudahnya, itulah **waqaf hasan**. Boleh waqaf, tetapi **tidak boleh memulai** dari kata sesudahnya; harus mengulang dari kata sebelumnya. Contoh: ﴿الْحَمْدُ لِلَّهِ﴾ lalu ﴿رَبِّ الْعَالَمِينَ﴾ (sifat bagi lafzhul jalalah).\n\n**Pengecualian**: bila waqaf hasan terjadi di **kepala ayat**, ibtida\' dari sesudahnya **dibolehkan**, karena waqaf di kepala ayat adalah sunnah, berdasarkan hadits Ummu Salamah tentang bacaan Nabi ﷺ yang berhenti di setiap ayat.',
 nukilan:[{ar:'«فَالتَّامُّ فَالْكَافِي وَلَفْظًا فَامْنَعَنْ إِلَّا رُؤُوسَ الْآيِ جَوِّزْ فَالْحَسَنْ»',id:'Teks bait: tam, lalu kafi; bila terkait secara lafazh maka cegahlah (ibtida\'), kecuali kepala ayat, bolehkanlah; itulah hasan.',...DQ(179)}],
 tahqiq:'Hadits Ummu Salamah رضي الله عنها: Rasulullah ﷺ memutus bacaannya ayat demi ayat: «بِسْمِ اللَّهِ الرَّحْمَنِ الرَّحِيمِ» lalu berhenti, «الْحَمْدُ لِلَّهِ رَبِّ الْعَالَمِينَ» lalu berhenti (HR. Abu Dawud dan at-Tirmidzi). Para ulama berbeda pendapat apakah berhenti di setiap kepala ayat itu sunnah secara mutlak, atau hanya bila tidak sangat berkaitan dengan sesudahnya.',
 contoh:[{ayat:'الْحَمْدُ لِلَّهِ رَبِّ الْعَالَمِينَ',hl:'الْحَمْدُ لِلَّهِ',surah:'QS. Al-Fatihah: 2',ket:'Waqaf pada لِلَّهِ: hasan; ibtida\' harus mengulang.'}],
 mindmap:MM('Bait 76',['Penamaan',['Tam','Kafi']],['Hasan',['Kaitan lafazh','Waqaf boleh','Ibtida\' mengulang']],['Kepala ayat',['Ibtida\' sesudahnya boleh','Hadits Ummu Salamah']]),
 syaikh:SYJ(10,[{t:'Empat taksonomi waqaf ikhtiyari',k:'(1) **Tam**: kalimat sempurna tanpa kaitan lafazh maupun makna dengan sesudahnya (banyak di akhir surah atau akhir kisah). (2) **Kafi**: susunan i\'rab tuntas, tetapi masih terkait tema makna. (3) **Hasan**: memberi faidah makna tetapi terkait i\'rab dengan sesudahnya; tidak boleh memulai dari sesudahnya kecuali di kepala ayat (hadits Ummu Salamah). (4) **Qabih**: merusak atau memutarbalikkan makna.'}])
});

B({n:77,judul:'Waqaf qabih',
 s1:'وَغَيْرُ مَا تَمَّ: قَبِيحٌ، وَلَهُ','s2':'يُوقَفُ مُضْطَرًّا، وَيُبْدَا قَبْلَهُ',
 terjemah:'Waqaf pada yang belum sempurna adalah qabih (buruk); padanya hanya diwaqafkan karena terpaksa, dan dimulai dari sebelumnya.',
 mufradat:[['غَيْرُ مَا تَمَّ','yang belum sempurna',''],['قَبِيحٌ','buruk',''],['يُوقَفُ مُضْطَرًّا','diwaqafkan karena terpaksa','napas habis, batuk, lupa'],['يُبْدَا قَبْلَهُ','dimulai dari sebelumnya','mengulang']],
 syarah:'Waqaf pada kalimat yang **belum sempurna maknanya** adalah **qabih**. Contoh: waqaf pada mudhaf tanpa mudhaf ilaih (بِسْمِ), pada maushuf tanpa sifat yang menyempurnakannya, atau pada ma\'thuf \'alaih tanpa ma\'thuf-nya.\n\nWaqaf seperti ini hanya dibolehkan **karena terpaksa** (napas habis, batuk, lupa). Al-Anshari menyebut bahwa dalam satu naskah tertulis «يُوقَفُ», dan dalam naskah lain «الْوَقْفُ». Setelah itu qari\' **harus memulai dari kata sebelumnya** yang membuat maknanya benar.\n\nYang paling buruk adalah waqaf atau ibtida\' yang **mengubah makna** menjadi menyimpang, seperti waqaf pada ﴿إِنَّ اللَّهَ لَا يَسْتَحْيِي﴾, atau ibtida\' dari ﴿إِنَّ اللَّهَ فَقِيرٌ﴾.',
 nukilan:[{ar:'«وَلَهُ» أَيْ: لِلْقَارِئِ الْوَقْفُ عَلَى ذَلِكَ، وَفِي نُسْخَةٍ «يُوقَفُ» ... «مُضْطَرًّا» لِعِيٍّ أَوْ لِضِيقِ نَفَسٍ أَوْ غَيْرِهِ «وَ» لَكِنْ «يُبْدَأُ» بِمَا «قَبْلَهُ»',id:'"Dan baginya", yaitu bagi qari\', boleh waqaf di situ (dalam naskah lain: "diwaqafkan") "karena terpaksa", karena kelelahan, sesak napas, atau lainnya; "tetapi dimulai" dari "sebelumnya".',...DQ(185)}],
 tahqiq:'Al-Anshari juga menegaskan: bila qari\' waqaf pada ﴿لَقَدْ كَفَرَ الَّذِينَ قَالُوا﴾, ia tidak boleh memulai dengan ﴿إِنَّ اللَّهَ فَقِيرٌ﴾ atau ﴿إِنَّ اللَّهَ ثَالِثُ ثَلَاثَةٍ﴾; ia harus memulai dari kata yang diwaqafkan atau sebelumnya. Bila tidak, ia telah keliru.',
 contoh:[{ayat:'إِنَّ اللَّهَ لَا يَسْتَحْيِي أَنْ يَضْرِبَ مَثَلًا',hl:'لَا يَسْتَحْيِي',surah:'QS. Al-Baqarah: 26',ket:'Waqaf pada يَسْتَحْيِي: sangat qabih.'}],
 mindmap:MM('Bait 77',['Qabih',['Makna belum sempurna','Mudhaf tanpa ilaih…']],['Boleh bila darurat',['Napas, batuk']],['Lalu','Mulai dari sebelumnya'],['Paling buruk','Mengubah makna']),
 syaikh:SYJ(10,[{t:'Waqaf dan akidah',k:'Pemenggalan waqaf pernah dipakai kelompok teologis untuk melegitimasi doktrin. Kaum Mu\'tazilah memutus waqaf pada Al-Qashash: 68 (﴿وَرَبُّكَ يَخْلُقُ مَا يَشَاءُ﴾ lalu memulai ﴿وَيَخْتَارُ مَا كَانَ لَهُمُ الْخِيَرَةُ﴾) untuk mendukung paham bahwa manusia menciptakan perbuatannya sendiri.'}])
});

B({n:78,judul:'Tidak ada waqaf wajib atau haram',
 s1:'وَلَيْسَ فِي الْقُرْآنِ مِنْ وَقْفٍ وَجَبْ',s2:'وَلَا حَرَامٌ غَيْرُ مَا لَهُ سَبَبْ',
 terjemah:'Tidak ada dalam Al-Qur\'an waqaf yang wajib, dan tidak ada yang haram, kecuali yang memiliki sebab.',
 mufradat:[['مِنْ','tambahan (zaidah)','penegasan'],['وَجَبْ','wajib','naskah lain: يَجِبُ'],['حَرَامٌ','haram',''],['مَا لَهُ سَبَبْ','yang memiliki sebab','seperti niat merusak makna']],
 syarah:'Al-Anshari menjelaskan: tidak ada waqaf yang **wajib** sehingga yang meninggalkannya berdosa, dan tidak ada waqaf yang **haram** sehingga yang melakukannya berdosa. Istilah "wajib" dan "haram" yang dipakai ulama waqaf (seperti as-Sajawandi) bermakna **ketentuan ahli fan**, bukan hukum syar\'i.\n\nPengecualiannya adalah waqaf yang memiliki **sebab** yang menjadikannya haram, seperti **sengaja** waqaf pada tempat yang merusak makna dengan maksud yang buruk, atau tanpa darurat. Itu haram karena niat dan akibatnya.',
 nukilan:[{ar:'«وَلَيْسَ فِي الْقُرْآنِ مِنْ» زَائِدَةٌ «وَقْفٍ وَجَبْ» وَفِي نُسْخَةٍ «يَجِبُ»، حَتَّى إِذَا تَرَكَهُ الْقَارِئُ يَأْثَمُ',id:'"Tidak ada dalam Al-Qur\'an" (مِنْ adalah tambahan) "waqaf yang wajib", dalam naskah lain «يَجِبُ», dalam arti bila qari\' meninggalkannya ia berdosa.',...DQ(186)}],
 tahqiq:'Tanda-tanda waqaf dalam mushaf (مـ untuk lazim, لا untuk larangan, dsb.) adalah **ijtihad ulama** untuk membimbing pembaca, bukan hukum syar\'i yang mengikat. Namun mengikutinya adalah adab dan keselamatan makna.',
 contoh:[],
 mindmap:MM('Bait 78',['Tidak ada',['Waqaf wajib syar\'i','Waqaf haram syar\'i']],['Kecuali','Ada sebab: sengaja merusak makna'],['Tanda mushaf','Ijtihad ulama']),
 syaikh:SYJ(10,[{t:'Riwayat "waqfat Jibril"',k:'Riwayat yang mengkhususkan 17 tempat waqaf dengan klaim Jibril selalu berhenti di sana (waqfat Jibril) **terputus sanadnya** (munqathi\') dan tidak dapat dijadikan dasar hukum syariat.'}])
});

BAB({id:'maqthu',title:'Maqthu\' & Maushul',ar:'بَابُ الْمَقْطُوعِ وَالْمَوْصُولِ',from:79,to:93,
 mindmap:MM('Maqthu\' & maushul',['أَنْ لَا: 10 tempat terpisah'],['إِنْ مَا، عَنْ مَا، مِنْ مَا'],['أَمْ مَنْ، حَيْثُ مَا، أَنْ لَمْ'],['إِنَّ مَا، أَنَّ مَا'],['كُلِّ مَا، بِئْسَمَا'],['فِي مَا: 11 terpisah'],['أَيْنَمَا'],['إِلَّمْ، أَلَّنْ، كَيْلَا'],['عَنْ مَنْ، يَوْمَ هُمْ'],['مَالِ هَذَا…، لَاتَ حِينَ'],['Selalu bersambung',['وَزَنُوهُمْ، كَالُوهُمْ','الْ، هَا، يَا']])});

B({n:79,judul:'Mengenal maqthu\', maushul, dan ta\'',
 s1:'وَاعْرِفْ لِمَقْطُوعٍ وَمَوْصُولٍ وَتَا',s2:'فِي الْمُصْحَفِ الْإِمَامِ فِيمَا قَدْ أَتَى',
 terjemah:'Kenalilah (kata-kata) yang terpisah dan bersambung, serta ta\' (ta\'nits yang ditulis panjang), dalam Mushaf al-Imam, sebagaimana yang telah datang (berikut).',
 mufradat:[['اعْرِفْ لِمَقْطُوعٍ','kenalilah yang terpisah','lam tambahan untuk penegasan'],['تَا','ta\' (ta\'nits mabsuthah)','dibahas di bab berikut'],['الْمُصْحَفِ الْإِمَامِ','Mushaf al-Imam','mushaf \'Utsman']],
 syarah:'Karena qari\' memerlukan pengetahuan ini untuk **waqaf**, penazham menjelaskan **maqthu\' dan maushul** serta **ta\' ta\'nits** yang ditulis panjang, sesuai **Mushaf al-Imam**.\n\nAl-Anshari menafsirkan Mushaf al-Imam sebagai mushaf yang dibuat \'Utsman untuk dirinya sendiri. Muhaqqiq menukil Mulla \'Ali al-Qari: yang lebih tepat, maksudnya adalah **jenis** mushaf \'Utsmani secara umum, mencakup yang ia buat untuk dirinya dan yang dikirim ke berbagai negeri.\n\n**Faedah praktis**: kata yang ditulis **terpisah** boleh diwaqafkan pada kata pertamanya (ketika darurat atau ikhtibar), sedangkan yang **bersambung** hanya diwaqafkan pada kata terakhir.',
 nukilan:[{ar:'وَلَمَّا كَانَ الْقَارِئُ يَحْتَاجُ فِي الْوَقْفِ إِلَى مَعْرِفَةِ الْمَقْطُوعِ وَالْمَوْصُولِ بَيَّنَهُمَا بِقَوْلِهِ',id:'Karena qari\' memerlukan pengetahuan tentang maqthu\' dan maushul untuk waqaf, penazham menjelaskan keduanya dengan baitnya.',...DQ(187)}],
 tahqiq:'Faedah lain dari ilmu ini: mengetahui cara **menulis** mushaf sesuai rasm \'Utsmani, yang wajib diikuti menurut jumhur ulama.',
 contoh:[],
 mindmap:MM('Bait 79',['Tujuan','Ketepatan waqaf'],['Mushaf al-Imam',['Mushaf \'Utsman','Atau jenis mushaf \'Utsmani']],['Faedah',['Terpisah: boleh waqaf pada kata pertama','Bersambung: waqaf pada akhirnya']])
});

B({n:80,judul:'أَنْ لَا yang ditulis terpisah (1)',
 s1:'فَاقْطَعْ بِعَشْرِ كَلِمَاتٍ: (أَنْ لَا)',s2:'مَعْ: (مَلْجَأَ) وَ(لَا إِلَهَ إِلَّا)',
 terjemah:'Pisahkanlah أَنْ لَا pada sepuluh tempat: bersama مَلْجَأَ dan لَا إِلَهَ إِلَّا …',
 mufradat:[['فَاقْطَعْ','pisahkanlah',''],['بِعَشْرِ كَلِمَاتٍ','di sepuluh tempat',''],['مَلْجَأَ','tempat berlindung','At-Taubah: 118'],['لَا إِلَهَ إِلَّا','tiada tuhan selain','Hud: 14']],
 syarah:'**أَنْ** (dengan nun) dipisahkan dari **لَا** nafiyah di **sepuluh tempat**. Dua yang pertama:\n1. ﴿وَظَنُّوا أَنْ لَا مَلْجَأَ مِنَ اللَّهِ﴾ (At-Taubah: 118).\n2. ﴿وَأَنْ لَا إِلَهَ إِلَّا هُوَ﴾ (Hud: 14).\n\nDelapan sisanya pada bait 81–82. Selain sepuluh tempat ini, ditulis **bersambung**: ﴿أَلَّا﴾, misalnya ﴿أَلَّا تَعْلُوا عَلَيَّ﴾ di An-Naml.',
 nukilan:[{ar:'... بِأَنْ تَرْسُمَهَا مَقْطُوعَةً عَنْ لَا النَّافِيَةِ فِي عَشَرَةِ مَوَاضِعَ ... «أَنْ لَا مَعَ مَلْجَأَ» فِي التَّوْبَةِ',id:'… dengan menuliskannya terpisah dari لَا nafiyah di sepuluh tempat … «أَنْ لَا» bersama «مَلْجَأَ» di At-Taubah.',...DQ(188)}],
 tahqiq:'**Khilaf** pada ﴿أَلَّا إِلَهَ إِلَّا أَنْتَ﴾ (Al-Anbiya\': 87): dalam sebagian mushaf ditulis terpisah, dalam sebagian lain bersambung; mushaf Madinah menulisnya bersambung.',
 contoh:[{ayat:'وَظَنُّوا أَنْ لَا مَلْجَأَ مِنَ اللَّهِ إِلَّا إِلَيْهِ',hl:'أَنْ لَا',surah:'QS. At-Taubah: 118',ket:'Terpisah.'}],
 mindmap:MM('Bait 80',['أَنْ لَا terpisah (10)',['1. مَلْجَأَ (At-Taubah)','2. لَا إِلَهَ إِلَّا (Hud)','3–10: bait 81–82']],['Selebihnya','أَلَّا bersambung'])
});

B({n:81,judul:'أَنْ لَا yang ditulis terpisah (2)',
 s1:'وَ(تَعْبُدُوا) يَاسِينَ، ثَانِي هُودَ، (لَا','s2':'يُشْرِكْنَ) (تُشْرِكْ) (يَدْخُلَنْ) (تَعْلُوا عَلَى)',
 terjemah:'(Juga) تَعْبُدُوا di Yasin dan yang kedua di Hud, لَا يُشْرِكْنَ, تُشْرِكْ, يَدْخُلَنَّهَا, dan تَعْلُوا عَلَى …',
 mufradat:[['تَعْبُدُوا يَاسِينَ','Yasin: 60',''],['ثَانِي هُودَ','Hud: 26','yang kedua'],['لَا يُشْرِكْنَ','Al-Mumtahanah: 12',''],['تُشْرِكْ','Al-Hajj: 26',''],['يَدْخُلَنْ','Al-Qalam: 24',''],['تَعْلُوا عَلَى','Ad-Dukhan: 19','']],
 syarah:'Lanjutan tempat-tempat أَنْ لَا terpisah:\n3. ﴿أَنْ لَا تَعْبُدُوا الشَّيْطَانَ﴾ (Yasin: 60).\n4. ﴿أَنْ لَا تَعْبُدُوا إِلَّا اللَّهَ إِنِّي أَخَافُ﴾ (Hud: 26), yang kedua di Hud. Yang pertama (Hud: 2) bersambung.\n5. ﴿عَلَى أَنْ لَا يُشْرِكْنَ بِاللَّهِ﴾ (Al-Mumtahanah: 12).\n6. ﴿أَنْ لَا تُشْرِكْ بِي شَيْئًا﴾ (Al-Hajj: 26).\n7. ﴿أَنْ لَا يَدْخُلَنَّهَا الْيَوْمَ﴾ (Al-Qalam: 24).\n8. ﴿وَأَنْ لَا تَعْلُوا عَلَى اللَّهِ﴾ (Ad-Dukhan: 19).',
 nukilan:[{ar:'«وَتَعْبُدُوا يَاسِينَ ثَانِي هُودَ» ... ﴿أَنْ لَا تَعْبُدُوا الشَّيْطَانَ﴾ فِي يس ... ﴿أَنْ لَا تَعْبُدُوا إِلَّا اللَّهَ﴾',id:'"Dan تَعْبُدُوا di Yasin dan yang kedua di Hud": ﴿أَنْ لَا تَعْبُدُوا الشَّيْطَانَ﴾ di Yasin, dan ﴿أَنْ لَا تَعْبُدُوا إِلَّا اللَّهَ﴾ (Hud: 26).',...DQ(189)}],
 tahqiq:'Bedakan ﴿تَعْلُوا عَلَى اللَّهِ﴾ (Ad-Dukhan, terpisah) dari ﴿أَلَّا تَعْلُوا عَلَيَّ﴾ (An-Naml: 31, bersambung).',
 contoh:[{ayat:'أَلَمْ أَعْهَدْ إِلَيْكُمْ يَا بَنِي آدَمَ أَنْ لَا تَعْبُدُوا الشَّيْطَانَ',hl:'أَنْ لَا',surah:'QS. Yasin: 60',ket:'Terpisah.'}],
 mindmap:MM('Bait 81',['3. تَعْبُدُوا (Yasin)','4. Hud kedua',['5–8',['يُشْرِكْنَ','تُشْرِكْ','يَدْخُلَنَّهَا','تَعْلُوا عَلَى (Ad-Dukhan)']]])
});

B({n:82,judul:'أَنْ لَا (3), إِنْ مَا, dan عَنْ مَا',
 s1:'(أَنْ لَا يَقُولُوا، لَا أَقُولَ). (إِنْ مَا):',s2:'بِالرَّعْدِ. وَالْمَفْتُوحَ صِلْ. وَ(عَنْ مَا)',
 terjemah:'(Juga) أَنْ لَا يَقُولُوا dan لَا أَقُولَ. (Pisahkan) إِنْ مَا di Ar-Ra\'d; yang berfathah sambunglah. Dan عَنْ مَا …',
 mufradat:[['أَنْ لَا يَقُولُوا','Al-A\'raf: 169',''],['لَا أَقُولَ','Al-A\'raf: 105',''],['إِنْ مَا بِالرَّعْدِ','Ar-Ra\'d: 40','وَإِنْ مَا نُرِيَنَّكَ'],['الْمَفْتُوحَ صِلْ','أَمَّا: bersambung','']],
 syarah:'Dua tempat terakhir أَنْ لَا terpisah:\n9. ﴿أَنْ لَا يَقُولُوا عَلَى اللَّهِ إِلَّا الْحَقَّ﴾ (Al-A\'raf: 169).\n10. ﴿حَقِيقٌ عَلَى أَنْ لَا أَقُولَ عَلَى اللَّهِ إِلَّا الْحَقَّ﴾ (Al-A\'raf: 105).\n\n**إِنْ مَا** (hamzah kasrah, nun sukun) dipisah hanya di **Ar-Ra\'d**: ﴿وَإِنْ مَا نُرِيَنَّكَ﴾ (40). Selain itu bersambung: ﴿وَإِمَّا نُرِيَنَّكَ﴾.\n\n**أَمَّا** (hamzah fathah) selalu **bersambung**: ﴿أَمَّا اشْتَمَلَتْ﴾.\n\n**عَنْ مَا** dilanjutkan pada bait berikutnya.',
 nukilan:[{ar:'«أَنْ لَا يَقُولُوا» ... «لَا أَقُولَ» ... «إِنْ مَا بِالرَّعْدِ» ... ﴿وَإِنْ مَا نُرِيَنَّكَ﴾ «وَالْمَفْتُوحَ صِلْ»',id:'"أَنْ لَا يَقُولُوا", "لَا أَقُولَ", "إِنْ مَا di Ar-Ra\'d" (﴿وَإِنْ مَا نُرِيَنَّكَ﴾), "dan yang berfathah sambunglah".',...DQ(189)}],
 tahqiq:'Rekap **أَنْ لَا** terpisah (10): At-Taubah 118, Hud 14, Yasin 60, Hud 26, Al-Mumtahanah 12, Al-Hajj 26, Al-Qalam 24, Ad-Dukhan 19, Al-A\'raf 169, Al-A\'raf 105.',
 contoh:[{ayat:'وَإِنْ مَا نُرِيَنَّكَ بَعْضَ الَّذِي نَعِدُهُمْ',hl:'وَإِنْ مَا',surah:'QS. Ar-Ra\'d: 40',ket:'Terpisah.'}],
 mindmap:MM('Bait 82',['أَنْ لَا (9–10)',['يَقُولُوا','أَقُولَ (Al-A\'raf)']],['إِنْ مَا',['Terpisah: Ar-Ra\'d','Lainnya: إِمَّا']],['أَمَّا','Selalu bersambung'],['عَنْ مَا','→ bait 83'])
});

B({n:83,judul:'عَنْ مَا, مِنْ مَا, dan أَمْ مَنْ',
 s1:'(نُهُوا) اقْطَعُوا. (مِنْ مَا): بِرُومٍ وَالنِّسَا',s2:'خُلْفُ الْمُنَافِقِينَ. (أَمْ مَنْ): أَسَّسَا',
 terjemah:'… (عَنْ مَا) نُهُوا: pisahkanlah. مِنْ مَا: di Ar-Rum dan An-Nisa\', (dan) khilaf di Al-Munafiqun. أَمْ مَنْ: (pada) أَسَّسَ …',
 mufradat:[['عَنْ مَا نُهُوا','Al-A\'raf: 166','terpisah'],['مِنْ مَا بِرُومٍ','Ar-Rum: 28',''],['وَالنِّسَا','An-Nisa\': 25',''],['خُلْفُ الْمُنَافِقِينَ','khilaf di Al-Munafiqun: 10',''],['أَمْ مَنْ أَسَّسَ','At-Taubah: 109','']],
 syarah:'**عَنْ مَا** terpisah pada ﴿فَلَمَّا عَتَوْا عَنْ مَا نُهُوا عَنْهُ﴾ (Al-A\'raf: 166). Selain itu bersambung: ﴿عَمَّا﴾.\n\n**مِنْ مَا** terpisah pada:\n• ﴿مِنْ مَا مَلَكَتْ أَيْمَانُكُمْ﴾ di **Ar-Rum** (28) dan **An-Nisa\'** (25).\n• **Khilaf** pada ﴿وَأَنْفِقُوا مِنْ مَا رَزَقْنَاكُمْ﴾ (Al-Munafiqun: 10).\nSelain itu bersambung: ﴿مِمَّا﴾.\n\n**أَمْ مَنْ** terpisah pada ﴿أَمْ مَنْ أَسَّسَ بُنْيَانَهُ﴾ (At-Taubah: 109), dilanjutkan pada bait berikutnya.',
 nukilan:[{ar:'«مِنْ مَا» ... ﴿مِنْ مَا مَلَكَتْ أَيْمَانُكُمْ﴾ «بِرُومٍ» ... «وَالنِّسَا» ... لَكِنْ «خُلْفُ» مَا فِي «الْمُنَافِقِينَ» ثَبَتَ',id:'«مِنْ مَا» pada ﴿مِنْ مَا مَلَكَتْ أَيْمَانُكُمْ﴾ di Ar-Rum dan An-Nisa\'; tetapi khilaf pada yang di Al-Munafiqun tetap ada.',...DQ(192)}],
 tahqiq:'Dalam mushaf Madinah (rasm riwayat Hafsh), ﴿مِنْ مَا رَزَقْنَاكُمْ﴾ di Al-Munafiqun ditulis **terpisah**.',
 contoh:[{ayat:'فَلَمَّا عَتَوْا عَنْ مَا نُهُوا عَنْهُ',hl:'عَنْ مَا',surah:'QS. Al-A\'raf: 166',ket:'Terpisah.'},{ayat:'أَفَمَنْ أَسَّسَ بُنْيَانَهُ … أَمْ مَنْ أَسَّسَ',hl:'أَمْ مَنْ',surah:'QS. At-Taubah: 109',ket:'Terpisah.'}],
 mindmap:MM('Bait 83',['عَنْ مَا','نُهُوا (Al-A\'raf): terpisah'],['مِنْ مَا',['Ar-Rum','An-Nisa\'','Khilaf: Al-Munafiqun']],['أَمْ مَنْ','أَسَّسَ (At-Taubah) …'])
});

B({n:84,judul:'أَمْ مَنْ, حَيْثُ مَا, أَنْ لَمْ, إِنَّ مَا',
 s1:'فُصِّلَتِ، النِّسَا، وَذِبْحٍ. (حَيْثُ مَا).',s2:'وَ(أَنْ لَمِ) الْمَفْتُوحَ. كَسْرُ (إِنَّ مَا):',
 terjemah:'(أَمْ مَنْ juga terpisah di) Fushshilat, An-Nisa\', dan (surah) adz-Dzibh. (Pisahkan) حَيْثُ مَا dan أَنْ لَمْ yang berfathah. إِنَّ مَا yang berkasrah …',
 mufradat:[['فُصِّلَتِ','Fushshilat: 40','أَمْ مَنْ يَأْتِي آمِنًا'],['النِّسَا','An-Nisa\': 109','أَمْ مَنْ يَكُونُ'],['ذِبْحٍ','Ash-Shaffat: 11','أَمْ مَنْ خَلَقْنَا (surah dzibh: kisah Isma\'il)'],['حَيْثُ مَا','Al-Baqarah: 144, 150',''],['أَنْ لَمْ','yang berfathah','']],
 syarah:'**أَمْ مَنْ** terpisah juga pada:\n• ﴿أَمْ مَنْ يَأْتِي آمِنًا﴾ (Fushshilat: 40).\n• ﴿أَمْ مَنْ يَكُونُ عَلَيْهِمْ وَكِيلًا﴾ (An-Nisa\': 109).\n• ﴿أَمْ مَنْ خَلَقْنَا﴾ (Ash-Shaffat: 11), surah yang memuat **dzibh** (sembelihan Isma\'il).\nSelain itu bersambung: ﴿أَمَّنْ﴾.\n\n**حَيْثُ مَا** selalu terpisah: ﴿وَحَيْثُ مَا كُنْتُمْ﴾.\n\n**أَنْ لَمْ** dengan hamzah fathah selalu terpisah: ﴿ذَلِكَ أَنْ لَمْ يَكُنْ رَبُّكَ﴾. Adapun ﴿فَإِلَّمْ﴾ (Hud: 14) bersambung (bait 90).\n\n**إِنَّ مَا** berkasrah dilanjutkan pada bait 85.',
 nukilan:[{ar:'«أَمْ مَنْ أَسَّسَا» بِأَلِفِ الْإِطْلَاقِ، أَيْ: وَاقْطَعُوا «أَمْ مَنْ» مِنْ قَوْلِهِ ... بِالتَّوْبَةِ ... وَمِنْ قَوْلِهِ: ﴿أَمْ مَنْ يَأْتِي آمِنًا﴾ فِي «فُصِّلَتْ» ... وَمِنْ قَوْلِهِ: ﴿أَمْ مَنْ يَكُونُ عَلَيْهِمْ وَكِيلًا﴾ فِي «النِّسَاءِ»',id:'"أَمْ مَنْ أَسَّسَا" (alif ithlaq): pisahkanlah أَمْ مَنْ dalam At-Taubah, dalam ﴿أَمْ مَنْ يَأْتِي آمِنًا﴾ di Fushshilat, dan ﴿أَمْ مَنْ يَكُونُ عَلَيْهِمْ وَكِيلًا﴾ di An-Nisa\'.',...DQ(193)}],
 tahqiq:'Rekap **أَمْ مَنْ** terpisah (4): At-Taubah 109, Fushshilat 40, An-Nisa\' 109, Ash-Shaffat 11.',
 contoh:[{ayat:'فَاسْتَفْتِهِمْ أَهُمْ أَشَدُّ خَلْقًا أَمْ مَنْ خَلَقْنَا',hl:'أَمْ مَنْ',surah:'QS. Ash-Shaffat: 11',ket:'Terpisah.'}],
 mindmap:MM('Bait 84',['أَمْ مَنْ (4)',['At-Taubah','Fushshilat','An-Nisa\'','Ash-Shaffat']],['حَيْثُ مَا','Selalu terpisah'],['أَنْ لَمْ','Fathah: terpisah'],['إِنَّ مَا','→ bait 85'])
});

B({n:85,judul:'إِنَّ مَا dan أَنَّ مَا',
 s1:'الْأَنْعَامَ. وَالْمَفْتُوحَ: (يَدْعُونَ) مَعَا',s2:'وَخُلْفُ الْأَنْفَالِ وَنَحْلٍ وَقَعَا',
 terjemah:'(إِنَّ مَا berkasrah terpisah di) Al-An\'am. Yang berfathah (أَنَّ مَا terpisah pada) يَدْعُونَ di dua tempat; dan khilaf di Al-Anfal dan An-Nahl terjadi.',
 mufradat:[['الْأَنْعَامَ','Al-An\'am: 134','إِنَّ مَا تُوعَدُونَ لَآتٍ'],['يَدْعُونَ مَعَا','Al-Hajj: 62; Luqman: 30','وَأَنَّ مَا يَدْعُونَ'],['الْأَنْفَالِ','Al-Anfal: 41','وَاعْلَمُوا أَنَّمَا غَنِمْتُمْ'],['نَحْلٍ','An-Nahl: 95','إِنَّمَا عِنْدَ اللَّهِ']],
 syarah:'**إِنَّ مَا** (hamzah kasrah) terpisah hanya pada ﴿إِنَّ مَا تُوعَدُونَ لَآتٍ﴾ (Al-An\'am: 134). Selain itu bersambung: ﴿إِنَّمَا﴾.\n\n**أَنَّ مَا** (hamzah fathah) terpisah pada ﴿وَأَنَّ مَا يَدْعُونَ مِنْ دُونِهِ هُوَ الْبَاطِلُ﴾ di **Al-Hajj** (62) dan **Luqman** (30).\n\n**Khilaf** pada:\n• ﴿وَاعْلَمُوا أَنَّمَا غَنِمْتُمْ﴾ (Al-Anfal: 41).\n• ﴿إِنَّمَا عِنْدَ اللَّهِ هُوَ خَيْرٌ لَكُمْ﴾ (An-Nahl: 95).\nSelain itu bersambung.',
 nukilan:[{ar:'وَ«كَسْرُ إِنَّ مَا» يَعْنِي: وَاقْطَعُوا «إِنَّ مَا» الْمَكْسُورَةَ مِنْ قَوْلِهِ تَعَالَى: ﴿إِنَّ مَا تُوعَدُونَ لَآتٍ﴾ فِي «الْأَنْعَامِ»',id:'"Dan إِنَّ مَا yang berkasrah", yaitu pisahkanlah إِنَّ مَا yang berkasrah dalam ﴿إِنَّ مَا تُوعَدُونَ لَآتٍ﴾ di Al-An\'am.',...DQ(194)}],
 tahqiq:'Mushaf Madinah menulis **Al-Anfal: 41** dan **An-Nahl: 95** dengan **bersambung** (أَنَّمَا، إِنَّمَا).',
 contoh:[{ayat:'إِنَّ مَا تُوعَدُونَ لَآتٍ',hl:'إِنَّ مَا',surah:'QS. Al-An\'am: 134',ket:'Terpisah.'}],
 mindmap:MM('Bait 85',['إِنَّ مَا (kasrah)','Al-An\'am: terpisah'],['أَنَّ مَا (fathah)',['يَدْعُونَ: Al-Hajj, Luqman']],['Khilaf',['Al-Anfal 41','An-Nahl 95']])
});

B({n:86,judul:'كُلِّ مَا dan بِئْسَمَا',
 s1:'وَ(كُلِّ مَا سَأَلْتُمُوهُ)، وَاخْتُلِفْ:',s2:'(رُدُّوا) كَذَا (قُلْ بِئْسَمَا)، وَالْوَصْلَ صِفْ:',
 terjemah:'Dan (pisahkan) كُلِّ مَا سَأَلْتُمُوهُ; dan diperselisihkan pada رُدُّوا, demikian pula قُلْ بِئْسَمَا. Dan sifatilah (dengan) bersambung …',
 mufradat:[['كُلِّ مَا سَأَلْتُمُوهُ','Ibrahim: 34','terpisah'],['رُدُّوا','An-Nisa\': 91','كُلَّمَا رُدُّوا: khilaf'],['قُلْ بِئْسَمَا','Al-Baqarah: 93','khilaf'],['الْوَصْلَ صِفْ','bersambung','→ bait 87']],
 syarah:'**كُلَّ مَا** terpisah pada ﴿وَآتَاكُمْ مِنْ كُلِّ مَا سَأَلْتُمُوهُ﴾ (Ibrahim: 34). **Khilaf** pada ﴿كُلَّمَا رُدُّوا إِلَى الْفِتْنَةِ﴾ (An-Nisa\': 91), dan beberapa tempat lain menurut sebagian ulama. Selain itu bersambung: ﴿كُلَّمَا﴾.\n\n**بِئْسَمَا**: khilaf pada ﴿قُلْ بِئْسَمَا يَأْمُرُكُمْ بِهِ إِيمَانُكُمْ﴾ (Al-Baqarah: 93). Yang bersambung pasti ada pada bait berikutnya (خَلَفْتُمُونِي، اشْتَرَوْا), dan selain itu terpisah: ﴿لَبِئْسَ مَا﴾.',
 nukilan:[{ar:'«وَ» اقْطَعُوا ... ﴿وَآتَاكُمْ مِنْ كُلِّ مَا سَأَلْتُمُوهُ﴾ بِإِبْرَاهِيمَ',id:'Dan pisahkanlah ﴿وَآتَاكُمْ مِنْ كُلِّ مَا سَأَلْتُمُوهُ﴾ di surah Ibrahim.',...DQ(196)}],
 tahqiq:'Mushaf Madinah menulis An-Nisa\': 91 **bersambung** (كُلَّمَا رُدُّوا) dan Al-Baqarah: 93 **bersambung** (بِئْسَمَا).',
 contoh:[{ayat:'وَآتَاكُمْ مِنْ كُلِّ مَا سَأَلْتُمُوهُ',hl:'كُلِّ مَا',surah:'QS. Ibrahim: 34',ket:'Terpisah.'}],
 mindmap:MM('Bait 86',['كُلِّ مَا',['Terpisah: Ibrahim 34','Khilaf: رُدُّوا (An-Nisa\' 91)']],['بِئْسَمَا',['Khilaf: قُلْ بِئْسَمَا','Bersambung pasti: bait 87']])
});

B({n:87,judul:'بِئْسَمَا bersambung; فِي مَا terpisah',
 s1:'(خَلَفْتُمُونِي) وَ(اشْتَرَوْا). (فِي مَا) اقْطَعَا:',s2:'(أُوحِيَ) (أَفَضْتُمْ) (اشْتَهَتْ) (يَبْلُو) مَعَا',
 terjemah:'(Bersambung pada) خَلَفْتُمُونِي dan اشْتَرَوْا. فِي مَا: pisahkanlah pada أُوحِيَ, أَفَضْتُمْ, اشْتَهَتْ, dan لِيَبْلُوَكُمْ (di dua tempat).',
 mufradat:[['خَلَفْتُمُونِي','Al-A\'raf: 150','بِئْسَمَا خَلَفْتُمُونِي'],['اشْتَرَوْا','Al-Baqarah: 90','بِئْسَمَا اشْتَرَوْا'],['أُوحِيَ','Al-An\'am: 145',''],['أَفَضْتُمْ','An-Nur: 14',''],['اشْتَهَتْ','Al-Anbiya\': 102',''],['يَبْلُو مَعَا','Al-Ma\'idah: 48; Al-An\'am: 165','']],
 syarah:'**بِئْسَمَا** bersambung secara pasti pada:\n• ﴿بِئْسَمَا خَلَفْتُمُونِي﴾ (Al-A\'raf: 150).\n• ﴿بِئْسَمَا اشْتَرَوْا بِهِ أَنْفُسَهُمْ﴾ (Al-Baqarah: 90).\n\n**فِي مَا** terpisah pada **sebelas** tempat, empat di antaranya pada bait ini:\n• ﴿قُلْ لَا أَجِدُ فِي مَا أُوحِيَ إِلَيَّ﴾ (Al-An\'am: 145).\n• ﴿فِي مَا أَفَضْتُمْ فِيهِ﴾ (An-Nur: 14).\n• ﴿فِي مَا اشْتَهَتْ أَنْفُسُهُمْ﴾ (Al-Anbiya\': 102).\n• ﴿لِيَبْلُوَكُمْ فِي مَا آتَاكُمْ﴾ di **Al-Ma\'idah** (48) dan **Al-An\'am** (165).',
 nukilan:[{ar:'﴿بِئْسَمَا خَلَفْتُمُونِي﴾ بِالْأَعْرَافِ ... وَ﴿بِئْسَمَا اشْتَرَوْا بِهِ أَنْفُسَهُمْ﴾ بِالْبَقَرَةِ',id:'﴿بِئْسَمَا خَلَفْتُمُونِي﴾ di Al-A\'raf dan ﴿بِئْسَمَا اشْتَرَوْا بِهِ أَنْفُسَهُمْ﴾ di Al-Baqarah (bersambung).',...DQ(198)}],
 tahqiq:'Penulisan **أُوحِيَ** dalam nazham dengan ya\' sukun untuk wazan.',
 contoh:[{ayat:'وَهُمْ فِي مَا اشْتَهَتْ أَنْفُسُهُمْ خَالِدُونَ',hl:'فِي مَا',surah:'QS. Al-Anbiya\': 102',ket:'Terpisah.'}],
 mindmap:MM('Bait 87',['بِئْسَمَا bersambung',['خَلَفْتُمُونِي','اشْتَرَوْا']],['فِي مَا terpisah (1–5)',['أُوحِيَ','أَفَضْتُمْ','اشْتَهَتْ','لِيَبْلُوَكُمْ ×2']])
});

B({n:88,judul:'فِي مَا terpisah (lanjutan)',
 s1:'ثَانِي (فَعَلْنَ)، (وَقَعَتْ)، رُومٌ، كِلَا',s2:'«تَنْزِيلُ»، ظُلَّةٌ، وَغَيْرَهَا صِلَا',
 terjemah:'(Juga) فَعَلْنَ yang kedua, (surah) Al-Waqi\'ah, Ar-Rum, kedua (surah) Tanzil, dan (surah) azh-Zhullah; selain itu sambunglah.',
 mufradat:[['ثَانِي فَعَلْنَ','Al-Baqarah: 240','yang kedua'],['وَقَعَتْ','Al-Waqi\'ah: 61',''],['رُومٌ','Ar-Rum: 28',''],['كِلَا تَنْزِيلُ','Az-Zumar: 3 & 46','dua surah yang dibuka تَنْزِيلُ'],['ظُلَّةٌ','Asy-Syu\'ara\': 146','surah yang menyebut يَوْمِ الظُّلَّةِ']],
 syarah:'Lanjutan **فِي مَا** terpisah:\n6. ﴿فِي مَا فَعَلْنَ فِي أَنْفُسِهِنَّ مِنْ مَعْرُوفٍ﴾ (Al-Baqarah: 240), yang **kedua**. Yang pertama (Al-Baqarah: 234) bersambung.\n7. ﴿وَنُنْشِئَكُمْ فِي مَا لَا تَعْلَمُونَ﴾ (Al-Waqi\'ah: 61).\n8. ﴿فِي مَا رَزَقْنَاكُمْ﴾ (Ar-Rum: 28).\n9–10. Di **Az-Zumar** (dibuka dengan ﴿تَنْزِيلُ الْكِتَابِ﴾): ﴿فِي مَا هُمْ فِيهِ يَخْتَلِفُونَ﴾ (3) dan ﴿فِي مَا كَانُوا فِيهِ يَخْتَلِفُونَ﴾ (46).\n11. ﴿فِي مَا هَاهُنَا آمِنِينَ﴾ (Asy-Syu\'ara\': 146), surah yang memuat kisah **يَوْمِ الظُّلَّةِ**.\n\nSelain sebelas tempat ini, ditulis bersambung: ﴿فِيمَا﴾.',
 nukilan:[{ar:'«وَغَيْرُ ذِي» أَيِ: الْمَوَاضِعِ الْأَحَدَ عَشَرَ نَحْوُ: ﴿فِيمَا فَعَلْنَ فِي أَنْفُسِهِنَّ بِالْمَعْرُوفِ﴾ فِي الْبَقَرَةِ ... «صِلَا» أَيْ: صِلْهُ',id:'"Dan selain ini", yaitu selain sebelas tempat itu, seperti ﴿فِيمَا فَعَلْنَ فِي أَنْفُسِهِنَّ بِالْمَعْرُوفِ﴾ (yang pertama) di Al-Baqarah, "sambunglah".',...DQ(199)}],
 tahqiq:'**Perbedaan naskah**: al-Ihkam (hlm. 70) menulis «كِلَا تَنْزِيلُ، **ظُلَّةٌ**»; naskah yang dipakai Ad-Daqa\'iq menulis «كِلَا تَنْزِيلُ، **شُعَرَا**». Keduanya menunjuk tempat yang sama: Asy-Syu\'ara\': 146. Al-Anshari mencatat khilaf pada sebagian tempat ini (selain Asy-Syu\'ara\'), dan mushaf Madinah memisahkan kesebelasnya.',
 contoh:[{ayat:'أَتُتْرَكُونَ فِي مَا هَاهُنَا آمِنِينَ',hl:'فِي مَا',surah:'QS. Asy-Syu\'ara\': 146',ket:'Terpisah.'}],
 mindmap:MM('Bait 88',['فِي مَا (6–11)',['فَعَلْنَ kedua','Al-Waqi\'ah','Ar-Rum','Az-Zumar ×2','Asy-Syu\'ara\' (ظُلَّة)']],['Selebihnya','فِيمَا bersambung'],['Naskah',['ظُلَّةٌ (al-Ihkam)','شُعَرَا (Ad-Daqa\'iq)']])
});

B({n:89,judul:'أَيْنَمَا',
 s1:'(فَأَيْنَمَا) كَالنَّحْلِ صِلْ، وَمُخْتَلِفْ',s2:'فِي الشُّعَرَا الْأَحْزَابِ وَالنِّسَا وُصِفْ',
 terjemah:'Sambunglah فَأَيْنَمَا (di Al-Baqarah) sebagaimana di An-Nahl; dan (yang) diperselisihkan disifati pada Asy-Syu\'ara\', Al-Ahzab, dan An-Nisa\'.',
 mufradat:[['فَأَيْنَمَا','Al-Baqarah: 115','فَأَيْنَمَا تُوَلُّوا'],['كَالنَّحْلِ','An-Nahl: 76','أَيْنَمَا يُوَجِّهْهُ'],['الشُّعَرَا','Asy-Syu\'ara\': 92','أَيْنَ مَا كُنْتُمْ'],['الْأَحْزَابِ','Al-Ahzab: 61',''],['النِّسَا','An-Nisa\': 78','']],
 syarah:'**أَيْنَمَا** bersambung secara pasti di dua tempat:\n• ﴿فَأَيْنَمَا تُوَلُّوا فَثَمَّ وَجْهُ اللَّهِ﴾ (Al-Baqarah: 115).\n• ﴿أَيْنَمَا يُوَجِّهْهُ لَا يَأْتِ بِخَيْرٍ﴾ (An-Nahl: 76).\n\n**Khilaf** pada tiga tempat:\n• ﴿أَيْنَ مَا كُنْتُمْ تَعْبُدُونَ﴾ (Asy-Syu\'ara\': 92).\n• ﴿أَيْنَمَا ثُقِفُوا﴾ (Al-Ahzab: 61).\n• ﴿أَيْنَمَا تَكُونُوا يُدْرِكْكُمُ الْمَوْتُ﴾ (An-Nisa\': 78).\n\nSelain itu ditulis **terpisah**: ﴿أَيْنَ مَا﴾.',
 nukilan:[{ar:'«فَأَيْنَمَا كَالنَّحْلِ صِلْ» أَيْ: صِلْ ﴿فَأَيْنَمَا تُوَلُّوا﴾ ... كَمَا فِي النَّحْلِ',id:'"Sambunglah فَأَيْنَمَا sebagaimana di An-Nahl", yaitu sambunglah ﴿فَأَيْنَمَا تُوَلُّوا﴾ sebagaimana di An-Nahl.',...DQ(201)}],
 tahqiq:'**Perbedaan naskah**: al-Ihkam menulis «فِي **الشُّعَرَا** الْأَحْزَابِ وَالنِّسَا»; naskah Ad-Daqa\'iq menulis «فِي **الظُّلَّةِ** الْأَحْزَابِ وَالنِّسَا». Keduanya menunjuk Asy-Syu\'ara\'. Mushaf Madinah: Asy-Syu\'ara\' 92 **terpisah**, Al-Ahzab 61 dan An-Nisa\' 78 **bersambung**.',
 contoh:[{ayat:'فَأَيْنَمَا تُوَلُّوا فَثَمَّ وَجْهُ اللَّهِ',hl:'فَأَيْنَمَا',surah:'QS. Al-Baqarah: 115',ket:'Bersambung.'}],
 mindmap:MM('Bait 89',['Bersambung pasti',['Al-Baqarah 115','An-Nahl 76']],['Khilaf',['Asy-Syu\'ara\' 92','Al-Ahzab 61','An-Nisa\' 78']],['Selebihnya','أَيْنَ مَا terpisah'])
});

B({n:90,judul:'فَإِلَّمْ, أَلَّنْ, كَيْلَا',
 s1:'وَصِلْ (فَإِلَّمْ) هُودَ. (أَلَّنْ نَجْعَلَ)',s2:'(نَجْمَعَ). (كَيْلَا): (تَحْزَنُوا) (تَأْسَوْا عَلَى)',
 terjemah:'Sambunglah فَإِلَّمْ di Hud, أَلَّنْ نَجْعَلَ, dan (أَلَّنْ) نَجْمَعَ. كَيْلَا (bersambung) pada تَحْزَنُوا dan تَأْسَوْا عَلَى …',
 mufradat:[['فَإِلَّمْ هُودَ','Hud: 14','فَإِلَّمْ يَسْتَجِيبُوا'],['أَلَّنْ نَجْعَلَ','Al-Kahfi: 48',''],['نَجْمَعَ','Al-Qiyamah: 3','أَلَّنْ نَجْمَعَ'],['كَيْلَا تَحْزَنُوا','Ali \'Imran: 153',''],['تَأْسَوْا عَلَى','Al-Hadid: 23','']],
 syarah:'**إِنْ لَمْ** bersambung pada ﴿فَإِلَّمْ يَسْتَجِيبُوا لَكُمْ﴾ (Hud: 14). Selain itu terpisah.\n\n**أَنْ لَنْ** bersambung pada:\n• ﴿أَلَّنْ نَجْعَلَ لَكُمْ مَوْعِدًا﴾ (Al-Kahfi: 48).\n• ﴿أَلَّنْ نَجْمَعَ عِظَامَهُ﴾ (Al-Qiyamah: 3).\nSelain itu terpisah: ﴿أَنْ لَنْ﴾.\n\n**كَيْ لَا** bersambung pada:\n• ﴿لِكَيْلَا تَحْزَنُوا عَلَى مَا فَاتَكُمْ﴾ (Ali \'Imran: 153).\n• ﴿لِكَيْلَا تَأْسَوْا عَلَى مَا فَاتَكُمْ﴾ (Al-Hadid: 23).\n• Dan dua lagi pada bait berikutnya.',
 nukilan:[{ar:'وَصِلْ «كَيْلَا» مِنْ قَوْلِهِ: ﴿لِكَيْلَا تَحْزَنُوا عَلَى مَا فَاتَكُمْ﴾ بِآلِ عِمْرَانَ ... وَ﴿لِكَيْلَا تَأْسَوْا عَلَى مَا فَاتَكُمْ﴾ بِالْحَدِيدِ',id:'Dan sambunglah «كَيْلَا» dalam ﴿لِكَيْلَا تَحْزَنُوا عَلَى مَا فَاتَكُمْ﴾ di Ali \'Imran dan ﴿لِكَيْلَا تَأْسَوْا عَلَى مَا فَاتَكُمْ﴾ di Al-Hadid.',...DQ(203)}],
 tahqiq:'Kata **فَإِلَّمْ** ditulis tanpa nun; hamzah kasrah lalu lam bertasydid.',
 contoh:[{ayat:'أَيَحْسَبُ الْإِنْسَانُ أَلَّنْ نَجْمَعَ عِظَامَهُ',hl:'أَلَّنْ',surah:'QS. Al-Qiyamah: 3',ket:'Bersambung.'}],
 mindmap:MM('Bait 90',['فَإِلَّمْ','Hud 14 bersambung'],['أَلَّنْ',['Al-Kahfi 48','Al-Qiyamah 3']],['كَيْلَا',['Ali \'Imran 153','Al-Hadid 23','→ bait 91']])
});

B({n:91,judul:'كَيْلَا (lanjutan), عَنْ مَنْ, يَوْمَ هُمْ',
 s1:'حَجٌّ (عَلَيْكَ حَرَجٌ). وَقَطْعُهُمْ:',s2:'(عَنْ مَنْ يَشَاءُ) (مَنْ تَوَلَّى). (يَوْمَ هُمْ)',
 terjemah:'(كَيْلَا bersambung juga di) Al-Hajj dan (pada) عَلَيْكَ حَرَجٌ. Dan mereka memisahkan: عَنْ مَنْ يَشَاءُ, (عَنْ) مَنْ تَوَلَّى, dan يَوْمَ هُمْ …',
 mufradat:[['حَجٌّ','Al-Hajj: 5','لِكَيْلَا يَعْلَمَ'],['عَلَيْكَ حَرَجٌ','Al-Ahzab: 50','لِكَيْلَا يَكُونَ عَلَيْكَ حَرَجٌ'],['عَنْ مَنْ يَشَاءُ','An-Nur: 43',''],['مَنْ تَوَلَّى','An-Najm: 29',''],['يَوْمَ هُمْ','Ghafir: 16; Adz-Dzariyat: 13','']],
 syarah:'**كَيْلَا** bersambung juga pada:\n• ﴿لِكَيْلَا يَعْلَمَ مِنْ بَعْدِ عِلْمٍ شَيْئًا﴾ (Al-Hajj: 5).\n• ﴿لِكَيْلَا يَكُونَ عَلَيْكَ حَرَجٌ﴾ (Al-Ahzab: 50).\nSelain itu terpisah: ﴿كَيْ لَا﴾.\n\n**عَنْ مَنْ** terpisah pada:\n• ﴿وَيَصْرِفُهُ عَنْ مَنْ يَشَاءُ﴾ (An-Nur: 43).\n• ﴿فَأَعْرِضْ عَنْ مَنْ تَوَلَّى﴾ (An-Najm: 29).\n\n**يَوْمَ هُمْ** terpisah pada:\n• ﴿يَوْمَ هُمْ بَارِزُونَ﴾ (Ghafir: 16).\n• ﴿يَوْمَ هُمْ عَلَى النَّارِ يُفْتَنُونَ﴾ (Adz-Dzariyat: 13).\nSelain itu bersambung: ﴿يَوْمَهُمُ﴾.',
 nukilan:[{ar:'«وَقَطْعُهُمْ» أَيِ: الْعُلَمَاءِ ... ﴿عَنْ مَنْ يَشَاءُ﴾ بِالنُّورِ ... ﴿عَنْ مَنْ تَوَلَّى﴾ بِالنَّجْمِ',id:'"Dan pemisahan mereka", yaitu ulama: ﴿عَنْ مَنْ يَشَاءُ﴾ di An-Nur, dan ﴿عَنْ مَنْ تَوَلَّى﴾ di An-Najm.',...DQ(203)}],
 tahqiq:'Kedua **يَوْمَ هُمْ** terpisah karena هُمْ adalah mubtada\' (dhamir munfashil), bukan mudhaf ilaih; berbeda dengan ﴿يَوْمَهُمُ الَّذِي يُوعَدُونَ﴾ yang bersambung.',
 contoh:[{ayat:'يَوْمَ هُمْ بَارِزُونَ',hl:'يَوْمَ هُمْ',surah:'QS. Ghafir: 16',ket:'Terpisah.'}],
 mindmap:MM('Bait 91',['كَيْلَا bersambung',['Al-Hajj 5','Al-Ahzab 50']],['عَنْ مَنْ terpisah',['An-Nur 43','An-Najm 29']],['يَوْمَ هُمْ terpisah',['Ghafir 16','Adz-Dzariyat 13']])
});

B({n:92,judul:'Lam jarr terpisah dan لَاتَ حِينَ',
 s1:'وَ(مَالِ): (هَذَا) وَ(الَّذِينَ) (هَؤُلَا).',s2:'(تَحِينَ): فِي الْإِمَامِ صِلْ، وَوُهِّلَا',
 terjemah:'Dan (lam pada) مَالِ (terpisah pada) هَذَا, الَّذِينَ, dan هَؤُلَاءِ. (Ta\' pada) تَحِينَ: dalam Mushaf al-Imam sambunglah, dan (pendapat itu) dilemahkan.',
 mufradat:[['مَالِ هَذَا','Al-Kahf: 49; Al-Furqan: 7',''],['الَّذِينَ','Al-Ma\'arij: 36','فَمَالِ الَّذِينَ كَفَرُوا'],['هَؤُلَا','An-Nisa\': 78','فَمَالِ هَؤُلَاءِ الْقَوْمِ'],['تَحِينَ','Shad: 3','وَلَاتَ حِينَ'],['وُهِّلَا','dilemahkan','pendapat bersambung dinilai lemah']],
 syarah:'**Lam jarr** pada **مَا لِ** ditulis **terpisah** dari kata sesudahnya di empat tempat:\n• ﴿مَالِ هَذَا الْكِتَابِ﴾ (Al-Kahfi: 49).\n• ﴿مَالِ هَذَا الرَّسُولِ﴾ (Al-Furqan: 7).\n• ﴿فَمَالِ الَّذِينَ كَفَرُوا﴾ (Al-Ma\'arij: 36).\n• ﴿فَمَالِ هَؤُلَاءِ الْقَوْمِ﴾ (An-Nisa\': 78).\nSelain itu lam bersambung dengan kata sesudahnya.\n\nAl-Anshari menyebut perbedaan qurra\' dalam waqaf: Abu \'Amr waqaf pada **مَا**; al-Kisa\'i pada مَا atau pada lam; selainnya pada lam.\n\n**لَاتَ حِينَ** (Shad: 3): Abu \'Ubaid menyatakan bahwa dalam Mushaf al-Imam ta\'-nya bersambung dengan حِينَ (تَحِينَ). Namun pendapat ini **dilemahkan** (وُهِّلَا) oleh ulama lain; yang masyhur, ta\' bersambung dengan لَا (لَاتَ).',
 nukilan:[{ar:'وَأَبُو عَمْرٍو يَقِفُ فِي الْأَرْبَعَةِ ... عَلَى «مَا»، وَالْكِسَائِيُّ عَلَيْهَا وَعَلَى «اللَّامِ»، وَنَافِعٌ وَابْنُ كَثِيرٍ وَابْنُ عَامِرٍ ... (عَلَى اللَّامِ)',id:'Abu \'Amr waqaf pada «مَا» di keempat tempat; al-Kisa\'i padanya dan pada lam; sedangkan Nafi\', Ibnu Katsir, Ibnu \'Amir (dan lainnya) pada lam.',...DQ(206)}],
 tahqiq:'**Bagi Hafsh**: waqaf ikhtibari pada مَالِ هَذَا boleh pada **مَا** atau pada **lam** (مَالِ), dan yang lebih utama pada lam karena ia tertulis bersambung dengan مَا. Pada ﴿وَلَاتَ حِينَ مَنَاصٍ﴾, Hafsh waqaf pada **لَاتَ** dengan ta\'.',
 contoh:[{ayat:'مَالِ هَذَا الْكِتَابِ لَا يُغَادِرُ صَغِيرَةً',hl:'مَالِ هَذَا',surah:'QS. Al-Kahfi: 49',ket:'Lam terpisah dari هَذَا.'}],
 mindmap:MM('Bait 92',['Lam مَالِ terpisah (4)',['Al-Kahfi','Al-Furqan','Al-Ma\'arij','An-Nisa\'']],['Waqaf',['Abu \'Amr: مَا','Lainnya: lam']],['لَاتَ حِينَ',['Klaim تَحِينَ (Abu \'Ubaid)','Dilemahkan']])
});

B({n:93,judul:'Yang selalu bersambung',
 s1:'وَ(وَزَنُوهُمُ) وَ(كَالُوهُمْ) صِلِ',s2:'كَذَا مِنَ (الْ) وَ(هَا) وَ(يَا) لَا تَفْصِلِ',
 terjemah:'Sambunglah وَزَنُوهُمْ dan كَالُوهُمْ; demikian pula (huruf) أَلْ, هَا (tanbih), dan يَا (nida\'), jangan dipisahkan.',
 mufradat:[['وَزَنُوهُمْ، كَالُوهُمْ','Al-Muthaffifin: 3','tanpa alif sesudah wau'],['الْ','alif-lam ta\'rif',''],['هَا','ha\' tanbih','هَأَنْتُمْ، هَؤُلَاءِ'],['يَا','ya\' nida\'','يَأَيُّهَا، يَبْنَؤُمَّ']],
 syarah:'**كَالُوهُمْ أَوْ وَزَنُوهُمْ** (Al-Muthaffifin: 3) ditulis **bersambung** hukumnya, karena tidak ada alif sesudah wau. Maka dhamir **هُمْ** adalah maf\'ul yang bersambung dengan fi\'il, sehingga tidak boleh waqaf pada كَالُوا atau وَزَنُوا.\n\nDemikian pula **alif-lam ta\'rif** (الْ), **ha\' tanbih** (هَا), dan **ya\' nida\'** (يَا) selalu bersambung dengan kata sesudahnya, sehingga tidak boleh dipisahkan dalam waqaf: ﴿هَأَنْتُمْ﴾، ﴿يَأَيُّهَا﴾، ﴿يَبْنَؤُمَّ﴾.',
 nukilan:[{ar:'«وَوَزَنُوهُمْ وَكَالُوهُمْ» بِالْمُطَفِّفِينَ «صِلْ» أَيْ: صِلْهُمَا حُكْمًا لِأَنَّهُمْ لَمْ يَكْتُبُوا بَعْدَ الْوَاوِ أَلِفًا «كَذَا مِنْ الْ» وَلَوْ مُعَرِّفَةً «وَهَا» التَّنْبِيهِ «وَيَا» النِّدَاءِ',id:'"وَزَنُوهُمْ dan كَالُوهُمْ" di Al-Muthaffifin, "sambunglah", yaitu sambunglah keduanya secara hukum karena mereka tidak menulis alif sesudah wau. "Demikian pula أَلْ" (alif-lam ta\'rif), "هَا" tanbih, "dan يَا" nida\'.',...DQ(208)}],
 tahqiq:'Inilah dalil rasm bahwa dalam ﴿وَإِذَا كَالُوهُمْ أَوْ وَزَنُوهُمْ يُخْسِرُونَ﴾, هُمْ adalah **maf\'ul**, bukan taukid bagi fa\'il.',
 contoh:[{ayat:'وَإِذَا كَالُوهُمْ أَوْ وَزَنُوهُمْ يُخْسِرُونَ',hl:'كَالُوهُمْ أَوْ وَزَنُوهُمْ',surah:'QS. Al-Muthaffifin: 3',ket:'Bersambung; tidak waqaf pada كَالُوا.'}],
 mindmap:MM('Bait 93',['كَالُوهُمْ، وَزَنُوهُمْ',['Tanpa alif','هُمْ: maf\'ul']],['Selalu bersambung',['الْ ta\'rif','هَا tanbih','يَا nida\'']])
});

BAB({id:'taat',title:'Ta\' Ta\'nits Mabsuthah',ar:'بَابُ التَّاءَاتِ',from:94,to:100,
 mindmap:MM('Ta\' mabsuthah',['رَحْمَت (7)'],['نِعْمَت (11)'],['لَعْنَت (2)'],['امْرَأَت (7)'],['مَعْصِيَت (2)'],['شَجَرَت (1)'],['سُنَّت (5)'],['قُرَّت، جَنَّت، فِطْرَت، بَقِيَّت، ابْنَت، كَلِمَت'],['Kaidah','Bacaan jamak/mufrad → ta\''])});

B({n:94,judul:'رَحْمَت yang ditulis dengan ta\'',
 s1:'وَ(رَحْمَتُ): الزُّخْرُفِ بِالتَّا زَبَرَهْ',s2:'الْأَعْرَافِ رُومٍ هُودَ كَافِ الْبَقَرَهْ',
 terjemah:'رَحْمَت di Az-Zukhruf ditulis (\'Utsman) dengan ta\', (juga di) Al-A\'raf, Ar-Rum, Hud, Kaf (Maryam), dan Al-Baqarah.',
 mufradat:[['زَبَرَهْ','menulisnya','dhamir: \'Utsman رضي الله عنه'],['الزُّخْرُفِ','Az-Zukhruf: 32 (dua)',''],['الْأَعْرَافِ','Al-A\'raf: 56',''],['رُومٍ','Ar-Rum: 50',''],['هُودَ','Hud: 73',''],['كَافِ','Maryam: 2','surah كهيعص'],['الْبَقَرَهْ','Al-Baqarah: 218','']],
 syarah:'**رَحْمَت** ditulis dengan **ta\' mabsuthah** di **tujuh** tempat:\n1–2. ﴿أَهُمْ يَقْسِمُونَ رَحْمَتَ رَبِّكَ ... وَرَحْمَتُ رَبِّكَ خَيْرٌ﴾ (Az-Zukhruf: 32), dua kali.\n3. ﴿إِنَّ رَحْمَتَ اللَّهِ قَرِيبٌ﴾ (Al-A\'raf: 56).\n4. ﴿فَانْظُرْ إِلَى آثَارِ رَحْمَتِ اللَّهِ﴾ (Ar-Rum: 50).\n5. ﴿رَحْمَتُ اللَّهِ وَبَرَكَاتُهُ﴾ (Hud: 73).\n6. ﴿ذِكْرُ رَحْمَتِ رَبِّكَ﴾ (Maryam: 2), surah yang dibuka dengan **كهيعص**.\n7. ﴿أُولَئِكَ يَرْجُونَ رَحْمَتَ اللَّهِ﴾ (Al-Baqarah: 218).\n\nSelain itu ditulis dengan ta\' marbuthah. **Faedah**: Hafsh waqaf pada tempat-tempat ini dengan **ta\'**, sedangkan sebagian qurra\' (Ibnu Katsir, Abu \'Amr, al-Kisa\'i, Ya\'qub) waqaf dengan ha\'.',
 nukilan:[{ar:'«وَرَحْمَتُ الزُّخْرُفِ بِالتَّا» لَا بِالْهَاءِ «زَبَرَهْ» أَيْ: كَتَبَهُ عُثْمَانُ رَضِيَ اللَّهُ عَنْهُ',id:'"Dan رَحْمَت di Az-Zukhruf dengan ta\'", bukan dengan ha\', "ia menulisnya", yaitu \'Utsman رضي الله عنه menulisnya.',...DQ(213)},
  {ar:'فَائِدَةُ هَذَا الْبَحْثِ مَعْرِفَةُ الْقَارِئِ كَيْفِيَّةَ الْوُقُوفِ وَكَيْفِيَّةَ الرَّسْمِ لِكِتَابَةِ الْمَصَاحِفِ',id:'Faedah pembahasan ini: qari\' mengetahui cara waqaf dan cara rasm untuk menulis mushaf.',...DQ(213,true)}],
 tahqiq:'Kaidah waqaf bagi Hafsh: setiap ta\' ta\'nits yang ditulis **mabsuthah** diwaqafkan dengan **ta\'**, dan yang **marbuthah** diwaqafkan dengan **ha\'**.',
 contoh:[{ayat:'ذِكْرُ رَحْمَتِ رَبِّكَ عَبْدَهُ زَكَرِيَّا',hl:'رَحْمَتِ',surah:'QS. Maryam: 2',ket:'Ta\' mabsuthah; waqaf dengan ta\'.'}],
 mindmap:MM('Bait 94',['رَحْمَت (7)',['Az-Zukhruf ×2','Al-A\'raf','Ar-Rum','Hud','Maryam','Al-Baqarah']],['Waqaf Hafsh','Dengan ta\''])
});

B({n:95,judul:'نِعْمَت yang ditulis dengan ta\' (1)',
 s1:'(نِعْمَتُ)هَا: ثَلَاثُ نَحْلٍ، إِبْرَهَمْ',s2:'مَعًا - أَخِيرَاتٌ، عُقُودُ الثَّانِ: «هَمّْ»',
 terjemah:'نِعْمَت-nya: tiga yang terakhir di An-Nahl, dua di Ibrahim, dan yang kedua di Al-\'Uqud (Al-Ma\'idah) pada «هَمَّ».',
 mufradat:[['ثَلَاثُ نَحْلٍ','tiga di An-Nahl','72, 83, 114'],['إِبْرَهَمْ مَعًا','dua di Ibrahim','28, 34'],['أَخِيرَاتٌ','yang terakhir-terakhir','berlaku untuk An-Nahl dan Ibrahim'],['عُقُودُ الثَّانِ «هَمّْ»','Al-Ma\'idah: 11','إِذْ هَمَّ قَوْمٌ']],
 syarah:'**نِعْمَت** ditulis dengan ta\' di **sebelas** tempat. Yang disebut di bait ini:\n1–3. **Tiga yang terakhir di An-Nahl**: ﴿وَبِنِعْمَتِ اللَّهِ هُمْ يَكْفُرُونَ﴾ (72), ﴿يَعْرِفُونَ نِعْمَتَ اللَّهِ﴾ (83), ﴿وَاشْكُرُوا نِعْمَتَ اللَّهِ﴾ (114).\n4–5. **Dua di Ibrahim** (keduanya yang terakhir): ﴿بَدَّلُوا نِعْمَتَ اللَّهِ كُفْرًا﴾ (28) dan ﴿وَإِنْ تَعُدُّوا نِعْمَتَ اللَّهِ لَا تُحْصُوهَا﴾ (34).\n6. **Yang kedua di Al-Ma\'idah** (al-\'Uqud), yaitu yang bersama kata **هَمَّ**: ﴿اذْكُرُوا نِعْمَتَ اللَّهِ عَلَيْكُمْ إِذْ هَمَّ قَوْمٌ﴾ (11).\n\nLima sisanya pada bait berikutnya.',
 nukilan:[{ar:'﴿وَبِنِعْمَتِ اللَّهِ هُمْ يَكْفُرُونَ﴾ ... ثَلَاثٌ أَخِيرَاتٌ فِي «نَحْلٍ»',id:'﴿وَبِنِعْمَتِ اللَّهِ هُمْ يَكْفُرُونَ﴾ dan seterusnya: tiga yang terakhir di An-Nahl.',...DQ(216)}],
 tahqiq:'Dhamir pada **نِعْمَتُهَا** kembali kepada "bab ta\'". Surah Al-Ma\'idah disebut **الْعُقُود** karena ayat pertamanya ﴿أَوْفُوا بِالْعُقُودِ﴾.',
 contoh:[{ayat:'وَإِنْ تَعُدُّوا نِعْمَتَ اللَّهِ لَا تُحْصُوهَا',hl:'نِعْمَتَ',surah:'QS. Ibrahim: 34',ket:'Ta\' mabsuthah.'}],
 mindmap:MM('Bait 95',['نِعْمَت (1–6)',['An-Nahl: 72, 83, 114','Ibrahim: 28, 34','Al-Ma\'idah: 11 (هَمَّ)']])
});

B({n:96,judul:'نِعْمَت (2) dan لَعْنَت',
 s1:'لُقْمَانُ، ثُمَّ فَاطِرٌ، كَالطُّورِ',s2:'عِمْرَانَ. (لَعْنَتَ): بِهَا وَالنُّورِ',
 terjemah:'(نِعْمَت juga di) Luqman, lalu Fathir, seperti di Ath-Thur dan Ali \'Imran. لَعْنَت: di (Ali \'Imran) dan An-Nur.',
 mufradat:[['لُقْمَانُ','Luqman: 31',''],['فَاطِرٌ','Fathir: 3',''],['الطُّورِ','Ath-Thur: 29',''],['عِمْرَانَ','Ali \'Imran: 103',''],['لَعْنَتَ بِهَا','Ali \'Imran: 61','dhamir: \'Imran'],['وَالنُّورِ','An-Nur: 7','']],
 syarah:'Lanjutan **نِعْمَت** dengan ta\':\n7. ﴿تَجْرِي فِي الْبَحْرِ بِنِعْمَتِ اللَّهِ﴾ (Luqman: 31).\n8. ﴿اذْكُرُوا نِعْمَتَ اللَّهِ عَلَيْكُمْ هَلْ مِنْ خَالِقٍ﴾ (Fathir: 3).\n9. ﴿فَمَا أَنْتَ بِنِعْمَتِ رَبِّكَ بِكَاهِنٍ﴾ (Ath-Thur: 29).\n10. ﴿وَاذْكُرُوا نِعْمَتَ اللَّهِ عَلَيْكُمْ إِذْ كُنْتُمْ أَعْدَاءً﴾ (Ali \'Imran: 103).\n11. ﴿وَاذْكُرُوا نِعْمَتَ اللَّهِ عَلَيْكُمْ وَمَا أَنْزَلَ﴾ (Al-Baqarah: 231), yang terkadang dihitung bersama.\n\n**لَعْنَت** dengan ta\' di **dua** tempat:\n• ﴿فَنَجْعَلْ لَعْنَتَ اللَّهِ عَلَى الْكَاذِبِينَ﴾ (Ali \'Imran: 61).\n• ﴿أَنَّ لَعْنَتَ اللَّهِ عَلَيْهِ﴾ (An-Nur: 7).',
 nukilan:[{ar:'«لَعْنَتَ بِهَا وَالنُّورِ» ... ﴿فَنَجْعَلْ لَعْنَتَ اللَّهِ عَلَى الْكَاذِبِينَ﴾ ... ﴿أَنَّ لَعْنَتَ اللَّهِ عَلَيْهِ﴾',id:'"لَعْنَت di sana (Ali \'Imran) dan di An-Nur": ﴿فَنَجْعَلْ لَعْنَتَ اللَّهِ عَلَى الْكَاذِبِينَ﴾ dan ﴿أَنَّ لَعْنَتَ اللَّهِ عَلَيْهِ﴾.',...DQ(217)}],
 tahqiq:'Al-Baqarah: 231 (﴿وَاذْكُرُوا نِعْمَتَ اللَّهِ عَلَيْكُمْ وَمَا أَنْزَلَ﴾) juga ditulis dengan ta\'. Dalam sebagian syarah, ia menjadi yang kesebelas, sehingga Ali \'Imran dan Al-Baqarah sama-sama tercakup.',
 contoh:[{ayat:'فَنَجْعَلْ لَعْنَتَ اللَّهِ عَلَى الْكَاذِبِينَ',hl:'لَعْنَتَ',surah:'QS. Ali \'Imran: 61',ket:'Ta\' mabsuthah.'}],
 mindmap:MM('Bait 96',['نِعْمَت (7–11)',['Luqman','Fathir','Ath-Thur','Ali \'Imran 103','Al-Baqarah 231']],['لَعْنَت (2)',['Ali \'Imran 61','An-Nur 7']])
});

B({n:97,judul:'امْرَأَت dan مَعْصِيَت',
 s1:'وَ(امْرَأَتُ): يُوسُفَ، عِمْرَانَ، الْقَصَصْ،',s2:'تَحْرِيمَ. (مَعْصِيَتْ): بِـ«قَدْ سَمِعْ» يُخَصّْ',
 terjemah:'امْرَأَت (ditulis dengan ta\') di Yusuf, Ali \'Imran, Al-Qashash, dan At-Tahrim. مَعْصِيَت dikhususkan di (surah) «قَدْ سَمِعَ».',
 mufradat:[['امْرَأَتُ','istri','bila disandarkan kepada suaminya'],['يُوسُفَ','Yusuf: 30, 51',''],['عِمْرَانَ','Ali \'Imran: 35',''],['الْقَصَصْ','Al-Qashash: 9',''],['تَحْرِيمَ','At-Tahrim: 10, 11 (tiga)',''],['مَعْصِيَتْ','Al-Mujadalah: 8, 9','surah قَدْ سَمِعَ']],
 syarah:'**امْرَأَت** ditulis dengan ta\' bila **disandarkan kepada suaminya**, di **tujuh** tempat:\n1–2. ﴿امْرَأَتُ الْعَزِيزِ﴾ di Yusuf (30, 51).\n3. ﴿إِذْ قَالَتِ امْرَأَتُ عِمْرَانَ﴾ (Ali \'Imran: 35).\n4. ﴿وَقَالَتِ امْرَأَتُ فِرْعَوْنَ﴾ (Al-Qashash: 9).\n5–7. ﴿امْرَأَتَ نُوحٍ وَامْرَأَتَ لُوطٍ﴾ dan ﴿امْرَأَتَ فِرْعَوْنَ﴾ (At-Tahrim: 10–11).\n\n**مَعْصِيَت** ditulis dengan ta\' di surah **Al-Mujadalah** (yang dibuka ﴿قَدْ سَمِعَ﴾), dua kali: ﴿وَمَعْصِيَتِ الرَّسُولِ﴾ (8, 9).',
 nukilan:[{ar:'«وَامْرَأَتُ» إِذَا أُضِيفَتْ لِزَوْجِهَا، وَذَلِكَ فِي قَوْلِهِ تَعَالَى: ﴿امْرَأَتُ الْعَزِيزِ﴾ فِي مَوْضِعَيْ «يُوسُفَ»',id:'"Dan امْرَأَت" bila disandarkan kepada suaminya, yaitu dalam firman Allah ﴿امْرَأَتُ الْعَزِيزِ﴾ di dua tempat dalam surah Yusuf.',...DQ(218)}],
 tahqiq:'Bila امْرَأَة tidak disandarkan kepada suaminya, ia ditulis dengan ta\' marbuthah: ﴿وَإِنِ امْرَأَةٌ خَافَتْ﴾, ﴿وَامْرَأَةً مُؤْمِنَةً﴾.',
 contoh:[{ayat:'ضَرَبَ اللَّهُ مَثَلًا لِلَّذِينَ كَفَرُوا امْرَأَتَ نُوحٍ وَامْرَأَتَ لُوطٍ',hl:'امْرَأَتَ',surah:'QS. At-Tahrim: 10',ket:'Ta\' mabsuthah.'}],
 mindmap:MM('Bait 97',['امْرَأَت (7)',['Disandarkan ke suami','Yusuf ×2','Ali \'Imran','Al-Qashash','At-Tahrim ×3']],['مَعْصِيَت (2)','Al-Mujadalah 8, 9'])
});

B({n:98,judul:'شَجَرَت dan سُنَّت',
 s1:'(شَجَرَتَ): الدُّخَانِ. (سُنَّتْ): فَاطِرِ',s2:'كُلًّا، وَالْأَنْفَالِ، وَحَرْفِ غَافِرِ',
 terjemah:'شَجَرَت: (di) Ad-Dukhan. سُنَّت: di Fathir semuanya, Al-Anfal, dan satu huruf di Ghafir.',
 mufradat:[['شَجَرَتَ الدُّخَانِ','Ad-Dukhan: 43','إِنَّ شَجَرَتَ الزَّقُّومِ'],['سُنَّتْ فَاطِرِ كُلًّا','Fathir: 43 (tiga)',''],['الْأَنْفَالِ','Al-Anfal: 38',''],['حَرْفِ غَافِرِ','Ghafir: 85','']],
 syarah:'**شَجَرَت** ditulis dengan ta\' hanya di ﴿إِنَّ شَجَرَتَ الزَّقُّومِ﴾ (Ad-Dukhan: 43).\n\n**سُنَّت** ditulis dengan ta\' di **lima** tempat:\n1–3. Fathir: 43, semuanya (tiga kali): ﴿فَهَلْ يَنْظُرُونَ إِلَّا سُنَّتَ الْأَوَّلِينَ فَلَنْ تَجِدَ لِسُنَّتِ اللَّهِ تَبْدِيلًا وَلَنْ تَجِدَ لِسُنَّتِ اللَّهِ تَحْوِيلًا﴾.\n4. ﴿فَقَدْ مَضَتْ سُنَّتُ الْأَوَّلِينَ﴾ (Al-Anfal: 38).\n5. ﴿سُنَّتَ اللَّهِ الَّتِي قَدْ خَلَتْ فِي عِبَادِهِ﴾ (Ghafir: 85).',
 nukilan:[{ar:'«وَسُنَّتْ» بِإِسْكَانِ ... فِي قَوْلِهِ تَعَالَى: ﴿فَقَدْ مَضَتْ سُنَّتُ الْأَوَّلِينَ﴾ فِي «الْأَنْفَالِ»',id:'"Dan سُنَّت" (disukunkan dalam nazham) … dalam firman Allah ﴿فَقَدْ مَضَتْ سُنَّتُ الْأَوَّلِينَ﴾ di Al-Anfal.',...DQ(219)}],
 tahqiq:'**شَجَرَة** di tempat lain ditulis dengan ta\' marbuthah, termasuk ﴿أَذَلِكَ خَيْرٌ نُزُلًا أَمْ شَجَرَةُ الزَّقُّومِ﴾ (Ash-Shaffat: 62). Hanya yang di Ad-Dukhan ditulis mabsuthah.',
 contoh:[{ayat:'إِنَّ شَجَرَتَ الزَّقُّومِ ۝ طَعَامُ الْأَثِيمِ',hl:'شَجَرَتَ',surah:'QS. Ad-Dukhan: 43',ket:'Ta\' mabsuthah.'}],
 mindmap:MM('Bait 98',['شَجَرَت (1)','Ad-Dukhan 43'],['سُنَّت (5)',['Fathir 43 ×3','Al-Anfal 38','Ghafir 85']])
});

B({n:99,judul:'Ta\' mabsuthah lainnya',
 s1:'(قُرَّتُ عَيْنٍ). (جَنَّتٌ): فِي وَقَعَتْ.',s2:'(فِطْرَتْ). (بَقِيَّتْ). وَ(ابْنَتْ). وَ(كَلِمَتْ):',
 terjemah:'قُرَّتُ عَيْنٍ; جَنَّت di (surah) Al-Waqi\'ah; فِطْرَت; بَقِيَّت; ابْنَت; dan كَلِمَت …',
 mufradat:[['قُرَّتُ عَيْنٍ','Al-Qashash: 9',''],['جَنَّتٌ فِي وَقَعَتْ','Al-Waqi\'ah: 89','وَجَنَّتُ نَعِيمٍ'],['فِطْرَتْ','Ar-Rum: 30',''],['بَقِيَّتْ','Hud: 86',''],['ابْنَتْ','At-Tahrim: 12','ابْنَتَ عِمْرَانَ'],['كَلِمَتْ','Al-A\'raf: 137','→ bait 100']],
 syarah:'Kata-kata lain yang ditulis dengan ta\' mabsuthah, masing-masing **satu tempat**:\n• ﴿قُرَّتُ عَيْنٍ لِي وَلَكَ﴾ (Al-Qashash: 9).\n• ﴿فَرَوْحٌ وَرَيْحَانٌ وَجَنَّتُ نَعِيمٍ﴾ (Al-Waqi\'ah: 89).\n• ﴿فِطْرَتَ اللَّهِ الَّتِي فَطَرَ النَّاسَ عَلَيْهَا﴾ (Ar-Rum: 30).\n• ﴿بَقِيَّتُ اللَّهِ خَيْرٌ لَكُمْ﴾ (Hud: 86).\n• ﴿وَمَرْيَمَ ابْنَتَ عِمْرَانَ﴾ (At-Tahrim: 12).\n• **كَلِمَت**: dilanjutkan pada bait 100.',
 nukilan:[{ar:'وَ«فِطْرَتْ» مِنْ قَوْلِهِ: ﴿فِطْرَتَ اللَّهِ﴾ فِي الرُّومِ ... وَ«بَقِيَّتْ» مِنْ قَوْلِهِ: ﴿بَقِيَّتُ اللَّهِ خَيْرٌ لَكُمْ﴾ بِهُودٍ',id:'«فِطْرَت» dari ﴿فِطْرَتَ اللَّهِ﴾ di Ar-Rum, dan «بَقِيَّت» dari ﴿بَقِيَّتُ اللَّهِ خَيْرٌ لَكُمْ﴾ di Hud.',...DQ(220)}],
 tahqiq:'Setiap kata ini hanya ditulis mabsuthah di tempat yang disebut; di tempat lain ditulis marbuthah (misalnya ﴿قُرَّةِ أَعْيُنٍ﴾، ﴿جَنَّةَ نَعِيمٍ﴾ di QS. Al-Ma\'arij: 38).',
 contoh:[{ayat:'فِطْرَتَ اللَّهِ الَّتِي فَطَرَ النَّاسَ عَلَيْهَا',hl:'فِطْرَتَ',surah:'QS. Ar-Rum: 30',ket:'Ta\' mabsuthah.'}],
 mindmap:MM('Bait 99','قُرَّت (Al-Qashash)','جَنَّت (Al-Waqi\'ah)','فِطْرَت (Ar-Rum)','بَقِيَّت (Hud)','ابْنَت (At-Tahrim)',['كَلِمَت','→ bait 100'])
});

B({n:100,judul:'كَلِمَت dan kaidah umum',
 s1:'أَوْسَطَ الْأَعْرَافِ. وَكُلُّ مَا اخْتُلِفْ',s2:'جَمْعًا وَفَرْدًا فِيهِ: بِالتَّاءِ عُرِفْ',
 terjemah:'(كَلِمَت) yang di tengah Al-A\'raf. Dan setiap kata yang diperselisihkan (bacaannya) antara jamak dan mufrad, dikenal (ditulis) dengan ta\'.',
 mufradat:[['أَوْسَطَ الْأَعْرَافِ','tengah Al-A\'raf','Al-A\'raf: 137'],['اخْتُلِفْ','diperselisihkan',''],['جَمْعًا وَفَرْدًا','jamak dan mufrad','dalam qira\'at'],['بِالتَّاءِ عُرِفْ','dikenal dengan ta\'','ditulis ta\' mabsuthah']],
 syarah:'**كَلِمَت** ditulis dengan ta\' pada ﴿وَتَمَّتْ كَلِمَتُ رَبِّكَ الْحُسْنَى عَلَى بَنِي إِسْرَائِيلَ﴾ (Al-A\'raf: 137), yang berada di **tengah** surah Al-A\'raf.\n\n**Kaidah umum**: setiap kata yang **diperselisihkan qurra\'** antara bacaan **jamak** dan **mufrad**, ditulis dengan **ta\' mabsuthah**, agar rasm bisa menampung kedua bacaan. Contoh:\n• ﴿وَتَمَّتْ كَلِمَتُ رَبِّكَ صِدْقًا وَعَدْلًا﴾ (Al-An\'am: 115).\n• ﴿غَيَابَتِ الْجُبِّ﴾ (Yusuf: 10, 15).\n• ﴿آيَاتٌ لِلسَّائِلِينَ﴾ (Yusuf: 7).\n• ﴿جِمَالَتٌ صُفْرٌ﴾ (Al-Mursalat: 33).\n• ﴿وَهُمْ فِي الْغُرُفَاتِ آمِنُونَ﴾ (Saba\': 37).',
 nukilan:[{ar:'«وَكُلُّ مَا اخْتُلِفْ جَمْعًا وَفَرْدًا فِيهِ» ... «بِالتَّاءِ عُرِفْ»',id:'"Dan setiap kata yang diperselisihkan antara jamak dan mufrad" "dikenal (ditulis) dengan ta\'".',...DQ(220)}],
 tahqiq:'**Bagi Hafsh**: kata-kata yang dibacanya **mufrad** (seperti كَلِمَتُ رَبِّكَ di Al-An\'am) diwaqafkan dengan **ta\'** mengikuti rasm.',
 contoh:[{ayat:'وَتَمَّتْ كَلِمَتُ رَبِّكَ الْحُسْنَى عَلَى بَنِي إِسْرَائِيلَ',hl:'كَلِمَتُ',surah:'QS. Al-A\'raf: 137',ket:'Ta\' mabsuthah.'}],
 mindmap:MM('Bait 100',['كَلِمَت','Tengah Al-A\'raf (137)'],['Kaidah',['Khilaf jamak/mufrad','→ ditulis ta\'']],['Contoh',['كَلِمَتُ (Al-An\'am)','غَيَابَتِ','جِمَالَتٌ']])
});

BAB({id:'hamzwashl',title:'Hamzah Washal',ar:'بَابُ هَمْزِ الْوَصْلِ',from:101,to:103,
 mindmap:MM('Hamzah washal',['Fi\'il',['Huruf ketiga dhammah lazim → dhammah','Kasrah/fathah → kasrah']],['Isim',['Kasrah','Kecuali alif-lam: fathah']],['10 isim',['ابْن، ابْنَة، امْرِئ، امْرَأَة','اثْنَيْن، اثْنَتَيْن، اسْم']])});

B({n:101,judul:'Hamzah washal pada fi\'il: dhammah',
 s1:'وَابْدَأْ بِهَمْزِ الْوَصْلِ مِنْ فِعْلٍ بِضَمّْ',s2:'إِنْ كَانَ ثَالِثٌ مِنَ الْفِعْلِ يُضَمّْ',
 terjemah:'Mulailah hamzah washal pada fi\'il dengan dhammah, bila huruf ketiga fi\'il itu berdhammah.',
 mufradat:[['هَمْزِ الْوَصْلِ','hamzah washal','tetap saat ibtida\', gugur saat washal'],['بِضَمّْ','dengan dhammah',''],['ثَالِثٌ','huruf ketiga','dari fi\'il, termasuk hamzah'],['يُضَمّْ','berdhammah','dhammah lazim']],
 syarah:'Qari\' memiliki dua keadaan: **ibtida\'** dan **waqaf**. Sebagaimana asal waqaf adalah sukun, asal ibtida\' adalah harakat. Bila huruf pertama kata sukun, didatangkan **hamzah washal** untuk memulainya.\n\nPada **fi\'il**: bila **huruf ketiga** (dihitung dari hamzah washal) **berdhammah lazim**, hamzah washal dimulai dengan **dhammah**: ﴿اُدْعُ﴾، ﴿اُنْظُرْ﴾، ﴿اُخْرُجْ﴾، ﴿اُجْتُثَّتْ﴾.\n\nBila dhammahnya \'aridh (tidak lazim), hamzah tetap berkasrah: ﴿امْشُوا﴾، ﴿اقْضُوا﴾، ﴿ائْتُوا﴾ (asalnya امْشِيُوا, dsb.).',
 nukilan:[{ar:'«وَابْدَأْ» وُجُوبًا «بِهَمْزِ الْوَصْلِ مِنْ فِعْلٍ بِضَمٍّ» أَيْ: مَعَ ضَمٍّ «إِنْ كَانَ ثَالِثٌ مِنَ الْفِعْلِ يُضَمُّ»',id:'"Mulailah" (wajib) "hamzah washal pada fi\'il dengan dhammah", yaitu disertai dhammah, "bila huruf ketiga fi\'il itu berdhammah".',...DQ(223)}],
 tahqiq:'Hamzah washal disebut demikian karena ia **sarana untuk sampai** (yutawashshal biha) kepada pengucapan huruf sukun.',
 contoh:[{ayat:'ادْعُ إِلَى سَبِيلِ رَبِّكَ',hl:'ادْعُ',surah:'QS. An-Nahl: 125',ket:'Ibtida\': اُدْعُ (dhammah).'},{ayat:'امْشُوا فِي مَنَاكِبِهَا',hl:'امْشُوا',surah:'QS. Al-Mulk: 15',ket:'Dhammah \'aridh: ibtida\' dengan kasrah (اِمْشُوا).'}],
 mindmap:MM('Bait 101',['Ibtida\' butuh harakat','Huruf sukun → hamzah washal'],['Fi\'il',['Huruf ke-3 dhammah lazim → اُ']],['Dhammah \'aridh','Tetap kasrah: امْشُوا، اقْضُوا'])
});

B({n:102,judul:'Hamzah washal: kasrah dan fathah',
 s1:'وَاكْسِرْهُ حَالَ الْكَسْرِ وَالْفَتْحِ، وَفِي',s2:'الْأَسْمَاءِ غَيْرِ اللَّامِ كَسْرُهَا، وَفِي:',
 terjemah:'Kasrahkanlah ia bila (huruf ketiga) berkasrah atau berfathah. Dan pada isim-isim selain (alif-)lam, kasrahkanlah; dan pada …',
 mufradat:[['اكْسِرْهُ','kasrahkanlah','hamzah washal'],['حَالَ الْكَسْرِ وَالْفَتْحِ','bila huruf ketiga kasrah atau fathah',''],['غَيْرِ اللَّامِ','selain alif-lam ta\'rif','yang berfathah']],
 syarah:'Pada **fi\'il**: bila huruf ketiga **berkasrah** atau **berfathah**, hamzah washal **berkasrah**: ﴿اضْرِبْ﴾، ﴿ارْجِعْ﴾، ﴿اذْهَبْ﴾، ﴿اعْلَمْ﴾، ﴿انْطَلِقُوا﴾، ﴿اسْتَخْرِجْ﴾.\n\nPada **isim**: hamzah washal **berkasrah**, kecuali hamzah pada **alif-lam ta\'rif** yang **berfathah** karena sering dipakai, sehingga dipilih yang ringan.\n\nAl-Anshari mencatat bahwa mengecualikan lam ta\'rif dari isim adalah **istitsna\' munqathi\'**, karena alif-lam adalah huruf, bukan isim.',
 nukilan:[{ar:'«وَاكْسِرْهُ» أَيِ: الْهَمْزَ «حَالَ الْكَسْرِ وَالْفَتْحِ» لِثَالِثِ الْفِعْلِ نَحْوُ: اضْرِبْ وَارْجِعْ وَامْشِ وَاذْهَبْ وَاعْلَمْ وَانْطَلِقْ وَاسْتَخْرِجْ',id:'"Kasrahkanlah ia", yaitu hamzah, "bila kasrah atau fathah" pada huruf ketiga fi\'il, seperti اضْرِبْ، ارْجِعْ، امْشِ، اذْهَبْ، اعْلَمْ، انْطَلِقْ، اسْتَخْرِجْ.',...DQ(225)}],
 tahqiq:'**Kasus khusus**: ﴿آلذَّكَرَيْنِ﴾، ﴿آللَّهُ﴾، ﴿آلْآنَ﴾: hamzah istifham masuk pada hamzah washal alif-lam; Hafsh membacanya dengan **ibdal** (mad lazim 6) atau **tashil**.',
 contoh:[{ayat:'اذْهَبْ إِلَى فِرْعَوْنَ',hl:'اذْهَبْ',surah:'QS. An-Nazi\'at: 17',ket:'Huruf ketiga fathah: ibtida\' اِذْهَبْ.'},{ayat:'الْحَمْدُ لِلَّهِ',hl:'الْحَمْدُ',surah:'QS. Al-Fatihah: 2',ket:'Alif-lam: fathah.'}],
 mindmap:MM('Bait 102',['Fi\'il',['Huruf ke-3 kasrah → اِ','Huruf ke-3 fathah → اِ']],['Isim','Kasrah'],['Alif-lam','Fathah (istitsna\' munqathi\')'])
});

B({n:103,judul:'Isim-isim berhamzah washal',
 s1:'(ابْنٍ) مَعَ (ابْنَةِ) (امْرِئٍ) وَ(اثْنَيْنِ)',s2:'وَ(امْرَأَةٍ) وَ(اسْمٍ) مَعَ (اثْنَتَيْنِ)',
 terjemah:'(Yaitu) ابْن, ابْنَة, امْرِئ, اثْنَيْن, امْرَأَة, اسْم, dan اثْنَتَيْن.',
 mufradat:[['ابْنٍ، ابْنَةِ','anak laki-laki, anak perempuan',''],['امْرِئٍ، امْرَأَةٍ','seorang laki-laki, seorang perempuan',''],['اثْنَيْنِ، اثْنَتَيْنِ','dua',''],['اسْمٍ','nama','']],
 syarah:'Isim yang memakai hamzah washal dalam Al-Qur\'an ada **tujuh**: **ابْن، ابْنَة، امْرِئ، امْرَأَة، اثْنَيْن، اثْنَتَيْن، اسْم**. Semuanya diawali dengan **kasrah** ketika ibtida\'.\n\nIsim lain yang berhamzah washal dalam bahasa Arab (seperti اسْت dan mashdar fi\'il khumasi/sudasi) tidak disebut di sini karena yang dimaksud adalah yang ada dalam Al-Qur\'an, atau karena mashdar mengikuti kaidah fi\'il-nya: ﴿اسْتِكْبَارًا﴾، ﴿افْتِرَاءً﴾.',
 nukilan:[{ar:'«وَفِي» ... «ابْنٍ مَعَ ابْنَةِ امْرِئٍ وَاثْنَيْنِ وَامْرَأَةٍ وَاسْمٍ مَعَ اثْنَتَيْنِ» أَيْ: كَسْرُ الْهَمْزَةِ قَبْلَهَا',id:'"Dan pada" ابْن, ابْنَة, امْرِئ, اثْنَيْن, امْرَأَة, اسْم, dan اثْنَتَيْن, yaitu hamzah sebelumnya dikasrahkan.',...DQ(226)}],
 tahqiq:'**Perhatikan** ﴿بِئْسَ الِاسْمُ الْفُسُوقُ﴾ (Al-Hujurat: 11): saat memulai dengan الِاسْمُ, bagi Hafsh ada dua wajah: **اَلِسْمُ** (dengan hamzah alif-lam dan naql) dan **لِسْمُ** (tanpa hamzah). Yang didahulukan adalah اَلِسْمُ.',
 contoh:[{ayat:'وَمَرْيَمَ ابْنَتَ عِمْرَانَ',hl:'ابْنَتَ',surah:'QS. At-Tahrim: 12',ket:'Bila ibtida\': اِبْنَتَ.'}],
 mindmap:MM('Bait 103',['7 isim berhamzah washal',['ابْن، ابْنَة','امْرِئ، امْرَأَة','اثْنَيْن، اثْنَتَيْن','اسْم']],['Ibtida\'','Kasrah'],['Khusus','بِئْسَ الِاسْمُ: dua wajah'])
});

BAB({id:'waqfakhir',title:'Waqaf pada Akhir Kata',ar:'بَابُ الْوَقْفِ عَلَى أَوَاخِرِ الْكَلِمِ',from:104,to:105,
 mindmap:MM('Waqaf akhir kata',['Asal','Sukun murni'],['Raum',['Sebagian harakat','Kecuali fathah/nashab']],['Isymam',['Isyarat dhammah','Rafa\' & dhammah']])});

B({n:104,judul:'Jangan waqaf dengan harakat sempurna; raum',
 s1:'وَحَاذِرِ الْوَقْفَ بِكُلِّ الْحَرَكَهْ',s2:'إِلَّا إِذَا رُمْتَ فَبَعْضُ الْحَرَكَهْ',
 terjemah:'Waspadalah waqaf dengan harakat sempurna; kecuali bila engkau melakukan raum, maka (dengan) sebagian harakat.',
 mufradat:[['حَاذِرِ','waspadalah',''],['بِكُلِّ الْحَرَكَهْ','dengan harakat sempurna',''],['رُمْتَ','engkau melakukan raum',''],['بَعْضُ الْحَرَكَهْ','sebagian harakat','sekitar sepertiga']],
 syarah:'Asal waqaf adalah **sukun murni**, karena tujuan waqaf adalah istirahat, dan menghilangkan harakat lebih ringan. Maka **jangan waqaf dengan harakat sempurna**.\n\nPengecualian: **raum**, yaitu mengucapkan **sebagian harakat** dengan suara yang samar, yang hanya terdengar oleh orang di dekatnya. Ukurannya sekitar sepertiga harakat. Selain itu, ada **isymam** (bait 105).',
 nukilan:[{ar:'«وَحَاذِرْ» أَيِ: احْذَرِ «الْوَقْفَ بِكُلِّ الْحَرَكَةِ» بَلْ قِفْ بِالْإِسْكَانِ الْمَحْضِ ... لِأَنَّ الْغَرَضَ مِنَ الْوَقْفِ الِاسْتِرَاحَةُ',id:'"Waspadalah", yaitu hindarilah, "waqaf dengan harakat sempurna", melainkan waqaflah dengan sukun murni, karena tujuan waqaf adalah beristirahat.',...DQ(228)}],
 tahqiq:'**Raum** hanya dengan **qashr** (2 harakat) bila ada mad \'aridh, karena raum seperti washal. **Raum** tidak berlaku pada ta\' marbuthah yang diwaqafkan dengan ha\', mim jamak, dan harakat \'aridh.',
 contoh:[{ayat:'وَإِيَّاكَ نَسْتَعِينُ',hl:'نَسْتَعِينُ',surah:'QS. Al-Fatihah: 5',ket:'Boleh raum: sebagian dhammah, dengan qashr.'}],
 mindmap:MM('Bait 104',['Asal waqaf','Sukun murni (istirahat)'],['Dilarang','Harakat sempurna'],['Raum',['Sebagian harakat','Suara samar','Dengan qashr']])
});

B({n:105,judul:'Raum dan isymam: tempatnya',
 s1:'إِلَّا بِفَتْحٍ أَوْ بِنَصْبٍ، وَأَشِمّْ',s2:'إِشَارَةً بِالضَّمِّ: فِي رَفْعٍ وَضَمّْ',
 terjemah:'Kecuali pada fathah atau nashab (raum tidak dilakukan). Dan isymam-kanlah, (yaitu) isyarat dengan dhammah, pada rafa\' dan dhammah.',
 mufradat:[['بِفَتْحٍ أَوْ بِنَصْبٍ','fathah (bina\') atau nashab (i\'rab)','tidak ada raum'],['أَشِمّْ','isymam-kanlah',''],['إِشَارَةً بِالضَّمِّ','isyarat dengan (bibir) dhammah','tanpa suara'],['رَفْعٍ وَضَمّْ','rafa\' (i\'rab) dan dhammah (bina\')','']],
 syarah:'**Raum tidak boleh** pada huruf berfathah (bina\') atau bernashab (i\'rab), karena fathah ringan, sehingga sebagiannya hampir sama dengan seluruhnya. Maka raum hanya pada **kasrah/jarr** dan **dhammah/rafa\'**.\n\n**Isymam**: mengatupkan dua bibir (seperti mengucapkan dhammah) **sesaat setelah** sukun, **tanpa suara**, sebagai **isyarat** kepada dhammah. Ia hanya pada huruf **berdhammah** (bina\') atau **marfu\'** (i\'rab). Isymam hanya bisa dilihat, tidak didengar.',
 nukilan:[{ar:'«إِلَّا إِذَا رُمْتَ فَبَعْضُ الْحَرَكَةِ» ... «إِلَّا بِفَتْحٍ أَوْ بِنَصْبٍ» ... «وَأَشِمَّ إِشَارَةً بِالضَّمِّ فِي رَفْعٍ وَضَمٍّ»',id:'"Kecuali bila engkau melakukan raum, maka sebagian harakat", "kecuali pada fathah atau nashab"; "dan isymam-kanlah, isyarat dengan dhammah, pada rafa\' dan dhammah".',...DQ(228)}],
 tahqiq:'**Rekap**: raum pada **dhammah/rafa\'** dan **kasrah/jarr**; isymam hanya pada **dhammah/rafa\'**; keduanya tidak pada fathah/nashab. Raum dan isymam bagi Hafsh adalah **wajah boleh** saat waqaf, bukan wajib.',
 contoh:[{ayat:'مَالِكِ يَوْمِ الدِّينِ',hl:'الدِّينِ',surah:'QS. Al-Fatihah: 4',ket:'Majrur: boleh raum, tidak isymam.'},{ayat:'لَا رَيْبَ',hl:'رَيْبَ',surah:'QS. Al-Baqarah: 2',ket:'Fathah: tidak ada raum maupun isymam.'}],
 mindmap:MM('Bait 105',['Raum',['Dhammah/rafa\'','Kasrah/jarr','Tidak pada fathah/nashab']],['Isymam',['Hanya dhammah/rafa\'','Bibir tanpa suara']]),
 syaikh:SYJ(10,[{t:'Tujuh wajah waqaf akhir berdhammah',k:'Pada kata seperti نَسْتَعِينُ: 3 wajah sukun mahdh (2, 4, 6 harakat tanpa isyarat), 1 wajah **raum** (2 harakat dengan sepertiga suara), dan 3 wajah **isymam** (2, 4, 6 dengan memonyongkan bibir sesaat setelah huruf dimatikan).'}])
});

BAB({id:'khatimah',title:'Khatimah',ar:'خَاتِمَةُ «الْجَزَرِيَّةِ»',from:106,to:109,
 mindmap:MM('Khatimah',['Selesai',['Hadiah untuk qari\'']],['Hamdalah & shalawat'],['Tambahan (108–109)',['Shalawat lanjutan','Jumlah bait: ق ز = 107']])});

B({n:106,judul:'Selesainya Muqaddimah',
 s1:'وَقَدْ تَقَضَّى نَظْمِيَ «الْمُقَدِّمَهْ»',s2:'مِنِّي لِقَارِئِ الْقُرْآنِ تَقْدِمَهْ',
 terjemah:'Telah selesai nazhamku, "al-Muqaddimah", dariku sebagai persembahan bagi pembaca Al-Qur\'an.',
 mufradat:[['تَقَضَّى','telah selesai',''],['نَظْمِيَ','nazhamku','ya\' berfathah untuk wazan'],['تَقْدِمَهْ','persembahan, hadiah','jinas dengan الْمُقَدِّمَهْ']],
 syarah:'Penazham menutup manzhumahnya dengan menyatakan bahwa nazham **al-Muqaddimah** telah selesai, dan ia mempersembahkannya sebagai **hadiah** (تَقْدِمَة) bagi pembaca Al-Qur\'an.\n\nAl-Anshari menafsirkan **تَقَضَّى** sebagai "telah berakhir". Antara **الْمُقَدِّمَهْ** dan **تَقْدِمَهْ** ada **jinas** (kemiripan lafazh dengan makna berbeda), sebuah keindahan balaghah.',
 nukilan:[{ar:'«وَقَدْ تَقَضَّى» أَيِ: انْتَهَى «نَظْمِي» لِهَذِهِ «الْمُقَدِّمَةِ» وَهِيَ «مِنِّي لِقَارِئِ الْقُرْآنِ تَقْدِمَةٌ»',id:'"Telah selesai", yaitu telah berakhir, "nazhamku" untuk "al-Muqaddimah" ini, dan ia "dariku sebagai persembahan bagi pembaca Al-Qur\'an".',...DQ(238)}],
 tahqiq:'**Urutan bait penutup** berbeda di antara naskah. Dalam naskah Ad-Daqa\'iq, bait «أَبْيَاتُهَا قَافٌ وَزَايٌ…» diletakkan sesudah bait ini dan sebelum «وَالْحَمْدُ لِلَّهِ لَهَا خِتَامُ». Al-Ihkam meletakkannya di akhir dalam kurung siku, sebagai tambahan.',
 contoh:[],
 mindmap:MM('Bait 106',['Selesai','تَقَضَّى'],['Persembahan','تَقْدِمَة untuk qari\''],['Balaghah','Jinas: مُقَدِّمَة / تَقْدِمَة'])
});

B({n:107,judul:'Hamdalah dan shalawat penutup',
 s1:'وَالْحَمْدُ لِلَّهِ لَهَا خِتَامُ',s2:'ثُمَّ الصَّلَاةُ بَعْدُ وَالسَّلَامُ',
 terjemah:'Segala puji bagi Allah sebagai penutupnya, lalu shalawat sesudahnya, dan salam.',
 mufradat:[['لَهَا خِتَامُ','penutup baginya',''],['بَعْدُ','sesudahnya','mabni dhammah'],['وَالسَّلَامُ','dan salam','melengkapi shalawat di bait 2']],
 syarah:'Penazham menutup sebagaimana ia membuka: dengan **hamdalah** dan **shalawat**. Kali ini ia menyebut **salam** juga, sehingga melengkapi catatan al-Anshari pada bait 2 bahwa salam belum disebut.\n\nAl-Anshari: penutupan dengan hamdalah dan shalawat kepada Nabi, keluarga, dan sahabatnya yang suci, sebagaimana keduanya menjadi pembukaan.',
 nukilan:[{ar:'... سَيِّدِنَا مُحَمَّدٍ «وَآلِهِ وَصَحْبِهِ» الْأَطْهَارِ خِتَامٌ لَهَا، كَمَا أَنَّ ذَلِكَ ابْتِدَاءٌ لَهَا كَمَا مَرَّ',id:'… (shalawat atas) junjungan kita Muhammad, keluarganya, dan sahabatnya yang suci sebagai penutupnya, sebagaimana itu juga menjadi pembukaannya, seperti telah lalu.',...DQ(239)}],
 tahqiq:'Dalam satu naskah yang dicatat Ad-Daqa\'iq, sesudah bait ini ada tambahan «عَلَى النَّبِيِّ الْمُصْطَفَى الْمُخْتَارِ وَآلِهِ وَصَحْبِهِ الْأَطْهَارِ».',
 contoh:[],
 mindmap:MM('Bait 107',['Hamdalah penutup'],['Shalawat & salam','Melengkapi bait 2'])
});

B({n:108,judul:'[Tambahan] Shalawat lanjutan',
 s1:'عَلَى النَّبِيِّ الْمُصْطَفَى وَآلِهِ',s2:'وَصَحْبِهِ وَتَابِعِي مِنْوَالِهِ',
 terjemah:'Atas Nabi pilihan, keluarganya, para sahabatnya, dan para pengikut jalannya.',
 mufradat:[['الْمُصْطَفَى','pilihan',''],['تَابِعِي','para pengikut','nun dibuang karena idhafah'],['مِنْوَالِهِ','jalannya, caranya','asalnya alat tenun']],
 syarah:'Bait ini dan bait sesudahnya berada di dalam **kurung siku** dalam al-Ihkam (hlm. 72) karena dinilai **di luar** Muqaddimah asli. Al-Ihkam mencatat: bait ini bersama yang sebelumnya keluar dari Muqaddimah berdasarkan qarinah ucapan penazham sendiri «وَقَدْ تَقَضَّى نَظْمِيَ الْمُقَدِّمَهْ».\n\nMaknanya melengkapi shalawat: atas Nabi ﷺ, keluarga, sahabat, dan **para pengikut jalan mereka**.',
 nukilan:[{ar:'فَبَعْدَ قَوْلِ النَّاظِمِ ابْنِ الْجَزَرِيِّ: (ثُمَّ الصَّلَاةُ بَعْدُ وَالسَّلَامُ) وُجِدَ فِي نُسْخَةٍ: [عَلَى النَّبِيِّ الْمُصْطَفَى الْمُخْتَارِ وَآلِهِ وَصَحْبِهِ الْأَطْهَارِ]',id:'Sesudah ucapan penazham «ثُمَّ الصَّلَاةُ بَعْدُ وَالسَّلَامُ», dalam satu naskah ditemukan: «عَلَى النَّبِيِّ الْمُصْطَفَى الْمُخْتَارِ وَآلِهِ وَصَحْبِهِ الْأَطْهَارِ».',...DQ(239,true)}],
 tahqiq:'Teks bait mengikuti al-Ihkam («وَصَحْبِهِ وَتَابِعِي مِنْوَالِهِ»). Naskah yang dicatat muhaqqiq Ad-Daqa\'iq memiliki redaksi lain dengan qafiyah «الْمُخْتَارِ ... الْأَطْهَارِ».',
 contoh:[],
 mindmap:MM('Bait 108 (tambahan)',['Status','Di luar Muqaddimah asli (al-Ihkam)'],['Isi',['Nabi','Keluarga','Sahabat','Pengikut']],['Naskah lain','الْمُخْتَارِ … الْأَطْهَارِ'])
});

B({n:109,judul:'[Tambahan] Jumlah bait',
 s1:'أَبْيَاتُهَا: «قَافٌ» وَ«زَايٌ» فِي الْعَدَدْ',s2:'مَنْ يُحْسِنِ التَّجْوِيدَ يَظْفَرْ بِالرَّشَدْ',
 terjemah:'Jumlah baitnya: «qaf» dan «zai» dalam hitungan (jummal). Siapa yang membaguskan tajwid akan beruntung mendapat petunjuk.',
 mufradat:[['قَافٌ','qaf = 100','hisab jummal'],['زَايٌ','zai = 7',''],['يُحْسِنِ التَّجْوِيدَ','membaguskan tajwid',''],['يَظْفَرْ بِالرَّشَدْ','beruntung mendapat petunjuk','']],
 syarah:'Dengan hitungan **jummal** (abjad): **ق = 100** dan **ز = 7**, sehingga jumlah bait Muqaddimah adalah **107**. Inilah dasar penyebutan "107 bait".\n\nSyathr kedua adalah doa sekaligus kabar gembira: siapa yang membaguskan tajwidnya akan **memperoleh petunjuk** (ar-rasyad).\n\nKarena bait ini menyebut jumlah 107, ia sendiri tidak termasuk hitungan, sehingga diletakkan di luar Muqaddimah asli.',
 nukilan:[{ar:'[أَبْيَاتُهَا قَافٌ وَزَايٌ فِي الْعَدَدْ ... مَنْ يُحْسِنِ التَّجْوِيدَ يَظْفَرْ بِالرَّشَدْ]',id:'Teks bait sebagaimana dicantumkan Ad-Daqa\'iq dalam kurung siku, di antara bait 106 dan 107.',...DQ(238)}],
 tahqiq:'**Urutan**: Ad-Daqa\'iq mencantumkan bait ini di antara «وَقَدْ تَقَضَّى…» dan «وَالْحَمْدُ لِلَّهِ…», sedangkan al-Ihkam menempatkannya paling akhir. Keduanya memberinya kurung siku sebagai tanda tambahan.',
 contoh:[],
 mindmap:MM('Bait 109 (tambahan)',['Jummal',['ق = 100','ز = 7','= 107 bait']],['Doa','Tajwid baik → ar-rasyad'],['Posisi',['Ad-Daqa\'iq: sebelum 107','Al-Ihkam: paling akhir']])
});

T.quiz=[
 {n:5,q:'Menurut Ibnul Jazari, hukum mengetahui makharij dan sifat huruf sebelum mulai membaca adalah …',o:['Sunnah muakkadah','Fardhu kifayah','Wajib (lazim)','Mubah'],k:2,why:'«إِذْ وَاجِبٌ عَلَيْهِمُ مُحَتَّمُ»: mengetahui makharij dan sifat sebelum membaca adalah kewajiban.'},
 {n:9,q:'Jumlah makhraj huruf menurut pilihan Ibnul Jazari adalah …',o:['14','16','17','19'],k:2,why:'«مَخَارِجُ الْحُرُوفِ سَبْعَةَ عَشَرْ عَلَى الَّذِي يَخْتَارُهُ مَنِ اخْتَبَرْ».'},
 {n:21,q:'Huruf-huruf hams terhimpun dalam lafazh …',o:['أَجِدْ قَطٍ بَكَتْ','فَحَثَّهُ شَخْصٌ سَكَتْ','قُطْبُ جَدٍ','خُصَّ ضَغْطٍ قِظْ'],k:1,why:'«مَهْمُوسُهَا فَحَثَّهُ شَخْصٌ سَكَتْ» (bait 21).'},
 {n:23,q:'Huruf ithbaq adalah …',o:['ص ض ط ظ','خ ص ض غ ط ق ظ','ق ط ب ج د','ف ر م ن ل ب'],k:0,why:'«وَصَادُ ضَادٌ طَاءُ ظَاءٌ مُطْبَقَهْ».'},
 {n:42,q:'Mengapa ra\' pada مِرْصَادًا ditebalkan meskipun didahului kasrah asli?',o:['Karena kasrahnya \'aridh','Karena ra\' sukun berada sebelum huruf isti\'la\' dalam satu kata','Karena waqaf','Karena riwayat Warsy'],k:1,why:'Syarat tarqiq ra\' sukun: tidak berada sebelum huruf isti\'la\' (qaf, tha\', shad) dalam satu kata.'},
 {n:43,q:'Kata فِرْقٍ (Asy-Syu\'ara\': 63) saat washal dibaca …',o:['Wajib tafkhim','Wajib tarqiq','Dua wajah: tafkhim dan tarqiq','Dengan imalah'],k:2,why:'Huruf isti\'la\'-nya (qaf) berkasrah sehingga kekuatannya melemah; ada dua wajah.'},
 {n:44,q:'Lam lafzhul jalalah pada بِسْمِ اللَّهِ dibaca …',o:['Tafkhim','Tarqiq','Dua wajah','Tergantung waqaf'],k:1,why:'Lam jalalah ditebalkan hanya setelah fathah atau dhammah; setelah kasrah ditipiskan.'},
 {n:46,q:'Bagi Hafsh thariq asy-Syathibiyyah, أَلَمْ نَخْلُقْكُمْ dibaca dengan …',o:['Izhar qaf','Idgham naqish (isti\'la\' disisakan)','Idgham kamil','Ikhfa\''],k:2,why:'Al-Anshari dan ad-Dani menilai idgham kamil lebih utama; ia satu-satunya wajah dari jalur asy-Syathibiyyah.'},
 {n:48,q:'Apa yang membedakan مَحْذُورًا dari مَحْظُورًا?',o:['Makhrajnya','Sifat infitah dan ithbaq','Panjang mad','Harakatnya'],k:1,why:'Dzal dan zha\' satu makhraj; yang membedakan hanyalah sifat: dzal munfatih, zha\' muthbaq.'},
 {n:51,q:'Mengapa فِي يَوْمٍ wajib izhar padahal ya\' bertemu ya\'?',o:['Karena dua kata','Karena ya\' pertama adalah huruf mad, dan mad akan hilang bila di-idgham-kan','Karena huruf halq','Karena saktah'],k:1,why:'Al-Anshari: agar mad tidak hilang karena idgham.'},
 {n:52,q:'Dua hal yang membedakan dhad dari zha\' menurut bait 52 adalah …',o:['Jahr dan hams','Istithalah dan makhraj','Ithbaq dan infitah','Qalqalah dan ghunnah'],k:1,why:'«وَالضَّادَ بِاسْتِطَالَةٍ وَمَخْرَجِ مَيِّزْ مِنَ الظَّاءِ».'},
 {n:55,q:'Kata dari akar وَعَظَ yang justru ditulis dengan dhad adalah …',o:['مَوْعِظَة','عِضِينَ','يَعِظُكُمْ','وَعَظْتَ'],k:1,why:'«وَعِظْ سِوَى عِضِينَ»: عِضِينَ (Al-Hijr: 91) dengan dhad, jamak عِضَة (bagian).'},
 {n:58,q:'Pada Al-Qiyamah 22–23, ejaan yang benar adalah …',o:['نَاظِرَة … نَاظِرَة','نَاضِرَة … نَاضِرَة','نَاضِرَة (berseri) … نَاظِرَة (memandang)','نَاظِرَة … نَاضِرَة'],k:2,why:'«وَأُولَى نَاضِرَهْ»: yang pertama dengan dhad, yang kedua dengan zha\'.'},
 {n:59,q:'Bagaimana Hafsh membaca بِضَنِينٍ (At-Takwir: 24)?',o:['Dengan zha\', bermakna tertuduh','Dengan dhad, bermakna kikir','Dua wajah','Dengan tasydid'],k:1,why:'Zha\' adalah bacaan Ibnu Katsir, Abu \'Amr, al-Kisa\'i, dan Ruwais; Hafsh dengan dhad.'},
 {n:62,q:'Urutan martabat ghunnah dari yang paling sempurna adalah …',o:['Mutaharrik → muzhhar → mukhfa → mudgham','Musyaddad → mudgham → mukhfa → muzhhar → mutaharrik','Mukhfa → musyaddad → mudgham','Semuanya sama'],k:1,why:'Al-Anshari: ghunnah pada yang sukun lebih sempurna daripada berharakat, pada yang di-ikhfa\'-kan lebih sempurna daripada yang di-izhar-kan, dan pada yang di-idgham-kan lebih sempurna lagi.'},
 {n:64,q:'Mengapa penazham memberi peringatan khusus pada mim sukun sebelum wau dan fa\'?',o:['Karena wajib ikhfa\'','Karena mim satu makhraj dengan wau dan dekat dengan fa\', sehingga mudah tersamarkan','Karena wajib idgham','Karena qalqalah'],k:1,why:'«وَاحْذَرْ لَدَى وَاوٍ وَفَا أَنْ تَخْتَفِي».'},
 {n:67,q:'عَنْوَنُوا pada bait 67 adalah …',o:['Lafazh Al-Qur\'an di surah An-Nur','Contoh buatan penazham untuk nun sukun sebelum wau dalam satu kata','Qira\'at syadzah','Kesalahan naskah'],k:1,why:'Ia bukan lafazh Al-Qur\'an; dari عَنْوَنَ الْكِتَابَ (memberi judul).'},
 {n:71,q:'Kadar mad wajib muttashil bagi Hafsh thariq asy-Syathibiyyah adalah …',o:['2 harakat','2 atau 4','4 atau 5 (6 saat waqaf pada hamzah)','Hanya 6'],k:2,why:'Muttashil 4/5; boleh 6 bila waqaf pada hamzah di akhir kata.'},
 {n:72,q:'Menurut Syaikh Abdul Hamid, membaca \'aridh lis-sukun 2 harakat ketika munfashil 4 harakat …',o:['Terlarang karena talfiq riwayat','Boleh, karena \'aridh adalah khilaf dirayah, asal konsisten','Wajib','Hanya dalam shalat'],k:1,why:'\'Aridh adalah pilihan (dirayah), bukan khilaf riwayah; yang dituntut adalah taswiyah (konsistensi).'},
 {n:76,q:'Waqaf pada الْحَمْدُ لِلَّهِ (sebelum رَبِّ الْعَالَمِينَ) termasuk waqaf …',o:['Tam','Kafi','Hasan','Qabih'],k:2,why:'Makna sudah sempurna tetapi masih terkait i\'rab (sifat), sehingga ibtida\' harus mengulang, kecuali di kepala ayat.'},
 {n:78,q:'Maksud «لَيْسَ فِي الْقُرْآنِ مِنْ وَقْفٍ وَجَبْ» adalah …',o:['Tidak ada waqaf sama sekali','Tidak ada waqaf yang wajib secara syar\'i sehingga meninggalkannya berdosa','Waqaf hanya di akhir surah','Tanda waqaf mushaf tidak berguna'],k:1,why:'Al-Anshari: tidak ada waqaf yang bila ditinggalkan qari\' berdosa; kecuali karena sebab seperti sengaja merusak makna.'},
 {n:80,q:'Berapa tempat أَنْ لَا ditulis terpisah dalam Al-Qur\'an menurut Ibnul Jazari?',o:['5','7','10','11'],k:2,why:'«فَاقْطَعْ بِعَشْرِ كَلِمَاتٍ أَنْ لَا».'},
 {n:88,q:'Selain sebelas tempat yang terpisah, فِي مَا ditulis …',o:['Terpisah juga','Bersambung: فِيمَا','Dengan alif tambahan','Tergantung qira\'at'],k:1,why:'«وَغَيْرَهَا صِلَا».'},
 {n:93,q:'Mengapa tidak boleh waqaf pada كَالُوا dalam ﴿وَإِذَا كَالُوهُمْ﴾?',o:['Karena mad lazim','Karena ditulis bersambung tanpa alif sesudah wau, sehingga هُمْ adalah maf\'ul','Karena saktah','Karena huruf qalqalah'],k:1,why:'Rasm tanpa alif menunjukkan هُمْ bersambung dengan fi\'il sebagai maf\'ul.'},
 {n:97,q:'امْرَأَة ditulis dengan ta\' mabsuthah bila …',o:['Berada di akhir ayat','Disandarkan kepada suaminya','Berbentuk nakirah','Dibaca jamak'],k:1,why:'Seperti امْرَأَتُ الْعَزِيزِ، امْرَأَتَ نُوحٍ، امْرَأَتَ فِرْعَوْنَ.'},
 {n:100,q:'Kaidah umum bait 100: kata yang diperselisihkan antara bacaan jamak dan mufrad ditulis …',o:['Dengan ha\'','Dengan ta\' mabsuthah','Tanpa ta\'','Dengan alif'],k:1,why:'«وَكُلُّ مَا اخْتُلِفْ جَمْعًا وَفَرْدًا فِيهِ بِالتَّاءِ عُرِفْ».'},
 {n:101,q:'Saat ibtida\' dengan امْشُوا (Al-Mulk: 15), hamzah washal dibaca …',o:['Dhammah, karena huruf ketiga berdhammah','Kasrah, karena dhammahnya \'aridh','Fathah','Tanpa hamzah'],k:1,why:'Dhammah pada syin adalah \'aridh (asalnya امْشِيُوا), sehingga hamzah dikasrahkan.'},
 {n:105,q:'Pada kata manakah raum TIDAK boleh dilakukan?',o:['نَسْتَعِينُ','الدِّينِ','رَيْبَ','الرَّحِيمِ'],k:2,why:'Raum tidak dilakukan pada fathah/nashab.'},
 {n:109,q:'Jumlah 107 bait diambil dari hitungan jummal huruf …',o:['ق ز','ق ر','ص ز','ك ز'],k:0,why:'ق = 100 dan ز = 7.'}
];

MAKTABAH.add(T);

})();
