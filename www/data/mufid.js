/* mufid — dibangun dari src/mufid */
(function(){
const SH='https://shamela.ws/book/';
const MMN=b=>typeof b==='string'?{t:b}:(Array.isArray(b)?{t:b[0],c:(b.length===2&&Array.isArray(b[1])?b[1]:b.slice(1)).map(MMN)}:b);
const MM=(t,...br)=>({t,c:br.map(MMN)});
const K=(kitab,id,pid,hal)=>({kitab,url:SH+id+'/'+pid,hal});
const NS=(pid,hal)=>K('An-Nasyr fil Qira\'at al-\'Asyr — Ibnul Jazari (w. 833 H)',22642,pid,hal);
const ITH=(pid,hal)=>K('Ithaf Fudhala\' al-Basyar — al-Banna\' ad-Dimyathi (w. 1117 H)',10010,pid,hal);
const SW=n=>'Tahqiq Aiman Rusydi Suwaid, catatan kaki no. '+n;
const SYM=f=>({src:'Daurah Syarah Manzhumatul Mufid — Syaikh Abdul Hamid Ahmad Isa Qurqur, 2 episode (dokumen Project "Syarah Analitis Manzhumatul Mufid")',f});
const T={id:'mufid',short:'Al-Mufid',ar:'الْمُفِيدُ فِي التَّجْوِيدِ',author:'Imam Syihabuddin Ahmad bin Ahmad ath-Thibi (910–979 H)',
 dhNote:'Teks bait mengikuti tahqiq Dr. Aiman Rusydi Suwaid atas dua naskah: <b>ظ</b> (Zhahiriyyah, Damaskus, no. 3624, tulisan tangan Syaikh \'Abdul Ghani an-Nabulusi) dan <b>م</b> (Thal\'at, Dar al-Kutub Mesir, no. 82 Qira\'at). Di bawah ini perbedaan kedua naskah dan catatan muhaqqiq.',
 intro:'**Al-Mufid fit-Tajwid** adalah manzhumah bahar rajaz sebanyak **193 bait** karya Imam Syihabuddin Ahmad bin Ahmad bin Badruddin bin Ibrahim **ath-Thibi** ad-Dimasyqi (lahir 7 Dzulhijjah 910 H, wafat 18 Dzulqa\'dah 979 H), imam dan khatib Masjid Umawi. Bait penutupnya menyebut tahun selesai dengan hisab jummal: «عَامَ هِدَايَاتٍ عَلِيمٍ ظَاهِرَهْ», yaitu **975 H**.\n\nKeistimewaannya: bab huruf hijaiyyah dan hamzah–alif yang sangat rinci, huruf far\'iyyah, kesempurnaan harakat (itmam al-harakat), perbedaan raum dan ikhtilas, serta tahrir pendapat Ibnul Jazari (misalnya hukum alif sakinah dan isymam).\n\n**Teks**: tahqiq Dr. Aiman Rusydi Suwaid (Jeddah, 1417 H) atas dua naskah, ظ dan م. Edisi digital (Maktabah Syamilah/OpenITI) tidak memuat lafazh-lafazh Al-Qur\'an dalam bait karena tercetak sebagai gambar; lafazh itu dilengkapi dari teks yang dipublikasikan Dalil al-Itqan dan dicocokkan dengan rujukan qira\'at. **Harakat** bait disusun tim situs ini berdasarkan kaidah bahasa dan wazan rajaz, bukan salinan harakat cetakan.\n\n**Sumber syarah**: transkrip daurah Syaikh Abdul Hamid Ahmad Isa Qurqur (2 episode) sebagai faidah utama, ditopang an-Nasyr, Ithaf Fudhala\' al-Basyar, dan kitab tajwid lain di Maktabah Syamilah.',
 refs:[
  {title:'Manzhumah al-Mufid fit-Tajwid',ar:'مَنْظُومَةُ الْمُفِيدِ فِي التَّجْوِيدِ',author:'Ath-Thibi; tahqiq Dr. Aiman Rusydi Suwaid',note:'Acuan teks atas dua naskah ظ dan م, beserta catatan kaki muhaqqiq (ditampilkan pada bagian "Tahqiq lafzh"). Edisi digital tanpa lafazh-lafazh Al-Qur\'an.',url:'https://raw.githubusercontent.com/OpenITI/1000AH/master/data/0979ShihabDinTibi/0979ShihabDinTibi.MufidFiTajrid/0979ShihabDinTibi.MufidFiTajrid.ShamAY0036792-ara1'},
  {title:'Teks lengkap 193 bait — Dalil al-Itqan',ar:'',author:'alitkaan.com',note:'Dipakai untuk melengkapi lafazh-lafazh Al-Qur\'an yang hilang dari edisi digital.',url:'https://alitkaan.com/%D8%A7%D9%84%D9%85%D9%81%D9%8A%D8%AF-%D9%81%D9%8A-%D8%A7%D9%84%D8%AA%D8%AC%D9%88%D9%8A%D8%AF/'},
  {title:'Transkrip Daurah Syarah Manzhumatul Mufid (2 episode)',ar:'',author:'Syaikh Abdul Hamid Ahmad Isa Qurqur',note:'Faidah daurah ditampilkan per bait, dengan catatan verifikasi bila transkrip berbeda dari teks tahqiq.'},
  {title:'An-Nasyr fil Qira\'at al-\'Asyr',ar:'النَّشْرُ فِي الْقِرَاءَاتِ الْعَشْرِ',author:'Ibnul Jazari (w. 833 H)',note:'Rujukan utama ath-Thibi; dinukil untuk alif, mad lazim, raum–ikhtilas, dan waqaf.',url:SH+'22642'},
  {title:'Ithaf Fudhala\' al-Basyar',ar:'إِتْحَافُ فُضَلَاءِ الْبَشَرِ',author:'al-Banna\' ad-Dimyathi (w. 1117 H)',note:'Rincian mad lazim, \'aridh, dan idgham kabir.',url:SH+'10010'},
  {title:'Ghayat al-Murid fi \'Ilm at-Tajwid',ar:'غَايَةُ الْمُرِيدِ',author:'\'Athiyyah Qabil Nashr',note:'Rumusan delapan huruf far\'iyyah.',url:SH+'7311'}
 ],
 babs:[],baits:[],quiz:[]};
const B=o=>T.baits.push(o);const BAB=o=>T.babs.push(o);

BAB({id:'muqaddimah',title:'Muqaddimah',ar:'الْمُقَدِّمَةُ',from:1,to:8,
 mindmap:MM('Muqaddimah',['Penazham',['Ahmad ath-Thibi (910–979 H)','Imam Masjid Umawi']],['Hamdalah',['Karunia Al-Qur\'an']],['Shalawat & salam',['Nabi, keluarga, sahabat','Qari\' dan muqri\'']],['Tujuan',['Perkara penting tajwid','Bacaan "wajah yang baik"']])});

B({n:1,judul:'Nama penazham',
 s1:'قَالَ الْفَقِيرُ أَحْمَدُ بْنُ الطِّيبِي',s2:'أَحْمَدُ يَرْجُو رَحْمَةَ الْمُجِيبِ',
 terjemah:'Berkata hamba yang fakir, Ahmad bin ath-Thibi — Ahmad yang mengharap rahmat Dzat Yang Maha Mengabulkan:',
 mufradat:[['الْفَقِيرُ','yang fakir','ungkapan tawadhu\' kepada Allah'],['أَحْمَدُ بْنُ الطِّيبِي','Ahmad putra ath-Thibi','ayahnya juga bernama Ahmad'],['الْمُجِيبِ','Yang Maha Mengabulkan','salah satu Asma\'ul Husna']],
 syarah:'Penazham memperkenalkan diri: **Ahmad bin Ahmad ath-Thibi**, lalu mengulang nama **Ahmad** di syathr kedua sebagai badal, disertai harapan akan rahmat Allah al-Mujib. Pengulangan ini juga mengisyaratkan bahwa ayah dan dirinya sama-sama bernama Ahmad.\n\nMenurut biografi yang disusun muhaqqiq (Dr. Aiman Suwaid), keluarga ini memiliki tiga ulama bernama Ahmad: **ayah** penazham disebut **Ahmad al-Akbar**, **penazham** sendiri **Ahmad al-Kabir**, dan **putranya** **Ahmad ash-Shaghir**. Penazham lahir di Damaskus pada 7 Dzulhijjah 910 H, belajar Al-Qur\'an, qira\'at, dan fiqih kepada ayahnya, juga kepada Syamsuddin al-Kafarsusi, Taqiyyuddin al-Qari, dan Taqiyyuddin al-Balathunusi. Beliau menjadi imam dan khatib Masjid Umawi, mengajar di Madrasah al-\'Adiliyyah ash-Shughra, dan wafat pada Rabu 18 Dzulqa\'dah 979 H.',
 tahqiq:'Murid-murid beliau menurut muhaqqiq: **Isma\'il an-Nabulusi** (mufti Syafi\'iyyah Damaskus), \'Imaduddin Muhammad al-Hanafi, al-Hasan bin Muhammad al-Burini, **Ahmad bin al-Marzanat** (yang mensyarah al-Mufid), dan Ahmad al-Qabuni. Sumber biografi: Tarajim al-A\'yan karya al-Burini dan al-Kawakib as-Sa\'irah karya al-Ghazzi.',
 contoh:[],
 mindmap:MM('Bait 1',['Penazham',['Ahmad bin Ahmad ath-Thibi','Lahir 910 H, wafat 979 H']],['Tiga Ahmad',['Ayah: al-Akbar','Penazham: al-Kabir','Putra: ash-Shaghir']],['Tawadhu\'','الْفَقِيرُ … يَرْجُو رَحْمَةَ الْمُجِيبِ']),
 syaikh:SYM([{t:'Tiga generasi bernama Ahmad',k:'Syaikh menekankan pentingnya membedakan tiga Ahmad dalam keluarga ini agar penuntut ilmu qira\'at tidak keliru ketika membaca sanad.',v:'Transkrip menyebut ayah "Ahmad al-Kabir" dan penazham "Ahmad al-Akbar". Biografi Dr. Aiman Suwaid justru menyebut ayah **al-Akbar**, penazham **al-Kabir**, dan putranya **ash-Shaghir**.'},{t:'Zuhud di akhir hayat',k:'Di akhir hayatnya beliau sangat sedikit makan.',v:'Transkrip menyebut "satu setengah butir telur" dan wafat "12 Dzulqa\'dah". Teks muhaqqiq: «بِبَيْضَةٍ نِصْفِ مَسْلُوقَةٍ» (sebutir telur setengah matang), dan wafat **18** Dzulqa\'dah 979 H.'}])
});

B({n:2,judul:'Hamdalah',
 s1:'الْحَمْدُ لِلَّهِ الَّذِي تَفَضَّلَا',s2:'وَأَنْزَلَ الْقُرْآنَ نُورًا لِلْمَلَا',
 terjemah:'Segala puji bagi Allah yang telah memberi karunia, dan menurunkan Al-Qur\'an sebagai cahaya bagi makhluk,',
 mufradat:[['تَفَضَّلَا','memberi karunia','alif ithlaq'],['نُورًا','cahaya','hal'],['الْمَلَا','orang banyak, makhluk','asalnya الْمَلَأ, dipendekkan untuk qafiyah']],
 syarah:'Penazham memulai dengan **hamdalah** atas karunia Allah, terutama diturunkannya **Al-Qur\'an sebagai cahaya** (﴿قَدْ جَاءَكُمْ مِنَ اللَّهِ نُورٌ وَكِتَابٌ مُبِينٌ﴾) bagi seluruh makhluk. Memulai karya ilmiah dengan basmalah dan hamdalah adalah tradisi para ulama, mengikuti Al-Qur\'an yang dibuka dengan al-Fatihah.',
 contoh:[{ayat:'قَدْ جَاءَكُمْ مِنَ اللَّهِ نُورٌ وَكِتَابٌ مُبِينٌ',hl:'نُورٌ',surah:'QS. Al-Ma\'idah: 15',ket:'Al-Qur\'an disebut cahaya.'}],
 mindmap:MM('Bait 2',['Hamdalah','Atas karunia'],['Al-Qur\'an',['Diturunkan','Cahaya bagi makhluk']]),
 syaikh:SYM([{t:'Nazhm dan matan',k:'**An-nazhm** secara bahasa berarti mengumpulkan; secara istilah adalah susunan kata berirama yang terikat wazan syair. **Al-matn** secara bahasa berarti punggung sesuatu; secara istilah adalah teks dasar ringkas yang disyarah, baik prosa maupun nazham.'}])
});

B({n:3,judul:'Hidayah melalui Al-Qur\'an',
 s1:'هَدَى بِهِ مَنْ شَاءَ مِنْ عِبَادِهِ',s2:'مُوَفِّقًا لَهُ إِلَى رَشَادِهِ',
 terjemah:'Dengannya Dia memberi petunjuk kepada hamba-hamba yang Dia kehendaki, seraya memberinya taufik menuju jalan lurusnya.',
 mufradat:[['هَدَى بِهِ','memberi petunjuk dengannya','dhamir kembali ke Al-Qur\'an'],['مُوَفِّقًا','memberi taufik','hal dari fa\'il هَدَى'],['رَشَادِهِ','kebenaran, jalan lurus','']],
 syarah:'Al-Qur\'an adalah sarana hidayah, tetapi hidayah itu hanya diberikan kepada siapa yang Allah kehendaki dan Allah beri **taufik**. Ini isyarat bahwa mempelajari tajwid dan membaca Al-Qur\'an dengan benar adalah bagian dari taufik Allah.',
 contoh:[{ayat:'يَهْدِي بِهِ اللَّهُ مَنِ اتَّبَعَ رِضْوَانَهُ سُبُلَ السَّلَامِ',hl:'يَهْدِي بِهِ',surah:'QS. Al-Ma\'idah: 16',ket:'Al-Qur\'an sebagai sarana hidayah.'}],
 mindmap:MM('Bait 3',['Hidayah','Dengan Al-Qur\'an'],['Kehendak Allah','مَنْ شَاءَ'],['Taufik','Menuju rasyad'])
});

B({n:4,judul:'Shalawat dan salam',
 s1:'ثُمَّ الصَّلَاةُ وَالسَّلَامُ سَرْمَدَا',s2:'عَلَى النَّبِيِّ الْهَاشِمِيِّ أَحْمَدَا',
 terjemah:'Kemudian shalawat dan salam selama-lamanya atas Nabi dari Bani Hasyim, Ahmad,',
 mufradat:[['سَرْمَدَا','selama-lamanya','alif ithlaq'],['الْهَاشِمِيِّ','keturunan Hasyim','nasab Nabi ﷺ'],['أَحْمَدَا','Ahmad','nama Nabi ﷺ (QS. Ash-Shaff: 6); majrur dengan fathah karena mamnu\' min ash-sharf']],
 syarah:'Penazham **menggabungkan shalawat dan salam**, sesuai perintah ﴿صَلُّوا عَلَيْهِ وَسَلِّمُوا تَسْلِيمًا﴾. Nabi disebut dengan nama **Ahmad**, nama yang sama dengan penazham dan ayahnya.',
 contoh:[{ayat:'يَا أَيُّهَا الَّذِينَ آمَنُوا صَلُّوا عَلَيْهِ وَسَلِّمُوا تَسْلِيمًا',hl:'صَلُّوا عَلَيْهِ وَسَلِّمُوا',surah:'QS. Al-Ahzab: 56',ket:'Perintah shalawat dan salam sekaligus.'}],
 mindmap:MM('Bait 4',['Shalawat + salam','Digabung (Al-Ahzab: 56)'],['Nabi',['Al-Hasyimi','Ahmad']]),
 syaikh:SYM([{t:'Jangan memisahkan shalawat dari salam',k:'Berdasarkan Al-Ahzab: 56, memisahkan shalawat tanpa salam (atau sebaliknya) dipandang makruh oleh para pensyarah. Catatan ini pernah diarahkan kepada al-Jamzuri (Tuhfah) dan Ibnul Jazari (Muqaddimah). Makna shalawat: dari Allah rahmat, dari malaikat istighfar, dari manusia doa.'}])
});

B({n:5,judul:'Keluarga, sahabat, dan ahli Al-Qur\'an',
 s1:'وَآلِهِ وَصَحْبِهِ الْأَعْيَانِ',s2:'وَقَارِئِي وَمُقْرِئِي الْقُرْآنِ',
 terjemah:'… juga atas keluarganya, para sahabatnya yang mulia, serta para pembaca dan pengajar Al-Qur\'an.',
 mufradat:[['الْأَعْيَانِ','para tokoh mulia','sifat bagi صَحْب'],['قَارِئِي','para pembaca','jamak mudzakkar salim, nun dibuang karena idhafah'],['مُقْرِئِي','para pengajar bacaan','']],
 syarah:'Shalawat diperluas kepada **keluarga** dan **sahabat**, lalu kepada **qari\'** (pembaca) dan **muqri\'** (pengajar) Al-Qur\'an. Ini doa yang mencakup setiap orang yang membaca dan mengajarkan Al-Qur\'an, termasuk pembaca nazham ini.',
 contoh:[],
 mindmap:MM('Bait 5',['Keluarga'],['Sahabat','Al-a\'yan'],['Ahli Al-Qur\'an',['Qari\'','Muqri\'']])
});

B({n:6,judul:'Isi nazham',
 s1:'وَبَعْدُ قَدْ نَظَمْتُ فِي التَّجْوِيدِ',s2:'بَعْضَ مُهِمَّاتٍ لِمُسْتَفِيدِ',
 terjemah:'Adapun sesudah itu: aku telah menazhamkan tentang tajwid sebagian perkara penting untuk orang yang ingin mengambil faedah.',
 mufradat:[['وَبَعْدُ','adapun sesudah itu','pemisah muqaddimah dan isi'],['مُهِمَّاتٍ','perkara-perkara penting',''],['لِمُسْتَفِيدِ','bagi pencari faedah','asal nama "al-Mufid"']],
 syarah:'Penazham menyebut isi karyanya: **sebagian perkara penting** dalam tajwid. Kata **مُسْتَفِيد** (pencari faedah) selaras dengan nama manzhumah, **al-Mufid** (yang memberi faedah).\n\nMuhaqqiq menyebut bahwa manzhumah ini dinantikan ahli Al-Qur\'an karena mereka sering membaca kutipan-kutipan potongannya di berbagai kitab tajwid.',
 contoh:[],
 mindmap:MM('Bait 6',['وَبَعْدُ','Masuk inti'],['Isi','Perkara penting tajwid'],['Sasaran','Mustafid → al-Mufid'])
});

B({n:7,judul:'Syarat mengambil manfaat',
 s1:'فَلْيَتَفَهَّمَنْهُ بِالْإِتْقَانِ مَنْ',s2:'يَبْغِي قِرَاءَةً عَلَى الْوَجْهِ الْحَسَنْ',
 terjemah:'Maka hendaklah memahaminya dengan cermat siapa saja yang menginginkan bacaan menurut cara yang baik.',
 mufradat:[['فَلْيَتَفَهَّمَنْهُ','hendaklah ia benar-benar memahaminya','lam amr + nun taukid khafifah'],['بِالْإِتْقَانِ','dengan cermat',''],['الْوَجْهِ الْحَسَنْ','cara yang baik','bacaan yang sesuai riwayat']],
 syarah:'Nazham ini ditujukan kepada siapa pun yang ingin membaca Al-Qur\'an **dengan cara yang baik**. Syaratnya adalah **memahami dengan itqan**, bukan sekadar menghafal bait. Tajwid adalah ilmu yang dipahami lalu dipraktikkan melalui talaqqi.',
 contoh:[],
 mindmap:MM('Bait 7',['Sasaran','Yang ingin bacaan baik'],['Syarat',['Tafahhum','Itqan']])
});

B({n:8,judul:'Doa penutup muqaddimah',
 s1:'وَاللَّهُ فَضْلًا يَنْشُرُ النَّفْعَ بِهِ',s2:'فِي خَلْقِهِ بِالْمُصْطَفَى وَصَحْبِهِ',
 terjemah:'Semoga Allah, sebagai karunia, menyebarkan manfaatnya kepada makhluk-Nya, dengan (berkah) al-Mushthafa dan para sahabatnya.',
 mufradat:[['فَضْلًا','sebagai karunia','maf\'ul li ajlih/hal'],['يَنْشُرُ النَّفْعَ','menyebarkan manfaat','kalimat berita bermakna doa'],['بِالْمُصْطَفَى','dengan (berkah) Nabi pilihan','tawassul dalam doa']],
 syarah:'Penazham menutup muqaddimah dengan **doa** agar Allah menyebarkan manfaat nazham ini. Kalimatnya berbentuk berita tetapi bermakna permohonan.',
 contoh:[],
 mindmap:MM('Bait 8',['Doa','Manfaat tersebar'],['Karunia','Bukan karena usaha penazham semata'])
});

BAB({id:'hija',title:'Huruf Hijaiyyah',ar:'حُرُوفُ الْهِجَاءِ',from:9,to:39,
 mindmap:MM('Huruf hijaiyyah',['Jumlah','29'],['Hamzah & alif',['Hamzah disebut alif secara majaz','Alif = mad dari fathah','"Lam-alif"']],['Nama huruf',['Mad/qashr: با، تا …','Zay, bukan zain','Ism vs musamma']],['Keadaan huruf',['4 keadaan','16 keadaan','Ha\' saktah & hamzah washal']],['Tasydid',['= 2 huruf','Tak bisa di awal']],['I\'lal',['و sukun setelah kasrah → ي','ي sukun setelah dhammah → و']])});

B({n:9,judul:'Jumlah huruf hijaiyyah',
 s1:'وَعِدَّةُ الْحُرُوفِ لِلْهِجَاءِ',s2:'تِسْعٌ وَعِشْرُونَ بِلَا امْتِرَاءِ',
 terjemah:'Jumlah huruf hijaiyyah adalah dua puluh sembilan, tanpa keraguan.',
 mufradat:[['عِدَّةُ','jumlah',''],['لِلْهِجَاءِ','untuk mengeja','huruf penyusun kata'],['بِلَا امْتِرَاءِ','tanpa keraguan','']],
 syarah:'Huruf hijaiyyah berjumlah **29**, karena **hamzah** dan **alif** dihitung sebagai dua huruf berbeda. Dalam tulisan, huruf abjad hanya 28 karena hamzah tidak memiliki bentuk tulisan tersendiri (bait 10–13).\n\nDinamakan huruf **hija\'** karena kata-kata dieja dan disusun darinya. Huruf ini adalah **huruf al-mabani** (penyusun kata), berbeda dari **huruf al-ma\'ani** (partikel yang bermakna, seperti ba\' qasam atau hamzah istifham).',
 nukilan:[{ar:'وَالْحُرُوفُ الْأُصُولُ تِسْعَةٌ وَعِشْرُونَ وَهِيَ الْهَمْزَةُ وَالْأَلِفُ وَالْهَاءُ وَالْعَيْنُ …',id:'Huruf-huruf pokok ada dua puluh sembilan, yaitu hamzah, alif, ha\', \'ain, dan seterusnya.',...K('Al-Lubab fi \'Ilal al-Bina\' wal-I\'rab — Abul Baqa\' al-\'Ukbari',6986,932,'2/461')}],
 contoh:[],
 mindmap:MM('Bait 9',['29 huruf',['Hamzah ≠ alif']],['Nama',['Huruf hija\'','Huruf al-mabani']]),
 syaikh:SYM([{t:'Tiga nama dan tiga susunan',k:'Nama-nama: **huruf al-hija\'** (karena kata dieja darinya), **huruf al-\'arabiyyah** (istilah al-Khalil dan Sibawaih), **huruf al-mu\'jam** (karena kebanyakan bertitik; penamaan taghlib). Susunan: ahli bahasa (alif-ba\'-ta\'), ahli tajwid (menurut makhraj dari jauf ke khaisyum), ahli hisab (abjad-hawwaz, versi Masyariqah dan Magharibah).'}])
});

B({n:10,judul:'Hamzah disebut alif secara majaz',
 s1:'أَوَّلُهَا الْهَمْزَةُ لَكِنْ سُمِّيَتْ',s2:'بِأَلِفٍ مَجَازًا اذْ قَدْ صُوِّرَتْ',
 terjemah:'Huruf pertama adalah hamzah, tetapi ia dinamai alif secara majaz, karena ia ditulis …',
 mufradat:[['أَوَّلُهَا','yang pertama','dalam urutan abjad'],['مَجَازًا','secara kiasan','bukan nama hakiki'],['صُوِّرَتْ','ditulis dalam bentuk','']],
 syarah:'Huruf pertama dalam urutan hijaiyyah sebenarnya adalah **hamzah**. Ia dinamai "alif" hanya secara **majaz**, karena ketika di awal kata hamzah selalu ditulis dengan bentuk alif (أَخَذَ، إِذَا). Alif yang hakiki adalah huruf mad (bait 14).',
 nukilan:[{ar:'وَالْحَرْفُ الَّذِي تَزِيدُ بِهِ الْحُرُوفُ الْهِجَائِيَّةُ عَنِ الْأَبْجَدِيَّةِ هُوَ حَرْفُ الْهَمْزَةِ وَلَمْ يَكُنْ لَدَى الْعَرَبِ حَرْفٌ تَكْتُبُهُ لِيُعَبِّرَ بِذَاتِهِ عَنِ الْهَمْزَةِ',id:'Huruf yang membuat jumlah huruf hijaiyyah melebihi huruf abjad adalah hamzah; bangsa Arab tidak memiliki huruf tulisan yang dengan sendirinya melambangkan hamzah.',...K('Al-Mizan fi Ahkam Tajwid al-Qur\'an — Fariyal Zakariyya al-\'Abd (mengutip bait 9–10)',38104,49,'hlm. 54')}],
 contoh:[],
 mindmap:MM('Bait 10',['Huruf pertama','Hamzah'],['Disebut alif','Majaz'],['Sebab','Ditulis dengan bentuk alif di awal kata'])
});

B({n:11,judul:'Bentuk tulisan hamzah',
 s1:'بِهَا فِي الِابْتِدَاءِ حَتْمًا وَهْيَ فِي',s2:'سِوَاهُ بِالْوَاوِ وَيَا وَأَلِفِ',
 terjemah:'… dengannya (alif) di awal kata secara pasti; sedangkan di selain awal ia (ditulis) dengan wau, ya\', dan alif,',
 mufradat:[['فِي الِابْتِدَاءِ','di awal kata',''],['حَتْمًا','secara pasti',''],['سِوَاهُ','selain awal','tengah dan akhir']],
 syarah:'Di **awal kata**, hamzah **selalu** ditulis dengan alif. Di **tengah** dan **akhir** kata, ia ditulis di atas **wau** (لُؤْلُؤ، يُؤْمِنُونَ), **ya\'** (بِئْرٍ، يَسْتَهْزِئُ), atau **alif** (سَأَلَ، يَبْدَأُ), mengikuti harakatnya dan harakat sebelumnya.',
 contoh:[{ayat:'كَأَنَّهُمْ لُؤْلُؤٌ مَكْنُونٌ',hl:'لُؤْلُؤٌ',surah:'QS. Ath-Thur: 24',ket:'Hamzah di atas wau.'}],
 mindmap:MM('Bait 11',['Awal kata','Selalu alif'],['Tengah/akhir',['Di atas و','Di atas ي','Di atas ا']])
});

B({n:12,judul:'Hamzah tanpa bentuk',
 s1:'وَدُونَ صُورَةٍ فَمَا لِلْهَمْزَةِ',s2:'مُمَيِّزٌ يَخُصُّهَا مِنْ صُورَةِ',
 terjemah:'… dan (kadang) tanpa bentuk. Maka hamzah tidak memiliki bentuk khusus yang membedakannya.',
 mufradat:[['دُونَ صُورَةٍ','tanpa bentuk','seperti شَيْءٌ، مَاءٌ'],['مُمَيِّزٌ','pembeda',''],['يَخُصُّهَا','khusus baginya','']],
 syarah:'Kadang hamzah ditulis **tanpa kursi** (di atas garis): ﴿شَيْءٌ﴾، ﴿مَاءً﴾، ﴿جُزْءٌ﴾. Kesimpulannya: hamzah **tidak memiliki bentuk tulisan sendiri** dalam rasm asal.',
 contoh:[{ayat:'إِنَّ اللَّهَ عَلَى كُلِّ شَيْءٍ قَدِيرٌ',hl:'شَيْءٍ',surah:'QS. Al-Baqarah: 20',ket:'Hamzah tanpa kursi.'}],
 mindmap:MM('Bait 12',['Tanpa kursi','شَيْءٌ، مَاءٌ'],['Kesimpulan','Hamzah tanpa bentuk khusus'])
});

B({n:13,judul:'Bentuk pinjaman hamzah',
 s1:'بَلْ يَسْتَعِيرُونَ لَهَا صُورَةَ مَا',s2:'مَرَّ لِتَخْفِيفٍ إِلَيْهِ عُلِمَا',
 terjemah:'Bahkan mereka meminjamkan baginya bentuk huruf yang telah disebut, (yaitu huruf) yang diketahui sebagai arah takhfif-nya.',
 mufradat:[['يَسْتَعِيرُونَ','mereka meminjam',''],['صُورَةَ مَا مَرَّ','bentuk huruf yang telah lalu','و، ي، ا'],['لِتَخْفِيفٍ إِلَيْهِ','arah peringanannya','tashil/ibdal']],
 syarah:'Bentuk wau, ya\', atau alif pada hamzah adalah **bentuk pinjaman**. Kursi yang dipilih adalah huruf yang menjadi **arah takhfif** hamzah itu: bila hamzah diringankan (diganti atau ditashil), ia akan berubah ke arah huruf tersebut. Inilah dasar kaidah rasm hamzah.',
 tahqiq:'Lambang hamzah (ء) yang kita kenal berasal dari **kepala huruf \'ain**, yang diciptakan pada era **al-Khalil bin Ahmad** sebagai bagian dari ilmu dhabth, karena makhraj \'ain dekat dengan hamzah.',
 nukilan:[{ar:'حَتَّى اسْتَحْدَثَ الْخَلِيلُ بْنُ أَحْمَدَ حَرْفًا يَدُلُّ عَلَى الْهَمْزَةِ بِذَاتِهِ وَقَدْ وَجَدَ أَنَّ الْعَيْنَ شَدِيدَةُ الْقُرْبِ مِنْ مَخْرَجِ الْهَمْزَةِ فَرَمَزَ لِلْهَمْزَةِ بِرَأْسِ الْعَيْنِ',id:'… hingga al-Khalil bin Ahmad menciptakan lambang yang menunjuk hamzah itu sendiri; ia mendapati \'ain sangat dekat makhrajnya dengan hamzah, maka ia melambangkan hamzah dengan kepala \'ain.',...K('Al-Mizan fi Ahkam Tajwid al-Qur\'an — Fariyal Zakariyya al-\'Abd',38104,49,'hlm. 54')}],
 contoh:[{ayat:'يَسْتَهْزِئُونَ',hl:'يَسْتَهْزِئُونَ',surah:'(mis. QS. Al-An\'am: 5)',ket:'Hamzah di atas nabrah ya\'.'}],
 mindmap:MM('Bait 13',['Kursi = pinjaman'],['Dasar','Arah takhfif hamzah'],['Lambang ء','Kepala \'ain (al-Khalil)']),
 syaikh:SYM([{t:'Sejarah rasm hamzah',k:'Pada masa awal mushaf, hamzah belum memiliki lambang. Lambang kepala \'ain baru muncul di era al-Khalil. Kaidah rasm: didahului dhammah → di atas wau (لُؤْلُؤ); kasrah → di atas ya\' (يَسْتَهْزِئُونَ); fathah → di atas alif (سَأَلَ); kadang hanya di atas nabrah (مُسْتَهْزِئُونَ، بَرِيئُونَ).'}])
});

B({n:14,judul:'Hakikat alif',
 s1:'وَالْأَلِفُ الْمَدُّ الَّذِي يَنْشَأُ مِنْ',s2:'إِشْبَاعِ فَتْحَةٍ كَـ«مَنْ صَافَى أَمِنْ»',
 terjemah:'Alif adalah mad yang muncul dari pemanjangan fathah, seperti (alif pada) «مَنْ صَافَى أَمِنْ».',
 mufradat:[['الْمَدُّ','huruf mad',''],['إِشْبَاعِ فَتْحَةٍ','pemanjangan fathah',''],['مَنْ صَافَى أَمِنْ','siapa yang tulus, ia aman','contoh kalimat; alif pada صَافَى']],
 syarah:'**Alif** hakiki adalah huruf mad yang lahir dari **pemanjangan fathah**. Ia tidak memiliki makhraj tertentu (muqaddar), melainkan udara yang mengalir di rongga mulut dan tenggorokan.\n\nContohnya alif pada **صَافَى** dalam kalimat «مَنْ صَافَى أَمِنْ».',
 nukilan:[{ar:'وَمِنْ هَهُنَا لَمْ يَكُنْ لِلْأَلِفِ مَخْرَجٌ لِأَنَّ صَوْتَهَا لَا يَنْقَطِعُ عِنْدَ جُزْءٍ مِمَّا ذَكَرْنَا بَلْ هِيَ نَفَسٌ مُسْتَطِيلٌ بِحَيْثُ يُمْكِنُ مَدُّهُ مِنْ غَيْرِ حَصْرٍ',id:'Karena itu alif tidak memiliki makhraj (tertentu), sebab suaranya tidak berhenti pada satu titik; ia adalah napas memanjang yang bisa dipanjangkan tanpa batas.',...K('Al-Lubab fi \'Ilal al-Bina\' wal-I\'rab — Abul Baqa\' al-\'Ukbari',6986,932,'2/461')}],
 contoh:[{ayat:'قَالَ',hl:'قَالَ',surah:'(mis. QS. Al-Baqarah: 30)',ket:'Alif lahir dari fathah qaf.'}],
 mindmap:MM('Bait 14',['Alif','Huruf mad'],['Asal','Isyba\' fathah'],['Makhraj','Muqaddar (jauf)']),
 syaikh:SYM([{t:'Dua belas perbedaan alif dan hamzah',k:'Mengikuti al-Fawa\'id al-Mas\'udiyyah: (1) alif makhrajnya muqaddar, hamzah muhaqqaq; (2) alif menerima tambahan mad, hamzah tidak; (3) alif bisa diimalah; (4) alif butuh fathah sebelumnya; (5) hamzah selalu tipis, alif mengikuti sebelumnya; (6) alif selalu sukun, hamzah bisa berharakat; (7) alif tak pernah di awal kata; (8) hamzah bisa dibadal; (9) hamzah huruf izhar halqi; (10) alif panjangnya dua harakat; (11) hamzah huruf terberat; (12) alif huruf mad, hamzah sebab mad.'}])
});

B({n:15,judul:'Alif tak bisa diucapkan sendirian',
 s1:'فَلَفْظُهَا مُفْرَدَةً مُمْتَنِعُ',s2:'وَلَمْ تَكُنْ فِي الِابْتِدَاءِ تَقَعُ',
 terjemah:'Maka melafalkannya secara terpisah tidak mungkin, dan ia tidak pernah terletak di awal (kata).',
 mufradat:[['مُفْرَدَةً','tersendiri',''],['مُمْتَنِعُ','tidak mungkin',''],['الِابْتِدَاءِ','awal kata','']],
 syarah:'Karena alif lahir dari fathah, ia **tidak dapat diucapkan sendirian** dan **tidak pernah berada di awal kata**: setiap kata yang tampak diawali alif sebenarnya diawali **hamzah** (أَحَدٌ، إِذَا).',
 contoh:[],
 mindmap:MM('Bait 15',['Alif',['Tak bisa sendirian','Tak di awal kata']],['Yang di awal','Selalu hamzah'])
});

B({n:16,judul:'Alif butuh huruf sebelumnya',
 s1:'إِذْ تَلْزَمُ السُّكُونَ وَالْفَتْحَ لِمَا',s2:'تَلِيهِ فَاحْتَاجَتْ لِحَرْفٍ قُدِّمَا',
 terjemah:'Karena ia selalu sukun, dan (selalu) fathah pada huruf yang diikutinya; maka ia membutuhkan huruf yang didahulukan.',
 mufradat:[['تَلْزَمُ السُّكُونَ','selalu sukun',''],['وَالْفَتْحَ لِمَا تَلِيهِ','fathah pada huruf sebelumnya',''],['قُدِّمَا','didahulukan','alif ithlaq']],
 syarah:'Dua sebab alif tidak bisa diucapkan tersendiri: ia **selalu sukun**, dan huruf **sebelumnya selalu berfathah**. Bahasa Arab tidak memulai dengan huruf sukun, sehingga alif memerlukan **huruf berharakat** yang mendahuluinya.',
 contoh:[],
 mindmap:MM('Bait 16',['Sebab',['Selalu sukun','Didahului fathah']],['Akibat','Butuh huruf sebelumnya'])
});

B({n:17,judul:'Dipilih huruf lam: "lam-alif"',
 s1:'فَاخْتِيرَتِ اللَّامُ وَقَالُوا: لَامَ أَلِفْ',s2:'أَيْ لَفْظُهَا بِهَذِهِ اللَّامِ عُرِفْ',
 terjemah:'Maka dipilihlah lam, dan mereka berkata "lam-alif", yaitu bunyi alif dikenal dengan (bantuan) lam ini.',
 mufradat:[['اخْتِيرَتِ اللَّامُ','lam dipilih','sebagai penopang'],['لَامَ أَلِفْ','lam-alif','لَا'],['عُرِفْ','dikenal','']],
 syarah:'Untuk menyebut alif, para ahli bahasa **meminjam lam**, sehingga muncul nama **"lam-alif"** (لا). Maksudnya: bunyi alif diperdengarkan dengan bantuan lam yang berfathah.',
 dhabth:[{l:'أَيْ لَفْظُهَا بِهَذِهِ اللَّامِ عُرِفْ',k:'Naskah **م**: «أَيِ الَّتِي لَفْظُ الْأَلِفِ بِهَا عُرِفْ». Naskah م juga tidak memuat tiga bait sesudahnya (18–20).',s:SW(1)}],
 contoh:[],
 mindmap:MM('Bait 17',['Alif dipinjami lam'],['Nama','Lam-alif (لا)'])
});

B({n:18,judul:'Alasan memilih lam',
 s1:'إِذْ قَدْ تَوَصَّلُوا لِلَامٍ سَكَنَتْ',s2:'أَيْ لَامِ «الْ» بِأَلِفٍ تَحَرَّكَتْ',
 terjemah:'Sebab mereka telah menyampaikan (pengucapan) lam yang sukun, yaitu lam «al», dengan alif yang berharakat,',
 mufradat:[['تَوَصَّلُوا','mereka menjadikan sarana',''],['لَامِ «الْ»','lam ta\'rif',''],['بِأَلِفٍ تَحَرَّكَتْ','dengan alif yang berharakat','yakni hamzah washal']],
 syarah:'Alasannya adalah **timbal balik**: ketika bangsa Arab ingin mengucapkan **lam sukun** pada **al ta\'rif** (الْحَمْدُ), mereka mendatangkan "alif yang berharakat", yaitu **hamzah washal**, di depannya.',
 contoh:[],
 mindmap:MM('Bait 18',['Lam al sukun'],['Dibantu','Hamzah washal'])
});

B({n:19,judul:'Kebalikan pada alif',
 s1:'أَيْ هَمْزَةٍ فَعَكَسُوا ذَا فِي الْأَلِفْ',s2:'مَعَ أَنَّ «لَا» حَرْفٌ لَهُ مَعْنًى أُلِفْ',
 terjemah:'… yaitu hamzah. Lalu mereka membalik hal itu pada alif, ditambah lagi «لَا» adalah huruf yang memiliki makna yang sudah dikenal.',
 mufradat:[['عَكَسُوا','membalik',''],['«لَا»','huruf لا','nafi atau nahi'],['أُلِفْ','sudah dikenal','']],
 syarah:'Karena lam pernah "dibantu" oleh hamzah (alif), maka **sebaliknya** alif dibantu oleh lam. Selain itu, **«لَا»** sudah menjadi kata yang dikenal dan bermakna (nafi/nahi), sehingga mudah diucapkan.',
 contoh:[],
 mindmap:MM('Bait 19',['Timbal balik',['Lam dibantu hamzah','Alif dibantu lam']],['«لَا»','Kata bermakna'])
});

B({n:20,judul:'Cara menyebut alif',
 s1:'فَمَنْ يَكُنْ عَنْ أَلِفٍ قَدْ سُئِلَا',s2:'بِأَنْ يُبَيِّنَ لَفْظَهَا يَقُولُ: «لَا»',
 terjemah:'Maka siapa yang ditanya tentang alif, agar menjelaskan bunyinya, hendaklah ia berkata: «lā».',
 mufradat:[['سُئِلَا','ditanya','alif ithlaq'],['يُبَيِّنَ لَفْظَهَا','menjelaskan bunyinya',''],['«لَا»','lā','']],
 syarah:'Konsekuensi praktis: bila diminta mengucapkan **bunyi** alif, jawabannya **«lā»**, bukan "alif". Kata "alif" adalah **nama** huruf, sedangkan bunyinya hanyalah pemanjangan fathah.',
 contoh:[],
 mindmap:MM('Bait 20',['Bunyi alif','Diucapkan «lā»'],['Nama "alif"','Ism, bukan bunyi']),
 syaikh:SYM([{t:'Filosofi "lam-alif"',k:'Ketika bangsa Arab hendak membunyikan lam sukun pada al ta\'rif, mereka meminjam hamzah washal; maka ketika hendak membunyikan alif sukun, mereka meminjam lam (فَعَكَسُوا ذَا فِي الْأَلِفْ).'}])
});

B({n:21,judul:'Nama huruf dengan mad dan qashr',
 s1:'وَالْمَدُّ وَالْقَصْرُ جَمِيعًا رُوِيَا',s2:'فِي «بَا» وَ«تَا» وَ«ثَا» وَ«حَا» وَ«خَا» وَ«يَا»',
 terjemah:'Mad dan qashr keduanya diriwayatkan pada (nama huruf) bā, tā, thā, ḥā, khā, yā,',
 mufradat:[['الْمَدُّ','dengan hamzah: بَاءٌ',''],['الْقَصْرُ','tanpa hamzah: بَا',''],['رُوِيَا','diriwayatkan','dari bahasa Arab']],
 syarah:'Nama sebagian huruf boleh diucapkan dengan **mad** (dengan hamzah di akhir: بَاءٌ، تَاءٌ) atau **qashr** (بَا، تَا). Bait ini dan berikutnya menyebut sebelas huruf: ب ت ث ح خ ي (bait 21) dan ر ط ظ ف ه (bait 22).',
 dhabth:[{l:'فِي «بَا» وَ«تَا» وَ«ثَا» وَ«حَا» وَ«خَا» وَ«يَا»',k:'Naskah **م**: «فِي نَحْوِ: بَا وَحَا وَطَا وَهَا وَيَا», dan naskah م tidak memuat bait 22.',s:SW(2)}],
 contoh:[],
 mindmap:MM('Bait 21',['Mad','بَاءٌ (dengan hamzah)'],['Qashr','بَا'],['Huruf',['ب ت ث','ح خ ي']]),
 syaikh:SYM([{t:'Empat kategori ejaan nama huruf',k:'(1) Tiga huruf, tengahnya bukan mad: **alif**. (2) Tiga huruf, tengahnya mad, akhirnya bukan hamzah: jim, dal, sin, dsb. (3) Akhirnya hamzah: ba\', ta\', tsa\', ha\', kha\', ra\', tha\', zha\', fa\', ha\', ya\' (11 huruf), boleh qashr. (4) Diperselisihkan huruf ketiganya: **zay**.'}])
});

B({n:22,judul:'Sisa huruf yang boleh mad dan qashr',
 s1:'وَ«رَا» وَ«طَا» وَ«ظَا» وَ«فَا» وَ«هَا» فَزِدْ',s2:'هَمْزَةً انْ شِئْتَ وَدَعْ إِنْ لَمْ تُرِدْ',
 terjemah:'… rā, ṭā, ẓā, fā, dan hā. Maka tambahkanlah hamzah bila engkau mau, dan tinggalkan bila tidak.',
 mufradat:[['فَزِدْ هَمْزَةً','tambahkan hamzah','menjadi mad: رَاءٌ'],['وَدَعْ','tinggalkan','menjadi qashr: رَا']],
 syarah:'Lima huruf berikutnya: **ر ط ظ ف ه**. Untuk kesebelas huruf ini, penutur boleh **menambahkan hamzah** (mad) atau **meninggalkannya** (qashr).',
 contoh:[],
 mindmap:MM('Bait 22',['Huruf',['ر ط ظ','ف ه']],['Pilihan',['+ hamzah (mad)','Tanpa hamzah (qashr)']])
});

B({n:23,judul:'Al-Qur\'an dengan dialek qashr; huruf zay',
 s1:'وَلُغَةُ الْقَصْرِ بِهَا الذِّكْرُ وَرَدْ',s2:'وَمَنْ يَعُدَّ الزَّايَ مِنْهَا لَمْ يُرَدّْ',
 terjemah:'Dengan dialek qashr itulah Al-Qur\'an datang; dan siapa yang menghitung zay di antaranya, tidaklah ditolak.',
 mufradat:[['لُغَةُ الْقَصْرِ','dialek tanpa hamzah',''],['الذِّكْرُ','Al-Qur\'an',''],['لَمْ يُرَدّْ','tidak ditolak','karena ada dialek زَاءٌ']],
 syarah:'Pada **huruf muqaththa\'ah** di awal surah, Al-Qur\'an datang dengan **dialek qashr**: ﴿الر﴾ dibaca "alif lām rā" (bukan rā\'), ﴿طه﴾ "ṭā hā", ﴿حم﴾ "ḥā mīm", ﴿يس﴾ "yā sīn".\n\nAdapun **zay**: ada yang memasukkannya ke kelompok ini (dengan dialek زَاءٌ), dan itu tidak ditolak; namun bentuk yang lebih masyhur dijelaskan pada bait berikutnya.',
 dhabth:[{l:'(sesudah bait ini)',k:'Naskah **ظ** memuat tiga bait tambahan sesudah bait ini («وَتَرْكُ الْوَقْفِ بِكُلِّ الْحَرَكَهْ …»). Muhaqqiq menilainya **sisipan** karena tidak berkaitan dengan sebelum dan sesudahnya; isinya sudah tercakup di bab waqaf dan bait 27.',s:SW(3)}],
 contoh:[{ayat:'الر ۚ كِتَابٌ أَنْزَلْنَاهُ إِلَيْكَ',hl:'الر',surah:'QS. Ibrahim: 1',ket:'Dibaca "rā" dengan qashr, tanpa hamzah.'}],
 mindmap:MM('Bait 23',['Fawatih','Dialek qashr (رَا، طَا، حَا، يَا)'],['Zay','Boleh dihitung (زَاء)'])
});

B({n:24,judul:'Zay, bukan zain',
 s1:'وَلَكِنِ الزَّايُ بِيَاءٍ أَشْهَرُ',s2:'وَجَاءَ «زَيٌّ» دُونَ «زَيْنٍ» فَانْظُرُوا',
 terjemah:'Akan tetapi "zāy" dengan ya\' lebih masyhur; dan datang pula "zayy", bukan "zain", maka perhatikanlah.',
 mufradat:[['الزَّايُ بِيَاءٍ','zāy (dengan ya\')','bentuk paling masyhur'],['زَيٌّ','zayy','dialek lain'],['زَيْنٍ','zain','bukan nama huruf']],
 syarah:'Nama huruf ز yang paling masyhur adalah **zāy**. Ada juga dialek **zayy** (dan zā\' dengan hamzah). Adapun **"zain"** tidak termasuk nama huruf ini.',
 contoh:[],
 mindmap:MM('Bait 24',['Masyhur','زَاي'],['Dialek lain',['زَاء','زَيّ']],['Bukan','زَيْن']),
 syaikh:SYM([{t:'Peringatan "zain"',k:'Ada empat variasi yang diakui: **zāy** (paling masyhur; juga istilah Sibawaih), zā\', zayy, dan zāw. Syaikh memperingatkan kebiasaan awam menyebut **"zain"**, karena zain berarti keindahan (lawan syain), bukan nama huruf.'}])
});

B({n:25,judul:'"Huruf" bermakna nama huruf',
 s1:'وَقَوْلُهُمْ فِي ذِي: حُرُوفٌ، إِنَّمَا',s2:'يَعْنُونَ أَسْمَاءَ الْحُرُوفِ فَاعْلَمَا',
 terjemah:'Ucapan mereka tentang (nama-nama) ini "huruf", sesungguhnya yang mereka maksud adalah nama-nama huruf; maka ketahuilah.',
 mufradat:[['فِي ذِي','tentang ini','nama-nama seperti alif, ba\''],['أَسْمَاءَ الْحُرُوفِ','nama-nama huruf','ism'],['فَاعْلَمَا','ketahuilah','alif pengganti nun taukid']],
 syarah:'Ketika orang menyebut "alif, ba\', ta\'…" sebagai "huruf", yang mereka maksud sebenarnya adalah **nama-nama** huruf (al-asma\').',
 contoh:[],
 mindmap:MM('Bait 25',['"Alif, ba\'…"','Nama huruf (ism)'])
});

B({n:26,judul:'Huruf adalah bunyi yang dinamai',
 s1:'أَمَّا الْحُرُوفُ وَهْيَ الْمُسَمَّى',s2:'فَتِلْكَ أَلْفَاظٌ بِذِي تُسَمَّى',
 terjemah:'Adapun huruf itu sendiri — yaitu yang dinamai — adalah bunyi-bunyi yang dinamai dengan (nama-nama) ini.',
 mufradat:[['الْمُسَمَّى','yang dinamai','musamma'],['أَلْفَاظٌ','bunyi','']],
 syarah:'**Huruf hakiki** adalah **bunyi** (musamma), seperti "ba" pada بَ. Nama "ba\'" hanyalah label bagi bunyi itu.',
 contoh:[],
 mindmap:MM('Bait 26',['Ism','Nama: "mim"'],['Musamma','Bunyi: "mu" pada مُحَمَّد']),
 syaikh:SYM([{t:'Ism dan musamma',k:'Bila ditanya huruf pertama kata **مُحَمَّد**: ism-nya adalah "mim", sedangkan musamma-nya adalah bunyi "mu".'}])
});

B({n:27,judul:'Empat keadaan huruf',
 s1:'وَكُلُّ حَرْفٍ وَاحِدٍ إِلَّا الْأَلِفْ',s2:'أَحْوَالُهُ أَرْبَعَةٌ بِهَا وُصِفْ',
 terjemah:'Setiap huruf, kecuali alif, memiliki empat keadaan yang dengannya ia disifati:',
 mufradat:[['إِلَّا الْأَلِفْ','kecuali alif','karena selalu sukun'],['أَحْوَالُهُ','keadaannya','']],
 syarah:'Setiap huruf **selain alif** memiliki **empat keadaan** (bait 28). Alif dikecualikan karena ia selalu sukun.',
 contoh:[],
 mindmap:MM('Bait 27',['Setiap huruf','4 keadaan'],['Kecuali','Alif (selalu sukun)'])
});

B({n:28,judul:'Rincian empat keadaan',
 s1:'سَاكِنٌ اوْ مُحَرَّكٌ بِفَتْحَةِ',s2:'أَوْ كَسْرَةٍ تَكُونُ أَوْ بِضَمَّةِ',
 terjemah:'Sukun, atau berharakat fathah, atau kasrah, atau dhammah.',
 mufradat:[['سَاكِنٌ','sukun',''],['مُحَرَّكٌ','berharakat','fathah, kasrah, dhammah']],
 syarah:'Empat keadaan itu: **sukun, fathah, kasrah, dhammah**.',
 contoh:[],
 mindmap:MM('Bait 28',['Sukun'],['Fathah'],['Kasrah'],['Dhammah'])
});

B({n:29,judul:'Contoh pada huruf ba\'',
 s1:'مِثَالُهُ: بَ، بِ، بُ، إِبْ لِلْبَاءِ',s2:'وَقِسْ عَلَى ذَا سَائِرَ الْهِجَاءِ',
 terjemah:'Contohnya: ba, bi, bu, dan ib untuk huruf ba\'; dan kiaskan seluruh huruf hijaiyyah dengan ini.',
 mufradat:[['بَ، بِ، بُ','ba, bi, bu','tiga harakat'],['إِبْ','ib','ba\' sukun didahului hamzah washal'],['قِسْ','kiaskanlah','']],
 syarah:'Contoh ba\': **بَ، بِ، بُ** untuk tiga harakat, dan **إِبْ** untuk sukun (diawali hamzah karena huruf sukun tidak bisa diucapkan sendirian). Semua huruf lain dikiaskan seperti ini.',
 contoh:[],
 mindmap:MM('Bait 29',['بَ بِ بُ','Tiga harakat'],['إِبْ','Sukun + hamzah'])
});

B({n:30,judul:'Huruf berharakat di awal dan di tengah',
 s1:'وَسَاغَ الِابْتِدَا بِهَا وَجَازَ أَنْ',s2:'تَتْبَعَ مَا حُرِّكَ وَالَّذِي سَكَنْ',
 terjemah:'Boleh memulai dengannya (huruf berharakat), dan boleh ia mengikuti huruf yang berharakat atau yang sukun.',
 mufradat:[['سَاغَ الِابْتِدَا بِهَا','boleh memulai dengannya','huruf berharakat'],['تَتْبَعَ','mengikuti, terletak sesudah','']],
 syarah:'Huruf berharakat **boleh di awal** ucapan. Di tengah ucapan, ia bisa jatuh **sesudah huruf berharakat** atau **sesudah huruf sukun**. Dari sinilah muncul pembagian enam belas keadaan.',
 contoh:[],
 mindmap:MM('Bait 30',['Di awal','Boleh (berharakat)'],['Di tengah',['Sesudah berharakat','Sesudah sukun']])
});

B({n:31,judul:'Enam belas keadaan',
 s1:'فَسِتَّ عَشْرَةَ مِنَ الْأَحْوَالِ',s2:'لِلْحَرْفِ فِي وَقْفٍ وَفِي اتِّصَالِ',
 terjemah:'Maka (ada) enam belas keadaan bagi huruf, saat waqaf maupun bersambung,',
 mufradat:[['سِتَّ عَشْرَةَ','enam belas','4 × 4'],['وَقْفٍ … اتِّصَالِ','waqaf dan washal','']],
 syarah:'Empat keadaan huruf dikalikan empat keadaan huruf sebelumnya menghasilkan **enam belas** keadaan, baik saat waqaf maupun washal.',
 dhabth:[{l:'لِلْحَرْفِ فِي وَقْفٍ وَفِي اتِّصَالِ',k:'Naskah **م**: «لِكُلِّ حَرْفٍ حَالَ الِاتِّصَالِ».',s:SW(4)}],
 contoh:[],
 mindmap:MM('Bait 31',['4 keadaan huruf','× 4 keadaan sebelumnya'],['= 16','Waqaf & washal']),
 syaikh:SYM([{t:'Rincian 16 keadaan',k:'Didahului fathah (تَبَارَكَ، كَبِيرَةٌ، يَتَجَنَّبُهَا، قَبْلُ); didahului sukun (ذُنُوبًا، اعْبُدْ, dsb.); didahului kasrah (غُلِبَتْ، حَاسِبِينَ، عَجِبُوا، إِبْرَاهِيمَ); didahului dhammah (لُبَدًا، يُبَيِّنُ، النُّبُوَّةَ, dst.).'}])
});

B({n:32,judul:'Huruf ringan dan bertasydid',
 s1:'إِنْ خُفِّفَ الْحَرْفُ كَذَا إِنْ شُدِّدَا',s2:'وَزِدْ ثَلَاثَةً لِخِفٍّ فِي ابْتِدَا',
 terjemah:'… bila huruf itu ringan (tanpa tasydid); demikian pula bila bertasydid. Dan tambahkan tiga (keadaan) bagi huruf ringan di awal ucapan.',
 mufradat:[['خُفِّفَ','ringan, tanpa tasydid',''],['شُدِّدَا','bertasydid',''],['لِخِفٍّ فِي ابْتِدَا','huruf ringan di awal','tiga harakat']],
 syarah:'Enam belas keadaan itu berlaku untuk huruf **ringan** dan juga untuk huruf **bertasydid**. Untuk huruf ringan, ditambah **tiga** keadaan lagi ketika ia berada di **awal** ucapan (berfathah, berkasrah, berdhammah).',
 contoh:[],
 mindmap:MM('Bait 32',['16 keadaan',['Huruf ringan','Huruf bertasydid']],['+ 3','Huruf ringan di awal'])
});

B({n:33,judul:'Ha\' saktah untuk huruf berharakat',
 s1:'فَأْتِ إِذَا نَطَقْتَ بِالْمُحَرَّكَهْ',s2:'بِهَاءِ سَكْتٍ نَحْوُ: «كَهْ» وَ«كِهْ» وَ«كُهْ»',
 terjemah:'Bila engkau mengucapkan (huruf) berharakat (secara tersendiri), datangkanlah ha\' saktah, seperti kah, kih, kuh.',
 mufradat:[['بِالْمُحَرَّكَهْ','huruf berharakat',''],['بِهَاءِ سَكْتٍ','dengan ha\' saktah','untuk menjaga harakat saat berhenti']],
 syarah:'Untuk mengucapkan **huruf berharakat secara tersendiri** (misalnya saat latihan makhraj), tambahkan **ha\' saktah** sehingga harakatnya tetap terdengar: **كَهْ، كِهْ، كُهْ**.',
 dhabth:[{l:'(bait 33–34)',k:'Bait ini dan bait sesudahnya tidak terdapat dalam naskah **م**.',s:SW(5)}],
 contoh:[{ayat:'مَا أَغْنَى عَنِّي مَالِيَهْ',hl:'مَالِيَهْ',surah:'QS. Al-Haqqah: 28',ket:'Contoh ha\' saktah dalam Al-Qur\'an.'}],
 mindmap:MM('Bait 33',['Huruf berharakat sendiri'],['+ ha\' saktah',['كَهْ','كِهْ','كُهْ']]),
 syaikh:SYM([{t:'Metode talaqqi menentukan makhraj',k:'Huruf **berharakat**: tambahkan ha\' saktah (qah, kah); titik tempat suara mulai dilepas adalah makhrajnya. Huruf **sukun**: datangkan hamzah washal di depannya (aj); titik tempat suara tertahan adalah makhrajnya.'}])
});

B({n:34,judul:'Hamzah untuk huruf sukun',
 s1:'وَإِنْ تُرِدْ نُطْقًا بِمَا مِنْهَا سَكَنْ',s2:'فَهَمْزَةً مَكْسُورَةً بِهَا ابْدَأَنْ',
 terjemah:'Bila engkau hendak mengucapkan yang sukun di antaranya, mulailah dengan hamzah berkasrah.',
 mufradat:[['بِمَا مِنْهَا سَكَنْ','huruf yang sukun',''],['هَمْزَةً مَكْسُورَةً','hamzah berkasrah','seperti إِبْ، إِقْ'],['ابْدَأَنْ','mulailah','nun taukid khafifah']],
 syarah:'Untuk mengucapkan **huruf sukun**, mulailah dengan **hamzah berkasrah**: **إِبْ، إِقْ، إِعْ**. Inilah cara klasik menguji makhraj: tempat suara berhenti adalah makhraj huruf itu.',
 nukilan:[{ar:'وَإِذَا أَرَدْتَ أَنْ تَخْتَبِرَ ذَلِكَ فَزِدْ عَلَى الْحَرْفِ الَّذِي تُرِيدُ مَعْرِفَةَ مَخْرَجِهِ هَمْزَةَ الْوَصْلِ مَكْسُورَةً ثُمَّ انْطِقْ بِهِ سَاكِنًا فَعِنْدَ ذَلِكَ تَجِدُ جَرْسَ الْحَرْفِ مُنْقَطِعًا هُنَاكَ فَثَمَّ مَخْرَجُهُ',id:'Bila engkau ingin mengujinya, tambahkan hamzah washal berkasrah pada huruf yang ingin diketahui makhrajnya, lalu ucapkan huruf itu sukun; di situ engkau dapati bunyi huruf terputus, dan di sanalah makhrajnya.',...K('Al-Lubab fi \'Ilal al-Bina\' wal-I\'rab — Abul Baqa\' al-\'Ukbari',6986,932,'2/461')}],
 contoh:[],
 mindmap:MM('Bait 34',['Huruf sukun'],['+ hamzah berkasrah',['إِبْ','إِقْ']],['Fungsi','Uji makhraj'])
});

B({n:35,judul:'Tidak bisa memulai dengan tasydid atau sukun',
 s1:'وَالْبَدْءُ بِالتَّشْدِيدِ غَيْرُ مُمْكِنِ',s2:'وَلَا بِمَا خُفِّفَ مِنْ مُسَكَّنِ',
 terjemah:'Memulai dengan (huruf) bertasydid tidaklah mungkin, demikian pula dengan (huruf) sukun yang ringan.',
 mufradat:[['الْبَدْءُ','memulai',''],['بِالتَّشْدِيدِ','dengan tasydid',''],['مُسَكَّنِ','huruf sukun','']],
 syarah:'Bahasa Arab **tidak pernah dimulai** dengan huruf **bertasydid** (karena bagian pertamanya sukun) maupun huruf **sukun** biasa. Karena itu diperlukan hamzah washal.',
 contoh:[],
 mindmap:MM('Bait 35',['Tak bisa di awal',['Huruf bertasydid','Huruf sukun']],['Solusi','Hamzah washal'])
});

B({n:36,judul:'Tasydid sama dengan dua huruf',
 s1:'وَكُلُّ مَا شُدِّدَ فِي وِزَانِ',s2:'حَرْفَيْنِ: سَاكِنٍ، بِضِمْنِ ثَانِ',
 terjemah:'Setiap huruf bertasydid setimbang dengan dua huruf: (yang pertama) sukun, terkandung dalam (huruf) kedua.',
 mufradat:[['فِي وِزَانِ','dalam timbangan',''],['سَاكِنٍ','sukun','huruf pertama'],['بِضِمْنِ ثَانِ','terkandung dalam huruf kedua','yang berharakat']],
 syarah:'Huruf bertasydid **bernilai dua huruf**: yang pertama **sukun** dan yang kedua **berharakat**, yang pertama melebur ke dalam yang kedua.',
 dhabth:[{l:'بِضِمْنِ',k:'Dalam naskah **ظ** tertulis «بِضَمِّ» (tahrif).',s:SW(6)}],
 contoh:[{ayat:'رَبِّ',hl:'رَبِّ',surah:'(mis. QS. Al-Fatihah: 2)',ket:'رَبِّ = رَبْ + بِ.'}],
 mindmap:MM('Bait 36',['Tasydid','= 2 huruf'],['Pertama','Sukun'],['Kedua','Berharakat'])
});

B({n:37,judul:'Hamzah bertasydid',
 s1:'مِثَالُ هَمْزٍ شَدَّدُوا: سُؤَّالُ',s2:'وَلَيْسَ فِي الذِّكْرِ لَهُ مِثَالُ',
 terjemah:'Contoh hamzah yang mereka tasydidkan: «su\'\'āl»; dan dalam Al-Qur\'an tidak ada contohnya.',
 mufradat:[['سُؤَّالُ','banyak bertanya','bentuk فُعَّال'],['الذِّكْرِ','Al-Qur\'an','']],
 syarah:'Hamzah bertasydid ada dalam bahasa Arab, misalnya **سُؤَّال** (orang yang banyak bertanya). Namun **dalam Al-Qur\'an tidak ada** hamzah bertasydid.',
 dhabth:[{l:'سُؤَّالُ',k:'Naskah **م**: «سُئَّالُ». Muhaqqiq: keduanya benar.',s:SW(7)}],
 contoh:[],
 mindmap:MM('Bait 37',['Hamzah bertasydid','Ada dalam bahasa: سُؤَّال'],['Al-Qur\'an','Tidak ada']),
 syaikh:SYM([{t:'Tak ada hamzah musyaddadah dalam mushaf',k:'Karena itu Imam ath-Thibi mengambil contoh dari luar Al-Qur\'an.'}])
});

B({n:38,judul:'Wau sukun sesudah kasrah',
 s1:'وَأَهْمَلُوا اسْتِعْمَالَ وَاوٍ سَكَنَتْ',s2:'مِنْ بَعْدِ كَسْرٍ وَبِيَاءٍ قُلِبَتْ',
 terjemah:'Mereka tidak memakai wau sukun sesudah kasrah; ia diganti menjadi ya\'.',
 mufradat:[['أَهْمَلُوا','mereka tidak memakai',''],['قُلِبَتْ','diganti','i\'lal bil-qalb']],
 syarah:'Dalam bahasa Arab, **wau sukun sesudah kasrah** tidak dipakai; ia **diganti menjadi ya\'**. Contoh: **مِيزَان** asalnya مِوْزَان (dari وَزَنَ), **مِيقَات** asalnya مِوْقَات (dari وَقَتَ).',
 contoh:[{ayat:'وَأَوْفُوا الْكَيْلَ وَالْمِيزَانَ',hl:'الْمِيزَانَ',surah:'QS. Al-An\'am: 152',ket:'Asalnya مِوْزَان.'}],
 mindmap:MM('Bait 38',['و sukun + kasrah sebelumnya'],['→ ي','مِيزَان ← مِوْزَان'])
});

B({n:39,judul:'Ya\' sukun sesudah dhammah',
 s1:'وَهَكَذَا إِنْ تَسْكُنِ الْيَا بَعْدَ ضَمّْ',s2:'فَقَلْبُهَا وَاوًا لَدَيْهِمُ انْحَتَمْ',
 terjemah:'Demikian pula bila ya\' sukun sesudah dhammah, maka mengubahnya menjadi wau adalah wajib menurut mereka.',
 mufradat:[['تَسْكُنِ الْيَا','ya\' sukun',''],['بَعْدَ ضَمّْ','sesudah dhammah',''],['انْحَتَمْ','menjadi wajib','']],
 syarah:'Sebaliknya, **ya\' sukun sesudah dhammah** wajib diganti menjadi **wau**. Contoh: **يُوقِنُونَ** asalnya يُيْقِنُونَ (dari يَقِنَ), **مُوقِن** asalnya مُيْقِن.',
 contoh:[{ayat:'وَبِالْآخِرَةِ هُمْ يُوقِنُونَ',hl:'يُوقِنُونَ',surah:'QS. Al-Baqarah: 4',ket:'Asalnya يُيْقِنُونَ.'}],
 mindmap:MM('Bait 39',['ي sukun + dhammah sebelumnya'],['→ و','يُوقِنُونَ ← يُيْقِنُونَ']),
 syaikh:SYM([{t:'Ibdal dan i\'lal',k:'Contoh yang diberikan Syaikh: **مِيزَان** dari مِوْزَان, dan **يُوقِنُونَ** dari يُيْقِنُونَ.'}])
});

const GM=(pid,hal)=>K('Ghayat al-Murid fi \'Ilm at-Tajwid — \'Athiyyah Qabil Nashr',7311,pid,hal);

BAB({id:'faria',title:'Huruf Far\'iyyah',ar:'الْحُرُوفُ الْفَرْعِيَّةُ',from:40,to:45,
 mindmap:MM('Huruf far\'iyyah',['Definisi','Berada di antara dua makhraj/sifat'],['Daftar',['Hamzah musahhalah','Alif mumalah','Shad isymam zay','Ya\' isymam wau','Alif mufakhkhamah','Lam mughallazhah','Nun mukhfah','Mim mukhfah']])});

B({n:40,judul:'Huruf tambahan untuk suatu faedah',
 s1:'وَاسْتَعْمَلُوا أَيْضًا حُرُوفًا زَائِدَهْ',s2:'عَلَى الَّتِي تَقَدَّمَتْ لِفَائِدَهْ',
 terjemah:'Mereka juga memakai huruf-huruf tambahan selain (29 huruf) yang telah disebut, karena suatu faedah,',
 mufradat:[['حُرُوفًا زَائِدَهْ','huruf tambahan','huruf far\'iyyah'],['لِفَائِدَهْ','karena faedah','misalnya meringankan ucapan']],
 syarah:'Selain 29 huruf pokok, bangsa Arab memakai **huruf far\'iyyah** (cabang), yaitu huruf yang **berada di antara dua makhraj atau dua sifat**. Huruf ini dipakai karena suatu faedah, terutama **takhfif** (meringankan ucapan).',
 dhabth:[{l:'تَقَدَّمَتْ',k:'Naskah **م**: «قَدْ قُدِّمَتْ». Naskah **ظ** memuat satu bait lagi sesudah bait ini («وَهْيَ: سُكُونٌ، ثُمَّ رَوْمُ الْكَسْرِ …»), tidak dimasukkan muhaqqiq karena tidak berkaitan dengan bab.',s:SW(8)}],
 nukilan:[{ar:'وَالْفَرْعِيَّةُ: هِيَ الَّتِي تَخْرُجُ مِنْ مَخْرَجَيْنِ أَوْ تَتَرَدَّدُ بَيْنَ حَرْفَيْنِ أَوْ صِفَتَيْنِ وَعَدَدُهَا ثَمَانِيَةٌ',id:'Huruf far\'iyyah adalah huruf yang keluar dari dua makhraj atau bimbang di antara dua huruf atau dua sifat; jumlahnya delapan.',...GM(163,'hlm. 125')}],
 contoh:[],
 mindmap:MM('Bait 40',['Huruf far\'iyyah','Di luar 29 huruf'],['Faedah','Takhfif']),
 syaikh:SYM([{t:'Tiga jenis huruf',k:'(1) **Ashli**: 29 huruf dengan makhraj tertentu. (2) **Far\'i**: bimbang di antara dua makhraj atau dua sifat. (3) **Syadz**: bunyi tak berartikulasi seperti suara hewan.'}])
});

B({n:41,judul:'Hamzah musahhalah',
 s1:'كَقَصْدِ تَخْفِيفٍ وَقَدْ تَفَرَّعَتْ',s2:'مِنْ تِلْكَ كَالْهَمْزَةِ حِينَ سُهِّلَتْ',
 terjemah:'… seperti tujuan meringankan. Huruf-huruf itu bercabang dari (huruf pokok) tersebut, seperti hamzah ketika ditashil,',
 mufradat:[['تَفَرَّعَتْ','bercabang',''],['سُهِّلَتْ','ditashil','dibaca antara hamzah dan huruf mad']],
 syarah:'Contoh pertama: **hamzah musahhalah** (bayna-bayna), yaitu hamzah yang dibaca lunak di antara hamzah dan huruf mad sejenis harakatnya. Dalam riwayat Hafsh: ﴿ءَأَعْجَمِيٌّ﴾ (Fushshilat: 44), dan wajah tashil pada ﴿آلذَّكَرَيْنِ﴾، ﴿آللَّهُ﴾، ﴿آلْآنَ﴾.',
 nukilan:[{ar:'وَلِبَعْضِ هَذِهِ الْحُرُوفِ فُرُوعٌ صَحَّتِ الْقِرَاءَةُ بِهَا كَالْهَمْزَةِ الْمُسَهَّلَةِ بَيْنَ بَيْنَ فَهِيَ فَرْعٌ عَنِ الْمُحَقَّقَةِ وَأَلِفَيِ الْإِمَالَةِ وَالتَّفْخِيمِ عَنِ الْأَلِفِ الْمُنْتَصِبَةِ وَالصَّادِ الْمُشَمَّةِ بَيْنَ الصَّادِ وَالزَّايِ وَاللَّامِ الْمُفَخَّمَةِ',id:'Sebagian huruf ini memiliki cabang yang sah dibaca dengannya: hamzah musahhalah bayna-bayna (cabang dari hamzah muhaqqaqah), alif imalah dan alif tafkhim (cabang dari alif tegak), shad yang diisymam antara shad dan zay, dan lam yang ditebalkan.',...K('Syarh Thayyibah an-Nasyr — Ibnu an-Nazhim (putra Ibnul Jazari)',29596,27,'hlm. 30')}],
 contoh:[{ayat:'ءَأَعْجَمِيٌّ وَعَرَبِيٌّ',hl:'ءَأَعْجَمِيٌّ',surah:'QS. Fushshilat: 44',ket:'Hafsh: tashil hamzah kedua.'}],
 mindmap:MM('Bait 41',['Hamzah musahhalah','Antara hamzah & mad'],['Hafsh',['ءَأَعْجَمِيٌّ','Wajah tashil آلذَّكَرَيْنِ …']])
});

B({n:42,judul:'Alif mumalah dan shad isymam',
 s1:'وَأَلِفٍ كَالْيَاءِ إِذْ تُمَالُ',s2:'وَالصَّادِ كَالزَّايِ كَمَا قَدْ قَالُوا',
 terjemah:'… dan alif (yang dibaca) seperti ya\' ketika diimalah, serta shad (yang dibaca) seperti zay, sebagaimana mereka katakan,',
 mufradat:[['تُمَالُ','diimalah','dicondongkan ke ya\''],['الصَّادِ كَالزَّايِ','shad seperti zay','isymam']],
 syarah:'• **Alif mumalah**: alif yang dicondongkan ke bunyi ya\', disertai fathah yang condong ke kasrah. Hafsh hanya pada ﴿مَجْرٰىهَا﴾ (Hud: 41).\n• **Shad musyammah**: shad yang dicampur bunyi zay, seperti ﴿الصِّرَاطَ﴾ bagi Khalaf, dan ﴿أَصْدَقُ﴾ bagi Hamzah, al-Kisa\'i, dan Ruwais.',
 nukilan:[{ar:'٢- الْأَلِفُ الْمُمَالَةُ: أَيِ الَّتِي يُنْطَقُ بِهَا مَائِلَةً إِلَى الْيَاءِ وَهِيَ لِحَفْصٍ خَاصَّةً فِي كَلِمَةِ ﴿مَجْرَاهَا﴾ بِسُورَةِ هُودٍ. ٣- الصَّادُ الْمُشَمَّةُ صَوْتَ الزَّايِ: نَحْوُ ﴿الصِّرَاطَ﴾ فِي قِرَاءَةِ حَمْزَةَ',id:'(2) Alif mumalah: diucapkan condong ke ya\'; bagi Hafsh khusus pada kata مَجْرَاهَا di surah Hud. (3) Shad yang diisymam bunyi zay, seperti الصِّرَاطَ dalam qira\'at Hamzah.',...GM(163,'hlm. 125')}],
 contoh:[{ayat:'بِسْمِ اللَّهِ مَجْرَاهَا وَمُرْسَاهَا',hl:'مَجْرَاهَا',surah:'QS. Hud: 41',ket:'Satu-satunya imalah kubra bagi Hafsh.'}],
 mindmap:MM('Bait 42',['Alif mumalah',['Condong ke ya\'','Hafsh: مَجْرٰىهَا']],['Shad ≈ zay',['الصِّرَاط (Khalaf)','أَصْدَق (Hamzah, al-Kisa\'i, Ruwais)']]),
 syaikh:SYM([{t:'Siapa yang mengimalah',k:'Yang paling banyak imalah adalah al-Kisa\'i dan Hamzah; yang tidak pernah imalah adalah Ibnu Katsir dan Abu Ja\'far.'}])
});

B({n:43,judul:'Ya\' diisymam wau',
 s1:'وَالْيَاءِ كَالْوَاوِ كَـ«قِيلَ» مِمَّا',s2:'كَسْرَ ابْتِدَائِهِ أَشَمُّوا ضَمَّا',
 terjemah:'… dan ya\' (yang dibaca) seperti wau, misalnya «qīla», di antara (kata) yang kasrah permulaannya mereka isymam dengan dhammah,',
 mufradat:[['قِيلَ','dikatakan','fi\'il majhul'],['أَشَمُّوا ضَمَّا','mereka mencampurkan dhammah','isymam harakat']],
 syarah:'**Ya\' musyammah**: pada fi\'il majhul seperti ﴿قِيلَ﴾، ﴿غِيضَ﴾، ﴿حِيلَ﴾، ﴿سِيءَ﴾، ﴿سِيقَ﴾، ﴿جِيءَ﴾, harakat awalnya dibaca **kasrah bercampur dhammah**, sehingga ya\' sesudahnya condong ke wau. Ini bacaan Hisyam, al-Kisa\'i, dan Ruwais (dengan rincian per kata). Hafsh membaca kasrah murni.',
 contoh:[{ayat:'وَإِذَا قِيلَ لَهُمْ',hl:'قِيلَ',surah:'QS. Al-Baqarah: 11',ket:'Hafsh: kasrah murni; al-Kisa\'i: isymam.'}],
 mindmap:MM('Bait 43',['Ya\' ≈ wau'],['Kata',['قِيلَ','غِيضَ','حِيلَ']],['Qari\'','Hisyam, al-Kisa\'i, Ruwais'])
});

B({n:44,judul:'Alif mufakhkhamah dan lam mughallazhah',
 s1:'وَالْأَلِفِ الَّتِي تَرَاهَا فُخِّمَتْ',s2:'وَهَكَذَا اللَّامِ إِذَا مَا غُلِّظَتْ',
 terjemah:'… dan alif yang engkau lihat ditebalkan, demikian pula lam bila ditebalkan.',
 mufradat:[['فُخِّمَتْ','ditebalkan','mengikuti huruf tebal sebelumnya'],['غُلِّظَتْ','ditebalkan','istilah khusus lam']],
 syarah:'• **Alif mufakhkhamah**: alif yang tebal karena **mengikuti huruf tebal** sebelumnya: ﴿قَالَ﴾، ﴿الضَّالِّينَ﴾، ﴿الطَّامَّةُ﴾.\n• **Lam mughallazhah**: lam yang ditebalkan, yaitu pada **lafzhul jalalah** sesudah fathah atau dhammah, dan pada riwayat Warsy dari jalur al-Azraq (seperti ﴿الصَّلَاةَ﴾، ﴿الطَّلَاقُ﴾).',
 contoh:[{ayat:'قَالَ اللَّهُ',hl:'قَالَ اللَّهُ',surah:'(mis. QS. Al-Ma\'idah: 115)',ket:'Alif tebal mengikuti qaf; lam jalalah tebal.'}],
 mindmap:MM('Bait 44',['Alif tebal','Mengikuti sebelumnya'],['Lam tebal',['Lafzhul jalalah','Warsy/al-Azraq']])
});

B({n:45,judul:'Nun dan mim yang disamarkan',
 s1:'وَالنُّونِ عَدُّوهَا إِذَا لَمْ يُظْهِرُوا',s2:'قُلْتُ: كَذَاكَ الْمِيمُ فِيمَا يَظْهَرُ',
 terjemah:'… dan nun, mereka menghitungnya (far\'iyyah) bila tidak diizharkan. Aku katakan: demikian pula mim, menurut pendapat yang tampak (bagiku).',
 mufradat:[['عَدُّوهَا','mereka menghitungnya',''],['إِذَا لَمْ يُظْهِرُوا','bila tidak diizharkan','yaitu ikhfa\''],['قُلْتُ','aku katakan','tambahan penazham'],['فِيمَا يَظْهَرُ','menurut yang tampak','ijtihad penazham']],
 syarah:'• **Nun mukhfah**: nun sukun/tanwin yang diikhfa\'kan (﴿مِنْ قَبْلُ﴾، ﴿أَنْتُمْ﴾) dihitung para ulama sebagai huruf far\'iyyah.\n• **Mim mukhfah**: penazham **menambahkan** mim yang diikhfa\'kan di sisi ba\' (﴿تَرْمِيهِمْ بِحِجَارَةٍ﴾), dengan ungkapan «قُلْتُ … فِيمَا يَظْهَرُ», tanda bahwa ini pendapatnya.\n\nDengan demikian huruf far\'iyyah menurut penazham ada **delapan**.',
 nukilan:[{ar:'وَقَدْ تَكُونُ فِي الْمِيمِ وَالنُّونِ السَّاكِنَتَيْنِ حَالَةَ الْإِخْفَاءِ أَوْ مَا فِي حُكْمِهِ مِنَ الْإِدْغَامِ بِالْغُنَّةِ، فَإِنَّ مَخْرَجَهُمَا يَتَحَوَّلُ فِي مَخْرَجِهِ فِي هَذِهِ الْحَالَةِ عَنْ مَخْرَجِهِمَا الْأَصْلِيِّ عَلَى الْقَوْلِ الصَّحِيحِ',id:'(Ghunnah) terdapat pada mim dan nun sukun dalam keadaan ikhfa\' atau yang sehukum dengannya berupa idgham bighunnah; makhraj keduanya dalam keadaan ini berpindah ke makhraj ghunnah (khaisyum), meninggalkan makhraj asalnya, menurut pendapat yang benar.',...K('Syarh Thayyibah an-Nasyr — Ibnu an-Nazhim (putra Ibnul Jazari)',29596,27,'hlm. 30')},
  {ar:'٧- النُّونُ الْمُخْفَاةُ … ٨- الْمِيمُ الْمُخْفَاةُ: وَهِيَ مِثْلُ النُّونِ وَكِلَاهُمَا إِذَا أُخْفِيَا صَارَا حَرْفَيْنِ نَاقِصَيْنِ',id:'(7) Nun mukhfah … (8) Mim mukhfah, sama seperti nun; keduanya bila diikhfa\'kan menjadi dua huruf yang kurang (tidak sempurna).',...GM(164,'hlm. 126')}],
 tahqiq:'Penetapan **mim mukhfah** sebagai huruf far\'iyyah menjadi dasar pembahasan cara bibir pada **ikhfa\' syafawi**: huruf far\'i berada di antara dua makhraj, sehingga mim yang dirapatkan penuh sama saja dengan mim izhar bighunnah. Ulama kontemporer berselisih antara **furjah** (celah tipis) dan **ithbaq** (rapat lembut); lihat bait 130.',
 contoh:[{ayat:'تَرْمِيهِمْ بِحِجَارَةٍ مِنْ سِجِّيلٍ',hl:'تَرْمِيهِمْ بِحِجَارَةٍ',surah:'QS. Al-Fil: 4',ket:'Mim mukhfah (ikhfa\' syafawi).'}],
 mindmap:MM('Bait 45',['Nun mukhfah','Disepakati'],['Mim mukhfah',['Tambahan penazham','«قُلْتُ … فِيمَا يَظْهَرُ»']],['Jumlah','8 huruf far\'iyyah']),
 syaikh:SYM([{t:'Ikhfa\' haqiqi: lidah tidak menempel',k:'Syaikh membantah pendapat Syaikh Muhammad Kurayyim Rajih (Syam) bahwa ujung lidah tetap menempel pada makhraj nun saat ikhfa\'. Karena nun mukhfah huruf far\'i, makhraj asalnya lepas dan yang tersisa adalah ghunnah di khaisyum; menempelkan lidah justru menjadikannya izhar.'},{t:'Mim mukhfah dan furjah',k:'Pernyataan ath-Thibi (abad ke-10 H) bahwa mim mukhfah huruf far\'i menunjukkan konsep pembedaan makhraj pada ikhfa\' syafawi sudah ada jauh sebelum Syaikh \'Amir as-Sayyid \'Utsman, sehingga tuduhan bahwa furjah adalah "bid\'ah baru" tidak tepat. Syaikh juga menyebut bahwa syarah al-Mufid karya Dr. Hanan \'Isyqah (di bawah pengawasan Dr. Aiman Suwaid) mengakui ath-Thibi bermazhab furjah. Ithbaq, menurut Syaikh, adalah mazhab ulama Maghrib/Andalus, Ibnu al-Munadi, dan Makki yang memilih izhar pada mim sebelum ba\'.',v:'Klaim tentang isi syarah Dr. Hanan \'Isyqah berasal dari transkrip dan belum dicocokkan dengan kitabnya.'}])
});

BAB({id:'harakat',title:'Harakat & Sukun',ar:'الْحَرَكَاتُ الثَّلَاثُ وَالسُّكُونُ',from:46,to:71,
 mindmap:MM('Harakat & sukun',['Harakat',['Asli: 3','Far\'i: imalah, isymam']],['Kesalahan',['Kurang','Berlebih','Tercampur','Disukunkan']],['Isyba\'','Hanya ha\' dhamir (shilah)'],['Naqsh',['Raum (waqaf)','Ikhtilas (kata tertentu)']],['Itmam',['Dhammah: bibir','Kasrah: rahang turun','Fathah: membuka']],['Sukun','Murni, tanpa harakat'])});

B({n:46,judul:'Harakat asli dan far\'i',
 s1:'وَالْحَرَكَاتُ وَرَدَتْ أَصْلِيَّهْ',s2:'وَهْيَ الثَّلَاثُ وَأَتَتْ فَرْعِيَّهْ',
 terjemah:'Harakat datang dalam bentuk asli, yaitu yang tiga, dan datang pula dalam bentuk far\'i,',
 mufradat:[['أَصْلِيَّهْ','asli','fathah, kasrah, dhammah'],['فَرْعِيَّهْ','cabang','di antara dua harakat']],
 syarah:'Harakat **asli** ada tiga: fathah, kasrah, dhammah. Ada pula harakat **far\'i** yang berada di antara dua harakat, dijelaskan pada bait berikut.',
 contoh:[],
 mindmap:MM('Bait 46',['Asli',['Fathah','Kasrah','Dhammah']],['Far\'i','→ bait 47'])
});

B({n:47,judul:'Bentuk harakat far\'i',
 s1:'وَهْيَ الَّتِي قَبْلَ الَّذِي أُمِيلَا',s2:'وَكَسْرَةٌ كَضَمَّةٍ كَـ«قِيلَا»',
 terjemah:'Yaitu (fathah) sebelum (alif) yang diimalah, dan kasrah yang seperti dhammah, seperti pada «qīla».',
 mufradat:[['قَبْلَ الَّذِي أُمِيلَا','sebelum alif yang diimalah','fathah condong ke kasrah'],['كَسْرَةٌ كَضَمَّةٍ','kasrah bercampur dhammah','isymam']],
 syarah:'Dua harakat far\'i:\n1. **Fathah mumalah**: fathah sebelum alif yang diimalah, condong ke kasrah (مَجْرٰىهَا).\n2. **Kasrah musyammah**: kasrah yang bercampur dhammah, seperti ﴿قِيلَ﴾ dalam qira\'at isymam.',
 contoh:[{ayat:'بِسْمِ اللَّهِ مَجْرَاهَا',hl:'مَجْرَاهَا',surah:'QS. Hud: 41',ket:'Fathah ra\' condong ke kasrah.'}],
 mindmap:MM('Bait 47',['Fathah mumalah','Sebelum alif imalah'],['Kasrah musyammah','قِيلَ (isymam)'])
});

B({n:48,judul:'Kesalahan dalam harakat',
 s1:'وَعِنْدَ نُطْقِ الْحَرَكَاتِ فَاحْذَرَا',s2:'نَقْصًا اوْ اشْبَاعًا اوَ انْ تُغَيَّرَا',
 terjemah:'Ketika mengucapkan harakat, waspadalah dari mengurangi, memanjangkan, atau mengubahnya,',
 mufradat:[['نَقْصًا','mengurangi','harakat tidak sempurna'],['إِشْبَاعًا','memanjangkan','harakat jadi huruf mad'],['تُغَيَّرَا','diubah','dicampur/disukunkan']],
 syarah:'Tiga kesalahan harakat yang harus dihindari: **mengurangi** (naqsh), **memanjangkan** (isyba\'), dan **mengubah** (taghyir). Rincian taghyir ada di bait berikutnya.',
 dhabth:[{l:'أَوِ انْ تُغَيَّرَا',k:'Naskah **ظ**: «وَأَنْ».',s:SW(9)}],
 contoh:[],
 mindmap:MM('Bait 48',['Waspada',['Naqsh','Isyba\'','Taghyir']])
});

B({n:49,judul:'Bentuk perubahan harakat',
 s1:'بِمَزْجِ بَعْضِهَا بِصَوْتِ بَعْضِ',s2:'أَوْ بِسُكُونٍ فَهْوَ غَيْرُ مَرْضِي',
 terjemah:'… dengan mencampur sebagian harakat dengan bunyi sebagian lain, atau dengan sukun; itu tidak diridhai.',
 mufradat:[['بِمَزْجِ','mencampur',''],['بِسُكُونٍ','dengan menyukunkan',''],['غَيْرُ مَرْضِي','tidak diterima','']],
 syarah:'Perubahan harakat terjadi dengan **mencampur** satu harakat dengan bunyi harakat lain (misalnya fathah yang terdengar seperti dhammah), atau **menyukunkan** huruf berharakat. Keduanya **tercela**.',
 contoh:[],
 mindmap:MM('Bait 49',['Taghyir',['Mencampur harakat','Menyukunkan']],['Hukum','Tercela'])
});

B({n:50,judul:'Mencampur harakat hanya pada far\'i',
 s1:'فَمَزْجُ بَعْضِهَا بِبَعْضٍ إِنَّمَا',s2:'يَجُوزُ فِي الْفَرْعِيِّ الَّذِي تَقَدَّمَا',
 terjemah:'Mencampur sebagian harakat dengan sebagian lain hanya boleh pada (harakat) far\'i yang telah disebut.',
 mufradat:[['الْفَرْعِيِّ','harakat far\'i','imalah dan isymam']],
 syarah:'Pencampuran harakat **hanya sah** pada harakat far\'i yang diriwayatkan (imalah, isymam). Di luar itu, mencampur harakat adalah **lahn**.',
 contoh:[],
 mindmap:MM('Bait 50',['Mencampur harakat',['Boleh: far\'i (riwayat)','Selain itu: lahn']])
});

B({n:51,judul:'Isyba\' melahirkan mad',
 s1:'وَحَيْثُ أُشْبِعَتْ فَقَدْ وَلَّدَتْ مَدّْ',s2:'وَلَمْ يَجُزْ إِلَّا بِحَرْفٍ انْفَرَدْ',
 terjemah:'Bila (harakat) dipanjangkan, ia melahirkan mad; dan itu tidak boleh kecuali pada satu huruf yang tersendiri (hukumnya).',
 mufradat:[['أُشْبِعَتْ','dipanjangkan',''],['وَلَّدَتْ مَدّْ','melahirkan huruf mad',''],['انْفَرَدْ','tersendiri','yakni ha\' dhamir']],
 syarah:'Memanjangkan harakat akan **melahirkan huruf mad** baru (kasrah → ya\', dhammah → wau, fathah → alif). Ini **tidak boleh**, kecuali pada satu huruf yang dikhususkan, yaitu **ha\' dhamir** (bait 52).',
 contoh:[],
 mindmap:MM('Bait 51',['Isyba\'','Melahirkan huruf mad'],['Hukum',['Terlarang','Kecuali ha\' dhamir']])
});

B({n:52,judul:'Ha\' dhamir',
 s1:'أَعْنِي بِهِ هَاءَ الضَّمِيرِ بَعْدَ مَا',s2:'حُرِّكَ نَحْوُ: «إِنَّهُ بِهِ» سَمَا',
 terjemah:'Yang kumaksud adalah ha\' dhamir sesudah huruf berharakat, seperti «innahū bihī», (bacaan) yang luhur.',
 mufradat:[['هَاءَ الضَّمِيرِ','ha\' kata ganti','ha\' kinayah'],['بَعْدَ مَا حُرِّكَ','sesudah huruf berharakat',''],['سَمَا','yang tinggi','pujian']],
 syarah:'Huruf yang boleh dipanjangkan harakatnya adalah **ha\' dhamir** (ha\' kinayah) bila **didahului huruf berharakat** (dan diikuti huruf berharakat, bait 53): ﴿إِنَّهُ كَانَ﴾، ﴿بِهِ بَصِيرًا﴾. Inilah **mad shilah**.',
 dhabth:[{l:'أَعْنِي بِهِ',k:'Naskah **ظ**: «بِهَا».',s:SW(10)}],
 contoh:[{ayat:'إِنَّ رَبَّهُ كَانَ بِهِ بَصِيرًا',hl:'رَبَّهُ كَانَ بِهِ بَصِيرًا',surah:'QS. Al-Insyiqaq: 15',ket:'Ha\' di antara dua huruf berharakat: shilah.'}],
 mindmap:MM('Bait 52',['Pengecualian','Ha\' dhamir'],['Syarat','Didahului huruf berharakat']),
 syaikh:SYM([{t:'Empat keadaan ha\' dhamir',k:'(1) **Di antara dua huruf hidup**: shilah 2 harakat (إِنَّ رَبَّهُ كَانَ بِهِ بَصِيرًا), kecuali kata-kata yang dikecualikan. (2) **Di antara dua sukun**: tanpa shilah. (3) **Hidup lalu sukun**: tanpa shilah (يَعْلَمُهُ الْكِتَابَ). (4) **Sukun lalu hidup**: tanpa shilah (فِيهِ هُدًى), kecuali Ibnu Katsir di seluruh mushaf, dan Hafsh pada ﴿فِيهِ مُهَانًا﴾ (Al-Furqan).'}])
});

B({n:53,judul:'Cara shilah',
 s1:'فَتَصِلُ الْهَاءَ بِوَاوٍ أَوْ بِيَا',s2:'وَصْلًا إِذَا مُحَرَّكٌ قَدْ وَلِيَا',
 terjemah:'Maka engkau sambungkan ha\' itu dengan wau atau ya\' saat washal, bila sesudahnya ada huruf berharakat.',
 mufradat:[['تَصِلُ','menyambung','shilah'],['بِوَاوٍ أَوْ بِيَا','dengan wau atau ya\'','sesuai harakat ha\''],['وَلِيَا','mengiringi','huruf sesudah ha\'']],
 syarah:'Ha\' berdhammah disambung dengan **wau** (إِنَّهُۥ), ha\' berkasrah dengan **ya\'** (بِهِۦ). Shilah ini hanya **saat washal**, dan hanya bila **huruf sesudahnya berharakat**. Saat waqaf, shilah gugur.',
 dhabth:[{l:'أَوْ بِيَا',k:'Naskah **ظ**: «وَبِيَا».',s:SW(11)}],
 contoh:[{ayat:'وَهُوَ يُحَاوِرُهُ أَكَفَرْتَ',hl:'يُحَاوِرُهُ',surah:'QS. Al-Kahf: 37',ket:'Shilah wau; bertemu hamzah: mad shilah thawilah.'}],
 mindmap:MM('Bait 53',['Ha\' dhammah','+ wau'],['Ha\' kasrah','+ ya\''],['Syarat',['Washal','Sesudahnya berharakat']])
});

B({n:54,judul:'Naqsh: raum dan ikhtilas',
 s1:'وَالنَّقْصُ رَوْمٌ اوْ هُوَ اخْتِلَاسُ',s2:'وَلَيْسَ كُلٌّ مِنْهُمَا يَنْقَاسُ',
 terjemah:'Pengurangan (harakat) adalah raum atau ikhtilas; dan masing-masing tidak berlaku secara qiyas (umum).',
 mufradat:[['النَّقْصُ','mengurangi harakat',''],['رَوْمٌ','raum','sepertiga harakat, saat waqaf'],['اخْتِلَاسُ','ikhtilas','dua pertiga harakat, saat washal'],['يَنْقَاسُ','diberlakukan secara qiyas','']],
 syarah:'Pengurangan harakat yang **diriwayatkan** ada dua: **raum** dan **ikhtilas**. Keduanya **tidak diberlakukan bebas** pada setiap huruf: raum terbatas pada tempat tertentu saat waqaf (bait 55), ikhtilas terbatas pada kata-kata tertentu (bait 56–57). Di luar itu, mengurangi harakat adalah kesalahan.',
 nukilan:[{ar:'فَالرَّوْمُ عِنْدَ الْقُرَّاءِ غَيْرُ الِاخْتِلَاسِ، وَغَيْرُ الْإِخْفَاءِ أَيْضًا. وَالِاخْتِلَاسُ وَالْإِخْفَاءُ عِنْدَهُمْ وَاحِدٌ وَلِذَلِكَ عَبَّرُوا بِكُلٍّ مِنْهُمَا عَنِ الْآخَرِ كَمَا ذَكَرُوا فِي أَرِنَا، وَنِعِمَّا، وَيَهْدِي، وَيَخِصِّمُونَ',id:'Raum menurut para qurra\' berbeda dari ikhtilas dan juga berbeda dari ikhfa\'. Ikhtilas dan ikhfa\' menurut mereka sama, karena itu mereka memakai salah satunya untuk yang lain, seperti pada أَرِنَا، نِعِمَّا، يَهْدِي، يَخِصِّمُونَ.',...NS(624,'2/126')},
  {ar:'الِاخْتِلَاسُ وَالرَّوْمُ يَشْتَرِكَانِ فِي التَّبْعِيضِ وَيَفْتَرِقَانِ فِي أَنَّ الِاخْتِلَاسَ مُخْتَصٌّ بِالْوَصْلِ، وَالثَّابِتُ مِنَ الْحَرَكَةِ أَكْثَرُ مِنَ الْمَحْذُوفِ … وَأَنَّ الرَّوْمَ مُخْتَصٌّ بِالْوَقْفِ وَالثَّابِتُ أَقَلُّ مِنَ الْمَحْذُوفِ',id:'Ikhtilas dan raum sama-sama mengambil sebagian harakat; bedanya, ikhtilas khusus saat washal dan bagian harakat yang tersisa lebih banyak dari yang dibuang, sedangkan raum khusus saat waqaf dan yang tersisa lebih sedikit dari yang dibuang (al-Ja\'bari).',...K('Latha\'if al-Isyarat li Funun al-Qira\'at — al-Qasthallani',30041,903,'2/393')}],
 contoh:[],
 mindmap:MM('Bait 54',['Naqsh',['Raum','Ikhtilas']],['Tidak qiyasi','Terbatas pada riwayat']),
 syaikh:SYM([{t:'Raum vs ikhtilas',k:'**Raum**: mengucapkan ±1/3 harakat, hanya pada huruf akhir saat waqaf, hanya dhammah/kasrah, suara samar terdengar orang dekat, berlaku umum pada akhir kata yang memenuhi syarat. **Ikhtilas**: ±2/3 harakat, di tengah kata saat washal, bisa pada ketiga harakat, suara jelas tapi cepat, terbatas pada kata-kata tertentu.'}])
});

B({n:55,judul:'Raum: tempatnya',
 s1:'بَلْ هُوَ مُخْتَصٌّ كَرَوْمِ الْحَرْفِ',s2:'إِنْ يُكْسَرِ اوْ يُضَمَّ حَالَ الْوَقْفِ',
 terjemah:'Bahkan ia khusus, seperti raum pada huruf (akhir) bila berkasrah atau berdhammah ketika waqaf.',
 mufradat:[['مُخْتَصٌّ','khusus',''],['حَالَ الْوَقْفِ','ketika waqaf','']],
 syarah:'**Raum** khusus pada huruf **akhir** kata ketika **waqaf**, dan hanya bila huruf itu **berkasrah** atau **berdhammah**. Raum tidak ada pada fathah (lihat bait 175).',
 nukilan:[{ar:'فَعَلَى قَوْلِ الْقُرَّاءِ لَا يَدْخُلُ عَلَى حَرَكَةِ الْفَتْحِ لِأَنَّ الْفَتْحَةَ خَفِيفَةٌ فَإِذَا خَرَجَ بَعْضُهَا خَرَجَ سَائِرُهَا لِأَنَّهَا لَا تَقْبَلُ التَّبْعِيضَ كَمَا يَقْبَلُهُ الْكَسْرُ وَالضَّمُّ',id:'Menurut para qurra\', raum tidak masuk pada fathah, karena fathah ringan: bila sebagiannya keluar, keluarlah seluruhnya; ia tidak menerima pembagian sebagaimana kasrah dan dhammah.',...NS(624,'2/126')}],
 contoh:[{ayat:'مَالِكِ يَوْمِ الدِّينِ',hl:'الدِّينِ',surah:'QS. Al-Fatihah: 4',ket:'Boleh waqaf dengan raum kasrah.'}],
 mindmap:MM('Bait 55',['Raum',['Huruf akhir','Saat waqaf','Kasrah/dhammah']],['Tidak','Pada fathah'])
});

B({n:56,judul:'Kata-kata ikhtilas (1)',
 s1:'وَالِاخْتِلَاسُ فِي: «نِعِمَّا»، «أَرِنَا»',s2:'وَنَحْوِ «بَارِئِكُمْ» وَ«لَا تَأْمَنَّا»',
 terjemah:'Ikhtilas (terdapat) pada «ni\'immā», «arinā», dan semisal «bāri\'ikum», serta «lā ta\'mannā»,',
 mufradat:[['نِعِمَّا','sebaik-baik','Al-Baqarah: 271; An-Nisa\': 58'],['أَرِنَا','perlihatkanlah kami','Al-Baqarah: 128'],['بَارِئِكُمْ','Pencipta kalian','Al-Baqarah: 54'],['لَا تَأْمَنَّا','tidak mempercayai kami','Yusuf: 11']],
 syarah:'Kata-kata yang dibaca **ikhtilas** oleh sebagian qurra\':\n• **نِعِمَّا**: ikhtilas kasrah \'ain bagi Qalun, Abu \'Amr, dan Syu\'bah (di samping wajah sukun).\n• **أَرِنَا**: ikhtilas kasrah ra\' bagi ad-Duri \'an Abi \'Amr.\n• **بَارِئِكُمْ** dan semisalnya (يَأْمُرُكُمْ، يَنْصُرْكُمْ): ikhtilas bagi ad-Duri.\n• **لَا تَأْمَنَّا**: ikhtilas (disebut juga ikhfa\'/raum) harakat nun pertama bagi semua qurra\' selain Abu Ja\'far, sebagai salah satu dari dua wajah (lihat bait 184).',
 nukilan:[{ar:'جَمَعَ الْإِمَامُ الطِّيبِيُّ الْكَلِمَاتِ الَّتِي وَرَدَ فِيهَا الِاخْتِلَاسُ فَقَالَ: وَالِاخْتِلَاسُ فِي نِعِمَّا أَرِنَا … وَنَحْوِ بَارِيكُمْ وَلَا تَأْمَنَّا، وَلَا تَعَدُّوا لَا يَهِدِّي إِلَّا … وَهُمْ يَخِصِّمُونَ فَادْرِ الْكُلَّا',id:'Imam ath-Thibi menghimpun kata-kata yang di dalamnya terdapat ikhtilas (lalu dikutip bait 56–57).',...K('Mu\'jam \'Ulum al-Qur\'an — Ibrahim Muhammad al-Jarmi',38068,11,'hlm. 15')}],
 contoh:[{ayat:'قَالُوا يَا أَبَانَا مَا لَكَ لَا تَأْمَنَّا عَلَى يُوسُفَ',hl:'تَأْمَنَّا',surah:'QS. Yusuf: 11',ket:'Hafsh: isymam atau raum (ikhtilas) pada nun pertama.'}],
 mindmap:MM('Bait 56',['نِعِمَّا','أَرِنَا','بَارِئِكُمْ (dan semisal)','لَا تَأْمَنَّا'])
});

B({n:57,judul:'Kata-kata ikhtilas (2)',
 s1:'وَ«لَا تَعَدُّوا»، «لَا يَهِدِّي إِلَّا»',s2:'وَ«هُمْ يَخِصِّمُونَ» فَادْرِ الْكُلَّا',
 terjemah:'… «lā ta\'addū», «lā yahiddī illā», dan «hum yakhishshimūn»; maka ketahuilah semuanya.',
 mufradat:[['لَا تَعَدُّوا','jangan melanggar','An-Nisa\': 154'],['لَا يَهِدِّي','tidak mendapat petunjuk','Yunus: 35'],['يَخِصِّمُونَ','mereka bertengkar','Yasin: 49'],['فَادْرِ','ketahuilah','']],
 syarah:'Lanjutan: **لَا تَعَدُّوا** (An-Nisa\': 154), **لَا يَهِدِّي** (Yunus: 35), dan **يَخِصِّمُونَ** (Yasin: 49). Pada kata-kata ini ada ikhtilas fathah (\'ain, ha\', kha\') bagi **Qalun** (di samping wajah sukun), dan bagi **Abu \'Amr** pada يَهِدِّي dan يَخِصِّمُونَ.\n\nBagi **Hafsh**: ﴿لَا يَهِدِّي﴾ dengan kasrah ha\' dan ﴿يَخِصِّمُونَ﴾ dengan kasrah kha\', tanpa ikhtilas.',
 contoh:[{ayat:'وَهُمْ يَخِصِّمُونَ',hl:'يَخِصِّمُونَ',surah:'QS. Yasin: 49',ket:'Hafsh: kasrah kha\'.'}],
 mindmap:MM('Bait 57',['لَا تَعَدُّوا','لَا يَهِدِّي','يَخِصِّمُونَ'],['Hafsh','Tanpa ikhtilas'])
});

B({n:58,judul:'Meninggalkan shilah disebut ikhtilas',
 s1:'وَقَدْ يُعَبِّرُونَ عَنْ تَرْكِ الصِّلَهْ',s2:'لِلْهَا بِالِاخْتِلَاسِ وَهْيَ مُكْمَلَهْ',
 terjemah:'Kadang mereka menyebut meninggalkan shilah pada ha\' dengan (istilah) ikhtilas, padahal (harakat) ha\' itu sempurna.',
 mufradat:[['تَرْكِ الصِّلَهْ','meninggalkan shilah',''],['مُكْمَلَهْ','sempurna','harakatnya tidak dikurangi']],
 syarah:'Ulama kadang memakai istilah **ikhtilas** untuk ha\' dhamir yang **tidak disambung** (qashr), seperti ﴿يَرْضَهُ لَكُمْ﴾ (Az-Zumar: 7) bagi sebagian qurra\'. Padahal harakat ha\' di situ **sempurna**; yang ditinggalkan hanyalah shilah.',
 contoh:[{ayat:'وَإِنْ تَشْكُرُوا يَرْضَهُ لَكُمْ',hl:'يَرْضَهُ',surah:'QS. Az-Zumar: 7',ket:'Hafsh: dhammah tanpa shilah.'}],
 mindmap:MM('Bait 58',['Istilah ikhtilas','Untuk meninggalkan shilah'],['Hakikat','Harakat ha\' tetap sempurna'])
});

B({n:59,judul:'Alasan penamaan',
 s1:'لِأَنَّ وَصْلَهَا بِذَاكَ قُدِّرَا',s2:'تَمَامَ تَحْرِيكٍ لَهَا بِهِ يُرَى',
 terjemah:'Karena menyambungnya dengan itu (wau/ya\') dianggap sebagai kesempurnaan harakatnya, dengan itulah ia terlihat (sempurna).',
 mufradat:[['قُدِّرَا','dianggap',''],['تَمَامَ تَحْرِيكٍ','kesempurnaan harakat','']],
 syarah:'Ulama menganggap **shilah** sebagai **penyempurna** harakat ha\'. Maka ketika shilah ditinggalkan, seolah-olah harakatnya "dikurangi", sehingga disebut ikhtilas secara **istilah longgar**.',
 dhabth:[{l:'(bait ini)',k:'Tidak terdapat dalam naskah **م**.',s:SW(12)}],
 contoh:[],
 mindmap:MM('Bait 59',['Shilah','Dianggap penyempurna'],['Maka','Tanpa shilah ≈ "ikhtilas"'])
});

B({n:60,judul:'Kesempurnaan dhammah',
 s1:'وَكُلُّ مَضْمُومٍ فَلَنْ يَتِمَّا',s2:'إِلَّا بِضَمِّ الشَّفَتَيْنِ ضَمَّا',
 terjemah:'Setiap (huruf) berdhammah tidak akan sempurna kecuali dengan memonyongkan kedua bibir dengan sempurna.',
 mufradat:[['مَضْمُومٍ','huruf berdhammah',''],['بِضَمِّ الشَّفَتَيْنِ','memonyongkan dua bibir','']],
 syarah:'**Dhammah** sempurna hanya bila **kedua bibir dimonyongkan** secukupnya. Dhammah yang diucapkan dengan bibir datar akan terdengar seperti fathah atau kasrah.',
 contoh:[{ayat:'قُلْ هُوَ اللَّهُ أَحَدٌ',hl:'قُلْ هُوَ',surah:'QS. Al-Ikhlas: 1',ket:'Qaf dan ha\' berdhammah: bibir maju.'}],
 mindmap:MM('Bait 60',['Dhammah','Bibir dimonyongkan']),
 syaikh:SYM([{t:'Itmam tanpa berlebihan',k:'Dhammah: bibir maju secukupnya; kasrah: rahang bawah turun; fathah: mulut terbuka wajar. Syaikh memperingatkan **mubalaghah**, seperti menggerakkan bibir pada fathah atau kasrah (misalnya pada الْمُسْتَقِيمَ). Bibir hanya aktif pada wau dan dhammah. Bacaan Al-Qur\'an itu **sahl mumtani\'**: mudah, anggun, dan alami.'}])
});

B({n:61,judul:'Kesempurnaan kasrah dan fathah',
 s1:'وَذُو انْخِفَاضٍ بِانْخِفَاضٍ لِلْفَمِ',s2:'يَتِمُّ وَالْمَفْتُوحُ بِالْفَتْحِ افْهَمِ',
 terjemah:'Yang berkasrah menjadi sempurna dengan merendahkan (rahang) mulut, dan yang berfathah dengan membuka (mulut); pahamilah.',
 mufradat:[['ذُو انْخِفَاضٍ','huruf berkasrah',''],['بِانْخِفَاضٍ لِلْفَمِ','dengan menurunkan rahang',''],['بِالْفَتْحِ','dengan membuka mulut','']],
 syarah:'• **Kasrah**: sempurna dengan **merendahkan rahang bawah**.\n• **Fathah**: sempurna dengan **membuka mulut**.\n\nKetiganya harus sempurna; mengurangi salah satunya mengubah bunyi huruf.',
 contoh:[],
 mindmap:MM('Bait 61',['Kasrah','Rahang turun'],['Fathah','Mulut terbuka'])
});

B({n:62,judul:'Alasan: harakat bermakhraj huruf mad',
 s1:'إِذِ الْحُرُوفُ إِنْ تَكُنْ مُحَرَّكَهْ',s2:'يَشْرَكُهَا مَخْرَجُ أَصْلِ الْحَرَكَهْ',
 terjemah:'Karena huruf-huruf, bila berharakat, ikut serta padanya makhraj asal harakat itu,',
 mufradat:[['يَشْرَكُهَا','menyertainya',''],['أَصْلِ الْحَرَكَهْ','asal harakat','huruf mad']],
 syarah:'Alasannya: setiap harakat adalah **bagian dari huruf mad** (fathah dari alif, kasrah dari ya\', dhammah dari wau). Maka huruf berharakat **ikut melibatkan makhraj huruf mad** asal harakatnya.',
 dhabth:[{l:'(bait 62–63)',k:'Bait ini dan sesudahnya tidak terdapat dalam naskah **م**.',s:SW(13)}],
 contoh:[],
 mindmap:MM('Bait 62',['Harakat = bagian huruf mad'],['Huruf berharakat','Melibatkan makhraj huruf mad'])
});

B({n:63,judul:'Makhraj wau, alif, ya\'',
 s1:'أَيْ مَخْرَجُ الْوَاوِ وَمَخْرَجُ الْأَلِفْ',s2:'وَالْيَاءِ فِي مَخْرَجِهَا الَّذِي عُرِفْ',
 terjemah:'… yaitu makhraj wau, makhraj alif, dan ya\' pada makhrajnya yang telah dikenal.',
 mufradat:[['مَخْرَجُ الْوَاوِ','untuk dhammah',''],['مَخْرَجُ الْأَلِفْ','untuk fathah',''],['وَالْيَاءِ','untuk kasrah','']],
 syarah:'Dhammah melibatkan makhraj **wau** (bibir), fathah melibatkan makhraj **alif** (rongga), dan kasrah melibatkan makhraj **ya\'**. Inilah dasar ilmiah aturan itmam pada bait 60–61.',
 contoh:[],
 mindmap:MM('Bait 63',['Dhammah → wau'],['Fathah → alif'],['Kasrah → ya\''])
});

B({n:64,judul:'Tanda dhammah yang kurang',
 s1:'فَإِنْ تَرَ الْقَارِئَ لَنْ تَنْطَبِقَا',s2:'شِفَاهُهُ بِالضَّمِّ كُنْ مُحَقِّقَا',
 terjemah:'Jika engkau melihat qari\' yang bibirnya tidak mengatup (maju) saat dhammah, yakinlah …',
 mufradat:[['تَنْطَبِقَا','mengatup',''],['شِفَاهُهُ','bibirnya',''],['كُنْ مُحَقِّقَا','yakinlah','']],
 syarah:'Ini cara **mendeteksi** kesalahan: bila bibir qari\' **tidak bergerak** saat membaca dhammah, maka dhammahnya pasti **kurang** (bait 65).',
 contoh:[],
 mindmap:MM('Bait 64',['Indikator','Bibir tak bergerak saat dhammah'])
});

B({n:65,judul:'Wajib menyempurnakan dhammah',
 s1:'بِأَنَّهُ مُنْتَقِصٌ مَا ضَمَّا',s2:'وَالْوَاجِبُ النُّطْقُ بِهِ مُتَمَّا',
 terjemah:'… bahwa ia mengurangi apa yang ia dhammahkan; padahal yang wajib adalah mengucapkannya dengan sempurna.',
 mufradat:[['مُنْتَقِصٌ','mengurangi',''],['مُتَمَّا','dalam keadaan sempurna','']],
 syarah:'Qari\' seperti itu **mengurangi** dhammah. Yang **wajib** adalah mengucapkannya **sempurna**.',
 contoh:[],
 mindmap:MM('Bait 65',['Kesimpulan','Dhammah berkurang'],['Wajib','Itmam'])
});

B({n:66,judul:'Fathah dan kasrah juga wajib sempurna',
 s1:'كَذَاكَ ذُو فَتْحٍ وَذُو كَسْرٍ يَجِبْ',s2:'إِتْمَامُ كُلٍّ مِنْهُمَا افْهَمْهُ تُصِبْ',
 terjemah:'Demikian pula huruf berfathah dan berkasrah, wajib menyempurnakan keduanya; pahamilah, niscaya engkau benar.',
 mufradat:[['إِتْمَامُ','menyempurnakan',''],['تُصِبْ','engkau benar','']],
 syarah:'Kewajiban itmam berlaku juga untuk **fathah** dan **kasrah**.',
 contoh:[],
 mindmap:MM('Bait 66',['Itmam wajib',['Dhammah','Fathah','Kasrah']])
});

B({n:67,judul:'Naqsh lebih buruk dari lahn jali',
 s1:'فَالنَّقْصُ فِي هَذَا لَدَى التَّأَمُّلِ',s2:'أَقْبَحُ فِي الْمَعْنَى مِنَ اللَّحْنِ الْجَلِي',
 terjemah:'Maka mengurangi (harakat) dalam hal ini, bila direnungkan, lebih buruk maknanya daripada lahn jali,',
 mufradat:[['لَدَى التَّأَمُّلِ','bila direnungkan',''],['اللَّحْنِ الْجَلِي','kesalahan nyata','mengubah harakat/huruf']],
 syarah:'Penazham menegaskan bahwa **mengurangi harakat**, bila direnungkan, **lebih buruk** daripada **lahn jali** (seperti mengganti harakat). Alasannya pada bait berikut.',
 contoh:[],
 mindmap:MM('Bait 67',['Naqsh harakat','Lebih buruk dari lahn jali']),
 syaikh:SYM([{t:'Contoh perubahan makna',k:'Membaca **فَقَعُوا** (maka tersungkurlah) terburu-buru hingga terdengar "faq\'u"; **فَقَسَتْ** menjadi "faqistu"; **فَتَرَ** menjadi "fatarā"; dan **آلِهَتُنَا** yang dikurangi harakatnya hingga maknanya kabur.'}])
});

B({n:68,judul:'Alasannya',
 s1:'إِذْ هُوَ تَغْيِيرٌ لِذَاتِ الْحَرْفِ',s2:'وَاللَّحْنُ تَغْيِيرٌ لَهُ بِالْوَصْفِ',
 terjemah:'… karena ia (naqsh) mengubah zat huruf, sedangkan lahn mengubahnya pada sifat(nya).',
 mufradat:[['لِذَاتِ الْحَرْفِ','zat huruf',''],['بِالْوَصْفِ','pada sifat','harakat dianggap sifat huruf']],
 syarah:'**Naqsh** mengubah **zat huruf**, karena harakat yang kurang membuat bunyi huruf itu sendiri tidak utuh. Sedangkan **lahn** (mengganti harakat dengan harakat lain) hanya mengubah **sifat**nya, sebab huruf itu tetap utuh dengan harakat lain.',
 contoh:[],
 mindmap:MM('Bait 68',['Naqsh','Mengubah zat huruf'],['Lahn','Mengubah sifat'])
});

B({n:69,judul:'Kembalikan setiap huruf ke asalnya',
 s1:'فَكُلُّ حَرْفٍ رُدَّهُ لِأَصْلِهِ',s2:'وَانْطِقْ بِهِ مُكَمَّلًا بِكُلِّهِ',
 terjemah:'Maka setiap huruf kembalikanlah kepada asalnya, dan ucapkanlah ia secara sempurna seluruhnya.',
 mufradat:[['رُدَّهُ لِأَصْلِهِ','kembalikan ke asalnya','makhraj & sifat'],['مُكَمَّلًا بِكُلِّهِ','sempurna seluruhnya','']],
 syarah:'Kesimpulan bab: setiap huruf harus **dikembalikan ke asalnya** (makhraj dan sifatnya) dan diucapkan **lengkap**, termasuk harakatnya.',
 contoh:[],
 mindmap:MM('Bait 69',['Rudd ila al-ashl','Makhraj & sifat'],['Ucapkan lengkap'])
});

B({n:70,judul:'Memurnikan sukun',
 s1:'وَحَقِّقِ السُّكُونَ فِيمَا سُكِّنَا',s2:'وَلَا تُحَرِّكْهُ كَـ«أَنْعَمْتَ» «اهْدِنَا»',
 terjemah:'Wujudkanlah sukun pada huruf yang disukunkan, dan jangan memberinya harakat, seperti (pada) «an\'amta», «ihdinā»,',
 mufradat:[['حَقِّقِ السُّكُونَ','wujudkan sukun',''],['أَنْعَمْتَ','Engkau beri nikmat','nun sukun'],['اهْدِنَا','tunjukilah kami','ha\' sukun']],
 syarah:'Sebagaimana harakat wajib sempurna, **sukun** juga wajib **murni**. Jangan memberi harakat pada huruf sukun, seperti nun pada **أَنْعَمْتَ** dan ha\' pada **اهْدِنَا**.',
 contoh:[{ayat:'اهْدِنَا الصِّرَاطَ الْمُسْتَقِيمَ',hl:'اهْدِنَا',surah:'QS. Al-Fatihah: 6',ket:'Ha\' sukun murni.'}],
 mindmap:MM('Bait 70',['Sukun murni'],['Contoh',['أَنْعَمْتَ','اهْدِنَا']])
});

B({n:71,judul:'Contoh lain sukun murni',
 s1:'وَهَكَذَا «الْمَغْضُوبِ» مَعْ «ضَلَلْنَا»',s2:'وَنَحْوِهِ وَاللَّامَ أَظْهِرَنَّا',
 terjemah:'Demikian pula «al-maghḍūb» beserta «ḍalalnā» dan semisalnya; dan izharkanlah lam (sukun).',
 mufradat:[['الْمَغْضُوبِ','yang dimurkai','ghain sukun'],['ضَلَلْنَا','kami tersesat','lam sukun'],['أَظْهِرَنَّا','izharkanlah','nun taukid tsaqilah + alif']],
 syarah:'Contoh lain: ghain pada **الْمَغْضُوبِ** dan lam pada **ضَلَلْنَا**. Penazham juga memerintahkan **izhar lam** sukun sebelum nun (جَعَلْنَا، أَنْزَلْنَا). Bait ini sejalan dengan bait Jazariyyah «وَاحْرِصْ عَلَى السُّكُونِ فِي جَعَلْنَا …».',
 contoh:[{ayat:'أَئِذَا ضَلَلْنَا فِي الْأَرْضِ',hl:'ضَلَلْنَا',surah:'QS. As-Sajdah: 10',ket:'Lam sukun murni, izhar.'}],
 mindmap:MM('Bait 71',['Sukun murni',['الْمَغْضُوبِ','ضَلَلْنَا']],['Lam sebelum nun','Izhar'])
});

BAB({id:'tanwin',title:'Tanwin',ar:'التَّنْوِينُ',from:72,to:81,
 mindmap:MM('Tanwin',['Hakikat','Nun sukun tambahan di akhir isim'],['Rasm','Tanpa bentuk'],['Waqaf',['Dhammah/kasrah: dibuang','Fathah: alif','Ta\' marbuthah: ha\'']],['Pengecualian rasm',['كَأَيِّنْ (nun)','يَكُونًا، نَسْفَعًا (alif)','إِذًا']])});

B({n:72,judul:'Huruf tidak menerima dua harakat',
 s1:'وَالْحَرْفُ لَا يَقْبَلُ تَحْرِيكَيْنِ',s2:'مَعًا كَضَمَّيْنِ وَفَتْحَتَيْنِ',
 terjemah:'Satu huruf tidak menerima dua harakat sekaligus, seperti dua dhammah atau dua fathah.',
 mufradat:[['تَحْرِيكَيْنِ','dua harakat',''],['كَضَمَّيْنِ','seperti dua dhammah','tanda tanwin']],
 syarah:'Secara bunyi, satu huruf **tidak mungkin** memiliki dua harakat. Maka tanda "dua dhammah" atau "dua fathah" (tanwin) sebenarnya bukan dua harakat (bait 73).',
 contoh:[],
 mindmap:MM('Bait 72',['Satu huruf','Satu harakat'],['Tanda tanwin','Bukan dua harakat'])
});

B({n:73,judul:'Hakikat tanwin',
 s1:'وَنَحْوُ «بًا» وَ«بٍ» وَ«بٌ» تَنْوِينُ',s2:'نُونٌ غَدَتْ يَلْزَمُهَا السُّكُونُ',
 terjemah:'Seperti «ban», «bin», dan «bun»: tanwin adalah nun yang selalu sukun,',
 mufradat:[['تَنْوِينُ','tanwin',''],['يَلْزَمُهَا السُّكُونُ','selalu sukun','']],
 syarah:'**Tanwin** adalah **nun sukun** yang bunyinya mengikuti harakat: «بًا» = ban, «بٍ» = bin, «بٌ» = bun.',
 contoh:[],
 mindmap:MM('Bait 73',['Tanwin','Nun sukun'],['بًا بٍ بٌ','ban, bin, bun'])
});

B({n:74,judul:'Tanwin: tambahan tanpa rasm',
 s1:'مَزِيدَةٌ بَعْدَ تَمَامِ الِاسْمِ',s2:'وَمَا لَهَا مِنْ صُورَةٍ فِي الرَّسْمِ',
 terjemah:'… yang ditambahkan sesudah kata (isim) selesai, dan ia tidak memiliki bentuk dalam tulisan.',
 mufradat:[['مَزِيدَةٌ','tambahan',''],['بَعْدَ تَمَامِ الِاسْمِ','sesudah isim selesai','di akhir isim'],['صُورَةٍ فِي الرَّسْمِ','bentuk tulisan','']],
 syarah:'Tanwin adalah nun **tambahan** di **akhir isim**, dan **tidak ditulis** sebagai huruf nun; ia hanya ditandai dengan harakat ganda.',
 contoh:[],
 mindmap:MM('Bait 74',['Tanwin',['Tambahan','Akhir isim','Tanpa rasm']])
});

B({n:75,judul:'Tanwin saat washal dan waqaf',
 s1:'فِي الْوَصْلِ أَثْبِتْهَا وَفِي الْوَقْفِ احْذِفَا',s2:'لَا بَعْدَ فَتْحٍ فَاقْلِبَنْهَا أَلِفَا',
 terjemah:'Saat washal tetapkanlah ia, dan saat waqaf buanglah; kecuali sesudah fathah, gantilah ia menjadi alif,',
 mufradat:[['أَثْبِتْهَا','tetapkan',''],['احْذِفَا','buanglah','alif pengganti nun taukid'],['فَاقْلِبَنْهَا أَلِفَا','gantilah menjadi alif','mad \'iwadh']],
 syarah:'Saat **washal** tanwin diucapkan. Saat **waqaf**:\n• Tanwin dhammah dan kasrah **dibuang**, huruf disukunkan: ﴿غَفُورٌ﴾ → غَفُورْ.\n• Tanwin fathah **diganti alif** (mad \'iwadh): ﴿عَلِيمًا﴾ → عَلِيمَا.',
 contoh:[{ayat:'وَكَانَ اللَّهُ عَلِيمًا حَكِيمًا',hl:'حَكِيمًا',surah:'QS. An-Nisa\': 17',ket:'Waqaf: حَكِيمَا (mad \'iwadh).'}],
 mindmap:MM('Bait 75',['Washal','Tanwin dibaca'],['Waqaf',['ٌ ٍ: dibuang','ً: menjadi alif']]),
 syaikh:SYM([{t:'Waqaf pada tanwin',k:'Dhammahtain dan kasrahtain: sukun murni (غَفُورْ). Fathahtain: alif \'iwadh (عَلِيمَا), kecuali pada ta\' marbuthah (رَحْمَةً → رَحْمَهْ).'}])
});

B({n:76,judul:'Pengecualian: ha\' ta\'nits',
 s1:'إِلَّا إِذَا مَا هَاءُ تَأْنِيثٍ تَلَتْ',s2:'فَمُطْلَقًا فِي الْوَقْفِ حَتْمًا حُذِفَتْ',
 terjemah:'… kecuali bila (tanwin itu) mengikuti ha\' ta\'nits, maka saat waqaf ia dibuang secara mutlak dan pasti.',
 mufradat:[['هَاءُ تَأْنِيثٍ','ta\' marbuthah','dibaca ha\' saat waqaf'],['مُطْلَقًا','mutlak','termasuk fathah']],
 syarah:'Bila tanwin berada pada **ta\' marbuthah**, ia **selalu dibuang** saat waqaf, termasuk tanwin fathah, dan ta\'-nya dibaca **ha\' sukun**: ﴿رَحْمَةً﴾ → رَحْمَهْ.',
 contoh:[{ayat:'وَهَبْ لَنَا مِنْ لَدُنْكَ رَحْمَةً',hl:'رَحْمَةً',surah:'QS. Ali \'Imran: 8',ket:'Waqaf: رَحْمَهْ.'}],
 mindmap:MM('Bait 76',['Ta\' marbuthah + tanwin'],['Waqaf','Dibuang mutlak → ha\' sukun'])
});

B({n:77,judul:'Rasm alif tanwin',
 s1:'مِنْ أَجْلِ ذَاكَ لَمْ يُصَوَّرْ بِالْأَلِفْ',s2:'وَنَحْوُ «مَاءً» قِفْ عَلَيْهِ بِالْأَلِفْ',
 terjemah:'Karena itu, (tanwin pada ta\' marbuthah) tidak ditulis dengan alif. Adapun semisal «mā\'an», waqaflah dengan alif.',
 mufradat:[['لَمْ يُصَوَّرْ بِالْأَلِفْ','tidak ditulis dengan alif',''],['مَاءً','air','tanwin fathah sesudah hamzah']],
 syarah:'Karena tanwin pada ta\' marbuthah tidak berubah menjadi alif, ia **tidak ditulis dengan alif** (رَحْمَةً). Adapun kata seperti **مَاءً** (rasmnya tanpa alif tambahan sesudah hamzah), saat waqaf tetap dengan **alif \'iwadh**: مَاءَا.',
 dhabth:[{l:'(bait ini)',k:'Tidak terdapat dalam naskah **م**.',s:SW(14)}],
 contoh:[{ayat:'وَأَنْزَلَ مِنَ السَّمَاءِ مَاءً',hl:'مَاءً',surah:'QS. Al-Baqarah: 22',ket:'Waqaf dengan alif.'}],
 mindmap:MM('Bait 77',['Ta\' marbuthah','Tanpa alif rasm'],['مَاءً','Waqaf dengan alif'])
});

B({n:78,judul:'Tanwin yang ditulis nun',
 s1:'هَذَا وَهُمْ قَدْ صَوَّرُوا التَّنْوِينَ فِي',s2:'لَفْظٍ بِنُونٍ رُسِمَتْ فِي الْمُصْحَفِ',
 terjemah:'Selain itu, mereka telah menulis tanwin dalam satu kata dengan nun yang tertulis dalam mushaf,',
 mufradat:[['صَوَّرُوا','mereka menulis',''],['بِنُونٍ رُسِمَتْ','dengan nun tertulis','']],
 syarah:'Ada **satu kata** yang tanwinnya **ditulis sebagai nun** dalam mushaf (bait 79).',
 contoh:[],
 mindmap:MM('Bait 78',['Tanwin ditulis nun','Satu kata'])
});

B({n:79,judul:'كَأَيِّنْ',
 s1:'وَهْوَ «كَأَيِّنْ» وَبِنُونٍ يُوقَفُ',s2:'عَلَيْهِ لِلرَّسْمِ وَبَعْضٌ يَحْذِفُ',
 terjemah:'Yaitu «ka\'ayyin»; ia diwaqafkan dengan nun karena rasm, dan sebagian (qurra\') membuangnya.',
 mufradat:[['كَأَيِّنْ','betapa banyak','كَ + أَيٍّ'],['لِلرَّسْمِ','mengikuti rasm',''],['وَبَعْضٌ يَحْذِفُ','sebagian membuangnya','Abu \'Amr: وَكَأَيْ']],
 syarah:'Kata **كَأَيِّنْ** (asalnya كَ + أَيٍّ bertanwin) ditulis dengan nun di semua mushaf. Mayoritas qurra\', termasuk **Hafsh**, waqaf **dengan nun** mengikuti rasm. **Abu \'Amr** waqaf pada ya\' (وَكَأَيْ), membuang tanwin sesuai asal katanya.',
 contoh:[{ayat:'وَكَأَيِّنْ مِنْ نَبِيٍّ قَاتَلَ مَعَهُ رِبِّيُّونَ كَثِيرٌ',hl:'وَكَأَيِّنْ',surah:'QS. Ali \'Imran: 146',ket:'Hafsh: waqaf وَكَأَيِّنْ (dengan nun).'}],
 mindmap:MM('Bait 79',['كَأَيِّنْ','Tanwin ditulis nun'],['Waqaf',['Jumhur & Hafsh: dengan nun','Abu \'Amr: وَكَأَيْ']])
});

B({n:80,judul:'Nun taukid ditulis tanwin',
 s1:'وَالنُّونُ لِلتَّوْكِيدِ مِنْ «يَكُونَا»',s2:'وَ«نَسْفَعًا» قَدْ صُوِّرَتْ تَنْوِينَا',
 terjemah:'Nun taukid pada «yakūnan» dan «nasfa\'an» telah ditulis (dalam bentuk) tanwin,',
 mufradat:[['النُّونُ لِلتَّوْكِيدِ','nun taukid khafifah',''],['يَكُونَا','وَلَيَكُونًا','Yusuf: 32'],['نَسْفَعًا','لَنَسْفَعًا','Al-\'Alaq: 15']],
 syarah:'Sebaliknya, **nun taukid khafifah** pada dua kata ditulis **seperti tanwin** (dengan alif): ﴿وَلَيَكُونًا﴾ (Yusuf: 32) dan ﴿لَنَسْفَعًا﴾ (Al-\'Alaq: 15).',
 contoh:[{ayat:'كَلَّا لَئِنْ لَمْ يَنْتَهِ لَنَسْفَعًا بِالنَّاصِيَةِ',hl:'لَنَسْفَعًا',surah:'QS. Al-\'Alaq: 15',ket:'Waqaf: لَنَسْفَعَا.'}],
 mindmap:MM('Bait 80',['Nun taukid khafifah','Ditulis seperti tanwin'],['Kata',['وَلَيَكُونًا (Yusuf)','لَنَسْفَعًا (Al-\'Alaq)']])
});

B({n:81,judul:'Waqaf dengan alif; إِذًا',
 s1:'أَيْ أَلِفًا كَمَا تَصِيرُ وَقْفَا',s2:'وَهَكَذَا «إِذًا» وَأَعْنِي الْحَرْفَا',
 terjemah:'… yaitu (ditulis) alif, sebagaimana ia menjadi (alif) saat waqaf. Demikian pula «idzan», yang kumaksud adalah huruf (إِذَنْ).',
 mufradat:[['أَلِفًا','alif','bentuk tulisannya'],['إِذًا','idzan','harf jawab'],['وَأَعْنِي الْحَرْفَا','maksudku huruf','bukan إِذَا zharaf']],
 syarah:'Nun taukid tadi **ditulis alif**, dan saat **waqaf** juga dibaca **alif**: وَلَيَكُونَا، لَنَسْفَعَا. Demikian pula huruf **إِذًا** (harf jawab), yang ditulis dengan alif di mushaf, dan diwaqafkan dengan alif. Penazham menegaskan yang dimaksud adalah **huruf** إِذَنْ, bukan zharaf إِذَا.',
 contoh:[{ayat:'وَلَنْ تُفْلِحُوا إِذًا أَبَدًا',hl:'إِذًا',surah:'QS. Al-Kahf: 20',ket:'Waqaf: إِذَا (dengan alif).'}],
 mindmap:MM('Bait 81',['Waqaf nun taukid','Dengan alif'],['إِذًا',['Harf jawab','Ditulis & diwaqafkan alif']]),
 syaikh:SYM([{t:'Rasm khusus',k:'Nun taukid pada وَلَيَكُونًا dan لَنَسْفَعًا ditulis dengan alif, dan semua qurra\' waqaf dengan alif mengikuti rasm. **إِذًا** ditulis dengan alif di mushaf (mengikuti mazhab Kufah), sedangkan ahli nahwu Bashrah menulisnya dengan nun (إِذَنْ).'}])
});

BAB({id:'hamzat',title:'Hamzah',ar:'الْهَمَزَاتُ',from:82,to:89,
 mindmap:MM('Hamzah',['Qatha\'','Tetap washal & ibtida\''],['Washal',['Hanya saat ibtida\'','Isim: kasrah; al: fathah','Fi\'il: ikut huruf ke-3']],['+ hamzah istifham',['Al: ibdal / tashil','Selainnya: dibuang']],['Dua hamzah','Yang kedua sukun → huruf mad'])});

B({n:82,judul:'Hamzah qatha\'',
 s1:'وَهَمْزَةٌ تَثْبُتُ فِي الْحَالَيْنِ',s2:'هَمْزَةُ قَطْعٍ نَحْوُ: «أَبْيَضَيْنِ»',
 terjemah:'Hamzah yang tetap dalam dua keadaan adalah hamzah qatha\', seperti (pada) «abyaḍain».',
 mufradat:[['فِي الْحَالَيْنِ','dua keadaan','washal dan ibtida\''],['هَمْزَةُ قَطْعٍ','hamzah qatha\'',''],['أَبْيَضَيْنِ','dua yang putih','contoh dari bahasa']],
 syarah:'**Hamzah qatha\'** adalah hamzah yang **tetap dibaca** baik saat **memulai** maupun saat **disambung**, di awal, tengah, atau akhir kata: ﴿أَنْعَمْتَ﴾، ﴿قُرْآنٌ﴾.',
 contoh:[{ayat:'صِرَاطَ الَّذِينَ أَنْعَمْتَ عَلَيْهِمْ',hl:'أَنْعَمْتَ',surah:'QS. Al-Fatihah: 7',ket:'Hamzah qatha\': tetap dibaca saat washal.'}],
 mindmap:MM('Bait 82',['Hamzah qatha\'',['Tetap saat washal','Tetap saat ibtida\'']]),
 syaikh:SYM([{t:'Qatha\' dan washal',k:'Hamzah qatha\' adalah hamzah hakiki yang terbaca di semua keadaan. Hamzah washal hanya terbaca saat ibtida\' dan gugur saat washal.'}])
});

B({n:83,judul:'Hamzah washal',
 s1:'وَهَمْزَةٌ تَثْبُتُ فِي الْبَدْءِ فَقَطْ',s2:'هَمْزَةُ وَصْلٍ نَحْوُ قَوْلِكَ: «النَّمَطْ»',
 terjemah:'Hamzah yang tetap hanya saat memulai adalah hamzah washal, seperti ucapanmu «an-namaṭ».',
 mufradat:[['فِي الْبَدْءِ فَقَطْ','hanya saat ibtida\'',''],['النَّمَطْ','corak, cara','contoh al ta\'rif']],
 syarah:'**Hamzah washal** hanya dibaca saat **memulai**, dan **gugur** saat disambung: ﴿الْحَمْدُ﴾ dibaca "al-ḥamdu" bila dimulai, tetapi ﴿رَبِّ الْعَالَمِينَ﴾ dibaca "rabbil-\'ālamīn".',
 contoh:[{ayat:'الْحَمْدُ لِلَّهِ رَبِّ الْعَالَمِينَ',hl:'الْعَالَمِينَ',surah:'QS. Al-Fatihah: 2',ket:'Hamzah washal gugur saat washal.'}],
 mindmap:MM('Bait 83',['Hamzah washal',['Dibaca saat ibtida\'','Gugur saat washal']])
});

B({n:84,judul:'Harakat hamzah washal pada isim',
 s1:'تُكْسَرُ فِي الْبَدْءِ مِنَ الْأَسْمَاءِ',s2:'وَهْيَ مِنَ «الْ» تُفْتَحُ كَـ«الْأَنْبَاءِ»',
 terjemah:'Ia dikasrahkan saat memulai pada isim-isim, sedangkan pada «al» ia difathahkan, seperti «al-anbā\'».',
 mufradat:[['تُكْسَرُ','dikasrahkan',''],['مِنَ «الْ»','pada al ta\'rif',''],['الْأَنْبَاءِ','berita-berita','contoh']],
 syarah:'Hamzah washal pada **isim** dibaca **kasrah** (ابْن، اسْم، امْرَأَة، dan mashdar fi\'il khumasi/sudasi seperti اسْتِغْفَار). Pada **al ta\'rif** dibaca **fathah**: ﴿الْأَنْبَاءُ﴾.',
 contoh:[{ayat:'فَعَمِيَتْ عَلَيْهِمُ الْأَنْبَاءُ',hl:'الْأَنْبَاءُ',surah:'QS. Al-Qashash: 66',ket:'Ibtida\' dengan hamzah berfathah.'}],
 mindmap:MM('Bait 84',['Isim','Kasrah'],['Al ta\'rif','Fathah'])
});

B({n:85,judul:'Harakat hamzah washal pada fi\'il',
 s1:'وَكُسِرَتْ فِي الْفِعْلِ إِلَّا أَنْ يُضَمّْ',s2:'ثَالِثُهُ ضَمًّا لُزُومًا فَتُضَمّْ',
 terjemah:'Ia dikasrahkan pada fi\'il, kecuali bila huruf ketiganya berdhammah lazim, maka ia didhammahkan.',
 mufradat:[['ثَالِثُهُ','huruf ketiganya','dihitung dari hamzah'],['لُزُومًا','secara lazim','bukan \'aridh']],
 syarah:'Pada **fi\'il**, hamzah washal **berkasrah** (اضْرِبْ، اذْهَبْ، اسْتَسْقَى), kecuali bila **huruf ketiganya berdhammah lazim**, maka hamzah **berdhammah** (اُدْعُ، اُتْلُ، اُنْظُرْ). Kata **لُزُومًا** mengecualikan dhammah \'aridh (bait Jazariyyah 101).',
 contoh:[{ayat:'اتْلُ مَا أُوحِيَ إِلَيْكَ',hl:'اتْلُ',surah:'QS. Al-\'Ankabut: 45',ket:'Ibtida\': اُتْلُ (dhammah).'}],
 mindmap:MM('Bait 85',['Fi\'il',['Asal: kasrah','Huruf ke-3 dhammah lazim → dhammah']],['Dhammah \'aridh','Tetap kasrah']),
 syaikh:SYM([{t:'Lima kata dhammah \'aridh',k:'Dalam Al-Qur\'an hanya lima kata yang huruf ketiganya berdhammah \'aridh, sehingga hamzah washalnya tetap kasrah: **اقْضُوا، امْشُوا، ابْنُوا، امْضُوا، ائْتُونِي**.'}])
});

B({n:86,judul:'Hamzah istifham masuk pada hamzah washal',
 s1:'وَهَمْزُ وَصْلٍ إِنْ عَلَيْهِ دَخَلَا',s2:'هَمْزَةُ الِاسْتِفْهَامِ أَبْدِلْ سَهِّلَا',
 terjemah:'Hamzah washal, bila hamzah istifham masuk padanya: ibdalkan (atau) tashil-kan,',
 mufradat:[['هَمْزَةُ الِاسْتِفْهَامِ','hamzah tanya',''],['أَبْدِلْ','gantilah (dengan alif)','mad lazim 6'],['سَهِّلَا','tashil-kan','']],
 syarah:'Bila **hamzah istifham** masuk pada **hamzah washal al ta\'rif**, hamzah washal itu **tidak dibuang** (agar tidak serupa kalimat berita), melainkan:\n• **diibdalkan** menjadi alif dengan mad lazim 6 harakat (wajah yang didahulukan), atau\n• **ditashil**.\nIni pada ﴿آلذَّكَرَيْنِ﴾ (dua tempat di Al-An\'am), ﴿آلْآنَ﴾ (dua tempat di Yunus), dan ﴿آللَّهُ﴾ (Yunus: 59; An-Naml: 59).',
 contoh:[{ayat:'قُلْ آلذَّكَرَيْنِ حَرَّمَ أَمِ الْأُنْثَيَيْنِ',hl:'آلذَّكَرَيْنِ',surah:'QS. Al-An\'am: 143',ket:'Hafsh: ibdal (6 harakat) atau tashil.'}],
 mindmap:MM('Bait 86',['Istifham + al',['Ibdal (6 harakat)','Tashil']],['Kata',['آلذَّكَرَيْنِ','آلْآنَ','آللَّهُ']])
});

B({n:87,judul:'Selain al: hamzah washal dibuang',
 s1:'إِنْ كَانَ هَمْزَ «الْ» وَإِلَّا فَاحْذِفَا',s2:'كَـ«أَتَّخَذْتُمْ» «أَفْتَرَى» وَ«أَصْطَفَى»',
 terjemah:'… bila ia hamzah «al»; jika bukan, buanglah, seperti «attakhadztum», «aftarā», dan «aṣṭafā».',
 mufradat:[['فَاحْذِفَا','buanglah',''],['أَتَّخَذْتُمْ','apakah kalian telah mengambil','Al-Baqarah: 80'],['أَفْتَرَى','apakah ia mengada-adakan','Saba\': 8'],['أَصْطَفَى','apakah Dia memilih','Ash-Shaffat: 153']],
 syarah:'Bila hamzah istifham masuk pada hamzah washal **fi\'il**, hamzah washal **dibuang**, dan yang tersisa hamzah istifham berfathah: ﴿أَتَّخَذْتُمْ﴾، ﴿أَفْتَرَى﴾، ﴿أَصْطَفَى﴾.',
 contoh:[{ayat:'أَصْطَفَى الْبَنَاتِ عَلَى الْبَنِينَ',hl:'أَصْطَفَى',surah:'QS. Ash-Shaffat: 153',ket:'Hamzah washal dibuang; yang tersisa hamzah istifham.'}],
 mindmap:MM('Bait 87',['Istifham + hamzah washal fi\'il','Washal dibuang'],['Contoh',['أَتَّخَذْتُمْ','أَفْتَرَى','أَصْطَفَى']]),
 syaikh:SYM([{t:'Tujuh fi\'il',k:'Hamzah washal dibuang setelah hamzah istifham pada tujuh tempat: أَتَّخَذْتُمْ (Al-Baqarah), أَطَّلَعَ الْغَيْبَ (Maryam), أَفْتَرَى (Saba\'), أَصْطَفَى الْبَنَاتِ (Ash-Shaffat), أَتَّخَذْنَاهُمْ سِخْرِيًّا (Shad), أَسْتَكْبَرْتَ (Shad), أَسْتَغْفَرْتَ لَهُمْ (Al-Munafiqun).'}])
});

B({n:88,judul:'Dua hamzah, yang kedua sukun',
 s1:'وَآخِرُ الْهَمْزَيْنِ إِنْ يَسْكُنْ وَجَبْ',s2:'إِبْدَالُهُ مَدًّا كَـ«آتِ» مَنْ طَلَبْ',
 terjemah:'Hamzah yang terakhir dari dua hamzah, bila sukun, wajib diganti dengan huruf mad, seperti «āti» (berikanlah) kepada yang meminta.',
 mufradat:[['آخِرُ الْهَمْزَيْنِ','hamzah kedua',''],['إِبْدَالُهُ مَدًّا','menggantinya dengan huruf mad','sejenis harakat sebelumnya'],['آتِ','berilah','asalnya أَأْتِ']],
 syarah:'Bila dua hamzah berkumpul dalam satu kata dan **yang kedua sukun**, hamzah kedua **wajib diganti huruf mad** sejenis harakat hamzah pertama: ﴿آمَنُوا﴾ (asalnya أَأْمَنُوا), ﴿إِيمَانًا﴾ (إِئْمَان), ﴿أُوتِيَ﴾ (أُؤْتِيَ). Inilah **mad badal**.',
 contoh:[{ayat:'الَّذِينَ آمَنُوا',hl:'آمَنُوا',surah:'(mis. QS. Al-Baqarah: 9)',ket:'أَأْمَنُوا → آمَنُوا.'}],
 mindmap:MM('Bait 88',['Dua hamzah','Kedua sukun'],['Wajib ibdal','Huruf mad sejenis harakat pertama'],['Hasil','Mad badal'])
});

B({n:89,judul:'Contoh lain dan saat ibtida\'',
 s1:'كَذَا وَ«أُوتِينَا» وَ«إِيتَا» اعْدُدَا',s2:'وَ«اؤْتُمِنْ» «ائْتُونِي» «ائْتِ» حَالَ الِابْتِدَا',
 terjemah:'Demikian pula «ūtīnā» dan «ītā\'», hitunglah (sebagai contoh); juga «u\'tumin», «i\'tūnī», «i\'ti» saat memulai.',
 mufradat:[['أُوتِينَا','kami diberi','أُؤْتِينَا'],['إِيتَاءِ','pemberian','إِئْتَاء'],['اؤْتُمِنَ','yang diberi amanah','Al-Baqarah: 283'],['ائْتُونِي','datangkan kepadaku','Yusuf: 59'],['حَالَ الِابْتِدَا','saat ibtida\'','']],
 syarah:'Contoh lain mad badal: **أُوتِينَا**, **إِيتَاءِ**. Kemudian kaidah yang sama berlaku **saat ibtida\'** dengan hamzah washal yang diikuti hamzah qatha\' sukun: hamzah sukun diganti huruf mad sejenis harakat hamzah washal.\n• ﴿الَّذِي اؤْتُمِنَ﴾: bila dimulai dari kata ini → **أُوتُمِنَ**.\n• ﴿ائْتُونِي﴾ → **إِيتُونِي**.\n• ﴿ائْتِ بِقُرْآنٍ﴾ → **إِيتِ**.\nSaat washal, hamzah washal gugur dan hamzah sukun kembali dibaca: ﴿الَّذِي اؤْتُمِنَ﴾ = "alladzi\'tumina".',
 tahqiq:'**Catatan teks**: lafazh-lafazh Al-Qur\'an dalam bait ini tidak tercantum pada edisi digital tahqiq Suwaid, dan susunan yang tersedia (Dalil al-Itqan) tampak tidak lurus wazannya pada syathr kedua. Teks di atas mengikuti sumber tersebut; mohon dicocokkan dengan cetakan.',
 contoh:[{ayat:'فَلْيُؤَدِّ الَّذِي اؤْتُمِنَ أَمَانَتَهُ',hl:'اؤْتُمِنَ',surah:'QS. Al-Baqarah: 283',ket:'Ibtida\': أُوتُمِنَ.'},{ayat:'قَالَ ائْتُونِي بِأَخٍ لَكُمْ',hl:'ائْتُونِي',surah:'QS. Yusuf: 59',ket:'Ibtida\': إِيتُونِي.'}],
 mindmap:MM('Bait 89',['Mad badal',['أُوتِينَا','إِيتَاء']],['Ibtida\'',['اؤْتُمِنَ → أُوتُمِنَ','ائْتُونِي → إِيتُونِي','ائْتِ → إِيتِ']],['Washal','Hamzah sukun kembali']),
 syaikh:SYM([{t:'Pertemuan dua hamzah saat ibtida\'',k:'Bila hamzah washal bertemu hamzah qatha\' sukun, saat memulai hamzah qatha\' diganti huruf mad sejenis harakat hamzah washal (اؤْتُمِنَ → أُوتُمِنَ).'}])
});

BAB({id:'mad',title:'Mad',ar:'حُرُوفُ الْمَدِّ',from:90,to:108,
 mindmap:MM('Mad',['Huruf mad',['ا sesudah fathah','و sesudah dhammah','ي sesudah kasrah']],['Sebab',['Hamzah','Sukun']],['Hamzah',['Muttashil: wajib','Munfashil: ja\'iz']],['Sukun',['Lazim: wajib (mutsaqqal = mukhaffaf)','\'Aridh: 2/4/6 + raum/isymam','Antar kata: mad dibuang']],['Lain-lain',['Sebab berubah: mad & qashr','Mad fashl','Thabi\'i']])});

B({n:90,judul:'Huruf mad: alif',
 s1:'وَأَحْرُفُ الْمَدِّ ثَلَاثٌ: الْأَلِفُ',s2:'سُكُونُهَا مِنْ بَعْدِ فَتْحٍ قَدْ عُرِفْ',
 terjemah:'Huruf mad ada tiga: alif, yang sukunnya sesudah fathah telah dikenal,',
 mufradat:[['أَحْرُفُ الْمَدِّ','huruf mad',''],['مِنْ بَعْدِ فَتْحٍ','sesudah fathah','selalu']],
 syarah:'Huruf mad ada **tiga**. Yang pertama **alif**, yang selalu sukun dan selalu didahului fathah.',
 contoh:[{ayat:'قَالَ',hl:'قَالَ',surah:'(mis. QS. Al-Baqarah: 30)',ket:'Alif sesudah fathah.'}],
 mindmap:MM('Bait 90',['3 huruf mad'],['Alif','Selalu sukun, sesudah fathah'])
});

B({n:91,judul:'Huruf mad: wau dan ya\'',
 s1:'وَالْوَاوُ وَالْيَا سَاكِنَيْنِ، وَالْيَا',s2:'كَسْرًا تَلَتْ، وَالْوَاوُ ضَمًّا وَلِيَا',
 terjemah:'… serta wau dan ya\' dalam keadaan sukun; ya\' mengikuti kasrah, dan wau mengiringi dhammah.',
 mufradat:[['سَاكِنَيْنِ','keduanya sukun',''],['كَسْرًا تَلَتْ','mengikuti kasrah',''],['ضَمًّا وَلِيَا','mengiringi dhammah','']],
 syarah:'**Wau sukun** sesudah **dhammah** (يَقُولُ) dan **ya\' sukun** sesudah **kasrah** (قِيلَ). Kata **نُوحِيهَا** menghimpun ketiganya.',
 contoh:[{ayat:'نُوحِيهَا إِلَيْكَ',hl:'نُوحِيهَا',surah:'QS. Hud: 49',ket:'Tiga huruf mad dalam satu kata.'}],
 mindmap:MM('Bait 91',['Wau sukun','Sesudah dhammah'],['Ya\' sukun','Sesudah kasrah'],['Penghimpun','نُوحِيهَا'])
});

B({n:92,judul:'Dua sebab mad',
 s1:'وَالْهَمْزُ وَالسُّكُونُ لِلْمَدِّ سَبَبْ',s2:'إِنْ وُجِدَا مِنْ بَعْدِهِ، وَقُلْ: وَجَبْ',
 terjemah:'Hamzah dan sukun adalah sebab mad bila keduanya terdapat sesudah (huruf mad). Dan katakanlah: wajib …',
 mufradat:[['سَبَبْ','sebab','mad far\'i'],['مِنْ بَعْدِهِ','sesudah huruf mad',''],['وَقُلْ وَجَبْ','katakan: wajib','bersambung ke bait 93']],
 syarah:'**Sebab** mad far\'i hanya dua: **hamzah** dan **sukun**, yang terletak **sesudah** huruf mad. Hukum masing-masing dirinci pada bait berikutnya.',
 dhabth:[{l:'وَقُلْ وَجَبْ',k:'Naskah **ظ**: «لَكِنْ وَجَبْ».',s:SW(15)}],
 contoh:[],
 mindmap:MM('Bait 92',['Sebab mad',['Hamzah','Sukun']],['Letak','Sesudah huruf mad'])
});

B({n:93,judul:'Muttashil wajib, munfashil ja\'iz',
 s1:'إِنْ وَقَعَ الْهَمْزُ بِهِ مُتَّصِلَا',s2:'بِكِلْمَةٍ، وَجَازَ حَيْثُ انْفَصَلَا',
 terjemah:'… bila hamzah terletak bersambung dengannya dalam satu kata; dan boleh (mad) bila terpisah.',
 mufradat:[['مُتَّصِلَا','bersambung','satu kata'],['انْفَصَلَا','terpisah','dua kata']],
 syarah:'• **Muttashil** (huruf mad dan hamzah dalam satu kata): mad **wajib**: ﴿جَاءَ﴾، ﴿السُّوءِ﴾.\n• **Munfashil** (huruf mad di akhir kata, hamzah di awal kata berikutnya): mad **ja\'iz**: ﴿إِنَّا أَعْطَيْنَاكَ﴾.\n\nBagi Hafsh thariq asy-Syathibiyyah keduanya **4 atau 5** harakat.',
 contoh:[{ayat:'إِنَّا أَعْطَيْنَاكَ الْكَوْثَرَ',hl:'إِنَّا أَعْطَيْنَاكَ',surah:'QS. Al-Kautsar: 1',ket:'Munfashil.'}],
 mindmap:MM('Bait 93',['Muttashil','Wajib'],['Munfashil','Ja\'iz'],['Hafsh Syathibiyyah','4/5'])
});

B({n:94,judul:'Mad lazim',
 s1:'وَإِنْ أَتَى قَبْلَ سُكُونٍ قَدْ لَزِمْ',s2:'فِي كِلْمَةٍ فَالْمَدُّ فِيهِ قَدْ حُتِمْ',
 terjemah:'Bila (huruf mad) terletak sebelum sukun lazim dalam satu kata, maka mad padanya wajib.',
 mufradat:[['سُكُونٍ قَدْ لَزِمْ','sukun lazim','tetap saat washal dan waqaf'],['حُتِمْ','diwajibkan','6 harakat']],
 syarah:'Huruf mad sebelum **sukun lazim** dalam satu kata: **mad lazim**, wajib **6 harakat** bagi semua qurra\': ﴿الضَّالِّينَ﴾، ﴿دَابَّةٍ﴾، ﴿آلْآنَ﴾.',
 nukilan:[{ar:'فَأَمَّا الْمَدُّ لِلسَّاكِنِ اللَّازِمِ بِأَقْسَامِهِ فَأَجْمَعَ الْقُرَّاءُ عَلَى مَدِّهِ قَدْرًا وَاحِدًا مُشْبَعًا مِنْ غَيْرِ إِفْرَاطٍ',id:'Adapun mad karena sukun lazim dengan semua jenisnya, para qurra\' sepakat memanjangkannya dengan satu kadar yang penuh (isyba\'), tanpa berlebihan.',...ITH(59,'hlm. 58')}],
 contoh:[{ayat:'وَمَا مِنْ دَابَّةٍ فِي الْأَرْضِ',hl:'دَابَّةٍ',surah:'QS. Hud: 6',ket:'Lazim kilmi mutsaqqal.'}],
 mindmap:MM('Bait 94',['Mad lazim',['Sukun lazim','Satu kata']],['Kadar','6 harakat (ijma\')'])
});

B({n:95,judul:'Mutsaqqal sama dengan mukhaffaf',
 s1:'وَسَوِّ بَيْنَ مُدْغَمٍ مُثَقَّلِ',s2:'وَمُظْهَرٍ مُخَفَّفٍ عَلَى الْجَلِي',
 terjemah:'Samakanlah (panjangnya) antara yang diidgham-bertasydid dan yang izhar-ringan, menurut pendapat yang jelas.',
 mufradat:[['مُدْغَمٍ مُثَقَّلِ','mutsaqqal','bertasydid: دَابَّة'],['مُظْهَرٍ مُخَفَّفٍ','mukhaffaf','sukun tanpa tasydid: آلْآنَ'],['عَلَى الْجَلِي','menurut pendapat jelas','']],
 syarah:'Panjang mad lazim **mutsaqqal** (الطَّامَّةُ، دَابَّة، lam pada الم) dan **mukhaffaf** (آلْآنَ، mim pada الم) **sama**, yaitu 6 harakat. Ini pendapat jumhur, karena sebab mad pada keduanya sama: bertemunya dua sukun.',
 nukilan:[{ar:'فَذَهَبَ كَثِيرٌ إِلَى أَنَّ مَدَّ الْمُدْغَمِ مِنْهُ أَشْبَعُ تَمْكِينًا مِنَ الْمُظْهَرِ مِنْ أَجْلِ الْإِدْغَامِ … وَهَذَا قَوْلُ أَبِي حَاتِمٍ السِّجِسْتَانِيِّ … وَذَهَبَ بَعْضُهُمْ إِلَى عَكْسِ ذَلِكَ',id:'Banyak ulama berpendapat mad pada yang diidgham lebih panjang daripada yang izhar karena idgham … ini pendapat Abu Hatim as-Sijistani … dan sebagian lain berpendapat sebaliknya.',...NS(326,'1/318')},
  {ar:'وَقَالَ آخَرُونَ: لَا يُبَالَغُ فِي إِشْبَاعِ التَّمْكِينِ فِي ذَلِكَ، وَيُسَوَّى بَيْنَ لَفْظِهِ وَلَفْظِ الْمُظْهَرِ؛ لِأَنَّ الْمُوجِبَ لِزِيَادَةِ الْمَدِّ فِي الضَّرْبَيْنِ هُوَ الْتِقَاءُ السَّاكِنَيْنِ … وَهَذَا مَذْهَبُ أَكْثَرِ شُيُوخِنَا',id:'Yang lain berkata: tidak dilebihkan, dan disamakan antara (mad) yang diidgham dan yang izhar, karena yang mewajibkan tambahan mad pada keduanya adalah bertemunya dua sukun … dan ini mazhab mayoritas guru kami (ad-Dani).',...K('Jami\' al-Bayan fil Qira\'at as-Sab\' — Abu \'Amr ad-Dani',37649,506,'2/506')},
  {ar:'ثُمَّ إِنَّ الظَّاهِرَ التَّسْوِيَةُ فِي مِقْدَارِ الْمَدِّ فِي كُلٍّ مِنَ الْمُدْغَمِ وَغَيْرِهِ مِنَ الْكَلِمِيِّ وَالْحَرْفِيِّ، وَفِي النَّشْرِ أَنَّهُ مَذْهَبُ الْجُمْهُورِ إِذِ الْمُوجِبُ وَاحِدٌ',id:'Yang tampak adalah menyamakan kadar mad pada yang diidgham dan selainnya, baik kilmi maupun harfi; dalam an-Nasyr disebut sebagai mazhab jumhur, karena sebab yang mewajibkannya satu.',...ITH(59,'hlm. 58')}],
 contoh:[{ayat:'آلْآنَ وَقَدْ عَصَيْتَ قَبْلُ',hl:'آلْآنَ',surah:'QS. Yunus: 91',ket:'Lazim kilmi mukhaffaf: 6, sama dengan mutsaqqal.'}],
 mindmap:MM('Bait 95',['Mutsaqqal = mukhaffaf','6 harakat'],['Khilaf',['Abu Hatim: mutsaqqal lebih panjang','Sebagian: sebaliknya','Jumhur: sama']]),
 syaikh:SYM([{t:'Polemik klasik',k:'Abu Hatim as-Sijistani: mutsaqqal lebih panjang karena beban tasydid. Abul \'Izz al-Qalanisi (al-Kifayah): mukhaffaf lebih panjang. Pendapat mu\'tamad: keduanya sama, 6 harakat.',v:'Nama al-Qalanisi berasal dari transkrip. Dalam an-Nasyr (1/318), pendapat kebalikan itu dinisbahkan kepada "sebagian ulama" tanpa menyebut nama.'}])
});

B({n:96,judul:'Mad sebelum sukun di kata lain',
 s1:'وَمَا أَتَى قَبْلَ سُكُونٍ انْفَصَلْ',s2:'فَحَذْفُهُ حَتْمٌ إِذَا بِهِ اتَّصَلْ',
 terjemah:'Huruf mad yang datang sebelum sukun yang terpisah (di kata lain), membuangnya wajib bila disambung dengannya.',
 mufradat:[['سُكُونٍ انْفَصَلْ','sukun di kata berikut',''],['فَحَذْفُهُ حَتْمٌ','wajib dibuang','dari pengucapan'],['إِذَا بِهِ اتَّصَلْ','saat washal','']],
 syarah:'Bila huruf mad di **akhir kata** bertemu **sukun** di **awal kata berikutnya**, huruf mad itu **wajib dibuang** dari ucapan saat washal, untuk menghindari bertemunya dua sukun: ﴿قَالُوا اتَّخَذَ﴾ → "qālut-takhadza", ﴿فِي الْأَرْضِ﴾ → "fil-arḍ".',
 contoh:[{ayat:'وَقَالُوا اتَّخَذَ اللَّهُ وَلَدًا',hl:'وَقَالُوا اتَّخَذَ',surah:'QS. Al-Baqarah: 116',ket:'Wau mad dibuang saat washal.'}],
 mindmap:MM('Bait 96',['Mad + sukun di kata berikut'],['Washal','Huruf mad dibuang'],['Waqaf','Huruf mad kembali']),
 syaikh:SYM([{t:'Contoh',k:'أَفِي اللَّهِ شَكٌّ dibaca "afillāhi", dan حَاضِرِي الْمَسْجِدِ dibaca "ḥāḍiril-masjid".'}])
});

B({n:97,judul:'Pengecualian: ta\' al-Bazzi',
 s1:'إِلَّا الَّذِي تَلَاهُ تَاءٌ شُدِّدَتْ',s2:'لِأَحْمَدَ الْبَزِّيِّ فَإِنَّهُ ثَبَتْ',
 terjemah:'Kecuali (huruf mad) yang diikuti ta\' bertasydid bagi Ahmad al-Bazzi, maka ia tetap.',
 mufradat:[['تَاءٌ شُدِّدَتْ','ta\' bertasydid','ta\'-ta\' al-Bazzi'],['أَحْمَدَ الْبَزِّيِّ','perawi Ibnu Katsir','']],
 syarah:'**Al-Bazzi** (perawi Ibnu Katsir) mentasydidkan ta\' di awal fi\'il mudhari\' pada **31 tempat** (وَلَا تَّيَمَّمُوا، وَلَا تَّعَاوَنُوا، وَلَا تَّجَسَّسُوا). Bila sebelumnya ada huruf mad, huruf mad itu **tetap** dan dipanjangkan sebagai **mad lazim**.',
 nukilan:[{ar:'وَاللَّازِمُ الْمُدْغَمُ قِسْمَانِ أَيْضًا حَرْفِيٌّ … وَكَلِمِيٌّ نَحْوُ: «الضَّالِّينَ» … وَنَحْوُ: «وَلَا تَيَمَّمُوا»، «وَلَا تَعَاوَنُوا» عِنْدَ الْبَزِّيِّ وَابْنِ مُحَيْصِنٍ',id:'Lazim mudgham juga dua: harfi … dan kilmi seperti الضَّالِّينَ … dan seperti وَلَا تَّيَمَّمُوا, وَلَا تَّعَاوَنُوا menurut al-Bazzi dan Ibnu Muhaishin.',...ITH(59,'hlm. 58')}],
 contoh:[{ayat:'وَلَا تَيَمَّمُوا الْخَبِيثَ',hl:'وَلَا تَيَمَّمُوا',surah:'QS. Al-Baqarah: 267',ket:'Al-Bazzi: وَلَا تَّيَمَّمُوا, mad lazim pada alif لا.'}],
 mindmap:MM('Bait 97',['Pengecualian','Ta\'-ta\' al-Bazzi (31)'],['Hukum','Mad tetap: lazim'])
});

B({n:98,judul:'Alasan pengecualian',
 s1:'لِأَنَّ الِادْغَامَ عَلَى الْمَدِّ طَرَا',s2:'فَلَمْ يَكُنْ مِثْلَ الَّذِي تَقَرَّرَا',
 terjemah:'… karena idgham datang belakangan atas mad, maka ia tidak seperti (kaidah) yang telah ditetapkan.',
 mufradat:[['طَرَا','datang belakangan','asalnya طَرَأَ'],['تَقَرَّرَا','telah ditetapkan','kaidah bait 96']],
 syarah:'Ta\' yang ditasydid al-Bazzi berasal dari **idgham** dua ta\' (تَتَيَمَّمُوا → تَّيَمَّمُوا). Huruf mad sudah ada sebelum idgham itu terjadi, sehingga ia **tidak dibuang** sebagaimana kaidah umum, melainkan dipanjangkan.',
 contoh:[],
 mindmap:MM('Bait 98',['Ta\' al-Bazzi','Hasil idgham تَتَ'],['Maka','Mad tidak dibuang']),
 syaikh:SYM([{t:'Asal tasydid',k:'Tasydid ta\' itu berasal dari idgham ta\' asal (تَتَيَمَّمُوا), sehingga mad dibaca 6 harakat pada 31 tempat.'}])
});

B({n:99,judul:'Mad \'aridh lis-sukun',
 s1:'وَمَا تَلَاهُ سَاكِنٌ قَدْ عَرَضَا',s2:'لِلْوَقْفِ فَالتَّثْلِيثُ فِيهِ يُرْتَضَى',
 terjemah:'(Huruf mad) yang diikuti sukun \'aridh karena waqaf, maka tiga wajah padanya diterima,',
 mufradat:[['سَاكِنٌ قَدْ عَرَضَا','sukun \'aridh',''],['التَّثْلِيثُ','tiga wajah','2, 4, 6 harakat']],
 syarah:'**Mad \'aridh lis-sukun**: huruf mad sebelum huruf yang disukunkan karena waqaf: ﴿نَسْتَعِينُ﴾، ﴿الرَّحِيمِ﴾. Ada **tiga wajah**: qashr (2), tawassuth (4), thul (6).',
 nukilan:[{ar:'وَالصَّحِيحُ كَمَا فِي النَّشْرِ جَوَازُ كُلٍّ مِنَ الثَّلَاثَةِ لِلْجَمِيعِ لِعُمُومِ قَاعِدَةِ الِاعْتِدَادِ بِالْعَارِضِ وَعَدَمِهِ عَنِ الْجَمِيعِ',id:'Yang benar, sebagaimana dalam an-Nasyr, adalah bolehnya ketiga (wajah) bagi semua qurra\', karena kaidah memperhitungkan atau tidak memperhitungkan yang \'aridh berlaku umum bagi semuanya.',...ITH(60,'hlm. 59')}],
 contoh:[{ayat:'إِيَّاكَ نَعْبُدُ وَإِيَّاكَ نَسْتَعِينُ',hl:'نَسْتَعِينُ',surah:'QS. Al-Fatihah: 5',ket:'Waqaf: 2/4/6.'}],
 mindmap:MM('Bait 99',['\'Aridh','Sukun karena waqaf'],['Tiga wajah',['Qashr 2','Tawassuth 4','Thul 6']])
});

B({n:100,judul:'Tiga wajah bersama raum dan isymam',
 s1:'مَعَ السُّكُونِ الْمَحْضِ وَالْإِشْمَامِ',s2:'وَاقْصُرْ مَعَ الرَّوْمِ بِلَا مَلَامِ',
 terjemah:'… (tiga wajah itu) bersama sukun murni dan isymam; dan bacalah qashr bersama raum tanpa celaan.',
 mufradat:[['السُّكُونِ الْمَحْضِ','sukun murni',''],['الْإِشْمَامِ','isymam','bibir tanpa suara'],['مَعَ الرَّوْمِ','bersama raum','hanya qashr']],
 syarah:'Tiga wajah (2/4/6) berlaku bersama **sukun murni** dan **isymam**. Adapun **raum** hanya dengan **qashr** (2), karena raum mirip washal.',
 contoh:[],
 mindmap:MM('Bait 100',['Sukun murni','2/4/6'],['Isymam','2/4/6'],['Raum','Qashr saja']),
 syaikh:SYM([{t:'Jumlah wajah waqaf',k:'Kata **marfu\'/madhmum** (نَسْتَعِينُ): **7** wajah (3 sukun + 3 isymam + 1 raum). **Majrur/maksur** (الرَّحِيمِ): **4** wajah (3 sukun + 1 raum). **Manshub/maftuh** (الْعَالَمِينَ): **3** wajah (sukun saja).'}])
});

B({n:101,judul:'Hamzah di akhir: wajib mad',
 s1:'وَإِنْ تَرَ الْآخِرَ هَمْزًا كَـ«السَّمَا»',s2:'فَالْوَقْفُ مُطْلَقًا بِمَدٍّ حُتِمَا',
 terjemah:'Bila engkau melihat (huruf) terakhir berupa hamzah, seperti «as-samā\'», maka waqaf secara mutlak wajib dengan mad.',
 mufradat:[['الْآخِرَ هَمْزًا','akhir kata hamzah',''],['مُطْلَقًا','secara mutlak','termasuk dengan raum'],['حُتِمَا','diwajibkan','']],
 syarah:'Bila huruf mad diikuti **hamzah di akhir kata** (﴿السَّمَاءِ﴾، ﴿يَشَاءُ﴾), waqaf **wajib dengan mad**, karena itu mad **muttashil**. Qashr tidak boleh, **bahkan dengan raum**.\n\nBagi Hafsh: dengan sukun boleh 4, 5, atau 6; dengan raum mengikuti kadar muttashil (4 atau 5).',
 contoh:[{ayat:'وَالسَّمَاءَ بَنَيْنَاهَا',hl:'السَّمَاءَ',surah:'QS. Adz-Dzariyat: 47',ket:'Tidak boleh qashr saat waqaf.'}],
 mindmap:MM('Bait 101',['Akhir hamzah','Muttashil'],['Waqaf','Wajib mad, tak boleh qashr'],['Hafsh',['Sukun: 4/5/6','Raum: 4/5']]),
 syaikh:SYM([{t:'Raum pada hamzah',k:'Bila huruf akhirnya hamzah (السَّمَاءِ), raum dibaca dengan kadar muttashil saat washal (4 atau 5 harakat), tidak boleh qashr dua harakat.'}])
});

B({n:102,judul:'Idgham kabir Abu \'Amr',
 s1:'وَمَا تَلَاهُ مُدْغَمٌ لِابْنِ الْعَلَا',s2:'فَهْوَ كَعَارِضٍ فَثَلِّثْ مُسْجَلَا',
 terjemah:'(Huruf mad) yang diikuti huruf yang diidgham oleh Ibnul \'Ala\' (Abu \'Amr), maka ia seperti \'aridh; bacalah tiga wajah secara mutlak.',
 mufradat:[['ابْنِ الْعَلَا','Abu \'Amr bin al-\'Ala\'','imam qira\'at Bashrah'],['مُدْغَمٌ','idgham kabir',''],['مُسْجَلَا','secara mutlak','']],
 syarah:'Abu \'Amr (riwayat as-Susi) membaca **idgham kabir**: huruf berharakat diidghamkan ke huruf berharakat sesudahnya, seperti ﴿قَالَ لَهُمْ﴾ → قَالْ لَّهُمْ, ﴿الرَّحِيمِ مَالِكِ﴾ → الرَّحِيمْ مَّالِكِ. Sukun yang muncul **bersifat \'aridh**, sehingga mad sebelumnya mendapat **tiga wajah**.',
 nukilan:[{ar:'وَلَا فَرْقَ عِنْدَ الْجُمْهُورِ بَيْنَ سُكُونِ الْوَقْفِ وَسُكُونِ الْإِدْغَامِ عِنْدَ أَبِي عَمْرٍو خِلَافًا لِأَبِي شَامَةَ فِي تَعْيِينِهِ الْمَدَّ حَالَةَ الْإِدْغَامِ إِلْحَاقًا لَهُ بِاللَّازِمِ',id:'Menurut jumhur tidak ada perbedaan antara sukun waqaf dan sukun idgham Abu \'Amr, berbeda dengan Abu Syamah yang mewajibkan mad saat idgham karena menyamakannya dengan lazim.',...ITH(60,'hlm. 59')}],
 contoh:[{ayat:'قَالَ لَهُمْ نَبِيُّهُمْ',hl:'قَالَ لَهُمْ',surah:'QS. Al-Baqarah: 247',ket:'As-Susi: idgham; alif: 2/4/6.'}],
 mindmap:MM('Bait 102',['Idgham kabir Abu \'Amr'],['Status','Seperti \'aridh'],['Hukum','Tiga wajah'])
});

B({n:103,judul:'Idgham Hamzah dan al-Bazzi',
 s1:'وَمَا تَلَاهُ مُدْغَمُ الزَّيَّاتِ',s2:'وَمُدْغَمُ الْبَزِّيِّ مِنَ التَّاءَاتِ',
 terjemah:'Adapun yang diikuti huruf yang diidgham oleh az-Zayyat (Hamzah), dan yang diidgham al-Bazzi dari ta\'-ta\',',
 mufradat:[['الزَّيَّاتِ','Hamzah az-Zayyat','imam qira\'at Kufah'],['التَّاءَاتِ','ta\'-ta\' al-Bazzi','31 tempat']],
 syarah:'Idgham **Hamzah** (seperti ﴿وَالصَّافَّاتِ صَّفًّا﴾، ﴿فَالزَّاجِرَاتِ زَّجْرًا﴾) dan idgham **al-Bazzi** pada ta\'-ta\'. Hukumnya pada bait berikut.',
 contoh:[{ayat:'وَالصَّافَّاتِ صَفًّا',hl:'وَالصَّافَّاتِ صَفًّا',surah:'QS. Ash-Shaffat: 1',ket:'Hamzah: وَالصَّافَّاتْ صَّفًّا.'}],
 mindmap:MM('Bait 103',['Idgham Hamzah','وَالصَّافَّاتِ صَفًّا'],['Idgham al-Bazzi','Ta\'-ta\''])
});

B({n:104,judul:'Wajib mad pada idgham Hamzah dan al-Bazzi',
 s1:'يُمَدُّ حَتْمًا إِذْ مَعَ الْإِدْغَامِ',s2:'قَدْ مُنِعَا الرَّوْمُ مَعَ الْإِشْمَامِ',
 terjemah:'… dipanjangkan secara wajib, karena bersama idgham itu raum dan isymam terlarang.',
 mufradat:[['يُمَدُّ حَتْمًا','wajib dipanjangkan','lazim'],['مُنِعَا','keduanya terlarang','raum dan isymam']],
 syarah:'Mad sebelum idgham Hamzah dan al-Bazzi **wajib panjang** (lazim), karena pada idgham ini **tidak ada raum dan isymam**; sukunnya bukan \'aridh, tetapi lazim.',
 nukilan:[{ar:'وَالدَّلِيلُ عَلَى أَنَّ سُكُونَ إِدْغَامِ أَبِي عَمْرٍو عَارِضٌ إِجْرَاءُ أَحْكَامِ الْوَقْفِ عَلَيْهِ مِنَ الْإِسْكَانِ وَالرَّوْمِ وَالْإِشْمَامِ … بِخِلَافِ نَحْوِ: «وَالصَّافَّاتِ» لِحَمْزَةَ فَإِنَّهَا مُلْحَقَةٌ بِاللَّازِمِ',id:'Dalil bahwa sukun idgham Abu \'Amr adalah \'aridh: berlakunya hukum waqaf padanya berupa iskan, raum, dan isymam … berbeda dengan وَالصَّافَّاتِ bagi Hamzah, yang disamakan dengan lazim.',...ITH(60,'hlm. 59')}],
 contoh:[],
 mindmap:MM('Bait 104',['Idgham Hamzah & al-Bazzi','Mad lazim (wajib)'],['Sebab','Tak ada raum & isymam'])
});

B({n:105,judul:'Abu \'Amr memakai raum dan isymam',
 s1:'وَابْنُ الْعَلَا يَرَاهُمَا فَالْمُدْغَمُ',s2:'لَدَيْهِ كَالسَّاكِنِ وَقْفًا فَاعْلَمُوا',
 terjemah:'Sedangkan Ibnul \'Ala\' memandang (bolehnya) keduanya, maka huruf yang diidgham menurutnya seperti huruf yang disukunkan karena waqaf; ketahuilah.',
 mufradat:[['يَرَاهُمَا','memandang keduanya','raum dan isymam'],['كَالسَّاكِنِ وَقْفًا','seperti sukun waqaf','\'aridh']],
 syarah:'Pada idgham kabir **Abu \'Amr**, **raum dan isymam** dipakai (bait 186–188). Karena itu sukunnya **seperti sukun waqaf** (\'aridh), dan mad sebelumnya mendapat tiga wajah (bait 102).',
 contoh:[],
 mindmap:MM('Bait 105',['Abu \'Amr','Raum & isymam ada'],['Maka','Sukun \'aridh → tiga wajah'])
});

B({n:106,judul:'Mad sebelum sebab yang berubah',
 s1:'وَمَا أَتَى مِنْ قَبْلِ هَمْزٍ غُيِّرَا',s2:'أَوْ سَاكِنٍ كَذَاكَ فَامْدُدْ وَاقْصُرَا',
 terjemah:'(Huruf mad) yang terletak sebelum hamzah yang diubah, atau sebelum sukun yang demikian (diubah), maka panjangkan atau pendekkan.',
 mufradat:[['هَمْزٍ غُيِّرَا','hamzah yang diubah','tashil, ibdal, naql, hadzf'],['أَوْ سَاكِنٍ كَذَاكَ','atau sukun yang diubah',''],['فَامْدُدْ وَاقْصُرَا','boleh mad dan qashr','']],
 syarah:'Bila **sebab mad berubah** (hamzah ditashil atau dibuang, atau sukun menjadi berharakat), maka ada **dua wajah**: mad (memperhitungkan asal) dan qashr (memperhitungkan perubahan). Inilah kaidah **"sebab yang berubah"**.\n\nContoh bagi Hafsh: ﴿الم ۝ اللَّهُ﴾ (Ali \'Imran: 1–2): mim sukun berubah menjadi fathah saat washal, sehingga mim boleh 6 atau 2 harakat.',
 contoh:[{ayat:'الم ۝ اللَّهُ لَا إِلَهَ إِلَّا هُوَ',hl:'الم',surah:'QS. Ali \'Imran: 1–2',ket:'Washal: mim 6 atau 2 harakat.'}],
 mindmap:MM('Bait 106',['Sebab berubah',['Hamzah diubah','Sukun diubah']],['Hukum','Mad & qashr'],['Hafsh','الم اللَّهُ: 6/2'])
});

B({n:107,judul:'Mad fashl di antara dua hamzah',
 s1:'وَمَدُّ حَجْزٍ بَيْنَ هَمْزَيْنِ فُصِلْ',s2:'فَاقْصُرْ، وَبَعْضٌ عَدَّهُ مِمَّا اتَّصَلْ',
 terjemah:'Mad pemisah yang memisahkan dua hamzah, pendekkanlah; dan sebagian ulama menghitungnya sebagai (mad) muttashil.',
 mufradat:[['مَدُّ حَجْزٍ','mad pemisah','alif fashl'],['فَاقْصُرْ','pendekkan','2 harakat'],['مِمَّا اتَّصَلْ','termasuk muttashil','']],
 syarah:'Sebagian qurra\' (seperti Qalun, Abu \'Amr, Hisyam) memasukkan **alif pemisah** di antara dua hamzah: ﴿أَأَنْذَرْتَهُمْ﴾ → أَاأَنْذَرْتَهُمْ. Alif ini dibaca **qashr** (2 harakat); sebagian ulama menganggapnya **muttashil**.',
 contoh:[{ayat:'سَوَاءٌ عَلَيْهِمْ أَأَنْذَرْتَهُمْ',hl:'أَأَنْذَرْتَهُمْ',surah:'QS. Al-Baqarah: 6',ket:'Qalun dkk.: alif fashl. Hafsh: tanpa alif, dua hamzah muhaqqaqah.'}],
 mindmap:MM('Bait 107',['Alif fashl','Di antara dua hamzah'],['Hukum',['Qashr','Sebagian: muttashil']],['Hafsh','Tidak ada alif fashl'])
});

B({n:108,judul:'Mad thabi\'i',
 s1:'وَمَا خَلَا عَنْ سَبَبٍ مِمَّا ذُكِرْ',s2:'فَهْوَ طَبِيعِيٌّ لَدَيْهِمْ وَقُصِرْ',
 terjemah:'Yang bebas dari sebab-sebab yang telah disebut, ia (mad) thabi\'i menurut mereka, dan dipendekkan.',
 mufradat:[['خَلَا عَنْ سَبَبٍ','tanpa sebab','hamzah atau sukun'],['طَبِيعِيٌّ','alami',''],['وَقُصِرْ','dipendekkan','2 harakat']],
 syarah:'Huruf mad yang **tidak diikuti hamzah atau sukun** adalah **mad thabi\'i** (alami), dibaca **qashr** (2 harakat): ﴿قَالَ﴾، ﴿يَقُولُ﴾، ﴿قِيلَ﴾.',
 contoh:[{ayat:'نُوحِيهَا',hl:'نُوحِيهَا',surah:'QS. Hud: 49',ket:'Tiga mad thabi\'i.'}],
 mindmap:MM('Bait 108',['Tanpa sebab'],['Mad thabi\'i','2 harakat'])
});

BAB({id:'lin',title:'Huruf Lin',ar:'حَرْفَا اللِّينِ',from:109,to:114,
 mindmap:MM('Huruf lin',['Wau & ya\' sukun sesudah fathah'],['Tidak dipanjangkan','Kecuali sebelum sukun'],['\'Aridh','2/4/6'],['Lazim',['عَيْن (Maryam, Asy-Syura): 4/6','Ibnu Katsir: هَاتَيْنِّ، اللَّذَيْنِّ']],['Lazim di kata lain','Wau: dhammah; ya\': kasrah'])});

B({n:109,judul:'Definisi huruf lin',
 s1:'وَالْوَاوُ وَالْيَاءُ إِذَا مَا سَكَنَا',s2:'مِنْ بَعْدِ فَتْحَةٍ كَـ«قَوْلِ غَيْرِنَا»',
 terjemah:'Wau dan ya\' bila keduanya sukun sesudah fathah, seperti (pada) «qauli ghairinā»,',
 mufradat:[['سَكَنَا','keduanya sukun',''],['مِنْ بَعْدِ فَتْحَةٍ','sesudah fathah',''],['قَوْلِ غَيْرِنَا','ucapan selain kami','contoh: wau pada قَوْل, ya\' pada غَيْر']],
 syarah:'**Huruf lin** adalah **wau** dan **ya\'** yang **sukun sesudah fathah**: wau pada قَوْل dan ya\' pada غَيْر, juga ﴿خَوْفٍ﴾، ﴿الْبَيْتِ﴾.',
 contoh:[{ayat:'وَآمَنَهُمْ مِنْ خَوْفٍ',hl:'خَوْفٍ',surah:'QS. Quraisy: 4',ket:'Wau lin.'}],
 mindmap:MM('Bait 109',['Huruf lin',['و sukun sesudah fathah','ي sukun sesudah fathah']])
});

B({n:110,judul:'Lin dipanjangkan hanya sebelum sukun',
 s1:'يُسَمَّيَانِ حَرْفَيِ اللِّينِ وَلَا',s2:'تُمَدُّ إِلَّا مَعَ سُكُونٍ وُصِلَا',
 terjemah:'Keduanya dinamai dua huruf lin; dan (huruf lin) tidak dipanjangkan kecuali bila bersambung dengan sukun.',
 mufradat:[['حَرْفَيِ اللِّينِ','dua huruf lin',''],['مَعَ سُكُونٍ وُصِلَا','bersama sukun yang menyambung','sesudahnya']],
 syarah:'Huruf lin **tidak dipanjangkan** saat washal biasa; ia hanya dipanjangkan bila **diikuti sukun**: \'aridh (waqaf) atau lazim.\n\nBagi Hafsh, huruf lin sebelum hamzah (شَيْءٍ، سَوْءَ) tidak dipanjangkan; memanjangkannya adalah riwayat Warsy jalur al-Azraq.',
 contoh:[],
 mindmap:MM('Bait 110',['Lin','Tidak dipanjangkan'],['Kecuali','Sebelum sukun'])
});

B({n:111,judul:'Lin sebelum sukun \'aridh',
 s1:'وَثَلِّثَا مَعْ عَارِضٍ لِلْوَقْفِ',s2:'وَمُدْغَمٍ لِابْنِ الْعَلَاءِ تُلْفِي',
 terjemah:'Bacalah tiga wajah bersama (sukun) \'aridh karena waqaf, dan (bersama) idgham Ibnul \'Ala\' yang engkau dapati.',
 mufradat:[['ثَلِّثَا','bacalah tiga wajah','2, 4, 6'],['عَارِضٍ لِلْوَقْفِ','\'aridh karena waqaf',''],['تُلْفِي','engkau dapati','']],
 syarah:'Huruf lin sebelum **sukun \'aridh** (﴿خَوْفٍ﴾، ﴿الْبَيْتِ﴾ saat waqaf) dan sebelum **idgham kabir Abu \'Amr** (﴿كَيْفَ فَعَلَ﴾ → كَيْفْ فَّعَلَ) mendapat **tiga wajah**: 2, 4, 6.',
 dhabth:[{l:'وَمُدْغَمٍ لِابْنِ الْعَلَاءِ تُلْفِي',k:'Naskah **م**: «وَمُدْغَمٍ لِابْنِ الْعَلَا إِنْ تُلْفِي». Muhaqqiq: maknanya sama.',s:SW(16)}],
 contoh:[{ayat:'فَلْيَعْبُدُوا رَبَّ هَذَا الْبَيْتِ',hl:'الْبَيْتِ',surah:'QS. Quraisy: 3',ket:'Waqaf: 2/4/6.'}],
 mindmap:MM('Bait 111',['Lin + \'aridh','2/4/6'],['Lin + idgham Abu \'Amr','2/4/6'])
});

B({n:112,judul:'Lin sebelum sukun lazim',
 s1:'وَامْدُدْ وَوَسِّطْ مَعْ لَازِمٍ كَـ«عَيْنْ»',s2:'مَعًا، وَلِلْمَكِّي «هَاتَيْنِّ» «اللَّذَيْنِّ»',
 terjemah:'Panjangkan atau sedangkan (lin) bersama sukun lazim, seperti «\'ain» di kedua (tempatnya); dan bagi al-Makki (Ibnu Katsir) pada «hātainni» dan «alladzainni».',
 mufradat:[['امْدُدْ وَوَسِّطْ','thul dan tawassuth','6 dan 4'],['عَيْنْ مَعًا','\'ain di dua tempat','Maryam: 1; Asy-Syura: 2'],['لِلْمَكِّي','bagi Ibnu Katsir',''],['هَاتَيْنِّ، اللَّذَيْنِّ','dengan nun bertasydid','Al-Qashash: 27; Fushshilat: 29']],
 syarah:'Huruf lin sebelum **sukun lazim**:\n• **\'ain** pada ﴿كهيعص﴾ dan ﴿حم ۝ عسق﴾: **thul (6)** atau **tawassuth (4)**. Bagi Hafsh, thul lebih utama.\n• Bagi **Ibnu Katsir**: ﴿إِحْدَى ابْنَتَيَّ هَاتَيْنِّ﴾ (Al-Qashash: 27) dan ﴿أَرِنَا اللَّذَيْنِّ﴾ (Fushshilat: 29), dengan nun bertasydid, sehingga ya\' lin sebelumnya bertemu sukun lazim.',
 dhabth:[{l:'مَعْ لَازِمٍ',k:'Naskah **ظ**: «مَعْ عَارِضٍ». Muhaqqiq: yang benar «لَازِمٍ» (naskah م), karena sukun nun pada \'ain lazim, baik washal maupun waqaf.',s:SW(17)},
  {l:'«اللَّذَيْنِّ»',k:'Kedua naskah menulis «اللَّتَيْنِ», dan itu kekeliruan karena kata itu tidak ada dalam Al-Qur\'an. Yang benar «اللَّذَيْنِ» (merujuk at-Taysir hlm. 95 dan an-Nasyr 2/248).',s:SW(18)}],
 nukilan:[{ar:'إِذَا وُقِفَ عَلَى الْمُشَدَّدِ الْمُتَطَرِّفِ وَكَانَ قَبْلَهُ أَحَدُ حُرُوفِ الْمَدِّ، أَوِ اللِّينِ نَحْوِ (دَوَابِّ) … (وَاللَّذَيْنِّ، وَهَاتَيْنِّ) وُقِفَ بِالتَّشْدِيدِ كَمَا يُوصَلُ',id:'Bila waqaf pada huruf bertasydid di akhir kata yang didahului huruf mad atau lin, seperti دَوَابِّ … اللَّذَيْنِّ dan هَاتَيْنِّ, waqafnya dengan tasydid sebagaimana saat washal.',...NS(625,'2/127')}],
 contoh:[{ayat:'كهيعص',hl:'كهيعص',surah:'QS. Maryam: 1',ket:'\'Ain: 4 atau 6.'}],
 mindmap:MM('Bait 112',['Lin + lazim',['عَيْن: 4/6']],['Ibnu Katsir',['هَاتَيْنِّ','اللَّذَيْنِّ']]),
 syaikh:SYM([{t:'\'Ain fawatih',k:'Bacaan \'ain pada Maryam dan Asy-Syura bagi Hafsh: 6 atau 4 harakat (lihat juga Tuhfah: «وَعَيْنُ ذُو وَجْهَيْنِ وَالطُّولُ أَخَصّ»).'}])
});

B({n:113,judul:'Tahrir an-Nasyr',
 s1:'وَ«النَّشْرُ» سَوَّى بَيْنَ عَارِضٍ وَمَا',s2:'لِابْنِ الْعَلَا وَبَيْنَ مَا قَدْ لَزِمَا',
 terjemah:'An-Nasyr menyamakan antara (lin sebelum sukun) \'aridh dan (sebelum idgham) Ibnul \'Ala\', dan antara yang lazim.',
 mufradat:[['«النَّشْرُ»','kitab an-Nasyr','Ibnul Jazari'],['سَوَّى','menyamakan','dalam jumlah wajah']],
 syarah:'Dalam **an-Nasyr**, Ibnul Jazari **menyamakan** huruf lin sebelum sukun **\'aridh**, sebelum **idgham Abu \'Amr**, dan sebelum sukun **lazim**: ketiganya mendapat **tiga wajah** (2, 4, 6). Maka menurut thariq an-Nasyr, \'ain pada Maryam dan Asy-Syura juga boleh qashr, sedangkan thariq asy-Syathibiyyah hanya 4 dan 6.',
 dhabth:[{l:'(bait ini)',k:'Tidak terdapat dalam naskah **م**.',s:SW(19)}],
 contoh:[],
 mindmap:MM('Bait 113',['An-Nasyr',['\'Aridh','Idgham Abu \'Amr','Lazim']],['Hukum','Tiga wajah semuanya'],['Asy-Syathibiyyah','\'Ain: 4/6'])
});

B({n:114,judul:'Lin sebelum sukun di kata lain',
 s1:'وَقَبْلَ لَازِمٍ أَتَى مُنْفَصِلَا',s2:'فَالْوَاوَ ضُمَّ، وَاكْسِرِ الْيَا مُوصِلَا',
 terjemah:'Sebelum (sukun) lazim yang datang terpisah (di kata lain): wau berilah dhammah, dan ya\' berilah kasrah, saat menyambung.',
 mufradat:[['مُنْفَصِلَا','terpisah','di awal kata berikut'],['ضُمَّ','dhammahkan',''],['اكْسِرْ','kasrahkan',''],['مُوصِلَا','saat washal','']],
 syarah:'Bila huruf lin di akhir kata bertemu **sukun di awal kata berikutnya**, huruf lin **tidak dipanjangkan** dan tidak dibuang, melainkan **diberi harakat** saat washal:\n• **Wau** diberi **dhammah**: ﴿اشْتَرَوُا الضَّلَالَةَ﴾، ﴿وَلَا تَنْسَوُا الْفَضْلَ﴾.\n• **Ya\'** diberi **kasrah**: ﴿طَرَفَيِ النَّهَارِ﴾.',
 contoh:[{ayat:'أُولَئِكَ الَّذِينَ اشْتَرَوُا الضَّلَالَةَ بِالْهُدَى',hl:'اشْتَرَوُا',surah:'QS. Al-Baqarah: 16',ket:'Wau lin diberi dhammah.'},{ayat:'وَأَقِمِ الصَّلَاةَ طَرَفَيِ النَّهَارِ',hl:'طَرَفَيِ',surah:'QS. Hud: 114',ket:'Ya\' lin diberi kasrah.'}],
 mindmap:MM('Bait 114',['Lin + sukun di kata lain'],['Wau','Dhammah: اشْتَرَوُا'],['Ya\'','Kasrah: طَرَفَيِ'])
});

BAB({id:'nun',title:'Nun Sukun & Tanwin',ar:'أَحْكَامُ النُّونِ السَّاكِنَةِ وَالتَّنْوِينِ',from:115,to:123,
 mindmap:MM('Nun & tanwin',['Idgham',['يَرْمُلُونَ','ل ر: tanpa ghunnah','يَنْمُو: dengan ghunnah','Satu kata: izhar']],['Izhar','6 huruf halq'],['Qalb','ب → mim mukhfah'],['Ikhfa\'','Huruf lainnya'],['Nun & mim bertasydid','Ghunnah jelas'])});

B({n:115,judul:'Empat hukum',
 s1:'أَرْبَعَةٌ أَحْكَامُهُمْ لِلنُّونِ',s2:'سَاكِنَةً رَسْمًا وَلِلتَّنْوِينِ',
 terjemah:'Empat hukum mereka bagi nun yang sukun (dan tertulis), dan bagi tanwin:',
 mufradat:[['سَاكِنَةً رَسْمًا','sukun dan tertulis','nun ditulis; tanwin tidak'],['لِلتَّنْوِينِ','bagi tanwin','']],
 syarah:'Hukum **nun sukun** (yang tertulis) dan **tanwin** (yang tidak tertulis) ada **empat**: idgham, izhar, qalb, ikhfa\'. Kata **رَسْمًا** mengisyaratkan perbedaan keduanya: nun sukun ada dalam tulisan, tanwin tidak.',
 contoh:[],
 mindmap:MM('Bait 115',['Nun sukun','Tertulis'],['Tanwin','Tidak tertulis'],['4 hukum',['Idgham','Izhar','Qalb','Ikhfa\'']])
});

B({n:116,judul:'Idgham pada يَرْمُلُونَ',
 s1:'الِادْغَامُ فِي أَحْرُفِ «يَرْمُلُونَ»',s2:'لَا مِثْلُ «بُنْيَانٍ» وَلَا «يَنْوُونَ»',
 terjemah:'Idgham pada huruf-huruf «yarmulūn», tidak seperti «bunyān» dan tidak (pula) «yanwūn».',
 mufradat:[['يَرْمُلُونَ','mereka berlari kecil','ي ر م ل و ن'],['بُنْيَانٍ','bangunan','satu kata: izhar'],['يَنْوُونَ','mereka berniat','contoh satu kata']],
 syarah:'**Idgham** pada enam huruf **يَرْمُلُونَ**. Namun bila nun dan huruf idgham berada **dalam satu kata**, wajib **izhar** (izhar muthlaq): ﴿بُنْيَانٌ﴾, juga ﴿الدُّنْيَا﴾، ﴿صِنْوَانٌ﴾، ﴿قِنْوَانٌ﴾.',
 contoh:[{ayat:'كَأَنَّهُمْ بُنْيَانٌ مَرْصُوصٌ',hl:'بُنْيَانٌ',surah:'QS. Ash-Shaff: 4',ket:'Satu kata: izhar muthlaq.'}],
 mindmap:MM('Bait 116',['Idgham','يَرْمُلُونَ'],['Kecuali satu kata',['بُنْيَان','دُنْيَا، صِنْوَان، قِنْوَان']]),
 syaikh:SYM([{t:'Yarmulūn dan izhar muthlaq',k:'Lafazh **يَرْمُلُونَ** dibaca dengan dhammah mim (bukan yarmalūn), bermakna berlari kecil. Izhar muthlaq hanya ada pada empat kata dalam Al-Qur\'an: دُنْيَا، بُنْيَان، صِنْوَان، قِنْوَان; dinamai muthlaq karena tidak terikat dengan halqi atau syafawi.'}])
});

B({n:117,judul:'Lam dan ra\': tanpa ghunnah',
 s1:'وَتَرَكُوا الْغُنَّةَ مَعْ لَامٍ وَرَا',s2:'وَمَنْ يُبَقِّ مَعَهُمَا مَا اشْتَهَرَا',
 terjemah:'Mereka meninggalkan ghunnah bersama lam dan ra\'; dan yang menyisakan (ghunnah) bersama keduanya tidaklah masyhur.',
 mufradat:[['تَرَكُوا الْغُنَّةَ','meninggalkan ghunnah',''],['مَنْ يُبَقِّ','yang menyisakan',''],['مَا اشْتَهَرَا','tidak masyhur','']],
 syarah:'Idgham pada **lam dan ra\'** **tanpa ghunnah** (masyhur). Wajah **dengan ghunnah** diriwayatkan dari jalur lain, tetapi **tidak masyhur**.\n\nBagi Hafsh thariq asy-Syathibiyyah: tanpa ghunnah. Wajah ghunnah ada dari sebagian jalur ath-Thayyibah.',
 contoh:[{ayat:'وَلَكِنْ لَا يَشْعُرُونَ',hl:'وَلَكِنْ لَا',surah:'QS. Al-Baqarah: 12',ket:'Idgham tanpa ghunnah.'}],
 mindmap:MM('Bait 117',['ل ر','Idgham tanpa ghunnah'],['Dengan ghunnah','Tidak masyhur (ath-Thayyibah)']),
 syaikh:SYM([{t:'"Ghunnah" pada lam dan ra\'',k:'Jalur ath-Thayyibah meriwayatkan ghunnah pada lam dan ra\' bagi Hafsh dan lainnya. Menurut Syaikh, makna "ghunnah" di sini bukan dengung hidung, tetapi penekanan tasydid dalam pengucapan.'}])
});

B({n:118,judul:'Ghunnah pada يَنْمُو; izhar halqi',
 s1:'لَكِنْ مَعَ أَحْرُفِ «يَنْمُو» نُبْقِي',s2:'وَأَظْهِرَنْ عِنْدَ حُرُوفِ الْحَلْقِ',
 terjemah:'Akan tetapi bersama huruf-huruf «yanmū» kita sisakan (ghunnah); dan izharkanlah di sisi huruf-huruf halq,',
 mufradat:[['يَنْمُو','ي ن م و','idgham bighunnah'],['نُبْقِي','kita sisakan','ghunnah'],['حُرُوفِ الْحَلْقِ','huruf tenggorokan','']],
 syarah:'Idgham **dengan ghunnah** pada empat huruf **يَنْمُو** (ي ن م و). Lalu **izhar** pada **huruf halq**, dirinci di bait berikut.',
 dhabth:[{l:'وَأَظْهِرَنْ عِنْدَ حُرُوفِ الْحَلْقِ',k:'Naskah **م**: «وَيُظْهَرَانِ عِنْدَ حَرْفِ الْحَلْقِ».',s:SW(21)}],
 contoh:[{ayat:'مَنْ يَقُولُ',hl:'مَنْ يَقُولُ',surah:'QS. Al-Baqarah: 8',ket:'Idgham bighunnah.'}],
 mindmap:MM('Bait 118',['Idgham bighunnah','يَنْمُو'],['Izhar','Huruf halq → bait 119'])
});

B({n:119,judul:'Enam huruf halq',
 s1:'وَتِلْكَ سِتَّةٌ تَرَاهَا أَوَّلَا',s2:'«أَلَا هُدًى عَالٍ حَلَا غَادٍ خَلَا»',
 terjemah:'Ia ada enam, engkau lihat (huruf-hurufnya) di awal (kata-kata): «alā hudan \'ālin ḥalā ghādin khalā».',
 mufradat:[['أَوَّلَا','di awal kata','huruf pertama tiap kata'],['أَلَا هُدًى …','kalimat penghimpun','ء ه ع ح غ خ']],
 syarah:'Enam huruf halq terhimpun pada **huruf pertama** kata-kata: **أَ**لَا **هُ**دًى **عَ**الٍ **حَ**لَا **غَ**ادٍ **خَ**لَا → **ء ه ع ح غ خ**.',
 contoh:[{ayat:'مِنْ عِلْمٍ',hl:'مِنْ عِلْمٍ',surah:'(mis. QS. An-Nisa\': 157)',ket:'Izhar halqi.'}],
 mindmap:MM('Bait 119',['6 huruf halq',['ء','ه','ع','ح','غ','خ']],['Penghimpun','أَلَا هُدًى عَالٍ حَلَا غَادٍ خَلَا']),
 syaikh:SYM([{t:'Ragam bait penghimpun',k:'Ibnu al-Qashih (Siraj al-Qari\'): «أَخِي هَاكَ عِلْمًا حَازَهُ غَيْرُ خَاسِرِ»; asy-Syathibi: «أَلَا هَاجَ حُكْمٌ عَمَّ خَالِيهِ غُفَّلَا»; al-Jamzuri: «هَمْزٌ فَهَاءٌ ثُمَّ عَيْنٌ حَاءُ …»; dan bait pengajaran «إِنْ غَابَ عَنِّي حَبِيبِي هَمَّنِي خَبَرُهُ».'}])
});

B({n:120,judul:'Qalb',
 s1:'وَاقْلِبْهُمَا مِنْ قَبْلِ بَاءٍ مِيمَا',s2:'وَأَخْفِ بِالْغُنَّةِ تِلْكَ الْمِيمَا',
 terjemah:'Ubahlah keduanya menjadi mim sebelum ba\', dan samarkan mim itu dengan ghunnah.',
 mufradat:[['اقْلِبْهُمَا','ubahlah keduanya','nun sukun dan tanwin'],['أَخْفِ','samarkan','ikhfa\'']],
 syarah:'**Qalb**: nun sukun dan tanwin sebelum **ba\'** diubah menjadi **mim**, lalu mim itu **diikhfa\'kan** dengan ghunnah: ﴿مِنْ بَعْدِ﴾، ﴿سَمِيعٌ بَصِيرٌ﴾. Penazham tegas menyebut **«وَأَخْفِ … تِلْكَ الْمِيمَا»**: mim hasil qalb bukan mim izhar.',
 contoh:[{ayat:'أَنْ بُورِكَ مَنْ فِي النَّارِ',hl:'أَنْ بُورِكَ',surah:'QS. An-Naml: 8',ket:'Qalb.'}],
 mindmap:MM('Bait 120',['Qalb',['Nun/tanwin → mim','Sebelum ba\'']],['Lalu','Ikhfa\' + ghunnah']),
 syaikh:SYM([{t:'Posisi bibir pada qalb',k:'Pada qalb, nun berubah menjadi mim dengan ghunnah dan **menyisakan celah tipis** pada bibir (furjah). Merapatkan bibir sepenuhnya dinilai menghilangkan esensi ikhfa\' pada mim qalb.',v:'Pilihan furjah atau ithbaq adalah khilaf ulama kontemporer; yang disepakati, bibir tidak ditekan keras.'}])
});

B({n:121,judul:'Ikhfa\' pada huruf lainnya',
 s1:'وَعِنْدَ بَاقِي أَحْرُفِ الْهِجَاءِ قَدْ',s2:'أَخْفَوْهُمَا بِغُنَّةٍ كَمَا وَرَدْ',
 terjemah:'Di sisi huruf-huruf hijaiyyah selebihnya, mereka menyamarkan keduanya dengan ghunnah, sebagaimana telah diriwayatkan.',
 mufradat:[['بَاقِي أَحْرُفِ الْهِجَاءِ','huruf selebihnya','15 huruf'],['أَخْفَوْهُمَا','mereka menyamarkan keduanya','']],
 syarah:'Pada **15 huruf** selebihnya: **ikhfa\'** dengan ghunnah: ﴿مِنْ قَبْلُ﴾، ﴿أَنْتُمْ﴾، ﴿رِيحًا صَرْصَرًا﴾.',
 contoh:[{ayat:'كُنْتُمْ خَيْرَ أُمَّةٍ',hl:'كُنْتُمْ',surah:'QS. Ali \'Imran: 110',ket:'Ikhfa\'.'}],
 mindmap:MM('Bait 121',['Ikhfa\'','15 huruf'],['+ ghunnah'])
});

B({n:122,judul:'Ghunnah nun dan mim bertasydid',
 s1:'وَأَظْهِرِ الْغُنَّةَ بِالتَّبْيِينِ',s2:'مِنْ كُلِّ مِيمٍ شُدِّدَتْ أَوْ نُونِ',
 terjemah:'Tampakkanlah ghunnah dengan jelas pada setiap mim atau nun yang bertasydid,',
 mufradat:[['بِالتَّبْيِينِ','dengan jelas',''],['شُدِّدَتْ','bertasydid','']],
 syarah:'**Ghunnah** wajib **ditampakkan dengan jelas** pada setiap **nun dan mim bertasydid**, kadar dua harakat.',
 dhabth:[{l:'(bait 122–123)',k:'Dalam naskah **ظ**, dua bait ini terletak di akhir bab mim sukun, dan di antara keduanya ada satu bait yang tidak dapat dipahami dan tidak berkaitan dengan bab.',s:SW(22)}],
 nukilan:[{ar:'فَهِيَ صِفَةٌ ثَابِتَةٌ فِيهِمَا مُطْلَقًا، إِلَّا أَنَّهَا فِي الْمُشَدَّدِ أَكْمَلُ مِنْهَا فِي الْمُدْغَمِ، وَفِي الْمُدْغَمِ أَكْمَلُ مِنْهَا فِي الْمُخْفَى، وَفِي الْمُخْفَى أَكْمَلُ مِنْهَا فِي السَّاكِنِ الْمُظْهَرِ',id:'Ghunnah adalah sifat yang tetap pada nun dan mim secara mutlak, hanya saja pada yang bertasydid lebih sempurna daripada yang diidgham, pada yang diidgham lebih sempurna daripada yang diikhfa\'kan, dan pada yang diikhfa\'kan lebih sempurna daripada yang sukun dan diizharkan.',...K('Al-Wajiz fi \'Ilm at-Tajwid — Mahmud Sibawaih al-Badawi',5464,14,'hlm. 14')}],
 contoh:[{ayat:'إِنَّ الْإِنْسَانَ لَفِي خُسْرٍ',hl:'إِنَّ',surah:'QS. Al-\'Ashr: 2',ket:'Nun bertasydid.'}],
 mindmap:MM('Bait 122',['Nun & mim bertasydid','Ghunnah jelas'],['Martabat',['Musyaddad','Mudgham','Mukhfa','Muzhhar']]),
 syaikh:SYM([{t:'Hakikat dan martabat ghunnah',k:'Ghunnah adalah «صَوْتٌ لَذِيذٌ مُرَكَّبٌ فِي جِسْمِ النُّونِ وَالْمِيمِ». Martabatnya dari yang terkuat: musyaddad (إِنَّ، ثَمَّ), mudgham (مِنْ مَسَدٍ), mukhfa (أَنْتُمْ), muzhhar (أَنْعَمْتَ).'}])
});

B({n:123,judul:'Contoh nun dan mim bertasydid',
 s1:'كَقَوْلِهِمْ: هَمٌّ، وَغَمٌّ، ثَمَّ، ثُمّْ',s2:'لَكِنَّ، إِنَّهُنَّ، عَنْهُنَّ، فَتَمّْ',
 terjemah:'Seperti ucapan mereka: hammun, ghammun, tsamma, tsumma, lākinna, innahunna, \'anhunna; maka sempurnalah (bab ini).',
 mufradat:[['هَمٌّ، غَمٌّ','sedih, duka','contoh dari bahasa'],['ثَمَّ، ثُمَّ','di sana, kemudian',''],['فَتَمّْ','maka selesai','']],
 syarah:'Contoh mim bertasydid: **هَمّ، غَمّ، ثَمَّ، ثُمَّ**. Contoh nun bertasydid: **لَكِنَّ، إِنَّهُنَّ، عَنْهُنَّ**.',
 contoh:[{ayat:'ثُمَّ إِنَّهُمْ',hl:'ثُمَّ إِنَّهُمْ',surah:'(mis. QS. Al-Muthaffifin: 16)',ket:'Mim dan nun bertasydid.'}],
 mindmap:MM('Bait 123',['Mim bertasydid',['هَمّ','ثَمَّ','ثُمَّ']],['Nun bertasydid',['لَكِنَّ','إِنَّهُنَّ','عَنْهُنَّ']])
});

BAB({id:'idghamnun',title:'Idgham (Tambahan)',ar:'الْإِدْغَامُ',from:124,to:129,
 mindmap:MM('Idgham tambahan',['Fawatih',['يس وَالْقُرْآنِ','ن وَالْقَلَمِ','طسم']],['Nun + ر/ل','Tak ada dalam satu kata'],['Satu kata',['أَنْمَار، يَنْمُو: izhar','انْمَحَى، هَنْمَرِش: dua wajah']],['Wajib idgham','آمَنَّا، مِنِّي، عَنِّي'])});

B({n:124,judul:'Nun pada يس dan ن',
 s1:'وَالنُّونُ مِنْ «يس» فَاعْلَمْ مُدْغَمُ',s2:'فِي الْوَاوِ بِالْخُلْفِ وَ«ن وَالْقَلَمِ»',
 terjemah:'Nun pada «Yāsīn» — ketahuilah — diidghamkan ke wau dengan khilaf, demikian pula «Nūn wal-qalam».',
 mufradat:[['يس','Yasin: 1–2','nun sin sebelum wau'],['بِالْخُلْفِ','dengan khilaf','antar qurra\''],['ن وَالْقَلَمِ','Al-Qalam: 1','']],
 syarah:'Nun pada akhir ejaan **«سِينْ»** dalam ﴿يس ۝ وَالْقُرْآنِ﴾ dan **«نُونْ»** dalam ﴿ن ۚ وَالْقَلَمِ﴾ bertemu wau. Para qurra\' **berbeda**: sebagian mengidghamkan, sebagian mengizharkan.\n\nBagi **Hafsh** thariq asy-Syathibiyyah: **izhar** pada keduanya.',
 dhabth:[{l:'(bab Idgham, bait 124–129)',k:'Bab ini hanya terdapat dalam naskah **ظ**.',s:SW(20)}],
 nukilan:[{ar:'وَالنُّونُ مِنْ (طسم) وَ{يس وَالْقُرْآنِ} وَ{ن وَالْقَلَمِ} فِي مَذْهَبِ مَنْ أَدْغَمَهُ فِي الْمِيمِ وَالْوَاوِ',id:'… dan nun pada طسم, يس وَالْقُرْآنِ, dan ن وَالْقَلَمِ menurut mazhab yang mengidghamkannya ke mim dan wau.',...K('At-Tahdid fil Itqan wat-Tajwid — Abu \'Amr ad-Dani',26458,57,'hlm. 124')}],
 contoh:[{ayat:'يس ۝ وَالْقُرْآنِ الْحَكِيمِ',hl:'يس',surah:'QS. Yasin: 1–2',ket:'Hafsh: izhar.'}],
 mindmap:MM('Bait 124',['يس وَالْقُرْآنِ','ن وَالْقَلَمِ'],['Khilaf',['Idgham','Izhar']],['Hafsh','Izhar'])
});

B({n:125,judul:'Nun pada طسم',
 s1:'كَذَاكَ مِنْ «طسم» عِنْدَ الْمِيمِ',s2:'فِي السُّورَتَيْنِ فَاسْتَفِدْ تَعْلِيمِي',
 terjemah:'Demikian pula (nun) pada «Ṭā Sīn Mīm» di sisi mim, di dua surah; ambillah faedah dari pengajaranku.',
 mufradat:[['طسم','Asy-Syu\'ara\' & Al-Qashash','nun sin sebelum mim'],['السُّورَتَيْنِ','dua surah','']],
 syarah:'Nun pada **«سِينْ»** dalam ﴿طسم﴾ (Asy-Syu\'ara\': 1 dan Al-Qashash: 1) bertemu mim. Jumhur, termasuk **Hafsh**, mengidghamkannya; **Hamzah** dan Abu Ja\'far mengizharkannya.',
 contoh:[{ayat:'طسم',hl:'طسم',surah:'QS. Asy-Syu\'ara\': 1',ket:'Hafsh: idgham (ṭā sīmmīm).'}],
 mindmap:MM('Bait 125',['طسم','Nun sin + mim'],['Hafsh','Idgham'],['Hamzah, Abu Ja\'far','Izhar'])
});

B({n:126,judul:'Nun sebelum ra\' atau lam dalam satu kata',
 s1:'وَلَيْسَ بَعْدَ النُّونِ رَاءٌ وَلَا لَامْ',s2:'بِكِلْمَةٍ، وَلَا يَجُوزُ الِادْغَامْ',
 terjemah:'Tidak ada ra\' atau lam sesudah nun (sukun) dalam satu kata; dan idgham tidak boleh …',
 mufradat:[['بِكِلْمَةٍ','dalam satu kata',''],['لَا يَجُوزُ الِادْغَامْ','idgham tidak boleh','bersambung ke bait 127']],
 syarah:'Dalam Al-Qur\'an **tidak ada** nun sukun yang diikuti **ra\'** atau **lam** dalam **satu kata**.',
 contoh:[],
 mindmap:MM('Bait 126',['Nun + ر/ل satu kata','Tidak ada dalam Al-Qur\'an'])
});

B({n:127,judul:'Seandainya ada: izhar',
 s1:'لَوْ وَقَعَا كَالْوَاوِ وَالْيَا حَتْمَا',s2:'كَذَا بِـ«أَنْمَارٍ» وَ«يَنْمُو» «زُنْمَا»',
 terjemah:'… seandainya keduanya terjadi, sebagaimana (pada) wau dan ya\' (dalam satu kata), secara pasti; demikian pula pada «anmār», «yanmū», «zunmā».',
 mufradat:[['لَوْ وَقَعَا','seandainya terjadi',''],['أَنْمَارٍ','nama kabilah','nun + mim dalam satu kata'],['يَنْمُو','tumbuh',''],['زُنْمَا','bentuk dari زَنَمَة','']],
 syarah:'Seandainya nun sukun bertemu ra\' atau lam dalam satu kata, **idgham tidak boleh**, sebagaimana pada wau dan ya\' (﴿صِنْوَانٌ﴾، ﴿الدُّنْيَا﴾). Demikian pula nun sukun sebelum **mim** dalam satu kata (contoh dari bahasa Arab: أَنْمَار، يَنْمُو، زُنْم): **izhar**, agar tidak tercampur dengan kata mudha\'af.',
 contoh:[],
 mindmap:MM('Bait 127',['Satu kata','Izhar'],['Contoh bahasa',['أَنْمَار','يَنْمُو','زُنْم']])
});

B({n:128,judul:'Dua wajah pada انْمَحَى dan semisalnya',
 s1:'وَنَحْوِهَا، وَفِي «انْمَحَى» الْوَجْهَانِ حَقّْ',s2:'كَذَاكَ فِي «هَنْمَرِشٍ» وَفِي «انْمَحَقْ»',
 terjemah:'… dan semisalnya. Pada «inmaḥā» dua wajah adalah benar, demikian pula pada «hanmarisy» dan «inmaḥaq».',
 mufradat:[['انْمَحَى','terhapus','wazan انْفَعَلَ'],['هَنْمَرِشٍ','nama/kata langka','contoh Sibawaih'],['انْمَحَقْ','lenyap','']],
 syarah:'Pada kata-kata bahasa Arab seperti **انْمَحَى، انْمَحَقَ، هَنْمَرِش**, nun sukun sebelum mim dalam satu kata boleh **izhar** atau **idgham** (dua wajah), karena nun di sini adalah huruf tambahan (pola انْفَعَلَ) dan tidak menimbulkan kerancuan. Bait ini pembahasan bahasa, bukan lafazh Al-Qur\'an.',
 contoh:[],
 mindmap:MM('Bait 128',['Dua wajah',['انْمَحَى','انْمَحَقَ','هَنْمَرِش']],['Catatan','Contoh kebahasaan'])
});

B({n:129,judul:'Wajib idgham nun pada nun',
 s1:'وَيَجِبُ الْإِدْغَامُ فِي «آمَنَّا»',s2:'«مِنِّي» وَ«عَنِّي» قُلْ، وَ«لَا يَحْزُنَّا»',
 terjemah:'Idgham wajib pada «āmannā», «minnī», dan «\'annī» — katakanlah — serta «lā yaḥzunnā».',
 mufradat:[['آمَنَّا','kami beriman','آمَنْ + نَا'],['مِنِّي، عَنِّي','dariku','مِنْ/عَنْ + نِي']],
 syarah:'Nun sukun bertemu **nun** (mitslain) **wajib idgham**, dalam satu kata maupun gabungan: ﴿آمَنَّا﴾، ﴿مِنِّي﴾، ﴿عَنِّي﴾.',
 tahqiq:'**Catatan teks**: lafazh terakhir bait ini («لَا يَحْزُنَّا») berasal dari teks Dalil al-Itqan; edisi digital tahqiq Suwaid mengosongkannya. Bentuk ini tidak kami temukan dalam Al-Qur\'an, sehingga perlu dicocokkan dengan cetakan.',
 contoh:[{ayat:'رَبَّنَا آمَنَّا',hl:'آمَنَّا',surah:'(mis. QS. Ali \'Imran: 53)',ket:'Idgham mitslain.'}],
 mindmap:MM('Bait 129',['Nun + nun','Wajib idgham'],['Contoh',['آمَنَّا','مِنِّي','عَنِّي']])
});

BAB({id:'mim',title:'Mim Sukun',ar:'حُكْمُ الْمِيمِ السَّاكِنَةِ',from:130,to:132,
 mindmap:MM('Mim sukun',['+ م','Idgham'],['+ ب','Ikhfa\' + ghunnah'],['Lainnya','Izhar (wajib)'],['Waspada','و dan ف'])});

B({n:130,judul:'Idgham dan ikhfa\' mim',
 s1:'إِنْ تَسْكُنِ الْمِيمُ وُجُوبًا أُدْغِمَتْ',s2:'فِي مِثْلِهَا، وَعِنْدَ بَاءٍ أُخْفِيَتْ',
 terjemah:'Bila mim sukun, ia wajib diidghamkan ke mim sesamanya; dan di sisi ba\' ia diikhfa\'kan,',
 mufradat:[['وُجُوبًا أُدْغِمَتْ','wajib diidgham',''],['فِي مِثْلِهَا','ke mim','mitslain'],['أُخْفِيَتْ','diikhfa\'kan','ikhfa\' syafawi']],
 syarah:'• Mim sukun bertemu **mim**: **idgham** mitslain shaghir: ﴿لَكُمْ مَا﴾.\n• Mim sukun bertemu **ba\'**: **ikhfa\' syafawi** (bait 131): ﴿تَرْمِيهِمْ بِحِجَارَةٍ﴾.',
 contoh:[{ayat:'وَلَكُمْ مَا كَسَبْتُمْ',hl:'وَلَكُمْ مَا',surah:'QS. Al-Baqarah: 134',ket:'Idgham mitslain.'}],
 mindmap:MM('Bait 130',['+ م','Idgham wajib'],['+ ب','Ikhfa\' syafawi'])
});

B({n:131,judul:'Ghunnah dan izhar syafawi',
 s1:'بِغُنَّةٍ، وَعِنْدَ بَاقِي الْأَحْرُفِ',s2:'قَدْ أُظْهِرَتْ حَتْمًا عَلَى الْقَوْلِ الْوَفِي',
 terjemah:'… dengan ghunnah; dan di sisi huruf selebihnya ia diizharkan secara pasti menurut pendapat yang sempurna.',
 mufradat:[['بِغُنَّةٍ','dengan ghunnah',''],['بَاقِي الْأَحْرُفِ','huruf selebihnya','26 huruf'],['الْقَوْلِ الْوَفِي','pendapat yang sempurna','']],
 syarah:'Ikhfa\' syafawi **dengan ghunnah**. Pada **26 huruf** selebihnya: **izhar syafawi**, wajib.',
 dhabth:[{l:'قَدْ أُظْهِرَتْ حَتْمًا عَلَى الْقَوْلِ الْوَفِي',k:'Di pinggir naskah **م** tercatat versi syathr kedua: «قَدْ أُظْهِرَتْ حَتْمًا بِلَا تَوَقُّفِ».',s:SW(23)}],
 contoh:[{ayat:'أَلَمْ تَرَ كَيْفَ',hl:'أَلَمْ تَرَ',surah:'QS. Al-Fil: 1',ket:'Izhar syafawi.'}],
 mindmap:MM('Bait 131',['Ikhfa\' syafawi','+ ghunnah'],['Izhar syafawi','26 huruf, wajib'])
});

B({n:132,judul:'Waspada pada wau dan fa\'',
 s1:'وَلْيَحْذَرِ التَّالِي مِنَ الْإِخْفَاءِ',s2:'لَهَا لَدَى الْوَاوِ وَعِنْدَ الْفَاءِ',
 terjemah:'Hendaklah pembaca waspada dari menyamarkannya di sisi wau dan fa\'.',
 mufradat:[['التَّالِي','pembaca',''],['لَدَى الْوَاوِ وَالْفَاءِ','di sisi wau dan fa\'','']],
 syarah:'Mim sukun sebelum **wau** (satu makhraj) dan **fa\'** (dekat makhraj) mudah tersamarkan. Maka wajib **izhar** dengan jelas: ﴿عَلَيْهِمْ وَلَا الضَّالِّينَ﴾، ﴿هُمْ فِيهَا﴾. Bait ini sejalan dengan Jazariyyah bait 64.',
 contoh:[{ayat:'فِي طُغْيَانِهِمْ يَعْمَهُونَ',hl:'طُغْيَانِهِمْ يَعْمَهُونَ',surah:'QS. Al-Baqarah: 15',ket:'Izhar syafawi.'}],
 mindmap:MM('Bait 132',['Waspada',['و: satu makhraj','ف: dekat makhraj']],['Hukum','Izhar jelas']),
 syaikh:SYM([{t:'Tiga hukum mim sukun',k:'(1) Idgham mitslain shaghir (لَكُمْ مِيعَادُ); (2) ikhfa\' syafawi (آمَنْتُمْ بِهِ); (3) izhar syafawi pada 26 huruf, dengan kehati-hatian ekstra pada wau dan fa\'.'}])
});

BAB({id:'mufakhkhamah',title:'Huruf Tebal',ar:'الْأَحْرُفُ الْمُفَخَّمَةُ',from:133,to:138,
 mindmap:MM('Huruf tebal',['Isti\'la\'',['قِظْ خُصَّ ضَغْطٍ','Kasrah melemahkan, tak menghapus']],['Ithbaq','Paling tebal'],['Lam jalalah',['Tebal setelah selain kasrah','Setelah imalah: dua wajah']])});

B({n:133,judul:'Tafkhim huruf isti\'la\'',
 s1:'وَفَخِّمَنْ أَحْرُفَ الِاسْتِعْلَاءِ',s2:'وَتِلْكَ سَبْعَةٌ بِلَا خَفَاءِ',
 terjemah:'Tebalkanlah huruf-huruf isti\'la\', dan jumlahnya tujuh tanpa samar,',
 mufradat:[['فَخِّمَنْ','tebalkanlah','nun taukid'],['أَحْرُفَ الِاسْتِعْلَاءِ','huruf isti\'la\'','']],
 syarah:'Huruf **isti\'la\'** selalu **tebal**, berjumlah **tujuh**.',
 nukilan:[{ar:'وَالْحُرُوفُ الْمُسْتَعْلِيَةُ كُلُّهَا مُفَخَّمَةٌ لَا يُسْتَثْنَى شَيْءٌ مِنْهَا فِي حَالٍ مِنَ الْأَحْوَالِ',id:'Huruf-huruf isti\'la\' semuanya tebal; tidak ada satu pun yang dikecualikan dalam keadaan apa pun.',...NS(223,'1/215')}],
 contoh:[],
 mindmap:MM('Bait 133',['Isti\'la\'','Selalu tebal'],['Jumlah','7'])
});

B({n:134,judul:'Isti\'la\' bersama kasrah',
 s1:'يَجْمَعُهَا «قِظْ خُصَّ ضَغْطٍ» وَامْتَنَعْ',s2:'ظُهُورُ الِاسْتِعْلَاءِ مَعْ كَسْرٍ يَقَعْ',
 terjemah:'Ia terhimpun dalam «qiẓ khuṣṣa ḍaghṭin»; dan tidak mungkin isti\'la\' tampak bersama kasrah yang ada (padanya),',
 mufradat:[['قِظْ خُصَّ ضَغْطٍ','penghimpun','ق ظ خ ص ض غ ط'],['امْتَنَعْ','tidak mungkin',''],['ظُهُورُ الِاسْتِعْلَاءِ','tampaknya isti\'la\'','']],
 syarah:'Tujuh huruf isti\'la\' terhimpun dalam **قِظْ خُصَّ ضَغْطٍ**. Lalu penazham menyatakan bahwa isti\'la\' **tidak dapat tampak** bila hurufnya **berkasrah** (قِيلَ، خِيفَةً، ضِعَافًا), karena kasrah menuntut lidah turun, sedangkan isti\'la\' menuntut lidah naik.',
 dhabth:[{l:'وَامْتَنَعْ ظُهُورُ الِاسْتِعْلَاءِ مَعْ كَسْرٍ',k:'Muhaqqiq mengoreksi: pendapat para muhaqqiq, di antaranya Imam Muhammad al-Mutawalli (w. 1313 H), adalah bahwa **kasrah melemahkan isti\'la\' tetapi tidak menghapusnya**.',s:SW(24)}],
 tahqiq:'Pendapat yang diamalkan dalam pengajaran hari ini mengikuti koreksi muhaqqiq: huruf isti\'la\' berkasrah tetap **tebal**, pada martabat terendah, tanpa merusak kasrahnya.',
 contoh:[{ayat:'وَقِيلَ يَا أَرْضُ ابْلَعِي',hl:'وَقِيلَ',surah:'QS. Hud: 44',ket:'Qaf berkasrah: tebal ringan (martabat terendah), kasrah tetap murni.'}],
 mindmap:MM('Bait 134',['Penghimpun','قِظْ خُصَّ ضَغْطٍ'],['Penazham','Isti\'la\' tak tampak bersama kasrah'],['Koreksi muhaqqiq','Melemah, tidak hilang (al-Mutawalli)']),
 syaikh:SYM([{t:'Urutan ketebalan',k:'Mengikuti matan as-Salsabil asy-Syafi: **ط > ض > ص > ظ > ق > غ > خ**. Huruf isti\'la\' berkasrah berada di martabat terendah (tafkhim nisbi). Qari\' jangan mencampurkan bunyi fathah pada kasrah huruf isti\'la\'.'}])
});

B({n:135,judul:'Yang menampakkan isti\'la\' pada kasrah keliru',
 s1:'وَمُدَّعِيهِ نَاطِقٌ بِالْخَلْطِ',s2:'لِلْكَسْرِ بِالْفَتْحَةِ وَهْوَ مُخْطِي',
 terjemah:'Orang yang mengklaimnya (tampaknya isti\'la\' bersama kasrah) sebenarnya mengucapkan campuran kasrah dengan fathah, dan ia keliru.',
 mufradat:[['مُدَّعِيهِ','yang mengklaimnya',''],['بِالْخَلْطِ','dengan mencampur','kasrah + fathah'],['مُخْطِي','keliru','']],
 syarah:'Menurut penazham, orang yang menebalkan huruf isti\'la\' berkasrah **sepenuh ketebalan** pada akhirnya **mencampur kasrah dengan fathah**, dan itu **salah**.\n\nKesimpulan praktis yang menyatukan pendapat penazham dan koreksi muhaqqiq: isti\'la\' pada huruf berkasrah **tetap ada** tetapi **lemah**; yang terlarang adalah menebalkannya sampai kasrah rusak.',
 contoh:[{ayat:'خِيفَةً',hl:'خِيفَةً',surah:'(mis. QS. Al-A\'raf: 205)',ket:'Kha\' tebal ringan, kasrah murni.'}],
 mindmap:MM('Bait 135',['Tafkhim penuh pada kasrah','Mencampur kasrah + fathah'],['Hukum','Keliru'])
});

B({n:136,judul:'Huruf ithbaq paling tebal',
 s1:'وَفَخِّمِ الْمُطْبَقَ مِنْهَا أَكْمَلَا',s2:'الصَّادَ وَالطَّا أَعْجِمَا أَوْ أَهْمِلَا',
 terjemah:'Tebalkanlah huruf ithbaq di antaranya dengan lebih sempurna: shad dan tha\', bertitik atau tidak bertitik.',
 mufradat:[['الْمُطْبَقَ','huruf ithbaq',''],['أَكْمَلَا','lebih sempurna',''],['أَعْجِمَا أَوْ أَهْمِلَا','bertitik atau tidak','ص/ض dan ط/ظ']],
 syarah:'Huruf **ithbaq** paling tebal: **shad** dan **tha\'**, baik yang **tanpa titik** (ص ط) maupun yang **bertitik** (ض ظ). Jadi empat huruf: ص ض ط ظ.',
 contoh:[{ayat:'الطَّامَّةُ الْكُبْرَى',hl:'الطَّامَّةُ',surah:'QS. An-Nazi\'at: 34',ket:'Tha\': paling tebal.'}],
 mindmap:MM('Bait 136',['Ithbaq',['ص','ض','ط','ظ']],['Paling tebal'])
});

B({n:137,judul:'Lam lafzhul jalalah',
 s1:'وَفَخِّمِ اللَّامَ مِنَ الْجَلَالَهْ',s2:'مِنْ بَعْدِ غَيْرِ الْكَسْرِ وَالْإِمَالَهْ',
 terjemah:'Tebalkanlah lam lafzhul jalalah sesudah (harakat) selain kasrah dan imalah.',
 mufradat:[['الْجَلَالَهْ','lafzhul jalalah',''],['غَيْرِ الْكَسْرِ وَالْإِمَالَهْ','selain kasrah dan imalah','yakni fathah dan dhammah']],
 syarah:'Lam lafzhul jalalah **ditebalkan** sesudah **fathah** atau **dhammah**, dan **ditipiskan** sesudah **kasrah**. Penazham menambahkan: sesudah **imalah**, ada rincian (bait 138).',
 nukilan:[{ar:'إِلَّا اللَّامَ مِنَ اسْمِ اللَّهِ تَعَالَى بَعْدَ فَتْحَةٍ، أَوْ ضَمَّةٍ إِجْمَاعًا',id:'(Huruf istifal semuanya tipis) kecuali lam pada nama Allah sesudah fathah atau dhammah, secara ijma\'.',...NS(223,'1/215')}],
 contoh:[{ayat:'قُلْ هُوَ اللَّهُ أَحَدٌ',hl:'اللَّهُ',surah:'QS. Al-Ikhlas: 1',ket:'Sesudah dhammah: tebal.'}],
 mindmap:MM('Bait 137',['Tebal','Sesudah fathah/dhammah'],['Tipis','Sesudah kasrah'],['Imalah','→ bait 138'])
});

B({n:138,judul:'Lam jalalah sesudah imalah',
 s1:'وَإِنْ تُفَخِّمْ بَعْدَ مَا أُمِيلَا',s2:'أَيْضًا يَكُنْ لَدَيْهِمُ مَقْبُولَا',
 terjemah:'Bila engkau menebalkan (lam itu) sesudah (huruf) yang diimalah, itu pun diterima menurut mereka.',
 mufradat:[['بَعْدَ مَا أُمِيلَا','sesudah yang diimalah',''],['مَقْبُولَا','diterima','']],
 syarah:'Bila sebelum lafzhul jalalah ada huruf yang **diimalah**, lam boleh **ditipiskan** (sesuai bait 137) atau **ditebalkan**; keduanya diterima. Ini terjadi bagi **as-Susi** dari Abu \'Amr, misalnya ﴿نَرَى اللَّهَ﴾ dan ﴿سَيَرَى اللَّهُ﴾ ketika ra\' diimalah saat washal.',
 contoh:[{ayat:'حَتَّى نَرَى اللَّهَ جَهْرَةً',hl:'نَرَى اللَّهَ',surah:'QS. Al-Baqarah: 55',ket:'As-Susi: imalah ra\', lam dua wajah. Hafsh: fathah, lam tebal.'}],
 mindmap:MM('Bait 138',['Sesudah imalah','Dua wajah: tebal/tipis'],['Qari\'','As-Susi: نَرَى اللَّهَ']),
 syaikh:SYM([{t:'Riwayat as-Susi',k:'Pada riwayat as-Susi yang mengimalah kata sebelum lafzhul jalalah, ada dua wajah: tarqiq dan tafkhim lam.'}])
});

BAB({id:'ra',title:'Hukum Ra\'',ar:'حُكْمُ الرَّاءِ',from:139,to:145,
 mindmap:MM('Ra\'',['Tipis',['Berkasrah','Sukun setelah kasrah asli + syarat','Waqaf: setelah kasrah/imalah/ي sukun']],['Syarat',['Kasrah asli','Satu kata','Tanpa isti\'la\' sesudahnya']],['فِرْقٍ: dua wajah','فِرْقَةٍ: tebal'],['Raum = washal'],['Takrir dihindari'],['Selain itu: tebal'])});

B({n:139,judul:'Ra\' tipis',
 s1:'وَرَقِّقِ الرَّا ذَاتَ كَسْرٍ مُسْجَلَا',s2:'وَذَاتَ تَسْكِينٍ تَلَتْ كَسْرًا جَلَا',
 terjemah:'Tipiskanlah ra\' yang berkasrah secara mutlak, dan ra\' sukun yang mengikuti kasrah yang jelas,',
 mufradat:[['مُسْجَلَا','secara mutlak',''],['ذَاتَ تَسْكِينٍ','ra\' sukun',''],['كَسْرًا جَلَا','kasrah yang jelas','']],
 syarah:'Ra\' **tipis** dalam dua keadaan: **berkasrah** (﴿رِجَالٌ﴾، ﴿الْغَارِمِينَ﴾) secara mutlak, dan **sukun sesudah kasrah** dengan syarat-syarat pada bait 140.',
 contoh:[{ayat:'فِيهِ رِجَالٌ يُحِبُّونَ',hl:'رِجَالٌ',surah:'QS. At-Taubah: 108',ket:'Ra\' berkasrah.'}],
 mindmap:MM('Bait 139',['Ra\' tipis',['Berkasrah','Sukun setelah kasrah']]),
 syaikh:SYM([{t:'Ringkasan hukum ra\'',k:'**Wajib tarqiq**: ra\' berkasrah, ra\' sukun setelah kasrah asli yang bersambung tanpa isti\'la\' sesudahnya, dan ra\' imalah. **Wajib tafkhim**: ra\' berfathah/berdhammah, ra\' sukun setelah fathah/dhammah, dan ra\' sukun setelah kasrah yang bertemu isti\'la\' dalam satu kata.'}])
});

B({n:140,judul:'Syarat tarqiq ra\' sukun',
 s1:'مُؤَصَّلًا فِي كِلْمَةِ الرَّا وَخَلَا',s2:'مِنْ حَرْفِ الِاسْتِعْلَاءِ بَعْدُ مُوصَلَا',
 terjemah:'… (kasrah) yang asli, dalam kata ra\' itu sendiri, dan (ra\') bebas dari huruf isti\'la\' sesudahnya yang bersambung (dalam satu kata).',
 mufradat:[['مُؤَصَّلًا','asli','bukan \'aridh'],['فِي كِلْمَةِ الرَّا','satu kata dengan ra\'',''],['مُوصَلَا','bersambung','satu kata']],
 syarah:'Syarat tarqiq ra\' sukun sesudah kasrah:\n1. Kasrahnya **asli** (bukan seperti ﴿ارْجِعُوا﴾).\n2. Kasrah dan ra\' dalam **satu kata** (bukan seperti ﴿الَّذِي ارْتَضَى﴾).\n3. **Tidak diikuti huruf isti\'la\'** dalam kata yang sama (bukan seperti ﴿قِرْطَاسٍ﴾، ﴿مِرْصَادًا﴾).\nContoh terpenuhi: ﴿فِرْعَوْنَ﴾، ﴿مِرْيَةٍ﴾.',
 nukilan:[{ar:'تُرَقَّقُ بِشُرُوطٍ أَرْبَعَةٍ: ١- أَنْ يَكُونَ مَا قَبْلَهَا مَكْسُورًا. ٢- أَنْ تَكُونَ الْكَسْرَةُ أَصْلِيَّةً. ٣- أَنْ تَكُونَ الْكَسْرَةُ مُتَّصِلَةً بِهَا. ٤- أَلَّا يَقَعَ بَعْدَهَا حَرْفُ اسْتِعْلَاءٍ مَفْتُوحًا',id:'(Ra\' sukun di tengah) ditipiskan dengan empat syarat: didahului kasrah; kasrahnya asli; kasrahnya bersambung (satu kata); dan tidak diikuti huruf isti\'la\' berfathah.',...K('Shafahat fi \'Ulum al-Qira\'at — \'Abdul Qayyum as-Sindi',8639,237,'hlm. 242')}],
 contoh:[{ayat:'فَلَا تَكُ فِي مِرْيَةٍ',hl:'مِرْيَةٍ',surah:'QS. Hud: 17',ket:'Semua syarat terpenuhi: tipis.'}],
 mindmap:MM('Bait 140',['Syarat',['Kasrah asli','Satu kata','Tanpa isti\'la\' sesudahnya']],['Contoh','فِرْعَوْن، مِرْيَة'])
});

B({n:141,judul:'فِرْقٍ dan فِرْقَةٍ',
 s1:'وَالْخُلْفُ فِي «فِرْقٍ» لِكَسْرِ الْقَافِ',s2:'وَ«فِرْقَةٍ» فَخِّمْ بِلَا خِلَافِ',
 terjemah:'Khilaf terjadi pada «firqin» karena kasrah qaf; dan «firqatin» tebalkanlah tanpa khilaf.',
 mufradat:[['فِرْقٍ','Asy-Syu\'ara\': 63','qaf berkasrah'],['فِرْقَةٍ','At-Taubah: 122','qaf berfathah']],
 syarah:'• **فِرْقٍ**: ra\' sukun setelah kasrah, lalu qaf **berkasrah** → **dua wajah** (tafkhim dan tarqiq).\n• **فِرْقَةٍ**: qaf **berfathah** → **tafkhim** tanpa khilaf.',
 nukilan:[{ar:'أَمَّا لَوْ وَقَعَ بَعْدَهَا حَرْفُ اسْتِعْلَاءٍ غَيْرُ مَفْتُوحٍ، كَمَا فِي كَلِمَةِ \"فِرْقٍ\" فِي الشُّعَرَاءِ … فَفِيهَا وَجْهَانِ: التَّفْخِيمُ وَالتَّرْقِيقُ، وَيَكُونُ وَجْهُ التَّرْقِيقِ مُقَدَّمًا فِي الْأَدَاءِ',id:'Adapun bila sesudahnya ada huruf isti\'la\' yang tidak berfathah, seperti kata فِرْقٍ di Asy-Syu\'ara\', maka ada dua wajah: tafkhim dan tarqiq, dan tarqiq didahulukan dalam ada\'.',...K('Shafahat fi \'Ulum al-Qira\'at — \'Abdul Qayyum as-Sindi',8639,237,'hlm. 242')}],
 contoh:[{ayat:'فَكَانَ كُلُّ فِرْقٍ كَالطَّوْدِ الْعَظِيمِ',hl:'فِرْقٍ',surah:'QS. Asy-Syu\'ara\': 63',ket:'Dua wajah.'}],
 mindmap:MM('Bait 141',['فِرْقٍ','Dua wajah'],['فِرْقَةٍ','Tebal']),
 syaikh:SYM([{t:'Empat kata wajib tafkhim',k:'Ra\' sukun bertemu isti\'la\' berfathah dalam satu kata: إِرْصَادًا، مِرْصَادًا، قِرْطَاس، فِرْقَة. Pada **فِرْقٍ** ada dua wajah; namun bila Hafsh dibaca dengan qashr munfashil dari jalur ath-Thayyibah, hanya tafkhim.'}])
});

B({n:142,judul:'Ra\' sukun karena waqaf',
 s1:'وَفِي سُكُونِ الْوَقْفِ رَقِّقْ إِنْ تَلَتْ',s2:'كَسْرَةً اوْ مُمَالًا اوْ يَا سَكَنَتْ',
 terjemah:'Pada sukun waqaf, tipiskanlah (ra\') bila ia mengikuti kasrah, atau (huruf) yang diimalah, atau ya\' sukun.',
 mufradat:[['سُكُونِ الْوَقْفِ','sukun karena waqaf',''],['مُمَالًا','huruf yang diimalah',''],['يَا سَكَنَتْ','ya\' sukun','']],
 syarah:'Ra\' yang **disukunkan karena waqaf** ditipiskan bila sebelumnya:\n• **kasrah**: ﴿قُدِرَ﴾ (waqaf قُدِرْ),\n• huruf **imalah** (bagi qari\' yang mengimalah),\n• **ya\' sukun**: ﴿خَيْرٌ﴾، ﴿قَدِيرٌ﴾.',
 contoh:[{ayat:'إِنَّ اللَّهَ عَلَى كُلِّ شَيْءٍ قَدِيرٌ',hl:'قَدِيرٌ',surah:'QS. Al-Baqarah: 20',ket:'Waqaf: tipis (sesudah ya\' sukun).'}],
 mindmap:MM('Bait 142',['Waqaf: ra\' tipis bila sebelumnya',['Kasrah','Imalah','Ya\' sukun']])
});

B({n:143,judul:'Pemisah sukun tidak menghalangi',
 s1:'وَلَا يَضُرُّ الْفَصْلُ بَيْنَ الْكَسْرِ',s2:'وَالرَّا بِسَاكِنٍ كَـ«عَيْنِ الْقِطْرِ»',
 terjemah:'Pemisah berupa huruf sukun di antara kasrah dan ra\' tidaklah merusak (tarqiq), seperti «\'ainal-qiṭr».',
 mufradat:[['الْفَصْلُ','pemisah',''],['بِسَاكِنٍ','dengan huruf sukun',''],['عَيْنِ الْقِطْرِ','mata air tembaga','Saba\': 12']],
 syarah:'Bila antara kasrah dan ra\' (yang disukunkan karena waqaf) ada **huruf sukun**, tarqiq **tidak terhalang**: ﴿الذِّكْرِ﴾، ﴿السِّحْرِ﴾ (waqaf: tipis). Penazham mencontohkan ﴿عَيْنَ الْقِطْرِ﴾.',
 dhabth:[{l:'كَـ«عَيْنِ الْقِطْرِ»',k:'Muhaqqiq: yang diamalkan, waqaf pada **الْقِطْرِ** memiliki **dua wajah** (tafkhim dan tarqiq), dan Ibnul Jazari memilih **tarqiq** karena memberlakukan waqaf seperti washal (an-Nasyr 2/106). Seandainya penazham mencontohkan kata yang pemisahnya bukan huruf isti\'la\', itu lebih tepat.',s:SW(25)}],
 contoh:[{ayat:'وَأَسَلْنَا لَهُ عَيْنَ الْقِطْرِ',hl:'الْقِطْرِ',surah:'QS. Saba\': 12',ket:'Waqaf: dua wajah, tarqiq dipilih Ibnul Jazari.'},{ayat:'وَلَقَدْ يَسَّرْنَا الْقُرْآنَ لِلذِّكْرِ',hl:'لِلذِّكْرِ',surah:'QS. Al-Qamar: 17',ket:'Waqaf: tipis.'}],
 mindmap:MM('Bait 143',['Kasrah + sukun + ra\'','Tetap tipis'],['الْقِطْرِ','Dua wajah (pemisah isti\'la\')']),
 syaikh:SYM([{t:'Lima kata dua wajah saat waqaf',k:'مِصْرَ، عَيْنَ الْقِطْرِ، يَسْرِ، أَسْرِ، dan نُذُرِ (tujuh tempat di Al-Qamar). Syaikh menyebut Dr. Ibrahim \'Ali Musa (al-Fawa\'id at-Tajwidiyyah) mentarjih tafkhim mutlak pada نُذُرِ, namun talaqqi dari guru-guru Syaikh menetapkan dua wajah.'}])
});

B({n:144,judul:'Raum seperti washal; hindari takrir',
 s1:'وَرَوْمُهَا كَحَالِ الِاتِّصَالِ',s2:'وَلَا تُكَرِّرْهَا بِكُلِّ حَالِ',
 terjemah:'Raum pada ra\' seperti keadaan bersambung; dan jangan mengulang-ulangnya dalam keadaan apa pun.',
 mufradat:[['رَوْمُهَا','raum pada ra\'',''],['كَحَالِ الِاتِّصَالِ','seperti washal',''],['لَا تُكَرِّرْهَا','jangan ulang getarannya','']],
 syarah:'• Bila waqaf pada ra\' dengan **raum**, hukum tebal-tipisnya **seperti washal**: ﴿بِالنُّذُرِ﴾ dengan raum → tipis (karena kasrah).\n• **Takrir** ra\' (getaran berulang) wajib **dihindari** di semua keadaan, terutama ra\' bertasydid.',
 contoh:[{ayat:'وَالْفَجْرِ',hl:'وَالْفَجْرِ',surah:'QS. Al-Fajr: 1',ket:'Raum: tipis seperti washal.'}],
 mindmap:MM('Bait 144',['Raum','Hukum seperti washal'],['Takrir','Dihindari selalu'])
});

B({n:145,judul:'Selain itu: tebal',
 s1:'وَمَا خَلَتْ مِنْ مُوجِبِ التَّرْقِيقِ',s2:'فَحُكْمُهَا التَّفْخِيمُ بِالتَّحْقِيقِ',
 terjemah:'Ra\' yang bebas dari sebab tarqiq, hukumnya tafkhim dengan pasti.',
 mufradat:[['مُوجِبِ التَّرْقِيقِ','sebab tarqiq',''],['بِالتَّحْقِيقِ','dengan pasti','']],
 syarah:'Ra\' yang **tidak memiliki sebab tarqiq** hukumnya **tafkhim**: ra\' berfathah, berdhammah, atau sukun sesudah fathah/dhammah.',
 nukilan:[{ar:'فَذَهَبَ الْجُمْهُورُ إِلَى أَنَّ الْأَصْلَ التَّفْخِيمُ لِتَمَكُّنِهَا فِي ظَهْرِ اللِّسَانِ',id:'Jumhur berpendapat bahwa asal ra\' adalah tafkhim, karena posisinya yang kokoh di punggung lidah.',...K('Latha\'if al-Isyarat li Funun al-Qira\'at — al-Qasthallani',30041,866,'2/356')}],
 contoh:[{ayat:'رَبِّ الْعَالَمِينَ',hl:'رَبِّ',surah:'QS. Al-Fatihah: 2',ket:'Ra\' berfathah: tebal.'}],
 mindmap:MM('Bait 145',['Tanpa sebab tarqiq','Tafkhim'],['Asal ra\'','Tafkhim (jumhur)'])
});

BAB({id:'alif',title:'Alif Sakinah',ar:'حُكْمُ الْأَلِفِ السَّاكِنَةِ',from:146,to:152,
 mindmap:MM('Alif sakinah',['Huruf istifal','Selalu tipis (kecuali lam jalalah & ra\')'],['Alif','Mengikuti huruf sebelumnya'],['Sejarah pendapat',['Al-Ja\'bari: selalu tipis','Ibnul Jazari (at-Tamhid): tipis setelah lam tebal','Ibnul Jazari (an-Nasyr): mengikuti']])});

B({n:146,judul:'Huruf istifal',
 s1:'وَمَا عَدَا أَحْرُفَ الِاسْتِعْلَاءِ',s2:'وَلَامَ «لِلَّهِ» وَحَرْفَ الرَّاءِ',
 terjemah:'Huruf selain huruf-huruf isti\'la\', lam (lafzhul jalalah), dan huruf ra\' …',
 mufradat:[['مَا عَدَا','selain',''],['لَامَ «لِلَّهِ»','lam lafzhul jalalah','']],
 syarah:'Bait ini menyebut huruf-huruf yang dikecualikan dari hukum tipis: **isti\'la\'**, **lam jalalah**, dan **ra\'**. Hukum huruf selebihnya pada bait berikut.',
 nukilan:[{ar:'فَاعْلَمْ أَنَّ الْحُرُوفَ الْمُسْتَفِلَةَ كُلَّهَا مُرَقَّقَةٌ لَا يَجُوزُ تَفْخِيمُ شَيْءٍ مِنْهَا إِلَّا اللَّامَ مِنَ اسْمِ اللَّهِ تَعَالَى … وَإِلَّا الرَّاءَ الْمَضْمُومَةَ، أَوِ الْمَفْتُوحَةَ',id:'Ketahuilah bahwa huruf istifal semuanya tipis, tidak boleh ditebalkan sedikit pun, kecuali lam pada nama Allah … dan ra\' yang berdhammah atau berfathah.',...NS(223,'1/215')}],
 contoh:[],
 mindmap:MM('Bait 146',['Dikecualikan',['Isti\'la\'','Lam jalalah','Ra\'']])
});

B({n:147,judul:'Tarqiq mutlak, kecuali alif',
 s1:'فَرَقِّقَنْهُ مُطْلَقًا إِلَّا الْأَلِفْ',s2:'فَاحْكُمْ لَهَا بِمَا تَلَتْ كَمَا وُصِفْ',
 terjemah:'… tipiskanlah ia secara mutlak, kecuali alif; maka hukumilah alif sesuai (huruf) yang diikutinya, sebagaimana telah dijelaskan.',
 mufradat:[['فَرَقِّقَنْهُ','tipiskanlah',''],['بِمَا تَلَتْ','sesuai yang diikutinya','huruf sebelumnya']],
 syarah:'Semua huruf istifal **tipis**, **kecuali alif**: alif **mengikuti huruf sebelumnya**.',
 nukilan:[{ar:'وَأَمَّا الْأَلِفُ فَالصَّحِيحُ أَنَّهَا لَا تُوصَفُ بِتَرْقِيقٍ وَلَا تَفْخِيمٍ، بَلْ بِحَسَبِ مَا يَتَقَدَّمُهَا فَإِنَّهَا تَتْبَعُهُ تَرْقِيقًا وَتَفْخِيمًا',id:'Adapun alif, yang benar ia tidak disifati tarqiq maupun tafkhim, melainkan mengikuti huruf sebelumnya dalam tarqiq dan tafkhim.',...NS(223,'1/215')}],
 contoh:[],
 mindmap:MM('Bait 147',['Istifal','Tipis'],['Alif','Mengikuti sebelumnya'])
});

B({n:148,judul:'Alif mengikuti sebelumnya',
 s1:'فَفَخِّمَنْهَا بَعْدَ مَا قَدْ فُخِّمَا',s2:'وَبَعْدَ مَا رُقِّقَ رَقِّقْ فَاعْلَمَا',
 terjemah:'Tebalkanlah ia sesudah huruf yang ditebalkan, dan sesudah huruf yang ditipiskan tipiskanlah; ketahuilah.',
 mufradat:[['بَعْدَ مَا قَدْ فُخِّمَا','sesudah huruf tebal',''],['بَعْدَ مَا رُقِّقَ','sesudah huruf tipis','']],
 syarah:'Alif **tebal** sesudah huruf tebal (﴿قَالَ﴾، ﴿الضَّالِّينَ﴾، ﴿قَالَ اللَّهُ﴾ pada alif sesudah lam jalalah), dan **tipis** sesudah huruf tipis (﴿الْعَالَمِينَ﴾، ﴿كَانَ﴾).',
 nukilan:[{ar:'فَإِنْ وَقَعَتْ بَعْدَ مُفَخَّمٍ فُخِّمَتْ نَحْوُ {ضَاقَ} وَ{طَالَ} … وَإِنْ وَقَعَتْ بَعْدَ مُرَقَّقٍ رُقِّقَتْ مِثْلُ {جَاءَ} وَ{شَاءَ}',id:'Bila alif jatuh sesudah huruf tebal, ia tebal, seperti ضَاقَ dan طَالَ … dan bila sesudah huruf tipis, ia tipis, seperti جَاءَ dan شَاءَ.',...K('Hidayatul Qari ila Tajwid Kalam al-Bari — \'Abdul Fattah al-Murshifi',22869,98,'1/118')}],
 contoh:[{ayat:'وَلَا الضَّالِّينَ',hl:'الضَّالِّينَ',surah:'QS. Al-Fatihah: 7',ket:'Alif tebal mengikuti dhad.'}],
 mindmap:MM('Bait 148',['Sesudah huruf tebal','Tebal'],['Sesudah huruf tipis','Tipis'])
});

B({n:149,judul:'Pendapat al-Ja\'bari dan bantahan an-Nasyr',
 s1:'وَأَطْلَقَ التَّرْقِيقَ فِيهَا الْجَعْبَرِي',s2:'وَرَدَّهُ فِي «نَشْرِهِ» ابْنُ الْجَزَرِي',
 terjemah:'Al-Ja\'bari memutlakkan tarqiq pada alif, dan Ibnul Jazari membantahnya dalam an-Nasyr-nya.',
 mufradat:[['الْجَعْبَرِي','Burhanuddin al-Ja\'bari','w. 732 H'],['«نَشْرِهِ»','kitab an-Nasyr','']],
 syarah:'**Al-Ja\'bari** berpendapat alif **selalu tipis**, bahkan sesudah huruf tebal. **Ibnul Jazari** membantah pendapat ini dalam **an-Nasyr**: ia menyebutnya kekeliruan yang tidak didahului seorang pun dan telah dibantah ulama sezamannya.',
 nukilan:[{ar:'وَأَمَّا نَصُّ بَعْضِ الْمُتَأَخِّرِينَ عَلَى تَرْقِيقِهَا بَعْدَ الْحُرُوفِ الْمُفَخَّمَةِ فَهُوَ شَيْءٌ وَهِمَ فِيهِ وَلَمْ يَسْبِقْهُ إِلَيْهِ أَحَدٌ، وَقَدْ رَدَّ عَلَيْهِ الْأَئِمَّةُ الْمُحَقِّقُونَ مِنْ مُعَاصِرِيهِ',id:'Adapun pernyataan sebagian ulama muta\'akhkhirin tentang tipisnya alif sesudah huruf tebal, itu kekeliruannya; tidak ada seorang pun yang mendahuluinya, dan para imam muhaqqiq sezamannya telah membantahnya.',...NS(223,'1/215')}],
 tahqiq:'An-Nasyr tidak menyebut nama pemilik pendapat itu; penazham (ath-Thibi) menisbahkannya kepada **al-Ja\'bari**. Ibnul Jazari juga menyebut karya Ibnu Bushkhan, «at-Tadzkirah wat-Tabshirah li man nasiya tafkhim al-alif aw ankarah», yang membantah pendapat tersebut.',
 contoh:[],
 mindmap:MM('Bait 149',['Al-Ja\'bari','Alif selalu tipis'],['An-Nasyr','Dibantah: keliru']),
 syaikh:SYM([{t:'Rujuknya Ibnul Jazari',k:'Al-Ja\'bari berpendapat alif selalu tipis. Ibnul Jazari pada masa mudanya sempat menyetujuinya dalam at-Tamhid, lalu meralatnya dalam an-Nasyr: alif mengikuti huruf sebelumnya.',v:'Tahun wafat al-Ja\'bari dalam transkrip tertulis 733 H; sumber biografi umumnya menyebut 732 H.'}])
});

B({n:150,judul:'Pendapat Ibnul Jazari dalam at-Tamhid',
 s1:'وَكَانَ فِي «تَمْهِيدِهِ» قَدْ أَلْزَمَا',s2:'تَرْقِيقَهَا مِنْ بَعْدِ لَامٍ فُخِّمَا',
 terjemah:'Dahulu dalam at-Tamhid-nya ia (Ibnul Jazari) mewajibkan tarqiq alif sesudah lam yang ditebalkan,',
 mufradat:[['«تَمْهِيدِهِ»','at-Tamhid fi \'Ilm at-Tajwid','karya awal Ibnul Jazari'],['لَامٍ فُخِّمَا','lam yang ditebalkan','lam jalalah']],
 syarah:'Dalam **at-Tamhid** (karya awalnya), Ibnul Jazari pernah mewajibkan **tarqiq alif sesudah lam jalalah** yang tebal.',
 contoh:[],
 mindmap:MM('Bait 150',['At-Tamhid','Alif tipis setelah lam jalalah tebal'])
});

B({n:151,judul:'Rujuknya Ibnul Jazari',
 s1:'لَكِنَّهُ عَنْ ذَاكَ بَعْدُ رَجَعَا',s2:'وَقَالَ: إِنَّ حُكْمَهَا أَنْ تَتْبَعَا',
 terjemah:'Akan tetapi kemudian ia rujuk dari pendapat itu, dan berkata: hukum alif adalah mengikuti.',
 mufradat:[['رَجَعَا','rujuk',''],['أَنْ تَتْبَعَا','mengikuti','huruf sebelumnya']],
 syarah:'Kemudian Ibnul Jazari **rujuk** dan menetapkan dalam an-Nasyr bahwa alif **mengikuti** huruf sebelumnya. Maka pada ﴿قَالَ اللَّهُ﴾، ﴿اللَّهُ﴾ (sesudah fathah/dhammah), alif sesudah lam **tebal**.',
 contoh:[{ayat:'قَالَ اللَّهُ',hl:'اللَّهُ',surah:'(mis. QS. Al-Ma\'idah: 115)',ket:'Alif sesudah lam jalalah tebal: tebal.'}],
 mindmap:MM('Bait 151',['Rujuk','Dalam an-Nasyr'],['Pendapat akhir','Alif mengikuti'])
});

B({n:152,judul:'Alif tidak disifati tebal atau tipis',
 s1:'فَلَمْ تَكُنْ تُوصَفُ بِالتَّفْخِيمِ',s2:'وَلَا بِتَرْقِيقٍ لَدَى التَّقْسِيمِ',
 terjemah:'Maka alif tidak disifati dengan tafkhim maupun tarqiq dalam pembagian (huruf).',
 mufradat:[['لَدَى التَّقْسِيمِ','dalam pembagian','huruf tebal dan tipis']],
 syarah:'Kesimpulan: dalam pembagian huruf tebal dan tipis, alif **tidak masuk ke salah satunya**; sifatnya ditentukan oleh huruf sebelumnya.',
 contoh:[],
 mindmap:MM('Bait 152',['Alif',['Bukan tebal','Bukan tipis','Tabi\'ah (mengikuti)']])
});

BAB({id:'qalqalah',title:'Qalqalah',ar:'حُرُوفُ الْقَلْقَلَةِ',from:153,to:155,
 mindmap:MM('Qalqalah',['Huruf','قُطْبُ جَدٍ'],['Saat sukun','Dipantulkan'],['Waqaf','Lebih kuat'],['Diidgham','Tanpa qalqalah'])});

B({n:153,judul:'Huruf qalqalah',
 s1:'وَخَمْسَةٌ تُسَمَّى حُرُوفَ الْقَلْقَلَهْ',s2:'لِكَوْنِهَا إِنْ سَكَنَتْ مُقَلْقَلَهْ',
 terjemah:'Lima huruf dinamai huruf qalqalah, karena bila sukun ia dipantulkan.',
 mufradat:[['الْقَلْقَلَهْ','pantulan, getaran',''],['إِنْ سَكَنَتْ','bila sukun','']],
 syarah:'**Qalqalah** adalah getaran atau pantulan suara pada makhraj huruf **ketika sukun**. Hurufnya ada **lima**.',
 contoh:[],
 mindmap:MM('Bait 153',['Qalqalah','Pantulan saat sukun'],['Jumlah','5 huruf'])
});

B({n:154,judul:'Penghimpun dan kekuatan saat waqaf',
 s1:'يَجْمَعُهَا «قُطْبُ جَدٍ» فَوَفِّ',s2:'بِهَا وَبَالِغْ مَعَ سُكُونِ الْوَقْفِ',
 terjemah:'Ia terhimpun dalam «quṭbu jadin»; maka penuhilah (haknya), dan kuatkanlah bersama sukun waqaf.',
 mufradat:[['قُطْبُ جَدٍ','penghimpun','ق ط ب ج د'],['فَوَفِّ','penuhilah',''],['بَالِغْ','kuatkanlah','']],
 syarah:'Huruf qalqalah: **ق ط ب ج د** (قُطْبُ جَدٍ). Penuhilah haknya saat sukun di tengah kata, dan **lebih kuatkan** saat sukun karena **waqaf**.',
 contoh:[{ayat:'قُلْ أَعُوذُ بِرَبِّ الْفَلَقِ',hl:'الْفَلَقِ',surah:'QS. Al-Falaq: 1',ket:'Waqaf: qalqalah kubra.'}],
 mindmap:MM('Bait 154',['قُطْبُ جَدٍ',['ق','ط','ب','ج','د']],['Waqaf','Lebih kuat']),
 syaikh:SYM([{t:'Martabat qalqalah',k:'(1) **Akbar**: huruf qalqalah bertasydid saat waqaf (الْحَقُّ، وَتَبَّ). (2) **Kabir**: sukun di akhir kata saat waqaf (خَلَقَ، مُحِيطٌ). (3) **Shaghir**: sukun di tengah kata (يَقْتُلُونَ، إِجْرَامِي). Pada huruf bertasydid saat waqaf (الْحَقّْ), pantulan hanya pada huruf kedua; huruf pertama yang diidgham tidak dipantulkan.'}])
});

B({n:155,judul:'Huruf qalqalah yang diidgham',
 s1:'لَكِنَّ مَا أُدْغِمَ لَنْ يُقَلْقَلَا',s2:'لِكَوْنِهِ فِيمَا يَلِيهِ دَخَلَا',
 terjemah:'Akan tetapi yang diidghamkan tidak diqalqalahkan, karena ia telah masuk ke dalam huruf sesudahnya.',
 mufradat:[['مَا أُدْغِمَ','yang diidghamkan',''],['دَخَلَا','masuk','']],
 syarah:'Huruf qalqalah yang **diidghamkan** tidak dipantulkan, karena ia melebur ke huruf sesudahnya: ﴿قَدْ دَخَلُوا﴾، ﴿قَدْ تَبَيَّنَ﴾.',
 contoh:[{ayat:'قَدْ تَبَيَّنَ الرُّشْدُ',hl:'قَدْ تَبَيَّنَ',surah:'QS. Al-Baqarah: 256',ket:'Dal diidgham ke ta\': tanpa qalqalah.'}],
 mindmap:MM('Bait 155',['Diidgham','Tanpa qalqalah'])
});

BAB({id:'mitslain',title:'Idgham Mitslain & Mutajanisain',ar:'إِدْغَامُ الْمِثْلَيْنِ وَالْمُتَجَانِسَيْنِ',from:156,to:169,
 mindmap:MM('Mitslain & mutajanisain',['Mitslain','Wajib idgham, kecuali huruf mad'],['Mutajanisain',['ذ+ظ','د+ت','ت+د/ط','ل+ر']],['Khilaf',['يَلْهَثْ ذَلِكَ','اللَّائِي يَئِسْنَ','مَالِيَهْ هَلَكَ']],['Izhar',['سَبِّحْهُ','قُلْ نَعَمْ','لَا تُزِغْ قُلُوبَ','فَالْتَقَمَ']],['Idgham',['أَحَطْتُ، بَسَطْتَ: naqish','نَخْلُقْكُمْ: kamil']])});

B({n:156,judul:'Idgham mitslain',
 s1:'وَأَوَّلُ الْمِثْلَيْنِ أَدْغِمْ إِنْ وَرَدْ',s2:'سَاكِنًا الَّا أَنْ يَكُونَ حَرْفَ مَدّْ',
 terjemah:'Huruf pertama dari dua huruf yang sama, idghamkanlah bila ia sukun, kecuali bila ia huruf mad.',
 mufradat:[['الْمِثْلَيْنِ','dua huruf sama',''],['حَرْفَ مَدّْ','huruf mad','']],
 syarah:'Bila huruf pertama **mitslain** sukun, **wajib idgham**, **kecuali** bila huruf itu **huruf mad** (bait 157).',
 contoh:[],
 mindmap:MM('Bait 156',['Mitslain','Wajib idgham'],['Kecuali','Huruf mad'])
});

B({n:157,judul:'Contoh mitslain',
 s1:'مِثَالُهُ: «قَدْ دَخَلُوا» وَ«بَلْ لَا»',s2:'لَا كَـ«الَّذِي يَفِي» وَ«قَالُوا وَلَّى»',
 terjemah:'Contohnya: «qad dakhalū» dan «bal lā»; tidak seperti «alladzī yafī» dan «qālū wallā».',
 mufradat:[['قَدْ دَخَلُوا','mereka telah masuk','dal + dal'],['بَلْ لَا','bahkan tidak','lam + lam'],['الَّذِي يَفِي','yang menepati','ya\' mad + ya\''],['قَالُوا وَلَّى','wau mad + wau','']],
 syarah:'• Idgham: ﴿وَقَدْ دَخَلُوا﴾ (dal+dal), ﴿بَلْ لَا﴾ (lam+lam).\n• Izhar karena huruf mad: «الَّذِي يَفِي» (ya\' mad + ya\'), «قَالُوا وَلَّى» (wau mad + wau). Dalam Al-Qur\'an: ﴿الَّذِي يُوَسْوِسُ﴾، ﴿قَالُوا وَهُمْ﴾.',
 contoh:[{ayat:'وَقَدْ دَخَلُوا بِالْكُفْرِ',hl:'وَقَدْ دَخَلُوا',surah:'QS. Al-Ma\'idah: 61',ket:'Idgham mitslain.'},{ayat:'الَّذِي يُوَسْوِسُ فِي صُدُورِ النَّاسِ',hl:'الَّذِي يُوَسْوِسُ',surah:'QS. An-Nas: 5',ket:'Huruf mad: izhar.'}],
 mindmap:MM('Bait 157',['Idgham',['قَدْ دَخَلُوا','بَلْ لَا']],['Izhar (huruf mad)',['الَّذِي يَفِي','قَالُوا وَلَّى']]),
 syaikh:SYM([{t:'Pengecualian mitslain',k:'Idgham mitslain wajib kecuali bila huruf pertamanya huruf mad (قَالُوا وَهُمْ، الَّذِي يُوَسْوِسُ), atau pada saktah ﴿مَالِيَهْ ۜ هَلَكَ﴾.'}])
});

B({n:158,judul:'Mutajanisain seperti mitslain',
 s1:'وَاحْكُمْ لِمَا تَجَانَسَا بِمِثْلِ مَا',s2:'حَكَمْتَ لِلْمِثْلَيْنِ حُكْمًا لَزِمَا',
 terjemah:'Hukumilah dua huruf yang sejenis dengan hukum yang engkau tetapkan bagi mitslain, sebagai hukum yang lazim.',
 mufradat:[['تَجَانَسَا','sejenis','mutajanisain'],['لَزِمَا','yang lazim','']],
 syarah:'**Mutajanisain** dihukumi **sama** dengan mitslain: bila huruf pertama sukun, **wajib idgham**.',
 contoh:[],
 mindmap:MM('Bait 158',['Mutajanisain','= mitslain: wajib idgham'])
});

B({n:159,judul:'Definisi mutajanisain',
 s1:'وَالْمُتَجَانِسَانِ - نِلْتَ الْمَعْرِفَهْ -',s2:'مَا اتَّفَقَا بِمَخْرَجٍ دُونَ صِفَهْ',
 terjemah:'Mutajanisain — semoga engkau memperoleh pengetahuan — adalah dua huruf yang sama makhrajnya tetapi tidak sama sifatnya.',
 mufradat:[['نِلْتَ الْمَعْرِفَهْ','semoga engkau mendapat ilmu','doa sisipan'],['بِمَخْرَجٍ دُونَ صِفَهْ','sama makhraj, beda sifat','']],
 syarah:'**Mutajanisain**: dua huruf yang **sama makhraj** tetapi **berbeda sifat**. (Mitslain: sama makhraj dan sifat.)',
 contoh:[],
 mindmap:MM('Bait 159',['Mitslain','Makhraj & sifat sama'],['Mutajanisain','Makhraj sama, sifat beda'])
});

B({n:160,judul:'Contoh mutajanisain (1)',
 s1:'كَالذَّالِ مَعْ ظَاءٍ كَـ«إِذْ ظَلَمْتُمْ»',s2:'وَالدَّالِ مَعْ تَاءٍ كَـ«قَدْ تَرَكْتُمْ»',
 terjemah:'Seperti dzal bersama zha\', misalnya «idz ẓalamtum», dan dal bersama ta\', misalnya «qad taraktum».',
 mufradat:[['إِذْ ظَلَمْتُمْ','ketika kalian berbuat zalim','Az-Zukhruf: 39'],['قَدْ تَرَكْتُمْ','kalian telah meninggalkan','contoh']],
 syarah:'• **Dzal + zha\'**: ﴿إِذْ ظَلَمْتُمْ﴾ → إِظَّلَمْتُمْ.\n• **Dal + ta\'**: ﴿قَدْ تَبَيَّنَ﴾ → قَتَّبَيَّنَ.',
 contoh:[{ayat:'وَلَنْ يَنْفَعَكُمُ الْيَوْمَ إِذْ ظَلَمْتُمْ',hl:'إِذْ ظَلَمْتُمْ',surah:'QS. Az-Zukhruf: 39',ket:'Idgham dzal ke zha\'.'}],
 mindmap:MM('Bait 160',['ذ + ظ','إِذْ ظَلَمْتُمْ'],['د + ت','قَدْ تَبَيَّنَ'])
});

B({n:161,judul:'Contoh mutajanisain (2)',
 s1:'وَالتَّاءِ مَعْ دَالٍ وَطَا كَآمَنَتْ',s2:'طَائِفَةٌ وَدَعَوَا بَعْدَ أَثْقَلَتْ',
 terjemah:'… dan ta\' bersama dal dan tha\', seperti «āmanat ṭā\'ifah», dan «da\'awā» sesudah «atsqalat».',
 mufradat:[['آمَنَتْ طَائِفَةٌ','segolongan beriman','Ash-Shaff: 14'],['أَثْقَلَتْ دَعَوَا','ketika ia merasa berat, keduanya berdoa','Al-A\'raf: 189']],
 syarah:'• **Ta\' + tha\'**: ﴿فَآمَنَتْ طَائِفَةٌ﴾ → فَآمَنَطَّائِفَةٌ.\n• **Ta\' + dal**: ﴿أَثْقَلَتْ دَعَوَا اللَّهَ﴾ → أَثْقَلَدَّعَوَا.',
 contoh:[{ayat:'فَلَمَّا أَثْقَلَتْ دَعَوَا اللَّهَ رَبَّهُمَا',hl:'أَثْقَلَتْ دَعَوَا',surah:'QS. Al-A\'raf: 189',ket:'Idgham ta\' ke dal.'}],
 mindmap:MM('Bait 161',['ت + ط','آمَنَتْ طَائِفَةٌ'],['ت + د','أَثْقَلَتْ دَعَوَا'])
});

B({n:162,judul:'Lam dan ra\'',
 s1:'وَاللَّامِ مَعْ رَاءٍ كَـ«هَلْ رَأَيْتُمُ»',s2:'«بَلْ رَانَ» «قُلْ رَبِّ» فَقِيسُوا وَافْهَمُوا',
 terjemah:'… dan lam bersama ra\', seperti «hal ra\'aitum», «bal rāna», «qul rabbi»; maka kiaskanlah dan pahamilah.',
 mufradat:[['هَلْ رَأَيْتُمْ','apakah kalian melihat','contoh bahasa'],['بَلْ رَانَ','bahkan menutupi','Al-Muthaffifin: 14'],['قُلْ رَبِّ','katakanlah: Tuhanku','']],
 syarah:'**Lam + ra\'**: idgham, seperti ﴿قُلْ رَبِّ﴾. Penazham memasukkannya ke mutajanisain (mengikuti pendapat al-Farra\' bahwa lam dan ra\' satu makhraj).',
 tahqiq:'**Bagi Hafsh**: ﴿كَلَّا ۜ بَلْ رَانَ﴾ dibaca **saktah** pada lam, sehingga tidak diidghamkan.',
 contoh:[{ayat:'وَقُلْ رَبِّ زِدْنِي عِلْمًا',hl:'وَقُلْ رَبِّ',surah:'QS. Thaha: 114',ket:'Idgham lam ke ra\'.'}],
 mindmap:MM('Bait 162',['ل + ر','Idgham'],['Contoh',['قُلْ رَبِّ','هَلْ رَأَيْتُمْ']],['Hafsh','بَلْ ۜ رَانَ: saktah']),
 syaikh:SYM([{t:'هَلْ dan بَلْ',k:'Dalam Al-Qur\'an tidak pernah lam pada هَلْ bertemu ra\'; هَلْ رَأَيْتُمْ hanya contoh bahasa. Bagi Hafsh thariq asy-Syathibiyyah, ﴿كَلَّا بَلْ رَانَ﴾ wajib saktah tanpa idgham.'},{t:'Tempat-tempat wajib idgham mutajanisain',k:'ت+ط (آمَنَتْ طَائِفَةٌ), ت+د (أَثْقَلَتْ دَعَوَا), د+ت (قَدْ تَبَيَّنَ), ط+ت (بَسَطْتَ، أَحَطْتُ: idgham naqish), ذ+ظ (إِذْ ظَلَمْتُمْ).'}])
});

B({n:163,judul:'Khilaf pada يَلْهَثْ ذَلِكَ',
 s1:'لَكِنْ أَتَى الْخِلَافُ فِي «يَلْهَثْ» لَدَى',s2:'«ذَلِكَ» مَعْ تَجَانُسٍ قَدْ وُجِدَا',
 terjemah:'Akan tetapi khilaf terjadi pada «yalhats» di sisi «dzālika», meskipun tajanus ada.',
 mufradat:[['يَلْهَثْ ذَلِكَ','menjulurkan lidah. Itulah','Al-A\'raf: 176'],['تَجَانُسٍ','kesejenisan','tsa\' dan dzal']],
 syarah:'Pada ﴿يَلْهَثْ ذَلِكَ﴾ (tsa\' + dzal, mutajanisain), qurra\' **berbeda**: idgham atau izhar. Bagi **Hafsh** thariq asy-Syathibiyyah: **idgham**.',
 contoh:[{ayat:'أَوْ تَتْرُكْهُ يَلْهَثْ ذَلِكَ مَثَلُ الْقَوْمِ',hl:'يَلْهَثْ ذَلِكَ',surah:'QS. Al-A\'raf: 176',ket:'Hafsh: idgham.'}],
 mindmap:MM('Bait 163',['يَلْهَثْ ذَلِكَ','Khilaf'],['Hafsh','Idgham']),
 syaikh:SYM([{t:'Dua kasus khilaf',k:'﴿يَلْهَثْ ذَلِكَ﴾ (Al-A\'raf) dan ﴿ارْكَبْ مَعَنَا﴾ (Hud): diperselisihkan antar riwayat; bagi Hafsh thariq asy-Syathibiyyah keduanya idgham, satu wajah.'}])
});

B({n:164,judul:'Tempat-tempat izhar',
 s1:'وَأَظْهِرَنْ «سَبِّحْهُ» مَعْهُ «قُلْ نَعَمْ»',s2:'كَذَاكَ «لَا تُزِغْ قُلُوبَ» «فَالْتَقَمْ»',
 terjemah:'Izharkanlah «sabbiḥhu» beserta «qul na\'am», demikian pula «lā tuzigh qulūba» dan «faltaqam».',
 mufradat:[['سَبِّحْهُ','bertasbihlah kepada-Nya','Qaf: 40'],['قُلْ نَعَمْ','katakan: ya','Ash-Shaffat: 18'],['لَا تُزِغْ قُلُوبَنَا','jangan condongkan hati kami','Ali \'Imran: 8'],['فَالْتَقَمَهُ','lalu menelannya','Ash-Shaffat: 142']],
 syarah:'Wajib **izhar** pada: ﴿فَسَبِّحْهُ﴾ (ha\' + ha\'), ﴿قُلْ نَعَمْ﴾ (lam + nun), ﴿لَا تُزِغْ قُلُوبَنَا﴾ (ghain + qaf), ﴿فَالْتَقَمَهُ﴾ (lam + ta\'). Sama dengan Jazariyyah bait 51.',
 dhabth:[{l:'كَذَاكَ «لَا تُزِغْ»',k:'Naskah **م**: «أَيْضًا وَلَا تُزِغْ».',s:SW(26)}],
 contoh:[{ayat:'فَالْتَقَمَهُ الْحُوتُ وَهُوَ مُلِيمٌ',hl:'فَالْتَقَمَهُ',surah:'QS. Ash-Shaffat: 142',ket:'Izhar lam.'}],
 mindmap:MM('Bait 164',['Izhar',['سَبِّحْهُ','قُلْ نَعَمْ','لَا تُزِغْ قُلُوبَ','فَالْتَقَمَ']])
});

B({n:165,judul:'اللَّائِي يَئِسْنَ',
 s1:'«يَئِسْنَ» أَظْهِرْ قَبْلَهُ «يَا» «اللَّائِي»',s2:'وَإِنْ حَذَفْتَ الْهَمْزَ قَبْلَ الْيَاءِ',
 terjemah:'(Pada) «ya\'isna», izharkanlah ya\' «allā\'ī» sebelumnya, bila engkau membuang hamzah sebelum ya\' …',
 mufradat:[['اللَّائِي يَئِسْنَ','perempuan-perempuan yang putus asa','Ath-Thalaq: 4'],['حَذَفْتَ الْهَمْزَ','membuang hamzah','bacaan اللَّايْ']],
 syarah:'Pada ﴿وَاللَّائِي يَئِسْنَ﴾, sebagian qurra\' (al-Bazzi dan Abu \'Amr) membaca **اللَّايْ** dengan ya\' sukun (hamzah dibuang/diganti). Maka ya\' sukun bertemu ya\' pada يَئِسْنَ (mitslain). Hukumnya pada bait berikut.\n\n**Hafsh** membaca ﴿وَاللَّائِي﴾ dengan hamzah dan ya\', sehingga masalah ini tidak terjadi.',
 contoh:[{ayat:'وَاللَّائِي يَئِسْنَ مِنَ الْمَحِيضِ',hl:'وَاللَّائِي يَئِسْنَ',surah:'QS. Ath-Thalaq: 4',ket:'Hafsh: hamzah + ya\'.'}],
 mindmap:MM('Bait 165',['اللَّائِي يَئِسْنَ'],['Bacaan اللَّايْ','Al-Bazzi, Abu \'Amr'],['Hafsh','Dengan hamzah']),
 syaikh:SYM([{t:'Ikhtilaf pada اللَّائِي',k:'Qurra\' sepuluh berbeda: membuang ya\' (Qalun, Qunbul, Ya\'qub), tashil (Warsy, Abu Ja\'far), dan membaca ya\' sukun dengan saktah atau idgham (al-Bazzi, Abu \'Amr).'}])
});

B({n:166,judul:'Izhar dan idgham dari jalur an-Nasyr',
 s1:'مِنْهُ لِبَزِّيِّهِمْ وَالْبَصْرِي',s2:'فَأَظْهِرْ وَأَدْغِمْ مِنْ طَرِيقِ النَّشْرِ',
 terjemah:'… darinya, bagi al-Bazzi mereka dan al-Bashri (Abu \'Amr), maka izharkan dan idghamkan menurut jalur an-Nasyr.',
 mufradat:[['لِبَزِّيِّهِمْ','bagi al-Bazzi',''],['الْبَصْرِي','Abu \'Amr al-Bashri',''],['مِنْ طَرِيقِ النَّشْرِ','menurut jalur an-Nasyr','']],
 syarah:'Bagi al-Bazzi dan Abu \'Amr yang membaca اللَّايْ, ada **dua wajah** menurut thariq an-Nasyr: **izhar** (dengan saktah ringan) dan **idgham**.',
 dhabth:[{l:'(bait ini)',k:'Hanya terdapat dalam naskah **ظ**.',s:SW(27)}],
 contoh:[],
 mindmap:MM('Bait 166',['Al-Bazzi & Abu \'Amr','اللَّايْ يَئِسْنَ'],['An-Nasyr',['Izhar','Idgham']])
});

B({n:167,judul:'فَاصْفَحْ عَنْهُمْ dan مَالِيَهْ هَلَكَ',
 s1:'كَذَاكَ «فَاصْفَحْ عَنْهُمُ»، وَالْأَكْثَرُ',s2:'فِي هَاءِ «مَالِيَهْ هَلَكْ» أَظْهَرُوا',
 terjemah:'Demikian pula «faṣfaḥ \'anhum»; dan mayoritas (ulama) mengizharkan ha\' «māliyah halak».',
 mufradat:[['فَاصْفَحْ عَنْهُمْ','maafkanlah mereka','Az-Zukhruf: 89'],['مَالِيَهْ هَلَكَ','hartaku; telah lenyap','Al-Haqqah: 28–29']],
 syarah:'• ﴿فَاصْفَحْ عَنْهُمْ﴾: ha\' + \'ain (mutaqaribain halqi) → **izhar**.\n• ﴿مَالِيَهْ ۜ هَلَكَ﴾: ha\' + ha\' (mitslain). Mayoritas ulama **mengizharkan** dengan **saktah** ringan. Bagi Hafsh thariq asy-Syathibiyyah: saktah (didahulukan) atau idgham.',
 dhabth:[{l:'كَذَاكَ «فَاصْفَحْ عَنْهُمُ»',k:'Naskah **ظ**: «وَأَظْهِرِ اصْفَحْ عَنْهُمُ».',s:SW(28)}],
 contoh:[{ayat:'مَا أَغْنَى عَنِّي مَالِيَهْ ۜ هَلَكَ عَنِّي سُلْطَانِيَهْ',hl:'مَالِيَهْ ۜ هَلَكَ',surah:'QS. Al-Haqqah: 28–29',ket:'Hafsh: saktah (didahulukan) atau idgham.'}],
 mindmap:MM('Bait 167',['فَاصْفَحْ عَنْهُمْ','Izhar'],['مَالِيَهْ هَلَكَ',['Mayoritas: izhar (saktah)','Hafsh: saktah / idgham']])
});

B({n:168,judul:'Idgham naqish',
 s1:'وَالطَّاءَ فِي التَّا مِنْ «أَحَطْتُ» أَدْغِمَا',s2:'وَمِنْ «بَسَطْتَ» وَابْقِ إِطْبَاقَهُمَا',
 terjemah:'Idghamkanlah tha\' ke ta\' pada «aḥaṭtu» dan «basaṭta», dan pertahankan ithbaq keduanya.',
 mufradat:[['أَحَطْتُ','aku mengetahui','An-Naml: 22'],['بَسَطْتَ','engkau menjulurkan','Al-Ma\'idah: 28'],['إِطْبَاقَهُمَا','ithbaq keduanya','sifat tha\'']],
 syarah:'Tha\' sukun sebelum ta\' diidghamkan dengan **idgham naqish**: ithbaq dan isti\'la\' tha\' **dipertahankan**: ﴿أَحَطْتُ﴾، ﴿بَسَطْتَ﴾، ﴿فَرَّطْتُ﴾، ﴿فَرَّطْتُمْ﴾.',
 contoh:[{ayat:'لَئِنْ بَسَطْتَ إِلَيَّ يَدَكَ',hl:'بَسَطْتَ',surah:'QS. Al-Ma\'idah: 28',ket:'Idgham naqish.'}],
 mindmap:MM('Bait 168',['ط + ت','Idgham naqish'],['Kata',['أَحَطْتُ','بَسَطْتَ','فَرَّطْتُ/مْ']])
});

B({n:169,judul:'نَخْلُقْكُمْ',
 s1:'«نَخْلُقْكُمُ» أَدْغِمْ بِلَا خِلَافِ',s2:'وَلَا تُبْقِ صِفَةً لِلْقَافِ',
 terjemah:'«Nakhluqkum» idghamkanlah tanpa khilaf, dan jangan sisakan sifat qaf.',
 mufradat:[['نَخْلُقْكُمْ','Kami menciptakan kalian','Al-Mursalat: 20'],['وَلَا تُبْقِ صِفَةً','jangan sisakan sifat','idgham kamil']],
 syarah:'﴿أَلَمْ نَخْلُقْكُمْ﴾ diidghamkan **kamil**: qaf melebur sepenuhnya ke kaf **tanpa sisa isti\'la\'**. Penazham menyebutnya "tanpa khilaf", berbeda dengan Ibnul Jazari dalam Muqaddimah («وَالْخُلْفُ بِنَخْلُقْكُمْ وَقَعْ») yang menyebut adanya khilaf.',
 tahqiq:'Kata "tanpa khilaf" di sini tepat untuk **thariq asy-Syathibiyyah**; wajah idgham naqish berasal dari thariq lain dalam an-Nasyr (at-Tabshirah, al-Ghayah).',
 contoh:[{ayat:'أَلَمْ نَخْلُقْكُمْ مِنْ مَاءٍ مَهِينٍ',hl:'نَخْلُقْكُمْ',surah:'QS. Al-Mursalat: 20',ket:'Idgham kamil.'}],
 mindmap:MM('Bait 169',['نَخْلُقْكُمْ','Idgham kamil'],['Bandingkan','Jazariyyah: ada khilaf']),
 syaikh:SYM([{t:'Dua jalur',k:'Jalur asy-Syathibiyyah: idgham kamil (نَخْلُكُّمْ). Jalur ath-Thayyibah (dari riwayat Ibnu Mihran dan Makki) juga meriwayatkan idgham naqish dengan sisa isti\'la\' qaf.'}])
});

BAB({id:'lamal',title:'Lam Ta\'rif',ar:'حُكْمُ لَامِ «أَلْ»',from:170,to:173,
 mindmap:MM('Lam al',['Idgham (syamsiyyah)','14 huruf'],['Izhar (qamariyyah)','جَمْعُكَ حَقٌّ خَوْفُهُ أَغِيبُ'],['Tidak sebelum alif'],['Sebelum hamzah washal','Kasrah'])});

B({n:170,judul:'Lam al: dua kelompok',
 s1:'وَاللَّامُ مِنْ «أَلْ» أَدْغِمَنْهَا فِي',s2:'نِصْفٍ مِنَ الْحُرُوفِ دُونَ نِصْفِ',
 terjemah:'Lam pada «al» idghamkanlah pada separuh huruf, tidak pada separuh (yang lain).',
 mufradat:[['اللَّامُ مِنْ «أَلْ»','lam ta\'rif',''],['نِصْفٍ','separuh','14 huruf']],
 syarah:'Lam ta\'rif **diidghamkan** pada **separuh** huruf hijaiyyah (14, syamsiyyah) dan **diizharkan** pada separuh lainnya (14, qamariyyah).',
 contoh:[],
 mindmap:MM('Bait 170',['Separuh','Idgham'],['Separuh','Izhar'])
});

B({n:171,judul:'Huruf izhar lam al',
 s1:'فَأَحْرُفُ الْإِظْهَارِ ذَا التَّرْكِيبِ',s2:'«جَمْعُكَ حَقٌّ خَوْفُهُ أَغِيبُ»',
 terjemah:'Huruf-huruf izhar (terhimpun dalam) susunan ini: «jam\'uka ḥaqqun khaufuhu aghību».',
 mufradat:[['جَمْعُكَ حَقٌّ …','penghimpun','ج م ع ك ح ق خ و ف ه أ غ ي ب']],
 syarah:'Empat belas huruf **izhar** (qamariyyah): **ج م ع ك ح ق خ و ف ه أ غ ي ب**. Huruf selebihnya adalah huruf idgham (syamsiyyah).',
 contoh:[{ayat:'الْحَمْدُ لِلَّهِ',hl:'الْحَمْدُ',surah:'QS. Al-Fatihah: 2',ket:'Izhar qamariyyah.'}],
 mindmap:MM('Bait 171',['Izhar qamariyyah','14 huruf'],['Penghimpun','جَمْعُكَ حَقٌّ خَوْفُهُ أَغِيبُ'])
});

B({n:172,judul:'Qamariyyah dan syamsiyyah',
 s1:'بِالْقَمَرِيَّةِ الَّتِي قَدْ أُظْهِرَتْ',s2:'سَمَّوْا، وَبِالشَّمْسِيَّةِ الَّتْ أُدْغِمَتْ',
 terjemah:'Yang diizharkan mereka namai qamariyyah, dan yang diidghamkan (mereka namai) syamsiyyah.',
 mufradat:[['الْقَمَرِيَّةِ','qamariyyah','seperti الْقَمَر'],['الشَّمْسِيَّةِ','syamsiyyah','seperti الشَّمْس'],['الَّتْ','yang','asalnya الَّتِي']],
 syarah:'Lam yang diizharkan disebut **qamariyyah** (dari الْقَمَر), dan yang diidghamkan disebut **syamsiyyah** (dari الشَّمْس).',
 dhabth:[{l:'الَّتْ',k:'Asalnya الَّتِي; ya\'-nya dibuang dan ta\'-nya disukunkan karena darurat syair.',s:SW(29)}],
 contoh:[{ayat:'وَالشَّمْسِ وَضُحَاهَا ۝ وَالْقَمَرِ إِذَا تَلَاهَا',hl:'وَالشَّمْسِ',surah:'QS. Asy-Syams: 1–2',ket:'Syamsiyyah dan qamariyyah.'}],
 mindmap:MM('Bait 172',['Qamariyyah','Izhar'],['Syamsiyyah','Idgham']),
 syaikh:SYM([{t:'Bait penghimpun',k:'Syamsiyyah terhimpun pada huruf pertama: «طِبْ ثُمَّ صِلْ رُحْمًا تَفُزْ ضِفْ ذَا نِعَمْ …». Qamariyyah: «ابْغِ حَجَّكَ وَخَفْ عَقِيمَهْ».'}])
});

B({n:173,judul:'Lam al tidak sebelum alif',
 s1:'وَلَمْ تَقَعْ ذِي اللَّامُ مِنْ قَبْلِ الْأَلِفْ',s2:'وَقَبْلَ هَمْزِ الْوَصْلِ كَسْرُهَا عُرِفْ',
 terjemah:'Lam ini tidak terletak sebelum alif; dan sebelum hamzah washal, kasrahnya sudah dikenal.',
 mufradat:[['قَبْلِ الْأَلِفْ','sebelum alif','alif tak pernah di awal'],['كَسْرُهَا','kasrahnya','untuk menghindari dua sukun']],
 syarah:'• Lam ta\'rif tidak pernah bertemu **alif**, karena alif tidak pernah di awal kata (bait 15).\n• Bila lam ta\'rif bertemu **hamzah washal** (seperti ﴿الِاسْمُ﴾), lam diberi **kasrah** untuk menghindari bertemunya dua sukun: ﴿بِئْسَ الِاسْمُ الْفُسُوقُ﴾.',
 contoh:[{ayat:'بِئْسَ الِاسْمُ الْفُسُوقُ',hl:'الِاسْمُ',surah:'QS. Al-Hujurat: 11',ket:'Lam diberi kasrah.'}],
 mindmap:MM('Bait 173',['Lam al + alif','Tidak pernah'],['Lam al + hamzah washal','Lam berkasrah'])
});

BAB({id:'waqf',title:'Hukum Waqaf',ar:'أَحْكَامُ الْوَقْفِ',from:174,to:182,
 mindmap:MM('Waqaf',['Asal','Sukun'],['Raum','Dhammah & kasrah'],['Isymam','Dhammah'],['Mawani\'',['Harakat \'aridh','Mim jamak','Ta\' marbuthah (dengan ha\')','Ha\' dhamir (rincian)','يَوْمَئِذٍ، حِينَئِذٍ']],['Washal','Jangan sukunkan; tanwin dibaca'])});

B({n:174,judul:'Asal waqaf adalah sukun',
 s1:'قَدْ جُعِلَ السُّكُونُ أَصْلَ الْوَقْفِ',s2:'فَقِفْ بِهِ حَتْمًا، وَحَيْثُ تُلْفِي',
 terjemah:'Sukun telah dijadikan asal waqaf, maka waqaflah dengannya secara pasti; dan bila engkau dapati …',
 mufradat:[['أَصْلَ الْوَقْفِ','asal waqaf',''],['حَتْمًا','pasti',''],['تُلْفِي','engkau dapati','']],
 syarah:'**Asal waqaf** adalah **sukun**. Waqaf dengan sukun **selalu boleh**. Bila huruf akhirnya berharakat tertentu, ada tambahan wajah (bait 175).',
 contoh:[],
 mindmap:MM('Bait 174',['Asal waqaf','Sukun'],['Selalu boleh']),
 syaikh:SYM([{t:'Asal waqaf',k:'Hukum asal berhenti adalah sukun murni (الْإِسْكَانُ أَصْلُ الْوَقْفِ). Untuk menunjukkan harakat asal, qari\' boleh memakai raum atau isymam.'}])
});

B({n:175,judul:'Raum dan isymam',
 s1:'مُحَرَّكًا بِالضَّمِّ أَوْ بِالْكَسْرِ رُمْ',s2:'وَأَشْمِمَ ايْضًا الَّذِي تَرَاهُ ضُمّْ',
 terjemah:'… (huruf) berharakat dhammah atau kasrah, lakukanlah raum; dan isymamkan pula yang engkau lihat berdhammah.',
 mufradat:[['رُمْ','lakukan raum',''],['أَشْمِمْ','lakukan isymam','']],
 syarah:'• **Raum**: pada huruf **berdhammah** atau **berkasrah**.\n• **Isymam**: hanya pada huruf **berdhammah**.\n• Fathah: **sukun saja**.',
 contoh:[{ayat:'وَإِيَّاكَ نَسْتَعِينُ',hl:'نَسْتَعِينُ',surah:'QS. Al-Fatihah: 5',ket:'Boleh sukun, raum, isymam.'}],
 mindmap:MM('Bait 175',['Raum','Dhammah, kasrah'],['Isymam','Dhammah'],['Fathah','Sukun saja'])
});

B({n:176,judul:'Definisi raum',
 s1:'وَالرَّوْمُ: الِاتْيَانُ بِبَعْضِ الْكَسْرَةِ',s2:'وَقْفًا، وَهَكَذَا بِبَعْضِ الضَّمَّةِ',
 terjemah:'Raum adalah mendatangkan sebagian kasrah saat waqaf, demikian pula sebagian dhammah.',
 mufradat:[['الِاتْيَانُ بِبَعْضِ','mendatangkan sebagian','±1/3 harakat']],
 syarah:'**Raum**: mengucapkan **sebagian** kasrah atau dhammah saat waqaf, dengan suara lirih yang hanya didengar orang dekat.',
 contoh:[],
 mindmap:MM('Bait 176',['Raum','Sebagian harakat'],['Pada','Kasrah, dhammah'])
});

B({n:177,judul:'Definisi isymam',
 s1:'وَضَمُّكَ الشِّفَاهَ مِنْ بُعَيْدِ مَا',s2:'تُسَكِّنُ الْمَضْمُومَ الِاشْمَامُ افْهَمَا',
 terjemah:'Engkau mengatupkan bibir sesaat setelah menyukunkan (huruf) berdhammah: itulah isymam; pahamilah.',
 mufradat:[['ضَمُّكَ الشِّفَاهَ','memonyongkan bibir',''],['مِنْ بُعَيْدِ مَا','sesaat setelah','']],
 syarah:'**Isymam**: memonyongkan kedua bibir **sesaat setelah** huruf berdhammah disukunkan, **tanpa suara**. Hanya terlihat, tidak terdengar.',
 nukilan:[{ar:'وَالْإِشْمَامُ لَا يَكُونُ إِلَّا فِي الْمَضْمُومِ؛ لِأَنَّ الْإِشْمَامَ هُوَ أَنْ تَضُمَّ الشَّفَتَيْنِ بَعْدَ إِسْكَانِ الْحَرْفِ الْمَوْقُوفِ عَلَيْهِ لِيُعْلَمَ أَنَّهُ مَضْمُومٌ فِي الْوَصْلِ',id:'Isymam hanya ada pada huruf berdhammah, karena isymam adalah mengatupkan kedua bibir setelah menyukunkan huruf yang diwaqafkan, agar diketahui bahwa ia berdhammah saat washal.',...K('Syarh Syafiyah Ibn al-Hajib — Ruknuddin al-Astarabadzi',11750,522,'1/525')}],
 contoh:[],
 mindmap:MM('Bait 177',['Isymam',['Bibir maju','Sesudah sukun','Tanpa suara']])
});

B({n:178,judul:'Tanpa raum dan isymam: \'aridh dan mim jamak',
 s1:'فِي عَارِضِ الشَّكْلِ وَمِيمِ الْجَمْعِ لَا',s2:'رَوْمَ وَلَا إِشْمَامَ أَيْضًا دَخَلَا',
 terjemah:'Pada harakat \'aridh dan mim jamak, raum maupun isymam tidak masuk.',
 mufradat:[['عَارِضِ الشَّكْلِ','harakat \'aridh','karena dua sukun'],['مِيمِ الْجَمْعِ','mim jamak','']],
 syarah:'Tidak ada raum dan isymam pada:\n• **Harakat \'aridh** (﴿قُمِ اللَّيْلَ﴾، ﴿وَلَقَدِ اسْتُهْزِئَ﴾): saat waqaf harakatnya hilang.\n• **Mim jamak** (﴿عَلَيْهِمْ﴾، ﴿وَأَنْتُمُ الْأَعْلَوْنَ﴾).',
 nukilan:[{ar:'فَأَمَّا الْحَرَكَةُ الْعَارِضَةُ وَحَرَكَةُ مِيمِ الْجَمْعِ فِي مَذْهَبِ مَنْ ضَمَّهَا فَلَا تَجُوزُ الْإِشَارَةُ إِلَيْهِمَا بِرَوْمٍ وَلَا إِشْمَامٍ لِذَهَابِهِمَا عِنْدَ الْوَقْفِ أَصْلًا',id:'Adapun harakat \'aridh dan harakat mim jamak (menurut yang mendhammahkannya), tidak boleh diisyaratkan dengan raum atau isymam, karena keduanya hilang sama sekali saat waqaf.',...K('Tahbir at-Taysir fil Qira\'at al-\'Asyr — Ibnul Jazari',5556,174,'hlm. 262')}],
 contoh:[{ayat:'قُمِ اللَّيْلَ إِلَّا قَلِيلًا',hl:'قُمِ',surah:'QS. Al-Muzzammil: 2',ket:'Kasrah \'aridh: waqaf sukun saja.'}],
 mindmap:MM('Bait 178',['Tanpa raum & isymam',['Harakat \'aridh','Mim jamak']]),
 syaikh:SYM([{t:'Enam penghalang raum dan isymam',k:'(1) Fathah/nashab; (2) harakat \'aridh (أَفَلَمْ يَيْأَسِ الَّذِينَ، هُمُ الْمُؤْمِنُونَ); (3) kasrah \'aridh pada tanwin \'iwadh (حِينَئِذٍ، يَوْمَئِذٍ); (4) ta\' marbuthah yang diwaqafkan dengan ha\'; (5) mim jamak; (6) ha\' dhamir dengan rincian (bait 180).'}])
});

B({n:179,judul:'Ha\' ta\'nits',
 s1:'كَذَاكَ هَا التَّأْنِيثِ إِنْ بِالْهَاءِ',s2:'أَرَدْتَ وَقْفًا، لَا إِذَا بِالتَّاءِ',
 terjemah:'Demikian pula ha\' ta\'nits bila engkau hendak waqaf dengan ha\', bukan bila dengan ta\'.',
 mufradat:[['هَا التَّأْنِيثِ','ta\' marbuthah',''],['بِالتَّاءِ','dengan ta\'','ta\' mabsuthah']],
 syarah:'**Ta\' marbuthah** yang diwaqafkan dengan **ha\'** (﴿رَحْمَةً﴾ → رَحْمَهْ) tidak menerima raum dan isymam. Adapun yang ditulis **ta\' mabsuthah** dan diwaqafkan dengan **ta\'** (﴿رَحْمَتُ اللَّهِ﴾ → رَحْمَتْ) **boleh** raum dan isymam sesuai harakatnya.',
 nukilan:[{ar:'وَمَا وُقِفَ عَلَيْهِ مِنْ ذَلِكَ بِالْهَاءِ لَمْ يَدْخُلْ فِيهِ رَوْمٌ وَلَا إِشْمَامٌ … فَأَمَّا الْمَرْسُومُ مِنْ ذَلِكَ بِالتَّاءِ فَإِنَّ الرَّوْمَ وَالْإِشْمَامَ يَدْخُلَانِ عَلَيْهِ فِي الْوَقْفِ إِذَا وَقَفْتَ عَلَى الرَّسْمِ',id:'Yang diwaqafkan dengan ha\' tidak dimasuki raum dan isymam … adapun yang ditulis dengan ta\', raum dan isymam masuk padanya saat waqaf bila waqaf mengikuti rasm.',...K('Fath al-Washid fi Syarh al-Qashid — \'Alamuddin as-Sakhawi',880,515,'1/548')}],
 contoh:[{ayat:'رَحْمَتُ اللَّهِ وَبَرَكَاتُهُ',hl:'رَحْمَتُ',surah:'QS. Hud: 73',ket:'Waqaf dengan ta\': boleh raum & isymam.'}],
 mindmap:MM('Bait 179',['Ta\' marbuthah (waqaf ha\')','Tanpa raum & isymam'],['Ta\' mabsuthah (waqaf ta\')','Boleh'])
});

B({n:180,judul:'Ha\' dhamir',
 s1:'فِي هَا الضَّمِيرِ الْمَنْعُ بَعْدَ مَا انْكَسَرْ',s2:'أَوْ ضُمَّ أَوْ أُمَّيْهِمَا قَدِ اشْتَهَرْ',
 terjemah:'Pada ha\' dhamir, larangan (raum dan isymam) sesudah (huruf) yang berkasrah atau berdhammah, atau sesudah "induk" keduanya (ya\' dan wau), adalah pendapat yang masyhur.',
 mufradat:[['هَا الضَّمِيرِ','ha\' kata ganti',''],['أُمَّيْهِمَا','"induk" keduanya','ya\' dan wau sukun']],
 syarah:'Pada **ha\' dhamir**, menurut pendapat **masyhur**, raum dan isymam **dilarang** bila sebelumnya:\n• **kasrah** (﴿بِهِ﴾) atau **ya\' sukun** (﴿فِيهِ﴾، ﴿عَلَيْهِ﴾),\n• **dhammah** (﴿يَرْفَعُهُ﴾) atau **wau sukun** (﴿عَقَلُوهُ﴾).\nSelain itu (sebelumnya fathah, alif, atau sukun shahih: ﴿مِنْهُ﴾، ﴿اجْتَبَاهُ﴾) boleh.',
 contoh:[{ayat:'لَا رَيْبَ فِيهِ',hl:'فِيهِ',surah:'QS. Al-Baqarah: 2',ket:'Didahului ya\' sukun: tanpa raum/isymam.'}],
 mindmap:MM('Bait 180',['Dilarang bila sebelumnya',['Kasrah / ya\'','Dhammah / wau']],['Boleh','Sebelumnya fathah, alif, sukun shahih'])
});

B({n:181,judul:'يَوْمَئِذٍ dan حِينَئِذٍ',
 s1:'«يَوْمَئِذٍ» «حِينَئِذٍ» فِي الْوَقْفِ لَا',s2:'رَوْمَ؛ إِذِ التَّحْرِيكُ عَارِضٌ جَلَا',
 terjemah:'«Yauma\'idzin», «ḥīna\'idzin»: saat waqaf tidak ada raum, karena harakatnya \'aridh yang jelas.',
 mufradat:[['يَوْمَئِذٍ، حِينَئِذٍ','pada hari itu, ketika itu','إِذْ + tanwin \'iwadh'],['عَارِضٌ','\'aridh','']],
 syarah:'Dzal pada **يَوْمَئِذٍ** dan **حِينَئِذٍ** asalnya **sukun** (إِذْ); kasrahnya hanya muncul karena bertemu sukun **tanwin \'iwadh**. Saat waqaf tanwin hilang, dzal kembali sukun, sehingga **tidak ada raum**.',
 nukilan:[{ar:'وَالْإِشَارَةُ فِي يَوْمَئِذٍ مُمْتَنِعَةٌ … لِأَنَّ أَصْلَ الذَّالِ مِنْ يَوْمَئِذٍ سَاكِنَةٌ، وَإِنَّمَا كُسِرَتْ مِنْ أَجْلِ مُلَاقَاتِهَا سُكُونَ التَّنْوِينِ فَلَمَّا وَقَفَ عَلَيْهَا زَالَ الَّذِي مِنْ أَجْلِهِ كُسِرَتْ',id:'Isyarat (raum/isymam) pada يَوْمَئِذٍ terlarang, karena asal dzal pada يَوْمَئِذٍ sukun; ia dikasrahkan hanya karena bertemu sukun tanwin; ketika diwaqafkan, hilanglah sebab kasrahnya.',...NS(623,'2/125')}],
 contoh:[{ayat:'وَأَنْتُمْ حِينَئِذٍ تَنْظُرُونَ',hl:'حِينَئِذٍ',surah:'QS. Al-Waqi\'ah: 84',ket:'Waqaf: sukun saja.'}],
 mindmap:MM('Bait 181',['يَوْمَئِذٍ، حِينَئِذٍ','Kasrah \'aridh'],['Waqaf','Tanpa raum'])
});

B({n:182,judul:'Jangan sukunkan saat washal',
 s1:'وَكُلَّ مَا حُرِّكَ لَا تُسَكِّنَا',s2:'وَصْلًا، وَذَا التَّنْوِينِ فِيهِ نَوِّنَا',
 terjemah:'Setiap yang berharakat jangan engkau sukunkan saat washal, dan yang bertanwin, bacalah tanwinnya.',
 mufradat:[['لَا تُسَكِّنَا','jangan sukunkan',''],['نَوِّنَا','bacalah tanwin','']],
 syarah:'Peringatan: saat **washal**, jangan menyukunkan huruf berharakat, dan jangan membuang **tanwin**. Kesalahan ini sering terjadi ketika qari\' menyambung bacaan dengan gaya waqaf.',
 contoh:[],
 mindmap:MM('Bait 182',['Washal',['Jangan sukunkan','Tanwin dibaca']])
});

BAB({id:'tanbih',title:'Tanbih: Raum & Isymam di Luar Waqaf',ar:'تَنْبِيهٌ',from:183,to:189,
 mindmap:MM('Raum & isymam di luar waqaf',['لَا تَأْمَنَّا','Semua qurra\' (selain Abu Ja\'far)'],['Syu\'bah','لَدُنِي (Al-Kahf)'],['Idgham kabir Abu \'Amr',['Seperti waqaf','Isymam terlarang pada ب م ف']],['Waktu isymam','Bersamaan dengan sukun'])});

B({n:183,judul:'Raum dan isymam saat washal',
 s1:'وَالرَّوْمُ وَالْإِشْمَامُ فِي الْوَصْلِ وَفِي',s2:'غَيْرِ الْأَخِيرِ اسْتُعْمِلَا فِي أَحْرُفِ',
 terjemah:'Raum dan isymam dipakai juga saat washal dan pada (huruf) selain huruf terakhir, pada beberapa huruf (tertentu):',
 mufradat:[['فِي الْوَصْلِ','saat washal',''],['غَيْرِ الْأَخِيرِ','selain huruf akhir','di tengah kata']],
 syarah:'Selain saat waqaf, raum dan isymam juga dipakai **saat washal** dan **di tengah kata** pada tempat-tempat tertentu, dirinci pada bait-bait berikut.',
 dhabth:[{l:'غَيْرِ الْأَخِيرِ',k:'Maksudnya: pada selain huruf terakhir kata.',s:SW(30)}],
 contoh:[],
 mindmap:MM('Bait 183',['Raum & isymam',['Saat washal','Di tengah kata']])
});

B({n:184,judul:'لَا تَأْمَنَّا',
 s1:'فَبِهِمَا لِلْكُلِّ فَاقْرَأَنَّا',s2:'بِالْحَتْمِ فِي «مَا لَكَ لَا تَأْمَنَّا»',
 terjemah:'Maka dengan keduanya, bagi semua (qurra\'), bacalah secara pasti pada «mā laka lā ta\'mannā».',
 mufradat:[['لِلْكُلِّ','bagi semua qurra\'','selain Abu Ja\'far'],['بِالْحَتْمِ','secara pasti','salah satu dari dua']],
 syarah:'Pada ﴿مَا لَكَ لَا تَأْمَنَّا﴾ (Yusuf: 11), kata ini asalnya **تَأْمَنُنَا** (dua nun). Semua qurra\' (selain Abu Ja\'far) wajib membacanya dengan salah satu dari dua wajah:\n• **Isymam**: idgham nun pertama ke nun kedua disertai isyarat dhammah dengan bibir.\n• **Raum** (disebut juga ikhfa\'/ikhtilas): mengucapkan sebagian dhammah nun pertama tanpa idgham sempurna.\nIni berlaku juga bagi **Hafsh**.',
 nukilan:[{ar:'وَالرَّوْمُ: وَقَعَ فِي وَسَطِ كَلِمَةٍ وَاحِدَةٍ فِي الْقُرْآنِ الْكَرِيمِ، وَهِيَ قَوْلُهُ تَعَالَى: مَا لَكَ لَا تَأْمَنَّا [يُوسُف: ١١]. وَكَيْفِيَّةُ النُّطْقِ فِي هَذَا الْمَوْضِعِ: إِخْفَاءُ حَرَكَةِ النُّونِ الْأُولَى بِالْإِظْهَارِ وَالِاخْتِلَاسِ',id:'Raum terjadi di tengah satu kata dalam Al-Qur\'an, yaitu مَا لَكَ لَا تَأْمَنَّا (Yusuf: 11). Cara mengucapkannya: menyamarkan harakat nun pertama dengan izhar dan ikhtilas.',...K('Al-Qaul as-Sadid fi \'Ilm at-Tajwid — \'Ali Allah Abul Wafa',38025,111,'hlm. 126')}],
 contoh:[{ayat:'قَالُوا يَا أَبَانَا مَا لَكَ لَا تَأْمَنَّا عَلَى يُوسُفَ',hl:'تَأْمَنَّا',surah:'QS. Yusuf: 11',ket:'Hafsh: isymam (didahulukan) atau raum.'}],
 mindmap:MM('Bait 184',['لَا تَأْمَنَّا','Asal: تَأْمَنُنَا'],['Wajib salah satu',['Isymam + idgham','Raum (ikhtilas)']],['Termasuk Hafsh']),
 syaikh:SYM([{t:'Waktu isymam pada لَا تَأْمَنَّا',k:'Mutaqaddimin (seperti Makki dan ad-Dani) melakukan isymam setelah idgham dimulai; muta\'akhkhirin (seperti ath-Thibi dan al-Ja\'bari) melakukannya bersamaan dengan idgham (مُقَارِنًا لِلتَّسْكِينِ). Lihat bait 189.'}])
});

B({n:185,judul:'Isymam Syu\'bah pada لَدُنِي',
 s1:'وَشُعْبَةٌ أَشَمَّ فِي «لَدُنِي» لَدَى',s2:'«كَهْفٍ»، وَعَنْهُ الرَّوْمُ فِيهِ وَرَدَا',
 terjemah:'Syu\'bah melakukan isymam pada «ladunī» di (surah) al-Kahf, dan darinya juga diriwayatkan raum padanya.',
 mufradat:[['شُعْبَةٌ','perawi \'Ashim',''],['لَدُنِي','dari sisiku','Al-Kahf: 76'],['وَرَدَا','diriwayatkan','']],
 syarah:'**Syu\'bah** membaca ﴿مِنْ لَدُنِي﴾ (Al-Kahf: 76) dengan nun ringan, dan dhammah dal dibaca dengan **isymam**; diriwayatkan pula darinya **raum**.\n\n**Hafsh** membaca ﴿مِنْ لَدُنِّي﴾ dengan nun bertasydid, tanpa isymam.',
 tahqiq:'Syu\'bah juga memiliki isymam pada ﴿مِنْ لَدُنْهُ﴾ di awal Al-Kahf (ayat 2), dengan dal disukunkan dan diisymam dhammah. Transkrip Syaikh menyebut tempat ini.',
 contoh:[{ayat:'قَدْ بَلَغْتَ مِنْ لَدُنِّي عُذْرًا',hl:'لَدُنِّي',surah:'QS. Al-Kahf: 76',ket:'Hafsh: لَدُنِّي; Syu\'bah: لَدُنِي dengan isymam/raum.'}],
 mindmap:MM('Bait 185',['Syu\'bah','لَدُنِي (Al-Kahf: 76)'],['Wajah',['Isymam','Raum']],['Hafsh','لَدُنِّي, tanpa isymam'])
});

B({n:186,judul:'Idgham kabir Abu \'Amr seperti waqaf',
 s1:'وَكُلُّ مَا أَدْغَمَهُ فَتَى الْعَلَا',s2:'فَهْوَ كَمَوْقُوفٍ عَلَيْهِ مُسْجَلَا',
 terjemah:'Setiap yang diidghamkan oleh Putra al-\'Ala\' (Abu \'Amr), ia seperti huruf yang diwaqafkan, secara mutlak.',
 mufradat:[['فَتَى الْعَلَا','Putra al-\'Ala\'','Abu \'Amr'],['كَمَوْقُوفٍ عَلَيْهِ','seperti diwaqafkan','']],
 syarah:'Huruf yang diidghamkan dalam **idgham kabir** Abu \'Amr dihukumi **seperti huruf yang diwaqafkan**: ia boleh disukunkan murni, diraum, atau diisymam.',
 contoh:[],
 mindmap:MM('Bait 186',['Idgham kabir','Seperti waqaf'])
});

B({n:187,judul:'Raum dan isymam dalam idgham kabir',
 s1:'فَمَا يُرَى بِالرَّوْمِ وَالْإِشْمَامِ',s2:'وَقْفًا يَسُوغُ مَعْ ذَا الْإِدْغَامِ',
 terjemah:'Maka apa yang dibolehkan dengan raum dan isymam saat waqaf, boleh pula bersama idgham ini.',
 mufradat:[['يَسُوغُ','boleh','']],
 syarah:'Konsekuensinya: setiap kata yang boleh **raum** dan **isymam** saat waqaf, boleh pula pada **idgham kabir** Abu \'Amr. Raum di sini sebenarnya menjadikan idgham tidak sempurna (ikhfa\').',
 contoh:[],
 mindmap:MM('Bait 187',['Idgham kabir',['Raum boleh','Isymam boleh']])
});

B({n:188,judul:'Isymam terlarang pada ba\', mim, fa\'',
 s1:'لَكِنَّ الِاشْمَامَ مَعَ الْبَاءِ وَمَعْ',s2:'مِيمٍ وَفَا حَالَةَ الِادْغَامِ امْتَنَعْ',
 terjemah:'Akan tetapi isymam bersama ba\', mim, dan fa\', dalam keadaan idgham, terlarang.',
 mufradat:[['الْبَاءِ، الْمِيمِ، الْفَا','ba\', mim, fa\'','huruf bibir']],
 syarah:'Isymam **tidak mungkin** dalam idgham kabir bila huruf yang terlibat adalah **ba\', mim, atau fa\'**, karena huruf-huruf ini diucapkan dengan bibir, sehingga isyarat bibir isymam tidak bisa dibedakan: ﴿يُعَذِّبُ مَنْ﴾، ﴿أَعْلَمُ بِمَا﴾.',
 contoh:[],
 mindmap:MM('Bait 188',['Isymam terlarang',['ب','م','ف']],['Sebab','Huruf bibir'])
});

B({n:189,judul:'Waktu isymam di luar waqaf',
 s1:'وَاشْمِمْ بِغَيْرِ الْوَقْفِ فِيمَا ذُكِرَا',s2:'مُقَارِنَ التَّسْكِينِ لَا مُؤَخَّرَا',
 terjemah:'Lakukan isymam di luar waqaf pada (tempat-tempat) yang disebut, bersamaan dengan penyukunan, bukan diakhirkan.',
 mufradat:[['مُقَارِنَ التَّسْكِينِ','bersamaan dengan sukun',''],['لَا مُؤَخَّرَا','tidak diakhirkan','']],
 syarah:'Isymam **di luar waqaf** (seperti pada ﴿لَا تَأْمَنَّا﴾ dan idgham kabir) dilakukan **bersamaan** dengan penyukunan huruf, **bukan sesudahnya**. Berbeda dengan isymam saat waqaf, yang dilakukan sesaat sesudah sukun (bait 177).',
 contoh:[],
 mindmap:MM('Bait 189',['Isymam saat waqaf','Sesudah sukun'],['Isymam di luar waqaf','Bersamaan dengan sukun']),
 syaikh:SYM([{t:'Ragam isymam dalam Al-Qur\'an',k:'(1) Isymam akhir kata saat waqaf (نَسْتَعِينُ); (2) isymam di tengah kata pada لَا تَأْمَنَّا; (3) isymam harakat fi\'il majhul (قِيلَ، غِيضَ، حِيلَ); (4) isymam Syu\'bah pada مِنْ لَدُنْهُ; (5) isymam Ibnu Wardan pada لِلْمَلَائِكَةُ اسْجُدُوا; (6) isymam dalam idgham as-Susi (حَيْثُ شِئْتُمَا).'}])
});

BAB({id:'khatimah',title:'Khatimah',ar:'الْخَاتِمَةُ',from:190,to:193,
 mindmap:MM('Khatimah',['Tahun selesai',['Pertengahan Jumada al-Akhirah','هِدَايَاتٍ عَلِيمٍ ظَاهِرَهْ = 975 H']],['Hamdalah'],['Shalawat & salam'])});

B({n:190,judul:'Tahun penulisan',
 s1:'وَتَمَّ فِي نِصْفِ جُمَادَى الْآخِرَهْ',s2:'عَامَ «هِدَايَاتٍ عَلِيمٍ ظَاهِرَهْ»',
 terjemah:'Nazham ini selesai pada pertengahan Jumada al-Akhirah, tahun «hidāyātin \'alīmin ẓāhirah».',
 mufradat:[['نِصْفِ جُمَادَى الْآخِرَهْ','pertengahan Jumada al-Akhirah',''],['هِدَايَاتٍ عَلِيمٍ ظَاهِرَهْ','petunjuk-petunjuk Yang Maha Mengetahui yang nyata','kode jummal']],
 syarah:'Tahun selesai dikodekan dengan **hisab jummal** pada huruf pertama tiap kata: **هـ** (5) + **ع** (70) + **ظ** (900) = **975 H**, empat tahun sebelum wafatnya penazham (979 H).',
 contoh:[],
 mindmap:MM('Bait 190',['Selesai','Pertengahan Jumada al-Akhirah'],['Jummal',['هـ = 5','ع = 70','ظ = 900','= 975 H']]),
 syaikh:SYM([{t:'Hisab jummal',k:'هـ = 5, ع = 70, ظ = 900; jumlahnya 975. Al-Mufid selesai pada pertengahan Jumada al-Akhirah 975 H.'}])
});

B({n:191,judul:'Hamdalah penutup',
 s1:'وَالْحَمْدُ لِلَّهِ الَّذِي مَنَّ بِمَا',s2:'أَرْشَدَنَا بِهِ وَجَادَ كَرَمَا',
 terjemah:'Segala puji bagi Allah yang telah memberi karunia berupa apa yang dengannya Dia membimbing kami, dan Dia telah bermurah hati.',
 mufradat:[['مَنَّ','memberi karunia',''],['أَرْشَدَنَا بِهِ','membimbing kami dengannya',''],['جَادَ كَرَمَا','bermurah hati','']],
 syarah:'Penazham menutup dengan **hamdalah** atas bimbingan dan kemurahan Allah, sebagaimana ia membuka dengan hamdalah.',
 dhabth:[{l:'أَرْشَدَنَا بِهِ',k:'Naskah **ظ**: «أَرْشَدَنَا لَهُ».',s:SW(31)}],
 contoh:[],
 mindmap:MM('Bait 191',['Hamdalah penutup'],['Atas bimbingan & kemurahan'])
});

B({n:192,judul:'Shalawat dan salam penutup',
 s1:'ثُمَّ الصَّلَاةُ مَعْ سَلَامٍ أَبَدَا',s2:'مِنْهُ عَلَى الَّذِي بِهِ الْخَلْقُ هُدَى',
 terjemah:'Kemudian shalawat beserta salam selama-lamanya dari-Nya atas (Nabi) yang dengannya makhluk mendapat petunjuk,',
 mufradat:[['مَعْ سَلَامٍ','beserta salam','digabung'],['أَبَدَا','selamanya','']],
 syarah:'Shalawat dan **salam digabung** kembali, sejalan dengan pembukaan (bait 4).',
 dhabth:[{l:'ثُمَّ الصَّلَاةُ',k:'Naskah **م**: «ثُمَّ صَلَاةٌ».',s:SW(32)}],
 contoh:[],
 mindmap:MM('Bait 192',['Shalawat + salam','Selamanya'],['Nabi','Sebab hidayah makhluk'])
});

B({n:193,judul:'Nabi, keluarga, dan sahabat',
 s1:'مُحَمَّدٍ خَيْرِ الْوَرَى وَالْآلِ',s2:'وَالصَّحْبِ مَا تَلَا الْقُرْآنَ تَالِ',
 terjemah:'… Muhammad, makhluk terbaik, juga keluarga dan sahabat, selama ada pembaca yang membaca Al-Qur\'an.',
 mufradat:[['خَيْرِ الْوَرَى','makhluk terbaik',''],['مَا تَلَا … تَالِ','selama pembaca membaca','ungkapan selamanya']],
 syarah:'Penutup nazham: shalawat atas **Nabi Muhammad ﷺ**, keluarga, dan sahabat, **selama Al-Qur\'an masih dibaca**, yakni selamanya.',
 contoh:[],
 mindmap:MM('Bait 193',['Shalawat',['Nabi Muhammad','Keluarga','Sahabat']],['Durasi','Selama Al-Qur\'an dibaca']),
 syaikh:SYM([{t:'Nasihat penutup daurah',k:'Syaikh mengkritik ijazah kilat (misalnya ijazah sanad Al-Fatihah saja bagi yang belum khatam 30 juz di hadapan guru mutqin) dan peniruan gaya bacaan media sosial yang dibuat-buat. Al-Qur\'an diambil melalui musyafahah dan talaqqi. Daurah ditutup dengan ijazah \'ammah manzhumah al-Mufid dari Syaikh kepada peserta.'}])
});

T.quiz=[
 {n:9,q:'Mengapa huruf hijaiyyah berjumlah 29, sedangkan huruf abjad tulisan hanya 28?',o:['Karena lam-alif dihitung','Karena hamzah dan alif dihitung dua huruf, padahal hamzah tidak punya bentuk sendiri','Karena ta\' marbuthah','Karena huruf far\'iyyah'],k:1,why:'Hamzah dan alif dua huruf berbeda; hamzah ditulis dengan bentuk pinjaman.'},
 {n:10,q:'Menurut ath-Thibi, huruf pertama hijaiyyah disebut "alif" secara …',o:['Hakikat','Majaz','Isytirak','Taghlib'],k:1,why:'«لَكِنْ سُمِّيَتْ بِأَلِفٍ مَجَازًا»: karena hamzah di awal kata ditulis dengan bentuk alif.'},
 {n:20,q:'Bila diminta mengucapkan bunyi alif, jawabannya adalah …',o:['"alif"','"lā"','"a"','"hamzah"'],k:1,why:'«يَقُولُ: لَا» — alif dibantu lam karena tidak bisa diucapkan sendirian.'},
 {n:23,q:'Pada huruf muqaththa\'ah (الر، حم، طه), Al-Qur\'an datang dengan dialek …',o:['Mad dengan hamzah (rā\')','Qashr tanpa hamzah (rā)','Imalah','Isymam'],k:1,why:'«وَلُغَةُ الْقَصْرِ بِهَا الذِّكْرُ وَرَدْ».'},
 {n:24,q:'Nama huruf ز yang TIDAK benar adalah …',o:['zāy','zā\'','zayy','zain'],k:3,why:'«وَجَاءَ زَيٌّ دُونَ زَيْنٍ».'},
 {n:31,q:'Dari mana angka "16 keadaan" huruf diperoleh?',o:['4 harakat × 4 makhraj','4 keadaan huruf × 4 keadaan huruf sebelumnya','16 huruf syamsiyyah','2 × 8 huruf far\'iyyah'],k:1,why:'Empat keadaan (sukun, fathah, kasrah, dhammah) dikalikan empat keadaan huruf sebelumnya.'},
 {n:37,q:'Contoh hamzah bertasydid yang disebut ath-Thibi adalah …',o:['يَسْتَهْزِئُونَ','سُؤَّال','بَرِيئُونَ','النَّبِيُّ'],k:1,why:'«مِثَالُ هَمْزٍ شَدَّدُوا: سُؤَّالُ، وَلَيْسَ فِي الذِّكْرِ لَهُ مِثَالُ».'},
 {n:45,q:'Huruf far\'iyyah yang ditambahkan ath-Thibi dengan ungkapan «قُلْتُ … فِيمَا يَظْهَرُ» adalah …',o:['Nun mukhfah','Mim mukhfah','Alif mumalah','Hamzah musahhalah'],k:1,why:'«قُلْتُ: كَذَاكَ الْمِيمُ فِيمَا يَظْهَرُ».'},
 {n:51,q:'Satu-satunya huruf yang harakatnya boleh dipanjangkan hingga melahirkan huruf mad adalah …',o:['Ha\' dhamir','Mim jamak','Ta\' marbuthah','Hamzah washal'],k:0,why:'«أَعْنِي بِهِ هَاءَ الضَّمِيرِ» (mad shilah).'},
 {n:54,q:'Perbedaan raum dan ikhtilas yang benar adalah …',o:['Raum saat washal, ikhtilas saat waqaf','Raum mengambil sebagian kecil harakat saat waqaf; ikhtilas sebagian besar harakat saat washal','Keduanya sama persis','Ikhtilas hanya pada fathah'],k:1,why:'An-Nasyr dan al-Ja\'bari: raum khusus waqaf, yang tersisa sedikit; ikhtilas saat washal, yang tersisa lebih banyak.'},
 {n:60,q:'Dhammah sempurna dengan cara …',o:['Membuka mulut','Menurunkan rahang','Memonyongkan kedua bibir','Menekan lidah ke langit-langit'],k:2,why:'«إِلَّا بِضَمِّ الشَّفَتَيْنِ ضَمَّا».'},
 {n:68,q:'Mengapa ath-Thibi menilai naqsh (mengurangi harakat) lebih buruk dari lahn jali?',o:['Karena naqsh mengubah zat huruf, sedangkan lahn mengubah sifatnya','Karena naqsh membatalkan shalat','Karena lahn hanya pada huruf mad','Karena naqsh selalu disengaja'],k:0,why:'«إِذْ هُوَ تَغْيِيرٌ لِذَاتِ الْحَرْفِ، وَاللَّحْنُ تَغْيِيرٌ لَهُ بِالْوَصْفِ».'},
 {n:79,q:'Bagaimana Hafsh waqaf pada وَكَأَيِّنْ?',o:['وَكَأَيْ','وَكَأَيِّنْ (dengan nun)','وَكَأَيِّ','Tidak boleh waqaf'],k:1,why:'Jumhur termasuk Hafsh waqaf dengan nun mengikuti rasm; Abu \'Amr waqaf وَكَأَيْ.'},
 {n:80,q:'Nun taukid yang ditulis seperti tanwin terdapat pada …',o:['لَيُسْجَنَنَّ dan لَنَسْفَعًا','وَلَيَكُونًا dan لَنَسْفَعًا','إِذًا dan كَأَيِّنْ','لَتُبْلَوُنَّ dan وَلَيَكُونًا'],k:1,why:'«وَالنُّونُ لِلتَّوْكِيدِ مِنْ يَكُونَا وَنَسْفَعًا قَدْ صُوِّرَتْ تَنْوِينَا».'},
 {n:85,q:'Saat memulai dengan امْشُوا, hamzah washal dibaca …',o:['Dhammah, karena huruf ketiganya berdhammah','Kasrah, karena dhammahnya \'aridh','Fathah','Sukun'],k:1,why:'«إِلَّا أَنْ يُضَمَّ ثَالِثُهُ ضَمًّا لُزُومًا»: dhammah pada امْشُوا tidak lazim.'},
 {n:87,q:'Apa yang terjadi bila hamzah istifham masuk pada hamzah washal fi\'il (seperti أَصْطَفَى)?',o:['Hamzah washal diibdalkan','Hamzah washal ditashil','Hamzah washal dibuang','Keduanya dibaca'],k:2,why:'«إِنْ كَانَ هَمْزَ الْ وَإِلَّا فَاحْذِفَا».'},
 {n:95,q:'Panjang mad lazim mutsaqqal dibanding mukhaffaf menurut ath-Thibi adalah …',o:['Mutsaqqal lebih panjang','Mukhaffaf lebih panjang','Sama','Tergantung qari\''],k:2,why:'«وَسَوِّ بَيْنَ مُدْغَمٍ مُثَقَّلِ وَمُظْهَرٍ مُخَفَّفٍ عَلَى الْجَلِي».'},
 {n:97,q:'Mengapa mad tetap ada pada وَلَا تَّيَمَّمُوا menurut al-Bazzi?',o:['Karena idgham ta\' datang belakangan atas mad','Karena hamzah sesudahnya','Karena waqaf','Karena huruf lin'],k:0,why:'«لِأَنَّ الِادْغَامَ عَلَى الْمَدِّ طَرَا».'},
 {n:100,q:'Raum pada mad \'aridh hanya boleh dengan …',o:['Thul','Tawassuth','Qashr','Ketiganya'],k:2,why:'«وَاقْصُرْ مَعَ الرَّوْمِ».'},
 {n:101,q:'Waqaf pada السَّمَاءِ dengan qashr dua harakat hukumnya …',o:['Boleh dengan raum','Boleh dengan sukun','Tidak boleh, karena itu muttashil','Wajib'],k:2,why:'«فَالْوَقْفُ مُطْلَقًا بِمَدٍّ حُتِمَا».'},
 {n:113,q:'Menurut an-Nasyr (sebagaimana dinukil ath-Thibi), huruf lin pada \'ain (Maryam, Asy-Syura) mendapat …',o:['Hanya 6','4 atau 6','Tiga wajah (2, 4, 6) seperti \'aridh','Hanya 2'],k:2,why:'«وَالنَّشْرُ سَوَّى بَيْنَ عَارِضٍ … وَبَيْنَ مَا قَدْ لَزِمَا».'},
 {n:114,q:'Pada ﴿اشْتَرَوُا الضَّلَالَةَ﴾, wau lin saat washal dibaca …',o:['Dibuang','Dipanjangkan','Dhammah','Kasrah'],k:2,why:'«فَالْوَاوَ ضُمَّ وَاكْسِرِ الْيَا».'},
 {n:120,q:'Menurut bait 120, mim hasil qalb diucapkan dengan …',o:['Izhar','Ikhfa\' dan ghunnah','Idgham','Tanpa ghunnah'],k:1,why:'«وَأَخْفِ بِالْغُنَّةِ تِلْكَ الْمِيمَا».'},
 {n:134,q:'Koreksi muhaqqiq (Suwaid, mengikuti al-Mutawalli) tentang isti\'la\' pada huruf berkasrah adalah …',o:['Isti\'la\' hilang sama sekali','Isti\'la\' melemah tetapi tidak hilang','Isti\'la\' justru menguat','Huruf berkasrah menjadi tipis seperti istifal'],k:1,why:'Catatan kaki no. 24: kasrah melemahkan isti\'la\' tetapi tidak menghapusnya.'},
 {n:149,q:'Siapa yang berpendapat alif selalu tipis, dan siapa yang membantahnya dalam an-Nasyr?',o:['Ibnul Jazari; al-Ja\'bari','Al-Ja\'bari; Ibnul Jazari','Makki; ad-Dani','Asy-Syathibi; as-Sakhawi'],k:1,why:'«وَأَطْلَقَ التَّرْقِيقَ فِيهَا الْجَعْبَرِي، وَرَدَّهُ فِي نَشْرِهِ ابْنُ الْجَزَرِي».'},
 {n:169,q:'Bagaimana ath-Thibi menghukumi نَخْلُقْكُمْ?',o:['Idgham naqish','Izhar','Idgham kamil tanpa khilaf','Dua wajah'],k:2,why:'«نَخْلُقْكُمُ أَدْغِمْ بِلَا خِلَافِ، وَلَا تُبْقِ صِفَةً لِلْقَافِ».'},
 {n:179,q:'Pada kata manakah raum dan isymam BOLEH saat waqaf?',o:['رَحْمَةً (waqaf رَحْمَهْ)','رَحْمَتُ اللَّهِ (waqaf رَحْمَتْ)','عَلَيْهِمْ','يَوْمَئِذٍ'],k:1,why:'Ta\' mabsuthah yang diwaqafkan dengan ta\' menerima raum dan isymam.'},
 {n:184,q:'Bagi Hafsh, ﴿لَا تَأْمَنَّا﴾ dibaca dengan …',o:['Idgham murni tanpa isyarat','Izhar dua nun','Isymam atau raum','Imalah'],k:2,why:'«فَبِهِمَا لِلْكُلِّ فَاقْرَأَنَّا بِالْحَتْمِ فِي مَا لَكَ لَا تَأْمَنَّا».'},
 {n:190,q:'Kode «هِدَايَاتٍ عَلِيمٍ ظَاهِرَهْ» dalam hisab jummal menunjukkan tahun …',o:['910 H','975 H','979 H','833 H'],k:1,why:'هـ 5 + ع 70 + ظ 900 = 975.'}
];

MAKTABAH.add(T);

})();
