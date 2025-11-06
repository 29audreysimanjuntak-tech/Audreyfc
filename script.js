document.addEventListener('DOMContentLoaded', () => {
    const colorButtons = document.querySelectorAll('.color-btn');
    const colorSelectionSection = document.querySelector('.color-selection');
    const resultSection = document.getElementById('personality-result');
    const resultTitle = document.getElementById('result-title');
    const resultDescription = document.getElementById('result-description');
    const backButton = document.getElementById('back-btn');
    const header = document.querySelector('header');
    const footer = document.querySelector('footer');

    // Data Kepribadian (Tidak ada perubahan)
    const personalityData = {
        merah: { title: "Merah: Si Pemberani dan Penuh Gairah 🔥", description: "Anda adalah sosok yang penuh energi, berani, dan memiliki gairah hidup yang tinggi. Anda cenderung menjadi pemimpin, berani mengambil risiko, dan sangat fokus pada tujuan. Namun, Anda juga bisa menjadi impulsif dan cepat marah." },
        biru: { title: "Biru: Si Tenang dan Penganalisis 🌊", description: "Anda adalah orang yang damai, dapat diandalkan, dan sangat menghargai keharmonisan. Anda logis, tenang dalam tekanan, dan memiliki kemampuan komunikasi yang baik. Anda cenderung menjadi perfeksionis dan terkadang emosional." },
        hijau: { title: "Hijau: Si Harmonis dan Pencinta Keseimbangan 🌱", description: "Anda mencintai alam, kedamaian, dan stabilitas. Anda adalah pendengar yang baik, ramah, dan sangat membumi. Anda menghargai komunitas dan loyalitas. Kelemahan Anda mungkin adalah sifat terlalu pasif atau menghindari konflik." },
        kuning: { title: "Kuning: Si Optimis dan Kreatif 🌟", description: "Anda adalah pribadi yang ceria, optimis, dan selalu melihat sisi positif. Anda memiliki pikiran yang tajam, sangat kreatif, dan suka menjadi pusat perhatian. Anda mungkin cenderung kurang fokus dan terlalu analitis." },
        ungu: { title: "Ungu: Si Misterius dan Visioner 🔮", description: "Anda adalah pribadi yang unik, imajinatif, dan memiliki kedalaman spiritual. Anda memiliki standar yang tinggi, mandiri, dan sering dianggap sebagai pemikir yang maju (visioner). Anda bisa menjadi tertutup dan sensitif." },
        hitam: { title: "Hitam: Si Elegan dan Berwibawa 🖤", description: "Anda memancarkan wibawa, kekuatan, dan keanggunan. Anda mandiri, tegas, dan seringkali melindungi diri dengan lapisan misterius. Anda menghargai kontrol dan terkadang dapat terlihat mengintimidasi atau terlalu serius." },
        putih: { title: "Putih: Si Murni dan Minimalis ✨", description: "Anda adalah pribadi yang lugas, teratur, dan mencintai kebersihan serta kesederhanaan. Anda mencari kesempurnaan dan awal yang baru. Terkadang, Anda bisa terlalu kritis atau kaku." },
        oranye: { title: "Oranye: Si Antusias dan Sosial 🧡", description: "Anda penuh semangat, ramah, dan suka bersosialisasi. Anda kreatif, petualang, dan membawa kehangatan ke mana pun Anda pergi. Anda mungkin cenderung impulsif dan mudah bosan." },
        pink: { title: "Pink: Si Lembut dan Penuh Kasih Sayang 💕", description: "Anda adalah pribadi yang lembut, penyayang, dan sangat empatik. Anda mencari keharmonisan, keindahan, dan suka merawat orang lain. Anda bisa menjadi naif atau terlalu sensitif." },
        coklat: { title: "Coklat: Si Praktis dan Stabil 🌰", description: "Anda adalah orang yang membumi, dapat diandalkan, dan menghargai keamanan serta kenyamanan. Anda praktis, pekerja keras, dan loyal. Anda mungkin terkadang terlalu serius atau konservatif." },
        abuabu: { title: "Abu-abu: Si Netral dan Analitis 🌫️", description: "Anda adalah pribadi yang seimbang, logis, dan cenderung netral dalam berbagai situasi. Anda bijaksana, tenang, dan memiliki kemampuan analisis yang baik. Anda mungkin terkadang kurang ekspresif atau ragu-ragu." },
        emas: { title: "Emas: Si Mewah dan Penuh Karisma 👑", description: "Anda memancarkan kemewahan, kesuksesan, dan karisma. Anda ambisius, murah hati, dan sering menjadi inspirasi bagi orang lain. Anda mungkin terkadang terlalu berorientasi pada status atau materialistis." },
        toska: { title: "Toska: Si Inovatif dan Komunikatif 💎", description: "Anda memiliki jiwa yang bebas, inovatif, dan sangat ekspresif. Anda adalah komunikator yang hebat, intuitif, dan suka mencari keunikan. Anda bisa menjadi idealis dan sulit dimengerti." },
        navy: { title: "Navy: Si Berwibawa dan Terpercaya ⚓", description: "Anda adalah pribadi yang terpercaya, bertanggung jawab, dan memiliki integritas tinggi. Anda serius, konservatif, dan menghargai tradisi. Anda mungkin terkadang terlalu kaku atau kurang fleksibel." },
        marun: { title: "Marun: Si Penuh Gairah dan Berkelas 🍷", description: "Anda memancarkan keanggunan, kekuatan, dan gairah yang lebih matang daripada merah. Anda adalah pribadi yang berkelas, bertekad, dan memiliki selera yang tinggi. Anda bisa menjadi sombong atau dominan." },
        lime: { title: "Lime: Si Enerjik dan Segar 🍏", description: "Anda adalah pribadi yang ceria, energik, dan membawa kesegaran. Anda suka tantangan baru, spontan, dan memiliki selera humor yang baik. Anda mungkin terkadang terlalu impulsif atau mudah bosan." },
        
        silver: { title: "Silver: Si Futuristik dan Penuh Gaya ⚙️", description: "Anda adalah sosok modern, terorganisir, dan memiliki aura keanggunan yang dingin. Anda praktis, mandiri, dan selalu mengikuti tren, namun Anda bisa menjadi sedikit emosional dan sulit didekati." },
        teal: { title: "Teal: Si Kreatif dan Spiritual 🏞️", description: "Anda menggabungkan ketenangan biru dan pembaharuan hijau. Anda sangat kreatif, memiliki pemikiran yang spiritual, dan tenang. Anda cenderung idealis, introspektif, dan memiliki kemampuan artistik yang tinggi." },
        indigo: { title: "Indigo: Si Bijaksana dan Intuitif 🌌", description: "Anda memiliki kebijaksanaan mendalam, sangat intuitif, dan seringkali memiliki pandangan filosofis tentang hidup. Anda bisa menjadi pemimpin yang berwibawa namun juga sensitif dan membutuhkan waktu sendiri." },
        magenta: { title: "Magenta: Si Non-konformis dan Penuh Semangat 🌸", description: "Anda adalah pribadi yang tidak biasa (non-konformis), imajinatif, dan selalu bersemangat untuk perubahan. Anda memiliki hasrat kuat untuk membantu orang lain dan menonjol, namun bisa menjadi dramatis dan terlalu menuntut." },
        coral: { title: "Coral: Si Hangat dan Optimis 🍑", description: "Anda adalah pribadi yang hangat, ramah, dan sangat optimis. Anda menghargai hubungan, suka bersenang-senang, dan selalu mendukung orang lain. Anda mungkin terkadang terlalu bergantung pada persetujuan orang lain." },
        khaki: { title: "Khaki: Si Praktis dan Realistis 🧭", description: "Anda adalah orang yang sangat praktis, stabil, dan realis. Anda menghargai kesederhanaan, disiplin, dan etos kerja yang kuat. Anda mungkin terkadang terlalu hati-hati atau enggan mengambil risiko." },
        beige: { title: "Beige: Si Tenang dan Dapat Diandalkan 🍞", description: "Anda melambangkan ketenangan, kesederhanaan, dan keandalan. Anda membumi, efisien, dan cenderung menghindari hal-hal yang mencolok. Anda bisa menjadi sedikit konservatif dan kurang spontan." },
        violet: { title: "Violet: Si Unik dan Penuh Imajinasi 💜", description: "Anda sangat artistik, unik, dan memiliki imajinasi yang hidup. Anda mencari inspirasi spiritual dan memiliki empati yang besar. Anda terkadang bisa tersesat dalam lamunan atau kurang praktis." },
        cyan: { title: "Cyan: Si Jernih dan Terbuka 🌬️", description: "Anda adalah pribadi yang jujur, terbuka, dan memiliki kejernihan pikiran. Anda komunikator yang baik dan cenderung berpikiran maju. Anda mungkin terkadang dingin atau terpisah secara emosional." },
        zaitun: { title: "Zaitun: Si Penuh Kedewasaan dan Perdamaian 🌿", description: "Anda melambangkan kedewasaan, kebijaksanaan, dan harmoni. Anda tenang, terorganisir, dan fokus pada tujuan. Anda cenderung menjadi mediator yang hebat namun terkadang terlalu berhati-hati." },
        salmon: { title: "Salmon: Si Motivator dan Penuh Kehangatan 🍣", description: "Anda adalah pribadi yang termotivasi, memberikan dorongan, dan penuh kehangatan emosional. Anda suka menginspirasi orang lain, namun Anda juga bisa menjadi sedikit sombong atau mendominasi." },
        sienna: { title: "Sienna: Si Kuat dan Sensual 🍂", description: "Anda adalah orang yang kuat, membumi, dan menghargai sensualitas serta kenikmatan hidup. Anda memiliki koneksi yang kuat dengan alam dan sejarah. Anda bisa menjadi keras kepala atau terlalu fokus pada masa lalu." },
        krim: { title: "Krim: Si Santai dan Berkelas 🥂", description: "Anda adalah sosok yang santai, berkelas, dan menghargai kenyamanan. Anda praktis, netral, dan memiliki selera yang elegan. Anda mungkin terkadang terlihat pasif atau kurang berenergi." },
        lavender: { title: "Lavender: Si Imajinatif dan Penuh Ketenangan 💭", description: "Anda sangat imajinatif, menghargai ketenangan, dan memiliki sifat feminin yang lembut. Anda adalah seorang idealis yang tenang dan elegan. Anda bisa menjadi terlalu sentimental atau mudah terpengaruh." }
    };

    // 1. Logika Klik Tombol Warna
    colorButtons.forEach(button => {
        button.addEventListener('click', (event) => {
            const selectedColor = event.target.dataset.color;
            const data = personalityData[selectedColor];

            if (data) {
                colorSelectionSection.classList.add('hidden');
                header.classList.add('hidden'); 
                footer.classList.add('hidden');
                
                resultTitle.textContent = data.title;
                resultDescription.innerHTML = `<p>${data.description}</p>`;
                resultSection.classList.remove('hidden');

                resultTitle.style.color = event.target.style.getPropertyValue('--btn-color');
            }
        });
    });

    // 2. Logika Tombol 'Pilih Warna Lain'
    backButton.addEventListener('click', () => {
        resultSection.classList.add('hidden');
        colorSelectionSection.classList.remove('hidden');
        header.classList.remove('hidden'); 
        footer.classList.remove('hidden');
    });
});