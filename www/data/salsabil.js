/* salsabil — dibangun dari src/salsabil */
(function(){
const SH='https://shamela.ws/book/';
const MMN=b=>typeof b==='string'?{t:b}:(Array.isArray(b)?{t:b[0],c:(b.length===2&&Array.isArray(b[1])?b[1]:b.slice(1)).map(MMN)}:b);
const MM=(t,...br)=>({t,c:br.map(MMN)});
const K=(kitab,id,pid,hal)=>({kitab,url:SH+id+'/'+pid,hal});
const WAFI='Al-Bayan al-Wafi fi Syarh as-Salsabil asy-Syafi — Dr. Taufiq As\'ad Hamarsyah & Dr. Muhammad Khalid Manshur (Dar \'Ammar, Amman)';
const WF=(ar,id,p)=>({ar,id,kitab:WAFI,hal:'hlm. PDF '+p});
const SYS=f=>({src:'Daurah Matan as-Salsabil asy-Syafi — Syaikh Abdul Hamid Ahmad Isa Karkar, Ma\'had al-Fath & Al-Hikmah College, 8 Jumadil Akhir 1444 H / 1 Jan 2023 (dokumen Project "Syarah Lengkap Matan As-Salsabil Asy-Syafi")',f});
const HQ=(ar,id,pid,hal)=>({ar,id,...K('Hidayat al-Qari ila Tajwid Kalam al-Bari — \'Abdul Fattah al-Murshifi',22869,pid,hal)});
const WR=s=>'Al-Bayan al-Wafi (riwayat lisan Syaikh Hamzah Thahir dari nazhim)'+(s?' — '+s:'');
const T={id:'salsabil',short:'As-Salsabil',ar:'السَّلْسَبِيلُ الشَّافِي',author:'Syaikh \'Utsman bin Sulaiman Murad \'Ali Agha (1898 M – w. antara 1950–1960 M)',
 dhNote:'Teks bait mengikuti cetakan <b>tahqiq Dr. Hamid Khairullah</b> dengan pengantar Syaikh \'Abdul Fattah Madkur (murid langsung nazhim), 265 bait ditambah <i>Risalah Qashr al-Munfashil</i> 15 bait. Di bawah ini perbedaan dengan riwayat yang dipakai <b>al-Bayan al-Wafi</b> (dinukil lisan oleh Syaikh Hamzah Thahir dari nazhim, 268 bait) dan dengan edisi Syaikh Sa\'id Samur, sejauh disebut oleh kedua pensyarah.',
 intro:'**As-Salsabil asy-Syafi** adalah manzhumah bahar rajaz karya Syaikh **\'Utsman bin Sulaiman Murad \'Ali Agha** (lahir 1898 M di Mallawi, Minya, Mesir Hulu), pengajar qira\'at di serambi al-Azhar dan syaikh maqra\'ah Masjid al-Husain di Kairo. Menurut al-Murshifi (Hidayat al-Qari), berdasarkan surat muridnya Syaikh Sa\'id Samur, beliau wafat antara tahun 1950 dan 1960 M; beliau juga menulis syarah atas nazhm ini. Di antara muridnya: Syaikh Abu al-\'Ainain Syu\'aisya\', Syaikh \'Abdul Fattah Madkur, Syaikh al-\'Uryan, dan Dr. \'Abdul \'Aziz \'Abdul Hafizh.\n\nNazhm ini mengikuti **riwayat Hafsh thariq asy-Syathibiyyah**. Ia menghimpun isi Tuhfatul Athfal dan al-Jazariyyah lalu menambah: definisi nun sukun dan tanwin, definisi operasional izhar–idgham–iqlab–ikhfa\', **tingkatan ghunnah**, macam-macam lam, alqab al-huruf, huruf far\'iyyah, mitslain dan saudara-saudaranya, lahn dan wajib syar\'i/shina\'i, tahdzir per huruf, tanbihat riwayat Hafsh, serta rasm (maqthu\'–maushul, ta\' mabsuthah, hadzf). Di akhirnya ada **Risalah Qashr al-Munfashil** (15 bait): syarat-syarat bila Hafsh dibaca dengan qashr munfashil dari thariq ath-Thayyibah.\n\n**Teks**: cetakan tahqiq Dr. Hamid Khairullah (pengantar Syaikh \'Abdul Fattah Madkur). Harakat bait dilengkapi tim situs ini mengikuti wazan rajaz dan cetakan tersebut.\n\n**Sumber syarah**: (1) **al-Bayan al-Wafi** karya Dr. Taufiq As\'ad Hamarsyah dan Dr. Muhammad Khalid Manshur, sebagai faidah utama per bait; (2) transkrip **daurah Syaikh Abdul Hamid Ahmad Isa Karkar**, yang bersanad kepada nazhim melalui Syaikh \'Abdul Fattah Madkur; (3) kitab induk: an-Nasyr, Hidayat al-Qari, Nihayat al-Qaul al-Mufid. Nukilan al-Bayan al-Wafi diambil dari pemindaian (OCR) lalu dirapikan; halaman disebut menurut nomor halaman PDF.',
 refs:[
  {title:'As-Salsabil asy-Syafi (matan)',ar:'السَّلْسَبِيلُ الشَّافِي',author:'\'Utsman bin Sulaiman Murad; tahqiq Dr. Hamid Khairullah',note:'Acuan teks 265 bait + Risalah Qashr al-Munfashil 15 bait (PDF dari pengguna).'},
  {title:'Al-Bayan al-Wafi fi Syarh as-Salsabil asy-Syafi',ar:'الْبَيَانُ الْوَافِي فِي شَرْحِ السَّلْسَبِيلِ الشَّافِي',author:'Dr. Taufiq As\'ad Hamarsyah & Dr. Muhammad Khalid Manshur',note:'Syarah utama. Riwayat matannya dinukil lisan oleh Syaikh Hamzah Thahir dari nazhim (268 bait); sering membandingkan dengan edisi Syaikh Sa\'id Samur.'},
  {title:'Transkrip Daurah Matan as-Salsabil asy-Syafi',ar:'',author:'Syaikh Abdul Hamid Ahmad Isa Karkar',note:'Faidah daurah (1 Jan 2023), dengan catatan verifikasi bila ada yang perlu diluruskan.'},
  {title:'An-Nasyr fil Qira\'at al-\'Asyr',ar:'النَّشْرُ فِي الْقِرَاءَاتِ الْعَشْرِ',author:'Ibnul Jazari (w. 833 H)',note:'Rujukan tahrir thariq.',url:SH+'22642'},
  {title:'Hidayat al-Qari ila Tajwid Kalam al-Bari',ar:'هِدَايَةُ الْقَارِي',author:'\'Abdul Fattah al-Murshifi',note:'Biografi singkat nazhim dan rincian bab-bab tajwid.',url:SH+'22869'},
  {title:'Nihayat al-Qaul al-Mufid',ar:'نِهَايَةُ الْقَوْلِ الْمُفِيدِ',author:'Muhammad Makki Nashr',note:'Banyak dirujuk al-Bayan al-Wafi.'}
 ],
 babs:[],baits:[],quiz:[]};
const B=o=>T.baits.push(o);const BAB=o=>T.babs.push(o);

BAB({id:'khutbah',title:'Khutbah',ar:'الْخُطْبَةُ',from:1,to:5,
 mindmap:MM('Khutbah',['Pembuka','Hamdalah','Shalawat'],['Nama nazhm','As-Salsabil asy-Syafi','Cukup untuk tajwid'],['Doa','Diterima','Bermanfaat','Ikhlas'])});

B({n:1,judul:'Hamdalah dan shalawat',
 s1:'بَدَأْتُ بِالْحَمْدِ وَبِالصَّلَاةِ',s2:'عَلَى النَّبِيْ وَآلِهِ الْهُدَاةِ',
 terjemah:'Aku memulai dengan pujian (kepada Allah) dan dengan shalawat atas Nabi serta keluarganya, para pemberi petunjuk.',
 mufradat:[['بَدَأْتُ','aku memulai',''],['الْحَمْد','pujian','kepada Allah'],['الْهُدَاةِ','para pemberi petunjuk','jamak هَادٍ; sifat bagi آل']],
 syarah:'Nazhim membuka karyanya dengan **hamdalah** dan **shalawat**, mengikuti adab para ulama dalam memulai karya ilmiah. Basmalah tidak disebut dalam bait, tetapi tercetak di atas manzhumah.\n\nKata **النَّبِيْ** dibaca dengan ya\' sukun karena tuntutan wazan. **Al** (keluarga) disifati **الْهُدَاةِ**: mereka orang-orang yang menunjukkan jalan kebenaran.',
 contoh:[],
 nukilan:[WF('بدأ الناظم بالحمد والصلاة على النبي ﷺ وآله','Nazhim memulai dengan hamdalah dan shalawat atas Nabi ﷺ dan keluarganya, mengikuti cara para penulis.',9)],
 mindmap:MM('Bait 1',['Hamdalah','Pujian kepada Allah'],['Shalawat',['Nabi ﷺ','Keluarga: الْهُدَاة']]),
 syaikh:SYS([{t:'Nazhm sekaligus matan',k:'**Nazhm** secara bahasa: himpunan; secara istilah: ucapan berwazan dan berqafiyah. **Matan** secara bahasa: punggung sesuatu; secara istilah: teks pokok yang disyarah. As-Salsabil adalah keduanya, ditulis dalam **bahar rajaz** (مُسْتَفْعِلُنْ ×3 setiap syathar).'},{t:'Menghafal matan',k:'Syaikh menukil ungkapan: «مَنْ حَفِظَ الْمُتُونَ حَازَ الْفُنُونَ» — siapa yang menghafal matan-matan, ia menguasai cabang-cabang ilmu.'}])
});

B({n:2,judul:'Nazhm yang memberi petunjuk',
 s1:'وَبَعْدُ: خُذْ نَظْمًا أَتَاكَ جَيِّدَا',s2:'يَهْدِيكَ إِنْ أَرَدْتَ أَنْ تُجَوِّدَا',
 terjemah:'Amma ba\'du: ambillah sebuah nazhm yang datang kepadamu dengan baik, yang menunjukimu bila engkau ingin membaca dengan tajwid.',
 mufradat:[['وَبَعْدُ','adapun sesudah itu','pemisah mukadimah dan isi'],['نَظْمًا','syair ilmiah',''],['تُجَوِّدَا','membaca dengan tajwid','alif ithlaq']],
 syarah:'**وَبَعْدُ** adalah ringkasan dari «أَمَّا بَعْدُ», pemisah antara pembuka dan isi. Nazhim lalu menawarkan nazhm-nya sebagai **penunjuk** bagi siapa saja yang ingin **mentajwidkan** bacaan.\n\nTajwid secara bahasa adalah **memperindah**; secara istilah: memberi setiap huruf haknya (sifat lazim) dan mustahaknya (sifat \'aridh). Definisi nazhim sendiri ada di bait 147.',
 contoh:[],
 mindmap:MM('Bait 2',['وَبَعْدُ','Pemisah pembuka'],['Nazhm yang baik','Petunjuk tajwid'])
});

B({n:3,judul:'Nama: As-Salsabil asy-Syafi',
 s1:'سَمَّيْتُهُ بِـ«السَّلْسَبِيلِ الشَّافِي»',s2:'فَهْوَ لِتَجْوِيدِ الْقُرَانِ كَافِ',
 terjemah:'Aku menamainya «As-Salsabil asy-Syafi» (mata air yang menyembuhkan), maka ia mencukupi untuk tajwid Al-Qur\'an.',
 mufradat:[['السَّلْسَبِيل','nama mata air di surga','QS. Al-Insan: 18'],['الشَّافِي','yang menyembuhkan / memuaskan',''],['الْقُرَان','Al-Qur\'an','dibaca tanpa hamzah (naql) karena wazan'],['كَافِ','mencukupi','asalnya كَافٍ']],
 syarah:'**Salsabil** adalah nama mata air di surga: ﴿عَيْنًا فِيهَا تُسَمَّى سَلْسَبِيلًا﴾. Seperti air itu menghilangkan dahaga, nazhm ini diharapkan **mengobati dahaga** penuntut ilmu tajwid.\n\nKlaim «**cukup**» bukan berlebihan. Nazhm ini memuat bab-bab Tuhfah dan al-Jazariyyah sekaligus, ditambah bab-bab yang tidak ada pada keduanya.\n\nKata **الْقُرَان** dibaca dengan memindahkan harakat hamzah ke ra\' (seperti bacaan Ibnu Katsir) karena wazan, bukan cara membaca lafazh itu dalam mushaf.',
 contoh:[{ayat:'عَيْنًا فِيهَا تُسَمَّى سَلْسَبِيلًا',hl:'سَلْسَبِيلًا',surah:'QS. Al-Insan: 18',ket:'Asal nama nazhm.'}],
 nukilan:[WF('السلسبيل: اسم عين في الجنة','Salsabil adalah nama sebuah mata air di surga.',9)],
 mindmap:MM('Bait 3',['Nama','السَّلْسَبِيل: mata air surga','الشَّافِي: menyembuhkan'],['Klaim','Cukup untuk tajwid']),
 syaikh:SYS([{t:'Mengapa mempelajari Salsabil?',k:'Tuhfah unggul dalam nun sukun–tanwin dan mad, tetapi tanpa makharij, sifat, dan rasm. Al-Jazariyyah unggul dalam makharij, sifat, tafkhim–tarqiq, dan rasm, tetapi tanpa definisi hukum dan tingkatan ghunnah. Salsabil menghimpun keduanya «dua kali lipat Tuhfah dan dua kali lipat al-Jazariyyah», ditambah definisi, maratib ghunnah, huruf far\'iyyah, alqab, dan al-mahdzuf rasman. Pemula tetap dianjurkan memulai dari Tuhfah dan al-Jazariyyah.'}])
});

B({n:4,judul:'Doa agar diterima',
 s1:'فَمُنَّ بِالْقَبُولِ يَا أَللَّهُ',s2:'وَانْفَعْ بِهِ جَمِيعَ مَنْ تَلَاهُ',
 terjemah:'Maka karuniakanlah penerimaan, wahai Allah, dan berilah manfaat dengannya kepada semua orang yang membacanya.',
 mufradat:[['مُنَّ','karuniakanlah','dari الْمَنّ'],['يَا أَللَّهُ','wahai Allah','hamzah qatha\' karena nida\''],['تَلَاهُ','membacanya','']],
 syarah:'Nazhim memohon dua hal: **diterima** di sisi Allah, dan **bermanfaat** bagi setiap pembacanya.\n\nPada **يَا أَللَّهُ** hamzah lafzhul jalalah diucapkan sebagai hamzah qatha\'. Ini dibolehkan dalam nida\' (seruan) kepada lafzhul jalalah dan diperlukan untuk wazan.',
 contoh:[],
 mindmap:MM('Bait 4',['Doa',['Diterima','Bermanfaat bagi pembaca']])
});

B({n:5,judul:'Ikhlas karena Allah',
 s1:'وَاجْعَلْهُ دَاعِيًا إِلَى النَّعِيمِ',s2:'وَخَالِصًا لِوَجْهِكَ الْكَرِيمِ',
 terjemah:'Jadikanlah ia penyeru menuju kenikmatan (surga), dan murni karena Wajah-Mu Yang Mulia.',
 mufradat:[['دَاعِيًا','penyeru','sebab masuk surga'],['النَّعِيم','kenikmatan','yakni surga'],['خَالِصًا','murni','ikhlas']],
 syarah:'Doa penutup khutbah: semoga nazhm ini menjadi **sebab menuju surga** dan **murni** karena Allah. Ikhlas adalah syarat diterimanya amal, termasuk menulis dan mengajarkan ilmu Al-Qur\'an.',
 contoh:[],
 mindmap:MM('Bait 5',['Doa',['Sebab menuju surga','Ikhlas karena Allah']])
});

BAB({id:'istiadzah',title:'Isti\'adzah & Basmalah',ar:'بَابُ الِاسْتِعَاذَةِ',from:6,to:10,
 mindmap:MM('Isti\'adzah',['Awal bacaan: 4 wajah',['Qath\' al-jami\'','Qath\' awal, washl tsani','Washl awal, qath\' tsani','Washl al-jami\'']],['Antara dua surah',['3 boleh','Washl awal + qath\' tsani: terlarang']],['Al-Anfal–At-Taubah',['Washl','Saktah','Waqf'],'Tanpa basmalah'])});

B({n:6,judul:'Empat wajah isti\'adzah',
 s1:'يَجُوزُ إِنْ شَرَعْتَ فِي الْقِرَاءَةْ',s2:'أَرْبَعُ أَوْجُهٍ لِلِاسْتِعَاذَةْ',
 terjemah:'Boleh, bila engkau memulai bacaan, empat wajah bagi isti\'adzah.',
 mufradat:[['يَجُوزُ','boleh',''],['شَرَعْتَ','engkau memulai',''],['الِاسْتِعَاذَة','membaca ta\'awwudz','أَعُوذُ بِاللَّهِ مِنَ الشَّيْطَانِ الرَّجِيمِ']],
 syarah:'Ketika memulai bacaan di **awal surah**, ada tiga bagian: isti\'adzah, basmalah, dan awal surah. Dari situ muncul **empat wajah** yang semuanya boleh, dirinci di bait berikut.\n\nKata **يَجُوزُ** mengisyaratkan hukum isti\'adzah menurut jumhur: **sunnah**, bukan wajib. Perintah ﴿فَاسْتَعِذْ بِاللَّهِ﴾ dipahami sebagai anjuran.',
 dhabth:[{l:'إِنْ شَرَعْتَ فِي الْقِرَاءَةْ',k:'Riwayat al-Bayan al-Wafi: «إِنْ شَرَعْتَ **بِالْقِرَاءَةْ**».',s:WR('hlm. PDF 10')}],
 contoh:[{ayat:'فَإِذَا قَرَأْتَ الْقُرْآنَ فَاسْتَعِذْ بِاللَّهِ مِنَ الشَّيْطَانِ الرَّجِيمِ',hl:'فَاسْتَعِذْ',surah:'QS. An-Nahl: 98',ket:'Dalil isti\'adzah.'}],
 nukilan:[WF('أول كلمة بدأ بها صاحب المتن توضح رأي الجمهور في حكم الاستعاذة عند البدء بالقراءة: حكمها جائز وليس بواجب','Kata pertama nazhim («يَجُوزُ») menjelaskan pendapat jumhur: isti\'adzah ketika memulai bacaan hukumnya boleh (sunnah), tidak wajib. Dawud azh-Zhahiri mewajibkannya berdasarkan zhahir ayat; pendapat jumhur lebih kuat karena tidak ada riwayat Nabi ﷺ mewajibkan atau menganggap berdosa yang meninggalkannya.',10)],
 mindmap:MM('Bait 6',['Hukum isti\'adzah',['Jumhur: sunnah','Dawud azh-Zhahiri: wajib']],['Awal surah','4 wajah'])
});

B({n:7,judul:'Rincian empat wajah',
 s1:'قَطْعُ الْجَمِيعِ ثُمَّ وَصْلُ الثَّانِي',s2:'وَوَصْلُ أَوَّلٍ وَوَصْلُ اثْنَانِ',
 terjemah:'Memutus semuanya; lalu menyambung yang kedua; menyambung yang pertama; dan menyambung keduanya.',
 mufradat:[['قَطْعُ الْجَمِيعِ','memutus semua','waqaf di setiap bagian'],['وَصْلُ الثَّانِي','menyambung yang kedua','basmalah + awal surah'],['وَصْلُ أَوَّلٍ','menyambung yang pertama','isti\'adzah + basmalah'],['وَصْلُ اثْنَانِ','menyambung keduanya','semuanya bersambung']],
 syarah:'Empat wajah ketika memulai di awal surah:\n1. **Qath\' al-jami\'**: waqaf setelah isti\'adzah, waqaf setelah basmalah, lalu awal surah.\n2. **Washl ats-tsani**: waqaf setelah isti\'adzah, lalu basmalah disambung ke awal surah.\n3. **Washl al-awwal**: isti\'adzah disambung ke basmalah, waqaf, lalu awal surah.\n4. **Washl al-jami\'**: ketiganya disambung dalam satu nafas.\n\nKata **اثْنَانِ** dibaca dengan alif (hikayah/darurat wazan); yang dimaksud: menyambung kedua sambungan.',
 contoh:[],
 nukilan:[WF('قطع الجميع، والمراد بالجميع: الاستعاذة والبسملة وأول السورة','"Memutus semua" maksudnya: isti\'adzah, basmalah, dan awal surah masing-masing dipisah dengan waqaf.',10)],
 mindmap:MM('Bait 7',['4 wajah',['Qath\' semua','Qath\' 1, washl 2','Washl 1, qath\' 2','Washl semua']])
});

B({n:8,judul:'Antara dua surah: tiga wajah',
 s1:'وَجَائِزٌ مِنْ هَذِهِ بَيْنَ السُّوَرْ',s2:'ثَلَاثَةٌ وَوَاحِدٌ لَمْ يُعْتَبَرْ',
 terjemah:'Dari wajah-wajah ini, yang boleh di antara dua surah ada tiga, dan satu tidak dianggap.',
 mufradat:[['بَيْنَ السُّوَرْ','antara dua surah','akhir surah + basmalah + awal surah'],['لَمْ يُعْتَبَرْ','tidak dianggap','terlarang']],
 syarah:'Ketika menyambung **akhir surah** dengan **awal surah berikutnya**, bagiannya: akhir surah, basmalah, awal surah. Dari empat kemungkinan, **tiga boleh** dan **satu terlarang**; rinciannya di bait 9.',
 contoh:[],
 mindmap:MM('Bait 8',['Antara dua surah',['3 boleh','1 terlarang']])
});

B({n:9,judul:'Rincian wajah antara dua surah',
 s1:'فَاقْطَعْ عَلَيْهِمَا وَصِلْ ثَانِيهِمَا',s2:'وَصِلْهُمَا وَلَا تَصِلْ أُولَاهُمَا',
 terjemah:'Maka putuslah pada keduanya, sambunglah yang kedua dari keduanya, sambunglah keduanya; dan jangan menyambung yang pertama saja.',
 mufradat:[['فَاقْطَعْ عَلَيْهِمَا','putus pada keduanya','qath\' al-jami\''],['وَصِلْ ثَانِيهِمَا','sambung yang kedua','basmalah + awal surah'],['وَلَا تَصِلْ أُولَاهُمَا','jangan sambung yang pertama saja','akhir surah + basmalah lalu waqaf']],
 syarah:'Tiga wajah yang boleh:\n1. **Qath\' al-jami\'**: waqaf di akhir surah, waqaf pada basmalah, lalu awal surah.\n2. **Qath\' al-awwal wa washl ats-tsani**: waqaf di akhir surah, lalu basmalah disambung ke awal surah.\n3. **Washl al-jami\'**.\n\nYang **terlarang**: menyambung akhir surah dengan basmalah lalu waqaf. Alasannya, pendengar bisa menyangka basmalah termasuk akhir surah sebelumnya, padahal basmalah dibaca untuk awal surah.',
 contoh:[],
 mindmap:MM('Bait 9',['Boleh',['Qath\' semua','Qath\' 1, washl 2','Washl semua']],['Terlarang','Washl 1, qath\' 2']),
 syaikh:SYS([{t:'Dalil dari asy-Syathibiyyah',k:'Syaikh menukil bait Hirz al-Amani: «وَمَهْمَا تَصِلْهَا مَعْ أَوَاخِرِ سُورَةٍ ... فَلَا تَقِفَنَّ الدَّهْرَ فِيهَا فَتُثْقَلَا». Alasannya agar tidak disangka basmalah adalah ayat terakhir surah sebelumnya.'}])
});

B({n:10,judul:'Antara Al-Anfal dan At-Taubah',
 s1:'وَبَيْنَ أَنْفَالٍ وَتَوْبَةٍ أَتَى',s2:'وَصْلٌ وَسَكْتٌ ثُمَّ وَقْفٌ يَا فَتَى',
 terjemah:'Di antara Al-Anfal dan At-Taubah datang (tiga wajah): washl, saktah, lalu waqaf, wahai pemuda.',
 mufradat:[['أَنْفَال','Surah Al-Anfal',''],['تَوْبَة','Surah At-Taubah (Bara\'ah)',''],['سَكْت','saktah','berhenti sejenak tanpa nafas']],
 syarah:'Surah **At-Taubah** tidak diawali basmalah. Karena itu antara Al-Anfal dan At-Taubah hanya ada tiga wajah, semuanya **tanpa basmalah**:\n1. **Washl**: akhir Al-Anfal disambung ke awal At-Taubah (﴿عَلِيمٌ ۝ بَرَاءَةٌ﴾, dengan iqlab tanwin).\n2. **Saktah**: diam sejenak tanpa mengambil nafas.\n3. **Waqf**: berhenti dengan nafas, lalu memulai At-Taubah.\n\nBila **memulai bacaan dari awal At-Taubah**, isti\'adzah dibaca tanpa basmalah.',
 contoh:[{ayat:'إِنَّ اللَّهَ بِكُلِّ شَيْءٍ عَلِيمٌ ۝ بَرَاءَةٌ مِنَ اللَّهِ',hl:'عَلِيمٌ ۝ بَرَاءَةٌ',surah:'QS. Al-Anfal: 75 – At-Taubah: 1',ket:'Washl: iqlab tanwin ke ba\'.'}],
 mindmap:MM('Bait 10',['Al-Anfal → At-Taubah','Tanpa basmalah',['Washl','Saktah','Waqf']])
});

BAB({id:'tarifnun',title:'Definisi Nun Sukun & Tanwin',ar:'بَابُ تَعْرِيفِ النُّونِ السَّاكِنَةِ وَالتَّنْوِينِ',from:11,to:15,
 mindmap:MM('Nun sukun vs tanwin',['Nun sukun',['Asli','Tetap: lafazh, washal, tulisan, waqaf','Isim, fi\'il, huruf','Tengah & akhir']],['Tanwin',['Nun sukun tambahan','Akhir isim','Tetap: lafazh & washal','Gugur: tulisan & waqaf']])});

B({n:11,judul:'Pengantar definisi',
 s1:'اعْلَمْ بِأَنَّ النُّونَ وَالتَّنْوِينَا',s2:'قَدْ عَرَّفُوهُمَا بِأَنَّ النُّونَا',
 terjemah:'Ketahuilah bahwa nun dan tanwin telah mereka definisikan: bahwa nun itu...',
 mufradat:[['عَرَّفُوهُمَا','mereka mendefinisikan keduanya','para ulama'],['النُّونَا','nun','alif ithlaq']],
 syarah:'Bab ini adalah salah satu keistimewaan Salsabil: **definisi** nun sukun dan tanwin yang **tidak ada** dalam Tuhfah dan al-Jazariyyah. Kalimat bait ini bersambung (tadhmin) dengan bait berikutnya.',
 contoh:[],
 mindmap:MM('Bait 11',['Definisi','Nun sukun','Tanwin'])
});

B({n:12,judul:'Nun sukun: asli dan tetap',
 s1:'سَاكِنَةٌ أَصْلِيَّةٌ تَثْبُتُ فِي',s2:'لَفْظٍ وَوَصْلٍ ثُمَّ خَطٍّ مَوْقِفِ',
 terjemah:'...(adalah nun) sukun yang asli, tetap dalam lafazh, washal, lalu tulisan dan waqaf.',
 mufradat:[['أَصْلِيَّةٌ','asli','bagian dari bentuk kata'],['خَطٍّ','tulisan','rasm'],['مَوْقِفِ','waqaf','']],
 syarah:'**Nun sukun** adalah nun yang tidak berharakat dan **asli**. Ia tetap ada dalam **empat keadaan**: diucapkan, ketika washal, ditulis, dan ketika waqaf.\n\n"Asli" di sini sebagai lawan tanwin yang tambahan. Al-Bayan al-Wafi menambahkan: nun sukun bisa juga **zaidah** dalam timbangan kata, seperti ﴿فَانْطَلَقُوا﴾ (wazan انْفَعَلُوا). Yang dimaksud nazhim: nun yang tetap dalam tulisan dan waqaf, berbeda dengan tanwin.',
 contoh:[{ayat:'أَنْعَمْتَ عَلَيْهِمْ',hl:'أَنْعَمْتَ',surah:'QS. Al-Fatihah: 7',ket:'Nun sukun di tengah kata.'}],
 nukilan:[WF('النون الساكنة: هي حرف أصلي من حروف الهجاء وهي النون العارية عن الحركة، وتأتي في أول الكلمة باعتبارها فاء الكلمة، وفي وسطها عين الكلمة، وفي آخرها لام الكلمة','Nun sukun adalah huruf hijaiyyah asli yang tidak berharakat. Ia bisa menjadi fa\' kata, \'ain kata, atau lam kata, dan ada pada isim, fi\'il, serta huruf. Ia juga bisa tambahan (zaidah) seperti pada ﴿فَانْطَلَقُوا﴾.',12)],
 mindmap:MM('Bait 12',['Nun sukun',['Tidak berharakat','Asli'],['Tetap dalam',['Lafazh','Washal','Tulisan','Waqaf']]])
});

B({n:13,judul:'Tempat nun sukun',
 s1:'وَهْيَ تَكُونُ فِي اسْمٍ اوْ فِعْلٍ وَفِي',s2:'حَرْفٍ وَفِي وَسْطٍ تُرَى وَطَرَفِ',
 terjemah:'Ia terdapat pada isim, fi\'il, dan huruf; ia terlihat di tengah dan di ujung (kata).',
 mufradat:[['اسْمٍ اوْ','isim atau','hamzah أَوْ dinaql karena wazan'],['وَسْطٍ','tengah',''],['طَرَفِ','ujung','']],
 syarah:'Nun sukun ada pada **tiga jenis kata**: isim (﴿الْأَنْهَارُ﴾), fi\'il (﴿يَنْأَوْنَ﴾), dan huruf (﴿مِنْ﴾، ﴿عَنْ﴾، ﴿إِنْ﴾). Letaknya di **tengah** atau **ujung** kata.\n\nIni berbeda dengan tanwin yang hanya ada pada isim dan hanya di ujung kata.',
 contoh:[{ayat:'وَهُمْ يَنْهَوْنَ عَنْهُ وَيَنْأَوْنَ عَنْهُ',hl:'يَنْأَوْنَ',surah:'QS. Al-An\'am: 26',ket:'Nun sukun di tengah fi\'il.'},{ayat:'مِنْ أَمْرِ رَبِّي',hl:'مِنْ',surah:'QS. Al-Isra\': 85',ket:'Nun sukun di ujung huruf.'}],
 mindmap:MM('Bait 13',['Jenis kata',['Isim','Fi\'il','Huruf']],['Letak',['Tengah','Ujung']])
});

B({n:14,judul:'Tanwin: nun sukun tambahan',
 s1:'وَلَكِنِ التَّنْوِينُ نُونٌ سَاكِنَةْ',s2:'زَائِدَةٌ فِي آخِرِ اسْمٍ كَائِنَةْ',
 terjemah:'Adapun tanwin adalah nun sukun tambahan yang berada di akhir isim.',
 mufradat:[['زَائِدَةٌ','tambahan','bukan bagian kata asli'],['آخِرِ اسْمٍ','akhir isim','']],
 syarah:'**Tanwin** adalah nun sukun **tambahan** yang menempel di **akhir isim**. Dalam mushaf ia ditandai dengan harakat ganda: fathatain, kasratain, atau dhammatain.\n\nTiga ciri pembeda dari nun sukun: (1) **tambahan**, bukan asli; (2) hanya di **akhir** kata; (3) hanya pada **isim**.',
 contoh:[{ayat:'سَلَامٌ هِيَ حَتَّى مَطْلَعِ الْفَجْرِ',hl:'سَلَامٌ',surah:'QS. Al-Qadr: 5',ket:'Tanwin dhammah.'},{ayat:'فَهُوَ فِي عِيشَةٍ رَاضِيَةٍ',hl:'عِيشَةٍ رَاضِيَةٍ',surah:'QS. Al-Qari\'ah: 7',ket:'Tanwin kasrah.'}],
 nukilan:[WF('التنوين: هو نون ساكنة زائدة تلحق آخر الاسم لفظاً لا خطاً في الوصل لغير توكيد','Tanwin adalah nun sukun tambahan yang menyusul akhir isim, ada dalam lafazh tetapi tidak dalam tulisan, ketika washal, bukan untuk taukid. Tandanya: dua fathah, dua kasrah, atau dua dhammah.',13)],
 mindmap:MM('Bait 14',['Tanwin',['Nun sukun','Tambahan','Akhir isim']],['Tanda',['ـًـ','ـٍـ','ـٌـ']])
});

B({n:15,judul:'Tanwin: ada dalam lafazh, gugur dalam tulisan dan waqaf',
 s1:'تَثْبُتُ فِي اللَّفْظِ وَفِي الْوَصْلِ وَلَا',s2:'تَثْبُتُ فِي الْخَطِّ وَفِي الْوَقْفِ كِلَا',
 terjemah:'Ia tetap dalam lafazh dan ketika washal, dan tidak tetap dalam tulisan dan ketika waqaf, keduanya.',
 mufradat:[['تَثْبُتُ','tetap ada',''],['الْخَطّ','tulisan',''],['كِلَا','keduanya','tulisan dan waqaf']],
 syarah:'Tanwin **diucapkan** ketika washal, tetapi **tidak ditulis** sebagai huruf nun dan **gugur ketika waqaf**:\n- Tanwin **fathah**: waqaf dengan **alif** (mad \'iwadh), misalnya ﴿عَلِيمًا﴾ → ‘alīmā.\n- Tanwin **dhammah/kasrah**: waqaf dengan **sukun**.\n- Tanwin pada **ta\' marbuthah**: waqaf dengan **ha\' sukun**, misalnya ﴿مَغْفِرَةٍ﴾ → maghfirah.',
 contoh:[{ayat:'وَكَانَ اللَّهُ عَلِيمًا حَكِيمًا',hl:'حَكِيمًا',surah:'QS. An-Nisa\': 17',ket:'Waqaf: ḥakīmā (mad \'iwadh).'}],
 nukilan:[WF('النون الساكنة ثابتة دائماً في اللفظ والوصل والخط والوقف، أما التنوين فيثبت في اللفظ والوصل ويسقط في الخط والوقف','Perbedaan ringkas: nun sukun selalu tetap dalam lafazh, washal, tulisan, dan waqaf; tanwin tetap dalam lafazh dan washal, gugur dalam tulisan dan waqaf. Nun sukun ada di tengah dan akhir kata, tanwin hanya di akhir. Nun sukun ada pada isim, fi\'il, dan huruf; tanwin hanya pada isim.',13)],
 mindmap:MM('Bait 15',['Tetap',['Lafazh','Washal']],['Gugur',['Tulisan','Waqaf',['Fathah → alif','Dhammah/kasrah → sukun','Ta\' marbuthah → ha\'']]]),
 syaikh:SYS([{t:'Manfaat definisi bagi pengajar',k:'Syaikh menekankan bahwa menghafal dua bait definisi ini sangat memudahkan pengajar menerangkan perbedaan nun sukun dan tanwin kepada murid: nun sukun tetap dalam empat keadaan; tanwin tetap dalam lafazh dan washal saja.'}])
});

BAB({id:'ahkamnun',title:'Hukum Nun Sukun & Tanwin',ar:'بَابُ أَحْكَامِ النُّونِ السَّاكِنَةِ وَالتَّنْوِينِ',from:16,to:21,
 mindmap:MM('4 hukum',['Izhar halqi','ء هـ ع ح غ خ'],['Idgham',['Tanpa ghunnah: ل ر','Dengan ghunnah: يَنْمُو','Satu kata: izhar muthlaq']],['Iqlab','ب → mim + ghunnah'],['Ikhfa\'','15 huruf'])});

B({n:16,judul:'Empat hukum',
 s1:'أَحْكَامُ تَنْوِينٍ وَنُونٍ أَرْبَعَةْ',s2:'مِنْ قَبْلِ أَحْرُفِ الْهِجَاءِ التَّابِعَةْ',
 terjemah:'Hukum tanwin dan nun (sukun) ada empat, (ketika berada) sebelum huruf-huruf hijaiyyah yang mengikutinya.',
 mufradat:[['أَرْبَعَةْ','empat','izhar, idgham, iqlab, ikhfa\''],['التَّابِعَةْ','yang mengikuti','huruf sesudah nun/tanwin']],
 syarah:'Hukum nun sukun dan tanwin ditentukan oleh **huruf sesudahnya**. Jumlahnya **empat**: izhar, idgham, iqlab, ikhfa\'.\n\nHuruf **alif** tidak masuk hitungan karena alif selalu sukun dan tidak mungkin datang setelah sukun. Jadi yang dihitung 28 huruf: 6 izhar + 6 idgham + 1 iqlab + 15 ikhfa\'.',
 contoh:[],
 mindmap:MM('Bait 16',['4 hukum',['Izhar: 6','Idgham: 6','Iqlab: 1','Ikhfa\': 15']],['Jumlah: 28 huruf','Alif tidak dihitung'])
});

B({n:17,judul:'Izhar halqi',
 s1:'أَظْهِرْهُمَا مِنْ قَبْلِ هَمْزٍ هَاءِ',s2:'عَيْنٍ وَحَاءٍ ثُمَّ غَيْنٍ خَاءِ',
 terjemah:'Izharkanlah keduanya sebelum hamzah, ha\', \'ain, ha\', lalu ghain dan kha\'.',
 mufradat:[['أَظْهِرْهُمَا','izharkanlah keduanya','nun sukun dan tanwin'],['هَاء','ha\' (هـ)',''],['حَاء','ha\' (ح)','']],
 syarah:'**Izhar halqi**: nun sukun atau tanwin diucapkan jelas dari makhrajnya tanpa ghunnah yang ditahan, bila bertemu salah satu **enam huruf halq**: ء هـ ع ح غ خ. Terjadi dalam satu kata maupun dua kata.\n\nSebabnya: makhraj nun (ujung lidah) **jauh** dari makhraj huruf halq. Urutan dalam bait mengikuti makhraj: aqshal halq (ء هـ), wasath (ع ح), adna (غ خ).',
 contoh:[{ayat:'مَنْ آمَنَ',hl:'مَنْ آمَنَ',surah:'QS. Al-Baqarah: 62',ket:'Izhar pada hamzah.'},{ayat:'مِنْ عِلْمٍ',hl:'مِنْ عِلْمٍ',surah:'QS. An-Nisa\': 157',ket:'Izhar pada \'ain.'},{ayat:'وَالْمُنْخَنِقَةُ',hl:'الْمُنْخَنِقَةُ',surah:'QS. Al-Ma\'idah: 3',ket:'Izhar dalam satu kata.'}],
 nukilan:[WF('إخراج الحرف من مخرجه من غير غنة كاملة ولا وقف ولا سكت ولا تشديد','Izhar secara istilah: mengeluarkan huruf dari makhrajnya tanpa ghunnah sempurna, tanpa waqaf, tanpa saktah, dan tanpa tasydid pada huruf pertama atau kedua. Hurufnya terhimpun pada: «أَخِي هَاكَ عِلْمًا حَازَهُ غَيْرُ خَاسِرِ».',14)],
 mindmap:MM('Bait 17',['Izhar halqi',['ء هـ','ع ح','غ خ']],['Sebab','Makhraj berjauhan'],['Satu/dua kata'])
});

B({n:18,judul:'Idgham tanpa dan dengan ghunnah',
 s1:'وَأَدْغِمَنْهُمَا بِغَيْرِ غُنَّةْ',s2:'فِي اللَّامِ وَالرَّا وَبِـ«يَنْمُو» غُنَّةْ',
 terjemah:'Idghamkanlah keduanya tanpa ghunnah pada lam dan ra\'; dan pada (huruf) «yanmū» dengan ghunnah.',
 mufradat:[['وَأَدْغِمَنْهُمَا','sungguh idghamkan keduanya','nun taukid khafifah'],['يَنْمُو','ي ن م و','idgham bighunnah']],
 syarah:'**Idgham** = memasukkan nun sukun/tanwin ke huruf sesudahnya sehingga menjadi satu huruf bertasydid. Ada dua jenis:\n- **Tanpa ghunnah** (idgham kamil): pada **ل** dan **ر**. Nun lenyap beserta ghunnahnya.\n- **Dengan ghunnah**: pada **ي ن م و**. Pada ن dan م idghamnya **kamil** (ghunnah milik huruf kedua yang bertasydid); pada و dan ي idghamnya **naqish** (sisa ghunnah nun tetap ada).\n\nIdgham hanya terjadi bila nun dan huruf idgham berada di **dua kata**.',
 contoh:[{ayat:'مِنْ رَبِّهِمْ',hl:'مِنْ رَبِّهِمْ',surah:'QS. Al-Baqarah: 5',ket:'Idgham tanpa ghunnah.'},{ayat:'مَنْ يَقُولُ',hl:'مَنْ يَقُولُ',surah:'QS. Al-Baqarah: 8',ket:'Idgham bighunnah naqish.'},{ayat:'مِنْ نِعْمَةٍ',hl:'مِنْ نِعْمَةٍ',surah:'QS. An-Nahl: 53',ket:'Idgham bighunnah kamil.'}],
 nukilan:[WF('إدغام بغنة وحروفه الياء والنون والميم والواو مجموعة في كلمة «ينمو»، مع تشديد حرف الإدغام بقدر حركتين، وبهذا تسقط ذات النون والتنوين وتبقى الغنة','Idgham bighunnah: huruf-hurufnya ي ن م و terhimpun dalam «يَنْمُو». Huruf idgham ditasydidkan dengan ghunnah sekadar dua harakat; zat nun/tanwin gugur dan ghunnahnya tetap.',15)],
 mindmap:MM('Bait 18',['Tanpa ghunnah',['ل','ر']],['Dengan ghunnah',['ن م: kamil','و ي: naqish']])
});

B({n:19,judul:'Kecuali dalam satu kata: izhar',
 s1:'مَا لَمْ يَكُنْ فِي كِلْمَةٍ قَدْ ذُكِرَا',s2:'كَنَحْوِ صِنْوَانٍ وَدُنْيَا أَظْهِرَا',
 terjemah:'Selama tidak berada dalam satu kata, sebagaimana telah disebut; seperti «ṣinwān» dan «dunyā», izharkanlah.',
 mufradat:[['كِلْمَةٍ','satu kata','dengan kasrah kaf (lughah)'],['صِنْوَانٍ','pohon kurma bercabang',''],['دُنْيَا','dunia','']],
 syarah:'Idgham **bighunnah** disyaratkan nun dan huruf idgham berada di **dua kata**. Bila dalam **satu kata**, wajib **izhar**, disebut **izhar muthlaq**. Dalam Al-Qur\'an hanya ada empat kata: **الدُّنْيَا، بُنْيَانٌ، صِنْوَانٌ، قِنْوَانٌ**.\n\nAlasannya: agar tidak tercampur dengan kata **mudha\'af** (berhuruf ganda). Seandainya diidghamkan, «dunyā» akan terdengar «duyyā».\n\nCatatan lain: **﴿يس ۝ وَالْقُرْآنِ﴾** dan **﴿ن ۝ وَالْقَلَمِ﴾** dibaca **izhar** oleh Hafsh thariq asy-Syathibiyyah, walaupun dua kata (lihat bait 201 dan Risalah bait 279).',
 contoh:[{ayat:'صِنْوَانٌ وَغَيْرُ صِنْوَانٍ',hl:'صِنْوَانٌ',surah:'QS. Ar-Ra\'d: 4',ket:'Izhar muthlaq.'},{ayat:'كَأَنَّهُمْ بُنْيَانٌ مَرْصُوصٌ',hl:'بُنْيَانٌ',surah:'QS. Ash-Shaff: 4',ket:'Izhar muthlaq.'}],
 nukilan:[WF('إذا وقع حرف الإدغام بعد النون الساكنة في كلمة واحدة فلا تدغم النون بل يجب الإظهار ويسمى إظهاراً مطلقاً، وقد ورد في أربع كلمات: دنيا، صنوان، بنيان، قنوان','Bila huruf idgham datang setelah nun sukun dalam satu kata, nun tidak diidghamkan; wajib izhar, dinamai izhar muthlaq. Hanya pada empat kata: dunyā, ṣinwān, bunyān, qinwān. Dikecualikan pula dua tempat dua kata yang tetap izhar bagi Hafsh: awal Yasin dan awal Al-Qalam.',16)],
 mindmap:MM('Bait 19',['Syarat idgham','Dua kata'],['Izhar muthlaq',['الدُّنْيَا','بُنْيَان','صِنْوَان','قِنْوَان']],['Izhar dua kata',['يس وَالْقُرْآنِ','ن وَالْقَلَمِ']]),
 syaikh:SYS([{t:'Izhar muthlaq',k:'Disebut **muthlaq** karena tidak dikaitkan dengan halqi atau syafawi. Hanya terjadi pada empat kata: صِنْوَانٌ، قِنْوَانٌ، دُنْيَا، بُنْيَانٌ.'}])
});

B({n:20,judul:'Iqlab dan ikhfa\'',
 s1:'وَاقْلِبْهُمَا مِيمًا قُبَيْلَ الْبَاءِ',s2:'وَأَخْفِ قَبْلَ فَاضِلِ الْهِجَاءِ',
 terjemah:'Ubahlah keduanya menjadi mim tepat sebelum ba\'; dan samarkan (ikhfa\') sebelum sisa huruf hijaiyyah.',
 mufradat:[['اقْلِبْهُمَا','ubahlah keduanya','iqlab'],['قُبَيْلَ','tepat sebelum','tashghir قَبْلَ'],['فَاضِلِ الْهِجَاءِ','sisa huruf hijaiyyah','15 huruf']],
 syarah:'**Iqlab**: bila nun sukun/tanwin bertemu **ب**, nun diganti **mim** yang disamarkan dengan ghunnah dua harakat. Dalam mushaf ditandai mim kecil (ۢ) di atas nun atau tanwin. Terjadi dalam satu kata (﴿أَنْبِئْهُمْ﴾) dan dua kata (﴿مِنْ بَعْدِ﴾).\n\n**Ikhfa\'**: pada **sisa** huruf, yaitu 15 huruf yang disebut dalam bait berikut.\n\nPerhatian: mim iqlab tidak ditasydidkan dan tidak dibaca dengan merapatkan bibir terlalu kuat.',
 contoh:[{ayat:'مِنْ بَعْدِ',hl:'مِنْ بَعْدِ',surah:'QS. Al-Baqarah: 27',ket:'Iqlab dua kata.'},{ayat:'لَيُنْبَذَنَّ',hl:'لَيُنْبَذَنَّ',surah:'QS. Al-Humazah: 4',ket:'Iqlab satu kata.'}],
 nukilan:[WF('جعل حرف مكان حرف مع مراعاة الغنة، ويتجلى بقلب النون الساكنة أو التنوين ميماً إذا وقعت قبل الباء','Iqlab secara istilah: menjadikan satu huruf di tempat huruf lain dengan menjaga ghunnah, yakni mengubah nun sukun/tanwin menjadi mim bila sebelum ba\', tanpa tasydid, dengan ghunnah dua harakat.',17)],
 mindmap:MM('Bait 20',['Iqlab',['ب','Nun → mim','Ghunnah 2 harakat']],['Ikhfa\'','15 huruf sisa'])
});

B({n:21,judul:'Lima belas huruf ikhfa\'',
 s1:'صِفْ ذَا ثَنَا كَمْ جَادَ شَخْصٌ قَدْ سَمَا',s2:'دُمْ طَيِّبًا زِدْ فِي تُقًى ضَعْ ظَالِمَا',
 terjemah:'Pujilah orang yang punya sanjungan; betapa banyak orang dermawan yang telah tinggi; tetaplah baik; tambahlah dalam takwa; rendahkanlah orang zalim.',
 mufradat:[['صِفْ','sifatilah / pujilah','ص'],['ذَا ثَنَا','pemilik sanjungan','ذ ث'],['كَمْ جَادَ شَخْصٌ قَدْ سَمَا','berapa banyak orang dermawan telah tinggi','ك ج ش ق س'],['دُمْ طَيِّبًا زِدْ فِي تُقًى ضَعْ ظَالِمَا','tetaplah baik, tambah takwa, rendahkan orang zalim','د ط ز ف ت ض ظ']],
 syarah:'Huruf ikhfa\' adalah **huruf awal** setiap kata dalam bait: **ص ذ ث ك ج ش ق س د ط ز ف ت ض ظ** (15 huruf). Bait ini sama dengan bait Tuhfatul Athfal.\n\n**Ikhfa\'**: nun diucapkan antara izhar dan idgham, tanpa tasydid, dengan ghunnah dua harakat. Lidah tidak menempel pada makhraj nun, tetapi bersiap ke makhraj huruf sesudahnya. Karena itu ghunnah **tebal** sebelum huruf isti\'la\' (ص ض ط ظ ق) dan **tipis** sebelum lainnya (lihat bait 34).',
 contoh:[{ayat:'وَانْصُرْنَا',hl:'وَانْصُرْنَا',surah:'QS. Al-Baqarah: 250',ket:'Ikhfa\' satu kata.'},{ayat:'قَوْلًا سَدِيدًا',hl:'قَوْلًا سَدِيدًا',surah:'QS. Al-Ahzab: 70',ket:'Ikhfa\' dua kata.'}],
 nukilan:[WF('النطق بحرف ساكن عار عن التشديد على صفة بين الإظهار والإدغام مع مراعاة الغنة في الحرف الأول مقدار حركتين','Ikhfa\' secara istilah: mengucapkan huruf sukun tanpa tasydid dengan sifat antara izhar dan idgham, disertai ghunnah pada huruf pertama sekadar dua harakat.',17)],
 mindmap:MM('Bait 21',['15 huruf',['ص ذ ث ك ج','ش ق س د ط','ز ف ت ض ظ']],['Cara',['Antara izhar & idgham','Tanpa tasydid','Ghunnah 2 harakat']])
});

BAB({id:'tarif',title:'Definisi Hukum-hukum',ar:'بَابُ التَّعْرِيفِ',from:22,to:25,
 mindmap:MM('Definisi',['Izhar','Dari makhraj, tanpa ghunnah'],['Idgham','Dua huruf → satu bertasydid'],['Iqlab','Huruf di tempat huruf lain + ghunnah'],['Ikhfa\'','Antara izhar & idgham'])});

B({n:22,judul:'Definisi izhar',
 s1:'الِاظْهَارُ أَنْ تُخْرِجَ كُلَّ حَرْفِ',s2:'مِنْ مَخْرَجٍ مِنْ غَيْرِ غَنٍّ الْحَرْفِ',
 terjemah:'Izhar ialah engkau mengeluarkan setiap huruf dari makhrajnya tanpa ghunnah pada huruf (yang diizharkan).',
 mufradat:[['الِاظْهَار','izhar','hamzah dinaql karena wazan'],['غَنٍّ','ghunnah','']],
 syarah:'**Izhar** secara bahasa: **jelas**. Secara istilah: mengeluarkan setiap huruf dari makhrajnya **tanpa ghunnah** (yang ditahan) pada huruf yang diizharkan.\n\nYang dinafikan adalah ghunnah yang ditahan (kamilah). Nun sukun yang diizharkan tetap memiliki ghunnah asal yang sangat sedikit (naqishah), sebagaimana dijelaskan dalam bab ghunnah (bait 33).',
 contoh:[{ayat:'مِنْ خَوْفٍ',hl:'مِنْ خَوْفٍ',surah:'QS. Quraisy: 4',ket:'Izhar: nun jelas tanpa dengung panjang.'}],
 mindmap:MM('Bait 22',['Izhar',['Bahasa: jelas','Istilah: dari makhraj, tanpa ghunnah ditahan']])
});

B({n:23,judul:'Definisi idgham',
 s1:'وَاللَّفْظُ بِالْحَرْفَيْنِ حَرْفًا وَاحِدَا',s2:'مُشَدَّدًا كَالثَّانِ إِدْغَامٌ بَدَا',
 terjemah:'Mengucapkan dua huruf menjadi satu huruf bertasydid seperti huruf kedua, itulah idgham yang tampak.',
 mufradat:[['حَرْفًا وَاحِدَا','satu huruf',''],['كَالثَّانِ','seperti huruf kedua','asalnya كَالثَّانِي'],['بَدَا','tampak','']],
 syarah:'**Idgham** secara bahasa: **memasukkan**. Secara istilah: mengucapkan **dua huruf** menjadi **satu huruf bertasydid** yang **seperti huruf kedua**. Contoh: ﴿مِنْ رَبِّهِمْ﴾ → mir-rabbihim.\n\nYang tersisa adalah huruf kedua dalam keadaan bertasydid; huruf pertama lebur ke dalamnya.',
 contoh:[{ayat:'مِنْ لَدُنْهُ',hl:'مِنْ لَدُنْهُ',surah:'QS. An-Nisa\': 40',ket:'Dua huruf → lam bertasydid.'}],
 nukilan:[WF('إدخال حرف ساكن في حرف متحرك بحيث يصيران حرفاً واحداً مشدداً من جنس الحرف التالي يرتفع اللسان به ارتفاعة واحدة','Idgham secara istilah: memasukkan huruf sukun ke huruf berharakat sehingga menjadi satu huruf bertasydid sejenis huruf kedua; lidah terangkat sekali saja.',15)],
 mindmap:MM('Bait 23',['Idgham',['Bahasa: memasukkan','Istilah: 2 huruf → 1 bertasydid','Seperti huruf kedua']])
});

B({n:24,judul:'Definisi iqlab',
 s1:'وَجَعْلُ حَرْفٍ فِي مَكَانِ الْآخَرِ',s2:'مَعْ غُنَّةٍ فِيهِ فَإِقْلَابٌ دُرِي',
 terjemah:'Menjadikan satu huruf di tempat huruf lain disertai ghunnah padanya, itulah iqlab, ketahuilah.',
 mufradat:[['جَعْلُ','menjadikan',''],['مَكَانِ الْآخَرِ','tempat huruf lain','mim di tempat nun'],['دُرِي','diketahui','']],
 syarah:'**Iqlab** secara bahasa: **mengubah**. Secara istilah: menjadikan satu huruf (**mim**) di tempat huruf lain (**nun/tanwin**) **disertai ghunnah**.\n\nDalam praktik, mim pengganti itu juga **disamarkan** (ikhfa\') sebelum ba\'. Jadi iqlab terdiri atas tiga langkah: mengganti nun dengan mim, menyamarkannya, dan menjaga ghunnah.',
 contoh:[{ayat:'سَمِيعٌ بَصِيرٌ',hl:'سَمِيعٌ بَصِيرٌ',surah:'QS. Al-Hajj: 61',ket:'Tanwin → mim mukhfah.'}],
 mindmap:MM('Bait 24',['Iqlab',['Nun → mim','Ikhfa\' mim','Ghunnah']])
});

B({n:25,judul:'Definisi ikhfa\'',
 s1:'وَأَمَّا الِاخْفَاءُ فَحَالٌ بَيْنَنَا',s2:'الِاظْهَارِ وَالْإِدْغَامِ قَدْ رَوَيْنَا',
 terjemah:'Adapun ikhfa\' adalah keadaan di antara izhar dan idgham, sebagaimana kami riwayatkan.',
 mufradat:[['الِاخْفَاء','ikhfa\'','hamzah dinaql karena wazan'],['حَالٌ بَيْنَ','keadaan antara',''],['رَوَيْنَا','kami riwayatkan','']],
 syarah:'**Ikhfa\'** secara bahasa: **menutupi**. Secara istilah: keadaan **di antara izhar dan idgham**, **tanpa tasydid**, dengan **ghunnah** tetap ada.\n\nBedanya dengan idgham: tidak ada tasydid pada huruf kedua. Bedanya dengan izhar: makhraj nun tidak ditekan dan ghunnah ditahan.\n\nAl-Bayan al-Wafi mencatat bahwa empat bait definisi ini datang setelah bab hukum, sehingga contoh-contohnya cukup merujuk ke bab sebelumnya.',
 contoh:[{ayat:'عَنْ صَلَاتِهِمْ',hl:'عَنْ صَلَاتِهِمْ',surah:'QS. Al-Ma\'un: 5',ket:'Antara izhar dan idgham, ghunnah tebal.'}],
 nukilan:[WF('جاء في هذه الأبيات الأربعة بتعريف مستقل لكل منها كي يوضح كل حكم من الأحكام','Setelah menjelaskan hukum nun sukun dan tanwin, nazhim memberi definisi tersendiri untuk tiap hukum dalam empat bait ini.',18)],
 mindmap:MM('Bait 25',['Ikhfa\'',['Bahasa: menutupi','Antara izhar & idgham','Tanpa tasydid','Ghunnah tetap']])
});

BAB({id:'musyaddad',title:'Nun & Mim Musyaddadah',ar:'بَابُ حُكْمِ النُّونِ وَالْمِيمِ الْمُشَدَّدَتَيْنِ',from:26,to:27,
 mindmap:MM('Nun & mim bertasydid',['Ghunnah wajib','Washal & waqaf'],['Nama','Huruf ghunnah musyaddad'],['Larangan','Memanjangkan huruf sebelumnya'])});

B({n:26,judul:'Ghunnah pada nun dan mim bertasydid',
 s1:'إِنْ شُدِّدَتْ نُونٌ وَمِيمٌ غُنَّا',s2:'وَصْلًا وَوَقْفًا كَأَتَمَّهُنَّا',
 terjemah:'Bila nun dan mim bertasydid, dengungkanlah keduanya, ketika washal dan waqaf, seperti «atammahunna».',
 mufradat:[['شُدِّدَتْ','bertasydid',''],['غُنَّا','dengungkanlah','alif tatsniyah'],['أَتَمَّهُنَّ','ia menyempurnakannya','QS. Al-Baqarah: 124: mim dan nun bertasydid']],
 syarah:'Nun dan mim **bertasydid** wajib dibaca dengan **ghunnah** sekadar **dua harakat**, baik washal maupun **waqaf**. Contoh nazhim, **﴿فَأَتَمَّهُنَّ﴾**, memuat keduanya sekaligus.\n\nKetika waqaf pada huruf bertasydid seperti ﴿فَأَتَمَّهُنَّ﴾ atau ﴿ثُمَّ﴾, ghunnah tetap dibaca sempurna.',
 contoh:[{ayat:'فَأَتَمَّهُنَّ',hl:'فَأَتَمَّهُنَّ',surah:'QS. Al-Baqarah: 124',ket:'Mim dan nun bertasydid dalam satu kata.'},{ayat:'إِنَّ الَّذِينَ',hl:'إِنَّ',surah:'QS. Al-Baqarah: 6',ket:'Nun bertasydid.'}],
 nukilan:[WF('يجب إظهار غنة النون والميم المشددتين في حالتي الوصل والوقف، ويسمى كل واحد منهما حرف غنة مشدداً','Wajib menampakkan ghunnah nun dan mim bertasydid dalam keadaan washal dan waqaf; masing-masing disebut huruf ghunnah musyaddad.',19)],
 mindmap:MM('Bait 26',['ن ّ / م ّ','Ghunnah 2 harakat',['Washal','Waqaf']],['Contoh','فَأَتَمَّهُنَّ'])
});

B({n:27,judul:'Larangan memanjangkan huruf sebelumnya',
 s1:'وَسَمِّ حَرْفَ غُنَّةٍ مُشَدَّدَا',s2:'وَاحْذَرْ لِمَا قَبْلَهُمَا أَنْ تَمْدُدَا',
 terjemah:'Namailah (masing-masing) «huruf ghunnah musyaddad», dan berhati-hatilah jangan memanjangkan huruf sebelum keduanya.',
 mufradat:[['حَرْفَ غُنَّةٍ مُشَدَّدَا','huruf ghunnah bertasydid','istilah'],['احْذَرْ','berhati-hatilah',''],['تَمْدُدَا','memanjangkan','']],
 syarah:'Istilahnya: **ḥarf ghunnah musyaddad**.\n\nPeringatan penting: jangan **memanjangkan** harakat huruf **sebelum** nun/mim bertasydid. Misalnya ﴿إِنَّ﴾ dibaca "iin-na", atau ﴿ثُمَّ﴾ dibaca "tsuum-ma". Ini menimbulkan **huruf mad** yang tidak ada dalam Al-Qur\'an dan termasuk **lahn** (kesalahan bacaan).\n\nSebabnya: ketika menahan ghunnah, pembaca cenderung ikut memanjangkan vokal sebelumnya. Yang benar: harakat sebelumnya dibaca pendek, lalu ghunnah ditahan pada huruf yang bertasydid.',
 contoh:[{ayat:'ثُمَّ لَتُسْأَلُنَّ',hl:'ثُمَّ',surah:'QS. At-Takatsur: 8',ket:'"Tsum-ma", bukan "tsuum-ma".'}],
 nukilan:[WF('يحذر المصنف من مد الحرف الذي يكون قبل النون والميم المشددتين لئلا يتولد من ذلك حرف مد آخر','Nazhim memperingatkan agar tidak memanjangkan huruf sebelum nun dan mim bertasydid, supaya tidak timbul huruf mad tambahan.',19)],
 mindmap:MM('Bait 27',['Istilah','Huruf ghunnah musyaddad'],['Larangan',['Memanjangkan huruf sebelumnya','Timbul mad → lahn']]),
 syaikh:SYS([{t:'Tamthith',k:'Syaikh menyebut kesalahan ini **tamthith**: memanjangkan harakat sebelum tasydid, misalnya «inna» menjadi «iin-na» atau «tsumma» menjadi «tsuum-ma». Akibatnya muncul huruf mad "siluman" yang tidak ada dalam rasm.'}])
});

BAB({id:'mimsakinah',title:'Hukum Mim Sukun',ar:'بَابُ أَحْكَامِ الْمِيمِ السَّاكِنَةِ',from:28,to:30,
 mindmap:MM('Mim sukun',['Ikhfa\' syafawi','ب'],['Idgham mitslain shaghir','م'],['Izhar syafawi',['26 huruf lain','Paling kuat: و ف']])});

B({n:28,judul:'Tiga hukum mim sukun',
 s1:'وَالْمِيمُ إِنْ تَسْكُنْ لَهَا أَحْكَامُ',s2:'الِاخْفَاءُ وَالْإِظْهَارُ وَالْإِدْغَامُ',
 terjemah:'Mim, bila sukun, memiliki hukum-hukum: ikhfa\', izhar, dan idgham.',
 mufradat:[['تَسْكُنْ','sukun',''],['أَحْكَامُ','hukum-hukum','tiga']],
 syarah:'**Mim sukun** yang berada sebelum huruf hijaiyyah (selain alif) memiliki **tiga hukum**: ikhfa\', izhar, dan idgham. Alif dikecualikan karena huruf sebelum alif selalu berharakat fathah.\n\nUrutan dalam bait mengikuti wazan; rinciannya pada bait berikut.',
 contoh:[],
 nukilan:[WF('للميم الساكنة قبل حروف الهجاء ما عدا الألف ثلاثة أحكام','Mim sukun sebelum huruf hijaiyyah selain alif memiliki tiga hukum; alif dikecualikan karena huruf sebelum alif pasti berharakat.',20)],
 mindmap:MM('Bait 28',['Mim sukun',['Ikhfa\'','Izhar','Idgham']])
});

B({n:29,judul:'Ikhfa\', idgham, dan izhar syafawi',
 s1:'فَأَخْفِ عِنْدَ الْبَا وَفِي الْمِيمِ ادْغِمَا',s2:'وَأَظْهِرَنْهَا عِنْدَ مَا سِوَاهُمَا',
 terjemah:'Samarkanlah di sisi ba\', idghamkanlah pada mim, dan izharkanlah ia di sisi selain keduanya.',
 mufradat:[['أَخْفِ','samarkanlah','ikhfa\' syafawi'],['ادْغِمَا','idghamkanlah','idgham mitslain shaghir'],['مَا سِوَاهُمَا','selain keduanya','26 huruf']],
 syarah:'1. **Ikhfa\' syafawi**: mim sukun bertemu **ب**. Mim disamarkan dengan ghunnah dua harakat: ﴿تَرْمِيهِمْ بِحِجَارَةٍ﴾.\n2. **Idgham mitslain shaghir** (idgham syafawi): mim sukun bertemu **م**, dengan ghunnah: ﴿لَهُمْ مَا﴾.\n3. **Izhar syafawi**: bertemu **selain ب dan م** (26 huruf): ﴿أَنْعَمْتَ﴾، ﴿لَهُمْ عَذَابٌ﴾.\n\nDinamai **syafawi** karena mim keluar dari dua bibir.',
 contoh:[{ayat:'تَرْمِيهِمْ بِحِجَارَةٍ',hl:'تَرْمِيهِمْ بِحِجَارَةٍ',surah:'QS. Al-Fil: 4',ket:'Ikhfa\' syafawi.'},{ayat:'أَطْعَمَهُمْ مِنْ جُوعٍ',hl:'أَطْعَمَهُمْ مِنْ',surah:'QS. Quraisy: 4',ket:'Idgham mitslain shaghir.'},{ayat:'أَلَمْ تَرَ',hl:'أَلَمْ تَرَ',surah:'QS. Al-Fil: 1',ket:'Izhar syafawi.'}],
 nukilan:[WF('الإخفاء ويسمى إخفاء شفوياً ويكون إذا وقع بعد الميم الساكنة حرف الباء المتحركة فقط، فينطق حرف الميم على صفة بين الإدغام والإظهار مع مراعاة الغنة بمقدار حركتين','Ikhfa\' syafawi hanya terjadi bila setelah mim sukun ada ba\' berharakat; mim diucapkan dengan sifat antara idgham dan izhar disertai ghunnah dua harakat.',20)],
 mindmap:MM('Bait 29',['ب','Ikhfa\' syafawi'],['م','Idgham mitslain shaghir'],['Selainnya','Izhar syafawi']),
 syaikh:SYS([{t:'Furjah atau ithbaq pada ikhfa\' syafawi?',k:'Syaikh menolak klaim bahwa membaca ikhfa\' syafawi dengan sedikit **celah bibir (furjah)** adalah bid\'ah yang dibuat Syaikh \'Amir as-Sayyid \'Utsman. Syaikh Ahmad az-Zayyat ketika ditanya muridnya menjawab tegas: «bil-furjah». Syaikh juga menukil Ibnul Badzisy: «وَتَجْتَمِعُ الشَّفَتَانِ لِلْبَاءِ لَا لِلْمِيمِ», bibir merapat untuk ba\', bukan untuk mim. Menurut beliau, membaca dengan ghunnah tetapi bibir terkatup rapat adalah «izhar ma\'a ghunnah», bukan ikhfa\'. Catatan: masalah ini diperselisihkan para pengajar masa kini; sebagian masyayikh membaca dengan bibir terkatup.'},{t:'Ikhfa\' syafawi sebagai huruf far\'iyyah',k:'Syaikh menyebut mim yang diikhfa\'kan termasuk **huruf far\'iyyah**, karena suaranya terbagi antara khaisyum dan dua bibir (lihat bait 70).'}])
});

B({n:30,judul:'Waspada ikhfa\' sebelum fa\' dan wau',
 s1:'وَإِنْ رَأَيْتَ الْمِيمَ قَبْلَ الْفَاءِ',s2:'أَوْ قَبْلَ وَاوٍ احْذَرْ مِنَ الْإِخْفَاءِ',
 terjemah:'Bila engkau melihat mim sebelum fa\' atau sebelum wau, berhati-hatilah dari ikhfa\'.',
 mufradat:[['قَبْلَ الْفَاءِ','sebelum fa\'','makhraj berdekatan'],['قَبْلَ وَاوٍ','sebelum wau','makhraj sama'],['احْذَرْ','waspadalah','']],
 syarah:'Izhar syafawi paling ditekankan bila mim sukun bertemu **و** dan **ف**:\n- Dengan **و**: makhraj **sama** (dua bibir), sehingga lidah mudah tergelincir ke idgham atau ikhfa\'.\n- Dengan **ف**: makhraj **berdekatan** (fa\' dari bibir bawah dan ujung gigi seri atas).\n\nKarena itu mim harus dibaca jelas tanpa ghunnah yang ditahan, tanpa saktah, dan tanpa menekan bibir berlebihan. Bait ini setara dengan bait Tuhfah «وَاحْذَرْ لَدَى وَاوٍ وَفَا أَنْ تَخْتَفِي».',
 contoh:[{ayat:'هُمْ فِيهَا خَالِدُونَ',hl:'هُمْ فِيهَا',surah:'QS. Al-Baqarah: 39',ket:'Izhar, jangan ikhfa\'.'},{ayat:'عَلَيْهِمْ وَلَا الضَّالِّينَ',hl:'عَلَيْهِمْ وَلَا',surah:'QS. Al-Fatihah: 7',ket:'Izhar paling kuat.'}],
 nukilan:[WF('أشد حالات الإظهار أن يأتي بعد الميم الساكنة حرف الفاء أو الواو، فهنا احذر من الإخفاء','Keadaan izhar paling kuat adalah bila setelah mim sukun ada fa\' atau wau; di situ waspadalah dari ikhfa\'.',20)],
 mindmap:MM('Bait 30',['و','Makhraj sama'],['ف','Makhraj dekat'],['Hukum','Izhar paling jelas'])
});

BAB({id:'ghunnah',title:'Ghunnah & Maratibnya',ar:'بَابُ الْغُنَّةِ',from:31,to:34,
 mindmap:MM('Ghunnah',['Definisi','Suara lezat di nun & mim'],['Maratib',['Musyaddad','Mudgham','Mukhfa','Muzhhar']],['Kadar',['Kamilah: 3 pertama','Naqishah: muzhhar']],['Tafkhim','Sebelum huruf isti\'la\''])});

B({n:31,judul:'Definisi ghunnah',
 s1:'وَغُنَّةٌ صَوْتٌ لَذِيذٌ رُكِّبَا',s2:'فِي النُّونِ وَالْمِيمِ عَلَى مَرَاتِبَا',
 terjemah:'Ghunnah adalah suara yang lezat (merdu), tersusun dalam nun dan mim, dengan beberapa tingkatan.',
 mufradat:[['صَوْتٌ لَذِيذٌ','suara yang lezat','enak didengar'],['رُكِّبَا','tersusun','menyatu dalam zat huruf'],['مَرَاتِبَا','tingkatan','tanwin ditinggal karena wazan']],
 syarah:'**Ghunnah** adalah suara merdu yang **tersusun** dalam zat **nun** dan **mim** (termasuk tanwin). Makhrajnya **khaisyum** (pangkal hidung). Karena menyatu dengan zat huruf, ghunnah tidak pernah lepas dari nun dan mim, baik berharakat maupun sukun; yang berbeda hanya **kadarnya**.\n\nSalah satu keistimewaan Salsabil adalah merinci **tingkatan ghunnah**, yang tidak dirinci dalam Tuhfah maupun al-Jazariyyah.',
 contoh:[],
 nukilan:[WF('الغنة: صوت لطيف لذيذ مركب في جسم النون والميم ومخرجها الخيشوم','Ghunnah: suara halus lagi lezat yang tersusun dalam zat nun dan mim, makhrajnya khaisyum.',20),WF('واصطلاحاً: صوت هوائي يخرج من الخيشوم لا عمل للسان فيه مركب في جسم النون والميم','Secara istilah: suara udara yang keluar dari khaisyum tanpa peran lidah, tersusun dalam zat nun dan mim.',21)],
 mindmap:MM('Bait 31',['Ghunnah',['Suara lezat','Makhraj: khaisyum','Dalam nun & mim']],['Bertingkat'])
});

B({n:32,judul:'Empat tingkatan',
 s1:'مُشَدَّدَانِ ثُمَّ مُدْغَمَانِ',s2:'وَمُخْفَيَانِ ثُمَّ مُظْهَرَانِ',
 terjemah:'(Nun dan mim) yang bertasydid, lalu yang diidghamkan, lalu yang disamarkan, lalu yang diizharkan.',
 mufradat:[['مُشَدَّدَانِ','keduanya bertasydid',''],['مُدْغَمَانِ','keduanya diidghamkan','dengan ghunnah'],['مُخْفَيَانِ','keduanya disamarkan','ikhfa\' & iqlab'],['مُظْهَرَانِ','keduanya diizharkan','']],
 syarah:'Ghunnah nun dan mim (sukun/bertasydid) disusun dari yang **paling sempurna**:\n1. **Musyaddad**: ﴿إِنَّ﴾، ﴿ثُمَّ﴾.\n2. **Mudgham** (idgham bighunnah): ﴿مَنْ يَقُولُ﴾، ﴿لَهُمْ مَا﴾.\n3. **Mukhfa** (ikhfa\' haqiqi, ikhfa\' syafawi, iqlab): ﴿مِنْ قَبْلِ﴾، ﴿تَرْمِيهِمْ بِحِجَارَةٍ﴾.\n4. **Muzhhar** (izhar halqi, syafawi, muthlaq): ﴿مِنْ خَوْفٍ﴾، ﴿أَنْعَمْتَ﴾.\n\nSebagian ulama menambah tingkat kelima: nun dan mim **berharakat** tanpa tasydid, yang ghunnahnya paling sedikit.',
 contoh:[{ayat:'مِنْ نِعْمَةٍ',hl:'مِنْ نِعْمَةٍ',surah:'QS. An-Nahl: 53',ket:'Mudgham: ghunnah kamilah.'},{ayat:'مِنْ خَوْفٍ',hl:'مِنْ',surah:'QS. Quraisy: 4',ket:'Muzhhar: ghunnah naqishah.'}],
 nukilan:[WF('الغنة الكاملة ومقدارها حركتان وهي على ثلاث مراتب: في النون والميم المشددتين، وفي المدغمتين إدغاماً بغنة، وفي المخفاتين إخفاء حقيقياً أو شفوياً أو إقلاباً','Ghunnah kamilah, kadarnya dua harakat, ada pada tiga tingkatan: nun/mim musyaddad, yang diidghamkan dengan ghunnah, dan yang diikhfa\'kan (haqiqi, syafawi, atau iqlab).',21)],
 mindmap:MM('Bait 32',['1. Musyaddad','2. Mudgham','3. Mukhfa',['Haqiqi','Syafawi','Iqlab'],'4. Muzhhar']),
 syaikh:SYS([{t:'Rincian tingkatan menurut Syaikh',k:'Dalam daurah, Syaikh menyusun ghunnah dari yang paling sempurna (akmal) hingga yang paling kurang (anqash): **akmal** pada musyaddad dan idgham kamil (nun pada nun, mim pada mim); **kamilah** pada idgham naqish (nun pada wau/ya\') dan ikhfa\'; **naqishah** pada yang muzhhar; **anqash** pada nun dan mim berharakat. Susunan ini lebih halus daripada empat tingkat dalam bait, tetapi arahnya sama.'}])
});

B({n:33,judul:'Kamilah dan naqishah',
 s1:'كَامِلَةٌ لَدَى الثَّلَاثَةِ الْأُوَلْ',s2:'نَاقِصَةٌ فِي الرَّابِعِ الَّذِي فَضَلْ',
 terjemah:'(Ghunnah itu) sempurna pada tiga (tingkatan) pertama, dan kurang pada yang keempat yang tersisa.',
 mufradat:[['كَامِلَةٌ','sempurna','ditahan ± 2 harakat'],['نَاقِصَةٌ','kurang','tidak ditahan'],['فَضَلْ','tersisa','']],
 syarah:'Pada **tiga tingkatan pertama** (musyaddad, mudgham, mukhfa) ghunnahnya **kamilah**: ditahan sekitar **dua harakat**.\n\nPada tingkat **keempat** (muzhhar) ghunnahnya **naqishah**: hanya ghunnah asal yang menyatu dengan huruf, tidak ditahan.\n\nAl-Bayan al-Wafi juga memasukkan **izhar muthlaq** (﴿الدُّنْيَا﴾، ﴿صِنْوَانٌ﴾) ke dalam ghunnah naqishah.',
 contoh:[{ayat:'فِي جَنَّةٍ عَالِيَةٍ',hl:'جَنَّةٍ عَالِيَةٍ',surah:'QS. Al-Ghasyiyah: 10',ket:'جَنَّة: kamilah (musyaddad); tanwin sebelum ‘ain: naqishah (izhar).'}],
 nukilan:[WF('الغنة الناقصة ومقدارها حركة أو أقل، وتكون في النون والميم المظهرتين إظهاراً حلقياً أو شفوياً أو إظهاراً مطلقاً','Ghunnah naqishah, kadarnya satu harakat atau kurang, ada pada nun dan mim yang diizharkan: izhar halqi, syafawi, atau muthlaq.',22)],
 mindmap:MM('Bait 33',['Kamilah',['Musyaddad','Mudgham','Mukhfa'],'± 2 harakat'],['Naqishah',['Muzhhar'],'Tidak ditahan'])
});

B({n:34,judul:'Tafkhim ghunnah',
 s1:'وَفَخِّمِ الْغُنَّةَ إِنْ تَلَاهَا',s2:'حُرُوفُ الِاسْتِعْلَاءِ لَا سِوَاهَا',
 terjemah:'Tebalkanlah ghunnah bila diikuti huruf-huruf isti\'la\', bukan selainnya.',
 mufradat:[['فَخِّمِ','tebalkanlah',''],['تَلَاهَا','mengikutinya','datang sesudahnya'],['حُرُوفُ الِاسْتِعْلَاءِ','huruf isti\'la\'','خ ص ض غ ط ق ظ']],
 syarah:'Ghunnah kamilah mengikuti **huruf sesudahnya** dalam tebal–tipis:\n- **Tafkhim** bila sesudahnya huruf isti\'la\'. Dalam ikhfa\' hanya ada lima: **ص ض ط ظ ق** (خ dan غ termasuk huruf izhar).\n- **Tarqiq** sebelum huruf istifal.\n\nYang ditebalkan adalah **ghunnahnya**, bukan harakat sebelumnya. Kesalahan umum: ikut menebalkan fathah sebelum nun, seperti ﴿كُنْتُمْ﴾ yang huruf sesudahnya istifal.\n\n**Catatan khilaf**: bila huruf isti\'la\' sesudahnya **berkasrah** (﴿وَإِنْ قِيلَ﴾), menurut al-Murshifi nazhim as-Salsabil menipiskan ghunnah, sedangkan al-Murshifi dan al-Mutawalli menebalkannya secara nisbi, karena huruf isti\'la\' berkasrah tetap tebal.',
 contoh:[{ayat:'مِنْ طِينٍ',hl:'مِنْ طِينٍ',surah:'QS. Al-An\'am: 2',ket:'Ghunnah tebal (ط).'},{ayat:'فَانْقَلَبُوا',hl:'فَانْقَلَبُوا',surah:'QS. Ali \'Imran: 174',ket:'Ghunnah tebal (ق).'},{ayat:'مِنْ كُلِّ',hl:'مِنْ كُلِّ',surah:'QS. Al-Baqarah: 164',ket:'Ghunnah tipis (ك).'}],
 nukilan:[WF('والغنة الكاملة تتبع ما بعدها في التفخيم والترقيق، فتفخم قبل خمسة أحرف من حروف الاستعلاء وهي الصاد والضاد والطاء والظاء والقاف','Ghunnah kamilah mengikuti huruf sesudahnya dalam tafkhim dan tarqiq: ditebalkan sebelum lima huruf isti\'la\' (ص ض ط ظ ق), ditipiskan sebelum huruf istifal.',22),HQ('فإن الغنة هنا تفخم تفخيماً نسبياً خلافاً لصاحب السلسبيل الشافي حيث قال بترقيقها','Pada huruf isti\'la\' berkasrah seperti «wa in qīla», ghunnah ditebalkan secara nisbi, berbeda dengan pengarang as-Salsabil asy-Syafi yang menipiskannya; inilah yang dipilih al-Mutawalli.',154,'1/182')],
 mindmap:MM('Bait 34',['Tafkhim',['ص ض ط ظ ق']],['Tarqiq','Huruf istifal'],['Yang tebal','Ghunnah, bukan harakat sebelumnya'])
});

BAB({id:'lamat',title:'Macam-macam Lam',ar:'بَابُ أَقْسَامِ اللَّامَاتِ وَأَحْكَامِهَا',from:35,to:42,
 mindmap:MM('Lam sukun',['Ta\'rif (al)',['Qamariyyah: izhar','Syamsiyyah: idgham']],['Ashliyyah','Izhar: أَلْف'],['Ismiyyah','Izhar'],['Fi\'liyyah','Izhar kecuali ل ر'],['Harfiyyah: هَلْ بَلْ','Izhar kecuali ل ر'])});

B({n:35,judul:'Lima macam lam',
 s1:'وَاللَّامُ تَعْرِيفِيَّةٌ أَصْلِيَّةْ',s2:'اسْمِيَّةٌ فِعْلِيَّةٌ حَرْفِيَّةْ',
 terjemah:'Lam (sukun) itu: lam ta\'rif, lam ashliyyah, lam ismiyyah, lam fi\'liyyah, dan lam harfiyyah.',
 mufradat:[['تَعْرِيفِيَّةٌ','lam ta\'rif','«al»'],['أَصْلِيَّةٌ','lam asli','didahului hamzah qatha\''],['اسْمِيَّةٌ','lam pada isim',''],['فِعْلِيَّةٌ','lam pada fi\'il',''],['حَرْفِيَّةٌ','lam pada huruf','هَلْ، بَلْ']],
 syarah:'Lam **sukun** dalam Al-Qur\'an dibagi **lima**:\n1. **Ta\'rif**: lam «al» tambahan pada isim (﴿الشَّمْسُ﴾، ﴿الْقَمَرُ﴾).\n2. **Ashliyyah**: lam asli di awal kata setelah hamzah qatha\' (﴿أَلْفَ﴾، ﴿أَلْسِنَتِكُمْ﴾).\n3. **Ismiyyah**: lam sukun di tengah isim (﴿سُلْطَانٌ﴾).\n4. **Fi\'liyyah**: lam sukun pada fi\'il (﴿قُلْ﴾، ﴿جَعَلْنَا﴾).\n5. **Harfiyyah**: lam pada **هَلْ** dan **بَلْ**.\n\nAl-Bayan al-Wafi menambah keenam: **lam amr** (﴿فَلْيَنْظُرْ﴾، ﴿ثُمَّ لْيَقْضُوا﴾), hukumnya **izhar**.',
 contoh:[],
 nukilan:[WF('اللامات ستة أقسام: تعريفية، أصلية، اسمية، فعلية، حرفية، أمرية','Al-Bayan al-Wafi membagi lam menjadi enam: ta\'rifiyyah, ashliyyah, ismiyyah, fi\'liyyah, harfiyyah, dan amriyyah (lam amr).',23),WF('اللام الأمرية: هي لام ساكنة ليست من بنية الكلمة ويقع بعدها الفعل المضارع مجزوماً بها... وحكمها الإظهار','Lam amr: lam sukun yang bukan bagian kata, diikuti fi\'il mudhari\' majzum; banyak terjadi setelah fa\', wau, dan tsumma; hukumnya izhar.',25)],
 mindmap:MM('Bait 35',['5 lam',['Ta\'rif','Ashliyyah','Ismiyyah','Fi\'liyyah','Harfiyyah']],['+ Lam amr (al-Wafi)','Izhar'])
});

B({n:36,judul:'Lam al: izhar dan idgham',
 s1:'فَلَامُ أَلْ زَائِدَةٌ فِي الْكِلْمَةْ',s2:'وَهْيَ أَتَتْ مُظْهَرَةً وَمُدْغَمَةْ',
 terjemah:'Lam «al» adalah tambahan dalam kata; ia datang dalam keadaan diizharkan dan diidghamkan.',
 mufradat:[['زَائِدَةٌ','tambahan','bukan bagian kata asli'],['مُظْهَرَةً','diizharkan','qamariyyah'],['مُدْغَمَةً','diidghamkan','syamsiyyah']],
 syarah:'**Lam ta\'rif** adalah lam sukun **tambahan** yang didahului hamzah washal, masuk pada isim. Hukumnya dua: **izhar** atau **idgham**, tergantung huruf sesudahnya. Masing-masing 14 huruf.',
 contoh:[],
 nukilan:[WF('اللام التعريفية: هي لام ساكنة زائدة عن بنية الكلمة مسبوقة بهمزة وصل مفتوحة عند البدء بها','Lam ta\'rif: lam sukun tambahan di luar bentuk kata, didahului hamzah washal yang difathah ketika memulai bacaan dengannya.',23)],
 mindmap:MM('Bait 36',['Lam al',['Tambahan','Hamzah washal'],['Izhar','Idgham']])
});

B({n:37,judul:'Huruf qamariyyah',
 s1:'فَأُظْهِرَتْ قَبْلَ «ابْغِ حَجَّكَ وَخَفْ',s2:'عَقِيمَهُ» وَأُدْغِمَتْ فِي مَا خَلَفْ',
 terjemah:'Ia diizharkan sebelum (huruf) «ibghi ḥajjaka wa khaf ‘aqīmah», dan diidghamkan pada (huruf) yang tersisa.',
 mufradat:[['ابْغِ حَجَّكَ','carilah hajimu','ا ب غ ح ج ك'],['وَخَفْ عَقِيمَهُ','dan takutlah (haji) yang mandul (tidak mabrur)','و خ ف ع ق ي م هـ'],['مَا خَلَفْ','yang tersisa','14 huruf syamsiyyah']],
 syarah:'**Izhar qamariyyah**: lam al diizharkan bila bertemu salah satu **14 huruf** dalam «**ابْغِ حَجَّكَ وَخَفْ عَقِيمَهُ**»: ء ب غ ح ج ك و خ ف ع ق ي م هـ.\n\nDinamai **qamariyyah** karena lam dibaca jelas seperti pada ﴿الْقَمَرُ﴾. Ungkapan ini sama dengan rumusan Tuhfatul Athfal.',
 contoh:[{ayat:'الْحَمْدُ لِلَّهِ',hl:'الْحَمْدُ',surah:'QS. Al-Fatihah: 2',ket:'Izhar qamariyyah.'},{ayat:'الْغَفُورُ الْوَدُودُ',hl:'الْغَفُورُ الْوَدُودُ',surah:'QS. Al-Buruj: 14',ket:'Izhar qamariyyah.'}],
 nukilan:[WF('تظهر اللام إذا وقع بعدها حرف من الحروف المسماة بالقمرية... وسميت قمرية لأن حرف اللام يظهر معها كما يظهر في القمر','Lam diizharkan bila sesudahnya huruf qamariyyah; dinamai demikian karena lam tampak jelas sebagaimana pada «al-qamar».',23)],
 mindmap:MM('Bait 37',['Qamariyyah: 14',['ابْغِ حَجَّكَ','وَخَفْ عَقِيمَهُ']],['Izhar','Seperti الْقَمَر'])
});

B({n:38,judul:'Huruf syamsiyyah',
 s1:'«طِبْ ثُمَّ صِلْ رَحْمًا تَفُزْ ضِفْ ذَا نِعَمْ',s2:'دَعْ سُوءَ ظَنٍّ زُرْ شَرِيفًا لِلْكَرَمْ»',
 terjemah:'«Baiklah, lalu sambunglah kerabat niscaya engkau beruntung; jamulah orang yang punya kenikmatan; tinggalkan buruk sangka; kunjungilah orang mulia demi kemuliaan.»',
 mufradat:[['طِبْ ثُمَّ صِلْ رَحْمًا','baiklah lalu sambung silaturahim','ط ث ص ر'],['تَفُزْ ضِفْ ذَا نِعَمْ','beruntunglah, jamulah pemilik nikmat','ت ض ذ ن'],['دَعْ سُوءَ ظَنٍّ','tinggalkan buruk sangka','د س ظ'],['زُرْ شَرِيفًا لِلْكَرَمْ','kunjungi orang mulia','ز ش ل']],
 syarah:'**Idgham syamsiyyah**: lam al diidghamkan pada **14 huruf** yang menjadi **huruf awal** setiap kata dalam bait: **ط ث ص ر ت ض ذ ن د س ظ ز ش ل**.\n\nDinamai **syamsiyyah** karena lam tidak dibaca, seperti pada ﴿الشَّمْسُ﴾. Huruf sesudahnya ditasydid sebagai tanda idgham.',
 contoh:[{ayat:'الرَّحْمَنِ الرَّحِيمِ',hl:'الرَّحْمَنِ',surah:'QS. Al-Fatihah: 3',ket:'Idgham syamsiyyah.'},{ayat:'وَاللَّيْلِ إِذَا يَغْشَى',hl:'وَاللَّيْلِ',surah:'QS. Al-Lail: 1',ket:'Lam pada lam: idgham.'}],
 nukilan:[WF('وتسمى هذه الحروف بالحروف الشمسية لأنها تدغم كحرف الشين في الشمس','Huruf-huruf ini dinamai syamsiyyah karena lam diidghamkan padanya, seperti syin pada «asy-syams».',24)],
 mindmap:MM('Bait 38',['Syamsiyyah: 14',['ط ث ص ر ت','ض ذ ن د س','ظ ز ش ل']],['Idgham','Seperti الشَّمْس'])
});

B({n:39,judul:'Nama: qamariyyah dan syamsiyyah',
 s1:'وَسَمِّ إِنْ أَظْهَرْتَهَا قَمَرِيَّةْ',s2:'وَسَمِّ إِنْ أَدْغَمْتَهَا شَمْسِيَّةْ',
 terjemah:'Namailah ia, bila engkau izharkan, qamariyyah; dan namailah, bila engkau idghamkan, syamsiyyah.',
 mufradat:[['قَمَرِيَّةْ','qamariyyah','dinisbatkan ke الْقَمَر'],['شَمْسِيَّةْ','syamsiyyah','dinisbatkan ke الشَّمْس']],
 syarah:'Lam yang diizharkan disebut **lam qamariyyah**; yang diidghamkan disebut **lam syamsiyyah**. Penamaan diambil dari dua contoh yang mewakili kedua hukum: ﴿الْقَمَرُ﴾ dan ﴿الشَّمْسُ﴾.\n\nPerhatikan: yang disebut qamariyyah/syamsiyyah pada asalnya adalah **lam**-nya; huruf-huruf sesudahnya ikut dinamai demikian.',
 contoh:[{ayat:'الشَّمْسُ وَالْقَمَرُ بِحُسْبَانٍ',hl:'الشَّمْسُ وَالْقَمَرُ',surah:'QS. Ar-Rahman: 5',ket:'Kedua jenis dalam satu ayat.'}],
 mindmap:MM('Bait 39',['Izhar','Qamariyyah'],['Idgham','Syamsiyyah'])
});

B({n:40,judul:'Lam ashliyyah dan ismiyyah',
 s1:'وَأَظْهِرَنْ أَصْلِيَّةً كَأَلْفِ',s2:'وَمِثْلُهَا اسْمِيَّةً كَخَلْفِ',
 terjemah:'Izharkanlah lam ashliyyah seperti «alf», dan sepertinya lam ismiyyah seperti «khalf».',
 mufradat:[['أَلْفِ','seribu','أَلْفَ سَنَةٍ'],['خَلْفِ','belakang','']],
 syarah:'**Lam ashliyyah**: lam sukun asli di awal kata setelah **hamzah qatha\'**, seperti ﴿أَلْفَ﴾، ﴿وَأَلْوَانِكُمْ﴾ (QS. Ar-Rum: 22)، ﴿أَلْسِنَتُكُمْ﴾. Hukumnya **izhar**.\n\n**Lam ismiyyah**: lam sukun di tengah isim, seperti ﴿خَلْفَهُمْ﴾، ﴿سُلْطَانٌ﴾، ﴿صُلْحًا﴾. Hukumnya juga **izhar**.\n\nPembedaannya penting agar pembaca tidak mengira lam ashliyyah sebagai lam al yang bisa diidghamkan.',
 contoh:[{ayat:'أَلْفَ سَنَةٍ',hl:'أَلْفَ',surah:'QS. Al-\'Ankabut: 14',ket:'Lam ashliyyah: izhar.'},{ayat:'وَمَا خَلْفَهُمْ',hl:'خَلْفَهُمْ',surah:'QS. Al-Baqarah: 255',ket:'Lam ismiyyah: izhar.'}],
 nukilan:[WF('اللام الأصلية: هي لام ساكنة قبلها همزة قطع في أول الكلمة ولا تستقيم الكلمة بدونها، وحكمها الإظهار دائماً','Lam ashliyyah: lam sukun setelah hamzah qatha\' di awal kata yang tanpanya kata tidak utuh; hukumnya selalu izhar.',24)],
 mindmap:MM('Bait 40',['Ashliyyah',['Setelah hamzah qatha\'','أَلْف، أَلْسِنَة'],'Izhar'],['Ismiyyah',['Tengah isim','خَلْف، سُلْطَان'],'Izhar'])
});

B({n:41,judul:'Lam fi\'il dan lam huruf',
 s1:'وَلَامَ فِعْلٍ ثُمَّ حَرْفٍ أَظْهِرَا',s2:'عِنْدَ الْحُرُوفِ مَا عَدَا لَامًا وَرَا',
 terjemah:'Lam fi\'il, lalu lam huruf, izharkanlah keduanya di sisi (semua) huruf, kecuali lam dan ra\'.',
 mufradat:[['لَامَ فِعْلٍ','lam fi\'il','madhi, mudhari\', amr'],['حَرْفٍ','huruf','هَلْ، بَلْ'],['مَا عَدَا','kecuali','']],
 syarah:'**Lam fi\'liyyah** dan **lam harfiyyah** dibaca **izhar** pada semua huruf, **kecuali** bila bertemu **ل** atau **ر**; di situ wajib **idgham**:\n- Lam bertemu lam: idgham **mitslain**.\n- Lam bertemu ra\': idgham **mutaqaribain**.\n\nPengecualian untuk Hafsh: ﴿**بَلْ ۜ رَانَ**﴾ (Al-Muthaffifin: 14) dibaca dengan **saktah** pada lam, sehingga tidak ada idgham (lihat bait 202).',
 contoh:[{ayat:'بَلْ رَفَعَهُ اللَّهُ إِلَيْهِ',hl:'بَلْ رَفَعَهُ',surah:'QS. An-Nisa\': 158',ket:'Lam huruf + ra\': idgham.'},{ayat:'كَلَّا ۖ بَلْ ۜ رَانَ',hl:'بَلْ ۜ رَانَ',surah:'QS. Al-Muthaffifin: 14',ket:'Saktah, tanpa idgham.'}],
 nukilan:[WF('اللام الفعلية... وحكمها الإظهار إذا وقعت قبل أي حرف من حروف الهجاء ما عدا حرفين هما اللام والراء','Lam fi\'liyyah diizharkan sebelum semua huruf hijaiyyah kecuali dua huruf: lam dan ra\'.',24),WF('ما عدا موضعاً واحداً وهو قوله تعالى «بل ران» لأن حكمها السكت على اللام دون تنفس','Kecuali satu tempat, «bal rāna», karena hukumnya saktah pada lam tanpa nafas lalu membaca ra\'.',24)],
 mindmap:MM('Bait 41',['Lam fi\'il & huruf',['Izhar: semua huruf','Idgham: ل ر']],['Pengecualian','بَلْ ۜ رَانَ: saktah'])
});

B({n:42,judul:'Contoh-contoh',
 s1:'كَقُلْ لَهُمْ قُلْ رَبِّ بَلْ لَا بَلْ رَفَعْ',s2:'قُلْ جَاءَ وَالْتَقَى وَقُلْنَا بَلْ طَبَعْ',
 terjemah:'Seperti «qul lahum», «qul rabbi», «bal lā», «bal rafa‘»; (dan izhar pada) «qul jā\'a», «waltaqā», «wa qulnā», «bal ṭaba‘».',
 mufradat:[['قُلْ لَهُمْ / قُلْ رَبِّ','fi\'il + ل / ر','idgham'],['بَلْ لَا / بَلْ رَفَعْ','huruf + ل / ر','idgham'],['قُلْ جَاءَ / الْتَقَى / قُلْنَا','fi\'il','izhar'],['بَلْ طَبَعْ','huruf','izhar']],
 syarah:'Syathar pertama berisi contoh **idgham**:\n- Lam fi\'il: ﴿قُلْ لَهُمْ﴾ (mitslain), ﴿قُلْ رَبِّ﴾ (mutaqaribain).\n- Lam huruf: ﴿بَلْ لَا﴾، ﴿بَلْ رَفَعَهُ﴾.\n\nSyathar kedua berisi contoh **izhar**:\n- Lam fi\'il: ﴿قُلْ جَاءَ﴾ (amr), ﴿الْتَقَى﴾ (madhi), ﴿قُلْنَا﴾ (madhi).\n- Lam huruf: ﴿بَلْ طَبَعَ﴾.\n\nPerhatian: lam pada ﴿الْتَقَى﴾ adalah **lam fi\'il**, bukan lam ta\'rif. Ia diizharkan walau sesudahnya ta\' (huruf syamsiyyah).',
 contoh:[{ayat:'قُلْ رَبِّ زِدْنِي عِلْمًا',hl:'قُلْ رَبِّ',surah:'QS. Thaha: 114',ket:'Idgham.'},{ayat:'بَلْ طَبَعَ اللَّهُ عَلَيْهَا',hl:'بَلْ طَبَعَ',surah:'QS. An-Nisa\': 155',ket:'Izhar.'},{ayat:'يَوْمَ الْتَقَى الْجَمْعَانِ',hl:'الْتَقَى',surah:'QS. Ali \'Imran: 155',ket:'Lam fi\'il: izhar walau sebelum ت.'}],
 mindmap:MM('Bait 42',['Idgham',['قُلْ لَهُمْ','قُلْ رَبِّ','بَلْ لَا','بَلْ رَفَعَ']],['Izhar',['قُلْ جَاءَ','الْتَقَى','قُلْنَا','بَلْ طَبَعَ']]),
 syaikh:SYS([{t:'Lam fi\'il dan lam harf',k:'Syaikh menegaskan: lam fi\'il (madhi, mudhari\', amr) dan lam pada هَلْ/بَلْ diizharkan, kecuali bila bertemu lam atau ra\' maka diidghamkan, seperti «قُل رَّبِّ» dan «بَل رَّفَعَهُ».'}])
});

BAB({id:'makharij',title:'Makharijul Huruf',ar:'بَابُ مَخَارِجِ الْحُرُوفِ',from:43,to:60,
 mindmap:MM('17 makhraj (5 daerah)',['Jauf: 1','Huruf mad'],['Halq: 3',['ء هـ','ع ح','غ خ']],['Lisan: 10',['ق','ك','ج ش ي','ض','ل','ن','ر','ط د ت','ص س ز','ظ ذ ث']],['Syafatan: 2',['ف','و ب م']],['Khaisyum: 1','Ghunnah'])});

B({n:43,judul:'Perbedaan pendapat tentang makharij',
 s1:'اخْتَلَفَ الْقُرَّاءُ فِي الْمَخَارِجِ',s2:'عَلَى مَذَاهِبٍ ثَلَاثَةٍ تَجِي',
 terjemah:'Para qurra\' berselisih tentang (jumlah) makhraj, dalam tiga mazhab yang akan datang.',
 mufradat:[['الْمَخَارِج','tempat-tempat keluar huruf','jamak مَخْرَج'],['تَجِي','datang','asalnya تَجِيءُ']],
 syarah:'Ulama (qurra\' dan ahli bahasa) berbeda dalam **menghitung jumlah makhraj**, terbagi **tiga mazhab**. Perbedaan ini bukan pada cara mengucapkan huruf, tetapi pada **cara mengelompokkan** tempat keluarnya.',
 contoh:[],
 nukilan:[WF('المخرج: هو موضع تكوين الحرف وتمييزه عن غيره، وقد تعددت آراء القراء في مخارج الحروف','Makhraj adalah tempat terbentuknya huruf dan pembeda dari huruf lain; pendapat para qurra\' tentang jumlahnya beragam.',26)],
 mindmap:MM('Bait 43',['3 mazhab',['14','16','17']])
});

B({n:44,judul:'Quthrub 14, Sibawaih 16',
 s1:'فَهْيَ عِنْدَ قُطْرُبٍ أَرْبَعَ عَشَرْ',s2:'وَعِنْدَ سِيبَوَيْهِ سِتَّةَ عَشَرْ',
 terjemah:'Menurut Quthrub (makhraj) itu empat belas, dan menurut Sibawaih enam belas.',
 mufradat:[['قُطْرُب','Muhammad bin al-Mustanir (w. 206 H)','ahli nahwu, murid Sibawaih'],['سِيبَوَيْهِ','\'Amr bin \'Utsman (w. 180 H)','imam nahwu']],
 syarah:'1. **Quthrub** (juga al-Farra\', al-Jarmi, Ibnu Duraid): **14 makhraj**. Mereka menghapus **jauf** (huruf mad dibagikan ke makhraj lain) dan menyatukan **ل ن ر** dalam satu makhraj.\n2. **Sibawaih** (diikuti asy-Syathibi): **16 makhraj**. Jauf dihapus, tetapi ل ن ر tetap dipisah.',
 contoh:[],
 nukilan:[WF('فهي عند قطرب والفراء أربعة عشر، وعند سيبويه والشاطبي ستة عشر، وعند الخليل وابن الجزري سبعة عشر مخرجاً','Menurut Quthrub dan al-Farra\': 14; menurut Sibawaih dan asy-Syathibi: 16; menurut al-Khalil dan Ibnul Jazari: 17 makhraj.',26)],
 mindmap:MM('Bait 44',['Quthrub: 14',['Tanpa jauf','ل ن ر satu']],['Sibawaih: 16',['Tanpa jauf','ل ن ر terpisah']]),
 syaikh:SYS([{t:'Tiga mazhab',k:'Syaikh merinci: mazhab Quthrub, al-Farra\', dan al-Jarmi = 14; Sibawaih dan asy-Syathibi = 16; al-Khalil dan Ibnul Jazari = 17 dalam lima daerah (jauf, halq, lisan, syafatain, khaisyum). Mazhab terakhir dipegang nazhim dan menjadi standar jumhur pengajar tajwid sekarang.'}])
});

B({n:45,judul:'Al-Khalil dan Ibnul Jazari: 17',
 s1:'وَمَذْهَبُ الْخَلِيلِ وَابْنِ الْجَزَرِي',s2:'قَدَّرَهَا بِسَبْعَةٍ وَعَشَرِ',
 terjemah:'Mazhab al-Khalil dan Ibnul Jazari menetapkannya tujuh belas.',
 mufradat:[['الْخَلِيل','al-Khalil bin Ahmad al-Farahidi (w. 170 H)','peletak ilmu \'arudh'],['ابْنُ الْجَزَرِي','Muhammad bin Muhammad (w. 833 H)','syaikh qurra\''],['بِسَبْعَةٍ وَعَشَرِ','tujuh belas','']],
 syarah:'**Al-Khalil** dan **Ibnul Jazari**: **17 makhraj**, dengan menetapkan **jauf** sebagai makhraj tersendiri bagi huruf mad dan memisahkan ل ن ر.\n\nSusunannya: jauf (1), halq (3), lisan (10), syafatain (2), khaisyum (1).',
 contoh:[],
 mindmap:MM('Bait 45',['17 makhraj',['Jauf 1','Halq 3','Lisan 10','Syafatain 2','Khaisyum 1']])
});

B({n:46,judul:'Mazhab yang dipegang sekarang',
 s1:'وَهْوَ الَّذِي جَرَى عَلَيْهِ الْآنَا',s2:'مُعْظَمُ مَنْ يُجَوِّدُ الْقُرْءَانَا',
 terjemah:'Itulah (mazhab) yang dipegang sekarang oleh mayoritas orang yang mentajwidkan Al-Qur\'an.',
 mufradat:[['جَرَى عَلَيْهِ','berjalan di atasnya','mengamalkan'],['مُعْظَمُ','mayoritas','']],
 syarah:'Mazhab **17 makhraj** adalah yang **dipegang mayoritas** ahli tajwid sekarang, karena ia paling rinci dan sesuai dengan pengucapan huruf mad yang tidak bertumpu pada satu titik tertentu.\n\nAl-Bayan al-Wafi mencatat bahwa ilmu makharij banyak dinisbatkan kepada ahli bahasa, terutama Sibawaih dan al-Khalil.',
 contoh:[],
 nukilan:[WF('أبرز علماء اللغة العربية هم الذين تنسب لهم مخارج الحروف وعلى رأسهم سيبويه والخليل بن أحمد، وقد حصروها في خمسة أعضاء','Ilmu makharij dinisbatkan kepada tokoh-tokoh bahasa Arab, terutama Sibawaih dan al-Khalil; makhraj dibatasi pada lima anggota: jauf, halq, lisan, syafatain, khaisyum.',27)],
 mindmap:MM('Bait 46',['Dipegang mayoritas','17 makhraj'])
});

B({n:47,judul:'Jauf: makhraj huruf mad',
 s1:'فَالْجَوْفُ مَخْرَجُ حُرُوفِ الْمَدِّ',s2:'عِنْدَ الْخَلِيلِ ثَابِتٌ فِي الْعَدِّ',
 terjemah:'Jauf adalah makhraj huruf-huruf mad; menurut al-Khalil ia tetap terhitung.',
 mufradat:[['الْجَوْف','rongga mulut dan tenggorokan',''],['حُرُوفِ الْمَدِّ','huruf mad','ا و ي']],
 syarah:'**Jauf** adalah rongga di dalam tenggorokan dan mulut. Dari situ keluar **tiga huruf mad**:\n- **Alif** sukun, sebelumnya fathah (﴿قَالَ﴾).\n- **Wau** sukun, sebelumnya dhammah (﴿يَقُولُ﴾).\n- **Ya\'** sukun, sebelumnya kasrah (﴿قِيلَ﴾).\n\nHuruf mad tidak memiliki titik makhraj tertentu; ia berakhir dengan habisnya udara, sehingga disebut juga **huruf hawa\'iyyah** (bait 66).',
 contoh:[{ayat:'نُوحِيهَا',hl:'نُوحِيهَا',surah:'QS. Hud: 49',ket:'Tiga huruf mad dalam satu kata.'}],
 nukilan:[WF('الجوف: فيه مخرج واحد لثلاثة أحرف وهي حروف المد: الألف الساكنة والتي قبلها مفتوح، والواو الساكنة والتي قبلها مضموم، والياء الساكنة والتي قبلها مكسور','Jauf memuat satu makhraj untuk tiga huruf mad: alif sukun setelah fathah, wau sukun setelah dhammah, ya\' sukun setelah kasrah.',27)],
 mindmap:MM('Bait 47',['Jauf',['ا setelah fathah','و setelah dhammah','ي setelah kasrah']])
});

B({n:48,judul:'Yang menggugurkan jauf',
 s1:'وَالْآخَرَانِ الْجَوْفَ أَسْقَطَاهُ',s2:'وَأَخْرَجَا الْحُرُوفَ مِنْ سِوَاهُ',
 terjemah:'Dua (mazhab) yang lain menggugurkan jauf, dan mengeluarkan huruf-hurufnya dari selain jauf.',
 mufradat:[['الْآخَرَانِ','dua yang lain','Quthrub dan Sibawaih'],['أَسْقَطَاهُ','menggugurkannya','']],
 syarah:'Quthrub dan Sibawaih **tidak menghitung jauf**. Mereka membagi huruf mad ke makhraj huruf sejenisnya: **alif** ke aqshal halq (bersama hamzah), **wau** ke dua bibir, **ya\'** ke tengah lidah.\n\nYang membedakan huruf mad dengan wau/ya\' biasa adalah sifat **madd** dan **lin**.',
 contoh:[],
 mindmap:MM('Bait 48',['Tanpa jauf',['ا → aqshal halq','و → syafatain','ي → wasath lisan']])
});

B({n:49,judul:'Halq: aqsha dan wasath',
 s1:'وَالْحَلْقُ مِنْ أَقْصَاهُ هَمْزٌ هَاءُ',s2:'مِنْ وَسْطِهِ يَخْرُجُ عَيْنٌ حَاءُ',
 terjemah:'(Dari) halq: dari ujung terjauhnya hamzah dan ha\'; dari tengahnya keluar \'ain dan ha\'.',
 mufradat:[['أَقْصَاهُ','bagian terjauh (dekat dada)',''],['وَسْطِهِ','tengahnya','']],
 syarah:'**Halq** (tenggorokan) memuat **tiga makhraj** untuk enam huruf:\n1. **Aqshal halq** (paling jauh dari mulut): **ء** dan **هـ**.\n2. **Wasath al-halq**: **ع** dan **ح**.\n3. **Adnal halq** (paling dekat ke mulut): **غ** dan **خ** (bait 50).',
 contoh:[{ayat:'يَنْهَوْنَ عَنْهُ وَيَنْأَوْنَ',hl:'يَنْهَوْنَ',surah:'QS. Al-An\'am: 26',ket:'هـ dan ء: aqshal halq.'}],
 mindmap:MM('Bait 49',['Aqshal halq',['ء','هـ']],['Wasath halq',['ع','ح']])
});

B({n:50,judul:'Adnal halq; qaf',
 s1:'وَالْغَيْنُ وَالْخَاءُ بِأَدْنَى الْحَلْقِ',s2:'وَالْقَافُ مِنْ أَقْصَى اللِّسَانِ فَوْقِ',
 terjemah:'Ghain dan kha\' dari ujung terdekat halq; qaf dari pangkal lidah bagian atas.',
 mufradat:[['أَدْنَى الْحَلْقِ','halq terdekat (ke mulut)',''],['أَقْصَى اللِّسَانِ','pangkal lidah',''],['فَوْقِ','atas','lebih dalam dari kaf']],
 syarah:'**Adnal halq**: **غ** dan **خ**.\n\nLalu masuk **lisan** (10 makhraj, 18 huruf). Pertama, **ق**: dari **pangkal lidah** bersama langit-langit lunak di atasnya. Posisinya lebih dalam (lebih dekat ke halq) daripada kaf. Qaf dan kaf disebut **lahwiyyah** karena dekat **lahah** (anak lidah).',
 contoh:[{ayat:'قُلْ أَعُوذُ',hl:'قُلْ',surah:'QS. Al-Falaq: 1',ket:'ق: aqshal lisan bagian atas.'}],
 nukilan:[WF('مخرج القاف وهو حرف لهوي يخرج من بين أقصى اللسان وما يحاذيه من الحنك الأعلى','Makhraj qaf (huruf lahwi): dari pangkal lidah dan langit-langit atas di hadapannya.',27)],
 mindmap:MM('Bait 50',['Adnal halq',['غ','خ']],['ق','Pangkal lidah + langit-langit'])
});

B({n:51,judul:'Kaf; jim, syin, ya\'',
 s1:'وَالْكَافُ مِنْ أَقْصَاهُ أَيْ مِنْ تَحْتِهِ',s2:'وَالْجِيمُ وَالشِّينُ وَيَا مِنْ وَسْطِهِ',
 terjemah:'Kaf dari pangkalnya, yakni sedikit di bawahnya (qaf); jim, syin, dan ya\' dari tengahnya.',
 mufradat:[['مِنْ تَحْتِهِ','di bawahnya','lebih ke arah mulut dari qaf'],['وَسْطِهِ','tengah lidah','']],
 syarah:'**ك**: dari pangkal lidah juga, tetapi **sedikit lebih ke depan** (ke arah mulut) dari qaf.\n\n**ج ش ي**: dari **tengah lidah** bersama langit-langit keras di atasnya. Yang dimaksud ya\' di sini adalah **ya\' bukan mad**: berharakat atau sukun setelah fathah (﴿شَيْءٍ﴾). Ketiganya disebut **syajriyyah**.',
 contoh:[{ayat:'جَنَّاتٍ تَجْرِي',hl:'تَجْرِي',surah:'QS. Al-Baqarah: 25',ket:'ج: tengah lidah.'}],
 nukilan:[WF('مخرج الشين والجيم والياء غير المدية وهي الياء المتحركة أو الساكنة بعد فتح مثل «شيء»، فمخرج هذه الحروف الثلاثة من وسط اللسان','Makhraj syin, jim, dan ya\' bukan mad (berharakat, atau sukun setelah fathah seperti «syai\'»): tengah lidah dan langit-langit di atasnya.',27)],
 mindmap:MM('Bait 51',['ك','Sedikit di depan qaf'],['Wasath lisan',['ج','ش','ي non-mad']])
});

B({n:52,judul:'Makhraj dhad',
 s1:'وَمَخْرَجُ الضَّادِ لِكُلِّ النَّاسِ',s2:'مِنْ حَافَةِ اللِّسَانِ وَالْأَضْرَاسِ',
 terjemah:'Makhraj dhad bagi semua orang adalah dari tepi lidah dan gigi geraham.',
 mufradat:[['حَافَةِ اللِّسَانِ','tepi lidah',''],['الْأَضْرَاسِ','gigi geraham','geraham atas']],
 syarah:'**ض** keluar dari **tepi lidah** bersama **geraham atas** yang berhadapan dengannya, memanjang dari pangkal hingga hampir ke ujung tepi lidah. Karena memanjang, dhad memiliki sifat **istithalah** (bait 144).\n\nDhad termasuk huruf tersulit. Al-Bayan al-Wafi mengingatkan: jika tidak hati-hati, dhad bisa berubah menjadi **zha\'**, sehingga kata dan maknanya rusak, seperti ﴿ضَلَّ﴾ (sesat) dan ﴿ظَلَّ﴾ (tetap).',
 contoh:[{ayat:'وَلَا الضَّالِّينَ',hl:'الضَّالِّينَ',surah:'QS. Al-Fatihah: 7',ket:'Dhad: tepi lidah + geraham.'}],
 nukilan:[WF('مخرج الضاد... يخرج من بين حافة اللسان اليسرى غالباً مع ما يحاذيها من الأضراس العليا، وهو من الحروف القليلة التي يصعب على الكثير','Dhad keluar dari tepi lidah, umumnya sebelah kiri, bersama geraham atas; ia termasuk sedikit huruf yang sulit bagi banyak orang, sehingga perlu waspada agar tidak berubah menjadi zha\'.',27),WF('فإن ظل بمعنى بقي في المكان، وضل بمعنى انحرف عن الطريق القويم','«ẓalla» berarti tetap di tempat; «ḍalla» berarti menyimpang dari jalan yang lurus.',28)],
 mindmap:MM('Bait 52',['ض',['Tepi lidah','Geraham atas','Memanjang → istithalah']],['Bahaya','Berubah jadi ظ'])
});

B({n:53,judul:'Kiri lebih banyak',
 s1:'وَكَوْنُهَا الْيُسْرَى هُوَ الْكَثِيرُ',s2:'وَبِالْيَمِينِ نُطْقُهَا عَسِيرُ',
 terjemah:'Keberadaannya (dari tepi) kiri adalah yang lebih banyak, dan mengucapkannya dari kanan itu sulit.',
 mufradat:[['الْيُسْرَى','sisi kiri',''],['عَسِيرُ','sulit','']],
 syarah:'Dhad bisa diucapkan dari **tepi kiri**, **kanan**, atau **keduanya**. Yang **paling banyak** dan mudah: **kiri**. Dari **kanan** lebih sulit; dari keduanya sekaligus paling sulit.\n\nBait ini dikutip penuh oleh al-Bayan al-Wafi sebagai pujian kepada nazhim («رَحِمَ اللَّهُ أُسْتَاذَنَا الْجَلِيلَ صَاحِبَ السَّلْسَبِيلِ»).',
 contoh:[],
 nukilan:[WF('ورحم الله أستاذنا الجليل صاحب السلسبيل حيث يقول: ومخرج الضاد لكل الناس...','Al-Bayan al-Wafi mengutip dua bait ini setelah membahas dhad, sambil mendoakan nazhim, "guru kami yang mulia, pemilik as-Salsabil".',28)],
 mindmap:MM('Bait 53',['Dhad',['Kiri: paling banyak','Kanan: sulit','Keduanya: paling sulit']])
});

B({n:54,judul:'Lam dan nun',
 s1:'وَاللَّامُ أَدْنَاهَا إِلَى انْتِهَائِهَا',s2:'وَالنُّونُ مِنْ طَرَفِهِ مِنْ تَحْتِهَا',
 terjemah:'Lam dari bagian terdekat (tepi lidah) hingga ujungnya; nun dari ujung lidah, sedikit di bawahnya (lam).',
 mufradat:[['أَدْنَاهَا','bagian terdekat tepi lidah','ke arah depan'],['انْتِهَائِهَا','ujungnya',''],['مِنْ تَحْتِهَا','di bawahnya','di bawah makhraj lam']],
 syarah:'**ل**: dari tepi lidah bagian depan hingga **ujung lidah**, bersama gusi gigi seri atas, gigi taring, dan gigi seri samping. Lam adalah huruf dengan makhraj **paling luas**.\n\n**ن**: dari **ujung lidah**, sedikit **di bawah** makhraj lam, bersama gusi gigi seri atas. Ini makhraj nun yang **diizharkan**; nun yang diikhfa\'kan atau diidghamkan suaranya beralih ke khaisyum.',
 contoh:[{ayat:'لَنْ نُؤْمِنَ',hl:'لَنْ نُؤْمِنَ',surah:'QS. Al-Baqarah: 55',ket:'ل dan ن.'}],
 nukilan:[WF('مخرج اللام وهو حرف ذلقي يخرج من بين حافة اللسان إلى منتهى طرفه الأيمن والأيسر وما يحاذيه من اللثة العليا، وهو أوسع الحروف مخرجاً','Lam (huruf dzalqi) keluar dari tepi lidah hingga ujungnya, kanan dan kiri, bersama gusi atas; makhrajnya paling luas.',28)],
 mindmap:MM('Bait 54',['ل',['Tepi depan → ujung lidah','Makhraj terluas']],['ن',['Ujung lidah','Di bawah lam']])
});

B({n:55,judul:'Ra\'; pendapat Quthrub',
 s1:'وَالرَّاءُ مِنْهُ وَلِظَهْرٍ تَقْرُبُ',s2:'وَأَخْرَجَ الثَّلَاثَ مِنْهُ قُطْرُبُ',
 terjemah:'Ra\' darinya (ujung lidah), dan ia condong ke punggung (lidah); Quthrub mengeluarkan ketiganya dari satu (makhraj).',
 mufradat:[['لِظَهْرٍ تَقْرُبُ','condong ke punggung lidah',''],['الثَّلَاث','ketiganya','ل ن ر']],
 syarah:'**ر**: dari **ujung lidah**, lebih masuk ke **punggung lidah** dibanding nun, bersama gusi gigi seri atas.\n\n**Quthrub** (dan yang sependapat) menyatukan **ل ن ر** dalam **satu makhraj**. Inilah salah satu sebab hitungannya 14. Ketiganya disebut **dzalqiyyah**.',
 contoh:[{ayat:'رَبِّ الْعَالَمِينَ',hl:'رَبِّ',surah:'QS. Al-Fatihah: 2',ket:'ر: ujung–punggung lidah.'}],
 mindmap:MM('Bait 55',['ر',['Ujung lidah','Condong ke punggung']],['Quthrub','ل ن ر satu makhraj'])
});

B({n:56,judul:'Tha\', dal, ta\'',
 s1:'وَالطَّاءُ وَالدَّالُ وَتَاءٌ فَهْيَا',s2:'مِنْهُ وَمِنْ أَصْلِ الثَّنَايَا الْعُلْيَا',
 terjemah:'Tha\', dal, dan ta\', ketiganya dari ujung lidah dan pangkal gigi seri atas.',
 mufradat:[['أَصْلِ الثَّنَايَا الْعُلْيَا','pangkal gigi seri atas','gusinya'],['فَهْيَا','maka ia','alif ithlaq']],
 syarah:'**ط د ت**: dari **ujung lidah** bersama **pangkal gigi seri atas** (bagian gusi). Disebut **nith\'iyyah** karena dekat **nith\'** (langit-langit bergerigi).\n\nKetiganya satu makhraj; bedanya pada sifat. Tha\' paling kuat (jahr, syiddah, isti\'la\', ithbaq, qalqalah); ta\' paling lemah (hams).',
 contoh:[{ayat:'الطَّامَّةُ',hl:'الطَّامَّةُ',surah:'QS. An-Nazi\'at: 34',ket:'ط: nith\'iyyah.'}],
 mindmap:MM('Bait 56',['ط د ت',['Ujung lidah','Pangkal gigi seri atas','Nith\'iyyah']])
});

B({n:57,judul:'Shad, sin, zay',
 s1:'وَالصَّادُ وَالسِّينُ وَزَايٌ تُجْلَى',s2:'مِنْهُ وَمِنْ فَوْقِ الثَّنَايَا السُّفْلَى',
 terjemah:'Shad, sin, dan zay tampak dari ujung lidah dan di atas gigi seri bawah.',
 mufradat:[['تُجْلَى','tampak / keluar',''],['فَوْقِ الثَّنَايَا السُّفْلَى','di atas gigi seri bawah','']],
 syarah:'**ص س ز**: dari **ujung lidah** bersama **gigi seri bawah** (bagian atas/dalamnya), dengan sedikit celah antara ujung lidah dan gigi seri atas, tempat lewatnya desis. Disebut **asaliyyah** (dari asalah, ujung lidah yang runcing) dan memiliki sifat **shafir**.',
 contoh:[{ayat:'الصِّرَاطَ الْمُسْتَقِيمَ',hl:'الصِّرَاطَ الْمُسْتَقِيمَ',surah:'QS. Al-Fatihah: 6',ket:'ص dan س.'}],
 mindmap:MM('Bait 57',['ص س ز',['Ujung lidah','Gigi seri bawah','Asaliyyah','Shafir']]),
 syaikh:SYS([{t:'Bibir tidak ikut',k:'Syaikh menegaskan bibir tidak terlibat dalam makhraj shad, zay, sin, atau tha\', dal, ta\'. Bibir hanya maju (dhamm) untuk dhammah dan wau. Memonyongkan bibir saat menebalkan huruf isti\'la\' seperti ﴿الصِّرَاطَ﴾ adalah kesalahan; ungkapan "antara mencium dan tersenyum" hanyalah perumpamaan untuk pemula.'}])
});

B({n:58,judul:'Zha\', dzal, tsa\'',
 s1:'وَالظَّاءُ وَالذَّالُ وَثَاءٌ ثُلِّثَتْ',s2:'مِنْ طَرَفَيْهِمَا أَيِ الَّتِي عَلَتْ',
 terjemah:'Zha\', dzal, dan tsa\' (huruf ketiga) dari ujung keduanya (lidah dan gigi seri), yakni gigi seri yang atas.',
 mufradat:[['ثُلِّثَتْ','dijadikan ketiga',''],['طَرَفَيْهِمَا','ujung keduanya','ujung lidah dan ujung gigi seri'],['الَّتِي عَلَتْ','yang di atas','gigi seri atas']],
 syarah:'**ظ ذ ث**: dari **ujung lidah** bersama **ujung gigi seri atas**. Disebut **litsawiyyah** karena dekat **litsah** (gusi).\n\nLidah sedikit keluar menyentuh ujung gigi seri atas. Kesalahan umum: mengucapkan ذ seperti ز, atau ث seperti س.',
 contoh:[{ayat:'ذَلِكَ الْكِتَابُ',hl:'ذَلِكَ',surah:'QS. Al-Baqarah: 2',ket:'ذ: ujung lidah + ujung gigi seri atas.'}],
 mindmap:MM('Bait 58',['ظ ذ ث',['Ujung lidah','Ujung gigi seri atas','Litsawiyyah']])
});

B({n:59,judul:'Fa\'',
 s1:'وَالْفَاءُ مِنْ بَاطِنِ سُفْلَى الشَّفَةْ',s2:'وَمَعَ أَطْرَافِ الثَّنَايَا الْعُلْيَةْ',
 terjemah:'Fa\' dari bagian dalam bibir bawah bersama ujung-ujung gigi seri atas.',
 mufradat:[['بَاطِنِ سُفْلَى الشَّفَةْ','bagian dalam bibir bawah',''],['الْعُلْيَةْ','yang atas','dengan ta\' karena qafiyah']],
 syarah:'**ف**: dari **bagian dalam bibir bawah** bersama **ujung gigi seri atas**. Inilah makhraj pertama dari dua makhraj di daerah syafatain.\n\nKarena makhrajnya dekat mim, fa\' termasuk huruf yang menuntut izhar mim sukun dengan jelas (bait 30).',
 contoh:[{ayat:'فِيهِ هُدًى',hl:'فِيهِ',surah:'QS. Al-Baqarah: 2',ket:'ف.'}],
 mindmap:MM('Bait 59',['ف',['Dalam bibir bawah','Ujung gigi seri atas']])
});

B({n:60,judul:'Dua bibir dan khaisyum',
 s1:'لِلشَّفَتَيْنِ الْوَاوُ بَاءٌ مِيمُ',s2:'وَغُنَّةٌ مَخْرَجُهَا الْخَيْشُومُ',
 terjemah:'Bagi dua bibir: wau, ba\', mim; dan ghunnah makhrajnya khaisyum.',
 mufradat:[['الشَّفَتَيْنِ','dua bibir',''],['الْخَيْشُوم','pangkal hidung','rongga hidung bagian dalam']],
 syarah:'**و ب م** keluar dari **dua bibir**:\n- **و** (bukan mad): bibir maju dan **terbuka** sedikit.\n- **ب**: bibir **merapat** kuat (dengan qalqalah bila sukun).\n- **م**: bibir **merapat** lembut, disertai ghunnah.\n\nMakhraj terakhir, **khaisyum**, adalah tempat keluarnya **ghunnah**. Ghunnah adalah sifat yang menyatu dengan nun dan mim, terutama ketika diikhfa\'kan atau diidghamkan.',
 contoh:[{ayat:'وَمَا بِكُمْ',hl:'وَمَا بِكُمْ',surah:'QS. An-Nahl: 53',ket:'و م ب.'}],
 nukilan:[WF('الواو: وتخرج من بين الشفتين مع انفتاح الشفتين... الميم المظهرة: بإطباق الشفتين مع إخراج النفس من الخيشوم، الباء: بإطباق الشفتين ولكن مع قطع النفس','Wau keluar dari dua bibir yang terbuka; mim yang diizharkan dengan merapatkan bibir dan udara keluar dari khaisyum; ba\' dengan merapatkan bibir sambil memutus udara.',29),WF('الخيشوم: وهو خرق الأنف المنجذب إلى داخل الفم، وهو مخرج الغنة','Khaisyum adalah lubang hidung yang tertarik ke arah dalam mulut; ia makhraj ghunnah.',29)],
 mindmap:MM('Bait 60',['Syafatain',['و: terbuka','ب: rapat kuat','م: rapat + ghunnah']],['Khaisyum','Ghunnah'])
});

BAB({id:'alqab',title:'Alqabul Huruf',ar:'بَابُ أَلْقَابِ الْحُرُوفِ',from:61,to:66,
 mindmap:MM('10 alqab',['Jaufiyyah / Hawa\'iyyah','Halqiyyah','Lahwiyyah: ق ك','Syajriyyah: ج ش ي','Dzalqiyyah: ل ن ر','Nith\'iyyah: ط د ت','Asaliyyah: ص س ز','Litsawiyyah: ظ ذ ث','Syafawiyyah: ف و ب م'])});

B({n:61,judul:'Sepuluh gelar; jaufiyyah',
 s1:'أَلْقَابُهُنَّ عَشْرَةٌ جَلِيَّةْ',s2:'فَأَحْرُفُ الْجَوْفِ اسْمُهَا جَوْفِيَّةْ',
 terjemah:'Gelar-gelarnya ada sepuluh yang jelas: huruf-huruf jauf namanya jaufiyyah.',
 mufradat:[['أَلْقَاب','gelar-gelar','nama sesuai daerah makhraj'],['جَلِيَّةْ','jelas',''],['جَوْفِيَّةْ','jaufiyyah','dinisbatkan ke jauf']],
 syarah:'Huruf-huruf diberi **sepuluh gelar** sesuai bagian anggota tempat keluarnya. Gelar pertama: **jaufiyyah**, yaitu tiga huruf mad.\n\nBab ini termasuk keistimewaan Salsabil; al-Jazariyyah tidak menyebut alqab secara khusus.',
 contoh:[],
 nukilan:[WF('هذه الأبيات خاصة بتسمية الحروف تبعاً لمخارجها وهي عشرة ألقاب','Bait-bait ini khusus tentang penamaan huruf sesuai makhrajnya, yaitu sepuluh gelar.',30)],
 mindmap:MM('Bait 61',['10 gelar'],['Jaufiyyah','ا و ي (mad)'])
});

B({n:62,judul:'Halqiyyah dan lahwiyyah',
 s1:'وَأَحْرُفُ الْحَلْقِ اسْمُهَا حَلْقِيَّةْ',s2:'وَالْقَافُ وَالْكَافُ هُمَا لَهْوِيَّةْ',
 terjemah:'Huruf-huruf halq namanya halqiyyah; qaf dan kaf keduanya lahwiyyah.',
 mufradat:[['حَلْقِيَّةْ','halqiyyah','ء هـ ع ح غ خ'],['لَهْوِيَّةْ','lahwiyyah','dinisbatkan ke اللَّهَاة (anak lidah)']],
 syarah:'**Halqiyyah**: ء هـ ع ح غ خ, keluar dari halq; inilah huruf-huruf izhar halqi.\n\n**Lahwiyyah**: ق ك, karena keluar di dekat **lahah**, yaitu daging kecil di ujung langit-langit lunak (anak lidah).',
 contoh:[],
 mindmap:MM('Bait 62',['Halqiyyah',['ء هـ ع ح غ خ']],['Lahwiyyah',['ق','ك'],'Dekat anak lidah'])
});

B({n:63,judul:'Syajriyyah dan dzalqiyyah',
 s1:'وَالْجِيمُ وَالشِّينُ وَيَا شَجْرِيَّةْ',s2:'وَاللَّامُ وَالنُّونُ وَرَا ذَلْقِيَّةْ',
 terjemah:'Jim, syin, dan ya\' (disebut) syajriyyah; lam, nun, dan ra\' (disebut) dzalqiyyah.',
 mufradat:[['شَجْرِيَّةْ','syajriyyah','dari شَجْرُ الْفَمِ: bukaan mulut'],['ذَلْقِيَّةْ','dzalqiyyah','dari ذَلْقُ اللِّسَانِ: ujung lidah']],
 syarah:'**Syajriyyah**: ج ش ي, dinisbatkan ke **syajr al-fam**, yakni bukaan mulut atau bagian tengah antara dua rahang.\n\n**Dzalqiyyah**: ل ن ر, dinisbatkan ke **dzalq al-lisan**, yakni ujung lidah yang tajam.',
 contoh:[],
 mindmap:MM('Bait 63',['Syajriyyah',['ج','ش','ي']],['Dzalqiyyah',['ل','ن','ر']])
});

B({n:64,judul:'Nith\'iyyah dan asaliyyah',
 s1:'وَالطَّاءُ وَالدَّالُ وَتَا نِطْعِيَّةْ',s2:'وَأَحْرُفُ الصَّفِيرِ قُلْ أَسَلِيَّةْ',
 terjemah:'Tha\', dal, dan ta\' (disebut) nith\'iyyah; dan huruf-huruf shafir, katakanlah, asaliyyah.',
 mufradat:[['نِطْعِيَّةْ','nith\'iyyah','dari نِطْعُ الْفَمِ: langit-langit bergerigi'],['أَحْرُفُ الصَّفِيرِ','huruf desis','ص س ز'],['أَسَلِيَّةْ','asaliyyah','dari أَسَلَةُ اللِّسَانِ: ujung lidah runcing']],
 syarah:'**Nith\'iyyah**: ط د ت, karena keluar dekat **nith\'**, yaitu bagian langit-langit atas yang bergerigi.\n\n**Asaliyyah**: ص س ز (huruf shafir), karena keluar dari **asalah**, ujung lidah yang runcing.',
 contoh:[],
 mindmap:MM('Bait 64',['Nith\'iyyah',['ط','د','ت']],['Asaliyyah',['ص','س','ز']])
});

B({n:65,judul:'Litsawiyyah dan syafawiyyah',
 s1:'وَالظَّاءُ وَالذَّالُ وَثَا لِثَوِيَّةْ',s2:'وَأَحْرُفُ الشِّفَاهِ قُلْ شَفَوِيَّةْ',
 terjemah:'Zha\', dzal, dan tsa\' (disebut) litsawiyyah; dan huruf-huruf bibir, katakanlah, syafawiyyah.',
 mufradat:[['لِثَوِيَّةْ','litsawiyyah','dari اللِّثَةُ: gusi'],['شَفَوِيَّةْ','syafawiyyah','ف و ب م']],
 syarah:'**Litsawiyyah**: ظ ذ ث, karena keluar dekat **litsah** (gusi).\n\n**Syafawiyyah**: ف و ب م, keluar dari bibir. Dari sinilah istilah izhar syafawi, ikhfa\' syafawi, dan idgham syafawi.',
 contoh:[],
 mindmap:MM('Bait 65',['Litsawiyyah',['ظ','ذ','ث']],['Syafawiyyah',['ف','و','ب','م']])
});

B({n:66,judul:'Hawa\'iyyah',
 s1:'أَمَّا الْهَوَائِيَّةُ يَا صَدِيقِي',s2:'فَهْيَ حُرُوفُ الْجَوْفِ بِالتَّحْقِيقِ',
 terjemah:'Adapun hawa\'iyyah, wahai sahabatku, ia adalah huruf-huruf jauf menurut tahqiq.',
 mufradat:[['الْهَوَائِيَّة','hawa\'iyyah','dinisbatkan ke الْهَوَاء: udara']],
 syarah:'Gelar kesepuluh, **hawa\'iyyah**, adalah nama lain huruf **jauf** (mad), karena ia berakhir dengan **habisnya udara**, bukan pada titik makhraj tertentu.\n\nJadi huruf mad punya dua gelar: jaufiyyah (dari tempatnya) dan hawa\'iyyah (dari cara keluarnya).',
 contoh:[],
 nukilan:[WF('الهوائية: وسميت بذلك لخروجها مع الهواء وهي حروف المد الثلاثة... وبذلك تكون قد أخذت وصفين: هوائية لخروجها مع الهواء، وجوفية لخروجها من الجوف','Hawa\'iyyah dinamai demikian karena keluar bersama udara; itulah tiga huruf mad. Maka huruf mad punya dua sebutan: hawa\'iyyah dan jaufiyyah.',31)],
 mindmap:MM('Bait 66',['Hawa\'iyyah','= jaufiyyah',['Berakhir dengan habisnya udara']])
});

BAB({id:'harfmakhraj',title:'Huruf, Makhraj & Huruf Far\'iyyah',ar:'فَصْلٌ فِي الْحَرْفِ وَالْمَخْرَجِ وَأَقْسَامِ الْحُرُوفِ',from:67,to:71,
 mindmap:MM('Huruf',['Definisi','Suara bertumpu pada makhraj'],['Makhraj','Tempat keluar'],['Ashliyyah: 29'],['Far\'iyyah: 5',['Hamzah musahhalah','Alif mumalah','Shad musymmah','Ya\' musymmah','Alif tafkhim']])});

B({n:67,judul:'Definisi huruf',
 s1:'اعْلَمْ بِأَنَّ الْحَرْفَ صَوْتٌ اعْتَمَدْ',s2:'عَلَى مَقَاطِعَ لَهَا فِي الْفَمِ حَدْ',
 terjemah:'Ketahuilah bahwa huruf adalah suara yang bertumpu pada tempat-tempat putus (suara) yang memiliki batas di mulut.',
 mufradat:[['صَوْتٌ','suara',''],['اعْتَمَدْ','bertumpu',''],['مَقَاطِع','tempat terputusnya suara','makhraj'],['حَدْ','batas','']],
 syarah:'**Huruf** secara bahasa: **tepi**. Secara istilah: **suara yang bertumpu pada maqtha\'** (titik putus suara) yang memiliki batas di mulut.\n\nMaqtha\' ada dua: **muhaqqaq** (nyata), yaitu bagian tertentu dari halq, lidah, dan bibir; dan **muqaddar** (perkiraan), yaitu jauf bagi huruf mad.',
 contoh:[],
 nukilan:[WF('الحرف لغة: الطرف، واصطلاحاً: صوت يعتمد على مقطع محقق أو مقدر، والمقطع المحقق هو الجزء المعين من أجزاء الحلق واللسان والشفتين','Huruf secara bahasa: tepi; secara istilah: suara yang bertumpu pada maqtha\' nyata atau perkiraan. Maqtha\' nyata adalah bagian tertentu dari halq, lidah, dan bibir.',32)],
 mindmap:MM('Bait 67',['Huruf',['Bahasa: tepi','Istilah: suara + maqtha\'']],['Maqtha\'',['Muhaqqaq','Muqaddar: jauf']])
});

B({n:68,judul:'Definisi makhraj',
 s1:'وَالْمَخْرَجُ اعْلَمْ أَنَّهُ فِي الْعُرْفِ',s2:'مَعْنَاهُ مَوْضِعُ خُرُوجِ الْحَرْفِ',
 terjemah:'Dan makhraj, ketahuilah, dalam istilah maknanya adalah tempat keluarnya huruf.',
 mufradat:[['الْعُرْف','istilah','kebiasaan ahli ilmu'],['مَوْضِعُ خُرُوجِ','tempat keluar','']],
 syarah:'**Makhraj** secara istilah: **tempat keluarnya huruf**, tempat suara huruf terbentuk dan berbeda dari huruf lain.\n\nCara praktis mengetahui makhraj: sukunkan huruf atau tasydidkan, lalu dahului dengan hamzah berharakat, misalnya «أَبْ»، «أَتْ». Tempat suara berhenti itulah makhrajnya.',
 contoh:[],
 mindmap:MM('Bait 68',['Makhraj','Tempat keluar huruf'],['Uji',['أَ + huruf sukun','Tempat berhenti suara']])
});

B({n:69,judul:'Ashliyyah dan far\'iyyah',
 s1:'ثُمَّ الْحُرُوفُ عِنْدَهُمْ قِسْمَانِ',s2:'أَصْلِيَّةٌ فَرْعِيَّةٌ فَالثَّانِي',
 terjemah:'Lalu huruf menurut mereka ada dua bagian: ashliyyah dan far\'iyyah. Adapun yang kedua...',
 mufradat:[['أَصْلِيَّةٌ','huruf asli','29 huruf hijaiyyah'],['فَرْعِيَّةٌ','huruf cabang','bersumber dari dua makhraj']],
 syarah:'Huruf dibagi dua:\n1. **Ashliyyah**: **29 huruf hijaiyyah**, dari alif (hamzah) hingga ya\'.\n2. **Far\'iyyah**: huruf yang **berada di antara dua huruf** atau dua makhraj, muncul karena cara baca tertentu. Rinciannya di dua bait berikut.',
 contoh:[],
 nukilan:[WF('الحروف الفرعية: وهي التي تخرج من مخرجين وتتردد بين حرفين','Huruf far\'iyyah adalah huruf yang keluar dari dua makhraj dan berada di antara dua huruf.',32)],
 mindmap:MM('Bait 69',['Ashliyyah','29 huruf'],['Far\'iyyah','Antara dua huruf'])
});

B({n:70,judul:'Huruf far\'iyyah (1)',
 s1:'خَمْسَةُ أَحْرُفٍ بِلَا مَحَالَةْ',s2:'هَمْزٌ مُسَهَّلٌ أَلِفْ مُمَالَةْ',
 terjemah:'(Yaitu) lima huruf, tanpa ragu: hamzah musahhalah dan alif mumalah,',
 mufradat:[['بِلَا مَحَالَةْ','pasti','tanpa ragu'],['هَمْزٌ مُسَهَّلٌ','hamzah yang ditashil','antara hamzah dan alif'],['أَلِفٌ مُمَالَةٌ','alif yang diimalah','condong ke ya\'']],
 syarah:'Huruf far\'iyyah **lima**. Dua yang pertama:\n1. **Hamzah musahhalah**: hamzah yang diucapkan antara hamzah dan alif. Bagi Hafsh hanya pada ﴿**ءَأَعْجَمِيٌّ**﴾ (Fushshilat: 44), hamzah kedua.\n2. **Alif mumalah**: alif yang dicondongkan ke ya\' (fathah ke kasrah). Bagi Hafsh hanya pada ﴿**مَجْرٜىٰهَا**﴾ (Hud: 41).',
 contoh:[{ayat:'ءَأَعْجَمِيٌّ وَعَرَبِيٌّ',hl:'ءَأَعْجَمِيٌّ',surah:'QS. Fushshilat: 44',ket:'Hamzah kedua ditashil.'},{ayat:'بِسْمِ اللَّهِ مَجْرٜىٰهَا وَمُرْسَاهَا',hl:'مَجْرٜىٰهَا',surah:'QS. Hud: 41',ket:'Imalah kubra.'}],
 nukilan:[WF('الهمزة المسهلة كهمزة «أأعجمي»، والألف الممالة كالألف في «مجراها»','Hamzah musahhalah seperti pada «a\'a‘jamiyy» (Fushshilat: 44), alif mumalah seperti pada «majrēhā» (Hud: 41).',32)],
 mindmap:MM('Bait 70',['5 far\'iyyah'],['1. Hamzah musahhalah','ءَأَعْجَمِيٌّ'],['2. Alif mumalah','مَجْرٜىٰهَا']),
 syaikh:SYS([{t:'Mim ikhfa\' syafawi termasuk far\'iyyah',k:'Syaikh menyampaikan faidah, merujuk ath-Thibi dalam al-Mufid: mim yang diikhfa\'kan sebelum ba\' termasuk **huruf far\'iyyah**, karena suaranya terbagi antara khaisyum (ghunnah) dan bibir. Catatan: ath-Thibi dalam al-Mufid menghitung delapan huruf far\'iyyah, termasuk lam mughallazhah, nun mukhfah, dan **mim mukhfah**; nazhim Salsabil hanya menyebut lima.'}])
});

B({n:71,judul:'Huruf far\'iyyah (2)',
 s1:'وَالصَّادُ وَالْيَاءُ الْمُشَمَّتَانِ',s2:'وَأَلِفُ التَّفْخِيمِ سَلْ بَيَانِي',
 terjemah:'...serta shad dan ya\' yang diberi isymam, dan alif tafkhim; tanyakanlah penjelasanku.',
 mufradat:[['الْمُشَمَّتَانِ','yang diberi isymam','dicampur bunyi lain'],['أَلِفُ التَّفْخِيمِ','alif tafkhim','alif yang ditebalkan'],['سَلْ بَيَانِي','tanyakan penjelasanku','']],
 syarah:'Tiga huruf far\'iyyah berikutnya:\n3. **Shad musymmah**: shad dicampur bunyi **zay**, seperti bacaan **Hamzah** pada ﴿الصِّرَاطَ﴾.\n4. **Ya\' musymmah**: kasrah dicampur **dhammah**, seperti bacaan **al-Kisa\'i** dan Hisyam pada ﴿قِيلَ﴾، ﴿وَغِيضَ﴾.\n5. **Alif tafkhim**: alif yang ditebalkan karena huruf tebal sebelumnya, seperti ﴿قَالَ﴾، ﴿اللَّهُ﴾. Sebagian ulama mengkhususkannya pada riwayat Warsy dalam lafazh ﴿الصَّلَاة﴾.\n\nDua yang pertama (shad dan ya\' musymmah) **tidak ada** dalam riwayat Hafsh.',
 contoh:[{ayat:'وَقِيلَ يَا أَرْضُ ابْلَعِي مَاءَكِ',hl:'وَقِيلَ',surah:'QS. Hud: 44',ket:'Isymam bagi al-Kisa\'i dan Hisyam; Hafsh: kasrah murni.'}],
 nukilan:[WF('والصاد المشمة زاياً كقراءة حمزة في كلمة الصراط، والياء المشمة واواً كقراءة الكسائي في كلمة قيل، والألف المفخمة كالألف في لفظ الجلالة','Shad yang diisymamkan zay seperti bacaan Hamzah pada «ash-shirath»; ya\' yang diisymamkan wau seperti bacaan al-Kisa\'i pada «qīla»; dan alif tafkhim seperti alif pada lafzhul jalalah.',32)],
 mindmap:MM('Bait 71',['3. Shad musymmah','Hamzah: الصِّرَاط'],['4. Ya\' musymmah','Al-Kisa\'i: قِيلَ'],['5. Alif tafkhim','قَالَ، اللَّه']),
 syaikh:SYS([{t:'Rincian huruf far\'iyyah',k:'Syaikh mencontohkan: hamzah musahhalah pada ءَأَعْجَمِيٌّ, alif mumalah pada مَجْرٜىٰهَا (keduanya ada dalam riwayat Hafsh), ya\' musymmah pada قِيلَ, dan alif mufakhkhamah setelah huruf tebal seperti قَالَ. Verifikasi: transkrip menyebut shad musymmah sebagai bacaan Hamzah dan al-Kisa\'i; yang tepat, isymam shad pada الصِّرَاط adalah bacaan **Hamzah** (dari riwayat Khalaf, dan Khallad pada tempat pertama Al-Fatihah), bukan al-Kisa\'i.'}])
});

BAB({id:'mitslain',title:'Mitslain, Mutajanisain, Mutaqaribain, Mutaba\'idain',ar:'بَابُ الْمِثْلَيْنِ وَأَخَوَاتِهِ',from:72,to:79,
 mindmap:MM('Dua huruf bertemu',['Mitslain','Sama makhraj & sifat'],['Mutajanisain','Sama makhraj, beda sifat'],['Mutaqaribain','Dekat makhraj/sifat'],['Mutaba\'idain','Jauh makhraj'],['× 3',['Shaghir','Kabir','Muthlaq']],'= 12 bagian')});

B({n:72,judul:'Empat jenis pertemuan',
 s1:'إِنِ الْتَقَى الْحَرْفَانِ خَطًّا قُسِمَا',s2:'أَرْبَعَ أَقْسَامٍ وَكُلٌّ عُلِمَا',
 terjemah:'Bila dua huruf bertemu dalam tulisan, (pertemuan itu) dibagi empat bagian, dan masing-masing telah diketahui.',
 mufradat:[['الْتَقَى','bertemu',''],['خَطًّا','dalam tulisan','bukan hanya lafazh'],['قُسِمَا','dibagi','']],
 syarah:'Bila **dua huruf bertemu dalam tulisan**, hubungan keduanya dibagi **empat**: mitslain, mutajanisain, mutaqaribain, dan mutaba\'idain.\n\nSyarat **"dalam tulisan"** penting. Misalnya ﴿إِنَّهُ هُوَ﴾: dua ha\' bertemu dalam tulisan, padahal dalam lafazh dipisah oleh shilah wau. Sebaliknya, huruf yang bertemu hanya dalam lafazh tidak termasuk.',
 contoh:[{ayat:'إِنَّهُ هُوَ',hl:'إِنَّهُ هُوَ',surah:'QS. Al-Baqarah: 37',ket:'Dua ha\' bertemu dalam tulisan.'}],
 nukilan:[WF('المثلان: وهما حرفان اتفقا مخرجاً وصفة واتحدا في الاسم والرسم مثل «إنه هو»، وذلك لالتقاء الهاءين خطاً','Contoh mitslain: «innahu huwa», karena dua ha\' bertemu dalam tulisan; begitu pula «manāsikakum» (dua kaf).',33)],
 mindmap:MM('Bait 72',['Bertemu dalam tulisan',['Mitslain','Mutajanisain','Mutaqaribain','Mutaba\'idain']])
});

B({n:73,judul:'Mitslain',
 s1:'فَإِنْ تَوَافَقَا كِلَا الْحَرْفَيْنِ',s2:'وَصْفًا وَمَخْرَجًا يَكُنْ مِثْلَيْنِ',
 terjemah:'Bila kedua huruf itu sama dalam sifat dan makhraj, maka keduanya mitslain.',
 mufradat:[['تَوَافَقَا','sama',''],['وَصْفًا وَمَخْرَجًا','sifat dan makhraj','']],
 syarah:'**Mitslain**: dua huruf yang **sama makhraj dan sifatnya**, yakni huruf yang sama, seperti ب dengan ب, د dengan د.\n\nContoh: ﴿اضْرِبْ بِعَصَاكَ﴾، ﴿قَدْ دَخَلُوا﴾.',
 contoh:[{ayat:'اضْرِبْ بِعَصَاكَ',hl:'اضْرِبْ بِعَصَاكَ',surah:'QS. Al-Baqarah: 60',ket:'Mitslain shaghir: idgham.'}],
 mindmap:MM('Bait 73',['Mitslain',['Sama makhraj','Sama sifat'],'ب + ب'])
});

B({n:74,judul:'Mutajanisain',
 s1:'وَإِنْ تَوَافَقَا جَمِيعًا مَخْرَجَا',s2:'لَا صِفَةً فَمُتَجَانِسَيْنِ جَا',
 terjemah:'Bila keduanya sama dalam makhraj, tetapi tidak dalam sifat, maka (keduanya) datang sebagai mutajanisain.',
 mufradat:[['مَخْرَجَا','makhraj','sama'],['لَا صِفَةً','tidak sifat','berbeda sifat']],
 syarah:'**Mutajanisain**: dua huruf yang **sama makhraj** tetapi **berbeda sifat**, seperti ت–د–ط, ث–ذ–ظ, ب–م.\n\nContoh: ﴿قَدْ تَبَيَّنَ﴾ (د–ت), ﴿إِذْ ظَلَمُوا﴾ (ذ–ظ), ﴿ارْكَبْ مَعَنَا﴾ (ب–م).',
 contoh:[{ayat:'قَدْ تَبَيَّنَ الرُّشْدُ',hl:'قَدْ تَبَيَّنَ',surah:'QS. Al-Baqarah: 256',ket:'Mutajanisain shaghir: idgham.'}],
 mindmap:MM('Bait 74',['Mutajanisain',['Sama makhraj','Beda sifat'],'ت د ط / ث ذ ظ / ب م'])
});

B({n:75,judul:'Mutaqaribain',
 s1:'وَمُتَقَارِبَيْنِ عِنْدَهُمْ عُرِفْ',s2:'إِنْ قَرُبَ الْمَخْرَجُ وَالْوَصْفُ اخْتَلَفْ',
 terjemah:'Mutaqaribain dikenal di kalangan mereka bila makhraj berdekatan dan sifat berbeda.',
 mufradat:[['قَرُبَ','berdekatan',''],['اخْتَلَفْ','berbeda','']],
 syarah:'**Mutaqaribain** menurut nazhim: dua huruf yang **makhrajnya berdekatan** dan **sifatnya berbeda**. Contoh: ل–ر (﴿قُلْ رَبِّ﴾), ق–ك (﴿أَلَمْ نَخْلُقْكُمْ﴾), ن–ل, ن–ر.\n\nUlama lain merinci: mutaqaribain bisa juga karena **sifatnya berdekatan** walau makhraj berjauhan, atau dekat dalam keduanya.',
 contoh:[{ayat:'أَلَمْ نَخْلُقْكُمْ',hl:'نَخْلُقْكُمْ',surah:'QS. Al-Mursalat: 20',ket:'ق–ك: mutaqaribain shaghir.'}],
 mindmap:MM('Bait 75',['Mutaqaribain',['Makhraj dekat','Sifat beda'],'ل ر / ق ك'])
});

B({n:76,judul:'Mutaba\'idain',
 s1:'وَمُتَبَاعِدَانِ إِنْ تَبَاعَدَا',s2:'فِي مَخْرَجٍ وَالْوَصْفِ لَمْ يَتَّحِدَا',
 terjemah:'(Dan keduanya) mutaba\'idain bila berjauhan makhrajnya dan sifatnya tidak sama.',
 mufradat:[['تَبَاعَدَا','berjauhan',''],['لَمْ يَتَّحِدَا','tidak sama','']],
 syarah:'**Mutaba\'idain**: dua huruf yang **makhrajnya berjauhan** dan **sifatnya berbeda**, seperti hamzah dengan mim, atau nun dengan hamzah: ﴿مَنْ آمَنَ﴾، ﴿أَنْعَمْتَ﴾.\n\nHukumnya selalu **izhar**.',
 contoh:[{ayat:'وَيَنْأَوْنَ',hl:'يَنْأَوْنَ',surah:'QS. Al-An\'am: 26',ket:'ن–ء: mutaba\'idain.'}],
 mindmap:MM('Bait 76',['Mutaba\'idain',['Makhraj jauh','Sifat beda'],'Izhar'])
});

B({n:77,judul:'Masing-masing tiga',
 s1:'وَكُلُّ وَاحِدٍ مِنَ الْأَرْبَعَةِ',s2:'مُنْقَسِمٌ حَتْمًا إِلَى ثَلَاثَةِ',
 terjemah:'Masing-masing dari keempatnya pasti terbagi menjadi tiga.',
 mufradat:[['مُنْقَسِمٌ','terbagi',''],['حَتْمًا','pasti','']],
 syarah:'Setiap dari empat jenis di atas dibagi lagi menjadi **tiga** berdasarkan harakat kedua huruf: **shaghir**, **kabir**, dan **muthlaq** (bait 78–79).',
 contoh:[],
 mindmap:MM('Bait 77',['4 jenis × 3',['Shaghir','Kabir','Muthlaq']])
});

B({n:78,judul:'Shaghir dan kabir',
 s1:'إِنْ سَكَنَ الْأَوَّلُ قُلْ صَغِيرُ',s2:'أَوْ حُرِّكَ الْحَرْفَانِ قُلْ كَبِيرُ',
 terjemah:'Bila yang pertama sukun, katakan shaghir; atau bila kedua huruf berharakat, katakan kabir.',
 mufradat:[['صَغِيرُ','kecil','huruf pertama sukun'],['كَبِيرُ','besar','keduanya berharakat']],
 syarah:'- **Shaghir**: huruf **pertama sukun**, kedua berharakat. Dinamai "kecil" karena idghamnya ringan (cukup satu langkah). Contoh: ﴿يُدْرِكْكُمْ﴾.\n- **Kabir**: **keduanya berharakat**. Dinamai "besar" karena idghamnya butuh dua langkah (mensukunkan dulu, lalu mengidghamkan). Contoh: ﴿مَنَاسِكَكُمْ﴾. Hafsh mengizharkan semua kabir, kecuali ﴿تَأْمَنَّا﴾ dan ﴿مَكَّنِّي﴾.',
 contoh:[{ayat:'مَا مَكَّنِّي فِيهِ رَبِّي خَيْرٌ',hl:'مَكَّنِّي',surah:'QS. Al-Kahfi: 95',ket:'Mitslain kabir yang diidghamkan Hafsh.'}],
 mindmap:MM('Bait 78',['Shaghir','Pertama sukun'],['Kabir',['Keduanya berharakat','Hafsh: izhar, kecuali تَأْمَنَّا، مَكَّنِّي']])
});

B({n:79,judul:'Muthlaq; dua belas bagian',
 s1:'أَوْ سَكَنَ الثَّانِي فَسَمِّ مُطْلَقَا',s2:'فَهَذِهِ اثْنَا عَشَرَ قِسْمًا حُقِّقَا',
 terjemah:'Atau bila yang kedua sukun, namailah muthlaq; maka inilah dua belas bagian yang telah ditahqiq.',
 mufradat:[['مُطْلَقَا','muthlaq','pertama berharakat, kedua sukun'],['حُقِّقَا','ditetapkan dengan cermat','']],
 syarah:'- **Muthlaq**: huruf **pertama berharakat**, **kedua sukun**. Contoh: ﴿شَقَقْنَا﴾ (mitslain), ﴿أَفَتَطْمَعُونَ﴾ (mutajanisain). Hukumnya **izhar**.\n\nHasil: 4 jenis × 3 tingkat = **12 bagian**. Hukum pokoknya dalam bab berikut: yang diidghamkan hanya dari **shaghir** (mitslain, sebagian mutajanisain dan mutaqaribain); selebihnya izhar.',
 contoh:[{ayat:'ثُمَّ شَقَقْنَا الْأَرْضَ شَقًّا',hl:'شَقَقْنَا',surah:'QS. \'Abasa: 26',ket:'Mitslain muthlaq: izhar.'}],
 mindmap:MM('Bait 79',['Muthlaq',['Kedua sukun','Izhar']],['4 × 3 = 12']),
 syaikh:SYS([{t:'Shaghir, kabir, muthlaq',k:'Syaikh meringkas: shaghir = huruf pertama sukun (hukum asal mitslain idgham); kabir = keduanya berharakat; muthlaq = pertama berharakat dan kedua sukun, wajib izhar.'}])
});

BAB({id:'idgham',title:'Izhar & Idgham (Mitslain dll.)',ar:'بَابُ الْإِظْهَارِ وَالْإِدْغَامِ',from:80,to:87,
 mindmap:MM('Hukum 12 bagian',['Mitslain shaghir','Idgham (kecuali huruf mad)'],['تَأْمَنَّا','Isymam / raum'],['Mutajanisain shaghir: 5',['د→ت','ذ→ظ','ت→ط','ت→د','ث→ذ','ب→م']],['Sisanya','Izhar'])});

B({n:80,judul:'Idgham mitslain shaghir',
 s1:'أَدْغِمْ مِنَ الصَّغِيرِ مَا تَمَاثَلَا',s2:'إِنْ كَانَ أَوَّلٌ مِنَ الْمَدِّ خَلَا',
 terjemah:'Idghamkanlah dari (jenis) shaghir yang mitslain, bila huruf pertama bukan huruf mad.',
 mufradat:[['الصَّغِير','shaghir','huruf pertama sukun'],['تَمَاثَلَا','sama (mitslain)',''],['مِنَ الْمَدِّ خَلَا','bukan huruf mad','']],
 syarah:'**Mitslain shaghir** wajib **diidghamkan**, dengan **syarat** huruf pertama **bukan huruf mad**.\n\nBila huruf pertama huruf mad (wau sukun setelah dhammah atau ya\' sukun setelah kasrah), wajib **izhar** dengan mad thabi\'i. Sebab, mengidghamkannya akan menghilangkan mad.\n\nBila mitslain itu nun atau mim, idghamnya disertai ghunnah.',
 contoh:[{ayat:'اذْهَبْ بِكِتَابِي',hl:'اذْهَبْ بِكِتَابِي',surah:'QS. An-Naml: 28',ket:'Idgham mitslain shaghir.'},{ayat:'وَقَدْ دَخَلُوا',hl:'وَقَدْ دَخَلُوا',surah:'QS. Al-Ma\'idah: 61',ket:'Idgham.'}],
 nukilan:[WF('المتماثلان الصغير... ويشترط في إدغامه ألا يكون الحرف الأول حرف مد... أما إذا كان الحرف الأول حرف مد وجب الإظهار','Mitslain shaghir disyaratkan huruf pertamanya bukan huruf mad agar bisa diidghamkan; bila huruf mad, wajib izhar, seperti «fī yaumin» dan «iṣbirū wa ṣābirū».',35)],
 mindmap:MM('Bait 80',['Mitslain shaghir','Wajib idgham'],['Syarat','Huruf pertama bukan mad'])
});

B({n:81,judul:'Contoh dan pengecualian',
 s1:'كَنَحْوِ يُدْرِكْكُمْ وَنَحْوِ قُلْ لَهُمْ',s2:'لَا نَحْوِ فِي يَوْمٍ وَلَا قَالُوا وَهُمْ',
 terjemah:'Seperti «yudrikkum» dan seperti «qul lahum»; bukan seperti «fī yaumin» dan bukan «qālū wa hum».',
 mufradat:[['يُدْرِكْكُمْ','menimpa kalian','kaf + kaf'],['قُلْ لَهُمْ','katakan kepada mereka','lam + lam'],['فِي يَوْمٍ','pada hari','ya\' mad: izhar'],['قَالُوا وَهُمْ','mereka berkata, dan mereka','wau mad: izhar']],
 syarah:'Contoh **idgham**: ﴿يُدْرِكْكُمُ الْمَوْتُ﴾ (kaf pada kaf, satu kata) dan ﴿قُلْ لَهُمْ﴾ (lam pada lam, dua kata).\n\nContoh **izhar** karena huruf pertama huruf mad: ﴿فِي يَوْمٍ﴾ (ya\' mad) dan ﴿قَالُوا وَهُمْ﴾ (wau mad). Keduanya dibaca dengan mad thabi\'i, lalu huruf kedua diucapkan jelas.\n\nBila wau/ya\' sukun **setelah fathah** (huruf lin), tetap idgham: ﴿عَصَوْا وَكَانُوا﴾، ﴿آوَوْا وَنَصَرُوا﴾.',
 contoh:[{ayat:'أَيْنَمَا تَكُونُوا يُدْرِكْكُمُ الْمَوْتُ',hl:'يُدْرِكْكُمُ',surah:'QS. An-Nisa\': 78',ket:'Idgham dalam satu kata.'},{ayat:'فِي يَوْمٍ كَانَ مِقْدَارُهُ خَمْسِينَ أَلْفَ سَنَةٍ',hl:'فِي يَوْمٍ',surah:'QS. Al-Ma\'arij: 4',ket:'Ya\' mad: izhar.'},{ayat:'بِمَا عَصَوْا وَكَانُوا يَعْتَدُونَ',hl:'عَصَوْا وَكَانُوا',surah:'QS. Al-Baqarah: 61',ket:'Wau lin: idgham.'}],
 mindmap:MM('Bait 81',['Idgham',['يُدْرِكْكُمْ','قُلْ لَهُمْ']],['Izhar (huruf mad)',['فِي يَوْمٍ','قَالُوا وَهُمْ']],['Lin: idgham','عَصَوْا وَكَانُوا'])
});

B({n:82,judul:'لَا تَأْمَنَّا: isymam dan raum',
 s1:'وَجَاءَ فِي مَا لَكَ لَا تَأْمَنَّا',s2:'وَجْهَانِ إِشْمَامٌ وَرَوْمٌ يُعْنَى',
 terjemah:'Datang pada «mā laka lā ta\'mannā» dua wajah: isymam dan raum, yang dimaksud.',
 mufradat:[['تَأْمَنَّا','engkau mempercayai kami','asalnya تَأْمَنُنَا'],['إِشْمَامٌ','isymam','memonyongkan bibir'],['رَوْمٌ','raum','sebagian harakat; disebut juga ikhtilas/ikhfa\'']],
 syarah:'Lafazh ﴿**تَأْمَنَّا**﴾ (Yusuf: 11) asalnya **تَأْمَنُنَا** (nun pertama berharakat dhammah, nun kedua nun «nā»). Ini mitslain **kabir**, dan semua mushaf menulisnya dengan **satu nun**. Hafsh thariq asy-Syathibiyyah membacanya dengan dua wajah:\n1. **Isymam**: idgham sempurna, disertai memonyongkan bibir sebagai isyarat dhammah nun yang diidghamkan.\n2. **Raum** (disebut juga **ikhtilas**, atau **ikhfa\'** dalam istilah asy-Syathibi): idgham dilepas; dhammah nun pertama diucapkan sebagian (sekitar sepertiga), lalu nun kedua.\n\nTanpa salah satu dari keduanya (idgham murni tanpa isymam) tidak boleh.',
 contoh:[{ayat:'قَالُوا يَا أَبَانَا مَا لَكَ لَا تَأْمَنَّا عَلَى يُوسُفَ',hl:'تَأْمَنَّا',surah:'QS. Yusuf: 11',ket:'Isymam atau raum.'}],
 mindmap:MM('Bait 82',['تَأْمَنَّا',['Asal: تَأْمَنُنَا','Mitslain kabir']],['Wajah',['Isymam + idgham','Raum (ikhtilas) tanpa idgham']]),
 syaikh:SYS([{t:'Ikhtilas lebih didahulukan',k:'Syaikh menjelaskan bahwa asy-Syathibi menyebut wajah kedua «ikhfa\'», sedangkan Ibnul Jazari menyebutnya «raum»; isinya sama (la musyahhata fil-ishthilah). Wajah ini **didahulukan dalam ada\'**.'},{t:'Kapan isymam dilakukan?',k:'Menurut mutaqaddimin (ad-Dani, Makki, asy-Syathibi), isymam dilakukan **setelah ghunnah** selesai. Menurut muta\'akhkhirin (al-Ja\'bari dan yang lain), isymam **bersamaan** dengan ghunnah.'},{t:'Tahrir dengan qashr munfashil',k:'Bila Hafsh dibaca dengan **qashr munfashil** dari thariq ath-Thayyibah, wajah raum **tercegah** dan yang dibaca hanya **isymam**. Dengan tawassuth munfashil (asy-Syathibiyyah), kedua wajah boleh. Ini juga ditegaskan Risalah bait 274.'}])
});

B({n:83,judul:'Idgham mutajanisain shaghir',
 s1:'وَإِنْ تَجَانَسَ الصَّغِيرُ أُدْغِمَا',s2:'مِنْهُ حُرُوفٌ خَمْسَةٌ لِتُعْلَمَا',
 terjemah:'Bila shaghir itu mutajanisain, diidghamkan darinya lima huruf, agar engkau mengetahuinya.',
 mufradat:[['تَجَانَسَ','mutajanisain',''],['خَمْسَةٌ','lima','huruf pertama yang diidghamkan']],
 syarah:'Dari **mutajanisain shaghir**, yang diidghamkan hanya pada **lima huruf pertama**: **د ذ ت ث ب**, dengan pasangan tertentu (bait 84–86). Selain itu izhar, seperti ﴿قَدْ جَاءَ﴾ (bukan mutajanisain) atau mutajanisain lain yang tidak disebut.',
 contoh:[],
 mindmap:MM('Bait 83',['Mutajanisain shaghir',['Idgham: 5 huruf pertama','Selainnya izhar']])
});

B({n:84,judul:'Dal pada ta\'; dzal pada zha\'',
 s1:'فَالدَّالُ فِي التَّاءِ كَنَحْوِ عُدْتُمُ',s2:'وَالذَّالُ فِي الظَّاءِ كَإِذْ ظَّلَمْتُمُ',
 terjemah:'Dal (diidghamkan) pada ta\', seperti «‘uttum»; dan dzal pada zha\', seperti «iẓ ẓalamtum».',
 mufradat:[['عُدْتُمْ','kalian kembali','dal → ta\''],['إِذْ ظَلَمْتُمْ','ketika kalian berbuat zalim','dzal → zha\'']],
 syarah:'1. **د** pada **ت**: ﴿عُدْتُمْ﴾، ﴿قَدْ تَبَيَّنَ﴾، ﴿وَمَهَّدْتُ﴾. Idgham **kamil**.\n2. **ذ** pada **ظ**: ﴿إِذْ ظَلَمُوا﴾، ﴿إِذْ ظَلَمْتُمْ﴾. Idgham **kamil**.',
 contoh:[{ayat:'قَدْ تَبَيَّنَ الرُّشْدُ',hl:'قَدْ تَبَيَّنَ',surah:'QS. Al-Baqarah: 256',ket:'د → ت.'},{ayat:'وَلَوْ أَنَّهُمْ إِذْ ظَلَمُوا أَنْفُسَهُمْ',hl:'إِذْ ظَلَمُوا',surah:'QS. An-Nisa\': 64',ket:'ذ → ظ.'}],
 mindmap:MM('Bait 84',['د → ت','عُدْتُمْ، قَدْ تَبَيَّنَ'],['ذ → ظ','إِذْ ظَلَمْتُمْ'])
});

B({n:85,judul:'Ta\' pada tha\' dan dal',
 s1:'وَالتَّاءُ فِي الطَّاءِ وَفِي الدَّالِ مَعَا',s2:'كَنَحْوِ هَمَّتْ طَّا وَأَثْقَلَتْ دَّعَا',
 terjemah:'Dan ta\' (diidghamkan) pada tha\' dan pada dal sekaligus, seperti «hammaṭ ṭā(\'ifah)» dan «aṡqalad da‘awā».',
 mufradat:[['هَمَّتْ طَائِفَتَانِ','dua golongan berkeinginan','ta\' → tha\''],['أَثْقَلَتْ دَعَوَا','ketika (kandungannya) berat, keduanya berdoa','ta\' → dal']],
 syarah:'3. **ت** pada **ط**: ﴿إِذْ هَمَّتْ طَائِفَتَانِ﴾، ﴿وَقَالَتْ طَائِفَةٌ﴾.\n4. **ت** pada **د**: ﴿أَثْقَلَتْ دَعَوَا﴾، ﴿أُجِيبَتْ دَعْوَتُكُمَا﴾.\n\nKeduanya idgham **kamil**. Kebalikannya, **ط** pada **ت** (﴿بَسَطْتَ﴾، ﴿أَحَطْتُ﴾), adalah idgham **naqish** dengan sifat ithbaq dan isti\'la\' tha\' tetap ada (lihat bait 198).',
 contoh:[{ayat:'إِذْ هَمَّتْ طَائِفَتَانِ مِنْكُمْ',hl:'هَمَّتْ طَائِفَتَانِ',surah:'QS. Ali \'Imran: 122',ket:'ت → ط.'},{ayat:'فَلَمَّا أَثْقَلَتْ دَعَوَا اللَّهَ',hl:'أَثْقَلَتْ دَعَوَا',surah:'QS. Al-A\'raf: 189',ket:'ت → د.'}],
 nukilan:[WF('الطاء في التاء: إدغام ناقص نحو «أحطت»... مع ظهور الاستعلاء على التاء، ونحو «بسطت»','Tha\' pada ta\' adalah idgham naqish, seperti «aḥaṭtu» dan «basaṭta», dengan sifat isti\'la\' tetap tampak.',37)],
 mindmap:MM('Bait 85',['ت → ط','هَمَّتْ طَائِفَتَانِ'],['ت → د','أَثْقَلَتْ دَعَوَا'],['Kebalikan: ط → ت','Naqish'])
});

B({n:86,judul:'Tsa\' pada dzal; ba\' pada mim',
 s1:'وَالثَّاءُ فِي يَلْهَثْ بِذَالٍ أُدْغِمَتْ',s2:'وَالْبَاءُ فِي الْمِيمِ الَّتِي فِي ارْكَبْ أَتَتْ',
 terjemah:'Tsa\' pada «yalhaṡ» diidghamkan pada dzal; dan ba\' pada mim yang ada pada «irkab».',
 mufradat:[['يَلْهَثْ ذَلِكَ','ia menjulurkan lidah; demikianlah','ث → ذ'],['ارْكَبْ مَعَنَا','naiklah bersama kami','ب → م']],
 syarah:'5. **ث** pada **ذ**: hanya ﴿**يَلْهَثْ ذَلِكَ**﴾ (Al-A\'raf: 176).\n6. **ب** pada **م**: hanya ﴿**ارْكَبْ مَعَنَا**﴾ (Hud: 42), dengan ghunnah.\n\nBagi Hafsh thariq asy-Syathibiyyah keduanya dibaca **idgham**. Izhar pada keduanya datang dari sebagian jalur ath-Thayyibah (lihat Risalah bait 274).\n\nCatatan: nazhim menyebut «lima huruf» (د ذ ت ث ب), tetapi pasangannya enam, karena ت punya dua pasangan.',
 contoh:[{ayat:'إِنْ تَحْمِلْ عَلَيْهِ يَلْهَثْ أَوْ تَتْرُكْهُ يَلْهَثْ ذَلِكَ',hl:'يَلْهَثْ ذَلِكَ',surah:'QS. Al-A\'raf: 176',ket:'ث → ذ.'},{ayat:'يَا بُنَيَّ ارْكَبْ مَعَنَا',hl:'ارْكَبْ مَعَنَا',surah:'QS. Hud: 42',ket:'ب → م dengan ghunnah.'}],
 nukilan:[WF('الثاء في الذال نحو «يلهث ذلك» ... وهو إدغام جائز... تدغم الباء الساكنة في الميم بغنة نحو «اركب معنا»... ولكن الإدغام أرجح كسابقه','Tsa\' pada dzal («yalhaṡ żālik») dan ba\' pada mim dengan ghunnah («irkab ma‘anā»); al-Bayan al-Wafi menyebut keduanya boleh dengan izhar juga, tetapi idgham lebih kuat.',37)],
 mindmap:MM('Bait 86',['ث → ذ','يَلْهَثْ ذَلِكَ'],['ب → م','ارْكَبْ مَعَنَا + ghunnah'],['Hafsh (Syathibiyyah)','Idgham'])
});

B({n:87,judul:'Selebihnya izhar',
 s1:'وَمَا بَقِي مِنْ عَشْرَةِ الْأَقْسَامِ',s2:'فِيهِنَّ إِظْهَارٌ عَلَى الدَّوَامِ',
 terjemah:'Dan yang tersisa dari sepuluh bagian, pada semuanya izhar selamanya.',
 mufradat:[['عَشْرَةِ الْأَقْسَامِ','sepuluh bagian','selain mitslain dan mutajanisain shaghir'],['عَلَى الدَّوَامِ','selamanya','']],
 syarah:'Dari 12 bagian, nazhim telah menyebut dua yang diidghamkan: **mitslain shaghir** dan **mutajanisain shaghir** (pada huruf tertentu). **Sepuluh** sisanya dibaca **izhar**.\n\nCatatan: **mutaqaribain shaghir** juga punya beberapa idgham, yaitu ل → ر (﴿قُلْ رَبِّ﴾, bait 41–42), nun sukun pada ل ر (bait 18), dan ق → ك (﴿نَخْلُقْكُمْ﴾, bait 199). Nazhim membahasnya di bab lain.',
 contoh:[{ayat:'قَدْ سَمِعَ',hl:'قَدْ سَمِعَ',surah:'QS. Al-Mujadilah: 1',ket:'Izhar.'}],
 mindmap:MM('Bait 87',['Idgham',['Mitslain shaghir','Mutajanisain shaghir (6 pasang)']],['Izhar','10 bagian lainnya'],['Lihat juga','ل→ر، ن→ل ر، ق→ك'])
});

BAB({id:'mad',title:'Mad & Lin',ar:'بَابُ الْمَدِّ',from:88,to:95,
 mindmap:MM('Mad',['Definisi','Memanjangkan suara huruf mad'],['Huruf mad',['ا','و setelah dhammah','ي setelah kasrah']],['Lin','و ي setelah fathah'],['Sebab',['Hamzah','Sukun']],['Ashli / Far\'i'],['Ha\' dhamir','Shilah antara dua huruf hidup'])});

B({n:88,judul:'Definisi mad',
 s1:'وَعَرِّفِ الْمَدَّ بِهَذَا الْحَدِّ',s2:'إِطَالَةُ الصَّوْتِ بِحَرْفِ الْمَدِّ',
 terjemah:'Definisikan mad dengan batasan ini: memanjangkan suara dengan huruf mad.',
 mufradat:[['الْحَدّ','definisi',''],['إِطَالَةُ الصَّوْتِ','memanjangkan suara','']],
 syarah:'**Mad** secara bahasa: **tambahan** atau **panjang**. Secara istilah: **memanjangkan suara** dengan huruf mad.\n\nLawannya **qashr**: menetapkan huruf mad tanpa tambahan, yakni mad thabi\'i dua harakat.',
 contoh:[],
 nukilan:[WF('تعريف المد لغة: الزيادة أو الإطالة، واصطلاحاً: إطالة زمن جريان الصوت بحرف المد إذا وقع قبل الهمزة أو قبل السكون','Mad secara bahasa: tambahan atau panjang; secara istilah: memanjangkan waktu mengalirnya suara pada huruf mad bila sebelum hamzah atau sukun.',38)],
 mindmap:MM('Bait 88',['Mad',['Bahasa: tambahan','Istilah: memanjangkan suara']],['Lawan','Qashr'])
});

B({n:89,judul:'Huruf mad',
 s1:'حُرُوفُهُ وَاوٌ وَيَا وَأَلِفُ',s2:'سَكَنَّ عَنْ جِنْسٍ كَفَا وَفِي وَفُو',
 terjemah:'Huruf-hurufnya: wau, ya\', dan alif, yang sukun setelah (harakat) sejenisnya, seperti «fā», «fī», dan «fū».',
 mufradat:[['سَكَنَّ','ketiganya sukun',''],['عَنْ جِنْسٍ','setelah harakat sejenis','fathah–alif, kasrah–ya\', dhammah–wau']],
 syarah:'Huruf mad ada **tiga**, dengan syarat **sukun** dan **didahului harakat yang sejenis**:\n- **Alif** setelah fathah: «fā».\n- **Ya\'** setelah kasrah: «fī».\n- **Wau** setelah dhammah: «fū».\n\nKetiganya terhimpun dalam ﴿نُوحِيهَا﴾.',
 contoh:[{ayat:'نُوحِيهَا إِلَيْكَ',hl:'نُوحِيهَا',surah:'QS. Hud: 49',ket:'Tiga huruf mad.'}],
 mindmap:MM('Bait 89',['Huruf mad',['ا ← fathah','ي ← kasrah','و ← dhammah']],['Contoh','فَا فِي فُو'])
});

B({n:90,judul:'Huruf lin',
 s1:'وَاللِّينُ مِنْهَا الْيَا وَوَاوٌ سَكَنَا',s2:'مِنْ بَعْدِ فَتْحٍ نَحْوُ كَيْفَ قَوْلُنَا',
 terjemah:'Dan (huruf) lin darinya adalah ya\' dan wau yang sukun setelah fathah, seperti «kaifa» dan «qaulunā».',
 mufradat:[['اللِّين','lunak',''],['كَيْفَ','bagaimana','ya\' lin'],['قَوْلُنَا','perkataan kami','wau lin']],
 syarah:'**Huruf lin**: **ya\'** dan **wau** sukun **setelah fathah**: ﴿كَيْفَ﴾، ﴿قَوْلُنَا﴾، ﴿خَوْفٍ﴾، ﴿الْبَيْتِ﴾.\n\nDisebut lin karena keluar dengan lunak tanpa kesulitan. Ketika washal, huruf lin tidak dipanjangkan. Ia dipanjangkan bila diwaqafkan pada huruf sesudahnya (mad lin \'aridh, bait 104–105).\n\nAlif tidak termasuk huruf lin karena sebelum alif selalu fathah, sehingga ia selalu huruf mad.',
 contoh:[{ayat:'لِإِيلَافِ قُرَيْشٍ',hl:'قُرَيْشٍ',surah:'QS. Quraisy: 1',ket:'Ya\' lin.'},{ayat:'وَآمَنَهُمْ مِنْ خَوْفٍ',hl:'خَوْفٍ',surah:'QS. Quraisy: 4',ket:'Wau lin.'}],
 nukilan:[WF('حرفا اللين: وهما الواو والياء الساكنتان المفتوح ما قبلهما مثل خوف... وبهذا يتضح أن الألف لا تكون إلا حرف مد','Dua huruf lin adalah wau dan ya\' sukun setelah fathah, seperti «khauf». Alif hanya bisa menjadi huruf mad, karena sebelumnya selalu fathah.',39)],
 mindmap:MM('Bait 90',['Lin',['ي sukun ← fathah','و sukun ← fathah']],['Contoh','كَيْفَ، قَوْلُنَا'])
});

B({n:91,judul:'Dua sebab mad',
 s1:'وَالْمَدُّ قُلْ أَسْبَابُهُ شَيْئَانِ',s2:'هَمْزٌ سُكُونٌ وَلَهُ قِسْمَانِ',
 terjemah:'Mad, katakanlah, sebab-sebabnya dua: hamzah dan sukun; dan ia memiliki dua bagian.',
 mufradat:[['أَسْبَابُهُ','sebab-sebabnya','sebab tambahan panjang'],['قِسْمَانِ','dua bagian','ashli dan far\'i']],
 syarah:'Sebab mad (yang menambah panjang dari dua harakat) ada **dua**:\n1. **Hamzah**: setelah huruf mad (muttashil, munfashil) atau sebelumnya (badal).\n2. **Sukun**: setelah huruf mad, ashli (lazim) atau \'aridh (waqaf).\n\nMad dibagi dua: **ashli** dan **far\'i** (bait 92).',
 contoh:[],
 mindmap:MM('Bait 91',['Sebab',['Hamzah','Sukun']],['Bagian',['Ashli','Far\'i']])
});

B({n:92,judul:'Mad ashli dan far\'i',
 s1:'أَصْلِيْ إِذَا الْمَدُّ خَلَا عَنِ السَّبَبْ',s2:'فَرْعِيْ إِذَا بِوَاحِدٍ مِنْهُ اصْطَحَبْ',
 terjemah:'(Mad itu) ashli bila mad itu kosong dari sebab; far\'i bila disertai salah satu (sebab)nya.',
 mufradat:[['أَصْلِيْ','asli','= thabi\'i'],['خَلَا عَنِ السَّبَبْ','kosong dari sebab',''],['اصْطَحَبْ','disertai','']],
 syarah:'- **Mad ashli** (thabi\'i): tidak ada hamzah atau sukun sesudahnya; panjangnya **dua harakat**. Huruf mad tidak bisa berdiri tanpanya.\n- **Mad far\'i**: disertai salah satu sebab (hamzah atau sukun), sehingga panjangnya bertambah.\n\nAl-Bayan al-Wafi menyebut sebab hamzah melahirkan **muttashil, munfashil, badal**; sebab sukun melahirkan **\'aridh** dan **lazim**.',
 contoh:[{ayat:'وَإِذَا قِيلَ لَهُمْ لَا تُفْسِدُوا',hl:'قِيلَ',surah:'QS. Al-Baqarah: 11',ket:'Mad ashli dua harakat.'}],
 nukilan:[WF('المد الأصلي أو المد الطبيعي: وهو ما لا تقوم ذات الحرف إلا به ولا يتوقف على سبب الهمزة أو السكون بعده ومقداره حركتان','Mad ashli (thabi\'i): mad yang tanpanya huruf tidak berdiri, tidak bergantung pada sebab hamzah atau sukun; panjangnya dua harakat.',39)],
 mindmap:MM('Bait 92',['Ashli',['Tanpa sebab','2 harakat']],['Far\'i',['Ada sebab',['Hamzah: muttashil, munfashil, badal','Sukun: \'aridh, lazim']]])
});

B({n:93,judul:'Shilah ha\' dhamir',
 s1:'وَهَاءُ مُضْمَرٍ وَشِبْهِهِ وُجِدَا',s2:'بَيْنَ مُحَرَّكَيْنِ وَصْلًا امْدُدَا',
 terjemah:'Ha\' dhamir dan yang menyerupainya, bila berada di antara dua huruf berharakat, panjangkanlah ketika washal.',
 mufradat:[['هَاءُ مُضْمَرٍ','ha\' dhamir','kata ganti tunggal laki-laki ketiga'],['شِبْهِهِ','yang menyerupainya','ha\' isyarah: هَذِهِ'],['بَيْنَ مُحَرَّكَيْنِ','di antara dua huruf berharakat','']],
 syarah:'**Ha\' kinayah** (ha\' dhamir tunggal laki-laki) dan yang serupa (ha\' pada ﴿هَذِهِ﴾) dibaca dengan **shilah** bila berada **di antara dua huruf berharakat**: ha\' berharakat dhammah disambung wau, berharakat kasrah disambung ya\'. Panjangnya dua harakat (**shilah shughra**).\n\nBila sesudahnya hamzah, menjadi **shilah kubra** dan dipanjangkan seperti munfashil (4–5): ﴿عِنْدَهُ إِلَّا﴾.\n\nKetika **waqaf**, ha\' dibaca sukun tanpa shilah.',
 contoh:[{ayat:'إِنَّهُ كَانَ بِعِبَادِهِ خَبِيرًا',hl:'إِنَّهُ كَانَ',surah:'QS. Al-Isra\': 30',ket:'Shilah shughra.'},{ayat:'مَنْ ذَا الَّذِي يَشْفَعُ عِنْدَهُ إِلَّا بِإِذْنِهِ',hl:'عِنْدَهُ إِلَّا',surah:'QS. Al-Baqarah: 255',ket:'Shilah kubra.'}],
 nukilan:[WF('هاء الضمير... إذا وقع بين متحركين يوصل في حال الضم بواو وفي حال الكسر بياء في اللفظ دون الخط ويجري في مثل هذا حكم المد الأصلي والفرعي','Ha\' dhamir di antara dua huruf berharakat disambung wau bila dhammah dan ya\' bila kasrah, dalam lafazh tetapi tidak dalam tulisan; padanya berlaku hukum mad ashli dan far\'i, seperti «‘indahū illā» dan «bi\'iżnihī ya‘lamu».',40)],
 mindmap:MM('Bait 93',['Shilah',['Di antara dua huruf hidup','Dhammah → wau','Kasrah → ya\'']],['Shughra: 2','Kubra: 4–5 (sebelum hamzah)'],['Waqaf','Sukun'])
});

B({n:94,judul:'Pengecualian shilah',
 s1:'لَكِنْ مَعًا أَرْجِهْ فَأَلْقِهْ سَكِّنْ',s2:'وَاقْصُرْ لَدَى يَرْضَهُ فَوْقَ الْمُؤْمِنْ',
 terjemah:'Akan tetapi, pada kedua «arjih» dan pada «fa-alqih», sukunkanlah; dan pendekkanlah pada «yarḍahu» di atas (surah) Al-Mu\'min.',
 mufradat:[['أَرْجِهْ','tangguhkanlah dia','Al-A\'raf: 111, Asy-Syu\'ara\': 36'],['فَأَلْقِهْ','lemparkanlah ia','An-Naml: 28'],['يَرْضَهُ','Dia meridhainya','Az-Zumar: 7, sebelum Al-Mu\'min/Ghafir']],
 syarah:'Pengecualian bagi Hafsh:\n- ﴿**أَرْجِهْ**﴾ (dua tempat) dan ﴿**فَأَلْقِهْ**﴾: ha\' dibaca **sukun**.\n- ﴿**يَرْضَهُ لَكُمْ**﴾ (Az-Zumar: 7): ha\' dhammah **tanpa shilah** (qashr), walaupun di antara dua huruf berharakat.\n\n«Fauqa al-Mu\'min» maksudnya surah sebelum Al-Mu\'min (Ghafir), yaitu Az-Zumar.',
 contoh:[{ayat:'قَالُوا أَرْجِهْ وَأَخَاهُ',hl:'أَرْجِهْ',surah:'QS. Al-A\'raf: 111',ket:'Ha\' sukun.'},{ayat:'وَإِنْ تَشْكُرُوا يَرْضَهُ لَكُمْ',hl:'يَرْضَهُ',surah:'QS. Az-Zumar: 7',ket:'Ha\' dhammah tanpa shilah.'}],
 mindmap:MM('Bait 94',['Sukun',['أَرْجِهْ ×2','فَأَلْقِهْ']],['Qashr','يَرْضَهُ (Az-Zumar)'])
});

B({n:95,judul:'Setelah sukun: tanpa shilah, kecuali فِيهِ مُهَانًا',
 s1:'وَتُقْصَرُ الْهَا عَقِبَ الْإِسْكَانِ',s2:'فِي غَيْرِ يَخْلُدْ فِيهِ فِي الْفُرْقَانِ',
 terjemah:'Ha\' dipendekkan setelah huruf sukun, kecuali pada «yakhlud fīhi» dalam (surah) Al-Furqan.',
 mufradat:[['عَقِبَ الْإِسْكَانِ','setelah sukun',''],['يَخْلُدْ فِيهِ','kekal di dalamnya','Al-Furqan: 69']],
 syarah:'Bila ha\' dhamir didahului huruf **sukun**, ha\' dibaca **pendek** (tanpa shilah): ﴿فِيهِ هُدًى﴾، ﴿مِنْهُ﴾، ﴿عَلَيْهِ﴾.\n\nPengecualian Hafsh: ﴿**وَيَخْلُدْ فِيهِ مُهَانًا**﴾ (Al-Furqan: 69). Ha\' dibaca **dengan shilah** (fīhī) walaupun sebelumnya ya\' sukun.',
 contoh:[{ayat:'وَيَخْلُدْ فِيهِ مُهَانًا',hl:'فِيهِ',surah:'QS. Al-Furqan: 69',ket:'Shilah: fīhī muhānā.'},{ayat:'ذَلِكَ الْكِتَابُ لَا رَيْبَ ۛ فِيهِ ۛ هُدًى',hl:'فِيهِ',surah:'QS. Al-Baqarah: 2',ket:'Tanpa shilah.'}],
 mindmap:MM('Bait 95',['Setelah sukun','Tanpa shilah'],['Kecuali','فِيهِ مُهَانًا (Al-Furqan)'])
});

BAB({id:'ahkammad',title:'Hukum-hukum Mad',ar:'بَابُ أَحْكَامِ الْمَدِّ',from:96,to:106,
 mindmap:MM('3 hukum mad',['Wajib','Muttashil: 4–5 (waqaf: hingga 6)'],['Ja\'iz',['Munfashil: 4–5','Badal: 2','\'Aridh: 2/4/6']],['Lazim','6 harakat'])});

B({n:96,judul:'Tiga hukum mad',
 s1:'لِلْمَدِّ أَحْكَامٌ ثَلَاثٌ وَاجِبُ',s2:'وَجَائِزٌ وَلَازِمٌ فَالْوَاجِبُ',
 terjemah:'Mad memiliki tiga hukum: wajib, ja\'iz, dan lazim. Adapun yang wajib...',
 mufradat:[['وَاجِبُ','wajib','muttashil'],['جَائِزٌ','boleh','munfashil, badal, \'aridh'],['لَازِمٌ','lazim','sebab sukun asli']],
 syarah:'Mad far\'i memiliki **tiga hukum**: **wajib**, **ja\'iz**, dan **lazim**. Bait ini sama dengan rumusan Tuhfatul Athfal.\n\nAl-Bayan al-Wafi mencatat bahwa bait-bait bab ini dalam riwayat mereka berbeda jumlah dan susunan dengan edisi Syaikh Sa\'id Samur; itulah salah satu alasan mereka mentahqiq ulang matan.',
 contoh:[],
 nukilan:[WF('أول ما نود التنبيه عليه في هذه الأبيات هو أنها مخالفة لما جاء في السلسبيل الشافي تحقيق الشيخ سعيد سمور... وقد كانت المخالفة في الكم والكيف','Pertama, bait-bait ini berbeda dengan as-Salsabil asy-Syafi tahqiq Syaikh Sa\'id Samur, baik jumlah maupun isinya; perbedaan seperti inilah pendorong kuat untuk mentahqiq ulang matan.',42)],
 mindmap:MM('Bait 96',['3 hukum',['Wajib','Ja\'iz','Lazim']])
});

B({n:97,judul:'Mad wajib muttashil',
 s1:'أَنْ تَأْتِيَ الْهَمْزَةُ بَعْدَ حَرْفِ مَدْ',s2:'فِي كِلْمَةٍ مُتَّصِلًا هَذَا يُعَدْ',
 terjemah:'(Yaitu) hamzah datang setelah huruf mad dalam satu kata; ini dihitung sebagai muttashil.',
 mufradat:[['فِي كِلْمَةٍ','dalam satu kata',''],['مُتَّصِلًا','bersambung','']],
 syarah:'**Mad wajib muttashil**: huruf mad diikuti **hamzah dalam satu kata**: ﴿جَاءَ﴾، ﴿السُّوءِ﴾، ﴿يُضِيءُ﴾.\n\nDisebut **wajib** karena semua qurra\' sepakat memanjangkannya lebih dari dua harakat; mereka hanya berbeda dalam kadarnya.',
 contoh:[{ayat:'إِذَا جَاءَ نَصْرُ اللَّهِ',hl:'جَاءَ',surah:'QS. An-Nashr: 1',ket:'Muttashil.'}],
 nukilan:[WF('المد الواجب: وهو ما اتفق القراء على مده واختلفوا في مقداره، وهو المد المتصل','Mad wajib: mad yang disepakati qurra\' untuk dipanjangkan, tetapi kadarnya diperselisihkan; itulah mad muttashil.',42)],
 mindmap:MM('Bait 97',['Muttashil',['Huruf mad + hamzah','Satu kata','Disepakati panjang']])
});

B({n:98,judul:'Kadar muttashil',
 s1:'وَامْدُدْهُ أَرْبَعًا وَخَمْسًا إِنْ تَصِلْ',s2:'وَخُذْهُمَا إِذَا وَقَفْتَ وَاسْتَطِلْ',
 terjemah:'Panjangkan ia empat atau lima (harakat) bila engkau washal; ambillah keduanya bila engkau waqaf, dan (boleh juga) memanjangkan (enam).',
 mufradat:[['إِنْ تَصِلْ','bila washal',''],['وَاسْتَطِلْ','dan panjangkanlah','enam harakat ketika waqaf']],
 syarah:'Bagi Hafsh thariq asy-Syathibiyyah:\n- **Washal**: **4** atau **5** harakat.\n- **Waqaf pada hamzahnya** (hamzah di ujung kata, seperti ﴿السَّمَاءِ﴾، ﴿سُوءٍ﴾): 4, 5, atau **6** («وَاسْتَطِلْ»), karena berkumpul sebab hamzah dan sukun \'aridh.\n\nAl-Bayan al-Wafi menilai enam harakat ketika waqaf boleh dan lebih kuat. Pilihan panjang muttashil harus selaras dengan munfashil: muttashil tidak boleh lebih pendek dari munfashil.',
 contoh:[{ayat:'وَالسَّمَاءِ ذَاتِ الْبُرُوجِ',hl:'السَّمَاءِ',surah:'QS. Al-Buruj: 1',ket:'Washal 4/5; waqaf 4/5/6.'}],
 nukilan:[WF('ومقداره أربع أو خمس حركات... وعند تطرف الهمزة تقرأ بالتسكين العارض فيجوز أن تزاد حركة فتمد ست حركات جوازاً وهو الأرجح','Panjang muttashil 4 atau 5 harakat; bila hamzahnya di ujung kata dan diwaqafkan dengan sukun \'aridh, boleh ditambah menjadi 6 harakat, dan itu yang lebih kuat menurut kedua pensyarah.',39)],
 mindmap:MM('Bait 98',['Washal','4 / 5'],['Waqaf pada hamzah','4 / 5 / 6'],['Syarat','Muttashil ≥ munfashil'])
});

B({n:99,judul:'Mad ja\'iz',
 s1:'وَجَائِزٌ مُنْفَصِلٌ وَبَدَلُ',s2:'وَعَارِضٌ لِلْوَقْفِ فَالْمُنْفَصِلُ',
 terjemah:'Yang ja\'iz: munfashil, badal, dan \'aridh karena waqaf. Adapun munfashil...',
 mufradat:[['مُنْفَصِلٌ','terpisah',''],['بَدَلُ','pengganti','hamzah sebelum mad'],['عَارِضٌ لِلْوَقْفِ','\'aridh karena waqaf','']],
 syarah:'**Mad ja\'iz** ada tiga: **munfashil**, **badal**, dan **\'aridh lissukun**. Disebut ja\'iz karena boleh dipendekkan menurut sebagian qurra\' atau dalam sebagian keadaan.\n\nNazhim memasukkan **badal** ke ja\'iz karena Warsy memanjangkannya 2/4/6; bagi Hafsh, badal hanya **dua** harakat.',
 contoh:[],
 mindmap:MM('Bait 99',['Ja\'iz',['Munfashil','Badal','\'Aridh lissukun']])
});

B({n:100,judul:'Definisi munfashil',
 s1:'أَنْ تَأْتِيَ الْهَمْزَةُ بَعْدَ الْمَدِّ',s2:'فِي كِلْمَتَيْنِ كَإِلَى أَشُدِّ',
 terjemah:'(Yaitu) hamzah datang setelah mad dalam dua kata, seperti «ilā asyuddi(hi)».',
 mufradat:[['فِي كِلْمَتَيْنِ','dalam dua kata','huruf mad di akhir kata pertama'],['إِلَى أَشُدِّ','kepada (masa) dewasa','contoh nazhim untuk huruf mad + hamzah di dua kata']],
 syarah:'**Munfashil**: huruf mad di **akhir kata pertama**, hamzah di **awal kata berikutnya**: ﴿يَا أَيُّهَا﴾، ﴿قُوا أَنْفُسَكُمْ﴾، ﴿فِي أَنْفُسِكُمْ﴾.\n\nTermasuk munfashil **hukmi**: mad pada huruf yang tertulis bersambung, seperti ya\' nida\' (﴿يَا أَيُّهَا﴾) dan ha\' tanbih (﴿هَؤُلَاءِ﴾), serta shilah kubra.\n\nBila waqaf pada kata pertama, munfashil hilang dan menjadi mad thabi\'i.',
 contoh:[{ayat:'قُوا أَنْفُسَكُمْ وَأَهْلِيكُمْ نَارًا',hl:'قُوا أَنْفُسَكُمْ',surah:'QS. At-Tahrim: 6',ket:'Munfashil hakiki.'},{ayat:'يَا أَيُّهَا النَّاسُ',hl:'يَا أَيُّهَا',surah:'QS. Al-Baqarah: 21',ket:'Munfashil hukmi.'}],
 mindmap:MM('Bait 100',['Munfashil',['Mad di akhir kata','Hamzah di awal kata berikut']],['Hukmi',['يَا أَيُّهَا','هَؤُلَاءِ']])
});

B({n:101,judul:'Kadar munfashil',
 s1:'وَجَازَ فِيهِ مِنْ طَرِيقِ الشَّاطِبِي',s2:'أَرْبَعَةٌ وَخَمْسَةٌ يَا صَاحِبِي',
 terjemah:'Dan boleh padanya, dari thariq asy-Syathibi, empat dan lima (harakat), wahai sahabatku.',
 mufradat:[['طَرِيقِ الشَّاطِبِي','thariq asy-Syathibiyyah','Hirz al-Amani'],['يَا صَاحِبِي','wahai sahabatku','']],
 syarah:'Bagi Hafsh thariq **asy-Syathibiyyah**, munfashil dibaca **4** atau **5** harakat.\n\nThariq ini disebut karena dari thariq **ath-Thayyibah** Hafsh juga punya wajah **qashr** (2 harakat) dan wajah lain. Bila membaca qashr munfashil, ada syarat-syarat tertentu yang dirangkum nazhim dalam **Risalah Qashr al-Munfashil** di akhir nazhm (bait 266–280).',
 contoh:[{ayat:'إِنَّا أَعْطَيْنَاكَ الْكَوْثَرَ',hl:'إِنَّا أَعْطَيْنَاكَ',surah:'QS. Al-Kautsar: 1',ket:'Munfashil 4/5.'}],
 nukilan:[WF('ويمد أربع حركات أو خمس عند حفص من طريق الشاطبية، وعند غيره يمد حركتين فقط أي بالقصر','Munfashil bagi Hafsh thariq asy-Syathibiyyah 4 atau 5 harakat; pada qira\'at/thariq lain ada yang membacanya qashr dua harakat.',40)],
 mindmap:MM('Bait 101',['Syathibiyyah','4 / 5'],['Thayyibah','Juga qashr 2 → Risalah'])
});

B({n:102,judul:'Mad badal',
 s1:'وَإِنْ يَكُنْ تَقَدُّمُ الْهَمْزِ عَلَى',s2:'مَدٍّ كَآمَنُوا فَسَمِّ بَدَلَا',
 terjemah:'Bila hamzah mendahului mad, seperti «āmanū», namailah badal.',
 mufradat:[['تَقَدُّمُ الْهَمْزِ','hamzah mendahului',''],['آمَنُوا','mereka beriman','asal أَأْمَنُوا']],
 syarah:'**Mad badal**: **hamzah mendahului huruf mad** dalam satu kata: ﴿آمَنُوا﴾، ﴿إِيمَانًا﴾، ﴿أُوتُوا﴾.\n\nDinamai **badal** karena huruf mad di situ **pengganti** hamzah sukun: asal ﴿آمَنُوا﴾ adalah «أَأْمَنُوا»; hamzah kedua diganti alif.\n\nYang tidak berasal dari dua hamzah, seperti ﴿رَءُوفٌ﴾ dan ﴿مُتَّكِئِينَ﴾, disebut **syibh badal** (serupa badal), hukumnya sama.',
 contoh:[{ayat:'إِنَّ الَّذِينَ آمَنُوا',hl:'آمَنُوا',surah:'QS. Al-Baqarah: 62',ket:'Badal: 2 harakat.'}],
 nukilan:[WF('مد البدل: وهو في الأصل همزتان الأولى متحركة والثانية ساكنة أبدلت الهمزة الثانية حرف مد... وهناك المد المسمى الشبيه بمد البدل ويأخذ الحكم نفسه','Mad badal asalnya dua hamzah, pertama berharakat dan kedua sukun; hamzah kedua diganti huruf mad. Ada juga syibh badal seperti «ra\'ūf» dan «ya\'ūsā», hukumnya sama: 2 harakat bagi Hafsh.',40)],
 mindmap:MM('Bait 102',['Badal',['Hamzah lalu mad','Asal: dua hamzah']],['Syibh badal','رَءُوف، يَئُوسًا'])
});

B({n:103,judul:'Hukum badal bagi Hafsh',
 s1:'وَاقْصُرْهُ إِنْ لَمْ يَأْتِ بَعْدَهُ سَبَبْ',s2:'وَإِنْ أَتَى فَاعْمَلْ بِذَلِكَ السَّبَبْ',
 terjemah:'Pendekkanlah ia bila tidak datang sebab sesudahnya; bila datang, beramallah dengan sebab itu.',
 mufradat:[['اقْصُرْهُ','pendekkanlah','2 harakat'],['سَبَبْ','sebab','hamzah atau sukun sesudahnya']],
 syarah:'Bagi Hafsh, badal dibaca **qashr** (2 harakat).\n\nBila setelah huruf mad itu ada **sebab lain**, yang dipakai sebab yang lebih kuat:\n- Ada **hamzah** sesudahnya: menjadi muttashil, seperti ﴿رِئَاءَ النَّاسِ﴾ → 4/5.\n- Ada **sukun \'aridh** (waqaf): menjadi \'aridh, seperti ﴿مُسْتَهْزِئُونَ﴾ ketika waqaf → 2/4/6.\n- Ada **sukun asli**: menjadi lazim, seperti ﴿آمِّينَ الْبَيْتَ﴾ → 6.',
 contoh:[{ayat:'رِئَاءَ النَّاسِ',hl:'رِئَاءَ',surah:'QS. Al-Baqarah: 264',ket:'Badal + muttashil → muttashil.'},{ayat:'وَلَا آمِّينَ الْبَيْتَ الْحَرَامَ',hl:'آمِّينَ',surah:'QS. Al-Ma\'idah: 2',ket:'Badal + sukun asli → lazim 6.'}],
 mindmap:MM('Bait 103',['Badal','2 harakat'],['Ada sebab lain',['Hamzah → muttashil','Waqaf → \'aridh','Sukun asli → lazim']])
});

B({n:104,judul:'Mad \'aridh lissukun dan lin',
 s1:'وَعَارِضٌ إِنْ جَاءَ بَعْدَ اللِّينِ',s2:'وَالْمَدِّ وَقْفًا عَارِضُ التَّسْكِينِ',
 terjemah:'Dan (mad) \'aridh bila datang setelah lin dan mad, ketika waqaf, sukun yang \'aridh.',
 mufradat:[['عَارِضُ التَّسْكِينِ','sukun yang muncul (karena waqaf)',''],['اللِّين','huruf lin','و ي setelah fathah']],
 syarah:'**Mad \'aridh lissukun**: huruf **mad** atau **lin** diikuti huruf yang disukunkan **karena waqaf**:\n- Setelah huruf mad: ﴿نَسْتَعِينُ﴾، ﴿الرَّحِيمِ﴾، ﴿الْعَالَمِينَ﴾.\n- Setelah huruf lin (**mad lin \'aridh**): ﴿خَوْفٍ﴾، ﴿الْبَيْتِ﴾، ﴿قُرَيْشٍ﴾.\n\nKetika washal, sukun \'aridh hilang; mad kembali thabi\'i, dan lin tidak dipanjangkan.',
 contoh:[{ayat:'مَالِكِ يَوْمِ الدِّينِ',hl:'الدِّينِ',surah:'QS. Al-Fatihah: 4',ket:'\'Aridh lissukun.'},{ayat:'فَلْيَعْبُدُوا رَبَّ هَذَا الْبَيْتِ',hl:'الْبَيْتِ',surah:'QS. Quraisy: 3',ket:'Lin \'aridh.'}],
 mindmap:MM('Bait 104',['\'Aridh',['Mad + sukun waqaf','Lin + sukun waqaf']],['Washal','Kembali thabi\'i / tanpa mad'])
});

B({n:105,judul:'Tiga wajah \'aridh',
 s1:'كَنَحْوِ مِنْ خَوْفٍ وَمِنْ سَبِيلِ',s2:'بِالْقَصْرِ قِفْ وَالْوَسْطِ وَالتَّطْوِيلِ',
 terjemah:'Seperti «min khauf» dan «min sabīl»: berhentilah dengan qashr, tawassuth, dan thul.',
 mufradat:[['الْقَصْر','pendek','2 harakat'],['الْوَسْط','sedang','4 harakat'],['التَّطْوِيل','panjang','6 harakat']],
 syarah:'Contoh: ﴿مِنْ خَوْفٍ﴾ (lin) dan ﴿سَبِيلٍ﴾ (mad). Keduanya boleh dibaca **tiga wajah** ketika waqaf: **qashr 2**, **tawassuth 4**, **thul 6**.\n\nAl-Bayan al-Wafi menilai pada \'aridh (huruf mad) **thul 6** lebih utama, dan pada lin **tawassuth 4** lebih utama. Itu pilihan kedua pensyarah; ketiga wajah sama-sama sah.\n\nBila waqaf dengan **raum**, hanya **qashr** yang boleh (bait 176).',
 contoh:[{ayat:'وَآمَنَهُمْ مِنْ خَوْفٍ',hl:'خَوْفٍ',surah:'QS. Quraisy: 4',ket:'Lin: 2/4/6.'},{ayat:'إِيَّاكَ نَعْبُدُ وَإِيَّاكَ نَسْتَعِينُ',hl:'نَسْتَعِينُ',surah:'QS. Al-Fatihah: 5',ket:'\'Aridh: 2/4/6.'}],
 nukilan:[WF('ويمد بمقدار حركتين أو أربع حركات أو ست حركات، والأرجح عند حفص أن يمد ست حركات','Mad \'aridh dibaca 2, 4, atau 6 harakat; menurut kedua pensyarah yang lebih kuat bagi Hafsh adalah 6.',40),WF('مد اللين... بمقدار حركتين أو أربع أو ست حركات، وعند حفص الأولى بمقدار أربع حركات','Mad lin \'aridh 2, 4, atau 6; menurut keduanya yang lebih utama bagi Hafsh adalah 4.',40)],
 mindmap:MM('Bait 105',['3 wajah',['Qashr 2','Tawassuth 4','Thul 6']],['Raum','Qashr saja']),
 syaikh:SYS([{t:'Konsisten dalam satu majelis',k:'Ditanya apakah boleh berganti-ganti panjang mad \'aridh dalam satu tilawah, Syaikh menjawab: **tidak boleh** secara ada\'. Beliau berdalil dengan kaidah Ibnul Jazari: «وَاللَّفْظُ فِي نَظِيرِهِ كَمِثْلِهِ». Bila memulai dengan 4 harakat, semua \'aridh sesudahnya dalam bacaan itu juga 4.'}])
});

B({n:106,judul:'Mad lazim',
 s1:'وَلَازِمٌ إِنْ جَاءَ بَعْدَ حَرْفِ مَدْ',s2:'سُكُونٌ اصْلِيٌّ وَبِالطُّولِ يُمَدْ',
 terjemah:'Dan (mad) lazim bila datang setelah huruf mad sukun asli; ia dipanjangkan dengan thul.',
 mufradat:[['سُكُونٌ اصْلِيٌّ','sukun asli','tetap washal dan waqaf'],['بِالطُّولِ','dengan panjang','6 harakat']],
 syarah:'**Mad lazim**: huruf mad diikuti **sukun asli**, yang tetap ada ketika washal maupun waqaf. Panjangnya **6 harakat** menurut semua qurra\' (lazim = selalu).\n\nContoh: ﴿الضَّالِّينَ﴾، ﴿الْحَاقَّةُ﴾، ﴿آلْآنَ﴾، dan huruf-huruf fawatih seperti ﴿ق﴾، ﴿ن﴾.',
 contoh:[{ayat:'الْحَاقَّةُ',hl:'الْحَاقَّةُ',surah:'QS. Al-Haqqah: 1',ket:'Lazim kalimi mutsaqqal.'}],
 nukilan:[WF('المد اللازم... ويأتي إذا جاء بعد حرف المد حرف ساكن سكوناً أصلياً وصلاً ووقفاً','Mad lazim: setelah huruf mad ada huruf sukun asli yang tetap ketika washal dan waqaf, seperti «waladh-dhāllīn», «al-ḥāqqah», «atuḥājjūnnī».',43)],
 mindmap:MM('Bait 106',['Lazim',['Huruf mad + sukun asli','Washal & waqaf','6 harakat'],'الضَّالِّينَ'])
});

BAB({id:'madlazim',title:'Pembagian Mad Lazim',ar:'بَابُ أَقْسَامِ الْمَدِّ اللَّازِمِ',from:107,to:112,
 mindmap:MM('Mad lazim',['Kalimi',['Mutsaqqal: الضَّالِّين','Mukhaffaf: آلْآنَ']],['Harfi',['Mutsaqqal: لَامّ في الم','Mukhaffaf: ق، ن، ص']],['Mad farq',['آللَّهُ','آلْآنَ','آلذَّكَرَيْنِ'],'Ibdal 6 / tashil'])});

B({n:107,judul:'Empat bagian mad lazim',
 s1:'وَلَازِمُ الْمَدِّ لَهُ أَقْسَامُ',s2:'أَرْبَعَةٌ بَيَّنَهَا الْكَلَامُ',
 terjemah:'Mad lazim memiliki bagian-bagian, empat, yang dijelaskan oleh perkataan (berikut).',
 mufradat:[['أَقْسَامُ','bagian-bagian',''],['بَيَّنَهَا الْكَلَامُ','dijelaskan pembicaraan','bait-bait berikut']],
 syarah:'Mad lazim dibagi **empat**: kalimi mutsaqqal, kalimi mukhaffaf, harfi mutsaqqal, harfi mukhaffaf. Rinciannya di bait-bait berikut.\n\nAl-Bayan al-Wafi mencatat: riwayat mereka untuk bab ini enam bait, sedangkan edisi Syaikh Samur lima bait dengan lafazh berbeda, tetapi isinya berdekatan.',
 contoh:[],
 nukilan:[WF('والمخالفة ذلك في العدد فهنا ست أبيات وهناك خمسة، والألفاظ هنا غير الألفاظ هناك، ولكن المضمون في النسختين متقارب','Perbedaannya pada jumlah: di sini enam bait, di edisi Samur lima; lafazhnya berbeda, tetapi isi kedua naskah berdekatan.',44)],
 mindmap:MM('Bait 107',['4 bagian',['Kalimi mutsaqqal','Kalimi mukhaffaf','Harfi mutsaqqal','Harfi mukhaffaf']])
});

B({n:108,judul:'Kalimi dan harfi; mutsaqqal dan mukhaffaf',
 s1:'كِلْمِيْ وَحَرْفِيْ وَكُلٌّ مِنْهُمَا',s2:'مُثَقَّلٌ مُخَفَّفٌ قَدْ عُلِمَا',
 terjemah:'Kalimi dan harfi; dan masing-masing dari keduanya mutsaqqal dan mukhaffaf, sebagaimana diketahui.',
 mufradat:[['كِلْمِيْ','kalimi','dalam kata'],['حَرْفِيْ','harfi','dalam huruf fawatih'],['مُثَقَّلٌ','berat','sukunnya diidghamkan'],['مُخَفَّفٌ','ringan','sukunnya tidak diidghamkan']],
 syarah:'Dua kategori dikalikan dua:\n- Tempat: **kalimi** (dalam kata biasa) atau **harfi** (dalam huruf fawatih as-suwar).\n- Jenis sukun: **mutsaqqal** (sukun diidghamkan, bertasydid) atau **mukhaffaf** (sukun tidak diidghamkan).',
 contoh:[],
 mindmap:MM('Bait 108',['Kalimi / Harfi'],['× Mutsaqqal / Mukhaffaf'],'= 4')
});

B({n:109,judul:'Definisi harfi dan kalimi',
 s1:'حَرْفِيْ إِنِ السُّكُونُ جَاءَ بَعْدَ مَدْ',s2:'فِي الْحَرْفِ كِلْمِيْ إِنْ بِكِلْمَةٍ وُجِدْ',
 terjemah:'(Disebut) harfi bila sukun datang setelah mad dalam huruf (fawatih); kalimi bila didapati dalam kata.',
 mufradat:[['فِي الْحَرْفِ','dalam huruf','huruf muqaththa\'ah'],['بِكِلْمَةٍ','dalam kata','']],
 syarah:'- **Harfi**: mad dan sukun ada pada **ejaan huruf fawatih**, misalnya «لَامْ» dan «مِيمْ» dalam ﴿الم﴾.\n- **Kalimi**: mad dan sukun ada dalam **kata biasa**, misalnya ﴿الضَّالِّينَ﴾ dan ﴿آلْآنَ﴾.',
 contoh:[{ayat:'الم',hl:'الم',surah:'QS. Al-Baqarah: 1',ket:'Harfi: «lām», «mīm».'}],
 mindmap:MM('Bait 109',['Harfi','Pada huruf fawatih'],['Kalimi','Pada kata'])
});

B({n:110,judul:'Definisi mutsaqqal dan mukhaffaf',
 s1:'مُثَقَّلٌ إِنِ السُّكُونُ أُدْغِمَا',s2:'مُخَفَّفٌ إِنْ كَانَ لَيْسَ مُدْغَمَا',
 terjemah:'Mutsaqqal bila sukunnya diidghamkan; mukhaffaf bila tidak diidghamkan.',
 mufradat:[['أُدْغِمَا','diidghamkan','tampak sebagai tasydid'],['لَيْسَ مُدْغَمَا','tidak diidghamkan','']],
 syarah:'Empat bagian beserta contohnya:\n1. **Kalimi mutsaqqal**: ﴿الضَّالِّينَ﴾، ﴿الْحَاقَّةُ﴾، ﴿أَتُحَاجُّونِّي﴾.\n2. **Kalimi mukhaffaf**: hanya ﴿**آلْآنَ**﴾ di dua tempat dalam Surah Yunus (51, 91).\n3. **Harfi mutsaqqal**: «لَامْ» dalam ﴿الم﴾ (lam-mīm), «سِينْ» dalam ﴿طسم﴾ (sīm-mīm).\n4. **Harfi mukhaffaf**: «مِيمْ» dalam ﴿الم﴾، ﴿ق﴾، ﴿ن﴾، ﴿ص﴾.\n\nSemuanya **6 harakat**.',
 contoh:[{ayat:'آلْآنَ وَقَدْ كُنْتُمْ بِهِ تَسْتَعْجِلُونَ',hl:'آلْآنَ',surah:'QS. Yunus: 51',ket:'Kalimi mukhaffaf.'},{ayat:'طسم',hl:'طسم',surah:'QS. Asy-Syu\'ara\': 1',ket:'«Sīn» harfi mutsaqqal; «mīm» harfi mukhaffaf.'}],
 nukilan:[WF('مد لازم حرفي مثقل... ويأتي في اللام والسين إذا أتت بعدهما ميم... مثل «الم» ألف لام ميم وتقرأ ألف لا مّيم','Harfi mutsaqqal terjadi pada lam dan sin bila setelahnya mim, seperti «alif lām mīm» yang dibaca «alif lām-mīm».',45)],
 mindmap:MM('Bait 110',['Kalimi mutsaqqal','الضَّالِّين'],['Kalimi mukhaffaf','آلْآنَ (Yunus)'],['Harfi mutsaqqal','لَامّ في الم'],['Harfi mukhaffaf','ق، ن، مِيم']),
 syaikh:SYS([{t:'Empat macam mad lazim',k:'Syaikh mencontohkan: kalimi mutsaqqal الضَّالِّينَ; kalimi mukhaffaf hanya آلْآنَ di dua tempat Surah Yunus; harfi mutsaqqal seperti lam pada الم; harfi mukhaffaf seperti mim pada الم, juga ص dan ق.'}])
});

B({n:111,judul:'Huruf lazim harfi: كَمْ عَسَلْ نَقَصْ',
 s1:'وَاللَّازِمُ الْحَرْفِيُّ «كَمْ عَسَلْ نَقَصْ»',s2:'وَكُلُّهَا بِأَوَّلِ السُّوَرْ تُخَصْ',
 terjemah:'Lazim harfi (hurufnya) «kam ‘asal naqaṣ», dan semuanya khusus di awal surah.',
 mufradat:[['كَمْ عَسَلْ نَقَصْ','betapa banyak madu yang berkurang','ك م ع س ل ن ق ص'],['تُخَصْ','dikhususkan','']],
 syarah:'Huruf yang dibaca mad lazim harfi: **ك م ع س ل ن ق ص** (delapan), terhimpun dalam «**كَمْ عَسَلْ نَقَصْ**». Ejaannya tiga huruf dengan huruf mad di tengah, seperti «kāf», «mīm», «nūn». Semuanya hanya ada di **awal surah**.\n\nHuruf **ع** (﴿كهيعص﴾، ﴿حم ۝ عسق﴾) boleh **4** atau **6**, karena tengahnya ya\' lin, bukan huruf mad (bait 114).',
 contoh:[{ayat:'كهيعص',hl:'كهيعص',surah:'QS. Maryam: 1',ket:'كَافْ (6), عَيْنْ (4/6), صَادْ (6).'}],
 mindmap:MM('Bait 111',['8 huruf',['ك م ع س','ل ن ق ص']],['Awal surah saja'],['ع','4 / 6'])
});

B({n:112,judul:'Mad farq: آللَّهُ، آلْآنَ، آلذَّكَرَيْنِ',
 s1:'اللَّهُ الْآنَ وَءَالذَّكَرَيْنِ',s2:'أَبْدِلْ وَسَهِّلْ فَاعْرِفِ الْوَجْهَيْنِ',
 terjemah:'(Pada) «Āllāhu», «Āl\'āna», dan «Āż-żakarain»: ibdal-lah dan tashil-lah; ketahuilah dua wajah itu.',
 mufradat:[['أَبْدِلْ','gantilah','hamzah washal → alif mad 6'],['سَهِّلْ','tashil-lah','antara hamzah dan alif, tanpa mad']],
 syarah:'Pada tiga kata, **hamzah istifham** masuk pada kata yang diawali **hamzah washal** (al):\n- ﴿آللَّهُ أَذِنَ لَكُمْ﴾ (Yunus: 59), ﴿آللَّهُ خَيْرٌ﴾ (An-Naml: 59).\n- ﴿آلْآنَ﴾ (Yunus: 51, 91).\n- ﴿آلذَّكَرَيْنِ﴾ (Al-An\'am: 143, 144).\n\nHamzah washal tidak dibuang agar istifham tidak tertukar dengan kalimat berita. Ada dua wajah:\n1. **Ibdal**: hamzah washal diganti alif dan dipanjangkan **6** (**mad farq**, karena membedakan istifham dan khabar). Wajah ini **didahulukan**.\n2. **Tashil**: hamzah washal diucapkan antara hamzah dan alif, tanpa mad.',
 contoh:[{ayat:'قُلْ آللَّهُ أَذِنَ لَكُمْ',hl:'آللَّهُ',surah:'QS. Yunus: 59',ket:'Ibdal 6 atau tashil.'},{ayat:'قُلْ آلذَّكَرَيْنِ حَرَّمَ',hl:'آلذَّكَرَيْنِ',surah:'QS. Al-An\'am: 143',ket:'Mad farq.'}],
 nukilan:[WF('الإبدال مع المد... فتقرأ بالمد «آلله» «آلذكرين» «آلآن» ويسمى مد الفرق لأنه يفرق به بين همزة الاستفهام وهمزة الخبر، والوجه الثاني بتسهيل الهمزة مع القصر','Wajah ibdal dengan mad enam harakat dinamai mad farq karena membedakan istifham dari khabar; wajah kedua adalah tashil hamzah tanpa mad.',45)],
 mindmap:MM('Bait 112',['3 kata',['آللَّهُ ×2','آلْآنَ ×2','آلذَّكَرَيْنِ ×2']],['Wajah',['Ibdal + 6 (mad farq)','Tashil tanpa mad']]),
 syaikh:SYS([{t:'Wajah yang didahulukan',k:'Syaikh menjelaskan dua wajah sah bagi Hafsh: (1) **ibdal ma\'ath-thul**, mengganti hamzah washal dengan alif dan memanjangkan 6 harakat, yang didahulukan dalam ada\'; (2) **tashil** tanpa mad.'}])
});

BAB({id:'fawatih',title:'Huruf Fawatihus Suwar',ar:'فَصْلٌ فِي أَحْرُفِ فَوَاتِحِ السُّوَرِ',from:113,to:116,
 mindmap:MM('14 huruf fawatih',['Lazim 6',['كَمْ عَسَلْ نَقَصْ','ع: 4/6']],['Thabi\'i harfi 2','حَيٌّ طَهُرَ'],['Tanpa mad','أَلِف'])});

B({n:113,judul:'Empat belas huruf fawatih',
 s1:'جُمْلَةُ أَحْرُفِ فَوَاتِحِ السُّوَرْ',s2:'«صِلْهُ سُحَيْرًا مَنْ قَطَعْكَ» أَرْبَعَ عَشَرْ',
 terjemah:'Jumlah huruf pembuka surah (terhimpun dalam) «ṣilhu suḥairan man qaṭa‘ak», empat belas.',
 mufradat:[['فَوَاتِحِ السُّوَرْ','pembuka surah','huruf muqaththa\'ah'],['صِلْهُ سُحَيْرًا مَنْ قَطَعَكَ','sambunglah ia di waktu sahur, orang yang memutusmu','ص ل هـ س ح ي ر ا م ن ق ط ع ك']],
 syarah:'Huruf **fawatih as-suwar** berjumlah **14**, terhimpun dalam «**صِلْهُ سُحَيْرًا مَنْ قَطَعَكَ**»: ص ل هـ س ح ي ر ا م ن ق ط ع ك. Jumlah ini separuh dari huruf hijaiyyah (28).\n\nHuruf-huruf ini dibaca dengan **nama hurufnya**, bukan bunyinya. Maknanya hanya Allah yang mengetahui; salah satu hikmahnya menantang orang Arab dengan huruf-huruf yang mereka gunakan sendiri.',
 contoh:[],
 nukilan:[WF('أما حروف فواتح السور فهي الحروف المقطعة التي افتتحت بها سور القرآن الكريم والتي لا يعلم حقيقة معناها إلا الله، وجيء بها من أجل إظهار عجز العرب عن الإتيان بمثل القرآن','Huruf fawatih adalah huruf muqaththa\'ah pembuka surah; hakikat maknanya hanya Allah yang mengetahui. Ia didatangkan untuk menampakkan ketidakmampuan orang Arab membuat yang serupa Al-Qur\'an, padahal tersusun dari huruf-huruf bahasa mereka.',46),WF('هناك فرق بين ما روى الشيخ سعيد سمور وبين ما روينا في هذا الباب من حيث المحتوى وعدد الأبيات، فعدد الأبيات عند الشيخ سمور خمسة أبيات وعلى حسب ما روينا أربعة أبيات','Untuk bab ini ada perbedaan antara riwayat Syaikh Sa\'id Samur dan riwayat al-Bayan al-Wafi dalam isi dan jumlah: Samur lima bait, al-Wafi empat bait.',46)],
 mindmap:MM('Bait 113',['14 huruf','صِلْهُ سُحَيْرًا مَنْ قَطَعَكَ'],['Dibaca nama hurufnya'])
});

B({n:114,judul:'Thul pada كَمْ عَسَلْ نَقَصْ; ع dua wajah',
 s1:'فَمُدَّ «كَمْ عَسَلْ نَقَصْ» طَوِيلَا',s2:'وَخُذْ بِعَيْنِ الْوَسْطَ وَالتَّطْوِيلَا',
 terjemah:'Panjangkan «kam ‘asal naqaṣ» dengan panjang; dan pada ‘ain ambillah tawassuth dan thul.',
 mufradat:[['طَوِيلَا','panjang','6 harakat'],['بِعَيْنِ','pada huruf ‘ain',''],['الْوَسْطَ','tawassuth','4 harakat']],
 syarah:'Delapan huruf «**كَمْ عَسَلْ نَقَصْ**» dibaca **6 harakat** (lazim harfi).\n\nKhusus **ع** dalam ﴿كهيعص﴾ (Maryam) dan ﴿عسق﴾ (Asy-Syura): **4** atau **6**, karena di tengahnya **ya\' lin**, bukan huruf mad. Thul (6) lebih masyhur.\n\nFaidah tambahan dari al-Bayan al-Wafi: «mīm» dalam ﴿الم ۝ اللَّهُ﴾ (awal Ali \'Imran) bila **disambung** ke lafzhul jalalah, mim difathah karena bertemu dua sukun, dan boleh dipanjangkan **6** (melihat asal sukun) atau **2** (melihat harakat \'aridh).',
 contoh:[{ayat:'حم ۝ عسق',hl:'عسق',surah:'QS. Asy-Syura: 1–2',ket:'ع: 4/6.'},{ayat:'الم ۝ اللَّهُ لَا إِلَهَ إِلَّا هُوَ',hl:'الم ۝ اللَّهُ',surah:'QS. Ali \'Imran: 1–2',ket:'Washal: mim difathah, 6 atau 2.'}],
 nukilan:[WF('العين في أول سورة مريم والشورى وللقراء فيها وجهان: الأول التوسط أربع حركات والثاني الإشباع ست حركات، وقد خالفت أخواتها بأن كانت حرفاً ثلاثياً وسطها حرف لين','‘Ain di awal Maryam dan Asy-Syura punya dua wajah: tawassuth 4 dan isyba\' 6; ia berbeda dari saudara-saudaranya karena tengahnya huruf lin.',46),WF('الميم في «الم» في أول سورة آل عمران... مد الميم بمقدار ست حركات مع الوصل بما بعدها مع فتح الميم... قصر الميم بمقدار حركتين مع الوصل','Mim pada «alif lām mīm» awal Ali \'Imran ketika disambung: difathah, dengan mad 6 harakat atau qashr 2 harakat.',47)],
 mindmap:MM('Bait 114',['كَمْ عَسَلْ نَقَصْ','6 harakat'],['ع (Maryam, Asy-Syura)','4 / 6'],['الم اللَّهُ (washal)','Mim fathah: 6 / 2'])
});

B({n:115,judul:'Qashr pada حَيٌّ طَهُرَ',
 s1:'وَاقْصُرْ بِـ«رَهْطٍ حَيٍّ» كُلَّ حَرْفِ',s2:'وَسَمِّهِ مَدًّا طَبِيعِيْ حَرْفِيْ',
 terjemah:'Pendekkanlah dengan (huruf) «rahṭin ḥayy» setiap hurufnya, dan namailah mad thabi\'i harfi.',
 mufradat:[['رَهْطٍ حَيٍّ','kelompok yang hidup','ر هـ ط ح ي'],['طَبِيعِيْ حَرْفِيْ','thabi\'i harfi','2 harakat']],
 syarah:'Lima huruf «**رَهْطٍ حَيٍّ**» (sama dengan rumusan masyhur «**حَيٌّ طَهُرَ**»): **ر هـ ط ح ي**. Ejaannya dua huruf: «rā», «hā», «ṭā», «ḥā», «yā». Dibaca **2 harakat** dan dinamai **mad thabi\'i harfi**.\n\nContoh: ﴿طه﴾ (ṭā-hā), ﴿يس﴾ (yā-sīn), ﴿حم﴾ (ḥā-mīm), ﴿الر﴾ (alif-lām-rā).',
 contoh:[{ayat:'طه',hl:'طه',surah:'QS. Thaha: 1',ket:'Ṭā-hā: masing-masing 2 harakat.'}],
 mindmap:MM('Bait 115',['رَهْطٍ حَيٍّ = حَيٌّ طَهُرَ',['ر هـ ط ح ي']],['Thabi\'i harfi','2 harakat'])
});

B({n:116,judul:'Alif: tanpa mad',
 s1:'وَسَمِّ حَرْفَ أَلِفٍ فِي الْعَدِّ',s2:'حَرْفًا ثُلَاثِيًّا بِغَيْرِ مَدِّ',
 terjemah:'Namailah huruf alif dalam hitungan: huruf tiga (huruf) tanpa mad.',
 mufradat:[['ثُلَاثِيًّا','tiga huruf','ا ل ف'],['بِغَيْرِ مَدِّ','tanpa mad','tengahnya lam, bukan huruf mad']],
 syarah:'Huruf **alif** (أَلِفْ) dalam fawatih tersusun dari **tiga huruf** (ا ل ف), tetapi **tengahnya bukan huruf mad**, sehingga **tidak ada mad sama sekali**: ﴿الم﴾ dibaca "alif lām mīm", alif tanpa mad.\n\nRingkasnya, 14 huruf fawatih terbagi tiga: 8 lazim (6 harakat, ع boleh 4), 5 thabi\'i (2 harakat), dan alif tanpa mad.',
 contoh:[{ayat:'المر',hl:'المر',surah:'QS. Ar-Ra\'d: 1',ket:'Alif tanpa mad; lām-mīm 6; rā 2.'}],
 mindmap:MM('Bait 116',['أَلِف',['3 huruf','Tengah bukan mad','Tanpa mad']],['Ringkasan',['8: lazim','5: thabi\'i','1: tanpa mad']]),
 syaikh:SYS([{t:'Tiga kelompok huruf fawatih',k:'Syaikh meringkas: delapan huruf «كَمْ عَسَلْ نَقَصْ» mad lazim 6 harakat (ع boleh 4 atau 6 karena lin); lima huruf «حَيٌّ طَهُرَ» thabi\'i 2 harakat; dan alif tanpa mad sama sekali.'}])
});

BAB({id:'waqf',title:'Waqf: Sukun, Raum & Isymam',ar:'بَابُ أَنْوَاعِ الْعَارِضِ لِلْوَقْفِ',from:117,to:124,
 mindmap:MM('Waqaf pada akhir kata',['3 jenis',['Muttashil berujung hamzah','\'Aridh (mad/lin)','Tanpa mad']],['Cara',['Sukun murni','Isymam: dhammah','Raum: dhammah & kasrah']],['5 tempat terlarang',['Fathah / nashb','Mim jamak','Harakat \'aridh','Ha\' ta\'nits','Sukun asli']],['Khilaf','Ha\' dhamir'])});

B({n:117,judul:'Tiga jenis kata yang diwaqafkan',
 s1:'وَالْوَقْفُ مَدٌّ عَارِضٌ لَهُ وَمَدْ',s2:'مُتَّصِلٌ وَعَارِضٌ مِنْ غَيْرِ مَدْ',
 terjemah:'Waqaf: (ada) mad yang \'aridh karenanya, mad muttashil, dan \'aridh tanpa mad.',
 mufradat:[['مَدٌّ عَارِضٌ لَهُ','mad \'aridh karena waqaf',''],['مُتَّصِلٌ','muttashil','hamzahnya di ujung'],['مِنْ غَيْرِ مَدْ','tanpa mad','huruf sahih']],
 syarah:'Kata yang diwaqafkan terbagi tiga, sebagaimana dijelaskan al-Bayan al-Wafi:\n1. **Muttashil** yang hamzahnya di **ujung**: ﴿يَشَاءُ﴾، ﴿السُّفَهَاءُ﴾ → 4/5/6.\n2. **Mad \'aridh** (huruf mad/lin sebelum huruf terakhir): ﴿الرَّحِيمِ﴾، ﴿الدِّينِ﴾ → 2/4/6.\n3. **Sukun \'aridh tanpa mad**: huruf sahih sebelum huruf terakhir, seperti ﴿الطَّارِقِ﴾، ﴿الثَّاقِبُ﴾.\n\nKetiganya bisa diwaqafkan dengan sukun murni, raum, atau isymam sesuai syaratnya (bait berikut).',
 contoh:[{ayat:'وَالسَّمَاءِ وَالطَّارِقِ',hl:'الطَّارِقِ',surah:'QS. Ath-Thariq: 1',ket:'\'Aridh tanpa mad.'}],
 nukilan:[WF('النوع الأول: مد متصل عارض للسكون وهو المد الواجب المتصل المتطرف الهمز الموقوف عليه... النوع الثاني: مد عارض للسكون... النوع الثالث: عارض للسكون من غير مد','Jenis pertama: muttashil yang hamzahnya di ujung lalu diwaqafkan; kedua: mad \'aridh lissukun; ketiga: sukun \'aridh tanpa mad, seperti «aṭ-ṭāriq» dan «aṡ-ṡāqib».',48)],
 mindmap:MM('Bait 117',['Muttashil ujung','4/5/6'],['Mad \'aridh','2/4/6'],['Tanpa mad','Huruf sahih'])
});

B({n:118,judul:'Sukun, isymam, raum',
 s1:'فَقِفْ عَلَيْهَا بِالسُّكُونِ كَيْفَ مَرْ',s2:'وَاشْمِمْ بِهَا رَفْعًا وَرُمْ رَفْعًا وَجَرْ',
 terjemah:'Berhentilah padanya dengan sukun bagaimanapun (harakatnya); isymamkanlah pada yang marfu\', dan raum-lah pada yang marfu\' dan majrur.',
 mufradat:[['كَيْفَ مَرْ','bagaimanapun','semua harakat'],['اشْمِمْ','isymamkanlah',''],['رُمْ','raum-lah','']],
 syarah:'Cara waqaf pada akhir kata berharakat:\n1. **Sukun murni**: untuk semua harakat.\n2. **Isymam**: hanya pada **dhammah** (rafa\' atau bina\' dhammah).\n3. **Raum**: pada **dhammah** dan **kasrah**.\n\nPada **fathah** hanya sukun. Tanwin fathah diganti alif ketika waqaf.',
 contoh:[{ayat:'نَسْتَعِينُ',hl:'نَسْتَعِينُ',surah:'QS. Al-Fatihah: 5',ket:'Dhammah: sukun / isymam / raum.'},{ayat:'الرَّحِيمِ',hl:'الرَّحِيمِ',surah:'QS. Al-Fatihah: 3',ket:'Kasrah: sukun / raum.'},{ayat:'الْعَالَمِينَ',hl:'الْعَالَمِينَ',surah:'QS. Al-Fatihah: 2',ket:'Fathah: sukun saja.'}],
 nukilan:[WF('الوقف على الأنواع الثلاثة بالإشمام... ويجوز في الرفع فقط دون النصب والجر... الوقف بالروم... ويجوز في الرفع والجر','Isymam hanya pada yang rafa\', bukan nashb dan jar; raum pada rafa\' dan jar.',49)],
 mindmap:MM('Bait 118',['Sukun','Semua'],['Isymam','Dhammah'],['Raum','Dhammah + kasrah'],['Fathah','Sukun saja'])
});

B({n:119,judul:'Raum hanya pada wajah yang boleh ketika washal',
 s1:'وَلَا تُجِزْ رَوْمًا بِوَجْهٍ إِلَّا',s2:'إِنْ كَانَ هَذَا الْوَجْهُ جَازَ وَصْلَا',
 terjemah:'Jangan membolehkan raum pada suatu wajah, kecuali bila wajah itu boleh ketika washal.',
 mufradat:[['لَا تُجِزْ','jangan membolehkan',''],['جَازَ وَصْلَا','boleh ketika washal','']],
 syarah:'Raum memperlakukan waqaf **seperti washal**, karena sebagian harakat masih diucapkan. Maka raum hanya boleh dengan **panjang mad yang boleh ketika washal**:\n- Mad \'aridh: ketika washal hanya 2 harakat, maka dengan raum hanya **qashr**.\n- Muttashil ujung: ketika washal 4/5, maka dengan raum hanya **4/5**, tidak **6** (enam hanya boleh ketika waqaf dengan sukun).',
 contoh:[{ayat:'مِنْ دُونِ اللَّهِ مِنْ وَلِيٍّ وَلَا نَصِيرٍ',hl:'نَصِيرٍ',surah:'QS. Al-Baqarah: 107',ket:'Raum: qashr 2 saja.'}],
 nukilan:[WF('ولا يجوز الروم إلا في وجه جاز فيه وصلاً، والمد الواجب المتصل جاز فيه وصلاً أربع أو خمس حركات فيجوز فيه الروم دون وجه المد ست حركات فإنه جاز وقفاً فقط','Raum hanya boleh pada wajah yang boleh ketika washal. Muttashil ketika washal 4 atau 5, maka raum boleh dengan 4 atau 5, tidak dengan 6 yang hanya boleh ketika waqaf.',49)],
 mindmap:MM('Bait 119',['Raum = seperti washal'],['\'Aridh','Qashr saja'],['Muttashil ujung','4/5, bukan 6'])
});

B({n:120,judul:'Definisi isymam',
 s1:'الِاشْمَامُ ضَمُّ الشَّفَتَيْنِ دُونَا',s2:'صَوْتٍ بُعَيْدَ نُطْقِكَ السُّكُونَا',
 terjemah:'Isymam adalah merapatkan (memonyongkan) dua bibir tanpa suara, segera setelah engkau mengucapkan sukun.',
 mufradat:[['ضَمُّ الشَّفَتَيْنِ','memonyongkan dua bibir',''],['دُونَا صَوْتٍ','tanpa suara',''],['بُعَيْدَ','segera setelah','tashghir بَعْدَ']],
 syarah:'**Isymam**: memonyongkan bibir **tanpa suara**, **segera setelah** huruf terakhir disukunkan. Ia isyarat kepada dhammah, sehingga hanya bisa **dilihat**, tidak didengar. Orang buta tidak dapat menangkapnya.\n\nKata «بُعَيْدَ» (segera setelah) menunjukkan isymam tidak boleh tertunda; bila jeda, menjadi isyarat yang terpisah dari huruf.',
 contoh:[{ayat:'اللَّهُ الصَّمَدُ',hl:'الصَّمَدُ',surah:'QS. Al-Ikhlash: 2',ket:'Sukun dal, lalu bibir dimonyongkan.'}],
 nukilan:[WF('الإشمام: هو ضم الشفتين بعيد النطق بالحرف الساكن ويدخل المرفوع والمضموم فقط','Isymam: memonyongkan dua bibir segera setelah mengucapkan huruf yang disukunkan; hanya masuk pada yang marfu\' dan madhmum.',49)],
 mindmap:MM('Bait 120',['Isymam',['Bibir dimonyongkan','Tanpa suara','Segera setelah sukun','Dilihat, tidak didengar']])
});

B({n:121,judul:'Definisi raum',
 s1:'وَالرَّوْمُ خَفْضُ الصَّوْتِ بِالْمُحَرَّكِ',s2:'يَسْمَعُهُ كُلُّ قَرِيبٍ مُدْرِكِ',
 terjemah:'Raum adalah merendahkan suara pada (huruf) yang berharakat, yang didengar oleh setiap orang dekat yang memperhatikan.',
 mufradat:[['خَفْضُ الصَّوْتِ','merendahkan suara',''],['قَرِيبٍ مُدْرِكِ','orang dekat yang memperhatikan','']],
 syarah:'**Raum**: mengucapkan **sebagian harakat** (sekitar sepertiga) dengan suara **rendah**, sehingga hanya terdengar oleh orang di dekatnya yang memperhatikan. Raum **didengar**, sehingga orang buta pun bisa menangkapnya.\n\nBeda dengan **ikhtilas**: ikhtilas dilakukan ketika washal dan sebagian besar harakat diucapkan; raum dilakukan ketika waqaf dan hanya sebagian kecil yang diucapkan.',
 contoh:[{ayat:'وَاللَّهُ عَلِيمٌ بِذَاتِ الصُّدُورِ',hl:'الصُّدُورِ',surah:'QS. Ali \'Imran: 154',ket:'Raum pada kasrah ra\': ra\' tetap tipis.'}],
 nukilan:[WF('الروم: هو النطق بثلث الحركة ويدخل المجرور والمكسور والمرفوع والمضموم','Raum adalah mengucapkan sepertiga harakat; masuk pada majrur, maksur, marfu\', dan madhmum.',49),WF('بحيث يسمعه القريب المصغي دون البعيد، وعليه فإن الأعمى يسمع صوت الروم إذا كان قريباً مصغياً','Raum terdengar oleh orang dekat yang menyimak, bukan oleh yang jauh; maka orang buta dapat mendengarnya bila dekat dan menyimak.',49)],
 mindmap:MM('Bait 121',['Raum',['± 1/3 harakat','Suara rendah','Didengar orang dekat']],['vs Ikhtilas','Washal, sebagian besar harakat'])
});

B({n:122,judul:'Lima tempat terlarang raum dan isymam',
 s1:'وَامْنَعْ لِوَجْهِ الرَّوْمِ وَالْإِشْمَامِ',s2:'فِي خَمْسَةٍ تَأْتِيكَ بِالتَّمَامِ',
 terjemah:'Cegahlah wajah raum dan isymam pada lima (tempat) yang datang kepadamu dengan lengkap.',
 mufradat:[['امْنَعْ','cegahlah',''],['بِالتَّمَامِ','dengan lengkap','']],
 syarah:'Ada **lima tempat** yang tidak boleh diwaqafkan dengan raum maupun isymam; disebut pada bait berikut.',
 contoh:[],
 mindmap:MM('Bait 122',['5 tempat','Tanpa raum & isymam'])
});

B({n:123,judul:'Rincian lima tempat',
 s1:'فِي النَّصْبِ مِيمِ الْجَمْعِ طَارِي الشَّكْلْ',s2:'هَاءِ مُؤَنَّثٍ سُكُونٍ اصْلِيْ',
 terjemah:'Pada nashb (fathah), mim jamak, harakat yang \'aridh, ha\' ta\'nits, dan sukun asli.',
 mufradat:[['النَّصْب','fathah/nashb',''],['مِيمِ الْجَمْعِ','mim jamak','عَلَيْهِمْ، لَهُمْ'],['طَارِي الشَّكْلْ','harakat \'aridh','karena bertemu dua sukun'],['هَاءِ مُؤَنَّثٍ','ha\' ta\'nits','ta\' marbuthah'],['سُكُونٍ اصْلِيْ','sukun asli','']],
 syarah:'1. **Fathah/nashb**: fathah ringan; bila diraum akan hilang. Isymam khusus dhammah.\n2. **Mim jamak**: seperti ﴿عَلَيْهِمْ﴾. Bagi qurra\' yang menyambungnya dengan wau (shilah), waqafnya tetap sukun.\n3. **Harakat \'aridh**: harakat yang muncul karena bertemu dua sukun ketika washal, seperti ﴿وَأَنْذِرِ النَّاسَ﴾، ﴿يَوْمَئِذٍ﴾، ﴿عَلَيْهِمُ الذِّلَّةُ﴾. Ketika waqaf, harakat itu hilang.\n4. **Ha\' ta\'nits** (ta\' marbuthah yang menjadi ha\' ketika waqaf): ﴿الْحِكْمَةِ﴾، ﴿الْمَوْعِظَةِ﴾.\n5. **Sukun asli**: ﴿فَلَا تَنْهَرْ﴾، ﴿انْشَقَّتْ﴾.',
 contoh:[{ayat:'يُؤْتِي الْحِكْمَةَ مَنْ يَشَاءُ',hl:'الْحِكْمَةَ',surah:'QS. Al-Baqarah: 269',ket:'Waqaf «al-ḥikmah»: sukun saja.'},{ayat:'إِذَا السَّمَاءُ انْشَقَّتْ',hl:'انْشَقَّتْ',surah:'QS. Al-Insyiqaq: 1',ket:'Sukun asli.'}],
 nukilan:[WF('الموضع الثالث: عارض الشكل ومثاله «يومئذ» «عليهم الذلة»... الموضع الرابع: أن يكون آخر الكلمة هاء التأنيث وهي التي تكون في الوصل تاء وفي الوقف هاء... الموضع الخامس: أن يكون الحرف ساكناً أصلياً','Tempat ketiga: harakat \'aridh, seperti «yauma\'iżin» dan «‘alaihimu ż-żillah»; keempat: ha\' ta\'nits, ta\' ketika washal dan ha\' ketika waqaf; kelima: huruf yang sukunnya asli.',49)],
 mindmap:MM('Bait 123',['1. Nashb/fathah','2. Mim jamak','3. Harakat \'aridh','4. Ha\' ta\'nits','5. Sukun asli'])
});

B({n:124,judul:'Khilaf pada ha\' dhamir',
 s1:'وَالْخُلْفُ فِي هَاءِ الضَّمِيرِ بَعْدَ يَا',s2:'أَوْ وَاوٍ اوْ ضَمٍّ وَكَسْرٍ رُوِيَا',
 terjemah:'Khilaf (dalam raum dan isymam) pada ha\' dhamir setelah ya\', wau, dhammah, atau kasrah telah diriwayatkan.',
 mufradat:[['الْخُلْفُ','perselisihan',''],['هَاءِ الضَّمِيرِ','ha\' dhamir',''],['رُوِيَا','diriwayatkan','']],
 syarah:'Pada **ha\' dhamir** yang didahului **ya\'** (﴿فِيهِ﴾), **wau** (﴿عَقَلُوهُ﴾), **dhammah** (﴿يَعْلَمُهُ﴾), atau **kasrah** (﴿بِهِ﴾), ulama berbeda pendapat tentang raum dan isymam:\n- Sebagian **melarang**, karena berat berpindah dari ya\'/kasrah atau wau/dhammah ke harakat ha\' yang sejenis.\n- Sebagian **membolehkan**.\n\nIbnul Jazari dalam an-Nasyr memilih **melarang** pada empat keadaan ini dan **membolehkan** pada lainnya (setelah fathah, alif, atau sukun sahih: ﴿مِنْهُ﴾، ﴿اجْتَبَاهُ﴾).',
 contoh:[{ayat:'وَإِنْ تُبْدُوا مَا فِي أَنْفُسِكُمْ أَوْ تُخْفُوهُ يُحَاسِبْكُمْ بِهِ اللَّهُ',hl:'بِهِ',surah:'QS. Al-Baqarah: 284',ket:'Setelah kasrah: khilaf.'}],
 mindmap:MM('Bait 124',['Ha\' dhamir setelah',['ي','و','Dhammah','Kasrah']],['Khilaf',['Melarang (pilihan Ibnul Jazari)','Membolehkan']]),
 syaikh:SYS([{t:'Ringkasan tempat terlarang',k:'Syaikh menyebut kondisi yang tercegah dari raum dan isymam: fathah/tanwin fathah, ta\' marbuthah yang menjadi ha\' ketika waqaf, mim jamak, harakat \'aridh, dan khilaf pada ha\' dhamir setelah kasrah, ya\', dhammah, atau wau. Catatan: dalam transkrip, "sukun asli" (bait 123) tertukar menjadi "sukun \'aridh penengah dua sukun"; yang dimaksud matan adalah huruf yang sukunnya asli.'}])
});

BAB({id:'sifat',title:'Sifatul Huruf',ar:'بَابُ صِفَاتِ الْحُرُوفِ',from:125,to:132,
 mindmap:MM('17 sifat',['Berlawanan (5 pasang)',['Hams ↔ Jahr','Syiddah ↔ Rakhawah (+ tawassuth)','Isti\'la\' ↔ Istifal','Ithbaq ↔ Infitah','Idzlaq ↔ Ishmat']],['Tanpa lawan (7)',['Shafir','Qalqalah','Lin','Inhiraf','Takrir','Tafasysyi','Istithalah']])});

B({n:125,judul:'Tujuh belas sifat',
 s1:'صِفَاتُ أَحْرُفِ الْهِجَا سَبْعَ عَشَرْ',s2:'مِنْهُنَّ خَمْسٌ ضِدَّ خَمْسٍ تُشْتَهَرْ',
 terjemah:'Sifat huruf hijaiyyah ada tujuh belas; di antaranya lima yang berlawanan dengan lima, yang masyhur.',
 mufradat:[['صِفَاتُ','sifat-sifat','cara keluarnya huruf'],['ضِدَّ','lawan','']],
 syarah:'**Sifat** secara bahasa: apa yang melekat pada sesuatu. Secara istilah: **keadaan yang menyertai huruf** ketika diucapkan, seperti mengalirnya nafas, getaran, dan sebagainya.\n\nNazhim mengikuti hitungan **Ibnul Jazari**: **17 sifat**, yaitu **5 pasang berlawanan** (10 sifat; tawassuth dihitung bersama syiddah–rakhawah) dan **7 tanpa lawan**.',
 contoh:[],
 nukilan:[WF('والصفات اصطلاحاً: كيفيات تعرض للحرف عند النطق به كجريان النفس في الحروف المهموسة والقلقلة والاستطالة ونحوها','Sifat secara istilah: keadaan yang menyertai huruf ketika diucapkan, seperti mengalirnya nafas pada huruf hams, qalqalah, istithalah, dan sebagainya.',51)],
 mindmap:MM('Bait 125',['17 sifat',['5 ↔ 5','7 tanpa lawan']])
});

B({n:126,judul:'Lima sifat dan lawannya',
 s1:'جَهْرٌ وَرِخْوٌ وَاسْتِفَالٌ وَانْفِتَاحْ',s2:'الِاصْمَاتُ وَاعْرِفْ ضِدَّهَا بِالِاتِّضَاحْ',
 terjemah:'Jahr, rakhawah, istifal, infitah, dan ishmat; dan kenalilah lawannya dengan jelas.',
 mufradat:[['جَهْرٌ','jelas/keras','lawan hams'],['رِخْوٌ','lunak','lawan syiddah'],['اسْتِفَالٌ','turun','lawan isti\'la\''],['انْفِتَاحْ','terbuka','lawan ithbaq'],['الِاصْمَاتُ','tertahan/berat','lawan idzlaq']],
 syarah:'Lima sifat yang disebut di sini adalah sifat yang **hurufnya lebih banyak**: jahr, rakhawah, istifal, infitah, ishmat. **Lawannya**, yang hurufnya lebih sedikit, disebut di bait berikut beserta hurufnya: hams, syiddah, isti\'la\', ithbaq, idzlaq.\n\nCara menentukan huruf sifat yang banyak: semua huruf hijaiyyah dikurangi huruf lawannya.',
 contoh:[],
 mindmap:MM('Bait 126',['Jahr ↔ Hams','Rakhawah ↔ Syiddah','Istifal ↔ Isti\'la\'','Infitah ↔ Ithbaq','Ishmat ↔ Idzlaq'])
});

B({n:127,judul:'Hams dan syiddah',
 s1:'مَهْمُوسُهَا «فَحَثَّهُ شَخْصٌ سَكَتْ»',s2:'أَمَّا شَدِيدُهَا «أَجِدْ قَطٍ بَكَتْ»',
 terjemah:'Huruf hams-nya «faḥaṡṡahu syakhṣun sakat»; adapun huruf syiddah-nya «ajid qaṭin bakat».',
 mufradat:[['فَحَثَّهُ شَخْصٌ سَكَتْ','seseorang mendorongnya lalu diam','ف ح ث هـ ش خ ص س ك ت'],['أَجِدْ قَطٍ بَكَتْ','aku dapati Qathi menangis','ء ج د ق ط ب ك ت']],
 syarah:'- **Hams** (10 huruf): **ف ح ث هـ ش خ ص س ك ت**. Selebihnya **jahr**.\n- **Syiddah** (8 huruf): **ء ج د ق ط ب ك ت**.\n\nRumusan ini sama dengan rumusan al-Jazariyyah.',
 contoh:[{ayat:'كُتِبَ عَلَيْكُمُ الصِّيَامُ',hl:'كُتِبَ',surah:'QS. Al-Baqarah: 183',ket:'ك ت: hams + syiddah; ب: jahr + syiddah.'}],
 mindmap:MM('Bait 127',['Hams: 10','فَحَثَّهُ شَخْصٌ سَكَتْ'],['Syiddah: 8','أَجِدْ قَطٍ بَكَتْ'])
});

B({n:128,judul:'Tawassuth dan isti\'la\'',
 s1:'وَبَيْنَ شِدَّةٍ وَبَيْنَ الرِّخْوِ وَسْطْ',s2:'فِي «لِنْ عُمَرْ» وَعُلْوُهَا «قِظْ خُصَّ ضَغْطْ»',
 terjemah:'Antara syiddah dan rakhawah (ada) tawassuth pada «lin ‘umar»; dan huruf isti\'la\'-nya «qiẓ khuṣṣa ḍaghṭ».',
 mufradat:[['لِنْ عُمَرْ','bersikap lunaklah, wahai Umar','ل ن ع م ر'],['قِظْ خُصَّ ضَغْطْ','berdiamlah di musim panas di gubuk sempit','ق ظ خ ص ض غ ط']],
 syarah:'- **Tawassuth** (5 huruf): **ل ن ع م ر**, antara syiddah dan rakhawah. Sisanya **rakhawah**.\n- **Isti\'la\'** (7 huruf): **خ ص ض غ ط ق ظ**. Selebihnya **istifal**.\n\nCatatan: nazhim menulis «عُلْوُهَا», maksudnya isti\'la\'.',
 contoh:[{ayat:'فِي يَوْمٍ كَانَ مِقْدَارُهُ',hl:'مِقْدَارُهُ',surah:'QS. Al-Ma\'arij: 4',ket:'ق: isti\'la\'.'}],
 mindmap:MM('Bait 128',['Tawassuth: 5','لِنْ عُمَرْ'],['Isti\'la\': 7','قِظْ خُصَّ ضَغْطْ'])
});

B({n:129,judul:'Ithbaq dan idzlaq',
 s1:'صَادٌ وَضَادٌ طَا وَظَا إِطْبَاقُ',s2:'وَ«فِرَّ مِنْ لُبِّ» هِيَ الْإِذْلَاقُ',
 terjemah:'Shad, dhad, tha\', dan zha\' (adalah) ithbaq; dan «firra min lubb» adalah idzlaq.',
 mufradat:[['إِطْبَاقُ','ithbaq','ص ض ط ظ'],['فِرَّ مِنْ لُبِّ','larilah dari orang yang berakal','ف ر م ن ل ب']],
 syarah:'- **Ithbaq** (4 huruf): **ص ض ط ظ**. Selebihnya **infitah**.\n- **Idzlaq** (6 huruf): **ف ر م ن ل ب**. Selebihnya **ishmat**.\n\nRumusan «فِرَّ مِنْ لُبِّ» sama dengan al-Jazariyyah.',
 contoh:[],
 mindmap:MM('Bait 129',['Ithbaq: 4','ص ض ط ظ'],['Idzlaq: 6','فِرَّ مِنْ لُبِّ'])
});

B({n:130,judul:'Shafir dan qalqalah',
 s1:'وَلِلصَّفِيرِ الصَّادُ سِينٌ مُهْمَلَةْ',s2:'زَايٌ وَأَمَّا «قُطْبُ جَدٍّ» قَلْقَلَةْ',
 terjemah:'Untuk shafir: shad, sin yang tanpa titik, dan zay; adapun «quṭbu jaddin» adalah qalqalah.',
 mufradat:[['سِينٌ مُهْمَلَةْ','sin tanpa titik','bukan syin'],['قُطْبُ جَدٍّ','poros kemuliaan','ق ط ب ج د']],
 syarah:'Mulai sifat **tanpa lawan**:\n- **Shafir** (3): **ص س ز**.\n- **Qalqalah** (5): **ق ط ب ج د**, «quṭbu jaddin».',
 contoh:[{ayat:'قُلْ هُوَ اللَّهُ أَحَدٌ',hl:'أَحَدٌ',surah:'QS. Al-Ikhlash: 1',ket:'Waqaf: qalqalah dal.'}],
 mindmap:MM('Bait 130',['Shafir','ص س ز'],['Qalqalah','قُطْبُ جَدٍّ'])
});

B({n:131,judul:'Lin dan inhiraf',
 s1:'وَاللِّينُ وَاوٌ ثُمَّ يَاءٌ عُرِفَا',s2:'وَاللَّامُ وَالرَّا بِانْحِرَافٍ وُصِفَا',
 terjemah:'Lin (hurufnya) wau lalu ya\' yang telah dikenal; lam dan ra\' disifati dengan inhiraf.',
 mufradat:[['عُرِفَا','dikenal','sukun setelah fathah'],['انْحِرَاف','condong','']],
 syarah:'- **Lin** (2): **و** dan **ي** sukun setelah fathah.\n- **Inhiraf** (2): **ل** dan **ر**.',
 contoh:[{ayat:'خَوْفٍ',hl:'خَوْفٍ',surah:'QS. Quraisy: 4',ket:'Wau lin.'}],
 nukilan:[WF('ومعلوم بأن لكل حرف من الحروف خمس صفات على الأقل وسبع على الأكثر... وحرف الراء عدد صفاته سبع وهو الحرف الوحيد الذي تبلغ صفاته سبعاً','Setiap huruf memiliki sedikitnya lima sifat dan paling banyak tujuh. Ra\' satu-satunya huruf yang sifatnya tujuh: jahr, tawassuth, istifal, infitah, idzlaq, inhiraf, takrir.',52)],
 mindmap:MM('Bait 131',['Lin','و ي (setelah fathah)'],['Inhiraf','ل ر'])
});

B({n:132,judul:'Takrir, tafasysyi, istithalah',
 s1:'وَكَرِّرِ الرَّاءَ وَفَشِّ الشِّينَا',s2:'وَاسْتَطِلِ الضَّادَ تَحُزْ يَقِينَا',
 terjemah:'Sifatilah ra\' dengan takrir, syin dengan tafasysyi, dan dhad dengan istithalah, niscaya engkau meraih keyakinan.',
 mufradat:[['كَرِّرِ','takrir','ر'],['فَشِّ','tafasysyi','ش'],['اسْتَطِلِ','istithalah','ض']],
 syarah:'- **Takrir**: **ر**. Sifat ini untuk **diketahui lalu dihindari**, bukan diperlihatkan (bait 177).\n- **Tafasysyi**: **ش**. Sebagian ulama menambahkan ف dan ض.\n- **Istithalah**: **ض**.\n\nDengan ini genap **17 sifat**.',
 contoh:[{ayat:'الشَّيْطَانُ',hl:'الشَّيْطَانُ',surah:'QS. Al-Baqarah: 268',ket:'ش: tafasysyi.'}],
 mindmap:MM('Bait 132',['Takrir','ر (dihindari berlebihan)'],['Tafasysyi','ش'],['Istithalah','ض']),
 syaikh:SYS([{t:'17 sifat',k:'Syaikh merinci lima pasang berlawanan beserta hurufnya, lalu tujuh sifat tanpa lawan: qalqalah, lin, inhiraf, takrir (getaran ra\' yang harus disembunyikan), tafasysyi, istithalah, dan shafir.'}])
});

BAB({id:'maanisifat',title:'Definisi Sifat-sifat',ar:'بَابُ مَعَانِي الصِّفَاتِ',from:133,to:144,
 mindmap:MM('Definisi sifat',['Nafas',['Hams: mengalir','Jahr: tertahan']],['Suara',['Rakhawah: mengalir','Syiddah: tertahan','Tawassuth: antara']],['Lidah',['Isti\'la\' / istifal','Ithbaq / infitah']],['Ringan/berat',['Idzlaq','Ishmat']],['Tanpa lawan',['Shafir','Qalqalah','Lin','Inhiraf','Takrir','Tafasysyi','Istithalah']])});

B({n:133,judul:'Hams dan jahr',
 s1:'الْهَمْسُ جَرْيُ نَفَسِ الْحُرُوفِ',s2:'وَالْجَهْرُ حَبْسُ جَرْيِهِ الْمَعْرُوفِ',
 terjemah:'Hams adalah mengalirnya nafas (bersama) huruf; jahr adalah tertahannya aliran itu, sebagaimana dikenal.',
 mufradat:[['جَرْيُ نَفَسِ','mengalirnya nafas',''],['حَبْسُ','tertahan','']],
 syarah:'- **Hams** (bahasa: samar): **nafas mengalir** ketika huruf diucapkan, karena tumpuan pada makhraj lemah. Contoh: ﴿يَشْفَعُ﴾ (ش ف), ﴿سَتْرًا﴾ (س ت).\n- **Jahr** (bahasa: terang): **nafas tertahan** karena tumpuan pada makhraj kuat.\n\nAl-Bayan al-Wafi membedakan **nafas** (udara alami seperti tarikan dan hembusan) dengan **suara** (nafas yang disertai bunyi).',
 contoh:[{ayat:'وَالصُّبْحِ إِذَا تَنَفَّسَ',hl:'تَنَفَّسَ',surah:'QS. At-Takwir: 18',ket:'ت ف س: hams.'}],
 nukilan:[WF('الهمس لغة: الخفاء، واصطلاحاً: هو جريان النفس عند النطق بالحرف... الجهر لغة: الإعلان، واصطلاحاً: هو حبس النفس عند النطق بالحرف لقوة الاعتماد على مخرجه','Hams secara bahasa: samar; istilah: mengalirnya nafas ketika mengucapkan huruf. Jahr secara bahasa: terang-terangan; istilah: tertahannya nafas karena kuatnya tumpuan pada makhraj.',53)],
 mindmap:MM('Bait 133',['Hams','Nafas mengalir'],['Jahr','Nafas tertahan'])
});

B({n:134,judul:'Rakhawah, syiddah, tawassuth',
 s1:'وَالرِّخْوُ جَرْيُ الصَّوْتِ وَالشِّدَّةُ لَا',s2:'وَالْوَسْطُ بَيْنَ الْحَالَتَيْنِ حَصَلَا',
 terjemah:'Rakhawah adalah mengalirnya suara, dan syiddah tidak (mengalir); tawassuth terjadi di antara dua keadaan itu.',
 mufradat:[['جَرْيُ الصَّوْتِ','mengalirnya suara',''],['الْوَسْطُ','tawassuth','']],
 syarah:'- **Rakhawah** (bahasa: lunak): **suara mengalir** karena tumpuan pada makhraj lemah.\n- **Syiddah** (bahasa: kuat): **suara tertahan** karena tumpuan kuat. Contoh: ﴿أَجْ﴾، ﴿أَبْ﴾.\n- **Tawassuth**: suara **mengalir sebagian** dan **tertahan sebagian**: ل ن ع م ر.\n\nPerbedaan pasangan ini dengan hams–jahr: hams/jahr tentang **nafas**, syiddah/rakhawah tentang **suara**.',
 contoh:[{ayat:'وَاللَّيْلِ إِذَا عَسْعَسَ',hl:'عَسْعَسَ',surah:'QS. At-Takwir: 17',ket:'ع: tawassuth; س: rakhawah.'}],
 nukilan:[WF('التوسط لغة: الاعتدال، واصطلاحاً: هو جريان بعض الصوت وحبس بعضه','Tawassuth secara bahasa: pertengahan; istilah: mengalirnya sebagian suara dan tertahannya sebagian.',53)],
 mindmap:MM('Bait 134',['Rakhawah','Suara mengalir'],['Syiddah','Suara tertahan'],['Tawassuth','Sebagian–sebagian'])
});

B({n:135,judul:'Isti\'la\' dan istifal',
 s1:'رَفْعُ اللِّسَانِ بِالْحُرُوفِ اسْتِعْلَا',s2:'وَخَفْضُهُ بِهَا اسْتِفَالٌ يُجْلَى',
 terjemah:'Terangkatnya lidah ketika (mengucapkan) huruf adalah isti\'la\', dan turunnya lidah adalah istifal, yang tampak jelas.',
 mufradat:[['رَفْعُ اللِّسَانِ','terangkatnya lidah','pangkal lidah ke langit-langit'],['خَفْضُهُ','turunnya','']],
 syarah:'- **Isti\'la\'**: **pangkal lidah terangkat** ke langit-langit atas, sehingga huruf menjadi **tebal** (tafkhim).\n- **Istifal**: lidah **turun** ke dasar mulut, sehingga huruf **tipis**.\n\nIsti\'la\' adalah sebab tafkhim; martabatnya dibahas di bab tafkhim (bait 163–166).',
 contoh:[{ayat:'خَالِدِينَ',hl:'خَالِدِينَ',surah:'QS. Al-Baqarah: 162',ket:'خ: isti\'la\'.'}],
 mindmap:MM('Bait 135',['Isti\'la\'','Pangkal lidah naik → tebal'],['Istifal','Lidah turun → tipis'])
});

B({n:136,judul:'Ithbaq dan infitah',
 s1:'الِاطْبَاقُ إِلْصَاقُ اللِّسَانِ بِالْحَنَكْ',s2:'وَالِانْفِتَاحُ فَتْحُ مَا بَيْنَ الْحَنَكْ',
 terjemah:'Ithbaq adalah melekatnya lidah ke langit-langit; infitah adalah terbukanya (ruang) antara (lidah dan) langit-langit.',
 mufradat:[['إِلْصَاقُ','melekatkan',''],['الْحَنَك','langit-langit','']],
 syarah:'- **Ithbaq**: sebagian besar lidah **melekat** ke langit-langit atas, sehingga suara terkurung. Ithbaq adalah **isti\'la\' plus**; karena itu huruf ithbaq (ص ض ط ظ) paling tebal.\n- **Infitah**: ada **renggang** antara lidah dan langit-langit.',
 contoh:[{ayat:'الطَّامَّةُ الْكُبْرَى',hl:'الطَّامَّةُ',surah:'QS. An-Nazi\'at: 34',ket:'ط: ithbaq.'}],
 nukilan:[WF('الإطباق لغة: الإلصاق، واصطلاحاً: هو إلصاق طائفة من اللسان جهة الحنك الأعلى أكثر من ارتفاعه عند الاستعلاء، فالإطباق استعلاء وزيادة','Ithbaq: melekatkan sebagian lidah ke langit-langit atas lebih dari sekadar terangkat pada isti\'la\'; maka ithbaq adalah isti\'la\' dan tambahan.',53)],
 mindmap:MM('Bait 136',['Ithbaq',['Lidah melekat','= isti\'la\' + tambahan']],['Infitah','Lidah renggang'])
});

B({n:137,judul:'Idzlaq dan ishmat',
 s1:'الِاذْلَاقُ خِفَّةُ الْحُرُوفِ وَضْعَا',s2:'وَالِانْصِمَاتُ ثِقْلُهُنَّ طَبْعَا',
 terjemah:'Idzlaq adalah ringannya huruf secara asal; ishmat adalah beratnya huruf secara tabiat.',
 mufradat:[['خِفَّةُ','ringan',''],['وَضْعَا','secara asal',''],['الِانْصِمَاتُ','ishmat','tertahan'],['طَبْعَا','secara tabiat','']],
 syarah:'- **Idzlaq**: huruf **ringan** dan cepat keluar dari ujung lidah atau bibir (ف ر م ن ل ب).\n- **Ishmat**: huruf **berat** keluarnya.\n\nFaidah bahasa: kata Arab asli yang terdiri atas empat atau lima huruf **hampir selalu** mengandung minimal satu huruf idzlaq. Kata yang tidak mengandungnya biasanya serapan, seperti ﴿عَسْجَد﴾.',
 contoh:[],
 mindmap:MM('Bait 137',['Idzlaq','Ringan: فِرَّ مِنْ لُبِّ'],['Ishmat','Berat'],['Faidah','Kata 4–5 huruf asli mengandung huruf idzlaq'])
});

B({n:138,judul:'Shafir',
 s1:'أَمَّا الصَّفِيرُ فَهْوَ صَوْتٌ زَائِدُ',s2:'بَيْنَ الشِّفَاهِ مَعْ حُرُوفٍ يُوجَدُ',
 terjemah:'Adapun shafir, ia adalah suara tambahan (yang keluar) di antara bibir, didapati bersama huruf-hurufnya.',
 mufradat:[['صَوْتٌ زَائِدُ','suara tambahan',''],['الشِّفَاه','bibir','']],
 syarah:'**Shafir**: suara **tambahan** seperti siulan atau desis burung, yang keluar bersama **ص س ز**.\n\nKekuatannya berbeda: ص paling kuat (karena ithbaq dan isti\'la\'), lalu ز (karena jahr), lalu س.',
 contoh:[{ayat:'زُيِّنَ لِلنَّاسِ',hl:'زُيِّنَ',surah:'QS. Ali \'Imran: 14',ket:'ز: shafir.'}],
 mindmap:MM('Bait 138',['Shafir',['Desis tambahan','ص > ز > س']])
});

B({n:139,judul:'Qalqalah',
 s1:'وَصِفَةُ الْمُقَلْقَلِ الْمُتَّجِهْ',s2:'هِيَ اضْطِرَابُ الْحَرْفِ فِي مَخْرَجِهْ',
 terjemah:'Sifat huruf yang berqalqalah, yang jelas, ialah bergoncangnya huruf pada makhrajnya.',
 mufradat:[['الْمُقَلْقَل','huruf qalqalah',''],['اضْطِرَابُ','goncangan','']],
 syarah:'**Qalqalah**: **goncangan** huruf pada makhrajnya ketika sukun, sehingga terdengar pantulan kuat.\n\nSebabnya: huruf ق ط ب ج د memiliki **jahr** dan **syiddah** sekaligus. Nafas dan suara sama-sama tertahan, sehingga butuh pantulan agar huruf terdengar.\n\nMaratibnya (menurut al-Bayan al-Wafi dalam bab istimal): paling kuat pada huruf **bertasydid yang diwaqafkan**, lalu sukun yang diwaqafkan, lalu sukun di tengah kata (bait 188).',
 contoh:[{ayat:'وَتَبَّ',hl:'وَتَبَّ',surah:'QS. Al-Lahab: 1',ket:'Qalqalah paling kuat (bertasydid diwaqafkan).'}],
 nukilan:[WF('القلقلة لغة: الاضطراب، واصطلاحاً: هو اضطراب الحرف واهتزازه في مخرجه','Qalqalah secara bahasa: goncangan; istilah: bergoncang dan bergetarnya huruf pada makhrajnya.',53)],
 mindmap:MM('Bait 139',['Qalqalah',['Goncangan saat sukun','Sebab: jahr + syiddah']],['ق ط ب ج د'])
});

B({n:140,judul:'Lin',
 s1:'وَاللِّينُ أَنْ تُخْرِجَ بِالسُّهُولَةْ',s2:'حَرْفَيْنِ دُونَ شِدَّةٍ وَكُلْفَةْ',
 terjemah:'Lin adalah engkau mengeluarkan dua huruf dengan mudah, tanpa kekerasan dan beban.',
 mufradat:[['السُّهُولَةْ','kemudahan',''],['كُلْفَةْ','beban','']],
 syarah:'**Lin**: mengeluarkan **wau** dan **ya\'** sukun setelah fathah **dengan mudah**, tanpa beban, sehingga bisa dipanjangkan bila ada sebab (waqaf).',
 contoh:[{ayat:'الَّذِي أَطْعَمَهُمْ مِنْ جُوعٍ وَآمَنَهُمْ مِنْ خَوْفٍ',hl:'خَوْفٍ',surah:'QS. Quraisy: 4',ket:'Wau lin.'}],
 mindmap:MM('Bait 140',['Lin',['و ي setelah fathah','Keluar dengan mudah']])
});

B({n:141,judul:'Inhiraf',
 s1:'وَأَمَّا الِانْحِرَافُ قُلْ فِي حَدِّهِ',s2:'مَعْنَاهُ مَيْلُ الْحَرْفِ عَنْ مَخْرَجِهِ',
 terjemah:'Adapun inhiraf, katakan tentang definisinya: maknanya condongnya huruf dari makhrajnya.',
 mufradat:[['حَدِّهِ','definisinya',''],['مَيْلُ','condong','']],
 syarah:'**Inhiraf**: huruf **condong** dari makhrajnya ke makhraj lain.\n- **Lam** condong ke arah ujung lidah.\n- **Ra\'** condong ke punggung lidah, sedikit ke arah makhraj lam.\n\nAl-Bayan al-Wafi menyebut ra\' satu-satunya huruf dengan tujuh sifat (bait 131).',
 contoh:[],
 mindmap:MM('Bait 141',['Inhiraf',['Condong dari makhraj'],['ل','ر']])
});

B({n:142,judul:'Takrir',
 s1:'وَعَرِّفِ التَّكْرِيرَ بِارْتِعَادِ',s2:'رَأْسِ اللِّسَانِ تَحْظَ بِالْمُرَادِ',
 terjemah:'Definisikanlah takrir dengan bergetarnya ujung lidah, niscaya engkau memperoleh yang dimaksud.',
 mufradat:[['ارْتِعَادِ','bergetar',''],['رَأْسِ اللِّسَانِ','ujung lidah','']],
 syarah:'**Takrir**: **bergetarnya ujung lidah** ketika mengucapkan **ra\'**.\n\nSifat ini disebut agar **dihindari**, bukan ditampakkan. Getaran ra\' harus seminimal mungkin, terutama ketika ra\' bertasydid atau sukun (bait 177). Caranya: ujung lidah menempel ringan tanpa bergetar berulang.',
 contoh:[{ayat:'الرَّحْمَنِ',hl:'الرَّحْمَنِ',surah:'QS. Al-Fatihah: 3',ket:'Ra\' bertasydid: jangan bergetar berulang.'}],
 mindmap:MM('Bait 142',['Takrir',['Ujung lidah bergetar','Pada ر','Dihindari, bukan ditampakkan']])
});

B({n:143,judul:'Tafasysyi',
 s1:'وَإِنْ تَشَأْ مَعْنَى التَّفَشِّي فَاعْلَمِ',s2:'هُوَ انْتِشَارُ الرِّيحِ دَاخِلَ الْفَمِ',
 terjemah:'Bila engkau ingin (mengetahui) makna tafasysyi, ketahuilah: ia adalah menyebarnya angin di dalam mulut.',
 mufradat:[['انْتِشَارُ','menyebar',''],['الرِّيحِ','angin/udara','']],
 syarah:'**Tafasysyi**: **menyebarnya udara** di dalam mulut ketika mengucapkan **syin**, dari makhrajnya hingga menyentuh bagian dalam gigi.',
 contoh:[{ayat:'وَالشَّمْسِ وَضُحَاهَا',hl:'الشَّمْسِ',surah:'QS. Asy-Syams: 1',ket:'ش: tafasysyi.'}],
 mindmap:MM('Bait 143',['Tafasysyi',['Udara menyebar di mulut','ش']])
});

B({n:144,judul:'Istithalah',
 s1:'وَالِاسْتِطَالَةُ إِنْ أَرَدْتَ حَدَّهَا',s2:'هِيَ امْتِدَادُ الضَّادِ فِي مَخْرَجِهَا',
 terjemah:'Dan istithalah, bila engkau menghendaki definisinya, ialah memanjangnya dhad pada makhrajnya.',
 mufradat:[['امْتِدَادُ','memanjang',''],['فِي مَخْرَجِهَا','pada makhrajnya','tepi lidah']],
 syarah:'**Istithalah**: **memanjangnya suara dhad** pada makhrajnya, dari pangkal hingga ujung tepi lidah, sampai mendekati makhraj lam.\n\nBeda istithalah dengan mad: mad memanjang **dalam waktu** pada huruf mad; istithalah memanjang **dalam makhraj**.',
 contoh:[{ayat:'وَلَا الضَّالِّينَ',hl:'الضَّالِّينَ',surah:'QS. Al-Fatihah: 7',ket:'ض: istithalah.'}],
 nukilan:[WF('الاستطالة لغة: الامتداد، واصطلاحاً: هو امتداد حافة اللسان عند النطق بحرف الضاد','Istithalah secara bahasa: memanjang; istilah: memanjangnya tepi lidah ketika mengucapkan dhad.',53)],
 mindmap:MM('Bait 144',['Istithalah',['Dhad memanjang di makhraj','≠ mad (waktu)']])
});

BAB({id:'tajwid',title:'Tajwid & Martabat Bacaan',ar:'بَابُ التَّجْوِيدِ وَمَرَاتِبِهِ',from:145,to:150,
 mindmap:MM('Tajwid',['Hukum','Wajib'],['Dalil','وَرَتِّلِ الْقُرْآنَ'],['Definisi','Memberi huruf haknya'],['Cara menguasai','Talaqqi & pengulangan'],['Martabat',['Tartil','Hadr','Tadwir']])});

B({n:145,judul:'Tajwid wajib',
 s1:'تَجْوِيدُكَ الْقُرْءَانَ حَتْمٌ وَاجِبُ',s2:'إِنْ لَمْ تُجَوِّدْهُ فَأَنْتَ مُذْنِبُ',
 terjemah:'Engkau mentajwidkan Al-Qur\'an adalah kewajiban yang pasti; bila engkau tidak mentajwidkannya, engkau berdosa.',
 mufradat:[['حَتْمٌ وَاجِبُ','wajib pasti',''],['مُذْنِبُ','berdosa','']],
 syarah:'**Membaca Al-Qur\'an dengan tajwid wajib** bagi yang mampu. Yang meninggalkannya berdosa. Bait ini senada dengan al-Jazariyyah: «وَالْأَخْذُ بِالتَّجْوِيدِ حَتْمٌ لَازِمُ ... مَنْ لَمْ يُجَوِّدِ الْقُرَانَ آثِمُ».\n\nYang dimaksud wajib di sini terutama menghindari **lahn jali**. Adapun lahn khafi, hukumnya dirinci di bab lahn (bait 151–160).',
 contoh:[],
 nukilan:[WF('يذكر المؤلف وجوب العمل بأحكام التجويد عند تلاوة القرآن الكريم ودليل الوجوب قوله تعالى «ورتل القرآن ترتيلاً»، ورتل فعل أمر يقتضي وجوب العمل بأحكام التجويد، ويترتب على عدم الأخذ بأحكام التجويد الإثم','Nazhim menyebut wajibnya mengamalkan hukum tajwid ketika membaca Al-Qur\'an. Dalilnya ﴿وَرَتِّلِ الْقُرْآنَ تَرْتِيلًا﴾; «rattil» adalah fi\'il amr yang menuntut kewajiban, dan meninggalkannya berakibat dosa.',56)],
 mindmap:MM('Bait 145',['Tajwid','Wajib'],['Meninggalkan','Berdosa'])
});

B({n:146,judul:'Dalil: وَرَتِّلِ الْقُرْآنَ',
 s1:'لِأَنَّ رَبِّي كَلَّفَ الْإِنْسَانَا',s2:'بِهِ فَقَالَ رَتِّلِ الْقُرْءَانَا',
 terjemah:'Karena Tuhanku membebankannya kepada manusia, maka Dia berfirman: «Bacalah Al-Qur\'an dengan tartil».',
 mufradat:[['كَلَّفَ','membebankan',''],['رَتِّلِ','bacalah dengan tartil','QS. Al-Muzzammil: 4']],
 syarah:'Dalil wajibnya tajwid: ﴿**وَرَتِّلِ الْقُرْآنَ تَرْتِيلًا**﴾. Perintah (fi\'il amr) pada asalnya menunjukkan wajib, dan dikuatkan dengan mashdar «tartīlā».\n\nDiriwayatkan dari \'Ali radhiyallahu \'anhu tentang tartil: «**تَجْوِيدُ الْحُرُوفِ وَمَعْرِفَةُ الْوُقُوفِ**», mentajwidkan huruf dan mengetahui tempat-tempat waqaf.',
 contoh:[{ayat:'وَرَتِّلِ الْقُرْآنَ تَرْتِيلًا',hl:'وَرَتِّلِ',surah:'QS. Al-Muzzammil: 4',ket:'Dalil tajwid.'}],
 nukilan:[WF('وقد روي عن الإمام علي كرم الله وجهه في تفسير هذه الآية أنه قال: الترتيل هو تجويد الحروف ومعرفة الوقوف','Diriwayatkan dari \'Ali tentang ayat ini: tartil adalah mentajwidkan huruf dan mengetahui waqaf.',8)],
 mindmap:MM('Bait 146',['Dalil','وَرَتِّلِ الْقُرْآنَ تَرْتِيلًا'],['Tafsir \'Ali',['Tajwid huruf','Ma\'rifat waqaf']])
});

B({n:147,judul:'Definisi tajwid',
 s1:'وَهْوَ أَنْ تُعْطِيَ كُلَّ حَرْفِ',s2:'مَا يَسْتَحِقُّهُ بِكُلِّ لُطْفِ',
 terjemah:'Tajwid ialah engkau memberi setiap huruf apa yang menjadi haknya, dengan penuh kelembutan.',
 mufradat:[['تُعْطِيَ','memberi',''],['مَا يَسْتَحِقُّهُ','apa yang berhak ia dapat','hak dan mustahak'],['بِكُلِّ لُطْفِ','dengan lembut','tanpa memaksakan']],
 syarah:'**Tajwid** secara bahasa: **memperindah**. Secara istilah: memberi setiap huruf **haknya** (makhraj dan sifat lazim) dan **mustahaknya** (hukum yang timbul dari tarkib: tafkhim, tarqiq, idgham, mad, dan lainnya).\n\nKata «**بِكُلِّ لُطْفِ**» penting: tajwid dilakukan dengan lembut, **tanpa berlebihan** (takalluf) dan tanpa mengurangi.\n\nAl-Bayan al-Wafi menyebut definisi nazhim inilah penjelasan terbaik tentang tartil, dan dari sinilah mereka menamai syarah mereka «al-Wafi».',
 contoh:[],
 nukilan:[WF('وقد جاء في متن السلسبيل نفسه تعريف الترتيل بأوضح بيان حيث يقول: وهو أن تعطي كل حرف ما يستحقه بكل لطف، وقد سمينا هذا الشرح بالوافي','Dalam matan as-Salsabil sendiri, tartil didefinisikan dengan paling jelas: «memberi setiap huruf apa yang menjadi haknya dengan penuh kelembutan»; dan syarah ini kami namai al-Wafi.',8),WF('والتجويد لغة: التحسين، واصطلاحاً: هو إعطاء كل حرف حقه ومستحقه من المخرج والصفات بلطف وسهولة دون تكلف','Tajwid secara bahasa: memperindah; istilah: memberi setiap huruf hak dan mustahaknya dari makhraj dan sifat, dengan lembut dan mudah tanpa takalluf.',56)],
 mindmap:MM('Bait 147',['Tajwid',['Bahasa: memperindah','Istilah: hak & mustahak huruf']],['بِكُلِّ لُطْفِ','Tanpa takalluf'])
});

B({n:148,judul:'Manfaat tajwid',
 s1:'وَهْوَ يَزِيدُ الْقَارِئِينَ حُسْنَا',s2:'وَلَا يُعَوِّدُ اللِّسَانَ اللَّحْنَا',
 terjemah:'Ia menambah keindahan bagi para pembaca, dan tidak membiasakan lisan kepada lahn.',
 mufradat:[['حُسْنَا','keindahan',''],['اللَّحْنَا','kesalahan bacaan','']],
 syarah:'Dua manfaat tajwid:\n1. Menambah **keindahan** bacaan.\n2. **Menjaga lisan** dari kesalahan (lahn), sehingga makna Al-Qur\'an terjaga.',
 contoh:[],
 mindmap:MM('Bait 148',['Manfaat',['Bacaan indah','Lisan terjaga dari lahn']])
});

B({n:149,judul:'Cara menguasai: talaqqi',
 s1:'وَمَا لَهُ ضَبْطٌ سِوَى التَّكْرَارِ',s2:'بِالْفَمِ وَاسْتِمَاعِهِ مِنْ قَارِي',
 terjemah:'Tidak ada cara menguasainya selain pengulangan dengan mulut, dan mendengarkannya dari seorang qari.',
 mufradat:[['ضَبْطٌ','penguasaan',''],['التَّكْرَار','pengulangan',''],['قَارِي','qari (guru)','']],
 syarah:'Tajwid tidak cukup dipelajari dari buku. Ia dikuasai dengan dua hal:\n1. **Riyadhah al-lisan**: melatih lisan dengan **mengulang-ulang**.\n2. **Talaqqi**: **mendengar** langsung dari guru yang mutqin, lalu membaca di hadapannya.\n\nBait ini senada dengan Ibnul Jazari: «وَلَيْسَ بَيْنَهُ وَبَيْنَ تَرْكِهِ ... إِلَّا رِيَاضَةُ امْرِئٍ بِفَكِّهِ».',
 contoh:[],
 nukilan:[WF('والقرآن الكريم يعتمد على التلقي عن المشايخ والتكرار والإعادة وهو الطريق','Al-Qur\'an bertumpu pada talaqqi dari para masyayikh, pengulangan, dan mengulang kembali; itulah jalannya.',56)],
 mindmap:MM('Bait 149',['Penguasaan',['Pengulangan (lisan)','Talaqqi (mendengar guru)']])
});

B({n:150,judul:'Tiga martabat bacaan',
 s1:'وَجَوِّدِ الْقُرْءَانَ بِالتَّرْتِيلِ',s2:'وَالْحَدْرِ وَالتَّدْوِيرِ يَا خَلِيلِي',
 terjemah:'Tajwidkanlah Al-Qur\'an dengan tartil, hadr, dan tadwir, wahai sahabatku.',
 mufradat:[['التَّرْتِيل','tartil','perlahan'],['الْحَدْر','hadr','cepat'],['التَّدْوِير','tadwir','pertengahan']],
 syarah:'Tiga **martabat kecepatan** membaca, semuanya **wajib bertajwid**:\n1. **Tartil**: perlahan dan tenang, dengan tadabbur.\n2. **Tadwir**: pertengahan antara tartil dan hadr.\n3. **Hadr**: cepat, dengan tetap menjaga hukum tajwid.\n\nSebagian ulama menambah **tahqiq** (lebih lambat dari tartil, untuk pengajaran). Menurut al-Bayan al-Wafi, tartil paling utama, lalu tadwir, lalu hadr. Mereka menukil Ibnul Jazari: tartil dan tadabbur dengan bacaan sedikit lebih utama daripada cepat dengan bacaan banyak.',
 contoh:[],
 nukilan:[WF('ثم إن مرتبة الترتيل هي أفضل المراتب ثم التدوير ثم الحدر','Martabat tartil paling utama, kemudian tadwir, kemudian hadr.',57),WF('قال ابن الجزري: الصحيح والصواب ما عليه معظم السلف والخلف وهو أن الترتيل والتدبر مع قلة القراءة أفضل من السرعة مع كثرتها','Ibnul Jazari: yang benar adalah pendapat mayoritas salaf dan khalaf, bahwa tartil dan tadabbur meski bacaannya sedikit lebih utama daripada cepat meski banyak, karena tujuan Al-Qur\'an adalah memahaminya dan mengamalkannya.',57)],
 mindmap:MM('Bait 150',['Martabat',['Tartil','Tadwir','Hadr']],['+ Tahqiq (sebagian ulama)']),
 syaikh:SYS([{t:'Tartil: sifat, bukan tingkatan kecepatan',k:'Syaikh menolak pembagian empat (tahqiq, tartil, tadwir, hadr), berdalil dengan Thayyibah: «وَيُقْرَأُ الْقُرْآنُ بِالتَّحْقِيقِ مَعْ ... حَدْرٍ وَتَدْوِيرٍ وَكُلٌّ مُتَّبَعْ». Menurut beliau, tartil (tenang disertai tadabbur) adalah **sifat batin** yang wajib menyertai ketiga kecepatan, bukan tingkat kecepatan tersendiri. Catatan: nazhim sendiri menyebut tartil, hadr, dan tadwir; pandangan Syaikh ini satu ijtihad di antara para ulama.'}])
});

BAB({id:'lahn',title:'Lahn & Wajib Syar\'i/Shina\'i',ar:'بَابُ بَيَانِ اللَّحْنِ وَالْوَاجِبِ فِي عِلْمِ التَّجْوِيدِ',from:151,to:160,
 mindmap:MM('Lahn',['Jali',['Salah pada bangunan kata','Haram','Wajib syar\'i']],['Khafi',['Salah pada \'urf/sifat','Khilaf hukumnya','Wajib shina\'i']],['Pendapat lain',['Syar\'i: yang disepakati','Shina\'i: 3 jenis']])});

B({n:151,judul:'Dua macam lahn',
 s1:'وَاللَّحْنُ قِسْمَانِ جَلِيٌّ وَخَفِيْ',s2:'كُلٌّ حَرَامٌ مَعْ خِلَافٍ فِي الْخَفِيْ',
 terjemah:'Lahn ada dua: jali dan khafi; keduanya haram, dengan khilaf pada yang khafi.',
 mufradat:[['اللَّحْن','kesalahan',''],['جَلِيٌّ','jelas',''],['خَفِيْ','samar','']],
 syarah:'**Lahn** secara bahasa: **salah**, menyimpang dari yang benar. Dibagi dua: **jali** (jelas) dan **khafi** (samar).\n\nHukum **lahn jali**: **haram** tanpa khilaf. Hukum **lahn khafi**: diperselisihkan. Sebagian mengharamkan; yang lain, seperti pendapat yang dikuatkan al-Bayan al-Wafi, menganggapnya **makruh** dan menghindarinya termasuk kesempurnaan bacaan.',
 contoh:[],
 nukilan:[WF('وفي حكم اللحن الخفي خلاف عند القراء، والصحيح الذي عليه المحققون أنه يندب للقارئ أن يجتنب اللحن الخفي وهو يعتبر من كمال القراءة وحسن إتقانها ويسمى بالواجب الصناعي وأنه لا يأثم من يقع فيه','Hukum lahn khafi diperselisihkan; menurut kedua pensyarah, yang benar menurut para muhaqqiq: dianjurkan menghindarinya, termasuk kesempurnaan bacaan, disebut wajib shina\'i, dan yang terjatuh padanya tidak berdosa.',59)],
 mindmap:MM('Bait 151',['Jali','Haram (ijma\')'],['Khafi','Khilaf: haram / makruh'])
});

B({n:152,judul:'Lahn jali',
 s1:'أَمَّا الْجَلِيْ فَخَطَأٌ فِي الْمَبْنَى',s2:'خَلَّ بِهِ أَوْ لَا يُخِلُّ الْمَعْنَى',
 terjemah:'Adapun lahn jali, ia kesalahan pada bangunan (kata), baik merusak makna maupun tidak.',
 mufradat:[['الْمَبْنَى','bangunan kata','huruf dan harakat'],['خَلَّ بِهِ','merusak','asalnya أَخَلَّ']],
 syarah:'**Lahn jali**: kesalahan pada **bangunan kata** (huruf atau harakat), **baik mengubah makna atau tidak**. Contoh:\n- Mengganti harakat yang mengubah makna: ﴿أَنْعَمْتَ﴾ dibaca «an‘amtu».\n- Mengganti huruf: ﴿الصِّرَاطَ﴾ dengan ta\', atau ض menjadi د.\n- Mengganti harakat tanpa mengubah makna: ﴿الْحَمْدُ لِلَّهِ﴾ dibaca «al-ḥamda».\n- Menambah atau mengurangi huruf, termasuk memanjangkan yang pendek.',
 contoh:[{ayat:'صِرَاطَ الَّذِينَ أَنْعَمْتَ عَلَيْهِمْ',hl:'أَنْعَمْتَ',surah:'QS. Al-Fatihah: 7',ket:'«an‘amtu» = lahn jali yang merusak makna.'}],
 nukilan:[WF('اللحن الجلي: وهو الخطأ الذي يطرأ على الألفاظ فيخل بالمبنى ويحرم تعمده... ويعرف اللحن الجلي العالم وغير العالم... ويسمى بالواجب الشرعي','Lahn jali: kesalahan pada lafazh yang merusak bangunan kata; haram sengaja melakukannya; diketahui orang alim maupun awam; menghindarinya disebut wajib syar\'i.',58)],
 mindmap:MM('Bait 152',['Jali',['Pada huruf/harakat','Merusak makna atau tidak']],['Contoh',['أَنْعَمْتُ','ت ganti ط','الْحَمْدَ']])
});

B({n:153,judul:'Lahn khafi',
 s1:'أَمَّا الْخَفِيْ فَخَطَأٌ فِي الْعُرْفِ',s2:'مِنْ غَيْرِ إِخْلَالٍ كَتَرْكِ الْوَصْفِ',
 terjemah:'Adapun lahn khafi, ia kesalahan menurut \'urf (para qurra\'), tanpa merusak (bangunan kata), seperti meninggalkan sifat.',
 mufradat:[['الْعُرْف','kebiasaan (qurra\')',''],['تَرْكِ الْوَصْفِ','meninggalkan sifat','']],
 syarah:'**Lahn khafi**: kesalahan yang menyalahi **\'urf qira\'ah** (cara baca yang ditalaqqi) tanpa mengubah bangunan kata. Contohnya:\n- Mengurangi atau melebihkan **ghunnah**.\n- Tidak menyempurnakan **mad** sesuai kadarnya.\n- **Mengulang** getaran ra\' (takrir).\n- Menebalkan lam pada tempat yang bukan tempatnya.\n- Meninggalkan **sifat**, seperti hams atau qalqalah.',
 contoh:[],
 nukilan:[WF('ومن أمثلة اللحن الخفي: ترك توفية الغنات أو الزيادة على مقدارها، وتكرير الراءات، وتطنين النونات، وتغليظ اللامات في غير محله، وعدم ضبط مقادير المدود','Contoh lahn khafi: tidak menyempurnakan ghunnah atau melebihkannya, mengulang ra\', mendengungkan nun berlebihan, menebalkan lam bukan pada tempatnya, dan tidak menjaga kadar mad.',59)],
 mindmap:MM('Bait 153',['Khafi',['Menyalahi \'urf qira\'ah','Bangunan kata utuh']],['Contoh',['Ghunnah kurang/lebih','Mad tak tepat','Takrir ra\'','Sifat ditinggal']])
});

B({n:154,judul:'Siapa yang mengetahui keduanya',
 s1:'لَا يَعْرِفُ الْخَفِيْ سِوَى الْمُجَوِّدِ',s2:'وَيَعْرِفُ الْجَلِيَّ كُلُّ وَاحِدِ',
 terjemah:'Lahn khafi tidak diketahui kecuali oleh ahli tajwid, sedangkan lahn jali diketahui setiap orang.',
 mufradat:[['الْمُجَوِّدِ','ahli tajwid',''],['كُلُّ وَاحِدِ','setiap orang','']],
 syarah:'Perbedaan praktis:\n- **Lahn khafi** hanya diketahui oleh **ahli tajwid** yang mutqin.\n- **Lahn jali** diketahui oleh **semua orang**, termasuk yang bukan ahli tajwid, bila mereka mengenal bahasa atau hafal ayatnya.',
 contoh:[],
 mindmap:MM('Bait 154',['Khafi','Diketahui ahli tajwid'],['Jali','Diketahui semua orang'])
});

B({n:155,judul:'Wajib syar\'i',
 s1:'صِيَانَةُ اللَّفْظِ عَنِ الْجَلِيِّ',s2:'يَدْعُونَهُ بِالْوَاجِبِ الشَّرْعِيِّ',
 terjemah:'Menjaga lafazh dari lahn jali, mereka menamainya wajib syar\'i.',
 mufradat:[['صِيَانَةُ','menjaga',''],['الْوَاجِبِ الشَّرْعِيِّ','wajib syar\'i','berdosa bila ditinggalkan']],
 syarah:'Menjaga bacaan dari **lahn jali** disebut **wajib syar\'i**: yang meninggalkannya **berdosa**, karena dengan itu ia mengubah lafazh Al-Qur\'an.',
 contoh:[],
 mindmap:MM('Bait 155',['Wajib syar\'i','Menjaga dari lahn jali','Berdosa bila ditinggal'])
});

B({n:156,judul:'Wajib shina\'i',
 s1:'وَصَوْنُهُ عَنِ الْخَفِيْ الْمُشَاعْ',s2:'يَدْعُونَهُ بِالْوَاجِبِ الصِّنَاعِيْ',
 terjemah:'Dan menjaganya dari lahn khafi yang tersebar (di kalangan pembaca), mereka menamainya wajib shina\'i.',
 mufradat:[['الْمُشَاعْ','tersebar',''],['الصِّنَاعِيْ','shina\'i','menurut kaidah ilmu (seni) qira\'ah']],
 syarah:'Menjaga bacaan dari **lahn khafi** disebut **wajib shina\'i**: wajib menurut **kaidah ilmu** qira\'ah. Menurut sebagian ulama, yang meninggalkannya tercela di kalangan ahli qira\'ah, tetapi tidak berdosa secara syar\'i. Pendapat lain mengharamkan sebagiannya (bait 151).',
 contoh:[],
 mindmap:MM('Bait 156',['Wajib shina\'i','Menjaga dari lahn khafi','Tercela menurut ahli qira\'ah'])
});

B({n:157,judul:'Pendapat lain tentang wajib syar\'i',
 s1:'وَقِيلَ إِنَّ الْوَاجِبَ الشَّرْعِيَّا',s2:'مَا فِيهِ إِجْمَاعُهُمُ سَوِيَّا',
 terjemah:'Dikatakan (juga) bahwa wajib syar\'i ialah apa yang padanya mereka semua sepakat.',
 mufradat:[['قِيلَ','dikatakan','pendapat lain'],['إِجْمَاعُهُمُ','kesepakatan mereka','para qurra\'']],
 syarah:'Pendapat kedua: **wajib syar\'i** adalah semua yang **disepakati** para qurra\', seperti izhar, idgham, ikhfa\', iqlab, memanjangkan yang disepakati panjang, dan memendekkan yang disepakati pendek. Menyalahinya berdosa.\n\nMenurut pendapat ini, sebagian lahn khafi (yang menyalahi ijma\') termasuk haram.',
 contoh:[],
 nukilan:[WF('ثم أشار الناظم إلى قول آخر في الواجب الشرعي وهو ما أجمع القراء عليه كالإظهار والإدغام والإخفاء والإقلاب وقصر ما أجمع على قصره ومد ما أجمع على مده','Nazhim menyebut pendapat lain: wajib syar\'i adalah yang disepakati para qurra\', seperti izhar, idgham, ikhfa\', iqlab, memendekkan yang disepakati pendek, dan memanjangkan yang disepakati panjang.',59)],
 mindmap:MM('Bait 157',['Pendapat 2',['Wajib syar\'i = yang disepakati qurra\'','Izhar, idgham, ikhfa\', iqlab, mad']])
});

B({n:158,judul:'Wajib shina\'i: tiga jenis',
 s1:'وَالْوَاجِبُ الثَّانِي أَيِ الصِّنَاعِيْ',s2:'عَلَى ثَلَاثَةٍ مِنَ الْأَنْوَاعِ',
 terjemah:'Dan wajib yang kedua, yakni shina\'i, ada tiga jenis.',
 mufradat:[['الثَّانِي','yang kedua',''],['الْأَنْوَاع','jenis-jenis','']],
 syarah:'Menurut pendapat kedua ini, **wajib shina\'i** mencakup **tiga jenis**, dirinci pada dua bait berikut.',
 contoh:[],
 mindmap:MM('Bait 158',['Wajib shina\'i','3 jenis'])
});

B({n:159,judul:'Jenis pertama: mengajar',
 s1:'تَعْلِيمُ مَنْ بِطَبْعِهِ يُجِيدُ',s2:'قِرَاءَةً أَوْ شَأْنُهُ التَّقْلِيدُ',
 terjemah:'(Yaitu) mengajarkan (istilah tajwid kepada) orang yang secara tabiat sudah bagus bacaannya, atau yang kebiasaannya meniru (gurunya dengan tepat).',
 mufradat:[['بِطَبْعِهِ يُجِيدُ','bagus secara tabiat',''],['التَّقْلِيدُ','meniru','']],
 syarah:'1. **Mempelajari kaidah dan istilah tajwid** bagi orang yang bacaannya sudah benar secara tabiat (karena lisannya Arab fasih) atau karena meniru gurunya dengan tepat.\n\nOrang seperti itu tidak berdosa bila tidak mempelajari istilah-istilah tajwid, selama bacaannya benar. Mempelajari teorinya adalah wajib shina\'i, bukan syar\'i.',
 contoh:[],
 nukilan:[WF('النوع الأول: تعليم أحكام التجويد لمن عنده سليقة سليمة وأداء متميز أو لمن يقلد هذه الأحكام تقليداً دقيقاً من دون أن يخل بشيء منها','Jenis pertama: mengajarkan hukum tajwid kepada orang yang punya lisan fasih dan bacaan bagus, atau yang menirukan hukum-hukum itu dengan tepat tanpa mengurangi sedikit pun.',60)],
 mindmap:MM('Bait 159',['1. Teori tajwid',['Bagi yang fasih secara tabiat','Atau peniru yang tepat']])
});

B({n:160,judul:'Jenis kedua dan ketiga: waqaf dan khilaf qurra\'',
 s1:'أَوْ كَانَ مِنْ حُكْمِ الْوُقُوفِ يُدْرَى',s2:'أَوْ مِنْ مَسَائِلِ اخْتِلَافِ الْقُرَّا',
 terjemah:'Atau (yang) diketahui dari hukum waqaf, atau dari masalah-masalah perbedaan qurra\'.',
 mufradat:[['حُكْمِ الْوُقُوفِ','hukum waqaf',''],['اخْتِلَافِ الْقُرَّا','perbedaan qurra\'','']],
 syarah:'2. **Hukum waqaf** (selain yang merusak makna): mengetahui waqaf tam, kafi, hasan, dan qabih. Tidak ada waqaf yang wajib atau haram secara syar\'i kecuali karena sebab (bait 213).\n3. **Masalah-masalah khilaf qurra\'**: memilih satu wajah dan konsisten dengannya, tidak mencampur riwayat (talfiq) dalam satu bacaan.\n\nAl-Bayan al-Wafi menyimpulkan: menurut pendapat ini, lahn jali haram, sedangkan lahn khafi sebagian haram dan sebagian makruh.',
 contoh:[],
 nukilan:[WF('وعلى هذا القول الأخير في تفسير اللحن الجلي والخفي فإن حكم اللحن الجلي التحريم وحكم اللحن الخفي أن بعضه حرام وبعضه مكروه','Menurut pendapat terakhir ini, lahn jali haram, sedangkan lahn khafi sebagian haram dan sebagian makruh.',60)],
 mindmap:MM('Bait 160',['2. Hukum waqaf'],['3. Khilaf qurra\'','Tidak talfiq'],['Kesimpulan',['Jali: haram','Khafi: haram / makruh']])
});

BAB({id:'arkan',title:'Rukun Qira\'ah',ar:'بَابُ أَرْكَانِ الْقُرْءَانِ',from:161,to:162,
 mindmap:MM('3 rukun',['Sesuai nahwu (bahasa Arab)'],['Sesuai rasm mushaf Utsmani'],['Sanad shahih (mutawatir)'])});

B({n:161,judul:'Tiga rukun Al-Qur\'an',
 s1:'اعْلَمْ أَخِي بِأَنَّ لِلْقُرْءَانِ',s2:'ثَلَاثَةً تَأْتِي مِنَ الْأَرْكَانِ',
 terjemah:'Ketahuilah, wahai saudaraku, bahwa Al-Qur\'an (bacaan yang diterima) memiliki tiga rukun.',
 mufradat:[['الْأَرْكَان','rukun-rukun','syarat diterimanya qira\'ah']],
 syarah:'Suatu qira\'ah diterima sebagai Al-Qur\'an bila memenuhi **tiga rukun**. Bila salah satunya hilang, qira\'ah itu disebut **syadzdzah**.\n\nAl-Bayan al-Wafi mencatat: riwayat mereka untuk bab ini dua bait, sedangkan edisi Syaikh Samur tiga bait.',
 contoh:[],
 nukilan:[WF('هناك فرق بين ما روى الشيخ سمور وما روينا من حيث المحتوى وعدد الأبيات، فعدد الأبيات لدى الشيخ سمور ثلاثة وعلى ما روينا بيتان','Ada perbedaan antara riwayat Syaikh Samur dan riwayat kami: pada Samur tiga bait, pada kami dua bait.',61)],
 mindmap:MM('Bait 161',['3 rukun'],['Hilang satu','Syadzdzah'])
});

B({n:162,judul:'Rincian tiga rukun',
 s1:'تَوَافُقَ النَّحْوِ وَخَطَّ الْمُصْحَفِ',s2:'وَصِحَّةَ الْإِسْنَادِ فِيمَا تَعْرِفِ',
 terjemah:'Kesesuaian dengan nahwu, (kesesuaian dengan) tulisan mushaf, dan sahihnya sanad, pada apa yang engkau ketahui.',
 mufradat:[['النَّحْو','kaidah bahasa Arab',''],['خَطَّ الْمُصْحَفِ','rasm mushaf Utsmani',''],['صِحَّةَ الْإِسْنَادِ','sanad yang sahih','']],
 syarah:'1. **Sesuai kaidah bahasa Arab** (nahwu), walau dari satu sisi.\n2. **Sesuai rasm salah satu mushaf Utsmani**, walau secara ihtimal (kemungkinan).\n3. **Sanadnya sahih**, bersambung kepada Rasulullah ﷺ. Al-Bayan al-Wafi menegaskan: yang dimaksud **mutawatir**; menurut para muhaqqiq, sanad ahad tidak cukup untuk menetapkan Al-Qur\'an.\n\nIbnul Jazari merangkumnya dalam Thayyibah: «فَكُلُّ مَا وَافَقَ وَجْهَ نَحْوِ ... وَكَانَ لِلرَّسْمِ احْتِمَالًا يَحْوِي ... وَصَحَّ إِسْنَادًا هُوَ الْقُرْآنُ».',
 contoh:[{ayat:'مَالِكِ يَوْمِ الدِّينِ',hl:'مَالِكِ',surah:'QS. Al-Fatihah: 4',ket:'«Mālik/Malik»: rasm tanpa alif memuat keduanya.'}],
 nukilan:[WF('الثالث: صحة الإسناد والمقصود هنا السند المتواتر ولا يكفي عند المحققين','Rukun ketiga: sanad yang sahih, yakni sanad mutawatir; menurut para muhaqqiq (sanad ahad) tidak cukup.',61)],
 mindmap:MM('Bait 162',['1. Nahwu'],['2. Rasm Utsmani','Walau ihtimal'],['3. Sanad sahih','Mutawatir']),
 syaikh:SYS([{t:'Tiga rukun',k:'Syaikh merinci: sesuai kaidah bahasa Arab (yang fasih maupun masyhur), sesuai rasm salah satu mushaf Utsmani walau secara ihtimal, dan sanad sahih lagi mutawatir sampai Rasulullah ﷺ.'}])
});

BAB({id:'tafkhim',title:'Martabat Tafkhim',ar:'بَابُ مَرَاتِبِ التَّفْخِيمِ',from:163,to:166,
 mindmap:MM('Huruf isti\'la\'',['خ ص ض غ ط ق ظ'],['5 martabat',['Fathah + alif','Fathah','Dhammah','Sukun setelah kasrah','Kasrah']],['Sukun setelah fathah/dhammah','Ikut fathah / dhammah'])});

B({n:163,judul:'Huruf isti\'la\' ditebalkan bertingkat',
 s1:'وَفَخِّمِ اسْتِعْلَا بِتَرْتِيبٍ يَفِي',s2:'«طِبْ ضَيْفَ صِدْقٍ ظَلَّ قُلْ غَيْرَ خَفِي»',
 terjemah:'Tebalkanlah (huruf) isti\'la\' dengan urutan yang memadai: «ṭib ḍaifa ṣidqin ẓalla qul ghaira khafī».',
 mufradat:[['بِتَرْتِيبٍ','dengan urutan','bertingkat'],['طِبْ ضَيْفَ صِدْقٍ ظَلَّ قُلْ غَيْرَ خَفِي','huruf isti\'la\'','ط ض ص ظ ق غ خ']],
 syarah:'**Tafkhim** secara bahasa: menggemukkan; secara istilah: membuat huruf **tebal** sehingga bunyinya memenuhi mulut.\n\nHuruf isti\'la\' (7) adalah huruf awal setiap kata dalam «**طِبْ ضَيْفَ صِدْقٍ ظَلَّ قُلْ غَيْرَ خَفِي**»: ط ض ص ظ ق غ خ. Semuanya **selalu tebal**, tetapi **bertingkat**. Yang paling tebal adalah huruf ithbaq (ص ض ط ظ).',
 contoh:[],
 nukilan:[WF('ويترتب على استعلاء هذه الحروف تفخيمها، ومنها ما يكون أشد تفخيماً وهي حروف الإطباق: الصاد والضاد والطاء والظاء','Akibat isti\'la\', huruf-huruf ini ditebalkan; yang paling tebal adalah huruf ithbaq: ص ض ط ظ.',62)],
 mindmap:MM('Bait 163',['Isti\'la\'','طِبْ ضَيْفَ صِدْقٍ ظَلَّ قُلْ غَيْرَ خَفِي'],['Paling tebal','Ithbaq: ص ض ط ظ'])
});

B({n:164,judul:'Martabat pertama dan kedua',
 s1:'أَشَدُّهَا الْمَفْتُوحُ بَعْدَهُ أَلِفْ',s2:'وَدُونَهُ الْمَفْتُوحُ مِنْ غَيْرِ أَلِفْ',
 terjemah:'Yang paling tebal: yang berharakat fathah dan sesudahnya alif; di bawahnya yang berfathah tanpa alif.',
 mufradat:[['أَشَدُّهَا','paling kuat','martabat 1'],['دُونَهُ','di bawahnya','martabat 2']],
 syarah:'1. **Fathah diikuti alif**: ﴿طَابَ﴾، ﴿قَالَ﴾، ﴿الصَّابِرِينَ﴾، ﴿خَالِدِينَ﴾.\n2. **Fathah tanpa alif**: ﴿طَبَعَ﴾، ﴿ضَرَبَ﴾، ﴿خَلَقَ﴾، ﴿قَتَلَ﴾.',
 contoh:[{ayat:'خَالِدِينَ فِيهَا',hl:'خَالِدِينَ',surah:'QS. Al-Baqarah: 162',ket:'Martabat 1.'},{ayat:'خَلَقَ الْإِنْسَانَ',hl:'خَلَقَ',surah:'QS. Al-\'Alaq: 2',ket:'Martabat 2.'}],
 mindmap:MM('Bait 164',['1. Fathah + alif','قَالَ'],['2. Fathah','خَلَقَ'])
});

B({n:165,judul:'Martabat ketiga hingga kelima',
 s1:'مَضْمُومُهَا وَسَاكِنٌ عَنْ كَسْرِ',s2:'مَكْسُورُهَا فَخَمْسَةٌ بِالْحَصْرِ',
 terjemah:'(Lalu) yang berdhammah, (lalu) yang sukun setelah kasrah, (lalu) yang berkasrah; maka (martabatnya) lima secara terbatas.',
 mufradat:[['مَضْمُومُهَا','yang berdhammah','martabat 3'],['سَاكِنٌ عَنْ كَسْرِ','sukun setelah kasrah','martabat 4'],['مَكْسُورُهَا','yang berkasrah','martabat 5']],
 syarah:'3. **Dhammah**: ﴿قُتِلَ﴾، ﴿يَقُولُ﴾، ﴿ضُرِبَتْ﴾.\n4. **Sukun setelah kasrah**: ﴿إِطْعَامٌ﴾، ﴿اقْتَرَبَ﴾.\n5. **Kasrah**: ﴿قِيلَ﴾، ﴿طِبَاقًا﴾، ﴿خِيَانَةً﴾. Inilah tafkhim terendah (tafkhim nisbi), tetapi tetap tebal, tidak tipis.\n\nSusunan nazhim menempatkan **sukun setelah kasrah** sebagai martabat tersendiri sebelum kasrah. Al-Bayan al-Wafi menggabungkannya dengan martabat kasrah.',
 contoh:[{ayat:'اقْتَرَبَتِ السَّاعَةُ',hl:'اقْتَرَبَتِ',surah:'QS. Al-Qamar: 1',ket:'Sukun setelah kasrah.'},{ayat:'وَإِذَا قِيلَ لَهُمْ',hl:'قِيلَ',surah:'QS. Al-Baqarah: 11',ket:'Kasrah: tafkhim paling rendah.'}],
 nukilan:[WF('وإن كان قبل حرف الاستعلاء حرف مكسور ألحق بمرتبة المكسور وهي المرتبة الخامسة، ومن أمثلته «إطعام» «اقترب»','Bila huruf isti\'la\' sukun didahului kasrah, ia digabungkan ke martabat kasrah (martabat kelima), seperti «iṭ‘ām» dan «iqtaraba».',63)],
 mindmap:MM('Bait 165',['3. Dhammah','يَقُولُ'],['4. Sukun setelah kasrah','اقْتَرَبَ'],['5. Kasrah','قِيلَ']),
 syaikh:SYS([{t:'Lima martabat',k:'Syaikh menyebut lima martabat menurut tahqiq Ibnul Jazari: fathah dengan alif (خَالِدِينَ), fathah tanpa alif (خَلَقَ), dhammah (يَقُولُ), sukun (يَخْلُقُ), dan kasrah (خِيَانَةً), yang terakhir disebut tafkhim nisbi.'}])
});

B({n:166,judul:'Sukun setelah fathah atau dhammah',
 s1:'وَسَاكِنٌ عَنْ فَتْحَةٍ كَفَتْحَةِ',s2:'وَسَاكِنٌ عَنْ ضَمَّةٍ كَضَمَّةِ',
 terjemah:'Yang sukun setelah fathah seperti fathah, dan yang sukun setelah dhammah seperti dhammah.',
 mufradat:[['عَنْ فَتْحَةٍ','setelah fathah',''],['عَنْ ضَمَّةٍ','setelah dhammah','']],
 syarah:'Huruf isti\'la\' **sukun** mengikuti harakat sebelumnya:\n- Setelah **fathah**: setingkat fathah (martabat 2): ﴿يَطْبَعُ﴾، ﴿أَصْبَرَهُمْ﴾.\n- Setelah **dhammah**: setingkat dhammah (martabat 3): ﴿يُقْتَلُونَ﴾، ﴿يُطْعِمُونَ﴾.\n\nYang sukun setelah kasrah sudah disebut di bait sebelumnya.',
 contoh:[{ayat:'يَخْلُقُ مَا يَشَاءُ',hl:'يَخْلُقُ',surah:'QS. Al-Ma\'idah: 17',ket:'Sukun setelah fathah.'},{ayat:'وَيُطْعِمُونَ الطَّعَامَ',hl:'يُطْعِمُونَ',surah:'QS. Al-Insan: 8',ket:'Sukun setelah dhammah.'}],
 mindmap:MM('Bait 166',['Sukun ← fathah','= fathah'],['Sukun ← dhammah','= dhammah'])
});

BAB({id:'tarqiq',title:'Tarqiq, Alif & Lafzhul Jalalah',ar:'بَابُ التَّرْقِيقِ',from:167,to:168,
 mindmap:MM('Tarqiq',['Huruf istifal','Tipis'],['Alif','Ikut huruf sebelumnya'],['Lam jalalah',['Fathah/dhammah → tebal','Kasrah → tipis']])});

B({n:167,judul:'Huruf istifal tipis; alif mengikuti',
 s1:'كُلَّ حُرُوفِ الِاسْتِفَالِ رَقِّقِ',s2:'وَالْأَلِفَ اتْبَعْهَا لِحَرْفٍ سَابِقِ',
 terjemah:'Tipiskanlah semua huruf istifal; dan alif, ikutkanlah ia pada huruf sebelumnya.',
 mufradat:[['رَقِّقِ','tipiskanlah',''],['اتْبَعْهَا','ikutkanlah','']],
 syarah:'**Tarqiq** secara bahasa: menipiskan; secara istilah: membuat huruf **tipis** sehingga bunyinya tidak memenuhi mulut.\n\n- Semua **huruf istifal** pada asalnya **tipis**, kecuali **lam** jalalah dan **ra\'** yang punya rincian (bait 168–177).\n- **Alif** tidak punya sifat tebal–tipis sendiri. Ia **mengikuti huruf sebelumnya**: tebal pada ﴿قَالَ﴾، ﴿طَالَ﴾، ﴿اللَّهُ﴾ (setelah lam tebal); tipis pada ﴿السَّمَاءِ﴾، ﴿بِسْمِ اللَّهِ﴾ (setelah lam tipis).\n\nAl-Bayan al-Wafi mengingatkan: huruf tipis yang **berdampingan dengan huruf tebal** perlu dijaga agar tidak ikut tebal, seperti alif, lam, ha\', mim, dan dal dalam ﴿الْحَمْدُ﴾.',
 contoh:[{ayat:'قَالَ',hl:'قَالَ',surah:'QS. Al-Baqarah: 30',ket:'Alif tebal mengikuti qaf.'},{ayat:'وَالسَّمَاءِ وَمَا بَنَاهَا',hl:'السَّمَاءِ',surah:'QS. Asy-Syams: 5',ket:'Alif tipis mengikuti mim.'}],
 nukilan:[WF('ثم يأمر بإعطاء الألف حكم الحرف الذي قبلها تفخيماً وترقيقاً، فإذا كان قبل حرف الألف حرف مفخم فيفخم حرف الألف ومثاله «قائل»... وإذا كان قبل حرف الألف حرف مرقق فيرقق ومثاله «السماء»','Nazhim memerintahkan memberi alif hukum huruf sebelumnya: tebal bila sebelumnya huruf tebal («qā\'il»), tipis bila sebelumnya huruf tipis («as-samā\'»).',64)],
 mindmap:MM('Bait 167',['Istifal','Tipis'],['Alif',['Ikut huruf sebelum','قَالَ: tebal','السَّمَاء: tipis']])
});

B({n:168,judul:'Lam lafzhul jalalah',
 s1:'وَاللَّهَ فَخِّمْ بَعْدَ فَتْحَةٍ وَضَمْ',s2:'لَا بَعْدَ كَسْرٍ نَحْوُ عَبْدُ اللَّهِ عَمْ',
 terjemah:'Dan (lam) lafzhul jalalah tebalkanlah setelah fathah dan dhammah, tidak setelah kasrah; seperti «‘abdullāh», (hukum ini) umum.',
 mufradat:[['بَعْدَ فَتْحَةٍ وَضَمْ','setelah fathah dan dhammah',''],['عَبْدُ اللَّهِ','hamba Allah','setelah dhammah: tebal'],['عَمْ','umum','']],
 syarah:'**Lam lafzhul jalalah** (اللَّه, termasuk ﴿اللَّهُمَّ﴾):\n- **Tafkhim** setelah **fathah** atau **dhammah**: ﴿قَالَ اللَّهُ﴾، ﴿عَبْدُ اللَّهِ﴾، ﴿رُسُلُ اللَّهِ﴾. Juga ketika memulai bacaan dengan lafzhul jalalah, karena hamzah washalnya berfathah.\n- **Tarqiq** setelah **kasrah**, baik asli maupun \'aridh: ﴿بِسْمِ اللَّهِ﴾، ﴿قُلِ اللَّهُمَّ﴾، ﴿أَحَدٌ ۝ اللَّهُ﴾ (washal, tanwin dikasrah).\n\nIbnul Jazari menukil ijma\' qurra\' atas tafkhim setelah fathah dan dhammah. Termasuk fathah **hukmi**: ﴿آللَّهُ﴾ (ibdal maupun tashil).\n\nPerhatian: yang ditebalkan hanya **lam**; **ha\'** lafzhul jalalah tetap tipis.',
 contoh:[{ayat:'قَالَ اللَّهُ',hl:'اللَّهُ',surah:'QS. Ali \'Imran: 55',ket:'Setelah fathah: tebal.'},{ayat:'بِسْمِ اللَّهِ',hl:'اللَّهِ',surah:'QS. Al-Fatihah: 1',ket:'Setelah kasrah: tipis.'},{ayat:'قُلْ هُوَ اللَّهُ أَحَدٌ ۝ اللَّهُ الصَّمَدُ',hl:'أَحَدٌ ۝ اللَّهُ',surah:'QS. Al-Ikhlash: 1–2',ket:'Washal: kasrah \'aridh → tipis.'}],
 nukilan:[WF('وقد نقل الإمام ابن الجزري الإجماع على ما تقدم بقوله: أجمع القراء وأئمة أهل الأداء على تغليظ اللام من اسم الله تعالى إذا كان بعد فتحة أو ضمة سواء كان في حالة الوصل أو مبدوءاً به','Ibnul Jazari menukil ijma\': semua qurra\' dan imam ada\' sepakat menebalkan lam lafzhul jalalah setelah fathah atau dhammah, baik ketika washal maupun ketika dimulai.',66),WF('ومما ينبغي التنبيه إليه أن على القارئ أن يحترز من تفخيم الهاء من لفظ الجلالة عند النطق بها','Perlu diingat: pembaca harus menjaga agar ha\' lafzhul jalalah tidak ikut ditebalkan.',66)],
 mindmap:MM('Bait 168',['Tebal',['Setelah fathah','Setelah dhammah','Fathah hukmi: آللَّهُ']],['Tipis',['Setelah kasrah asli','Setelah kasrah \'aridh']],['Ha\'','Tetap tipis'])
});

BAB({id:'ra',title:'Hukum Ra\'',ar:'بَابُ الرَّاءِ',from:169,to:177,
 mindmap:MM('Ra\'',['Tarqiq',['Kasrah','Sukun setelah kasrah asli bersambung, tanpa isti\'la\' sesudahnya','Waqaf: setelah kasrah / ya\' sukun / sukun setelah kasrah']],['Khilaf',['فِرْقٍ','الْقِطْرِ: tarqiq','مِصْرَ: tafkhim','يَسْرِ، نُذُرِ: tarqiq']],['Tafkhim','Fathah, dhammah, sukun setelahnya'],['Raum','Ikut washal'],['Takrir','Disembunyikan'])});

B({n:169,judul:'Ra\' tipis: kasrah dan sukun setelah kasrah',
 s1:'وَرَقِّقِ الرَّا حَالَ الِانْكِسَارِ',s2:'وَحَالَ إِسْكَانٍ عَنِ انْكِسَارِ',
 terjemah:'Tipiskanlah ra\' ketika berkasrah, dan ketika sukun setelah kasrah,',
 mufradat:[['حَالَ الِانْكِسَارِ','ketika berkasrah',''],['إِسْكَانٍ عَنِ انْكِسَارِ','sukun setelah kasrah','']],
 syarah:'Ra\' dibaca **tipis** dalam dua keadaan pokok:\n1. Ra\' **berkasrah**, di mana pun letaknya: ﴿رِجَالٌ﴾، ﴿فِي الرِّقَابِ﴾.\n2. Ra\' **sukun setelah kasrah**, dengan syarat-syarat pada bait berikut: ﴿مِرْيَةٍ﴾، ﴿فِرْعَوْنَ﴾، ﴿الْفِرْدَوْسَ﴾.\n\nMenurut jumhur, asal ra\' adalah **tafkhim**; tarqiq hanya karena sebab.',
 contoh:[{ayat:'رِجَالٌ لَا تُلْهِيهِمْ',hl:'رِجَالٌ',surah:'QS. An-Nur: 37',ket:'Ra\' berkasrah.'},{ayat:'إِلَى فِرْعَوْنَ',hl:'فِرْعَوْنَ',surah:'QS. Thaha: 24',ket:'Ra\' sukun setelah kasrah asli.'}],
 nukilan:[WF('وقد اختلف القراء هل الأصل في الراء أنها مفخمة أم مرققة، فذهب الجمهور إلى أن الأصل فيها التفخيم','Qurra\' berbeda tentang asal ra\', tebal atau tipis; jumhur berpendapat asalnya tebal.',68)],
 mindmap:MM('Bait 169',['Tarqiq',['Ra\' berkasrah','Ra\' sukun setelah kasrah (bersyarat)']],['Asal ra\'','Tafkhim (jumhur)'])
});

B({n:170,judul:'Syarat tarqiq ra\' sukun',
 s1:'إِنْ كَانَ أَصْلِيًّا وَمَوْصُولًا بِهَا',s2:'وَلَيْسَ عُلْوٌ بَعْدُ فِي كِلْمَتِهَا',
 terjemah:'(Yaitu) bila (kasrahnya) asli, bersambung dengannya (dalam satu kata), dan tidak ada (huruf) isti\'la\' sesudahnya dalam katanya.',
 mufradat:[['أَصْلِيًّا','asli','bukan kasrah hamzah washal'],['مَوْصُولًا','bersambung','satu kata'],['عُلْوٌ','isti\'la\'','']],
 syarah:'Ra\' sukun setelah kasrah ditipiskan dengan **tiga syarat**:\n1. Kasrahnya **asli**, bukan \'aridh. Kasrah hamzah washal tidak dihitung: ﴿ارْجِعُوا﴾، ﴿ارْكَعُوا﴾ → **tebal**.\n2. Kasrah dan ra\' **dalam satu kata**. Bila terpisah, tebal: ﴿الَّذِي ارْتَضَى﴾، ﴿رَبِّ ارْجِعُونِ﴾.\n3. **Tidak ada huruf isti\'la\'** (yang tidak berkasrah) sesudahnya dalam satu kata. Bila ada, tebal: ﴿قِرْطَاسٍ﴾، ﴿مِرْصَادًا﴾، ﴿فِرْقَةٍ﴾. Bila isti\'la\' di kata lain, tetap tipis: ﴿أَنْذِرْ قَوْمَكَ﴾.',
 contoh:[{ayat:'إِنَّ جَهَنَّمَ كَانَتْ مِرْصَادًا',hl:'مِرْصَادًا',surah:'QS. An-Naba\': 21',ket:'Ada isti\'la\' sesudahnya: tebal.'},{ayat:'ارْجِعُوا إِلَى أَبِيكُمْ',hl:'ارْجِعُوا',surah:'QS. Yusuf: 81',ket:'Kasrah \'aridh: tebal.'},{ayat:'أَنْ أَنْذِرْ قَوْمَكَ',hl:'أَنْذِرْ قَوْمَكَ',surah:'QS. Nuh: 1',ket:'Isti\'la\' di kata lain: tipis.'}],
 nukilan:[WF('الأول: أن تكون الراء وحرف الاستعلاء في كلمة واحدة، فإن كانا في كلمتين رققت بلا خلاف ومثاله «أن أنذر قومك»','Syarat tafkhim karena isti\'la\': ra\' dan huruf isti\'la\' dalam satu kata; bila di dua kata, ra\' ditipiskan tanpa khilaf, seperti «an anżir qaumak».',71)],
 mindmap:MM('Bait 170',['Syarat tarqiq',['Kasrah asli','Satu kata','Tanpa isti\'la\' sesudahnya']],['Tebal',['ارْجِعُوا','رَبِّ ارْجِعُونِ','قِرْطَاس، مِرْصَاد']])
});

B({n:171,judul:'Khilaf pada فِرْقٍ',
 s1:'وَفِرْقٍ الْخِلَافُ فِيهِ مُشْتَهَرْ',s2:'لِأَنَّ الِاسْتِعْلَاءَ بَعْدَهَا انْكَسَرْ',
 terjemah:'Dan pada «firqin» khilafnya masyhur, karena (huruf) isti\'la\' sesudahnya berkasrah.',
 mufradat:[['فِرْقٍ','bagian (lautan)','QS. Asy-Syu\'ara\': 63'],['انْكَسَرْ','berkasrah','']],
 syarah:'﴿**فَكَانَ كُلُّ فِرْقٍ كَالطَّوْدِ الْعَظِيمِ**﴾: ra\' sukun setelah kasrah, sesudahnya qaf (isti\'la\') tetapi **berkasrah**. Dua wajah sah:\n- **Tarqiq**: karena kasrah qaf melemahkan isti\'la\'-nya, dan ra\' berada di antara dua kasrah. Ini pendapat jumhur dan **didahulukan dalam ada\'**.\n- **Tafkhim**: karena tetap ada huruf isti\'la\' sesudahnya.\n\nBila waqaf, ra\' tetap mengikuti wajah washalnya.',
 contoh:[{ayat:'فَكَانَ كُلُّ فِرْقٍ كَالطَّوْدِ الْعَظِيمِ',hl:'فِرْقٍ',surah:'QS. Asy-Syu\'ara\': 63',ket:'Tarqiq (didahulukan) / tafkhim.'}],
 nukilan:[WF('القول الأول: ترقيق الراء وهو قول جمهور القراء وهو المقدم أداء، والقول الثاني: تفخيم الراء وهو قول البعض... والوجهان صحيحان مقروء بهما','Pendapat pertama: tarqiq, pendapat jumhur qurra\' dan didahulukan dalam ada\'; pendapat kedua: tafkhim. Kedua wajah sahih dan dibaca.',69)],
 mindmap:MM('Bait 171',['فِرْقٍ',['Tarqiq: didahulukan','Tafkhim']]),
 syaikh:SYS([{t:'فِرْقٍ dan thariq',k:'Dari thariq asy-Syathibiyyah dua wajah boleh, tarqiq lebih diutamakan. Bagi yang membaca **qashr munfashil** dari ath-Thayyibah, yang boleh hanya **tafkhim** (sesuai Risalah bait 277).'}])
});

B({n:172,judul:'Tarqiq ketika waqaf',
 s1:'وَرَقِّقَنْ وَقْفًا بُعَيْدَ الْكَسْرِ',s2:'أَوْ يَا سَكَنْ أَوْ سَاكِنٍ عَنْ كَسْرِ',
 terjemah:'Tipiskanlah (ra\') ketika waqaf, tepat setelah kasrah, atau (setelah) ya\' sukun, atau (setelah) huruf sukun yang (didahului) kasrah.',
 mufradat:[['بُعَيْدَ الْكَسْرِ','tepat setelah kasrah',''],['يَا سَكَنْ','ya\' sukun',''],['سَاكِنٍ عَنْ كَسْرِ','sukun setelah kasrah','']],
 syarah:'Ra\' yang disukunkan **karena waqaf** ditipiskan bila sebelumnya:\n1. **Kasrah**: ﴿قُدِرَ﴾، ﴿فَقَدَّرَ﴾ (ketika berhenti pada kata yang ra\'nya didahului kasrah).\n2. **Ya\' sukun** (mad atau lin): ﴿قَدِيرٌ﴾، ﴿خَبِيرٌ﴾، ﴿لَا ضَيْرَ﴾.\n3. **Huruf sukun (bukan isti\'la\') setelah kasrah**: ﴿الذِّكْرِ﴾، ﴿حِجْرٍ﴾، ﴿السِّحْرَ﴾.\n\nBila huruf sukunnya isti\'la\', ada khilaf (bait 173).',
 contoh:[{ayat:'إِنَّ اللَّهَ عَلَى كُلِّ شَيْءٍ قَدِيرٌ',hl:'قَدِيرٌ',surah:'QS. Al-Baqarah: 20',ket:'Waqaf setelah ya\' sukun: tipis.'},{ayat:'هَلْ فِي ذَلِكَ قَسَمٌ لِذِي حِجْرٍ',hl:'حِجْرٍ',surah:'QS. Al-Fajr: 5',ket:'Sukun setelah kasrah: tipis.'}],
 mindmap:MM('Bait 172',['Waqaf: tipis bila sebelum ra\'',['Kasrah','Ya\' sukun','Sukun (istifal) setelah kasrah']])
});

B({n:173,judul:'الْقِطْرِ dan مِصْرَ',
 s1:'وَالْخُلْفُ فِي الْقِطْرِ وَفِي مِصْرَ أَتَى',s2:'وَاخْتِيرَ مَا فِي وَصْلٍ كُلٌّ ثَبَتَا',
 terjemah:'Khilaf datang pada «al-qiṭr» dan pada «miṣr»; yang dipilih adalah apa yang tetap pada washal masing-masing.',
 mufradat:[['الْقِطْرِ','tembaga','QS. Saba\': 12'],['مِصْرَ','Mesir','tanpa tanwin'],['اخْتِيرَ','dipilih','']],
 syarah:'Ketika waqaf pada ﴿**الْقِطْرِ**﴾ dan ﴿**مِصْرَ**﴾ (tanpa tanwin), ra\' sukun setelah huruf isti\'la\' sukun yang didahului kasrah. Kedua wajah boleh, tetapi yang **dipilih** mengikuti keadaan **washal**:\n- ﴿الْقِطْرِ﴾: ketika washal ra\' **berkasrah** → waqaf **tarqiq**.\n- ﴿مِصْرَ﴾: ketika washal ra\' **berfathah** → waqaf **tafkhim**.\n\nIni pilihan Ibnul Jazari.',
 contoh:[{ayat:'وَأَسَلْنَا لَهُ عَيْنَ الْقِطْرِ',hl:'الْقِطْرِ',surah:'QS. Saba\': 12',ket:'Waqaf: tarqiq dipilih.'},{ayat:'ادْخُلُوا مِصْرَ إِنْ شَاءَ اللَّهُ',hl:'مِصْرَ',surah:'QS. Yusuf: 99',ket:'Waqaf: tafkhim dipilih.'}],
 nukilan:[WF('وفيهما عند القراء وجهان جائزان هما الترقيق والتفخيم مع ترجيح الترقيق في «قطر» وترجيح التفخيم في «مصر» موافقة لحالة الوصل فيهما','Keduanya memiliki dua wajah, tarqiq dan tafkhim; tarqiq lebih kuat pada «al-qiṭr» dan tafkhim lebih kuat pada «miṣr», mengikuti keadaan washal.',70)],
 mindmap:MM('Bait 173',['الْقِطْرِ','Washal kasrah → tarqiq'],['مِصْرَ','Washal fathah → tafkhim'])
});

B({n:174,judul:'Ra\' tebal',
 s1:'وَبَعْدَ فَتْحٍ وَانْضِمَامٍ فَخِّمَا',s2:'أَوْ بَعْدَ سَاكِنٍ أَتَى بَعْدَهُمَا',
 terjemah:'Setelah fathah dan dhammah tebalkanlah, atau setelah huruf sukun yang datang setelah keduanya.',
 mufradat:[['انْضِمَامٍ','dhammah',''],['سَاكِنٍ أَتَى بَعْدَهُمَا','sukun setelah fathah/dhammah','']],
 syarah:'Ra\' **tebal** (ketika sukun, asli maupun karena waqaf) bila sebelumnya:\n- **Fathah**: ﴿يَرْجِعُونَ﴾، ﴿وَالْفَجْرِ﴾ (sukun setelah fathah).\n- **Dhammah**: ﴿الْقُرْآنُ﴾، ﴿فَانْظُرْ﴾.\n- **Huruf sukun yang didahului fathah/dhammah** (ketika waqaf): ﴿وَالْعَصْرِ﴾، ﴿الْقَدْرِ﴾، ﴿الْأُمُورُ﴾; begitu pula setelah alif atau wau mad: ﴿الْأَبْرَارِ﴾، ﴿النُّشُورُ﴾.\n\nTermasuk juga ra\' yang **berfathah** atau **berdhammah** secara mutlak: ﴿رَبِّ﴾، ﴿رُزِقُوا﴾.',
 contoh:[{ayat:'وَالْعَصْرِ',hl:'الْعَصْرِ',surah:'QS. Al-\'Ashr: 1',ket:'Waqaf: sukun setelah fathah → tebal.'},{ayat:'فَانْظُرْ كَيْفَ',hl:'فَانْظُرْ',surah:'QS. An-Naml: 14',ket:'Sukun setelah dhammah.'}],
 nukilan:[WF('وتفخم الراء الساكنة المتطرفة وقفاً المتحركة وصلاً إذا سبقت الراء فتحة أو ضمة سواء تخلل بين الفتحة والضمة ساكن أم لا ومثاله «القمر»','Ra\' yang disukunkan karena waqaf ditebalkan bila sebelumnya fathah atau dhammah, baik diselingi huruf sukun atau tidak, seperti «al-qamar».',72)],
 mindmap:MM('Bait 174',['Tebal',['Ra\' fathah/dhammah','Sukun setelah fathah/dhammah','Sukun setelah sukun yang didahului fathah/dhammah']])
});

B({n:175,judul:'Waqaf pada ra\' berkasrah tanpa kasrah sebelumnya',
 s1:'وَرَجَّحُوا التَّفْخِيمَ فِي وَقْفٍ كُسِرْ',s2:'عَنْ غَيْرِ كَسْرٍ عَكْسَ يَسْرِ وَنُذُرْ',
 terjemah:'Mereka menguatkan tafkhim ketika waqaf pada (ra\') yang berkasrah tanpa kasrah sebelumnya, kebalikan dari «yasr» dan «nużur».',
 mufradat:[['رَجَّحُوا','menguatkan',''],['يَسْرِ','(malam) yang berlalu','QS. Al-Fajr: 4'],['نُذُرِ','peringatan-Ku','QS. Al-Qamar, 6 tempat']],
 syarah:'Ra\' yang **berkasrah ketika washal** tetapi sebelumnya **bukan kasrah** (fathah/dhammah atau sukun setelahnya), ketika diwaqafkan **tafkhim** yang dikuatkan: ﴿وَالْفَجْرِ﴾، ﴿بِالنُّذُرِ﴾.\n\n**Kebalikannya**, ﴿**وَاللَّيْلِ إِذَا يَسْرِ**﴾ dan ﴿**وَنُذُرِ**﴾ (enam tempat di Al-Qamar) **tarqiq** lebih kuat ketika waqaf. Alasannya, di belakang ra\' ada ya\' yang dibuang untuk takhfif; kasrah ra\' menunjukkan ya\' yang dibuang itu.\n\nAl-Bayan al-Wafi: tarqiq pada «يَسْرِ» dan «نُذُرِ» dipilih Ibnul Jazari dan asy-Syathibi.',
 contoh:[{ayat:'وَاللَّيْلِ إِذَا يَسْرِ',hl:'يَسْرِ',surah:'QS. Al-Fajr: 4',ket:'Waqaf: tarqiq lebih kuat.'},{ayat:'فَكَيْفَ كَانَ عَذَابِي وَنُذُرِ',hl:'نُذُرِ',surah:'QS. Al-Qamar: 16',ket:'Waqaf: tarqiq lebih kuat.'}],
 nukilan:[WF('والتحقيق والله تعالى أعلم أن الراجح في «ونذر» الترقيق عملاً بالأصل وهو الذي ذهب إليه الإمام ابن الجزري والإمام الشاطبي وغيرهما من محققي علم التجويد','Menurut tahqiq kedua pensyarah, yang kuat pada «wa nużur» adalah tarqiq mengamalkan asal (ya\' yang dibuang); itulah pendapat Ibnul Jazari, asy-Syathibi, dan para muhaqqiq lain.',72)],
 mindmap:MM('Bait 175',['Ra\' kasrah, sebelum bukan kasrah','Waqaf: tafkhim lebih kuat'],['Kecuali',['يَسْرِ','نُذُرِ'],'Tarqiq lebih kuat (ya\' dibuang)'])
});

B({n:176,judul:'Waqaf dengan raum',
 s1:'وَإِنْ تَقِفْ بِالرَّوْمِ رَاعِ الْوَصْلَا',s2:'وَلَا تُنَوِّنْ مَعَ رَوْمٍ أَصْلَا',
 terjemah:'Bila engkau waqaf dengan raum, perhatikanlah (hukum) washal; dan jangan sekali-kali membaca tanwin bersama raum.',
 mufradat:[['رَاعِ الْوَصْلَا','perhatikan washal',''],['لَا تُنَوِّنْ','jangan tanwin','']],
 syarah:'Waqaf dengan **raum** diperlakukan seperti **washal**:\n- Ra\' **berkasrah** yang diraum → **tipis**, walau sebelumnya fathah: ﴿وَالْفَجْرِ﴾ dengan raum.\n- Ra\' **berdhammah** yang diraum → **tebal**, walau sebelumnya kasrah: ﴿قَدِيرٌ﴾ dengan raum.\n\nDan **tanwin tidak dibaca** ketika raum; yang diucapkan hanya sebagian harakat.',
 contoh:[{ayat:'وَالْفَجْرِ',hl:'الْفَجْرِ',surah:'QS. Al-Fajr: 1',ket:'Sukun: tebal; raum: tipis.'}],
 mindmap:MM('Bait 176',['Raum = washal',['Kasrah → tipis','Dhammah → tebal']],['Tanpa tanwin'])
});

B({n:177,judul:'Menyembunyikan takrir',
 s1:'وَأَخْفِ تَكْرِيرًا بِرَاءٍ شُدِّدَتْ',s2:'وَصْلًا وَوَقْفًا وَكَذَا إِنْ سَكَنَتْ',
 terjemah:'Sembunyikanlah takrir pada ra\' yang bertasydid, ketika washal dan waqaf, dan demikian pula bila ia sukun.',
 mufradat:[['أَخْفِ','sembunyikanlah',''],['شُدِّدَتْ','bertasydid','']],
 syarah:'Sifat **takrir** ra\' harus **disembunyikan**, terutama pada ra\' **bertasydid** (﴿الرَّحْمَنِ﴾، ﴿مُسْتَقَرٌّ﴾) dan ra\' **sukun** (﴿وَالْفَجْرِ﴾، ﴿مَرْيَمَ﴾), baik washal maupun waqaf.\n\nCaranya: ujung lidah menempel **sekali** dengan mantap, tanpa getaran berulang. Mengulang-ulang getaran ra\' termasuk lahn khafi. Sebaliknya, menghapus takrir sama sekali sampai ra\' kaku seperti tha\' juga keliru.',
 contoh:[{ayat:'لِكُلِّ نَبَإٍ مُسْتَقَرٌّ',hl:'مُسْتَقَرٌّ',surah:'QS. Al-An\'am: 67',ket:'Ra\' bertasydid diwaqafkan.'}],
 mindmap:MM('Bait 177',['Sembunyikan takrir',['Ra\' bertasydid','Ra\' sukun','Washal & waqaf']],['Jangan',['Bergetar berulang','Kaku tanpa getar sama sekali']])
});

BAB({id:'istimal',title:'Tahdzir: Penerapan Huruf',ar:'بَابُ اسْتِعْمَالِ الْحُرُوفِ',from:178,to:199,
 mindmap:MM('Tahdzir per huruf',['Tarqiq istifal di dekat huruf tebal',['Hamzah','Lam','Mim','Ba\'','Ha\'','Wau','Ha\'','Sin','Ta\'']],['Qalqalah','Sukun: jelas, waqaf lebih jelas'],['Bayan',['ح، هـ','غ ≠ خ','Sukun','ظ ≠ ذ']],['Harakat murni','Fathah, kasrah sebelum dhammah'],['Syiddah & jahr',['ب','ج']],['Idgham naqish','أَحَطتُ، بَسَطتَ'],['نَخْلُقكُّمْ','Kamil / naqish'])});

B({n:178,judul:'Jangan tebalkan huruf istifal',
 s1:'إِيَّاكَ أَنْ تُفَخِّمَ الْمُسْتَفِلَا',s2:'إِنْ كَانَ الِاسْتِعْلَا بِهِ مُتَّصِلَا',
 terjemah:'Hati-hatilah jangan menebalkan huruf istifal bila huruf isti\'la\' bersambung dengannya.',
 mufradat:[['إِيَّاكَ','hati-hatilah',''],['الْمُسْتَفِلَا','huruf istifal',''],['مُتَّصِلَا','bersambung','berdampingan']],
 syarah:'Bab ini berisi **tahdzir**: peringatan per huruf. Kaidah pertama: huruf **istifal** yang **berdampingan** dengan huruf isti\'la\' rentan ikut **tebal**. Ini kesalahan, karena hak huruf istifal adalah tipis.\n\nAl-Bayan al-Wafi mencatat bab ini paling berbeda antara riwayat mereka dan edisi Syaikh Samur. Pada Samur bab ini hanya tujuh bait, dimulai «وَهَمْزَ الْحَمْدُ أَعُوذُ اهْدِنَا ...».',
 contoh:[],
 nukilan:[WF('بالمقارنة بين ما روى الشيخ سعيد سمور وما روينا في هذا النظم نجد فروقات كبيرة في هذا الباب، فعدة أبيات ما نقله الشيخ سمور سبعة أبيات','Membandingkan riwayat Syaikh Sa\'id Samur dengan riwayat kami, ada perbedaan besar di bab ini; nukilan Syaikh Samur hanya tujuh bait.',75)],
 mindmap:MM('Bait 178',['Istifal dekat isti\'la\'','Jangan ikut tebal'])
});

B({n:179,judul:'Contoh-contoh',
 s1:'كَالْحَقِّ وَاهْدِنَا الصِّرَاطَ وَاتَّقَى',s2:'وَالْمُدْحَضِينَ وَعَظِيمًا رَهَقَا',
 terjemah:'Seperti «al-ḥaqq», «ihdinā aṣ-ṣirāṭ», «ittaqā», «al-mudḥaḍīn», «‘aẓīmā», dan «rahaqā».',
 mufradat:[['الْحَقّ','kebenaran','ح sebelum ق'],['اتَّقَى','bertakwa','ت sebelum ق'],['الْمُدْحَضِينَ','yang kalah','ح sebelum ض'],['رَهَقَا','dosa/kesempitan','هـ sebelum ق']],
 syarah:'Huruf tipis yang perlu dijaga di dekat huruf tebal:\n- **ح** pada ﴿الْحَقُّ﴾، ﴿الْمُدْحَضِينَ﴾.\n- **د** dan **ا** pada ﴿اهْدِنَا الصِّرَاطَ﴾ (dal tipis sebelum nun, lalu lam syamsiyyah sebelum shad).\n- **ت** pada ﴿اتَّقَى﴾.\n- **ع** pada ﴿عَظِيمًا﴾.\n- **هـ** pada ﴿رَهَقًا﴾.',
 contoh:[{ayat:'فَمَنْ يُؤْمِنْ بِرَبِّهِ فَلَا يَخَافُ بَخْسًا وَلَا رَهَقًا',hl:'رَهَقًا',surah:'QS. Al-Jinn: 13',ket:'هـ tipis sebelum ق.'},{ayat:'فَسَاهَمَ فَكَانَ مِنَ الْمُدْحَضِينَ',hl:'الْمُدْحَضِينَ',surah:'QS. Ash-Shaffat: 141',ket:'ح tipis sebelum ض.'}],
 mindmap:MM('Bait 179',['Tipis di dekat tebal',['ح: الْحَقّ','ت: اتَّقَى','ع: عَظِيمًا','هـ: رَهَقًا']])
});

B({n:180,judul:'Hamzah',
 s1:'وَالْهَمْزَ رَقِّقْ مِنْ أَعُوذُ اهْدِنَا',s2:'اللَّهُ الطَّلَاقُ وَالْحَمْدُ أَنَا',
 terjemah:'Dan hamzah tipiskanlah pada «a‘ūżu», «ihdinā», «Allāhu», «aṭ-ṭalāqu», «al-ḥamdu», «anā».',
 mufradat:[['الْهَمْزَ','hamzah',''],['أَعُوذُ','aku berlindung',''],['الطَّلَاقُ','talak','hamzah washal + ط']],
 syarah:'**Hamzah** harus dibaca **tipis**, terutama di awal bacaan dan bila sesudahnya huruf tebal atau lam jalalah tebal:\n- ﴿أَعُوذُ﴾ (sebelum ‘ain), ﴿اهْدِنَا﴾ (hamzah washal dibaca dengan kasrah tipis).\n- ﴿اللَّهُ﴾، ﴿الطَّلَاقُ﴾: hamzah washal tidak ikut tebal karena lam atau tha\' sesudahnya.\n- ﴿الْحَمْدُ﴾، ﴿أَنَا﴾.\n\nKesalahan umum: memulai ﴿اللَّهُ﴾ dengan hamzah tebal seperti «‘ollāh».',
 contoh:[{ayat:'اللَّهُ لَا إِلَهَ إِلَّا هُوَ',hl:'اللَّهُ',surah:'QS. Al-Baqarah: 255',ket:'Hamzah tipis, lam tebal.'},{ayat:'الطَّلَاقُ مَرَّتَانِ',hl:'الطَّلَاقُ',surah:'QS. Al-Baqarah: 229',ket:'Hamzah washal tipis.'}],
 mindmap:MM('Bait 180',['Hamzah tipis',['أَعُوذُ','اهْدِنَا','اللَّهُ','الطَّلَاقُ','الْحَمْدُ','أَنَا']])
});

B({n:181,judul:'Hamzah setelahnya ra\' dan lainnya',
 s1:'وَرَاءَهُ أَقُولُ إِنْ أَرَادَنِي',s2:'أَغْنَى أَضَاءَتْ أَصْطَفَى وَإِنَّنِي',
 terjemah:'Dan (demikian pula hamzah) setelahnya: «aqūlu», «in arādaniya», «aghnā», «aḍā\'at», «aṣṭafā», dan «innanī».',
 mufradat:[['وَرَاءَهُ','sesudahnya','contoh-contoh hamzah lain'],['أَصْطَفَى','apakah Dia memilih','hamzah sebelum ص']],
 syarah:'Lanjutan contoh **hamzah** yang wajib tipis karena berdampingan dengan huruf tebal:\n- Sebelum **ق**: ﴿أَقُولُ﴾.\n- Sebelum **ر** tebal: ﴿إِنْ أَرَادَنِيَ اللَّهُ﴾.\n- Sebelum **غ**: ﴿أَغْنَى﴾.\n- Sebelum **ض**: ﴿أَضَاءَتْ﴾.\n- Sebelum **ص**: ﴿أَصْطَفَى﴾.\n- Hamzah dengan nun bertasydid: ﴿إِنَّنِي﴾.',
 contoh:[{ayat:'أَصْطَفَى الْبَنَاتِ عَلَى الْبَنِينَ',hl:'أَصْطَفَى',surah:'QS. Ash-Shaffat: 153',ket:'Hamzah tipis sebelum ص.'}],
 mindmap:MM('Bait 181',['Hamzah tipis sebelum',['ق: أَقُولُ','ر: أَرَادَنِي','غ: أَغْنَى','ض: أَضَاءَتْ','ص: أَصْطَفَى']])
});

B({n:182,judul:'Lam',
 s1:'وَلَامَ لِلَّهِ وَلَا الضَّا وَلْكُمْ',s2:'وَلْيَتَلَطَّفْ وَعَلَى اللَّهِ ظَلَمْ',
 terjemah:'Dan (tipiskanlah) lam pada «lillāh», «wa laḍ-ḍā(llīn)», «wal-kum», «wal-yatalaṭṭaf», «wa ‘alallāh», dan «ẓalam».',
 mufradat:[['لِلَّهِ','milik Allah','lam jar tipis'],['وَلَا الضَّالِّينَ','dan bukan yang sesat','lam sebelum ض'],['وَلْيَتَلَطَّفْ','hendaklah ia berlemah lembut','lam sebelum ط']],
 syarah:'**Lam** harus dibaca tipis kecuali pada lafzhul jalalah setelah fathah/dhammah:\n- ﴿لِلَّهِ﴾: lam jar tipis, lam jalalah sesudahnya juga tipis (setelah kasrah).\n- ﴿وَلَا الضَّالِّينَ﴾: lam «lā» tipis sebelum dhad.\n- ﴿وَلْيَتَلَطَّفْ﴾: kedua lam tipis meski di dekat tha\'.\n- ﴿وَعَلَى اللَّهِ﴾: lam «‘alā» tipis, lam jalalah tebal.\n- ﴿ظَلَمَ﴾: lam tipis setelah zha\'.',
 contoh:[{ayat:'وَلْيَتَلَطَّفْ وَلَا يُشْعِرَنَّ بِكُمْ أَحَدًا',hl:'وَلْيَتَلَطَّفْ',surah:'QS. Al-Kahfi: 19',ket:'Lam tipis.'}],
 mindmap:MM('Bait 182',['Lam tipis',['لِلَّهِ','وَلَا الضَّالِّينَ','وَلْيَتَلَطَّفْ','وَعَلَى اللَّهِ','ظَلَمَ']])
});

B({n:183,judul:'Mim',
 s1:'وَالْمِيمَ مِنْ مَخْمَصَةٍ وَمَا أَمَرْ',s2:'مَا اللَّهُ مَوْطِئًا وَمَرْضَى وَالْقَمَرْ',
 terjemah:'Dan mim (tipiskanlah) pada «makhmaṣah», «wa mā amar», «mā Allāh», «mauṭi\'an», «marḍā», dan «al-qamar».',
 mufradat:[['مَخْمَصَةٍ','kelaparan','mim di antara خ dan ص'],['مَوْطِئًا','tempat injakan','mim sebelum و ط'],['مَرْضَى','orang-orang sakit','mim sebelum ر ض']],
 syarah:'**Mim** tipis, meski berdampingan dengan huruf tebal atau lam jalalah tebal:\n- ﴿مَخْمَصَةٍ﴾: dua mim di sela خ dan ص.\n- ﴿وَمَا أَمَرَ﴾، ﴿مَا اللَّهُ﴾: mim tipis sebelum alif, meski lam jalalah sesudahnya tebal.\n- ﴿مَوْطِئًا﴾، ﴿مَرْضَى﴾، ﴿وَالْقَمَرَ﴾.',
 contoh:[{ayat:'فَمَنِ اضْطُرَّ فِي مَخْمَصَةٍ',hl:'مَخْمَصَةٍ',surah:'QS. Al-Ma\'idah: 3',ket:'Mim tipis.'}],
 mindmap:MM('Bait 183',['Mim tipis',['مَخْمَصَة','مَا اللَّهُ','مَوْطِئًا','مَرْضَى','الْقَمَر']])
});

B({n:184,judul:'Ba\'',
 s1:'وَبَاءَ بَرْقٍ بَاطِلٍ بِهِمْ صَبَرْ',s2:'وَبَعْضُهُمْ بَعْضًا بَعُوضَةً بَطَرْ',
 terjemah:'Dan ba\' (tipiskanlah) pada «barq», «bāṭil», «bihim», «ṣabar», «ba‘ḍuhum ba‘ḍā», «ba‘ūḍah», dan «baṭar».',
 mufradat:[['بَرْقٍ','kilat','ب sebelum ر ق'],['بَاطِلٍ','batil','ب sebelum ا ط'],['بَطَرْ','sombong','ب sebelum ط']],
 syarah:'**Ba\'** sering ikut tebal bila sesudahnya huruf tebal. Contoh yang harus dijaga tipis: ﴿وَبَرْقٌ﴾، ﴿بَاطِلٌ﴾، ﴿بِهِمْ﴾، ﴿صَبَرَ﴾، ﴿بَعْضُهُمْ بَعْضًا﴾، ﴿بَعُوضَةً﴾، ﴿بَطَرًا﴾.\n\nSelain tipis, ba\' juga harus dijaga **syiddah** dan **jahr**-nya (bait 194).',
 contoh:[{ayat:'إِنَّ اللَّهَ لَا يَسْتَحْيِي أَنْ يَضْرِبَ مَثَلًا مَا بَعُوضَةً',hl:'بَعُوضَةً',surah:'QS. Al-Baqarah: 26',ket:'Ba\' tipis sebelum ‘ain dan dhad.'}],
 mindmap:MM('Bait 184',['Ba\' tipis',['بَرْق','بَاطِل','صَبَرَ','بَعُوضَة','بَطَر']])
});

B({n:185,judul:'Ha\' dan wau',
 s1:'وَهَاءَ إِنَّ اللَّهَ فَوْقَهَا ظَهَرْ',s2:'وَالْوَاوَ فِي يُطَوَّقُونَ وَوَطَرَ',
 terjemah:'Dan ha\' (tipiskanlah) pada «innallāha», «fauqahā», «ẓahar»; dan wau pada «yuṭawwaqūna» dan «waṭar».',
 mufradat:[['فَوْقَهَا','di atasnya','هـ setelah ق'],['ظَهَرَ','tampak','هـ setelah ظ'],['يُطَوَّقُونَ','akan dikalungkan','و setelah ط'],['وَطَرًا','keperluan','و sebelum ط']],
 syarah:'**Ha\'** tipis: ﴿إِنَّ اللَّهَ﴾ (ha\' jalalah setelah lam tebal), ﴿فَوْقَهَا﴾، ﴿ظَهَرَ﴾.\n\n**Wau** tipis: ﴿سَيُطَوَّقُونَ﴾، ﴿وَطَرًا﴾. Wau sering ikut tebal karena dekat tha\'.',
 contoh:[{ayat:'فَلَمَّا قَضَى زَيْدٌ مِنْهَا وَطَرًا',hl:'وَطَرًا',surah:'QS. Al-Ahzab: 37',ket:'Wau tipis sebelum tha\'.'}],
 mindmap:MM('Bait 185',['Ha\' tipis',['إِنَّ اللَّهَ','فَوْقَهَا','ظَهَرَ']],['Wau tipis',['يُطَوَّقُونَ','وَطَرًا']])
});

B({n:186,judul:'Ha\' (ح) dan sin',
 s1:'وَحَاءَ حَصْحَصَ أَحَطْتُ الْحَقُّ',s2:'وَسِينَ مُسْتَقِيمِ يَسْطُوا يَسْقُوا',
 terjemah:'Dan ḥa\' pada «ḥaṣḥaṣa», «aḥaṭtu», «al-ḥaqq»; dan sin pada «mustaqīm», «yasṭū», «yasqū».',
 mufradat:[['حَصْحَصَ','telah nyata','ح sebelum ص'],['يَسْطُونَ','menyerang','س sebelum ط'],['يَسْقُونَ','memberi minum','س sebelum ق']],
 syarah:'**Ḥa\'** tipis meski berdampingan dengan huruf tebal: ﴿حَصْحَصَ﴾، ﴿أَحَطتُ﴾، ﴿الْحَقُّ﴾.\n\n**Sin** tipis dan jangan berubah menjadi shad: ﴿الْمُسْتَقِيمَ﴾، ﴿يَسْطُونَ﴾، ﴿يَسْقُونَ﴾. Bila sin ditebalkan, bunyinya menjadi shad dan maknanya berubah, sehingga termasuk **lahn jali**.',
 contoh:[{ayat:'الْآنَ حَصْحَصَ الْحَقُّ',hl:'حَصْحَصَ الْحَقُّ',surah:'QS. Yusuf: 51',ket:'Ḥa\' tipis.'},{ayat:'يَكَادُونَ يَسْطُونَ',hl:'يَسْطُونَ',surah:'QS. Al-Hajj: 72',ket:'Sin jangan menjadi shad.'}],
 mindmap:MM('Bait 186',['Ḥa\' tipis',['حَصْحَصَ','أَحَطتُ','الْحَقّ']],['Sin tipis',['مُسْتَقِيم','يَسْطُونَ','يَسْقُونَ'],'Jangan jadi ص'])
});

B({n:187,judul:'Ta\'',
 s1:'وَالتَّاءَ مِنْ حَرَصْتُمُ أَفَضْتُمُ',s2:'وَخُضْتُمُ كَذَا وَمَا فَرَطْتُمُ',
 terjemah:'Dan ta\' pada «ḥaraṣtum», «afaḍtum», «khuḍtum», demikian pula «mā farraṭtum».',
 mufradat:[['حَرَصْتُمْ','kalian sangat ingin','ت setelah ص'],['أَفَضْتُمْ','kalian bertolak','ت setelah ض'],['فَرَّطتُمْ','kalian melalaikan','ت setelah ط']],
 syarah:'**Ta\'** setelah huruf tebal sering ikut tebal atau berubah menjadi tha\'. Wajib dijaga **tipis**: ﴿حَرَصْتُمْ﴾، ﴿أَفَضْتُمْ﴾، ﴿خُضْتُمْ﴾.\n\nPada ﴿فَرَّطتُمْ﴾ tha\' sukun diidghamkan naqish ke ta\'; ta\' tetap tipis, sedangkan sifat ithbaq tha\' tetap tampak (bait 198).',
 contoh:[{ayat:'وَلَوْ حَرَصْتَ',hl:'حَرَصْتَ',surah:'QS. Yusuf: 103',ket:'Ta\' tipis setelah shad.'}],
 mindmap:MM('Bait 187',['Ta\' tipis',['حَرَصْتُمْ','أَفَضْتُمْ','خُضْتُمْ','فَرَّطتُمْ']])
});

B({n:188,judul:'Qalqalah',
 s1:'وَبَيِّنِ الْمُقَلْقَلَ الْمُسَكَّنَا',s2:'وَصْلًا وَإِنْ وَقَفْتَ كَانَ أَبْيَنَا',
 terjemah:'Jelaskanlah huruf qalqalah yang sukun ketika washal; dan bila engkau waqaf, ia lebih jelas.',
 mufradat:[['بَيِّنِ','jelaskan',''],['أَبْيَنَا','lebih jelas','']],
 syarah:'Huruf **qalqalah** (ق ط ب ج د) yang **sukun** wajib dipantulkan dengan jelas. Ketika **waqaf** pantulannya **lebih jelas**.\n\nAl-Bayan al-Wafi menyusun **empat martabat** dari yang terkuat:\n1. Bertasydid yang diwaqafkan: ﴿بِالْحَقِّ﴾، ﴿وَتَبَّ﴾ (qalqalah kubra).\n2. Sukun yang diwaqafkan tanpa tasydid: ﴿الْفَلَقِ﴾.\n3. Sukun di tengah (washal): ﴿يَجْمَعُ﴾.\n4. Berharakat (asal qalqalah saja).\n\nTentang **cara** pantulan, ada dua pendapat masyhur: pantulan condong ke **harakat sebelumnya** (pendapat yang lebih masyhur menurut al-Bayan al-Wafi), atau condong ke **fathah**.',
 contoh:[{ayat:'تَبَّتْ يَدَا أَبِي لَهَبٍ وَتَبَّ',hl:'وَتَبَّ',surah:'QS. Al-Lahab: 1',ket:'Qalqalah kubra.'},{ayat:'يَوْمَ يَجْمَعُكُمْ',hl:'يَجْمَعُكُمْ',surah:'QS. At-Taghabun: 9',ket:'Qalqalah washal.'}],
 nukilan:[WF('مراتب القلقلة أربع... المرتبة الأولى: الساكن الموقوف عليه المشدد ومثاله «بالحق» وتسمى بالقلقلة الكبرى','Martabat qalqalah empat, dari yang terkuat; pertama: huruf sukun bertasydid yang diwaqafkan, seperti «bil-ḥaqq», disebut qalqalah kubra.',77),WF('القول الأول: أن الحرف المقلقل يميل إلى جنس حركة ما قبله ولا فرق في ذلك بين كونه ساكناً موصولاً أو موقوفاً عليه مخففاً أو مشدداً وهو القول الأشهر عند القراء','Pendapat pertama: huruf qalqalah condong ke jenis harakat sebelumnya, baik sukun washal maupun waqaf, ringan maupun bertasydid; inilah pendapat yang lebih masyhur di kalangan qurra\'.',78)],
 mindmap:MM('Bait 188',['Qalqalah sukun','Washal: jelas','Waqaf: lebih jelas'],['4 martabat',['Tasydid + waqaf','Waqaf','Washal','Berharakat']],['Cara',['Ikut harakat sebelum','Condong ke fathah']])
});

B({n:189,judul:'Ḥa\' dan ha\' sukun',
 s1:'وَحَاءَ فَاصْفَحْ عَنْ وَهَا سَبِّحْهُ',s2:'وَلَا تُزِغْ قُلُوبَنَا وَضَحِّهْ',
 terjemah:'Dan (jelaskanlah) ḥa\' pada «faṣfaḥ ‘an», dan ha\' pada «sabbiḥhu»; dan (zay pada) «lā tuzigh qulūbanā», jelaskanlah.',
 mufradat:[['فَاصْفَحْ عَنْهُمْ','maafkanlah mereka','ح sebelum ع'],['سَبِّحْهُ','bertasbihlah kepada-Nya','ح sebelum هـ'],['لَا تُزِغْ','jangan Engkau condongkan','غ sebelum ق']],
 syarah:'Huruf-huruf berdekatan makhraj yang harus **dijelaskan** agar tidak tercampur atau terdengar diidghamkan:\n- **ح** sukun sebelum **ع**: ﴿فَاصْفَحْ عَنْهُمْ﴾.\n- **ح** sukun sebelum **هـ**: ﴿فَسَبِّحْهُ﴾.\n- **غ** sukun sebelum **ق**: ﴿لَا تُزِغْ قُلُوبَنَا﴾.\n\nKarena makhrajnya berdekatan (halq/lahat), lidah cenderung menggabungkannya.',
 contoh:[{ayat:'فَاصْفَحْ عَنْهُمْ وَقُلْ سَلَامٌ',hl:'فَاصْفَحْ عَنْهُمْ',surah:'QS. Az-Zukhruf: 89',ket:'Ḥa\' jelas sebelum ‘ain.'},{ayat:'رَبَّنَا لَا تُزِغْ قُلُوبَنَا',hl:'تُزِغْ قُلُوبَنَا',surah:'QS. Ali \'Imran: 8',ket:'Ghain jelas sebelum qaf.'}],
 mindmap:MM('Bait 189',['Bayan',['حْ + ع','حْ + هـ','غْ + ق']])
});

B({n:190,judul:'Ghain dan kha\'',
 s1:'وَبَيِّنِ الْغَيْنَ الَّتِي فِي يَغْشَى',s2:'خَوْفَ اشْتِبَاهِهَا بِخَاءِ يَخْشَى',
 terjemah:'Jelaskanlah ghain pada «yaghsyā», khawatir tertukar dengan kha\' pada «yakhsyā».',
 mufradat:[['يَغْشَى','menutupi',''],['يَخْشَى','takut','']],
 syarah:'**Ghain** sukun pada ﴿يَغْشَى﴾ (menutupi) harus dijelaskan dengan **jahr**-nya. Bila dibaca hams, ia berubah menjadi **kha\'** dan menjadi ﴿يَخْشَى﴾ (takut). Ini mengubah makna, sehingga termasuk **lahn jali**.',
 contoh:[{ayat:'وَاللَّيْلِ إِذَا يَغْشَى',hl:'يَغْشَى',surah:'QS. Al-Lail: 1',ket:'Ghain jahr.'},{ayat:'سَيَذَّكَّرُ مَنْ يَخْشَى',hl:'يَخْشَى',surah:'QS. Al-A\'la: 10',ket:'Kha\' hams.'}],
 mindmap:MM('Bait 190',['يَغْشَى (غ: jahr)','≠ يَخْشَى (خ: hams)'])
});

B({n:191,judul:'Menjaga sukun',
 s1:'وَاحْرِصْ عَلَى السُّكُونِ فِي جَعَلْنَا',s2:'أَنْعَمْتَ وَالْمَغْضُوبِ مَعْ ضَلَلْنَا',
 terjemah:'Jagalah sukun pada «ja‘alnā», «an‘amta», «al-maghḍūb», dan «ḍalalnā».',
 mufradat:[['جَعَلْنَا','Kami jadikan','لْ sebelum ن'],['الْمَغْضُوبِ','yang dimurkai','غْ sebelum ض'],['ضَلَلْنَا','kami tersesat','لْ sebelum ن']],
 syarah:'Huruf **sukun** harus diucapkan sukun sempurna: tidak diberi harakat samar, tidak dipanjangkan, dan tidak diidghamkan:\n- ﴿جَعَلْنَا﴾، ﴿ضَلَلْنَا﴾: lam sukun sebelum nun jangan diidghamkan.\n- ﴿أَنْعَمْتَ﴾: nun dan mim sukun jelas.\n- ﴿الْمَغْضُوبِ﴾: ghain sukun jelas, tanpa harakat dan tanpa qalqalah.',
 contoh:[{ayat:'أَإِذَا ضَلَلْنَا فِي الْأَرْضِ',hl:'ضَلَلْنَا',surah:'QS. As-Sajdah: 10',ket:'Lam sukun jelas.'}],
 mindmap:MM('Bait 191',['Sukun sempurna',['جَعَلْنَا','أَنْعَمْتَ','الْمَغْضُوب','ضَلَلْنَا']],['Jangan',['Diharakati','Diidghamkan']])
});

B({n:192,judul:'Dzal dan zha\'',
 s1:'وَخَلِّصِ انْفِتَاحَ مَحْذُورًا عَسَى',s2:'خَوْفَ اشْتِبَاهِهِ بِمَحْظُورًا عَصَى',
 terjemah:'Murnikanlah infitah (dzal) pada «maḥżūrā» dan (sin pada) «‘asā», khawatir tertukar dengan «maḥẓūrā» dan «‘aṣā».',
 mufradat:[['مَحْذُورًا','yang ditakuti','ذ'],['مَحْظُورًا','yang terlarang','ظ'],['عَسَى','mudah-mudahan','س'],['عَصَى','durhaka','ص']],
 syarah:'Murnikan sifat **infitah** dan **istifal**:\n- **ذ** pada ﴿مَحْذُورًا﴾ (ditakuti) jangan tebal, agar tidak menjadi ﴿مَحْظُورًا﴾ (terlarang).\n- **س** pada ﴿عَسَى﴾ (mudah-mudahan) jangan tebal, agar tidak menjadi ﴿عَصَى﴾ (durhaka).\n\nKeduanya mengubah makna, sehingga termasuk lahn jali.',
 contoh:[{ayat:'إِنَّ عَذَابَ رَبِّكَ كَانَ مَحْذُورًا',hl:'مَحْذُورًا',surah:'QS. Al-Isra\': 57',ket:'ذ: infitah.'},{ayat:'وَمَا كَانَ عَطَاءُ رَبِّكَ مَحْظُورًا',hl:'مَحْظُورًا',surah:'QS. Al-Isra\': 20',ket:'ظ: ithbaq.'}],
 mindmap:MM('Bait 192',['مَحْذُورًا ≠ مَحْظُورًا'],['عَسَى ≠ عَصَى'])
});

B({n:193,judul:'Fathah dan kasrah sebelum dhammah',
 s1:'وَخَلِّصًا فَتْحًا وَكَسْرًا وَرَدَا',s2:'مِنْ قَبْلِ ضَمٍّ خَوْفَ أَنْ يَتَّحِدَا',
 terjemah:'Murnikanlah fathah dan kasrah yang datang sebelum dhammah, khawatir keduanya menyatu (dengan dhammah).',
 mufradat:[['خَلِّصَا','murnikan',''],['يَتَّحِدَا','menyatu','tercampur bunyi dhammah']],
 syarah:'**Fathah** atau **kasrah** yang datang **sebelum dhammah** sering terpengaruh, misalnya bibir sudah bersiap maju sehingga fathah terdengar seperti dhammah. Contoh fathah sebelum dhammah: ﴿عَدُوٌّ﴾ (fathah ‘ain sebelum dhammah dal); contoh kasrah sebelum dhammah: ﴿يَعِدُهُمْ﴾ (kasrah ‘ain sebelum dhammah dal).\n\nKaidahnya: setiap harakat diberi bentuk mulut yang benar, tanpa mengantisipasi harakat berikutnya.',
 contoh:[{ayat:'يَعِدُهُمْ وَيُمَنِّيهِمْ',hl:'يَعِدُهُمْ',surah:'QS. An-Nisa\': 120',ket:'Kasrah ‘ain murni sebelum dhammah dal.'}],
 mindmap:MM('Bait 193',['Fathah/kasrah sebelum dhammah','Murnikan'],['Jangan','Bibir maju lebih dulu'])
});

B({n:194,judul:'Syiddah dan jahr pada ba\' dan jim',
 s1:'وَاحْرِصْ عَلَى الشِّدَّةِ وَالْجَهْرِ بِبَا',s2:'وَالْجِيمِ نَحْوَ حَبَّةٍ وَحَبَّبَا',
 terjemah:'Jagalah syiddah dan jahr pada ba\' dan jim, seperti «ḥabbah» dan «ḥabbaba».',
 mufradat:[['الشِّدَّة','tertahannya suara',''],['الْجَهْر','tertahannya nafas',''],['حَبَّبَ','menjadikan cinta','']],
 syarah:'**Ba\'** dan **jim** memiliki **syiddah** dan **jahr**; keduanya rawan lemah:\n- Ba\' bertasydid jangan dibaca lunak atau bernafas: ﴿حَبَّةٍ﴾، ﴿حَبَّبَ﴾.\n- Jim jangan dibaca seperti «zy» atau «sy» (bercampur desis); ia harus tertahan dengan kuat.',
 contoh:[{ayat:'كَمَثَلِ حَبَّةٍ أَنْبَتَتْ سَبْعَ سَنَابِلَ',hl:'حَبَّةٍ',surah:'QS. Al-Baqarah: 261',ket:'Ba\' syiddah + jahr.'},{ayat:'وَلَكِنَّ اللَّهَ حَبَّبَ إِلَيْكُمُ الْإِيمَانَ',hl:'حَبَّبَ',surah:'QS. Al-Hujurat: 7',ket:'Ba\' bertasydid.'}],
 mindmap:MM('Bait 194',['ب ج',['Syiddah','Jahr']],['Contoh',['حَبَّة','حَبَّبَ']])
});

B({n:195,judul:'Contoh lanjutan',
 s1:'وَرَبِّ صَبْرًا وَابْتَغَى وَرَبْوَةْ',s2:'وَالْفَجْرِ وَاجْتُثَّتْ وَحِجٌّ فَجْوَةْ',
 terjemah:'(Seperti) «rabbi», «ṣabran», «ibtaghā», «rabwah», «al-fajr», «ujtuṡṡat», «ḥijj», dan «fajwah».',
 mufradat:[['رَبْوَةٍ','dataran tinggi',''],['اجْتُثَّتْ','dicabut',''],['فَجْوَةٍ','tempat yang luas','']],
 syarah:'Contoh ba\' dan jim yang harus kuat (syiddah, jahr), terutama ketika **sukun**:\n- Ba\': ﴿رَبِّ﴾، ﴿صَبْرًا﴾، ﴿ابْتَغَى﴾، ﴿رَبْوَةٍ﴾.\n- Jim: ﴿وَالْفَجْرِ﴾، ﴿اجْتُثَّتْ﴾، ﴿الْحَجُّ﴾، ﴿فَجْوَةٍ﴾.\n\nBa\' dan jim sukun juga berqalqalah.',
 contoh:[{ayat:'وَهُمْ فِي فَجْوَةٍ مِنْهُ',hl:'فَجْوَةٍ',surah:'QS. Al-Kahfi: 17',ket:'Jim sukun: syiddah + qalqalah.'},{ayat:'اجْتُثَّتْ مِنْ فَوْقِ الْأَرْضِ',hl:'اجْتُثَّتْ',surah:'QS. Ibrahim: 26',ket:'Jim sukun sebelum ta\'.'}],
 mindmap:MM('Bait 195',['Ba\'',['رَبِّ','صَبْرًا','ابْتَغَى','رَبْوَة']],['Jim',['الْفَجْر','اجْتُثَّتْ','الْحَجّ','فَجْوَة']])
});

B({n:196,judul:'Dhad dan zha\'',
 s1:'وَبَيِّنِ الضَّادَ بِنَحْوِ اضْطُرَّا',s2:'وَالظَّاءَ فِي وَعَظْتَ حَيْثُ مَرَّا',
 terjemah:'Jelaskanlah dhad seperti pada «uḍṭurra», dan zha\' pada «wa‘aẓta», di mana pun ia datang.',
 mufradat:[['اضْطُرَّ','terpaksa','ض sebelum ط'],['وَعَظْتَ','engkau menasihati','ظ sebelum ت']],
 syarah:'- **Dhad** sukun sebelum **tha\'**: ﴿فَمَنِ اضْطُرَّ﴾. Jangan diidghamkan ke tha\'; makhraj dan istithalah dhad harus jelas.\n- **Zha\'** sukun sebelum **ta\'**: ﴿أَوَعَظْتَ﴾ (satu-satunya dalam Al-Qur\'an). Jangan diidghamkan; zha\' tetap jelas.\n\nBait ini senada dengan al-Jazariyyah: «وَاضْطُرَّ مَعْ وَعَظْتَ مَعْ أَفَضْتُمُ».',
 contoh:[{ayat:'قَالُوا سَوَاءٌ عَلَيْنَا أَوَعَظْتَ أَمْ لَمْ تَكُنْ',hl:'أَوَعَظْتَ',surah:'QS. Asy-Syu\'ara\': 136',ket:'Zha\' jelas.'},{ayat:'فَمَنِ اضْطُرَّ غَيْرَ بَاغٍ',hl:'اضْطُرَّ',surah:'QS. Al-Baqarah: 173',ket:'Dhad jelas.'}],
 mindmap:MM('Bait 196',['ضْ + ط','اضْطُرَّ'],['ظْ + ت','وَعَظْتَ'],['Jangan idgham'])
});

B({n:197,judul:'Kaf dan ta\' berulang',
 s1:'وَشِدَّةَ الْكَافِ وَتَا كَشِرْكِكُمْ',s2:'وَتَتَوَفَّاهُمْ وَفِتْنَةً لَهُمْ',
 terjemah:'Dan (jagalah) syiddah kaf dan ta\', seperti «bisyirkikum», «tatawaffāhum», dan «fitnatan lahum».',
 mufradat:[['بِشِرْكِكُمْ','dengan kesyirikan kalian','dua kaf'],['تَتَوَفَّاهُمْ','mewafatkan mereka','dua ta\''],['فِتْنَةً','ujian','']],
 syarah:'**Kaf** dan **ta\'** adalah huruf **hams** dan **syiddah**: suara tertahan, tetapi nafas mengalir sedikit. Jagalah syiddahnya, terutama ketika **berulang**:\n- ﴿بِشِرْكِكُمْ﴾: dua kaf berturut-turut.\n- ﴿تَتَوَفَّاهُمْ﴾: dua ta\'.\n- ﴿فِتْنَةً﴾: ta\' sebelum nun.\n\nJangan sampai hams-nya berlebihan sehingga terdengar seperti tsa\' atau sin.',
 contoh:[{ayat:'وَيَوْمَ الْقِيَامَةِ يَكْفُرُونَ بِشِرْكِكُمْ',hl:'بِشِرْكِكُمْ',surah:'QS. Fathir: 14',ket:'Dua kaf.'}],
 mindmap:MM('Bait 197',['ك ت',['Hams + syiddah']],['Berulang',['بِشِرْكِكُمْ','تَتَوَفَّاهُمْ']])
});

B({n:198,judul:'Idgham naqish: ithbaq tetap',
 s1:'وَبَيِّنِ الْإِطْبَاقَ إِنْ أَدْغَمْتَا',s2:'أَحَطتُ فَرَّطتُمْ لَئِنْ بَسَطتَا',
 terjemah:'Jelaskanlah ithbaq bila engkau mengidghamkan (tha\' pada ta\'): «aḥaṭtu», «farraṭtum», «la\'in basaṭta».',
 mufradat:[['الْإِطْبَاق','ithbaq','sifat tha\''],['أَدْغَمْتَا','engkau mengidghamkan','']],
 syarah:'**Tha\'** sukun bertemu **ta\'** (mutajanisain shaghir) diidghamkan **naqish**: zat tha\' masuk ke ta\', tetapi **sifat ithbaq** (dan isti\'la\') tha\' **tetap tampak**. Hanya ada pada:\n- ﴿أَحَطتُ﴾ (An-Naml: 22).\n- ﴿فَرَّطتُمْ﴾ (Yusuf: 80), ﴿فَرَّطتُ﴾ (Az-Zumar: 56).\n- ﴿بَسَطتَ﴾ (Al-Ma\'idah: 28).\n\nTa\' sesudahnya tetap **tipis**.',
 contoh:[{ayat:'فَقَالَ أَحَطتُ بِمَا لَمْ تُحِطْ بِهِ',hl:'أَحَطتُ',surah:'QS. An-Naml: 22',ket:'Idgham naqish.'},{ayat:'لَئِنْ بَسَطتَ إِلَيَّ يَدَكَ',hl:'بَسَطتَ',surah:'QS. Al-Ma\'idah: 28',ket:'Idgham naqish.'}],
 mindmap:MM('Bait 198',['طْ + ت','Idgham naqish',['Ithbaq tetap','Ta\' tipis']],['أَحَطتُ','فَرَّطتُمْ','بَسَطتَ'])
});

B({n:199,judul:'أَلَمْ نَخْلُقكُّمْ',
 s1:'وَفِي أَلَمْ نَخْلُقكُّمُ الْوَجْهَانِ',s2:'الِادْغَامُ ذُو التَّمَامِ وَالنُّقْصَانِ',
 terjemah:'Dan pada «alam nakhluqkum» ada dua wajah: idgham yang sempurna dan yang kurang.',
 mufradat:[['نَخْلُقكُّمْ','Kami menciptakan kalian','ق sukun + ك'],['ذُو التَّمَامِ','sempurna','zat dan sifat qaf lenyap'],['النُّقْصَانِ','kurang','isti\'la\' qaf tersisa']],
 syarah:'﴿**أَلَمْ نَخْلُقكُّمْ مِنْ مَاءٍ مَهِينٍ**﴾ (Al-Mursalat: 20): qaf sukun bertemu kaf (mutaqaribain shaghir). Dua wajah:\n1. **Idgham kamil**: zat dan sifat qaf lenyap seluruhnya, terdengar kaf bertasydid murni (nakhlukkum).\n2. **Idgham naqish**: zat qaf masuk ke kaf, tetapi sifat **isti\'la\'** qaf tetap ada.\n\nIdgham **kamil** adalah wajah yang **masyhur dan didahulukan** bagi Hafsh.',
 contoh:[{ayat:'أَلَمْ نَخْلُقكُّمْ مِنْ مَاءٍ مَهِينٍ',hl:'نَخْلُقكُّمْ',surah:'QS. Al-Mursalat: 20',ket:'Kamil (didahulukan) / naqish.'}],
 nukilan:[WF('الوجه الأول: الإدغام الكامل بذهاب ذات القاف وذهاب صفته وهي الاستعلاء والذي عبر عنه الناظم بقوله «ذو التمام»، الوجه الثاني: الإدغام الناقص بذهاب ذات القاف وبقاء صفته وهي الاستعلاء','Wajah pertama: idgham kamil, zat qaf dan sifat isti\'la\'-nya hilang («dzu at-tamam»); wajah kedua: idgham naqish, zat qaf hilang dan isti\'la\'-nya tersisa («an-nuqshan»).',82)],
 mindmap:MM('Bait 199',['نَخْلُقكُّمْ',['Kamil: didahulukan','Naqish: isti\'la\' tersisa']]),
 syaikh:SYS([{t:'Tahrir idgham naqish',k:'Syaikh menjelaskan: dari semua jalur Hafsh dalam an-Nasyr (asy-Syathibiyyah maupun ath-Thayyibah), yang mu\'tamad hanya **idgham kamil**. Idgham naqish diriwayatkan dari at-Tabshirah (Makki) dan al-Ghayah (Ibnu Mihran), yang tidak dijadikan sandaran Hafsh oleh Ibnul Jazari. Namun para muhaqqiq muta\'akhkhir (al-Amiri, al-Mutawalli, al-Manshuri, Syaikh \'Amir as-Sayyid \'Utsman) menetapkannya sah, dengan syarat dibaca bersama **tawassuth** munfashil, bukan qashr. Risalah bait 279 juga menegaskan: dengan qashr, «الْإِدْغَامُ تَمْ».'}])
});

BAB({id:'tanbihat',title:'Tanbihat Riwayat Hafsh',ar:'تَنْبِيهَاتٌ لِمَنْ يَقْرَأُ بِرِوَايَةِ حَفْصٍ مِنْ طَرِيقِ الشَّاطِبِيَّةِ',from:200,to:205,
 mindmap:MM('Hafsh thariq asy-Syathibiyyah',['Sin/shad',['بَسْطَةً، يَبْسُطُ: sin','الْمُصَيْطِرُونَ: dua wajah','بِمُصَيْطِرٍ: shad']],['Izhar','يس، ن'],['Saktah 4',['عِوَجًا','مَرْقَدِنَا','مَنْ رَاقٍ','بَلْ رَانَ']],['مَالِيَهْ','Izhar+saktah / idgham'],['ضَعْف','Fathah / dhammah'],['Imalah','مَجْرٜىٰهَا'],['Tashil','ءَأَعْجَمِيٌّ'],['آتَانِيَ','Waqaf: ya\' / hadzf'])});

B({n:200,judul:'بَسْطَةً، يَبْسُطُ، الْمُصَيْطِرُونَ',
 s1:'وَبَسْطَةَ الْأَعْرَافِ يَبْسُطُ الْبَقَرْ',s2:'بِالسِّينِ وَالْمُصَيْطِرُونَ الْخُلْفُ قَرْ',
 terjemah:'«Basṭah» (Al-A\'raf) dan «yabsuṭ» (Al-Baqarah) dengan sin; dan pada «al-muṣaiṭirūn» khilafnya tetap.',
 mufradat:[['بَسْطَةً','kelebihan','QS. Al-A\'raf: 69'],['يَبْسُطُ','melapangkan','QS. Al-Baqarah: 245'],['الْمُصَيْطِرُونَ','yang berkuasa','QS. Ath-Thur: 37'],['قَرْ','tetap','']],
 syarah:'Bab ini berisi wajah-wajah khusus **Hafsh thariq asy-Syathibiyyah**, yang membedakannya dari thariq lain:\n1. ﴿**بَسْطَةً**﴾ (Al-A\'raf: 69) dan ﴿**وَيَبْسُطُ**﴾ (Al-Baqarah: 245): dibaca dengan **sin**, walau dalam mushaf tertulis shad dengan sin kecil.\n2. ﴿**الْمُصَيْطِرُونَ**﴾ (Ath-Thur: 37): **dua wajah**, sin dan shad. Shad didahulukan dalam ada\'.\n\nAl-Bayan al-Wafi mencatat lafazh riwayat mereka: «وَالْمُسَيْطِرُونَ» (dengan sin), sedangkan riwayat Samur «وَالْمُصَيْطِرُونَ».',
 dhabth:[{l:'وَالْمُصَيْطِرُونَ الْخُلْفُ قَرْ',k:'Riwayat al-Bayan al-Wafi: «وَالْمُ**سَ**يْطِرُونَ الْخُلْفُ قَرْ» (dengan sin); edisi Syaikh Sa\'id Samur sama dengan cetakan ini (shad).',s:WR('hlm. PDF 83')}],
 contoh:[{ayat:'وَزَادَكُمْ فِي الْخَلْقِ بَسْطَةً',hl:'بَسْطَةً',surah:'QS. Al-A\'raf: 69',ket:'Sin.'},{ayat:'أَمْ هُمُ الْمُصَيْطِرُونَ',hl:'الْمُصَيْطِرُونَ',surah:'QS. Ath-Thur: 37',ket:'Shad / sin.'}],
 nukilan:[WF('ويعتبر باب التنبيهات هو الطريق الذي يقرأ به القارئ لحفص عن عاصم، وهذه التنبيهات هي التي تفترق بها طرق حفص عن عاصم من طريق الشاطبية عن غيرها','Bab tanbihat menunjukkan thariq yang dibaca untuk Hafsh; tanbihat inilah yang membedakan thariq asy-Syathibiyyah dari thariq-thariq lain.',83)],
 mindmap:MM('Bait 200',['Sin',['بَسْطَةً (Al-A\'raf)','يَبْسُطُ (Al-Baqarah)']],['الْمُصَيْطِرُونَ','Shad / sin'])
});

B({n:201,judul:'مُصَيْطِرٍ; izhar يس dan ن',
 s1:'وَاقْرَأْ بِوَجْهِ الصَّادِ فِي مُصَيْطِرِ',s2:'وَالنُّونَ فِي يَاسِينَ نُونَ أَظْهِرِ',
 terjemah:'Bacalah dengan wajah shad pada «muṣaiṭir»; dan nun pada «Yāsīn» dan «Nūn», izharkanlah.',
 mufradat:[['بِمُصَيْطِرٍ','penguasa','QS. Al-Ghasyiyah: 22'],['يَاسِينَ','يس','sebelum وَالْقُرْآنِ'],['نُونَ','ن','sebelum وَالْقَلَمِ']],
 syarah:'3. ﴿**بِمُصَيْطِرٍ**﴾ (Al-Ghasyiyah: 22): **shad** saja.\n4. **Izhar** nun pada ﴿**يس ۝ وَالْقُرْآنِ**﴾ dan ﴿**ن ۝ وَالْقَلَمِ**﴾, walau nun sukun bertemu wau di kata lain. Idgham pada keduanya adalah wajah dari jalur ath-Thayyibah.',
 contoh:[{ayat:'لَسْتَ عَلَيْهِمْ بِمُصَيْطِرٍ',hl:'بِمُصَيْطِرٍ',surah:'QS. Al-Ghasyiyah: 22',ket:'Shad.'},{ayat:'ن ۚ وَالْقَلَمِ وَمَا يَسْطُرُونَ',hl:'ن ۚ وَالْقَلَمِ',surah:'QS. Al-Qalam: 1',ket:'Izhar.'}],
 mindmap:MM('Bait 201',['بِمُصَيْطِرٍ','Shad'],['Izhar',['يس وَالْقُرْآنِ','ن وَالْقَلَمِ']])
});

B({n:202,judul:'Empat saktah Hafsh',
 s1:'وَاسْكُتْ عَلَى مَرْقَدِنَا مَنْ رَاقِ',s2:'وَعِوَجَا بَلْ رَانَ بِاتِّفَاقِ',
 terjemah:'Saktahlah pada «marqadinā», «man rāq», «‘iwajā», dan «bal rān», dengan sepakat.',
 mufradat:[['مَرْقَدِنَا','tempat tidur kami','QS. Yasin: 52'],['مَنْ رَاقٍ','siapa penyembuh','QS. Al-Qiyamah: 27'],['عِوَجًا','kebengkokan','QS. Al-Kahfi: 1'],['بَلْ رَانَ','bahkan telah menutupi','QS. Al-Muthaffifin: 14']],
 syarah:'5. **Saktah** bagi Hafsh thariq asy-Syathibiyyah, dengan **sepakat**, pada empat tempat:\n- ﴿**عِوَجًا ۜ قَيِّمًا**﴾ (Al-Kahfi: 1–2): saktah pada alif pengganti tanwin.\n- ﴿**مِنْ مَرْقَدِنَا ۜ هَذَا**﴾ (Yasin: 52).\n- ﴿**مَنْ ۜ رَاقٍ**﴾ (Al-Qiyamah: 27): nun diizharkan karena saktah.\n- ﴿**بَلْ ۜ رَانَ**﴾ (Al-Muthaffifin: 14): lam diizharkan karena saktah.\n\n**Saktah**: memutus suara sejenak tanpa mengambil nafas, dengan niat melanjutkan.',
 contoh:[{ayat:'وَلَمْ يَجْعَلْ لَهُ عِوَجًا ۜ قَيِّمًا',hl:'عِوَجًا ۜ',surah:'QS. Al-Kahfi: 1–2',ket:'Saktah.'},{ayat:'وَقِيلَ مَنْ ۜ رَاقٍ',hl:'مَنْ ۜ رَاقٍ',surah:'QS. Al-Qiyamah: 27',ket:'Saktah, nun diizharkan.'}],
 nukilan:[WF('السكت: هو قطع الصوت زمناً هو دون زمن الوقف عادة من غير تنفس بنية العود إلى القراءة، والسكت مقيد بالسماع والنقل والرواية الصحيحة فلا يجوز إلا فيما صحت الرواية به','Saktah: memutus suara sebentar, lebih pendek dari waqaf, tanpa nafas, dengan niat melanjutkan bacaan; ia terikat pada riwayat yang sahih dan tidak boleh kecuali di tempat yang diriwayatkan.',84)],
 mindmap:MM('Bait 202',['4 saktah',['عِوَجًا','مَرْقَدِنَا','مَنْ رَاقٍ','بَلْ رَانَ']],['Saktah','Putus suara tanpa nafas'])
});

B({n:203,judul:'مَالِيَهْ dan ضَعْف',
 s1:'وَالْخُلْفُ مَالِيَهْ وَضُعْفِ الرُّومِ',s2:'بِفَتْحِ ضَادِهِ وَبِالْمَضْمُومِ',
 terjemah:'Dan khilaf (ada) pada «māliyah», dan pada «ḍa‘f» (Surah) Ar-Rum, dengan fathah dhadnya dan dengan dhammah.',
 mufradat:[['مَالِيَهْ ۜ هَلَكَ','hartaku; telah binasa','QS. Al-Haqqah: 28–29'],['ضَعْفٍ','lemah','QS. Ar-Rum: 54, tiga kali']],
 syarah:'6. ﴿**مَالِيَهْ ۜ هَلَكَ**﴾ (Al-Haqqah: 28–29) ketika **washal**: dua wajah:\n- **Izhar** dengan **saktah** ringan pada ha\' (didahulukan).\n- **Idgham** ha\' ke ha\' (mitslain shaghir).\nKetika waqaf pada «māliyah» (ujung ayat), tidak ada masalah.\n\n7. ﴿**ضَعْفٍ**﴾ / ﴿**ضَعْفًا**﴾ di Ar-Rum: 54 (tiga tempat): dhad dibaca **fathah** atau **dhammah**. Fathah didahulukan dalam ada\'.',
 contoh:[{ayat:'مَا أَغْنَى عَنِّي مَالِيَهْ ۜ هَلَكَ عَنِّي سُلْطَانِيَهْ',hl:'مَالِيَهْ ۜ هَلَكَ',surah:'QS. Al-Haqqah: 28–29',ket:'Saktah / idgham.'},{ayat:'اللَّهُ الَّذِي خَلَقَكُمْ مِنْ ضَعْفٍ',hl:'ضَعْفٍ',surah:'QS. Ar-Rum: 54',ket:'ḍa‘f / ḍu‘f.'}],
 nukilan:[WF('يجوز في «ماليه هلك» وصلاً وجهان: الوجه الأول الإظهار ولا يتحقق إلا مع سكتة لطيفة بدون تنفس على هاء ماليه، الوجه الثاني إدغام الهاء في الهاء إدغام مثلين صغير','Pada «māliyah halak» ketika washal ada dua wajah: izhar yang hanya terwujud dengan saktah ringan tanpa nafas pada ha\', dan idgham ha\' pada ha\' (mitslain shaghir).',85),WF('يجوز في «ضعف» «ضعفاً»... وجهان... والمقدم أداء فتح الضاد','Pada «ḍa‘f» dan «ḍa‘fā» di Ar-Rum ada dua wajah; yang didahulukan dalam ada\' adalah fathah dhad.',86)],
 mindmap:MM('Bait 203',['مَالِيَهْ هَلَكَ',['Saktah + izhar','Idgham']],['ضَعْف (Ar-Rum)',['Fathah: didahulukan','Dhammah']])
});

B({n:204,judul:'Imalah dan tashil',
 s1:'حَفْصٌ بِمَجْرَاهَا فَقَطْ يُمِيلُ',s2:'وَفِي ءَاَعْجَمِيٌّ لَهُ التَّسْهِيلُ',
 terjemah:'Hafsh hanya mengimalahkan pada «majrāhā»; dan pada «a\'a‘jamiyy» ia memiliki tashil.',
 mufradat:[['يُمِيلُ','mengimalahkan',''],['التَّسْهِيلُ','tashil','']],
 syarah:'8. Hafsh **tidak mengimalahkan** apa pun kecuali ﴿**مَجْرٜىٰهَا**﴾ (Hud: 41): **imalah kubra** (fathah ra\' condong ke kasrah, alif condong ke ya\').\n9. ﴿**ءَأَعْجَمِيٌّ**﴾ (Fushshilat: 44): hamzah kedua **ditashil** (antara hamzah dan alif).\n\nAl-Bayan al-Wafi menyebut kedua hal ini dibaca Hafsh dari semua jalurnya. Bait ini tidak ada dalam edisi Syaikh Samur, sehingga riwayat al-Wafi untuk bab ini enam bait, sedangkan Samur lima.',
 contoh:[{ayat:'بِسْمِ اللَّهِ مَجْرٜىٰهَا وَمُرْسَاهَا',hl:'مَجْرٜىٰهَا',surah:'QS. Hud: 41',ket:'Imalah kubra.'},{ayat:'ءَأَعْجَمِيٌّ وَعَرَبِيٌّ',hl:'ءَأَعْجَمِيٌّ',surah:'QS. Fushshilat: 44',ket:'Tashil hamzah kedua.'}],
 nukilan:[WF('أن عدة الأبيات في هذا الباب عند الشيخ سمور خمسة أبيات وفيما روينا ستة أبيات، وقد زاد من روايتنا قول الشيخ عثمان مراد: حفص بمجريها فقط يميل...','Jumlah bait bab ini pada Syaikh Samur lima, pada riwayat kami enam; tambahan riwayat kami adalah bait Syaikh \'Utsman Murad: «ḥafṣun bi-majrēhā faqaṭ yumīl...».',83),WF('قرأ حفص عن عاصم من جميع طرقه ومنه طريق هذا النظم كلمة «مجريها»... بإمالة الألف بعد الراء إمالة كبرى','Hafsh dari semua jalurnya, termasuk jalur nazhm ini, membaca «majrēhā» dengan imalah kubra pada alif setelah ra\'.',86)],
 mindmap:MM('Bait 204',['Imalah','مَجْرٜىٰهَا saja'],['Tashil','ءَأَعْجَمِيٌّ'])
});

B({n:205,judul:'Waqaf pada آتَانِيَ',
 s1:'وَفِي فَمَا ءَاتَانِيَ اللَّهُ قِفَا',s2:'لَهُ بِيَاءٍ سَاكِنٍ أَوِ احْذِفَا',
 terjemah:'Dan pada «famā ātāniya Allāh», berhentilah baginya dengan ya\' sukun, atau buanglah (ya\').',
 mufradat:[['آتَانِيَ','Dia memberiku','QS. An-Naml: 36'],['قِفَا','berhentilah',''],['احْذِفَا','buanglah','']],
 syarah:'10. ﴿**فَمَا آتَانِيَ اللَّهُ**﴾ (An-Naml: 36). Ketika **washal**, ya\' dibaca **fathah** (wajah tunggal). Ketika **waqaf** (waqaf ikhtibari atau darurat) pada «ātāni», dua wajah:\n- **Itsbat** ya\' sukun: «ātānī».\n- **Hadzf** ya\': «ātān», dengan sukun murni atau raum.',
 contoh:[{ayat:'فَمَا آتَانِيَ اللَّهُ خَيْرٌ مِمَّا آتَاكُمْ',hl:'آتَانِيَ',surah:'QS. An-Naml: 36',ket:'Washal: ya\' fathah; waqaf: itsbat / hadzf.'}],
 nukilan:[WF('الوجه الثاني: حذفها والوقف على النون الساكنة بالسكون المحض أو الروم، وتقرأ وصلاً بإثبات الياء مفتوحة وجهاً واحداً','Wajah kedua: membuang ya\' dan waqaf pada nun dengan sukun murni atau raum; ketika washal ya\' ditetapkan dengan fathah, satu wajah saja.',86)],
 mindmap:MM('Bait 205',['آتَانِيَ',['Washal: ya\' fathah','Waqaf: ya\' sukun / hadzf']])
});

BAB({id:'wuquf',title:'Waqf & Ibtida\'',ar:'بَابُ الْوُقُوفِ',from:206,to:213,
 mindmap:MM('Waqaf ikhtiyari',['Tam','Tidak terkait sama sekali'],['Kafi','Terkait makna saja'],['Hasan','Terkait lafazh & makna, kalimat sempurna'],['Qabih','Tidak berfaidah / merusak'],['Hukum','Tidak ada yang wajib/haram kecuali karena sebab'])});

B({n:206,judul:'Pentingnya waqaf dan ibtida\'',
 s1:'وَبَعْدَ أَنْ تَعْرِفَ أَنْ تُجَوِّدَا',s2:'لَا بُدَّ أَنْ تَعْرِفَ وَقْفًا وَابْتِدَا',
 terjemah:'Setelah engkau mengetahui cara mentajwidkan, engkau harus mengetahui waqaf dan ibtida\'.',
 mufradat:[['وَقْفًا','waqaf','berhenti'],['ابْتِدَا','ibtida\'','memulai']],
 syarah:'Setelah menguasai tajwid huruf, pembaca **wajib** mengetahui **waqaf** (tempat berhenti) dan **ibtida\'** (tempat memulai). Ini bagian kedua dari tartil menurut \'Ali radhiyallahu \'anhu: «ma\'rifat al-wuquf».\n\n**Waqaf**: memutus suara di akhir kata dengan **mengambil nafas** dan berniat melanjutkan. Berbeda dengan **saktah** (tanpa nafas) dan **qath\'** (berhenti membaca sama sekali).\n\nAl-Bayan al-Wafi menukil Ibnul Anbari: termasuk kesempurnaan mengenal Al-Qur\'an adalah mengenal waqaf dan ibtida\'.',
 contoh:[],
 nukilan:[WF('وقال ابن الأنباري: من تمام معرفة القرآن معرفة الوقف والابتداء','Ibnul Anbari berkata: termasuk kesempurnaan mengenal Al-Qur\'an adalah mengenal waqaf dan ibtida\'.',88)],
 mindmap:MM('Bait 206',['Setelah tajwid','Waqaf & ibtida\''],['Beda',['Waqaf: dengan nafas','Saktah: tanpa nafas','Qath\': berhenti membaca']])
});

B({n:207,judul:'Empat macam waqaf',
 s1:'إِنَّ الْوُقُوفَ أَرْبَعٌ تُرِيحُ',s2:'تَامٌّ وَكَافٍ حَسَنٌ قَبِيحُ',
 terjemah:'Sesungguhnya waqaf itu empat (macam) yang melegakan: tam, kafi, hasan, dan qabih.',
 mufradat:[['تُرِيحُ','melegakan',''],['تَامٌّ','sempurna',''],['كَافٍ','cukup',''],['حَسَنٌ','baik',''],['قَبِيحُ','buruk','']],
 syarah:'Pembagian **waqaf ikhtiyari** (dipilih pembaca) menjadi **empat**: **tam, kafi, hasan, qabih**. Ini pembagian ad-Dani dan Ibnul Jazari, yang paling masyhur.\n\nAl-Bayan al-Wafi juga menyebut pembagian umum waqaf menjadi empat: **ikhtibari** (untuk menguji), **idhthirari** (terpaksa), **intizhari** (untuk mengumpulkan wajah qira\'at), dan **ikhtiyari** (dipilih), yang kemudian dibagi empat seperti di atas.',
 contoh:[],
 nukilan:[WF('الذي عليه الإمام الداني والحافظ ابن الجزري أن الوقف أربعة أقسام وهي التام والكافي والحسن والقبيح وهو القول الأشهر عند القراء','Menurut ad-Dani dan Ibnul Jazari, waqaf ada empat: tam, kafi, hasan, qabih; inilah pendapat paling masyhur di kalangan qurra\'.',90)],
 mindmap:MM('Bait 207',['Ikhtiyari',['Tam','Kafi','Hasan','Qabih']],['Lainnya',['Ikhtibari','Idhthirari','Intizhari']])
});

B({n:208,judul:'Tam dan kafi',
 s1:'تَامٌّ إِذَا لَمْ يَتَعَلَّقْ مُطْلَقَا',s2:'كَافٍ إِذَا مَعْنًى فَقَطْ تَعَلَّقَا',
 terjemah:'(Waqaf) tam bila tidak ada keterkaitan sama sekali; kafi bila keterkaitannya hanya pada makna.',
 mufradat:[['مُطْلَقَا','sama sekali','lafazh maupun makna'],['مَعْنًى فَقَطْ','makna saja','']],
 syarah:'- **Tam**: waqaf pada kalimat sempurna yang **tidak terkait** dengan sesudahnya, **baik lafazh maupun makna**. Biasanya di akhir ayat, akhir kisah, atau akhir surah: ﴿وَأُولَئِكَ هُمُ الْمُفْلِحُونَ﴾ (Al-Baqarah: 5). Hukumnya: **boleh waqaf dan memulai dari sesudahnya**.\n- **Kafi**: kalimat sempurna yang terkait dengan sesudahnya **dalam makna saja**, tidak dalam i\'rab: ﴿لَا يُؤْمِنُونَ﴾ (Al-Baqarah: 6). Hukumnya sama dengan tam.',
 contoh:[{ayat:'وَأُولَئِكَ هُمُ الْمُفْلِحُونَ ۝ إِنَّ الَّذِينَ كَفَرُوا',hl:'الْمُفْلِحُونَ',surah:'QS. Al-Baqarah: 5–6',ket:'Waqaf tam.'},{ayat:'أَمْ لَمْ تُنْذِرْهُمْ لَا يُؤْمِنُونَ',hl:'لَا يُؤْمِنُونَ',surah:'QS. Al-Baqarah: 6',ket:'Waqaf kafi.'}],
 mindmap:MM('Bait 208',['Tam',['Tak terkait sama sekali','Waqaf + mulai sesudahnya']],['Kafi',['Terkait makna saja','Sama: waqaf + mulai sesudahnya']])
});

B({n:209,judul:'Hasan',
 s1:'وَحَسَنٌ إِذَا تَعَلُّقٌ حَصَلْ',s2:'فِي اللَّفْظِ وَالْمَعْنَى وَتَمَّتِ الْجُمَلْ',
 terjemah:'Dan hasan bila ada keterkaitan dalam lafazh dan makna, tetapi kalimatnya telah sempurna.',
 mufradat:[['تَعَلُّقٌ','keterkaitan',''],['تَمَّتِ الْجُمَلْ','kalimat sempurna','']],
 syarah:'**Hasan**: waqaf pada perkataan yang **sudah berfaidah** (kalimatnya sempurna), tetapi sesudahnya masih **terkait dalam lafazh dan makna** (misalnya sifat, badal, atau ma\'thuf).\n\nContoh: ﴿الْحَمْدُ لِلَّهِ﴾، lalu ﴿رَبِّ الْعَالَمِينَ﴾ adalah sifatnya.',
 contoh:[{ayat:'الْحَمْدُ لِلَّهِ رَبِّ الْعَالَمِينَ',hl:'الْحَمْدُ لِلَّهِ',surah:'QS. Al-Fatihah: 2',ket:'Waqaf hasan pada «lillāh».'}],
 mindmap:MM('Bait 209',['Hasan',['Kalimat sempurna','Terkait lafazh & makna']])
});

B({n:210,judul:'Hukum waqaf hasan',
 s1:'قِفْ وَابْتَدِئْ إِلَّا إِذَا كَانَ الْحَسَنْ',s2:'فِي غَيْرِ رَأْسٍ قِفْ عَلَيْهِ وَصِلَنْ',
 terjemah:'Berhentilah dan mulailah (dari sesudahnya), kecuali bila (waqaf) hasan itu bukan di ujung ayat: berhentilah padanya, lalu sambunglah (dengan mengulang).',
 mufradat:[['ابْتَدِئْ','mulailah',''],['رَأْسٍ','ujung ayat',''],['صِلَنْ','sambunglah','mulai dari kata sebelumnya']],
 syarah:'Hukum waqaf **tam** dan **kafi**: **berhenti** lalu **memulai** dari kata sesudahnya.\n\nHukum waqaf **hasan**:\n- Bila **di ujung ayat**: boleh berhenti lalu memulai sesudahnya, karena **sunnah** berhenti di ujung ayat (hadits Ummu Salamah).\n- Bila **bukan di ujung ayat**: boleh berhenti, tetapi ketika melanjutkan harus **mengulang** dari kata yang diwaqafkan (atau sebelumnya), lalu menyambungnya.',
 contoh:[{ayat:'بِسْمِ اللَّهِ الرَّحْمَنِ الرَّحِيمِ ۝ الْحَمْدُ لِلَّهِ رَبِّ الْعَالَمِينَ',hl:'رَبِّ الْعَالَمِينَ',surah:'QS. Al-Fatihah: 1–2',ket:'Ujung ayat: boleh waqaf lalu mulai sesudahnya.'}],
 mindmap:MM('Bait 210',['Tam & kafi','Waqaf, lalu mulai sesudahnya'],['Hasan',['Ujung ayat: mulai sesudahnya (sunnah)','Bukan ujung ayat: waqaf, lalu ulang & sambung']])
});

B({n:211,judul:'Qabih',
 s1:'أَمَّا الْقَبِيحُ فَتَعَلُّقٌ وُجِدْ',s2:'فِي اللَّفْظِ وَالْمَعْنَى وَلَكِنْ لَمْ يُفِدْ',
 terjemah:'Adapun (waqaf) qabih, ada keterkaitan dalam lafazh dan makna, tetapi (perkataan itu) tidak berfaidah.',
 mufradat:[['الْقَبِيحُ','buruk',''],['لَمْ يُفِدْ','tidak berfaidah','kalimat belum sempurna']],
 syarah:'**Qabih**: waqaf pada perkataan yang **belum sempurna maknanya**, karena sangat terkait dengan sesudahnya dalam lafazh dan makna. Contoh: waqaf pada ﴿بِسْمِ﴾ atau ﴿الْحَمْدُ﴾.\n\nYang lebih buruk lagi: waqaf yang **merusak makna**, misalnya ﴿إِنَّ اللَّهَ لَا يَسْتَحْيِي﴾ atau ﴿لَا تَقْرَبُوا الصَّلَاةَ﴾ lalu berhenti.',
 contoh:[{ayat:'إِنَّ اللَّهَ لَا يَسْتَحْيِي أَنْ يَضْرِبَ مَثَلًا',hl:'لَا يَسْتَحْيِي',surah:'QS. Al-Baqarah: 26',ket:'Waqaf pada «lā yastaḥyī»: sangat buruk.'}],
 nukilan:[WF('الوقف على لفظ «لا يستحيي» في قوله تعالى إن الله لا يستحيي أن يضرب مثلاً... وهذا الوقف جائز عند الضرورة... ويحرم تعمد الوقف على مثل هذه المواضع','Waqaf pada «lā yastaḥyī» dalam ayat itu termasuk qabih; boleh hanya karena darurat, dan haram sengaja berhenti di tempat seperti ini.',96)],
 mindmap:MM('Bait 211',['Qabih',['Belum berfaidah','Terkait lafazh & makna']],['Lebih buruk','Merusak makna'])
});

B({n:212,judul:'Hukum waqaf qabih',
 s1:'وَلَا يَجُوزُ الْوَقْفُ فِيهِ إِلَّا',s2:'إِنْ كُنْتَ مُضْطَرًّا وَصِلْهُ وَصْلَا',
 terjemah:'Tidak boleh waqaf padanya kecuali bila engkau terpaksa; dan sambunglah ia (dengan mengulang).',
 mufradat:[['مُضْطَرًّا','terpaksa','kehabisan nafas, batuk, dll.'],['صِلْهُ','sambunglah','']],
 syarah:'Waqaf qabih **tidak boleh** dilakukan dengan sengaja. Ia hanya boleh karena **darurat** (kehabisan nafas, batuk, bersin, lupa). Setelah itu wajib **mengulang** dari tempat yang pantas lalu menyambungnya dengan sesudahnya.',
 contoh:[],
 mindmap:MM('Bait 212',['Qabih',['Sengaja: tidak boleh','Darurat: boleh']],['Sesudahnya','Ulang & sambung'])
});

B({n:213,judul:'Tidak ada waqaf wajib atau haram',
 s1:'وَلَمْ يَجِبْ وَقْفٌ وَلَمْ يَحْرُمْ سِوَى',s2:'مَا أَوْهَمَ الْمَعْنَى وَقَارِيهِ نَوَى',
 terjemah:'Tidak ada waqaf yang wajib dan tidak ada yang haram, kecuali yang menimbulkan salah paham makna dan pembacanya meniatkannya.',
 mufradat:[['أَوْهَمَ','menimbulkan salah paham',''],['نَوَى','berniat','sengaja']],
 syarah:'Tidak ada waqaf yang **wajib secara syar\'i** sehingga berdosa bila ditinggalkan, dan tidak ada yang **haram**, **kecuali** waqaf yang **merusak makna** dan **sengaja diniatkan** oleh pembacanya. Itu haram, bahkan bisa berbahaya bagi akidah bila ia meyakini makna yang rusak itu.\n\nBait ini senada dengan al-Jazariyyah: «وَلَيْسَ فِي الْقُرْآنِ مِنْ وَقْفٍ وَجَبْ ... وَلَا حَرَامٍ غَيْرَ مَا لَهُ سَبَبْ». Istilah "waqaf lazim" dalam tanda mushaf maksudnya wajib secara ada\' (sangat dianjurkan), bukan wajib syar\'i.',
 contoh:[{ayat:'فَبُهِتَ الَّذِي كَفَرَ ۗ وَاللَّهُ لَا يَهْدِي الْقَوْمَ الظَّالِمِينَ',hl:'وَاللَّهُ',surah:'QS. Al-Baqarah: 258',ket:'Waqaf pada «wallāh» merusak makna.'}],
 mindmap:MM('Bait 213',['Tidak ada waqaf',['Wajib syar\'i','Haram']],['Kecuali','Merusak makna + sengaja → haram'])
});

BAB({id:'maqthu',title:'Maqthu\' & Maushul',ar:'بَابُ مَعْرِفَةِ الْمَقْطُوعِ وَالْمَوْصُولِ',from:214,to:233,
 mindmap:MM('Maqthu\' & maushul',['Faidah','Waqaf ikhtibari/darurat'],['Maqthu\'',['أَنْ لَا: 10','أَمْ مَنْ: 4','مِنْ مَا: 2 (+khilaf)','عَنْ مَنْ / عَنْ مَا','يَوْمَ هُمْ','حَيْثُ مَا','أَنْ لَمْ','أَنْ لَوْ','إِنْ مَا (Ar-Ra\'d)','فِي مَا (Asy-Syu\'ara\')','مَالِ هَذَا','لَاتَ حِينَ']],['Maushul',['أَيْنَمَا (2)','كَيْلَا (4)','أَلَّنْ (2)','نِعِمَّا، مِمَّ، عَمَّ','مَهْمَا، رُبَمَا','وَيْكَأَنَّ، يَوْمَئِذٍ']],['Khilaf',['الْمُنَافِقُونَ','الْأَنْفَالِ، النَّحْلِ','كُلَّ مَا','بِئْسَمَا','فِي مَا (10)','أَيْنَمَا (3)']])});

B({n:214,judul:'Wajib mengetahui maqthu\' dan maushul',
 s1:'وَوَاجِبٌ عَلَى ذَوِي الْعُقُولِ',s2:'مَعْرِفَةُ الْمَقْطُوعِ وَالْمَوْصُولِ',
 terjemah:'Wajib atas orang-orang yang berakal mengetahui (kata-kata yang ditulis) terpisah dan bersambung.',
 mufradat:[['الْمَقْطُوع','yang ditulis terpisah',''],['الْمَوْصُول','yang ditulis bersambung','']],
 syarah:'**Maqthu\'** adalah kata yang dalam mushaf Utsmani **ditulis terpisah** dari kata sesudahnya; **maushul** adalah yang **ditulis bersambung**.\n\nFaidahnya untuk **waqaf**, terutama waqaf **ikhtibari** (ketika diuji) dan **idhthirari** (darurat): kata yang maqthu\' boleh diwaqafkan pada kata pertama, sedangkan yang maushul hanya pada kata kedua.\n\nAl-Bayan al-Wafi mencatat: jumlah bait bab ini sama antara riwayat mereka dan riwayat Syaikh Samur, hanya beberapa lafazh berbeda.',
 contoh:[],
 nukilan:[WF('بالمقارنة بين ما رواه الشيخ سعيد سمور وبين ما رويناه نجد أن الاتفاق بين الروايتين في عدد الأبيات، بيد أن ثمة خلافاً في رواية بعض الكلمات فيها','Membandingkan riwayat Syaikh Sa\'id Samur dan riwayat kami, keduanya sepakat dalam jumlah bait, tetapi berbeda pada beberapa kata.',97)],
 mindmap:MM('Bait 214',['Maqthu\'','Ditulis terpisah'],['Maushul','Ditulis bersambung'],['Faidah','Waqaf ikhtibari & darurat'])
});

B({n:215,judul:'أَنْ لَا: sepuluh tempat (1)',
 s1:'أَنْ لَا بِعَشْرِ كَلِمَاتٍ قُطِعَتْ',s2:'أَنْ لَا أَقُولَ لَا يَقُولُوا ثَبَتَتْ',
 terjemah:'«An lā» diputus pada sepuluh kata: «an lā aqūla», «(an) lā yaqūlū» telah tetap.',
 mufradat:[['أَنْ لَا أَقُولَ','agar aku tidak berkata','QS. Al-A\'raf: 105'],['أَنْ لَا يَقُولُوا','agar mereka tidak berkata','QS. Al-A\'raf: 169']],
 syarah:'**أَنْ لَا** (an + lā) ditulis **terpisah** pada **sepuluh** tempat; selebihnya ditulis bersambung «أَلَّا». Dua yang pertama:\n1. ﴿حَقِيقٌ عَلَى **أَنْ لَا** أَقُولَ﴾ (Al-A\'raf: 105).\n2. ﴿**أَنْ لَا** يَقُولُوا عَلَى اللَّهِ﴾ (Al-A\'raf: 169).',
 dhabth:[{l:'ثَبَتَتْ',k:'Riwayat al-Bayan al-Wafi sama: «ثَبَتَتْ». Edisi Syaikh Sa\'id Samur berbeda lafazh pada kata ini.',s:WR('hlm. PDF 97')}],
 contoh:[{ayat:'حَقِيقٌ عَلَى أَنْ لَا أَقُولَ عَلَى اللَّهِ إِلَّا الْحَقَّ',hl:'أَنْ لَا',surah:'QS. Al-A\'raf: 105',ket:'Maqthu\'.'}],
 mindmap:MM('Bait 215',['أَنْ لَا: 10 maqthu\'',['1. أَقُولَ (Al-A\'raf 105)','2. يَقُولُوا (Al-A\'raf 169)']])
});

B({n:216,judul:'أَنْ لَا (2)',
 s1:'وَتَعْبُدُوا يَاسِينَ ثَانِي هُودَ لَا',s2:'يُشْرِكْنَ تُشْرِكْ يَدْخُلَنْ تَعْلُوا عَلَى',
 terjemah:'«Ta‘budū» di Yasin dan yang kedua di Hud; «lā yusyrikna», «tusyrik», «yadkhulan(nahā)», «ta‘lū ‘alā».',
 mufradat:[['يَاسِينَ','Surah Yasin: 60',''],['ثَانِي هُودَ','yang kedua di Hud','Hud: 26'],['يُشْرِكْنَ','Al-Mumtahanah: 12',''],['تُشْرِكْ','Al-Hajj: 26',''],['يَدْخُلَنَّهَا','Al-Qalam: 24',''],['تَعْلُوا عَلَى','Ad-Dukhan: 19','']],
 syarah:'Lanjutan tempat **أَنْ لَا** maqthu\':\n3. ﴿أَنْ لَا تَعْبُدُوا الشَّيْطَانَ﴾ (Yasin: 60).\n4. ﴿أَنْ لَا تَعْبُدُوا إِلَّا اللَّهَ ۖ إِنِّي أَخَافُ﴾ (Hud: 26, yang kedua).\n5. ﴿عَلَى أَنْ لَا يُشْرِكْنَ﴾ (Al-Mumtahanah: 12).\n6. ﴿أَنْ لَا تُشْرِكْ بِي شَيْئًا﴾ (Al-Hajj: 26).\n7. ﴿أَنْ لَا يَدْخُلَنَّهَا﴾ (Al-Qalam: 24).\n8. ﴿وَأَنْ لَا تَعْلُوا عَلَى اللَّهِ﴾ (Ad-Dukhan: 19).',
 contoh:[{ayat:'أَنْ لَا يَدْخُلَنَّهَا الْيَوْمَ عَلَيْكُمْ مِسْكِينٌ',hl:'أَنْ لَا',surah:'QS. Al-Qalam: 24',ket:'Maqthu\'.'}],
 mindmap:MM('Bait 216',['3. تَعْبُدُوا (Yasin)','4. تَعْبُدُوا (Hud 26)','5. يُشْرِكْنَ','6. تُشْرِكْ','7. يَدْخُلَنَّهَا','8. تَعْلُوا'])
});

B({n:217,judul:'أَنْ لَا (3); khilaf Al-Anbiya\'',
 s1:'وَمَلْجَأٍ وَلَا إِلَهَ إِلَّا',s2:'هُودَ وَخُلْفُ الْأَنْبِيَاءِ حَلَّا',
 terjemah:'Dan «malja\'», dan «lā ilāha illā» (di) Hud; dan khilaf (di Surah) Al-Anbiya\' telah menetap.',
 mufradat:[['مَلْجَأَ','tempat berlindung','At-Taubah: 118'],['لَا إِلَهَ إِلَّا هُوَ','Hud: 14',''],['الْأَنْبِيَاءِ','Al-Anbiya\': 87','khilaf']],
 syarah:'9. ﴿وَظَنُّوا أَنْ لَا مَلْجَأَ مِنَ اللَّهِ﴾ (At-Taubah: 118).\n10. ﴿وَأَنْ لَا إِلَهَ إِلَّا هُوَ﴾ (Hud: 14).\n\n**Khilaf** mushaf pada ﴿أَنْ لَا إِلَهَ إِلَّا أَنْتَ سُبْحَانَكَ﴾ (Al-Anbiya\': 87). Yang masyhur dalam mushaf kita: **maqthu\'**.',
 contoh:[{ayat:'وَأَنْ لَا إِلَهَ إِلَّا هُوَ فَهَلْ أَنْتُمْ مُسْلِمُونَ',hl:'أَنْ لَا',surah:'QS. Hud: 14',ket:'Maqthu\'.'}],
 mindmap:MM('Bait 217',['9. مَلْجَأَ (At-Taubah)','10. لَا إِلَهَ (Hud 14)'],['Khilaf','Al-Anbiya\' 87'])
});

B({n:218,judul:'أَمْ مَنْ dan مِنْ مَا',
 s1:'أَمْ مَنْ خَلَقْنَا مَنْ يَكُونُ أَسَّسَا',s2:'يَأْتِي وَمِنْ مَا مَلَكَتْ رُومِ النِّسَا',
 terjemah:'«Am man» (pada) «khalaqnā», «man yakūnu», «assasa», «ya\'tī»; dan «min mā malakat» (di) Ar-Rum dan An-Nisa\'.',
 mufradat:[['أَمْ مَنْ','ataukah siapa',''],['مِنْ مَا مَلَكَتْ','dari apa yang dimiliki','']],
 syarah:'**أَمْ مَنْ** maqthu\' pada empat tempat:\n- ﴿أَمْ مَنْ خَلَقْنَا﴾ (Ash-Shaffat: 11).\n- ﴿أَمْ مَنْ يَكُونُ عَلَيْهِمْ وَكِيلًا﴾ (An-Nisa\': 109).\n- ﴿أَمْ مَنْ أَسَّسَ بُنْيَانَهُ﴾ (At-Taubah: 109).\n- ﴿أَمْ مَنْ يَأْتِي آمِنًا﴾ (Fushshilat: 40).\nSelainnya maushul: ﴿أَمَّنْ﴾.\n\n**مِنْ مَا** maqthu\' pada ﴿مِنْ مَا مَلَكَتْ أَيْمَانُكُمْ﴾ di **Ar-Rum: 28** dan **An-Nisa\': 25**.',
 contoh:[{ayat:'أَمْ مَنْ أَسَّسَ بُنْيَانَهُ عَلَى شَفَا جُرُفٍ هَارٍ',hl:'أَمْ مَنْ',surah:'QS. At-Taubah: 109',ket:'Maqthu\'.'}],
 mindmap:MM('Bait 218',['أَمْ مَنْ: 4',['خَلَقْنَا','يَكُونُ','أَسَّسَ','يَأْتِي']],['مِنْ مَا مَلَكَتْ',['Ar-Rum 28','An-Nisa\' 25']])
});

B({n:219,judul:'Al-Munafiqun; عَنْ مَنْ dan عَنْ مَا',
 s1:'وَمَوْضِعُ الْمُنَافِقُونَ خُلْفُهُ',s2:'عَنْ مَنْ تَوَلَّى مَنْ يَشَا عَنْ مَا نُهُوا',
 terjemah:'Dan tempat (dalam Surah) Al-Munafiqun ada khilafnya; «‘an man tawallā», «(‘an) man yasyā\'», «‘an mā nuhū».',
 mufradat:[['الْمُنَافِقُونَ','Al-Munafiqun: 10','مِنْ مَا رَزَقْنَاكُمْ'],['عَنْ مَنْ','dari siapa',''],['عَنْ مَا نُهُوا','dari apa yang dilarang','Al-A\'raf: 166']],
 syarah:'- **Khilaf** pada ﴿مِنْ مَا رَزَقْنَاكُمْ﴾ (Al-Munafiqun: 10). Dalam mushaf kita: maqthu\'.\n- **عَنْ مَنْ** maqthu\': ﴿عَنْ مَنْ تَوَلَّى﴾ (An-Najm: 29) dan ﴿عَنْ مَنْ يَشَاءُ﴾ (An-Nur: 43).\n- **عَنْ مَا** maqthu\': ﴿عَنْ مَا نُهُوا عَنْهُ﴾ (Al-A\'raf: 166). Selainnya maushul: ﴿عَمَّا﴾.',
 contoh:[{ayat:'فَلَمَّا عَتَوْا عَنْ مَا نُهُوا عَنْهُ',hl:'عَنْ مَا',surah:'QS. Al-A\'raf: 166',ket:'Maqthu\'.'}],
 mindmap:MM('Bait 219',['Khilaf','مِنْ مَا (Al-Munafiqun)'],['عَنْ مَنْ',['An-Najm 29','An-Nur 43']],['عَنْ مَا','Al-A\'raf 166'])
});

B({n:220,judul:'يَوْمَ هُمْ، حَيْثُ مَا، أَنَّ مَا',
 s1:'وَيَوْمَ هُمْ عَلَى وَبَارِزُونَا',s2:'وَحَيْثُ مَا وَأَنَّ مَا يَدْعُونَا',
 terjemah:'Dan «yauma hum ‘alā» dan «(yauma hum) bārizūn»; dan «ḥaiṡu mā», dan «anna mā yad‘ūn»,',
 mufradat:[['يَوْمَ هُمْ','hari mereka',''],['حَيْثُ مَا','di mana saja','selalu terpisah'],['أَنَّ مَا يَدْعُونَ','bahwa apa yang mereka seru','']],
 syarah:'- **يَوْمَ هُمْ** maqthu\': ﴿يَوْمَ هُمْ عَلَى النَّارِ يُفْتَنُونَ﴾ (Adz-Dzariyat: 13) dan ﴿يَوْمَ هُمْ بَارِزُونَ﴾ (Ghafir: 16). Selainnya «يَوْمَهُمُ» bersambung.\n- **حَيْثُ مَا**: selalu maqthu\' (Al-Baqarah: 144, 150).\n- **أَنَّ مَا يَدْعُونَ** maqthu\' di dua tempat (bait berikut: «مَعًا»): Al-Hajj: 62 dan Luqman: 30.',
 contoh:[{ayat:'يَوْمَ هُمْ بَارِزُونَ',hl:'يَوْمَ هُمْ',surah:'QS. Ghafir: 16',ket:'Maqthu\'.'}],
 mindmap:MM('Bait 220',['يَوْمَ هُمْ',['Adz-Dzariyat 13','Ghafir 16']],['حَيْثُ مَا','Selalu'],['أَنَّ مَا يَدْعُونَ','Al-Hajj, Luqman'])
});

B({n:221,judul:'إِنَّمَا: Al-Anfal, Al-An\'am, An-Nahl',
 s1:'مَعًا وَفِي الْأَنْفَالِ خُلْفٌ إِنَّمَا',s2:'الْانْعَامِ وَالْخُلْفُ بِنَحْلٍ عُلِمَا',
 terjemah:'(Yad‘ūn) keduanya; dan di Al-Anfal ada khilaf; «innamā» di Al-An\'am (terpisah); dan khilaf di An-Nahl telah diketahui.',
 mufradat:[['مَعًا','keduanya','Al-Hajj 62, Luqman 30'],['الْأَنْفَالِ','أَنَّمَا غَنِمْتُمْ (41)','khilaf'],['إِنَّمَا الْأَنْعَامِ','إِنَّ مَا تُوعَدُونَ (134)','maqthu\''],['نَحْلٍ','إِنَّمَا عِنْدَ اللَّهِ (95)','khilaf']],
 syarah:'- ﴿وَأَنَّ مَا يَدْعُونَ﴾: maqthu\' di **dua** tempat («مَعًا»).\n- **Khilaf** pada ﴿وَاعْلَمُوا أَنَّمَا غَنِمْتُمْ﴾ (Al-Anfal: 41). Mushaf kita: maushul.\n- ﴿**إِنَّ مَا تُوعَدُونَ لَآتٍ**﴾ (Al-An\'am: 134): **maqthu\'**.\n- **Khilaf** pada ﴿إِنَّمَا عِنْدَ اللَّهِ﴾ (An-Nahl: 95). Mushaf kita: maushul.',
 contoh:[{ayat:'إِنَّ مَا تُوعَدُونَ لَآتٍ',hl:'إِنَّ مَا',surah:'QS. Al-An\'am: 134',ket:'Maqthu\'.'}],
 mindmap:MM('Bait 221',['أَنَّ مَا يَدْعُونَ','2 tempat'],['إِنَّ مَا (Al-An\'am)','Maqthu\''],['Khilaf',['Al-Anfal 41','An-Nahl 95']])
});

B({n:222,judul:'أَنْ لَمْ dan إِنْ لَمْ',
 s1:'وَأَنْ لَمِ الْمَفْتُوحَ وَالْمَكْسُورَا',s2:'إِلَّا الَّذِي فِي هُودِهَا مَذْكُورَا',
 terjemah:'Dan «an lam» yang (hamzahnya) difathah dan yang dikasrah (terputus), kecuali yang disebut di Hud.',
 mufradat:[['الْمَفْتُوح','أَنْ لَمْ',''],['الْمَكْسُور','إِنْ لَمْ',''],['هُودِهَا','Hud: 14','فَإِلَّمْ']],
 syarah:'**أَنْ لَمْ** (hamzah fathah) selalu **maqthu\'**: ﴿ذَلِكَ أَنْ لَمْ يَكُنْ رَبُّكَ﴾ (Al-An\'am: 131).\n\n**إِنْ لَمْ** (hamzah kasrah) juga **maqthu\'**, **kecuali** ﴿**فَإِلَّمْ** يَسْتَجِيبُوا لَكُمْ﴾ (Hud: 14) yang ditulis **maushul**.',
 dhabth:[{l:'الْمَكْسُورَا ... مَذْكُورَا',k:'Riwayat al-Bayan al-Wafi: «وَالْمَكْسُورْ ... مَذْكُورْ» (tanpa alif ithlaq); cetakan ini sama dengan edisi Syaikh Sa\'id Samur («الْمَكْسُورَا ... مَذْكُورَا»).',s:WR('hlm. PDF 97')}],
 contoh:[{ayat:'فَإِلَّمْ يَسْتَجِيبُوا لَكُمْ',hl:'فَإِلَّمْ',surah:'QS. Hud: 14',ket:'Maushul (pengecualian).'}],
 nukilan:[HQ('وعبارته «أن لم» قطعت حيث وقعت نحو «ذلك أن لم يكن ربك مهلك القرى بظلم» بالأنعام و«أيحسب أن لم يره أحد» بالبلد','Al-Murshifi menukil ungkapan pengarang as-Salsabil (dalam syarahnya): «an lam» diputus di mana pun ia datang, seperti di Al-An\'am: 131 dan Al-Balad: 7, ditambah Yunus: 24 dan An-Nisa\': 73; ini dalil bahwa pemutusan itu umum, bukan terbatas pada dua tempat.',383,'2/427')],
 mindmap:MM('Bait 222',['أَنْ لَمْ / إِنْ لَمْ','Maqthu\''],['Kecuali','فَإِلَّمْ (Hud 14)'])
});

B({n:223,judul:'أَنْ لَوْ',
 s1:'وَكُلُّ أَنْ لَوْ فِيهِ الِانْفِصَامُ',s2:'وَالْخُلْفُ فِي وَأَنْ لَوِ اسْتَقَامُوا',
 terjemah:'Setiap «an law» padanya keterpisahan, dan khilaf pada «wa an lawistaqāmū».',
 mufradat:[['الِانْفِصَامُ','keterpisahan',''],['وَأَنْ لَوِ اسْتَقَامُوا','Al-Jinn: 16','khilaf']],
 syarah:'**أَنْ لَوْ** selalu **maqthu\'**: ﴿أَنْ لَوْ يَشَاءُ اللَّهُ﴾ (Ar-Ra\'d: 31).\n\n**Khilaf** pada ﴿**وَأَنْ لَوِ اسْتَقَامُوا**﴾ (Al-Jinn: 16). Mushaf kita: maqthu\'.',
 contoh:[{ayat:'وَأَنْ لَوِ اسْتَقَامُوا عَلَى الطَّرِيقَةِ',hl:'وَأَنْ لَوِ',surah:'QS. Al-Jinn: 16',ket:'Khilaf.'}],
 mindmap:MM('Bait 223',['أَنْ لَوْ','Maqthu\''],['Khilaf','Al-Jinn 16'])
});

B({n:224,judul:'كُلَّ مَا',
 s1:'وَكُلُّ مَا سَأَلْتُمُوهُ قُطِعَتْ',s2:'وَالْخُلْفُ رُدُّوا جَاءَ أُلْقِيْ دَخَلَتْ',
 terjemah:'«Kulli mā sa\'altumūh» diputus; dan khilaf (pada) «ruddū», «jā\'a», «ulqiya», dan «dakhalat».',
 mufradat:[['كُلِّ مَا سَأَلْتُمُوهُ','Ibrahim: 34','maqthu\''],['رُدُّوا','An-Nisa\': 91',''],['جَاءَ','Al-Mu\'minun: 44',''],['أُلْقِيَ','Al-Mulk: 8',''],['دَخَلَتْ','Al-A\'raf: 38','']],
 syarah:'﴿وَآتَاكُمْ مِنْ **كُلِّ مَا** سَأَلْتُمُوهُ﴾ (Ibrahim: 34): **maqthu\'**.\n\n**Khilaf** pada empat tempat:\n- ﴿كُلَّمَا رُدُّوا إِلَى الْفِتْنَةِ﴾ (An-Nisa\': 91).\n- ﴿كُلَّ مَا جَاءَ أُمَّةً رَسُولُهَا﴾ (Al-Mu\'minun: 44): mushaf kita maqthu\'.\n- ﴿كُلَّمَا أُلْقِيَ فِيهَا فَوْجٌ﴾ (Al-Mulk: 8).\n- ﴿كُلَّمَا دَخَلَتْ أُمَّةٌ﴾ (Al-A\'raf: 38).\n\nSelain itu **maushul**: ﴿كُلَّمَا﴾.',
 contoh:[{ayat:'وَآتَاكُمْ مِنْ كُلِّ مَا سَأَلْتُمُوهُ',hl:'كُلِّ مَا',surah:'QS. Ibrahim: 34',ket:'Maqthu\'.'}],
 mindmap:MM('Bait 224',['Maqthu\'','كُلِّ مَا سَأَلْتُمُوهُ'],['Khilaf',['رُدُّوا','جَاءَ','أُلْقِيَ','دَخَلَتْ']])
});

B({n:225,judul:'بِئْسَ مَا',
 s1:'وَبِئْسَ مَا اقْطَعْ إِنْ بِحَرْفٍ وُصِلَتْ',s2:'وَالْخُلْفُ فِي قُلْ بِئْسَمَا يَأْمُرُ ثَبَتْ',
 terjemah:'Dan «bi\'sa mā», putuslah bila ia bersambung dengan huruf (lam); dan khilaf pada «qul bi\'samā ya\'muru» tetap.',
 mufradat:[['بِحَرْفٍ وُصِلَتْ','bersambung dengan huruf','لَبِئْسَ'],['قُلْ بِئْسَمَا يَأْمُرُكُمْ','Al-Baqarah: 93','khilaf']],
 syarah:'**بِئْسَ مَا** yang **didahului lam** (﴿لَبِئْسَ مَا﴾) ditulis **maqthu\'**: ﴿لَبِئْسَ مَا كَانُوا يَعْمَلُونَ﴾.\n\n**Khilaf** pada ﴿**قُلْ بِئْسَمَا يَأْمُرُكُمْ بِهِ إِيمَانُكُمْ**﴾ (Al-Baqarah: 93). Mushaf kita: maushul.\n\nYang **maushul** tanpa khilaf: ﴿بِئْسَمَا اشْتَرَوْا﴾ (Al-Baqarah: 90) dan ﴿بِئْسَمَا خَلَفْتُمُونِي﴾ (Al-A\'raf: 150).',
 contoh:[{ayat:'لَبِئْسَ مَا كَانُوا يَصْنَعُونَ',hl:'لَبِئْسَ مَا',surah:'QS. Al-Ma\'idah: 63',ket:'Maqthu\'.'},{ayat:'بِئْسَمَا اشْتَرَوْا بِهِ أَنْفُسَهُمْ',hl:'بِئْسَمَا',surah:'QS. Al-Baqarah: 90',ket:'Maushul.'}],
 mindmap:MM('Bait 225',['لَبِئْسَ مَا','Maqthu\''],['Khilaf','قُلْ بِئْسَمَا (Al-Baqarah 93)'],['Maushul',['بِئْسَمَا اشْتَرَوْا','بِئْسَمَا خَلَفْتُمُونِي']])
});

B({n:226,judul:'إِنْ مَا dan فِي مَا',
 s1:'إِنْ مَا لَدَى رَعْدٍ وَفِي مَا قُطِعَا',s2:'فِي الشُّعَرَا وَخُلْفُ تَنْزِيلٌ مَعَا',
 terjemah:'«In mā» di Ar-Ra\'d, dan «fī mā» diputus di Asy-Syu\'ara\'; dan khilaf (pada) «Tanzīl» (Az-Zumar) keduanya,',
 mufradat:[['إِنْ مَا','Ar-Ra\'d: 40','وَإِنْ مَا نُرِيَنَّكَ'],['فِي مَا','Asy-Syu\'ara\': 146',''],['تَنْزِيلٌ','Az-Zumar','ayat 3 dan 46']],
 syarah:'- ﴿**وَإِنْ مَا** نُرِيَنَّكَ﴾ (Ar-Ra\'d: 40): **maqthu\'**. Selainnya maushul: ﴿وَإِمَّا﴾.\n- ﴿أَتُتْرَكُونَ **فِي مَا** هَاهُنَا آمِنِينَ﴾ (Asy-Syu\'ara\': 146): **maqthu\'** tanpa khilaf.\n- **Khilaf** pada **sepuluh** tempat, mulai dari dua tempat di Az-Zumar (3 dan 46: ﴿فِي مَا هُمْ فِيهِ﴾), lanjut ke bait berikut.',
 contoh:[{ayat:'أَتُتْرَكُونَ فِي مَا هَاهُنَا آمِنِينَ',hl:'فِي مَا',surah:'QS. Asy-Syu\'ara\': 146',ket:'Maqthu\' (sepakat).'}],
 mindmap:MM('Bait 226',['إِنْ مَا','Ar-Ra\'d 40'],['فِي مَا','Asy-Syu\'ara\' 146 (sepakat)'],['Khilaf','Az-Zumar 3, 46 …'])
});

B({n:227,judul:'فِي مَا: tempat-tempat khilaf',
 s1:'يَبْلُو مَعًا أُوحِيْ أَفَضْتُمُ اشْتَهَتْ',s2:'رُومٍ فَعَلْنَ ثَانِيًا وَوَقَعَتْ',
 terjemah:'«Yablū» keduanya, «ūḥiya», «afaḍtum», «isytahat», Ar-Rum, «fa‘alna» yang kedua, dan Al-Waqi\'ah.',
 mufradat:[['يَبْلُوَكُمْ','Al-Ma\'idah: 48, Al-An\'am: 165',''],['أُوحِيَ','Al-An\'am: 145',''],['أَفَضْتُمْ','An-Nur: 14',''],['اشْتَهَتْ','Al-Anbiya\': 102',''],['رُومٍ','Ar-Rum: 28',''],['فَعَلْنَ','Al-Baqarah: 240',''],['وَقَعَتْ','Al-Waqi\'ah: 61','']],
 syarah:'Tempat-tempat **فِي مَا** yang **khilaf** (selain dua di Az-Zumar):\n- ﴿لِيَبْلُوَكُمْ فِي مَا آتَاكُمْ﴾ (Al-Ma\'idah: 48; Al-An\'am: 165).\n- ﴿فِي مَا أُوحِيَ إِلَيَّ﴾ (Al-An\'am: 145).\n- ﴿فِي مَا أَفَضْتُمْ﴾ (An-Nur: 14).\n- ﴿فِي مَا اشْتَهَتْ أَنْفُسُهُمْ﴾ (Al-Anbiya\': 102).\n- ﴿فِي مَا رَزَقْنَاكُمْ﴾ (Ar-Rum: 28).\n- ﴿فِي مَا فَعَلْنَ فِي أَنْفُسِهِنَّ مِنْ مَعْرُوفٍ﴾ (Al-Baqarah: 240, yang kedua).\n- ﴿فِي مَا لَا تَعْلَمُونَ﴾ (Al-Waqi\'ah: 61).\n\nDalam mushaf kita umumnya ditulis **maqthu\'**. Selain itu maushul: ﴿فِيمَا﴾.',
 contoh:[{ayat:'وَنُنْشِئَكُمْ فِي مَا لَا تَعْلَمُونَ',hl:'فِي مَا',surah:'QS. Al-Waqi\'ah: 61',ket:'Khilaf.'}],
 mindmap:MM('Bait 227',['Khilaf فِي مَا',['يَبْلُوَكُمْ ×2','أُوحِيَ','أَفَضْتُمْ','اشْتَهَتْ','Ar-Rum','فَعَلْنَ (2)','Al-Waqi\'ah']])
});

B({n:228,judul:'مَالِ dan لَاتَ حِينَ',
 s1:'وَمَالِ هَذَا وَالَّذِينَ هَؤُلَا',s2:'وَلَاتَ حِينَ قَطْعُهُنَّ عُوِّلَا',
 terjemah:'Dan «māli hāżā», «(māli) allażīna», «(māli) hā\'ulā\'», serta «lāta ḥīna», pemutusannya dijadikan pegangan.',
 mufradat:[['مَالِ هَذَا','Al-Kahfi: 49, Al-Furqan: 7',''],['فَمَالِ الَّذِينَ','Al-Ma\'arij: 36',''],['فَمَالِ هَؤُلَاءِ','An-Nisa\': 78',''],['وَلَاتَ حِينَ','Shad: 3','']],
 syarah:'Lam jar pada empat tempat ini ditulis **terpisah** dari kata sesudahnya:\n- ﴿مَالِ هَذَا الْكِتَابِ﴾ (Al-Kahfi: 49) dan ﴿مَالِ هَذَا الرَّسُولِ﴾ (Al-Furqan: 7).\n- ﴿فَمَالِ الَّذِينَ كَفَرُوا﴾ (Al-Ma\'arij: 36).\n- ﴿فَمَالِ هَؤُلَاءِ الْقَوْمِ﴾ (An-Nisa\': 78).\n\nBegitu pula ﴿**وَلَاتَ حِينَ مَنَاصٍ**﴾ (Shad: 3): ta\' ditulis bersama «lā», terpisah dari «ḥīna». Waqaf ikhtibari pada «وَلَاتَ» dengan ta\' (bait 246).',
 contoh:[{ayat:'مَالِ هَذَا الْكِتَابِ لَا يُغَادِرُ صَغِيرَةً',hl:'مَالِ هَذَا',surah:'QS. Al-Kahfi: 49',ket:'Lam terpisah.'}],
 mindmap:MM('Bait 228',['مَالِ',['هَذَا ×2','الَّذِينَ','هَؤُلَاءِ']],['وَلَاتَ حِينَ','Shad 3'])
});

B({n:229,judul:'أَيْنَمَا',
 s1:'وَصِلْ فَأَيْنَمَا كَنَحْلٍ وَاخْتُلِفْ',s2:'فِي الشُّعَرَا الْأَحْزَابِ وَالنِّسَا عُرِفْ',
 terjemah:'Sambunglah «fa-ainamā» seperti (di) An-Nahl; dan diperselisihkan pada Asy-Syu\'ara\', Al-Ahzab, dan An-Nisa\', sebagaimana dikenal.',
 mufradat:[['فَأَيْنَمَا تُوَلُّوا','Al-Baqarah: 115','maushul'],['أَيْنَمَا يُوَجِّهْهُ','An-Nahl: 76','maushul']],
 syarah:'**أَيْنَمَا** maushul pada:\n- ﴿فَأَيْنَمَا تُوَلُّوا﴾ (Al-Baqarah: 115).\n- ﴿أَيْنَمَا يُوَجِّهْهُ﴾ (An-Nahl: 76).\n\n**Khilaf** pada: ﴿أَيْنَ مَا كُنْتُمْ تَعْبُدُونَ﴾ (Asy-Syu\'ara\': 92), ﴿أَيْنَمَا ثُقِفُوا﴾ (Al-Ahzab: 61), ﴿أَيْنَمَا تَكُونُوا يُدْرِكْكُمُ﴾ (An-Nisa\': 78).\n\nSelain itu **maqthu\'**: ﴿أَيْنَ مَا﴾.',
 contoh:[{ayat:'فَأَيْنَمَا تُوَلُّوا فَثَمَّ وَجْهُ اللَّهِ',hl:'فَأَيْنَمَا',surah:'QS. Al-Baqarah: 115',ket:'Maushul.'}],
 mindmap:MM('Bait 229',['Maushul',['Al-Baqarah 115','An-Nahl 76']],['Khilaf',['Asy-Syu\'ara\' 92','Al-Ahzab 61','An-Nisa\' 78']],['Lainnya','Maqthu\''])
});

B({n:230,judul:'كَيْلَا dan أَلَّنْ',
 s1:'كَيْلَا بِحَجٍّ تَحْزَنُوا تَأْسَوْا عَلَى',s2:'وَثَانِ أَحْزَابٍ وَأَلَّنْ نَجْعَلَا',
 terjemah:'«Kailā» di Al-Hajj, «taḥzanū», «ta\'sau ‘alā», dan yang kedua di Al-Ahzab; dan «allan naj‘ala»,',
 mufradat:[['كَيْلَا','agar tidak',''],['تَحْزَنُوا','Ali \'Imran: 153',''],['تَأْسَوْا','Al-Hadid: 23',''],['ثَانِ أَحْزَابٍ','Al-Ahzab: 50',''],['أَلَّنْ نَجْعَلَ','Al-Kahfi: 48','']],
 syarah:'**كَيْلَا** maushul pada empat tempat:\n- ﴿لِكَيْلَا يَعْلَمَ﴾ (Al-Hajj: 5).\n- ﴿لِكَيْلَا تَحْزَنُوا﴾ (Ali \'Imran: 153).\n- ﴿لِكَيْلَا تَأْسَوْا﴾ (Al-Hadid: 23).\n- ﴿لِكَيْلَا يَكُونَ عَلَيْكَ حَرَجٌ﴾ (Al-Ahzab: 50, yang kedua).\nSelain itu maqthu\': ﴿كَيْ لَا﴾.\n\n**أَلَّنْ** maushul pada: ﴿أَلَّنْ نَجْعَلَ﴾ (Al-Kahfi: 48) dan ﴿أَلَّنْ نَجْمَعَ﴾ (Al-Qiyamah: 3, bait berikut).',
 contoh:[{ayat:'لِكَيْلَا تَأْسَوْا عَلَى مَا فَاتَكُمْ',hl:'لِكَيْلَا',surah:'QS. Al-Hadid: 23',ket:'Maushul.'}],
 mindmap:MM('Bait 230',['كَيْلَا maushul: 4',['Al-Hajj 5','Ali \'Imran 153','Al-Hadid 23','Al-Ahzab 50']],['أَلَّنْ','نَجْعَلَ (Al-Kahfi)'])
});

B({n:231,judul:'Yang tidak pernah dipisah',
 s1:'نَجْمَعَ وَاعْلَمْ أَنَّ هَا وَيَا وَأَلْ',s2:'كَالُوهُمُ وَمَا يَلِي لَا تَنْفَصِلْ',
 terjemah:'(Dan «allan) najma‘a»; dan ketahuilah bahwa «hā», «yā», «al», «kālūhum», dan yang mengiringinya tidak terpisah.',
 mufradat:[['نَجْمَعَ','Al-Qiyamah: 3',''],['هَا','ha\' tanbih','هَؤُلَاءِ، هَأَنْتُمْ'],['يَا','ya\' nida\'','يَا أَيُّهَا'],['أَلْ','al ta\'rif',''],['كَالُوهُمْ','Al-Muthaffifin: 3','']],
 syarah:'- ﴿أَلَّنْ نَجْمَعَ عِظَامَهُ﴾ (Al-Qiyamah: 3): maushul.\n\nYang **selalu bersambung** dengan kata sesudahnya, sehingga tidak boleh diwaqafkan terpisah:\n- **هَا** tanbih: ﴿هَؤُلَاءِ﴾، ﴿هَأَنْتُمْ﴾.\n- **يَا** nida\': ﴿يَا أَيُّهَا﴾، ﴿يَا آدَمُ﴾.\n- **أَلْ** ta\'rif.\n- ﴿**كَالُوهُمْ أَوْ وَزَنُوهُمْ**﴾ (Al-Muthaffifin: 3): dhamir «hum» bersambung (maf\'ul), bukan dhamir terpisah.',
 contoh:[{ayat:'وَإِذَا كَالُوهُمْ أَوْ وَزَنُوهُمْ يُخْسِرُونَ',hl:'كَالُوهُمْ',surah:'QS. Al-Muthaffifin: 3',ket:'Bersambung.'}],
 mindmap:MM('Bait 231',['أَلَّنْ نَجْمَعَ','Al-Qiyamah 3'],['Tak pernah terpisah',['هَا','يَا','أَلْ','كَالُوهُمْ / وَزَنُوهُمْ']])
});

B({n:232,judul:'Maushul (1)',
 s1:'وَصِلْ نِعِمَّا مِمَّ عَمَّ أَمَّا',s2:'ذَا يُشْرِكُونَ اشْتَمَلَتْ وَمَهْمَا',
 terjemah:'Sambunglah «ni‘immā», «mimma», «‘amma», «ammā» (pada) «żā», «yusyrikūn», «isytamalat», dan «mahmā».',
 mufradat:[['نِعِمَّا','sebaik-baik','Al-Baqarah: 271, An-Nisa\': 58'],['مِمَّ','dari apa','Ath-Thariq: 5'],['عَمَّ','tentang apa','An-Naba\': 1'],['أَمَّاذَا','ataukah apa','An-Naml: 84'],['أَمَّا يُشْرِكُونَ','An-Naml: 59',''],['أَمَّا اشْتَمَلَتْ','Al-An\'am: 143',''],['مَهْمَا','Al-A\'raf: 132','']],
 syarah:'Kata-kata **maushul**:\n- ﴿نِعِمَّا﴾ (Al-Baqarah: 271; An-Nisa\': 58).\n- ﴿مِمَّ خُلِقَ﴾ (Ath-Thariq: 5).\n- ﴿عَمَّ يَتَسَاءَلُونَ﴾ (An-Naba\': 1).\n- **أَمَّا** pada ﴿أَمَّاذَا كُنْتُمْ تَعْمَلُونَ﴾ (An-Naml: 84), ﴿أَمَّا يُشْرِكُونَ﴾ (An-Naml: 59), ﴿أَمَّا اشْتَمَلَتْ﴾ (Al-An\'am: 143).\n- ﴿مَهْمَا تَأْتِنَا بِهِ﴾ (Al-A\'raf: 132).',
 contoh:[{ayat:'عَمَّ يَتَسَاءَلُونَ',hl:'عَمَّ',surah:'QS. An-Naba\': 1',ket:'Maushul.'}],
 mindmap:MM('Bait 232',['Maushul',['نِعِمَّا','مِمَّ','عَمَّ','أَمَّا: ذَا، يُشْرِكُونَ، اشْتَمَلَتْ','مَهْمَا']])
});

B({n:233,judul:'Maushul (2)',
 s1:'وَيَبْنَؤُمَّ رُبَمَا يَوْمَئِذِ',s2:'مِمَّنْ وَإِلَّا وَيْكَأَنَّ حِينَئِذِ',
 terjemah:'Dan «yabna\'umma», «rubamā», «yauma\'iżin», «mimman», «illā», «waika\'anna», dan «ḥīna\'iżin».',
 mufradat:[['يَبْنَؤُمَّ','wahai putra ibuku','Thaha: 94'],['رُبَمَا','boleh jadi','Al-Hijr: 2'],['وَيْكَأَنَّ','aduhai, sungguh','Al-Qashash: 82']],
 syarah:'Lanjutan kata **maushul**:\n- ﴿قَالَ يَبْنَؤُمَّ﴾ (Thaha: 94); adapun di Al-A\'raf: 150 ﴿ابْنَ أُمَّ﴾ maqthu\'.\n- ﴿رُبَمَا يَوَدُّ﴾ (Al-Hijr: 2).\n- ﴿يَوْمَئِذٍ﴾، ﴿حِينَئِذٍ﴾.\n- ﴿مِمَّنْ﴾ (min + man).\n- ﴿إِلَّا﴾ (in syarthiyyah + lā): ﴿إِلَّا تَنْصُرُوهُ﴾، ﴿إِلَّا تَفْعَلُوهُ﴾.\n- ﴿وَيْكَأَنَّ﴾، ﴿وَيْكَأَنَّهُ﴾ (Al-Qashash: 82).\n\nAl-Bayan al-Wafi mencatat: wau di awal bait ini ada dalam riwayat mereka, tetapi dibuang dalam riwayat Syaikh Samur.',
 dhabth:[{l:'وَيَبْنَؤُمَّ',k:'Riwayat al-Bayan al-Wafi sama dengan cetakan ini (dengan wau). Edisi Syaikh Sa\'id Samur membuang wau di awal bait.',s:WR('hlm. PDF 97')}],
 contoh:[{ayat:'قَالَ يَبْنَؤُمَّ لَا تَأْخُذْ بِلِحْيَتِي',hl:'يَبْنَؤُمَّ',surah:'QS. Thaha: 94',ket:'Maushul.'},{ayat:'وَيْكَأَنَّهُ لَا يُفْلِحُ الْكَافِرُونَ',hl:'وَيْكَأَنَّهُ',surah:'QS. Al-Qashash: 82',ket:'Maushul.'}],
 mindmap:MM('Bait 233',['Maushul',['يَبْنَؤُمَّ (Thaha)','رُبَمَا','يَوْمَئِذٍ، حِينَئِذٍ','مِمَّنْ','إِلَّا','وَيْكَأَنَّ']])
});

BAB({id:'taat',title:'Ta\' Mabsuthah',ar:'بَابُ التَّاءَاتِ',from:234,to:246,
 mindmap:MM('Ta\' ta\'nits ditulis ت',['رَحْمَت: 7','نِعْمَت: 11','لَعْنَت: 2','مَعْصِيَت: 2','امْرَأَت: 7','Lainnya',['ابْنَت','فِطْرَت','شَجَرَت','قُرَّت','سُنَّت: 5','بَقِيَّت','جَنَّت','كَلِمَت']],['Khilaf qira\'at',['غَيَابَت','جِمَالَت','بَيِّنَت','ثَمَرَات','الْغُرُفَات','آيَات','كَلِمَت']],['Waqaf ta\'',['يَا أَبَتِ','لَاتَ','هَيْهَاتَ','مَرْضَاتِ','ذَاتَ','اللَّاتَ']])});

B({n:234,judul:'Ta\' mabsuthah dalam rasm',
 s1:'وَاعْرِفْ مِنَ الْمَرْسُومِ تَاءَاتٍ أَتَتْ',s2:'فِي مُصْحَفِ الْإِمَامِ بِالتَّا كُتِبَتْ',
 terjemah:'Ketahuilah dari (kata-kata) yang ditulis, ta\'-ta\' yang datang dalam Mushaf al-Imam ditulis dengan ta\' (terbuka).',
 mufradat:[['الْمَرْسُوم','yang ditulis (rasm)',''],['مُصْحَفِ الْإِمَامِ','Mushaf al-Imam','mushaf \'Utsman']],
 syarah:'**Ha\' ta\'nits** (ta\' marbuthah) pada asalnya ditulis «ة» dan diwaqafkan dengan **ha\'**. Namun ada kata-kata yang dalam **Mushaf al-Imam** (mushaf \'Utsman) ditulis dengan **ta\' terbuka** (ت). Bagi Hafsh, kata-kata itu diwaqafkan dengan **ta\'**, mengikuti rasm.\n\nFaidahnya juga untuk waqaf ikhtibari dan darurat.',
 contoh:[],
 nukilan:[WF('ووقعت هاء التأنيث في القرآن الكريم على صورتين','Ha\' ta\'nits dalam Al-Qur\'an datang dalam dua bentuk tulisan: dengan ha\' marbuthah dan dengan ta\' terbuka.',111)],
 mindmap:MM('Bait 234',['Asal','ة → waqaf ها'],['Ditulis ت','Waqaf ت (Hafsh)'])
});

B({n:235,judul:'رَحْمَت',
 s1:'رَحْمَتْ مَعًا بِالزُّخْرُفِ الْأَعْرَافِ',s2:'وَالْبَقَرَةْ وَالرُّومِ هُودَ كَافِ',
 terjemah:'«Raḥmat» (dua tempat) di Az-Zukhruf, (dan di) Al-A\'raf, Al-Baqarah, Ar-Rum, Hud, dan Kaf (Maryam).',
 mufradat:[['مَعًا بِالزُّخْرُفِ','dua di Az-Zukhruf','ayat 32'],['كَاف','Kaf Ha Ya \'Ain Shad','Surah Maryam: 2']],
 syarah:'**رَحْمَت** ditulis dengan ta\' pada **tujuh** tempat:\n- Az-Zukhruf: 32 (dua kali): ﴿أَهُمْ يَقْسِمُونَ رَحْمَتَ رَبِّكَ ... وَرَحْمَتُ رَبِّكَ خَيْرٌ﴾.\n- Al-A\'raf: 56: ﴿إِنَّ رَحْمَتَ اللَّهِ قَرِيبٌ﴾.\n- Al-Baqarah: 218: ﴿يَرْجُونَ رَحْمَتَ اللَّهِ﴾.\n- Ar-Rum: 50: ﴿فَانْظُرْ إِلَى آثَارِ رَحْمَتِ اللَّهِ﴾.\n- Hud: 73: ﴿رَحْمَتُ اللَّهِ وَبَرَكَاتُهُ﴾.\n- Maryam: 2: ﴿ذِكْرُ رَحْمَتِ رَبِّكَ﴾.',
 contoh:[{ayat:'إِنَّ رَحْمَتَ اللَّهِ قَرِيبٌ مِنَ الْمُحْسِنِينَ',hl:'رَحْمَتَ',surah:'QS. Al-A\'raf: 56',ket:'Waqaf: raḥmat.'}],
 mindmap:MM('Bait 235',['رَحْمَت: 7',['Az-Zukhruf ×2','Al-A\'raf','Al-Baqarah','Ar-Rum','Hud','Maryam']])
});

B({n:236,judul:'نِعْمَت (1)',
 s1:'نِعْمَتْ ثَانِيْ الْبَقَرَةْ عِمْرَانَا',s2:'ثَانِيْ الْعُقُودِ فَاطِرٍ لُقْمَانَا',
 terjemah:'«Ni‘mat»: yang kedua di Al-Baqarah, (di) Ali \'Imran, yang kedua di Al-\'Uqud (Al-Ma\'idah), Fathir, dan Luqman,',
 mufradat:[['ثَانِيْ الْبَقَرَةْ','yang kedua di Al-Baqarah','ayat 231'],['الْعُقُود','Al-Ma\'idah','ayat 11'],['عِمْرَانَا','Ali \'Imran: 103','']],
 syarah:'**نِعْمَت** ditulis dengan ta\' pada **sebelas** tempat:\n- Al-Baqarah: 231 (yang kedua): ﴿وَاذْكُرُوا نِعْمَتَ اللَّهِ عَلَيْكُمْ وَمَا أَنْزَلَ﴾.\n- Ali \'Imran: 103.\n- Al-Ma\'idah: 11 (yang kedua).\n- Fathir: 3.\n- Luqman: 31.\n(lanjut bait berikut)',
 contoh:[{ayat:'وَاذْكُرُوا نِعْمَتَ اللَّهِ عَلَيْكُمْ إِذْ كُنْتُمْ أَعْدَاءً',hl:'نِعْمَتَ',surah:'QS. Ali \'Imran: 103',ket:'Ta\' mabsuthah.'}],
 mindmap:MM('Bait 236',['نِعْمَت (1)',['Al-Baqarah 231','Ali \'Imran 103','Al-Ma\'idah 11','Fathir 3','Luqman 31']])
});

B({n:237,judul:'نِعْمَت (2)',
 s1:'وَالطُّورِ وَالنَّحْلِ الثَّلَاثَةِ الْأُخَرْ',s2:'وَإِبْرَاهِيمَ فِي الْأَخِيرَيْنِ انْحَصَرْ',
 terjemah:'Dan Ath-Thur, dan An-Nahl (pada) tiga yang terakhir, dan Ibrahim pada dua yang terakhir; (jumlahnya) terbatas.',
 mufradat:[['الطُّور','Ath-Thur: 29',''],['النَّحْلِ الثَّلَاثَةِ الْأُخَرْ','tiga terakhir An-Nahl','72, 83, 114'],['إِبْرَاهِيمَ فِي الْأَخِيرَيْنِ','dua terakhir Ibrahim','28, 34']],
 syarah:'Lanjutan **نِعْمَت**:\n- Ath-Thur: 29: ﴿فَمَا أَنْتَ بِنِعْمَتِ رَبِّكَ﴾.\n- An-Nahl: 72, 83, 114.\n- Ibrahim: 28, 34.\n\nGenap **sebelas**.',
 contoh:[{ayat:'وَإِنْ تَعُدُّوا نِعْمَتَ اللَّهِ لَا تُحْصُوهَا',hl:'نِعْمَتَ',surah:'QS. Ibrahim: 34',ket:'Ta\' mabsuthah.'}],
 mindmap:MM('Bait 237',['نِعْمَت (2)',['Ath-Thur 29','An-Nahl 72, 83, 114','Ibrahim 28, 34']],'Total 11')
});

B({n:238,judul:'لَعْنَت dan مَعْصِيَت',
 s1:'لَعْنَتْ لَدَى عِمْرَانَ أَعْنِي أَوَّلَهْ',s2:'نُورٍ وَمَعْصِيَتْ لَدَى الْمُجَادَلَةْ',
 terjemah:'«La‘nat» di Ali \'Imran, maksudku yang pertama, dan An-Nur; dan «ma‘ṣiyat» di Al-Mujadilah.',
 mufradat:[['لَعْنَت','laknat','Ali \'Imran: 61, An-Nur: 7'],['مَعْصِيَت','maksiat','Al-Mujadilah: 8, 9']],
 syarah:'- **لَعْنَت**: ﴿فَنَجْعَلْ لَعْنَتَ اللَّهِ عَلَى الْكَاذِبِينَ﴾ (Ali \'Imran: 61) dan ﴿أَنَّ لَعْنَتَ اللَّهِ عَلَيْهِ﴾ (An-Nur: 7).\n- **مَعْصِيَت**: dua tempat di Al-Mujadilah (8, 9): ﴿وَمَعْصِيَتِ الرَّسُولِ﴾.',
 contoh:[{ayat:'وَيَتَنَاجَوْنَ بِالْإِثْمِ وَالْعُدْوَانِ وَمَعْصِيَتِ الرَّسُولِ',hl:'مَعْصِيَتِ',surah:'QS. Al-Mujadilah: 8',ket:'Ta\' mabsuthah.'}],
 mindmap:MM('Bait 238',['لَعْنَت',['Ali \'Imran 61','An-Nur 7']],['مَعْصِيَت','Al-Mujadilah 8, 9'])
});

B({n:239,judul:'امْرَأَت dan lainnya',
 s1:'وَامْرَأَتٌ مُضَافَةٌ لِزَوْجِهَا',s2:'وَابْنَتْ وَفِطْرَتْ شَجَرَتْ دُخَانِهَا',
 terjemah:'Dan «imra\'at» yang disandarkan kepada suaminya; dan «ibnat», «fiṭrat», dan «syajarat» (di surah) Ad-Dukhan.',
 mufradat:[['امْرَأَت مُضَافَةٌ لِزَوْجِهَا','istri (disandarkan ke suami)','7 tempat'],['ابْنَت','putri','At-Tahrim: 12'],['فِطْرَت','fitrah','Ar-Rum: 30'],['شَجَرَت','pohon','Ad-Dukhan: 43']],
 syarah:'- **امْرَأَت** yang **disandarkan kepada suaminya**: ﴿امْرَأَتُ الْعَزِيزِ﴾ (Yusuf: 30, 51), ﴿امْرَأَتُ عِمْرَانَ﴾ (Ali \'Imran: 35), ﴿امْرَأَتُ فِرْعَوْنَ﴾ (Al-Qashash: 9; At-Tahrim: 11), ﴿امْرَأَتَ نُوحٍ وَامْرَأَتَ لُوطٍ﴾ (At-Tahrim: 10). Total **tujuh**.\n- ﴿وَمَرْيَمَ ابْنَتَ عِمْرَانَ﴾ (At-Tahrim: 12).\n- ﴿فِطْرَتَ اللَّهِ﴾ (Ar-Rum: 30).\n- ﴿إِنَّ شَجَرَتَ الزَّقُّومِ﴾ (Ad-Dukhan: 43).\n\nAl-Bayan al-Wafi mencatat: tidak ada dalam Al-Qur\'an lafazh «امرأت» yang disandarkan kepada selain suami dan ditulis dengan ta\'.',
 contoh:[{ayat:'إِذْ قَالَتِ امْرَأَتُ عِمْرَانَ',hl:'امْرَأَتُ',surah:'QS. Ali \'Imran: 35',ket:'Ta\' mabsuthah.'}],
 nukilan:[WF('ولم يوجد في القرآن الكريم لفظ «امرأت» مضافاً إلى غير زوجها مكتوباً بالتاء','Dalam Al-Qur\'an tidak ditemukan lafazh «imra\'at» yang disandarkan kepada selain suaminya lalu ditulis dengan ta\' terbuka.',114)],
 mindmap:MM('Bait 239',['امْرَأَت + suami: 7'],['ابْنَت','At-Tahrim 12'],['فِطْرَت','Ar-Rum 30'],['شَجَرَت','Ad-Dukhan 43'])
});

B({n:240,judul:'قُرَّت dan سُنَّت',
 s1:'قُرَّتْ عَيْنٍ سُنَّتْ الْأَنْفَالِ مَعْ',s2:'ثَلَاثِ فَاطِرٍ وَغَافِرٍ وَقَعْ',
 terjemah:'«Qurrat ‘ain», «sunnat» di Al-Anfal bersama tiga (tempat) di Fathir dan (satu) di Ghafir.',
 mufradat:[['قُرَّتُ عَيْنٍ','penyejuk mata','Al-Qashash: 9'],['سُنَّت','sunnah (ketetapan)','Al-Anfal: 38, Fathir: 43 (×3), Ghafir: 85']],
 syarah:'- ﴿قُرَّتُ عَيْنٍ لِي وَلَكَ﴾ (Al-Qashash: 9).\n- **سُنَّت** pada **lima** tempat: ﴿فَقَدْ مَضَتْ سُنَّتُ الْأَوَّلِينَ﴾ (Al-Anfal: 38); tiga di Fathir: 43 (﴿سُنَّتَ الْأَوَّلِينَ ... لِسُنَّتِ اللَّهِ تَبْدِيلًا ... لِسُنَّتِ اللَّهِ تَحْوِيلًا﴾); dan Ghafir: 85.',
 contoh:[{ayat:'فَلَنْ تَجِدَ لِسُنَّتِ اللَّهِ تَبْدِيلًا',hl:'لِسُنَّتِ',surah:'QS. Fathir: 43',ket:'Ta\' mabsuthah.'}],
 mindmap:MM('Bait 240',['قُرَّت عَيْنٍ','Al-Qashash 9'],['سُنَّت: 5',['Al-Anfal 38','Fathir 43 ×3','Ghafir 85']])
});

B({n:241,judul:'بَقِيَّت، جَنَّت، كَلِمَت',
 s1:'بَقِيَّتُ اللَّهِ وَجَنَّتْ وَقَعَتْ',s2:'وَأَوْسَطَ الْأَعْرَافِ تَمَّتْ كَلِمَتْ',
 terjemah:'«Baqiyyatullāh», dan «jannat» (di) Al-Waqi\'ah; dan di tengah Al-A\'raf «tammat kalimat».',
 mufradat:[['بَقِيَّتُ اللَّهِ','Hud: 86',''],['جَنَّتُ نَعِيمٍ','Al-Waqi\'ah: 89',''],['تَمَّتْ كَلِمَتُ','Al-A\'raf: 137','']],
 syarah:'- ﴿بَقِيَّتُ اللَّهِ خَيْرٌ لَكُمْ﴾ (Hud: 86).\n- ﴿وَجَنَّتُ نَعِيمٍ﴾ (Al-Waqi\'ah: 89).\n- ﴿وَتَمَّتْ كَلِمَتُ رَبِّكَ الْحُسْنَى﴾ (Al-A\'raf: 137), tempat tengah di Al-A\'raf.',
 contoh:[{ayat:'فَرَوْحٌ وَرَيْحَانٌ وَجَنَّتُ نَعِيمٍ',hl:'جَنَّتُ',surah:'QS. Al-Waqi\'ah: 89',ket:'Ta\' mabsuthah.'}],
 mindmap:MM('Bait 241',['بَقِيَّتُ اللَّهِ','Hud 86'],['جَنَّتُ نَعِيمٍ','Al-Waqi\'ah 89'],['كَلِمَتُ رَبِّكَ','Al-A\'raf 137'])
});

B({n:242,judul:'Yang diperselisihkan qurra\' (jamak/mufrad)',
 s1:'وَكُلُّ مَا فِيهِ خِلَافُ الْقُرَّا',s2:'جَمْعًا وَإِفْرَادًا بِتَاءٍ يُدْرَى',
 terjemah:'Dan setiap (kata) yang padanya ada perbedaan qurra\' antara jamak dan mufrad, diketahui (ditulis) dengan ta\'.',
 mufradat:[['جَمْعًا وَإِفْرَادًا','jamak dan tunggal','']],
 syarah:'Kaidah: setiap kata yang **dibaca jamak oleh sebagian qurra\' dan mufrad oleh yang lain** ditulis dengan **ta\' terbuka**, agar rasm dapat menampung kedua bacaan. Bagi Hafsh yang membacanya mufrad, waqafnya dengan **ta\'**. Rinciannya pada bait berikut.',
 contoh:[],
 mindmap:MM('Bait 242',['Khilaf jamak/mufrad','Ditulis ت','Waqaf ت'])
});

B({n:243,judul:'غَيَابَت، جِمَالَت، بَيِّنَت، ثَمَرَات',
 s1:'وَهْيَ غَيَابَتْ وَجِمَالَتْ بَيِّنَتْ',s2:'بِفَاطِرٍ وَثَمَرَاتُ فُصِّلَتْ',
 terjemah:'Yaitu «ghayābat», «jimālat», «bayyinat» di Fathir, dan «ṡamarāt» di Fushshilat,',
 mufradat:[['غَيَابَتِ الْجُبِّ','Yusuf: 10, 15',''],['جِمَالَتٌ','Al-Mursalat: 33',''],['بَيِّنَتٍ','Fathir: 40',''],['ثَمَرَاتٍ','Fushshilat: 47','']],
 syarah:'- ﴿فِي غَيَابَتِ الْجُبِّ﴾ (Yusuf: 10, 15).\n- ﴿كَأَنَّهُ جِمَالَتٌ صُفْرٌ﴾ (Al-Mursalat: 33).\n- ﴿فَهُمْ عَلَى بَيِّنَتٍ مِنْهُ﴾ (Fathir: 40).\n- ﴿مِنْ ثَمَرَاتٍ مِنْ أَكْمَامِهَا﴾ (Fushshilat: 47).',
 contoh:[{ayat:'وَأَلْقُوهُ فِي غَيَابَتِ الْجُبِّ',hl:'غَيَابَتِ',surah:'QS. Yusuf: 10',ket:'Waqaf ta\'.'}],
 mindmap:MM('Bait 243',['غَيَابَت (Yusuf)','جِمَالَت (Al-Mursalat)','بَيِّنَت (Fathir)','ثَمَرَات (Fushshilat)'])
});

B({n:244,judul:'الْغُرُفَات dan آيَات',
 s1:'فِي الْغُرُفَاتِ سَبَأٍ وَءَايَاتُ',s2:'فِي يُوسُفٍ وَالْعَنْكَبُوتِ ثَابِتُ',
 terjemah:'(Dan) «al-ghurufāt» di Saba\', dan «āyāt» di Yusuf dan Al-\'Ankabut, tetap (dengan ta\').',
 mufradat:[['الْغُرُفَاتِ','Saba\': 37',''],['آيَاتٌ','Yusuf: 7, Al-\'Ankabut: 50','']],
 syarah:'- ﴿وَهُمْ فِي الْغُرُفَاتِ آمِنُونَ﴾ (Saba\': 37).\n- ﴿آيَاتٌ لِلسَّائِلِينَ﴾ (Yusuf: 7).\n- ﴿لَوْلَا أُنْزِلَ عَلَيْهِ آيَاتٌ مِنْ رَبِّهِ﴾ (Al-\'Ankabut: 50).\n\nKata-kata ini dibaca jamak oleh Hafsh, tetapi tetap disebut karena mufrad pada qira\'at lain.',
 contoh:[{ayat:'لَقَدْ كَانَ فِي يُوسُفَ وَإِخْوَتِهِ آيَاتٌ لِلسَّائِلِينَ',hl:'آيَاتٌ',surah:'QS. Yusuf: 7',ket:'Khilaf jamak/mufrad.'}],
 mindmap:MM('Bait 244',['الْغُرُفَات (Saba\')','آيَات (Yusuf, Al-\'Ankabut)'])
});

B({n:245,judul:'كَلِمَت',
 s1:'وَكَلِمَتْ الْانْعَامِ يُونُسَ مَعَا',s2:'وَالْخُلْفُ فِي الثَّانِي وَطَوْلٍ وَقَعَا',
 terjemah:'Dan «kalimat» di Al-An\'am, di Yunus (dua tempat); dan khilaf pada yang kedua (Yunus) dan di Ath-Thaul (Ghafir).',
 mufradat:[['الْانْعَامِ','Al-An\'am: 115',''],['يُونُسَ مَعَا','Yunus: 33, 96',''],['طَوْلٍ','Ghafir (Dzith-Thaul): 6','']],
 syarah:'**كَلِمَت**:\n- ﴿وَتَمَّتْ كَلِمَتُ رَبِّكَ صِدْقًا وَعَدْلًا﴾ (Al-An\'am: 115).\n- Yunus: 33 dan 96.\n- Ghafir: 6.\n\nNazhim menyebut **khilaf** (antara para ulama rasm) pada Yunus yang kedua dan Ghafir. Bagi Hafsh semuanya dibaca mufrad dan diwaqafkan dengan **ta\'**, mengikuti mushaf yang beredar.',
 contoh:[{ayat:'كَذَلِكَ حَقَّتْ كَلِمَتُ رَبِّكَ',hl:'كَلِمَتُ',surah:'QS. Yunus: 33',ket:'Ta\' mabsuthah.'}],
 mindmap:MM('Bait 245',['كَلِمَت',['Al-An\'am 115','Yunus 33, 96','Ghafir 6']],['Khilaf rasm','Yunus 96, Ghafir 6'])
});

B({n:246,judul:'Waqaf dengan ta\'',
 s1:'وَقِفْ بِتَاءٍ يَا أَبَتْ وَلَاتَا',s2:'هَيْهَاتَ مَرْضَاتَ وَذَاتَ اللَّاتَا',
 terjemah:'Berhentilah dengan ta\' pada «yā abat», «lāta», «haihāta», «marḍāt», «żāt», dan «al-lāt».',
 mufradat:[['يَا أَبَتِ','wahai ayahku',''],['لَاتَ','dan bukan','Shad: 3'],['هَيْهَاتَ','jauh sekali','Al-Mu\'minun: 36'],['مَرْضَاتِ','keridhaan',''],['ذَاتَ','yang memiliki',''],['اللَّاتَ','Lata (berhala)','An-Najm: 19']],
 syarah:'Kata-kata yang **diwaqafkan dengan ta\'** bagi Hafsh, mengikuti rasm:\n- ﴿يَا أَبَتِ﴾ (Yusuf, Maryam, Al-Qashash, Ash-Shaffat).\n- ﴿وَلَاتَ حِينَ﴾ (Shad: 3).\n- ﴿هَيْهَاتَ هَيْهَاتَ﴾ (Al-Mu\'minun: 36).\n- ﴿مَرْضَاتِ﴾.\n- ﴿ذَاتَ بَهْجَةٍ﴾ dan sejenisnya.\n- ﴿اللَّاتَ وَالْعُزَّى﴾ (An-Najm: 19).\n\nSebagian qurra\' lain mewaqafkan beberapa di antaranya dengan ha\'.',
 contoh:[{ayat:'هَيْهَاتَ هَيْهَاتَ لِمَا تُوعَدُونَ',hl:'هَيْهَاتَ',surah:'QS. Al-Mu\'minun: 36',ket:'Waqaf ta\'.'}],
 mindmap:MM('Bait 246',['Waqaf ت',['يَا أَبَتِ','لَاتَ','هَيْهَاتَ','مَرْضَاتِ','ذَاتَ','اللَّاتَ']])
});

BAB({id:'hadzf',title:'Hadzf & Itsbat Huruf Mad',ar:'بَابُ الْمَحْذُوفِ وَالثَّابِتِ مِنْ حُرُوفِ الْمَدِّ',from:247,to:256,
 mindmap:MM('Hadzf & itsbat',['Wau dibuang: 5',['يَمْحُ','يَدْعُ ×2','سَنَدْعُ','صَالِحُ']],['Ya\' dibuang',['يُؤْتِ','اخْشَوْنِ','الْجَوَارِ','صَالِ','هَادِ','الْوَادِ','يُنَادِ','نُنْجِ','تُغْنِ','يُرِدْنِ','يَا عِبَادِ']],['Alif dibuang','أَيُّهَ ×3'],['Alif: waqaf saja',['أَنَا','لَكِنَّا','الظُّنُونَا…','قَوَارِيرَا (1)','سَلَاسِلَا: 2 wajah']],['Ya\' jamak: waqaf ada','7 tempat'])});

B({n:247,judul:'Wau dan ya\' yang dibuang',
 s1:'وَاعْرِفْ لِمَحْذُوفٍ مِنَ الْوَاوِ وَيَا',s2:'إِنْ كَانَ قَبْلَ سَاكِنٍ قَدْ أَتَيَا',
 terjemah:'Ketahuilah (kata-kata) yang dibuang (dalam rasm) dari wau dan ya\', bila keduanya datang sebelum huruf sukun.',
 mufradat:[['مَحْذُوفٍ','yang dibuang','dalam rasm'],['قَبْلَ سَاكِنٍ','sebelum sukun','']],
 syarah:'Huruf mad yang bertemu **huruf sukun** di kata sesudahnya **gugur dalam lafazh** ketika washal (karena dua sukun bertemu), tetapi **tetap ditulis** dan dibaca ketika **waqaf**: ﴿قُلْنَا اهْبِطُوا﴾، ﴿مُلَاقُو اللَّهِ﴾.\n\nNamun ada kata-kata yang wau atau ya\'-nya **dibuang juga dalam rasm**. Pada kata-kata ini, waqafnya **tanpa** huruf mad itu, mengikuti rasm. Rinciannya pada bait berikut.',
 contoh:[{ayat:'قُلْنَا اهْبِطُوا مِنْهَا جَمِيعًا',hl:'قُلْنَا اهْبِطُوا',surah:'QS. Al-Baqarah: 38',ket:'Alif tertulis; gugur ketika washal, dibaca ketika waqaf.'}],
 nukilan:[WF('فإذا جاء بعدها حرف ساكن فإننا نحذف حرف المد وصلاً ونثبته وقفاً','Bila huruf mad diikuti huruf sukun, ia dibuang ketika washal dan ditetapkan ketika waqaf, seperti «qulnā» dan «mulāqū».',118)],
 mindmap:MM('Bait 247',['Umum','Mad + sukun: gugur washal, ada waqaf'],['Khusus','Dibuang juga dalam rasm → waqaf tanpa mad'])
});

B({n:248,judul:'Wau yang dibuang',
 s1:'يَمْحُ بِشُورَى يَدْعُ الِاسْرَا وَالْقَمَرْ',s2:'سَنَدْعُ وَالتَّحْرِيمِ صَالِحُ اسْتَقَرْ',
 terjemah:'«Yamḥu» di Asy-Syura, «yad‘u» di Al-Isra\' dan Al-Qamar, «sanad‘u», dan di At-Tahrim «ṣāliḥu» telah tetap.',
 mufradat:[['يَمْحُ','Asy-Syura: 24',''],['يَدْعُ','Al-Isra\': 11, Al-Qamar: 6',''],['سَنَدْعُ','Al-\'Alaq: 18',''],['صَالِحُ','At-Tahrim: 4','']],
 syarah:'**Wau** dibuang dalam rasm pada **lima** tempat:\n1. ﴿وَيَمْحُ اللَّهُ الْبَاطِلَ﴾ (Asy-Syura: 24).\n2. ﴿وَيَدْعُ الْإِنْسَانُ﴾ (Al-Isra\': 11).\n3. ﴿يَوْمَ يَدْعُ الدَّاعِ﴾ (Al-Qamar: 6).\n4. ﴿سَنَدْعُ الزَّبَانِيَةَ﴾ (Al-\'Alaq: 18).\n5. ﴿وَصَالِحُ الْمُؤْمِنِينَ﴾ (At-Tahrim: 4), menurut pendapat bahwa ia jamak (asalnya صَالِحُو).\n\nWaqafnya **tanpa wau**. Di tempat lain wau tetap ditulis, seperti ﴿يَمْحُو اللَّهُ مَا يَشَاءُ﴾ (Ar-Ra\'d: 39).',
 contoh:[{ayat:'سَنَدْعُ الزَّبَانِيَةَ',hl:'سَنَدْعُ',surah:'QS. Al-\'Alaq: 18',ket:'Waqaf «sanad‘»: tanpa wau.'}],
 nukilan:[WF('ثم ذكر الناظم مواضع حذف الواو في خمسة مواضع... وقد ثبتت في غيرها من المواضع القرآنية مثل «يمحو الله ما يشاء» [الرعد: 39]','Nazhim menyebut wau dibuang di lima tempat; di tempat lain ia tetap ditulis, seperti «yamḥullāhu mā yasyā\'» (Ar-Ra\'d: 39).',119)],
 mindmap:MM('Bait 248',['Wau dibuang: 5',['يَمْحُ (Asy-Syura)','يَدْعُ (Al-Isra\')','يَدْعُ (Al-Qamar)','سَنَدْعُ','صَالِحُ (At-Tahrim)']])
});

B({n:249,judul:'Ya\' yang dibuang (1)',
 s1:'يُؤْتِ النِّسَا اخْشَوْنِ الْجَوَارِ صَالِ هَادْ',s2:'حَجٍّ وَرُومٍ أَرْبَعُ الْوَادِ يُنَادْ',
 terjemah:'«Yu\'ti» (An-Nisa\'), «ikhsyauni», «al-jawāri», «ṣāli», «hādi» (Al-Hajj dan Ar-Rum), empat «al-wādi», dan «yunādi».',
 mufradat:[['يُؤْتِ','An-Nisa\': 146',''],['اخْشَوْنِ الْيَوْمَ','Al-Ma\'idah: 3',''],['الْجَوَارِ','Asy-Syura: 32, Ar-Rahman: 24, At-Takwir: 16',''],['صَالِ الْجَحِيمِ','Ash-Shaffat: 163',''],['لَهَادِ / بِهَادِ','Al-Hajj: 54, Ar-Rum: 53',''],['الْوَادِ','4 tempat',''],['يُنَادِ الْمُنَادِ','Qaf: 41','']],
 syarah:'**Ya\'** dibuang dalam rasm, washal maupun waqaf bagi Hafsh:\n- ﴿وَسَوْفَ يُؤْتِ اللَّهُ﴾ (An-Nisa\': 146).\n- ﴿وَاخْشَوْنِ الْيَوْمَ﴾ (Al-Ma\'idah: 3).\n- ﴿الْجَوَارِ﴾ (Asy-Syura: 32; Ar-Rahman: 24; At-Takwir: 16).\n- ﴿صَالِ الْجَحِيمِ﴾ (Ash-Shaffat: 163).\n- ﴿لَهَادِ الَّذِينَ آمَنُوا﴾ (Al-Hajj: 54), ﴿بِهَادِ الْعُمْيِ﴾ (Ar-Rum: 53).\n- **الْوَادِ** di empat tempat: Thaha: 12, An-Nazi\'at: 16, An-Naml: 18, Al-Qashash: 30.\n- ﴿يَوْمَ يُنَادِ الْمُنَادِ﴾ (Qaf: 41).',
 contoh:[{ayat:'إِنَّكَ بِالْوَادِ الْمُقَدَّسِ طُوًى',hl:'بِالْوَادِ',surah:'QS. Thaha: 12',ket:'Waqaf «bil-wād»: tanpa ya\'.'}],
 nukilan:[WF('ثم ذكر الناظم مواضع حذف الياء وصلاً ووقفاً لحفص عن عاصم في ستة عشر موضعاً','Kemudian nazhim menyebut tempat-tempat ya\' yang dibuang, washal maupun waqaf, bagi Hafsh pada enam belas tempat.',119)],
 mindmap:MM('Bait 249',['Ya\' dibuang',['يُؤْتِ','اخْشَوْنِ','الْجَوَارِ ×3','صَالِ','هَادِ ×2','الْوَادِ ×4','يُنَادِ']])
});

B({n:250,judul:'Ya\' yang dibuang (2)',
 s1:'نُنْجِ الَّذِي فِي يُونُسٍ تُغْنِ النُّذُرْ',s2:'يُرِدْنِ يَا عِبَادِ أَوَّلَ الزُّمَرْ',
 terjemah:'«Nunji» yang ada di Yunus, «tughni an-nużur», «yuridni», dan «yā ‘ibādi» yang pertama di Az-Zumar.',
 mufradat:[['نُنْجِ الْمُؤْمِنِينَ','Yunus: 103',''],['تُغْنِ النُّذُرُ','Al-Qamar: 5',''],['يُرِدْنِ الرَّحْمَنُ','Yasin: 23',''],['يَا عِبَادِ','Az-Zumar: 10','']],
 syarah:'Lanjutan ya\' yang dibuang:\n- ﴿كَذَلِكَ حَقًّا عَلَيْنَا نُنْجِ الْمُؤْمِنِينَ﴾ (Yunus: 103).\n- ﴿فَمَا تُغْنِ النُّذُرُ﴾ (Al-Qamar: 5).\n- ﴿إِنْ يُرِدْنِ الرَّحْمَنُ بِضُرٍّ﴾ (Yasin: 23).\n- ﴿قُلْ يَا عِبَادِ الَّذِينَ آمَنُوا﴾ (Az-Zumar: 10, yang pertama).\n\nKetika waqaf, semuanya **tanpa ya\'**.',
 contoh:[{ayat:'حِكْمَةٌ بَالِغَةٌ ۖ فَمَا تُغْنِ النُّذُرُ',hl:'تُغْنِ',surah:'QS. Al-Qamar: 5',ket:'Ya\' dibuang.'}],
 mindmap:MM('Bait 250',['Ya\' dibuang',['نُنْجِ (Yunus)','تُغْنِ (Al-Qamar)','يُرِدْنِ (Yasin)','يَا عِبَادِ (Az-Zumar 10)']])
});

B({n:251,judul:'Alif yang dibuang: أَيُّهَ',
 s1:'وَالْأَلِفَ احْذِفْ إِنْ تَصِلْ أَوْ تَقِفِ',s2:'مِنْ أَيُّهَ الرَّحْمَنِ نُورِ الزُّخْرُفِ',
 terjemah:'Dan alif, buanglah, baik engkau washal maupun waqaf, dari «ayyuha» (di) Ar-Rahman, An-Nur, dan Az-Zukhruf.',
 mufradat:[['أَيُّهَ','wahai','alif dibuang dalam rasm']],
 syarah:'**Alif** setelah ha\' pada «أَيُّهَ» dibuang dalam rasm di **tiga** tempat:\n- ﴿أَيُّهَ الثَّقَلَانِ﴾ (Ar-Rahman: 31).\n- ﴿أَيُّهَ الْمُؤْمِنُونَ﴾ (An-Nur: 31).\n- ﴿يَا أَيُّهَ السَّاحِرُ﴾ (Az-Zukhruf: 49).\n\nBagi Hafsh, ha\' **berdhammah** ketika washal, dan ketika **waqaf** dibaca **ha\' sukun** tanpa alif.',
 contoh:[{ayat:'سَنَفْرُغُ لَكُمْ أَيُّهَ الثَّقَلَانِ',hl:'أَيُّهَ',surah:'QS. Ar-Rahman: 31',ket:'Waqaf «ayyuh».'}],
 mindmap:MM('Bait 251',['أَيُّهَ (tanpa alif)',['Ar-Rahman 31','An-Nur 31','Az-Zukhruf 49']],['Waqaf','Ha\' sukun'])
});

B({n:252,judul:'Alif: tetap ketika waqaf, gugur ketika washal (1)',
 s1:'وَأَثْبِتِ انْ وَقَفْتَ لَا إِنْ تَصِلِ',s2:'أَنَا وَلَكِنَّا بِكَهْفٍ تَنْجَلِي',
 terjemah:'Dan tetapkanlah (alif) bila engkau waqaf, bukan bila washal, (pada) «anā» dan «lākinnā» di Al-Kahfi, sehingga menjadi jelas.',
 mufradat:[['أَنَا','aku','alif ditulis'],['لَكِنَّا','tetapi aku','Al-Kahfi: 38']],
 syarah:'Alif yang **ditulis**, tetapi **dibaca hanya ketika waqaf** dan **tidak dibaca ketika washal**:\n- ﴿**أَنَا**﴾ di seluruh Al-Qur\'an: washal «ana», waqaf «anā».\n- ﴿**لَكِنَّا** هُوَ اللَّهُ رَبِّي﴾ (Al-Kahfi: 38): washal «lākinna», waqaf «lākinnā».',
 contoh:[{ayat:'لَكِنَّا هُوَ اللَّهُ رَبِّي',hl:'لَكِنَّا',surah:'QS. Al-Kahfi: 38',ket:'Washal tanpa alif.'}],
 mindmap:MM('Bait 252',['Alif: waqaf ya, washal tidak',['أَنَا','لَكِنَّا (Al-Kahfi)']])
});

B({n:253,judul:'Alif: tetap ketika waqaf (2)',
 s1:'كَذَا الظُّنُونَا وَالرَّسُولَا نَسْفَعَا',s2:'وَلَيَكُونًا وَالسَّبِيلَا وَمَعَا',
 terjemah:'Demikian pula «aẓ-ẓunūnā», «ar-rasūlā», «(la)nasfa‘ā», «wa layakūnā», «as-sabīlā», dan bersama (itu)...',
 mufradat:[['الظُّنُونَا','Al-Ahzab: 10',''],['الرَّسُولَا','Al-Ahzab: 66',''],['لَنَسْفَعًا','Al-\'Alaq: 15','nun taukid khafifah'],['وَلَيَكُونًا','Yusuf: 32','nun taukid khafifah'],['السَّبِيلَا','Al-Ahzab: 67','']],
 syarah:'Lanjutan alif yang dibaca **hanya ketika waqaf**:\n- ﴿الظُّنُونَا﴾ (Al-Ahzab: 10), ﴿الرَّسُولَا﴾ (Al-Ahzab: 66), ﴿السَّبِيلَا﴾ (Al-Ahzab: 67): alif ithlaq penyesuai fashilah.\n- ﴿لَنَسْفَعًا﴾ (Al-\'Alaq: 15) dan ﴿وَلَيَكُونًا﴾ (Yusuf: 32): nun taukid khafifah ditulis tanwin; waqafnya dengan **alif**, seperti tanwin fathah.',
 contoh:[{ayat:'وَتَظُنُّونَ بِاللَّهِ الظُّنُونَا',hl:'الظُّنُونَا',surah:'QS. Al-Ahzab: 10',ket:'Waqaf dengan alif.'}],
 mindmap:MM('Bait 253',['Al-Ahzab',['الظُّنُونَا','الرَّسُولَا','السَّبِيلَا']],['Nun taukid',['لَنَسْفَعًا','وَلَيَكُونًا']])
});

B({n:254,judul:'قَوَارِيرَا dan سَلَاسِلَا',
 s1:'أُولَى قَوَارِيرَا وَفِي سَلَاسِلَا',s2:'حَذْفٌ وَإِثْبَاتٌ بِوَقْفٍ حُصِّلَا',
 terjemah:'(Dan) «qawārīrā» yang pertama; dan pada «salāsilā», membuang dan menetapkan (alif) ketika waqaf telah diperoleh.',
 mufradat:[['قَوَارِيرَا','gelas-gelas','Al-Insan: 15'],['سَلَاسِلَا','rantai-rantai','Al-Insan: 4']],
 syarah:'- ﴿كَانَتْ **قَوَارِيرَا**﴾ (Al-Insan: 15, yang **pertama**): waqaf dengan **alif**. Yang kedua (ayat 16) waqaf **tanpa alif**.\n- ﴿إِنَّا أَعْتَدْنَا لِلْكَافِرِينَ **سَلَاسِلَا**﴾ (Al-Insan: 4): ketika waqaf ada **dua wajah**: dengan alif (salāsilā) atau tanpa alif dengan sukun (salāsil). Ketika washal, tanpa alif.',
 contoh:[{ayat:'إِنَّا أَعْتَدْنَا لِلْكَافِرِينَ سَلَاسِلَا وَأَغْلَالًا وَسَعِيرًا',hl:'سَلَاسِلَا',surah:'QS. Al-Insan: 4',ket:'Waqaf: dengan / tanpa alif.'}],
 mindmap:MM('Bait 254',['قَوَارِيرَا (1)','Waqaf alif'],['قَوَارِيرَا (2)','Waqaf tanpa alif'],['سَلَاسِلَا','Waqaf: alif / sukun'])
});

B({n:255,judul:'Ya\' jamak tetap ketika waqaf',
 s1:'وَأَثْبِتِ الْيَاءَ الَّتِي فِي الْجَمْعِ',s2:'وَقْفًا لَدَى مَوَاضِعٍ أَيْ سَبْعِ',
 terjemah:'Dan tetapkanlah ya\' yang ada pada (kata) jamak ketika waqaf, pada beberapa tempat, yaitu tujuh.',
 mufradat:[['الْيَاءَ الَّتِي فِي الْجَمْعِ','ya\' jamak mudzakkar salim (mudhaf)','']],
 syarah:'Ya\' **jamak** (nun gugur karena idhafah) yang **gugur ketika washal** karena bertemu sukun, tetapi **tertulis**, sehingga **ditetapkan ketika waqaf**. Nazhim menyebut **tujuh** tempat yang sering keliru diwaqafkan tanpa ya\' (bait berikut).',
 contoh:[],
 mindmap:MM('Bait 255',['Ya\' jamak mudhaf',['Washal: gugur','Waqaf: tetap']],'7 tempat')
});

B({n:256,judul:'Tujuh tempat',
 s1:'ءَاتِي مُقِيمِي حَاضِرِي مُحِلِّي',s2:'وَمُهْلِكِي وَمُعْجِزِي فِي الْكُلِّ',
 terjemah:'«Ātī», «muqīmī», «ḥāḍirī», «muḥillī», «muhlikī», dan «mu‘jizī» pada semua (tempatnya).',
 mufradat:[['آتِي الرَّحْمَنِ','Maryam: 93',''],['الْمُقِيمِي الصَّلَاةِ','Al-Hajj: 35',''],['حَاضِرِي الْمَسْجِدِ','Al-Baqarah: 196',''],['مُحِلِّي الصَّيْدِ','Al-Ma\'idah: 1',''],['مُهْلِكِي الْقُرَى','Al-Qashash: 59',''],['مُعْجِزِي اللَّهِ','At-Taubah: 2, 3','']],
 syarah:'Tujuh tempat itu:\n1. ﴿إِلَّا آتِي الرَّحْمَنِ عَبْدًا﴾ (Maryam: 93).\n2. ﴿وَالْمُقِيمِي الصَّلَاةِ﴾ (Al-Hajj: 35).\n3. ﴿حَاضِرِي الْمَسْجِدِ الْحَرَامِ﴾ (Al-Baqarah: 196).\n4. ﴿غَيْرَ مُحِلِّي الصَّيْدِ﴾ (Al-Ma\'idah: 1).\n5. ﴿وَمَا كُنَّا مُهْلِكِي الْقُرَى﴾ (Al-Qashash: 59).\n6–7. ﴿غَيْرُ مُعْجِزِي اللَّهِ﴾ (At-Taubah: 2, 3).\n\nKetika waqaf: «ātī», «al-muqīmī», dan seterusnya, **dengan ya\'**.',
 contoh:[{ayat:'وَالْمُقِيمِي الصَّلَاةِ',hl:'الْمُقِيمِي',surah:'QS. Al-Hajj: 35',ket:'Waqaf dengan ya\'.'}],
 mindmap:MM('Bait 256',['7 tempat',['آتِي','الْمُقِيمِي','حَاضِرِي','مُحِلِّي','مُهْلِكِي','مُعْجِزِي ×2']])
});

BAB({id:'hamzahwashl',title:'Ibtida\' dengan Hamzah Washl',ar:'بَابُ الِابْتِدَاءِ بِهَمْزِ الْوَصْلِ',from:257,to:260,
 mindmap:MM('Hamzah washal',['Fi\'il',['Huruf ke-3 dhammah asli → dhammah','Fathah/kasrah/dhammah \'aridh → kasrah']],['Isim',['ابْن، امْرِئ، اثْنَيْن، اسْم… → kasrah','أَلْ → fathah']],['Hamzah sukun sesudahnya','→ huruf mad: ايتُونِي، اوتُمِنَ'])});

B({n:257,judul:'Fi\'il: dhammah',
 s1:'وَابْدَأْ بِضَمٍّ هَمْزَ وَصْلِ فِعْلِ',s2:'ثَالِثُهُ فِيهِ انْضِمَامٌ أَصْلِي',
 terjemah:'Mulailah dengan dhammah hamzah washal fi\'il yang huruf ketiganya berdhammah asli.',
 mufradat:[['هَمْزَ وَصْلِ','hamzah washal','tetap di awal, gugur di tengah'],['ثَالِثُهُ','huruf ketiganya',''],['انْضِمَامٌ أَصْلِي','dhammah asli','']],
 syarah:'**Hamzah washal**: hamzah tambahan di awal kata yang **dibaca ketika memulai** dan **gugur ketika washal**. Ia dibutuhkan karena orang Arab tidak memulai dengan huruf sukun.\n\nPada **fi\'il**: bila **huruf ketiga** berdhammah **asli** (lazim), hamzah washal dibaca **dhammah**: ﴿انْظُرْ﴾ → «unẓur», ﴿اقْتُلُوا﴾ → «uqtulū», ﴿اسْتُهْزِئَ﴾ → «ustuhzi\'a».',
 contoh:[{ayat:'انْظُرْ كَيْفَ ضَرَبُوا لَكَ الْأَمْثَالَ',hl:'انْظُرْ',surah:'QS. Al-Isra\': 48',ket:'Mulai «unẓur».'}],
 nukilan:[WF('همزة الوصل: هي التي تثبت في الابتداء وتسقط في الدرج... ولذلك سماها الخليل بن أحمد الفراهيدي: سلم اللسان','Hamzah washal tetap ketika memulai dan gugur ketika washal; karena memudahkan lisan, al-Khalil bin Ahmad menamainya «sullam al-lisān» (tangga lisan).',122)],
 mindmap:MM('Bait 257',['Hamzah washal',['Dibaca saat mulai','Gugur saat washal']],['Fi\'il, huruf ke-3 dhammah asli','→ dhammah'])
});

B({n:258,judul:'Fi\'il: kasrah',
 s1:'وَاكْسِرْهُ إِنْ يُفْتَحْ وَيُكْسَرْ أَوْ يُضَمْ',s2:'بِعَارِضٍ كَابْنُوا اقْضُوا وَائْتُوا امْشُوا يُؤَمْ',
 terjemah:'Kasrahkanlah ia bila (huruf ketiga) difathah, dikasrah, atau didhammah karena \'aridh, seperti «ibnū», «iqḍū», «i\'tū», «imsyū».',
 mufradat:[['بِعَارِضٍ','karena \'aridh','dhammah tidak asli'],['ابْنُوا','bangunlah','asal ابْنِيُوا'],['امْشُوا','berjalanlah','asal امْشِيُوا']],
 syarah:'Hamzah washal fi\'il dibaca **kasrah** bila huruf ketiga:\n- **Fathah**: ﴿اذْهَبْ﴾ → «iżhab».\n- **Kasrah**: ﴿اضْرِبْ﴾ → «iḍrib».\n- **Dhammah \'aridh** (tidak asli): ﴿ابْنُوا﴾، ﴿اقْضُوا﴾، ﴿ائْتُوا﴾، ﴿امْشُوا﴾. Asalnya berkasrah (ابْنِيُوا، اقْضِيُوا…), lalu didhammah karena wau jamak.',
 contoh:[{ayat:'أَنِ امْشُوا وَاصْبِرُوا',hl:'امْشُوا',surah:'QS. Shad: 6',ket:'Mulai «imsyū».'}],
 mindmap:MM('Bait 258',['Kasrah bila huruf ke-3',['Fathah: اذْهَبْ','Kasrah: اضْرِبْ','Dhammah \'aridh: امْشُوا، ابْنُوا']])
});

B({n:259,judul:'Isim',
 s1:'وَاكْسِرْهُ فِي ابْنٍ وَامْرِئٍ وَاثْنَيْنِ',s2:'وَاسْمٍ وَفِي أَلْ فَتْحُهُ كَالدَّيْنِ',
 terjemah:'Kasrahkanlah ia pada «ibn», «imri\'», «iṡnain», dan «ism»; dan pada «al» fathahnya, seperti «ad-dain».',
 mufradat:[['ابْن، امْرِئ، اثْنَيْن، اسْم','isim-isim berhamzah washal',''],['أَلْ','al ta\'rif','fathah']],
 syarah:'Pada **isim** yang berhamzah washal (ابْن، ابْنَة، امْرِئ، امْرَأَة، اثْنَيْن، اثْنَتَيْن، اسْم), hamzahnya dibaca **kasrah**: ﴿ابْنَ مَرْيَمَ﴾ → «ibna», ﴿امْرَأَتُ﴾ → «imra\'atu».\n\nPada **al ta\'rif**, hamzahnya dibaca **fathah**: ﴿الدَّيْنِ﴾ → «ad-dain», ﴿الْحَمْدُ﴾ → «al-ḥamdu».\n\nPengecualian khusus: ﴿بِئْسَ الِاسْمُ﴾ (Al-Hujurat: 11) ketika dimulai dari «al-ism» ada dua wajah: «al-ismu» atau «lismu».',
 contoh:[{ayat:'بِئْسَ الِاسْمُ الْفُسُوقُ',hl:'الِاسْمُ',surah:'QS. Al-Hujurat: 11',ket:'Mulai: «al-ism» / «lism».'}],
 mindmap:MM('Bait 259',['Isim → kasrah',['ابْن','امْرِئ','اثْنَيْن','اسْم']],['أَلْ → fathah'],['بِئْسَ الِاسْمُ','Dua wajah'])
});

B({n:260,judul:'Hamzah sukun setelah hamzah washal',
 s1:'وَحَالَ بَدْءٍ أَبْدِلَنْ هَمْزًا سَكَنْ',s2:'يَاءً بِـ«ايتُونِي» وَوَاوًا بِـ«اوتُمِنْ»',
 terjemah:'Ketika memulai, gantilah hamzah sukun menjadi ya\' pada «ītūnī» dan wau pada «ūtumin».',
 mufradat:[['أَبْدِلَنْ','gantilah',''],['ايتُونِي','datangkanlah kepadaku',''],['اوتُمِنَ','yang diberi amanah','Al-Baqarah: 283']],
 syarah:'Bila setelah hamzah washal ada **hamzah sukun**, maka ketika **memulai** hamzah sukun itu **diganti huruf mad** yang sejenis harakat hamzah washal:\n- Kasrah → **ya\'**: ﴿ائْتُونِي﴾ → «ītūnī», ﴿ائْذَنْ لِي﴾ → «iżan lī».\n- Dhammah → **wau**: ﴿الَّذِي اؤْتُمِنَ﴾ → mulai «ūtumina».\n\nKetika washal, hamzah washal gugur dan hamzah sukun dibaca jelas: ﴿الَّذِي اؤْتُمِنَ﴾ → «allażi\'tumina».',
 contoh:[{ayat:'فَلْيُؤَدِّ الَّذِي اؤْتُمِنَ أَمَانَتَهُ',hl:'اؤْتُمِنَ',surah:'QS. Al-Baqarah: 283',ket:'Mulai: «ūtumina».'},{ayat:'ائْتُونِي بِكِتَابٍ',hl:'ائْتُونِي',surah:'QS. Al-Ahqaf: 4',ket:'Mulai: «ītūnī».'}],
 mindmap:MM('Bait 260',['Mulai',['Kasrah + ءْ → ي: ايتُونِي','Dhammah + ءْ → و: اوتُمِنَ']],['Washal','Hamzah sukun dibaca'])
});

BAB({id:'khatimah',title:'Khatimah',ar:'خَاتِمَةٌ',from:261,to:265,
 mindmap:MM('Khatimah',['Hamdalah','Taufiq menyelesaikan'],['Doa untuk nazhim','Ridha, terjaga, surga'],['Shalawat','Selama qari berdoa saat khatam'])});

B({n:261,judul:'Hamdalah penutup',
 s1:'وَالْحَمْدُ لِلَّهِ الَّذِي وَفَّقَنِي',s2:'إِلَى تَمَامِ نَظْمِ مَا عَلَّمَنِي',
 terjemah:'Segala puji bagi Allah yang memberiku taufiq hingga sempurnanya nazhm (tentang) apa yang Dia ajarkan kepadaku.',
 mufradat:[['وَفَّقَنِي','memberiku taufiq',''],['مَا عَلَّمَنِي','apa yang Dia ajarkan kepadaku','']],
 syarah:'Nazhim menutup sebagaimana ia membuka: dengan **hamdalah**. Ia mengakui bahwa selesainya nazhm adalah **taufiq** Allah, dan ilmunya adalah **pengajaran** dari Allah.',
 contoh:[],
 nukilan:[WF('ختم الناظم رحمه الله تعالى نظمه المبارك الموسوم بالسلسبيل الشافي بالحمد والثناء على الله تعالى الذي وفقه إلى إتمام هذه الأبيات','Nazhim menutup nazhm yang diberkahi ini dengan hamdalah dan pujian kepada Allah yang memberinya taufiq menyelesaikan bait-bait ini, sambil mengakui karunia Allah yang mengajarkan ilmu ini kepadanya.',126)],
 mindmap:MM('Bait 261',['Hamdalah',['Taufiq menyelesaikan','Ilmu dari Allah']])
});

B({n:262,judul:'Doa untuk nazhim',
 s1:'أَسْأَلُكَ اللَّهُمَّ يَا مَوْلَانَا',s2:'تَرْضَى عَلَى نَاظِمِهِ عُثْمَانَا',
 terjemah:'Aku memohon kepada-Mu, ya Allah, wahai Pelindung kami, agar Engkau ridha kepada penyusunnya, \'Utsman.',
 mufradat:[['مَوْلَانَا','pelindung kami',''],['نَاظِمِهِ','penyusunnya',''],['عُثْمَانَا','\'Utsman','nama nazhim']],
 syarah:'Nazhim menyebut **namanya sendiri**, \'Utsman (bin Sulaiman Murad), dan memohon **ridha** Allah untuknya. Inilah salah satu bukti penisbatan nazhm kepadanya.',
 contoh:[],
 mindmap:MM('Bait 262',['Doa','Ridha Allah'],['Nama nazhim','\'Utsman (bin Sulaiman Murad)'])
});

B({n:263,judul:'Terjaga di dunia, surga di akhirat',
 s1:'وَاحْفَظْهُ فِي الدُّنْيَا مِنَ الْآفَاتِ',s2:'وَادْخِلْهُ بَعْدَ الْمَوْتِ فِي الْجَنَّاتِ',
 terjemah:'Jagalah ia di dunia dari berbagai bencana, dan masukkanlah ia setelah mati ke dalam surga-surga.',
 mufradat:[['الْآفَاتِ','bencana','penyakit dan musibah'],['ادْخِلْهُ','masukkanlah dia','hamzah qatha\' dibaca washal karena wazan']],
 syarah:'Doa kebaikan dunia (terjaga dari **bencana**) dan akhirat (masuk **surga**). Al-Bayan al-Wafi menafsirkan bencana dunia: penyakit, sakit, dan musibah.',
 contoh:[],
 mindmap:MM('Bait 263',['Dunia','Terjaga dari bencana'],['Akhirat','Surga'])
});

B({n:264,judul:'Shalawat penutup',
 s1:'وَصَلِّ يَا رَبَّ الْعِبَادِ دَائِمَا',s2:'عَلَى النَّبِيْ وَآلِهِ وَسَلِّمَا',
 terjemah:'Dan limpahkanlah shalawat, wahai Tuhan para hamba, selalu, atas Nabi dan keluarganya, serta salam.',
 mufradat:[['دَائِمَا','selalu',''],['سَلِّمَا','limpahkan salam','alif ithlaq']],
 syarah:'Nazhm ditutup dengan **shalawat dan salam** yang terus-menerus atas Nabi ﷺ dan keluarganya, sebagaimana dibuka di bait pertama.',
 contoh:[],
 mindmap:MM('Bait 264',['Shalawat & salam',['Nabi ﷺ','Keluarga'],'Selalu'])
});

B({n:265,judul:'Selama qari berdoa ketika khatam',
 s1:'مَا دَامَ يَدْعُو قَارِئُ الْقُرْءَانِ',s2:'فِي الْخَتْمِ بِالْقَلْبِ وَبِاللِّسَانِ',
 terjemah:'Selama pembaca Al-Qur\'an berdoa ketika khatam, dengan hati dan dengan lisan.',
 mufradat:[['الْخَتْمِ','khatam',''],['بِالْقَلْبِ وَبِاللِّسَانِ','dengan hati dan lisan','']],
 syarah:'Shalawat itu dimohonkan **selama** masih ada pembaca Al-Qur\'an yang **berdoa ketika khatam**, yakni selamanya. Ini isyarat kepada adab berdoa setelah khatam Al-Qur\'an, dengan **hati** yang hadir dan **lisan** yang mengucap.',
 contoh:[],
 mindmap:MM('Bait 265',['Selama','Qari berdoa saat khatam'],['Dengan',['Hati','Lisan']])
});

BAB({id:'risalah',title:'Risalah Qashr Munfashil (Thayyibah)',ar:'رِسَالَةُ قَصْرِ الْمُنْفَصِلِ لِحَفْصٍ مِنْ طَرِيقِ الطَّيِّبَةِ',from:266,to:280,
 mindmap:MM('Qashr munfashil (Hafsh, Thayyibah)',['Mad',['Muttashil 4/5/6','Raum boleh pada ketiganya','Mad ta\'zhim 4 + ghunnah ل ر (hanya dengan isyba\', al-Kamil)']],['Wajah khusus',['بَسْطَةً: shad (khilaf)','آلذَّكَرَيْنِ: ibdal (tashil hanya dengan ta\'zhim)','يَلْهَثْ، ارْكَبْ: izhar/idgham','تَأْمَنَّا: isymam saja','4 saktah: saktah/idraj','ع: tawassuth','فِرْقٍ: tafkhim','ضُعْف: dhammah lebih utama','آتَانِ: hadzf saat waqaf','سَلَاسِلْ: tanpa alif','يس، ن: idgham/izhar','نَخْلُقكُّمْ: idgham kamil']])});

B({n:266,judul:'Pembuka risalah',
 s1:'الْحَمْدُ لِلَّهِ مُصَلِّيًا عَلَى',s2:'نَبِيِّهِ وَآلِهِ وَمَنْ تَلَا',
 terjemah:'Segala puji bagi Allah, seraya bershalawat atas Nabi-Nya, keluarganya, dan siapa saja yang mengikuti.',
 mufradat:[['مُصَلِّيًا','seraya bershalawat',''],['مَنْ تَلَا','yang mengikuti','']],
 syarah:'Ini awal **Risalah Qashr al-Munfashil li-Hafsh min Thariq ath-Thayyibah**, juga karya Syaikh \'Utsman Murad, dalam 15 bait. Isinya: syarat-syarat (tahrirat) bagi yang membaca Hafsh dengan **qashr munfashil** (2 harakat) dari thariq **Thayyibah an-Nasyr**, bukan dari asy-Syathibiyyah.\n\nMenurut muhaqqiq cetakan ini, risalah ini ada dalam naskah «خ» dan tidak ada dalam naskah «ط».\n\n**Penomoran**: di situs ini risalah diberi nomor 266–280 (= risalah bait 1–15).',
 dhabth:[{l:'(seluruh risalah)',k:'Catatan muhaqqiq (no. 137): risalah ini ada dalam naskah «خ», tidak ada dalam naskah «ط». Isinya adalah upaya nazhim mentahrir jalur qashr munfashil bagi Hafsh dari thariq ath-Thayyibah.',s:'Tahqiq Dr. Hamid Khairullah, catatan kaki no. 137'}],
 contoh:[],
 mindmap:MM('Risalah 1',['Risalah 15 bait','Qashr munfashil Hafsh','Thariq ath-Thayyibah'])
});

B({n:267,judul:'Syarat-syarat qashr',
 s1:'وَبَعْدُ هَذِهِ شُرُوطٌ وَاجِبَةْ',s2:'لِقَصْرِ حَفْصٍ مِنْ طَرِيقِ الطَّيِّبَةْ',
 terjemah:'Amma ba\'du: inilah syarat-syarat yang wajib untuk qashr Hafsh dari thariq ath-Thayyibah.',
 mufradat:[['شُرُوطٌ وَاجِبَةْ','syarat-syarat wajib','tahrirat'],['الطَّيِّبَة','Thayyibah an-Nasyr','nazhm Ibnul Jazari']],
 syarah:'Membaca Hafsh dengan **qashr munfashil** sah dari beberapa jalur ath-Thayyibah. Tetapi jalur-jalur itu membawa konsekuensi pada wajah-wajah lain. Jika qashr dicampur dengan wajah khas asy-Syathibiyyah, terjadi **talfiq** (mencampur jalur) yang tidak diriwayatkan. Bait-bait berikut menyebut syarat-syarat itu.',
 contoh:[],
 mindmap:MM('Risalah 2',['Qashr munfashil sah','Wajib ikut syarat jalurnya'],['Tujuan','Hindari talfiq'])
});

B({n:268,judul:'Muttashil bersama qashr',
 s1:'فَإِنْ قَصَرْتَ فَامْدُدِ الْمُتَّصِلَا',s2:'أَرْبَعَةً أَوْ خَمْسَةً أَوْ طَوِّلَا',
 terjemah:'Bila engkau qashr (munfashil), panjangkanlah muttashil empat, atau lima, atau panjangkan (enam).',
 mufradat:[['قَصَرْتَ','engkau memendekkan','munfashil 2'],['طَوِّلَا','panjangkanlah','6 harakat']],
 syarah:'Bersama qashr munfashil, **muttashil** boleh **4**, **5**, atau **6** harakat sesuai jalurnya. Thul (6) pada muttashil ketika washal tidak ada dalam asy-Syathibiyyah; ia termasuk konsekuensi jalur ath-Thayyibah.',
 contoh:[{ayat:'إِذَا جَاءَ نَصْرُ اللَّهِ',hl:'جَاءَ',surah:'QS. An-Nashr: 1',ket:'Dengan qashr: 4/5/6.'}],
 mindmap:MM('Risalah 3',['Qashr munfashil','Muttashil 4 / 5 / 6'])
});

B({n:269,judul:'Raum pada ketiga kadar',
 s1:'وَالرَّوْمُ يَأْتِي فِي الثَّلَاثِ كُلِّهَا',s2:'لِأَنَّهُ فِي الْوَقْفِ مِثْلُ وَصْلِهَا',
 terjemah:'Dan raum datang pada ketiga (kadar) itu semuanya, karena ia ketika waqaf seperti washalnya.',
 mufradat:[['الثَّلَاث','tiga kadar','4/5/6'],['مِثْلُ وَصْلِهَا','seperti washalnya','']],
 syarah:'Ketika waqaf dengan **raum** pada muttashil berujung hamzah, boleh **ketiga** kadar (4, 5, 6). Alasannya, raum seperti washal (bait 119), dan pada jalur ini 6 harakat juga ada ketika washal.\n\nBandingkan dengan asy-Syathibiyyah: raum hanya dengan 4/5, karena 6 hanya muncul ketika waqaf dengan sukun.',
 contoh:[{ayat:'وَالسَّمَاءِ',hl:'السَّمَاءِ',surah:'QS. Al-Buruj: 1',ket:'Raum: 4/5/6 (qashr).'}],
 mindmap:MM('Risalah 4',['Raum muttashil','4 / 5 / 6'],['Sebab','Raum = washal'])
});

B({n:270,judul:'Mad ta\'zhim dan ghunnah ل ر',
 s1:'وَالْبَعْضُ لِلتَّعْظِيمِ مَدَّ أَرْبَعَةْ',s2:'وَغُنَّةٌ فِي اللَّامِ وَالرَّاءِ مَعَهْ',
 terjemah:'Sebagian (jalur) memanjangkan empat (harakat) untuk ta\'zhim, dan (ada) ghunnah pada lam dan ra\' bersamanya.',
 mufradat:[['لِلتَّعْظِيمِ','untuk pengagungan','لَا إِلَهَ إِلَّا'],['غُنَّةٌ فِي اللَّامِ وَالرَّاءِ','ghunnah pada idgham nun ke ل ر','']],
 syarah:'Sebagian jalur qashr membaca **mad ta\'zhim**: munfashil pada «**لَا**» dalam ﴿لَا إِلَهَ إِلَّا﴾ (dan sejenisnya) dipanjangkan **4** harakat untuk mengagungkan, walaupun munfashil lain dibaca 2.\n\nBersama wajah ini datang wajah **ghunnah** ketika nun sukun/tanwin diidghamkan ke **lam** dan **ra\'**.\n\nCatatan muhaqqiq: naskah «خ» menulis «اللَّاء» sebagai ganti «اللَّام»; itu tashif.',
 dhabth:[{l:'وَغُنَّةٌ فِي اللَّامِ',k:'Naskah «خ»: «فِي اللَّاءِ»; menurut muhaqqiq itu tashif.',s:'Tahqiq Dr. Hamid Khairullah, catatan kaki no. 138'}],
 contoh:[{ayat:'لَا إِلَهَ إِلَّا هُوَ',hl:'لَا إِلَهَ',surah:'QS. Al-Baqarah: 255',ket:'Mad ta\'zhim: 4.'}],
 mindmap:MM('Risalah 5',['Mad ta\'zhim','لَا إِلَهَ: 4'],['Ghunnah','Idgham nun ke ل ر'])
});

B({n:271,judul:'Syaratnya: isyba\' muttashil (al-Kamil)',
 s1:'لَكِنْ مَعَ الْإِشْبَاعِ فِي الْمُتَّصِلِ',s2:'نَصَّ عَلَى هَذَا كِتَابُ الْكَامِلِ',
 terjemah:'Akan tetapi (itu) bersama isyba\' (6) pada muttashil; hal ini ditegaskan oleh kitab al-Kamil.',
 mufradat:[['الْإِشْبَاع','memanjangkan penuh','6 harakat'],['الْكَامِل','al-Kamil','karya al-Hudzali (w. 465 H)']],
 syarah:'Mad ta\'zhim dan ghunnah pada ل ر (bait sebelumnya) hanya boleh bila **muttashil 6 harakat** (isyba\'). Ini dinukil dari kitab **al-Kamil** karya Abu al-Qasim Yusuf bin \'Ali **al-Hudzali** al-Maghribi (w. 465 H), kitab qira\'at sepuluh dan empat tambahan.\n\nCatatan muhaqqiq: naskah «خ» menulis «الْكِتَابُ الْكَامِلُ», yang merusak wazan dan makna.',
 dhabth:[{l:'كِتَابُ الْكَامِلِ',k:'Naskah «خ»: «الْكِتَابُ الْكَامِلُ», merusak wazan dan makna. Al-Kamil adalah kitab qira\'at karya Abu al-Qasim Yusuf bin \'Ali al-Hudzali (w. 465 H).',s:'Tahqiq Dr. Hamid Khairullah, catatan kaki no. 139'}],
 contoh:[],
 mindmap:MM('Risalah 6',['Ta\'zhim + ghunnah ل ر','Hanya dengan muttashil 6'],['Sumber','Al-Kamil (al-Hudzali)'])
});

B({n:272,judul:'بَسْطَةً dan الْمُصَيْطِرُونَ',
 s1:'وَبَسْطَةً بِالصَّادِ فِي الْأَعْرَافِ',s2:'وَهَلْ وَذِكْرُ الطُّورِ بِالْخِلَافِ',
 terjemah:'Dan «baṣṭah» dengan shad di Al-A\'raf, dan «hal» serta (lafazh) yang disebut di Ath-Thur dengan khilaf.',
 mufradat:[['بَسْطَةً','Al-A\'raf: 69',''],['ذِكْرُ الطُّورِ','lafazh di Ath-Thur','الْمُصَيْطِرُونَ (37)']],
 syarah:'Dengan qashr munfashil:\n- ﴿**بَسْطَةً**﴾ (Al-A\'raf: 69) dibaca dengan **shad**, berbeda dari asy-Syathibiyyah yang dengan sin (bait 200).\n- Lafazh di **Ath-Thur** (﴿الْمُصَيْطِرُونَ﴾) dengan **khilaf** (sin/shad).\n\n**Catatan teks**: cetakan tertulis «وَهَلْ», tetapi catatan muhaqqiq (no. 140) justru menjelaskan kata «**وَبَقَرْ**»: yaitu tempat di Al-Baqarah, lafazh ﴿وَيَبْصُطُ﴾ (245). Ia menyebut naskah «خ» menulis «وَبَكَر», yang menurutnya tashif dari «وَبَقَرْ» yang ia tetapkan. Dengan bacaan «وَبَقَرْ», maknanya: ﴿يَبْسُطُ﴾ di Al-Baqarah dan lafazh di Ath-Thur, keduanya dengan khilaf. Bacaan ini lebih sesuai dengan konteks.',
 dhabth:[{l:'وَهَلْ',k:'Catatan muhaqqiq no. 140 mengomentari «**وَبَقَرْ**»: «yakni tempat di Al-Baqarah, lafazh ﴿وَيَبْصُطُ﴾ (245); dalam naskah خ tertulis (وبكر) sebagai ganti (وبقر), aku tidak tahu maksudnya, barangkali tashif dari yang terakhir yang aku tetapkan menurut pengetahuanku». Jadi «وَهَلْ» dalam cetakan kemungkinan besar salah cetak dari «وَبَقَرْ».',s:'Tahqiq Dr. Hamid Khairullah, catatan kaki no. 140'}],
 contoh:[{ayat:'وَزَادَكُمْ فِي الْخَلْقِ بَسْطَةً',hl:'بَسْطَةً',surah:'QS. Al-A\'raf: 69',ket:'Qashr: shad.'}],
 mindmap:MM('Risalah 7',['بَسْطَةً (Al-A\'raf)','Shad'],['يَبْسُطُ (Al-Baqarah) & الْمُصَيْطِرُونَ','Khilaf'],['Catatan teks','وَهَلْ → وَبَقَرْ?'])
});

B({n:273,judul:'آلذَّكَرَيْنِ dan sejenisnya',
 s1:'وَلَا تُسَهِّلْ بَابَ ءَالذَّكَرَيْنِ',s2:'إِلَّا لِتَعْظِيمٍ فَبِالْوَجْهَيْنِ',
 terjemah:'Jangan men-tashil bab «āż-żakarain», kecuali bersama (mad) ta\'zhim, maka dengan dua wajah.',
 mufradat:[['بَابَ ءَالذَّكَرَيْنِ','آلذَّكَرَيْنِ، آلْآنَ، آللَّهُ',''],['فَبِالْوَجْهَيْنِ','dengan dua wajah','ibdal dan tashil']],
 syarah:'Pada ﴿آلذَّكَرَيْنِ﴾، ﴿آلْآنَ﴾، ﴿آللَّهُ﴾ (bait 112): dengan qashr munfashil hanya **ibdal**, **tanpa tashil**, **kecuali** bila membaca dengan **mad ta\'zhim**; maka kedua wajah (ibdal dan tashil) boleh.',
 contoh:[{ayat:'آلْآنَ وَقَدْ كُنْتُمْ بِهِ تَسْتَعْجِلُونَ',hl:'آلْآنَ',surah:'QS. Yunus: 51',ket:'Qashr: ibdal (tashil hanya dengan ta\'zhim).'}],
 mindmap:MM('Risalah 8',['آلذَّكَرَيْنِ dkk.',['Qashr: ibdal saja','+ ta\'zhim: ibdal / tashil']])
});

B({n:274,judul:'يَلْهَثْ، ارْكَبْ، تَأْمَنَّا',
 s1:'وَارْكَبْ بِالِاظْهَارِ وَبِالْإِدْغَامِ',s2:'وَنُونُ تَأْمَنَّا فَبِالْإِشْمَامِ',
 terjemah:'Dan «irkab» dengan izhar dan dengan idgham; dan nun «ta\'mannā» dengan isymam.',
 mufradat:[['ارْكَبْ مَعَنَا','Hud: 42',''],['تَأْمَنَّا','Yusuf: 11','']],
 syarah:'Dengan qashr munfashil:\n- ﴿ارْكَبْ مَعَنَا﴾ (dan yang sejenis dalam kaidah ini, ﴿يَلْهَثْ ذَلِكَ﴾): boleh **izhar** dan **idgham**.\n- ﴿تَأْمَنَّا﴾: hanya **isymam**; wajah raum/ikhtilas tidak dibaca.\n\nSyaikh Abdul Hamid menegaskan hal yang sama dalam daurah (lihat bait 82).',
 contoh:[{ayat:'مَا لَكَ لَا تَأْمَنَّا عَلَى يُوسُفَ',hl:'تَأْمَنَّا',surah:'QS. Yusuf: 11',ket:'Qashr: isymam saja.'}],
 mindmap:MM('Risalah 9',['ارْكَبْ مَعَنَا','Izhar / idgham'],['تَأْمَنَّا','Isymam saja'])
});

B({n:275,judul:'Empat saktah',
 s1:'وَأَرْبَعُ السَّكْتِ كَنَحْوِ عِوَجَا',s2:'فَاسْكُتْ عَلَيْهَا كُلِّهَا أَوْ أَدْرِجَا',
 terjemah:'Dan empat saktah, seperti «‘iwajā», saktahlah pada semuanya atau sambunglah (tanpa saktah).',
 mufradat:[['أَرْبَعُ السَّكْتِ','empat saktah','bait 202'],['أَدْرِجَا','sambunglah tanpa saktah','idraj']],
 syarah:'Empat saktah Hafsh (﴿عِوَجًا﴾، ﴿مَرْقَدِنَا﴾، ﴿مَنْ رَاقٍ﴾، ﴿بَلْ رَانَ﴾): dengan qashr munfashil boleh **saktah** pada semuanya, atau **idraj** (tanpa saktah) pada semuanya.\n\nTanpa saktah: ﴿مَنْ رَاقٍ﴾ diidghamkan (mar-rāq) dan ﴿بَلْ رَانَ﴾ diidghamkan (bar-rān).',
 contoh:[{ayat:'كَلَّا ۖ بَلْ ۜ رَانَ عَلَى قُلُوبِهِمْ',hl:'بَلْ ۜ رَانَ',surah:'QS. Al-Muthaffifin: 14',ket:'Qashr: saktah / idraj (idgham).'}],
 mindmap:MM('Risalah 10',['4 saktah',['Saktah semua','Idraj semua']])
});

B({n:276,judul:'\'Ain Maryam dan Asy-Syura',
 s1:'وَعَيْنَ مَرْيَمَ وَعَيْنَ الشُّورَى',s2:'وَسِّطْ وَلَا تُشْبِعْهُمَا كَثِيرَا',
 terjemah:'Dan \'ain (pada awal) Maryam dan \'ain (pada awal) Asy-Syura, bacalah tawassuth, dan jangan memanjangkan keduanya terlalu panjang.',
 mufradat:[['وَسِّطْ','bacalah sedang','4 harakat'],['لَا تُشْبِعْهُمَا','jangan isyba\'','bukan 6']],
 syarah:'Dengan qashr munfashil, «**ع**» dalam ﴿كهيعص﴾ dan ﴿عسق﴾ dibaca **tawassuth** (4) saja, **tanpa isyba\'** (6). Bandingkan dengan asy-Syathibiyyah: 4 atau 6 (bait 114).',
 contoh:[{ayat:'كهيعص',hl:'كهيعص',surah:'QS. Maryam: 1',ket:'Qashr: ‘ain 4 saja.'}],
 mindmap:MM('Risalah 11',['ع (Maryam, Asy-Syura)','Tawassuth 4 saja'])
});

B({n:277,judul:'فِرْقٍ dan ضُعْف',
 s1:'فِرْقٍ بِتَفْخِيمٍ وَضَمُّ الضُّعْفِ',s2:'فِي الرُّومِ أَوْلَى مَعْ جَوَازِ الْخُلْفِ',
 terjemah:'«Firqin» dengan tafkhim; dan dhammah «aḍ-ḍu‘f» di Ar-Rum lebih utama, dengan bolehnya khilaf.',
 mufradat:[['فِرْقٍ','Asy-Syu\'ara\': 63',''],['ضُعْف','Ar-Rum: 54','']],
 syarah:'Dengan qashr munfashil:\n- ﴿فِرْقٍ﴾: **tafkhim** saja (bandingkan bait 171).\n- ﴿ضَعْفٍ﴾ di Ar-Rum: **dhammah lebih utama** (bandingkan dengan asy-Syathibiyyah yang mendahulukan fathah), dan fathah tetap boleh.\n\nCatatan muhaqqiq: naskah «خ» menulis «أَوَّلًا» sebagai ganti «أَوْلَى»; ia memilih «أَوْلَى» karena lebih sesuai.',
 dhabth:[{l:'أَوْلَى',k:'Naskah «خ»: «أَوَّلًا». Bila dibaca «أَوَّلًا» itu tashif, atau «أَوْ لَا»; muhaqqiq memilih «أَوْلَى» karena lebih sesuai.',s:'Tahqiq Dr. Hamid Khairullah, catatan kaki no. 141'}],
 contoh:[{ayat:'فَكَانَ كُلُّ فِرْقٍ كَالطَّوْدِ الْعَظِيمِ',hl:'فِرْقٍ',surah:'QS. Asy-Syu\'ara\': 63',ket:'Qashr: tafkhim.'}],
 mindmap:MM('Risalah 12',['فِرْقٍ','Tafkhim'],['ضُعْف (Ar-Rum)','Dhammah lebih utama; fathah boleh']),
 syaikh:SYS([{t:'Sejalan dengan daurah',k:'Syaikh menegaskan dalam daurah: bagi yang mengambil qashr munfashil dari ath-Thayyibah, ﴿فِرْقٍ﴾ hanya tafkhim.'}])
});

B({n:278,judul:'آتَانِ dan سَلَاسِلْ',
 s1:'وَيَا فَمَا ءَاتَانِيَ احْذِفْ إِنْ تَقِفْ',s2:'وَقِفْ عَلَى سَلَاسِلَا بِلَا أَلِفْ',
 terjemah:'Dan ya\' «famā ātāniya», buanglah bila engkau waqaf; dan waqaflah pada «salāsilā» tanpa alif.',
 mufradat:[['احْذِفْ','buanglah',''],['بِلَا أَلِفْ','tanpa alif','']],
 syarah:'Dengan qashr munfashil:\n- ﴿فَمَا آتَانِيَ اللَّهُ﴾ ketika waqaf: **hadzf** ya\' saja («ātān»). Bandingkan bait 205.\n- ﴿سَلَاسِلَا﴾ ketika waqaf: **tanpa alif** saja («salāsil»). Bandingkan bait 254.\n\nCatatan muhaqqiq: naskah «خ» menulis «بِالْأَلِفْ», yang merusak wazan dan makna. Menurutnya, waqaf «salāsilā» dengan alif pada jalur ini hanya diriwayatkan dari thariq al-Hammami dari al-Kamil (rujukan: Sharih an-Nash karya adh-Dhabba\').',
 dhabth:[{l:'بِلَا أَلِفْ',k:'Naskah «خ»: «بِالْأَلِفْ», merusak wazan dan makna; waqaf «salāsilā» dengan mad tidak diriwayatkan (bagi qashr) kecuali dari thariq al-Hammami dari al-Kamil. Lihat Sharih an-Nash karya adh-Dhabba\'.',s:'Tahqiq Dr. Hamid Khairullah, catatan kaki no. 142'}],
 contoh:[{ayat:'إِنَّا أَعْتَدْنَا لِلْكَافِرِينَ سَلَاسِلَا',hl:'سَلَاسِلَا',surah:'QS. Al-Insan: 4',ket:'Qashr: waqaf «salāsil».'}],
 mindmap:MM('Risalah 13',['آتَانِ','Waqaf: hadzf ya\''],['سَلَاسِلْ','Waqaf tanpa alif'])
});

B({n:279,judul:'يس، ن dan نَخْلُقكُّمْ',
 s1:'يَاسِينَ نُونَ بِالْخِلَافِ تُدَّغَمْ',s2:'وَفِي أَلَمْ نَخْلُقكُّمُ الْإِدْغَامُ تَمْ',
 terjemah:'(Nun) «Yāsīn» dan «Nūn» diidghamkan dengan khilaf; dan pada «alam nakhluqkum» idghamnya sempurna.',
 mufradat:[['تُدَّغَمْ','diidghamkan',''],['الْإِدْغَامُ تَمْ','idgham sempurna','kamil']],
 syarah:'Dengan qashr munfashil:\n- ﴿يس ۝ وَالْقُرْآنِ﴾ dan ﴿ن ۝ وَالْقَلَمِ﴾: **idgham** atau **izhar** (khilaf). Bandingkan bait 201: asy-Syathibiyyah izhar saja.\n- ﴿أَلَمْ نَخْلُقكُّمْ﴾: **idgham kamil** saja (bandingkan bait 199).',
 contoh:[{ayat:'يس ۝ وَالْقُرْآنِ الْحَكِيمِ',hl:'يس ۝ وَالْقُرْآنِ',surah:'QS. Yasin: 1–2',ket:'Qashr: idgham / izhar.'}],
 mindmap:MM('Risalah 14',['يس، ن','Idgham / izhar'],['نَخْلُقكُّمْ','Idgham kamil'])
});

B({n:280,judul:'Penutup risalah',
 s1:'وَأَفْضَلُ الصَّلَاةِ وَالسَّلَامِ',s2:'عَلَى النَّبِيْ وَآلِهِ الْكِرَامِ',
 terjemah:'Dan shalawat serta salam yang paling utama atas Nabi dan keluarganya yang mulia.',
 mufradat:[['الْكِرَامِ','yang mulia','']],
 syarah:'Risalah ditutup dengan **shalawat dan salam**.\n\n**Ringkasan risalah** (qashr munfashil bagi Hafsh dari ath-Thayyibah): muttashil 4/5/6, raum pada ketiganya; mad ta\'zhim dan ghunnah ل ر hanya dengan isyba\' muttashil; بَسْطَةً dengan shad; آلذَّكَرَيْنِ ibdal (tashil hanya dengan ta\'zhim); ارْكَبْ izhar/idgham; تَأْمَنَّا isymam; empat saktah: saktah atau idraj; ‘ain 4; فِرْقٍ tafkhim; ضُعْف dhammah lebih utama; آتَانِ hadzf; سَلَاسِلْ tanpa alif; يس dan ن idgham/izhar; نَخْلُقكُّمْ idgham kamil.',
 contoh:[],
 mindmap:MM('Risalah 15',['Shalawat & salam'],['Ringkasan','Lihat mind map bab'])
});

T.quiz=[
 {n:9,q:'Di antara dua surah, wajah manakah yang TERLARANG?',o:['Qath\' semua','Qath\' akhir surah, basmalah disambung ke awal surah','Akhir surah disambung ke basmalah, lalu waqaf pada basmalah','Washl semua'],k:2,why:'«وَلَا تَصِلْ أُولَاهُمَا»: agar basmalah tidak disangka bagian dari akhir surah sebelumnya.'},
 {n:10,q:'Antara Al-Anfal dan At-Taubah, wajah yang dibaca adalah …',o:['Hanya dengan basmalah','Washl, saktah, dan waqf, semuanya tanpa basmalah','Hanya waqf','Washl dengan basmalah'],k:1,why:'«وَصْلٌ وَسَكْتٌ ثُمَّ وَقْفٌ يَا فَتَى», tanpa basmalah karena At-Taubah tidak diawali basmalah.'},
 {n:15,q:'Tanwin tetap ada dalam …',o:['Tulisan dan waqaf','Lafazh dan washal','Lafazh dan tulisan','Semua keadaan'],k:1,why:'«تَثْبُتُ فِي اللَّفْظِ وَفِي الْوَصْلِ وَلَا تَثْبُتُ فِي الْخَطِّ وَفِي الْوَقْفِ».'},
 {n:19,q:'Kata manakah yang dibaca izhar muthlaq?',o:['مَنْ يَقُولُ','قِنْوَانٌ','مِنْ نِعْمَةٍ','مِنْ رَبِّهِمْ'],k:1,why:'Nun sukun dan huruf idgham dalam satu kata: الدُّنْيَا، بُنْيَان، صِنْوَان، قِنْوَان.'},
 {n:27,q:'Apa yang diperingatkan nazhim pada nun dan mim bertasydid?',o:['Meninggalkan ghunnah ketika waqaf','Memanjangkan huruf sebelumnya','Menebalkan ghunnah','Mengikhfa\'kannya'],k:1,why:'«وَاحْذَرْ لِمَا قَبْلَهُمَا أَنْ تَمْدُدَا»: kesalahan tamthith.'},
 {n:30,q:'Mengapa izhar mim sukun paling ditekankan sebelum و dan ف?',o:['Karena keduanya huruf halq','Karena makhraj و sama dan ف dekat dengan mim','Karena keduanya huruf qalqalah','Karena keduanya huruf isti\'la\''],k:1,why:'Wau sama-sama dari dua bibir; fa\' dari bibir bawah dan gigi seri atas, dekat dengan mim.'},
 {n:33,q:'Menurut nazhim, ghunnah naqishah ada pada …',o:['Musyaddad','Mudgham','Mukhfa','Muzhhar'],k:3,why:'«كَامِلَةٌ لَدَى الثَّلَاثَةِ الْأُوَلْ، نَاقِصَةٌ فِي الرَّابِعِ».'},
 {n:42,q:'Lam pada ﴿الْتَقَى﴾ dibaca …',o:['Idgham karena sesudahnya ta\'','Izhar karena lam fi\'il','Ikhfa\'','Idgham naqish'],k:1,why:'Itu lam fi\'il, diizharkan kecuali bertemu lam dan ra\'.'},
 {n:45,q:'Siapa yang menghitung makhraj 17?',o:['Quthrub','Sibawaih','Al-Khalil dan Ibnul Jazari','Al-Farra\''],k:2,why:'«وَمَذْهَبُ الْخَلِيلِ وَابْنِ الْجَزَرِي قَدَّرَهَا بِسَبْعَةٍ وَعَشَرِ».'},
 {n:53,q:'Dari sisi mana dhad paling banyak diucapkan?',o:['Kanan','Kiri','Ujung lidah','Tengah lidah'],k:1,why:'«وَكَوْنُهَا الْيُسْرَى هُوَ الْكَثِيرُ وَبِالْيَمِينِ نُطْقُهَا عَسِيرُ».'},
 {n:66,q:'Gelar «hawa\'iyyah» diberikan kepada …',o:['Huruf halq','Huruf mad','Huruf shafir','Huruf syafawiyyah'],k:1,why:'«فَهْيَ حُرُوفُ الْجَوْفِ بِالتَّحْقِيقِ».'},
 {n:70,q:'Huruf far\'iyyah yang ada dalam riwayat Hafsh adalah …',o:['Shad musymmah dan ya\' musymmah','Hamzah musahhalah (ءَأَعْجَمِيٌّ) dan alif mumalah (مَجْرٜىٰهَا)','Alif mumalah di banyak tempat','Tidak ada'],k:1,why:'Hafsh men-tashil ءَأَعْجَمِيٌّ dan mengimalahkan مَجْرٜىٰهَا saja.'},
 {n:79,q:'Bila huruf pertama berharakat dan huruf kedua sukun, namanya …',o:['Shaghir','Kabir','Muthlaq','Mutajanis'],k:2,why:'«أَوْ سَكَنَ الثَّانِي فَسَمِّ مُطْلَقَا».'},
 {n:81,q:'Mengapa ﴿فِي يَوْمٍ﴾ tidak diidghamkan?',o:['Karena dua kata','Karena huruf pertama huruf mad','Karena ya\' huruf lin','Karena mutajanisain'],k:1,why:'Syarat idgham mitslain shaghir: huruf pertama bukan huruf mad.'},
 {n:82,q:'Dua wajah ﴿تَأْمَنَّا﴾ bagi Hafsh thariq asy-Syathibiyyah adalah …',o:['Izhar dan idgham','Isymam dan raum','Imalah dan taqlil','Tashil dan ibdal'],k:1,why:'«وَجْهَانِ إِشْمَامٌ وَرَوْمٌ يُعْنَى».'},
 {n:95,q:'Ha\' dhamir setelah huruf sukun dibaca shilah pada …',o:['فِيهِ هُدًى','وَيَخْلُدْ فِيهِ مُهَانًا','مِنْهُ','عَلَيْهِ'],k:1,why:'«فِي غَيْرِ يَخْلُدْ فِيهِ فِي الْفُرْقَانِ».'},
 {n:98,q:'Ketika waqaf pada muttashil yang hamzahnya di ujung, panjangnya …',o:['2','4 atau 5 saja','4, 5, atau 6','6 saja'],k:2,why:'«وَخُذْهُمَا إِذَا وَقَفْتَ وَاسْتَطِلْ».'},
 {n:110,q:'Contoh mad lazim kalimi mukhaffaf adalah …',o:['الضَّالِّينَ','آلْآنَ (Yunus)','الم','ق'],k:1,why:'Hanya pada آلْآنَ di dua tempat Surah Yunus.'},
 {n:116,q:'Huruf fawatih yang dibaca tanpa mad sama sekali adalah …',o:['ع','أَلِف','ر','ط'],k:1,why:'«حَرْفًا ثُلَاثِيًّا بِغَيْرِ مَدِّ»: tengahnya bukan huruf mad.'},
 {n:123,q:'Manakah yang TIDAK boleh diwaqafkan dengan raum?',o:['نَسْتَعِينُ','الرَّحِيمِ','الْحِكْمَةَ (ta\' marbuthah)','الصُّدُورِ'],k:2,why:'Ha\' ta\'nits termasuk lima tempat terlarang raum dan isymam.'},
 {n:129,q:'Huruf idzlaq terhimpun dalam …',o:['قُطْبُ جَدٍّ','فِرَّ مِنْ لُبِّ','لِنْ عُمَرْ','قِظْ خُصَّ ضَغْطْ'],k:1,why:'«وَ«فِرَّ مِنْ لُبِّ» هِيَ الْإِذْلَاقُ».'},
 {n:147,q:'Definisi tajwid menurut nazhim adalah …',o:['Membaca dengan suara indah','Memberi setiap huruf apa yang menjadi haknya dengan lembut','Menghafal hukum-hukum','Membaca cepat dengan benar'],k:1,why:'«وَهْوَ أَنْ تُعْطِيَ كُلَّ حَرْفِ مَا يَسْتَحِقُّهُ بِكُلِّ لُطْفِ».'},
 {n:155,q:'Menjaga bacaan dari lahn jali disebut …',o:['Wajib shina\'i','Wajib syar\'i','Sunnah','Mustahab'],k:1,why:'«صِيَانَةُ اللَّفْظِ عَنِ الْجَلِيِّ يَدْعُونَهُ بِالْوَاجِبِ الشَّرْعِيِّ».'},
 {n:165,q:'Martabat tafkhim terendah menurut nazhim adalah huruf isti\'la\' yang …',o:['Berfathah','Berdhammah','Sukun setelah kasrah','Berkasrah'],k:3,why:'Urutan nazhim: fathah+alif, fathah, dhammah, sukun setelah kasrah, kasrah.'},
 {n:173,q:'Ketika waqaf, wajah yang dipilih pada ﴿مِصْرَ﴾ dan ﴿الْقِطْرِ﴾ adalah …',o:['Keduanya tarqiq','Keduanya tafkhim','مِصْر tafkhim, الْقِطْر tarqiq','مِصْر tarqiq, الْقِطْر tafkhim'],k:2,why:'«وَاخْتِيرَ مَا فِي وَصْلٍ»: مِصْرَ berfathah, الْقِطْرِ berkasrah ketika washal.'},
 {n:199,q:'Pada ﴿أَلَمْ نَخْلُقكُّمْ﴾, wajah yang didahulukan bagi Hafsh adalah …',o:['Izhar','Idgham naqish','Idgham kamil','Ikhfa\''],k:2,why:'Dua wajah disebut nazhim; idgham kamil yang masyhur dan mu\'tamad dalam an-Nasyr.'},
 {n:202,q:'Di manakah saktah Hafsh thariq asy-Syathibiyyah?',o:['يس، ن، ص، ق','عِوَجًا، مَرْقَدِنَا، مَنْ رَاقٍ، بَلْ رَانَ','مَالِيَهْ saja','Semua ujung ayat'],k:1,why:'«وَاسْكُتْ عَلَى مَرْقَدِنَا مَنْ رَاقِ وَعِوَجَا بَلْ رَانَ بِاتِّفَاقِ».'},
 {n:213,q:'Waqaf yang haram adalah …',o:['Waqaf di tengah ayat','Waqaf yang merusak makna dan disengaja','Semua waqaf qabih karena darurat','Waqaf pada ujung ayat'],k:1,why:'«وَلَمْ يَجِبْ وَقْفٌ وَلَمْ يَحْرُمْ سِوَى مَا أَوْهَمَ الْمَعْنَى وَقَارِيهِ نَوَى».'},
 {n:215,q:'«أَنْ لَا» ditulis terpisah pada berapa tempat?',o:['5','7','10','14'],k:2,why:'«أَنْ لَا بِعَشْرِ كَلِمَاتٍ قُطِعَتْ».'},
 {n:239,q:'«امْرَأَت» ditulis dengan ta\' terbuka bila …',o:['Diawali lam','Disandarkan kepada suaminya','Berupa jamak','Di akhir ayat'],k:1,why:'«وَامْرَأَتٌ مُضَافَةٌ لِزَوْجِهَا».'},
 {n:256,q:'Pada ﴿وَالْمُقِيمِي الصَّلَاةِ﴾, ketika waqaf pada «al-muqīmī», ya\'-nya …',o:['Dibuang','Ditetapkan','Boleh dua wajah','Diganti alif'],k:1,why:'Termasuk tujuh ya\' jamak yang ditetapkan ketika waqaf.'},
 {n:260,q:'Ketika memulai ﴿اؤْتُمِنَ﴾, hamzah sukunnya diganti …',o:['Ya\'','Wau','Alif','Tidak diganti'],k:1,why:'«وَوَاوًا بِـ«اوتُمِنْ»»: hamzah washal dhammah, maka hamzah sukun menjadi wau.'},
 {n:274,q:'Dengan qashr munfashil (ath-Thayyibah), ﴿تَأْمَنَّا﴾ dibaca …',o:['Raum saja','Isymam saja','Raum dan isymam','Idgham tanpa isymam'],k:1,why:'«وَنُونُ تَأْمَنَّا فَبِالْإِشْمَامِ».'},
 {n:277,q:'Dengan qashr munfashil, ﴿فِرْقٍ﴾ dibaca …',o:['Tarqiq saja','Tafkhim','Dua wajah, tarqiq didahulukan','Imalah'],k:1,why:'«فِرْقٍ بِتَفْخِيمٍ».'}
];

MAKTABAH.add(T);

})();
