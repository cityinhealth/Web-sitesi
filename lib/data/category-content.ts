// =============================================
// Hizmet kategorisi sayfaları için ek içerik (serum kategorisi hariç;
// onun kendi detaylı bölümü sayfada yer alıyor).
// Yalnızca sitede zaten yer alan bilgiler kullanılır: 39 ilçe, 7/24 hizmet,
// lisanslı ekip, steril tek kullanımlık malzeme, hekim değerlendirmesi.
// =============================================

export interface CategoryFaq {
    question: string;
    answer: string;
}

export interface CategoryContent {
    intro: string;
    forWho: string[];
    faqs: CategoryFaq[];
}

export const CATEGORY_CONTENT: Record<string, CategoryContent> = {
    "evde-hemsirelik": {
        intro: "Evde hemşirelik hizmetimiz; hastaneye gitmesi zor olan, tedavisini evde sürdürmek isteyen ya da düzenli takip gerektiren hastalar için planlanır. Lisanslı hemşirelerimiz enjeksiyon, sonda takma ve değişimi, tansiyon ve şeker ölçümü, trakeostomi ve PEG bakımı gibi işlemleri hekim önerisine uygun şekilde, steril ve tek kullanımlık malzemelerle evinizde uygular.",
        forWho: [
            "Ameliyat sonrası evde iyileşme dönemindeki hastalar",
            "Yatağa bağımlı ya da hareket kısıtlılığı olan yaşlı bireyler",
            "Düzenli enjeksiyon veya sonda bakımı gereken hastalar",
            "Tansiyon ve şeker takibini evde yaptırmak isteyenler",
        ],
        faqs: [
            {
                question: "Evde hemşire hizmeti için reçete gerekir mi?",
                answer: "Enjeksiyon ve ilaç uygulamaları için hekim reçetesi ya da hekim önerisi gerekir. Tansiyon ve şeker ölçümü gibi takip işlemleri reçetesiz yapılabilir. Randevu sırasında ekibimiz hangi belgelerin gerektiğini size bildirir.",
            },
            {
                question: "Hemşire ne kadar sürede evime gelir?",
                answer: "İstanbul'un 39 ilçesinde 7/24 hizmet veriyoruz. Telefonla ya da WhatsApp üzerinden konumunuzu paylaştığınızda size en yakın ekip yönlendirilir ve tahmini varış süresi bildirilir.",
            },
            {
                question: "Kullanılan malzemeler steril mi?",
                answer: "Evet. Tüm uygulamalarda steril, tek kullanımlık medikal malzemeler kullanılır ve işlem sonrası atıklar uygun şekilde toplanır.",
            },
            {
                question: "Düzenli ziyaret planı yapılabilir mi?",
                answer: "Evet. Sonda değişimi, PEG bakımı ya da günlük enjeksiyon gibi tekrar eden işlemler için hastanın ihtiyacına göre düzenli ziyaret programı oluşturulur.",
            },
        ],
    },
    "evde-doktor": {
        intro: "Evde doktor hizmetimizde dahiliye, kardiyoloji, nöroloji, üroloji ve fizik tedavi alanlarındaki hekimlerimiz, diyetisyen ve psikolojik destek uzmanlarımız evinize gelir. Muayene sonrasında gerekirse tahlil, serum ya da hemşirelik hizmetleri aynı ekip üzerinden planlanır; böylece hasta hastane kuyruklarında beklemeden takibini evinde sürdürür.",
        forWho: [
            "Hastaneye gitmekte zorlanan yaşlı ve kronik hastalar",
            "Ateş, halsizlik gibi şikayetlerle evde muayene olmak isteyenler",
            "Kalp, nöroloji veya üroloji takibi süren hastalar",
            "Beslenme ya da psikolojik destek almak isteyen bireyler",
        ],
        faqs: [
            {
                question: "Evde doktor muayenesi nasıl yapılır?",
                answer: "Randevu sırasında şikayetleriniz alınır ve uygun branştaki hekim adresinize yönlendirilir. Hekim muayene sonrası tanı ve tedavi planını sizinle paylaşır, gerekirse tahlil veya ek tetkik ister.",
            },
            {
                question: "Hangi branşlarda evde doktor hizmeti alabilirim?",
                answer: "Genel muayene, dahiliye, kardiyoloji, nöroloji, üroloji ve fizik tedavi hekimlerinin yanı sıra diyetisyen ve psikolojik destek hizmetleri sunuyoruz.",
            },
            {
                question: "Evde doktor hizmeti İstanbul'un her yerinde var mı?",
                answer: "Evet, Avrupa ve Anadolu yakasındaki 39 ilçenin tamamında 7/24 evde doktor hizmeti veriyoruz.",
            },
            {
                question: "Acil durumlarda evde doktor çağırmalı mıyım?",
                answer: "Göğüs ağrısı, nefes darlığı, bilinç kaybı gibi hayati tehlike içeren durumlarda vakit kaybetmeden 112 Acil Çağrı Merkezi'ni arayın. Evde doktor hizmeti acil olmayan muayene ve takipler içindir.",
            },
        ],
    },
    "evde-kan-alma-laboratuvar": {
        intro: "Evde kan alma ve laboratuvar hizmetimizle tahlil için hastaneye gitmeniz gerekmez. Ekibimiz kan, idrar ve kültür örneklerini evinizde alır, laboratuvara ulaştırır; sonuçlar size iletilir. EKG, ultrason, röntgen ve EKO gibi görüntüleme işlemleri ile check-up paketleri de evde planlanabilir.",
        forWho: [
            "Düzenli tahlil takibi gereken kronik hastalar",
            "Hastaneye gitmesi zor olan yaşlı ve yatağa bağımlı hastalar",
            "Yoğun tempoda çalışan ve zaman kaybetmek istemeyenler",
            "Evde check-up yaptırmak isteyen aileler",
        ],
        faqs: [
            {
                question: "Evde kan aldırmak için aç mı olmalıyım?",
                answer: "Açlık şekeri ve kolesterol gibi bazı testler için 8-12 saat açlık gerekir. Randevu sırasında yaptıracağınız testlere göre hazırlık bilgisi verilir.",
            },
            {
                question: "Tahlil sonuçlarım ne zaman çıkar?",
                answer: "Sonuç süresi testin türüne göre değişir; rutin tahliller genellikle kısa sürede çıkar. Sonuçlar size iletilir, isterseniz hekim değerlendirmesi de planlanabilir.",
            },
            {
                question: "Evde ultrason ve röntgen çekilebilir mi?",
                answer: "Evet. Taşınabilir cihazlarla evde ultrason, röntgen, EKG ve EKO işlemleri yapılabilir. Hangi tetkikin evde uygun olduğu hekim değerlendirmesiyle belirlenir.",
            },
            {
                question: "Örnekler laboratuvara nasıl ulaştırılıyor?",
                answer: "Alınan örnekler uygun koşullarda saklanarak laboratuvara ulaştırılır. Tüm işlemlerde steril, tek kullanımlık malzeme kullanılır.",
            },
        ],
    },
    "evde-fizik-tedavi": {
        intro: "Evde fizik tedavi hizmetimizde uzman fizyoterapistlerimiz ortopedik, nörolojik ve geriatrik rehabilitasyon programlarını evinizde uygular. Program, hekim değerlendirmesi ve hastanın günlük yaşamdaki ihtiyaçları dikkate alınarak hazırlanır; hasta kendi ortamında egzersiz yaptığı için ev içi hareketlerine doğrudan uyum sağlar.",
        forWho: [
            "Kırık, protez veya ameliyat sonrası iyileşme dönemindeki hastalar",
            "İnme (felç) ve nörolojik hastalık sonrası rehabilitasyon gerekenler",
            "Denge ve hareket kaybı yaşayan yaşlı bireyler",
            "Fizik tedavi merkezine düzenli gidemeyen hastalar",
        ],
        faqs: [
            {
                question: "Evde fizik tedavi ne kadar sürer?",
                answer: "Seans sayısı ve süresi hastanın durumu ile hekimin önerisine göre belirlenir. Fizyoterapistimiz ilerlemeyi düzenli olarak değerlendirir ve programı günceller.",
            },
            {
                question: "Evde fizik tedavi için doktor raporu gerekir mi?",
                answer: "Tedavinin doğru planlanması için hekim değerlendirmesi önerilir. Elinizde rapor yoksa evde fizik tedavi doktoru muayenesi de planlanabilir.",
            },
            {
                question: "Evde hangi ekipmanlar kullanılıyor?",
                answer: "Fizyoterapistlerimiz egzersiz ve tedavi için gerekli taşınabilir ekipmanı yanında getirir. Ev ortamına uygun egzersizler ayrıca öğretilir.",
            },
            {
                question: "Felç sonrası evde rehabilitasyon mümkün mü?",
                answer: "Evet. Nörolojik rehabilitasyon programımız, inme sonrası hareket, denge ve günlük yaşam becerilerini geri kazanmaya yönelik olarak evde uygulanabilir.",
            },
        ],
    },
    "evde-bakim": {
        intro: "Evde bakım hizmetimiz; yaşlı, hasta, engelli ve Alzheimer ya da demans tanısı olan bireylerin kendi evlerinde güvenle bakılmasını sağlar. Deneyimli bakım personelimiz ve refakatçi hemşirelerimiz kişisel bakım, ilaç takibi ve günlük yaşam desteği sunarken aile ile düzenli iletişim kurar.",
        forWho: [
            "Günlük yaşamında desteğe ihtiyaç duyan yaşlı bireyler",
            "Alzheimer veya demans tanısı almış hastalar",
            "Ameliyat ya da hastalık sonrası bakıma ihtiyaç duyanlar",
            "Engelli bireyler ve bakım veren aileleri",
        ],
        faqs: [
            {
                question: "Evde bakım hizmeti hangi saatlerde verilir?",
                answer: "Gündüz ve gece bakımı dahil, bakım süresi ve sıklığı hastanın ihtiyacına göre planlanır. İstanbul'un 39 ilçesinde hizmet veriyoruz.",
            },
            {
                question: "Refakatçi hemşire ile hasta bakıcı arasındaki fark nedir?",
                answer: "Refakatçi hemşire, bakımın yanında enjeksiyon, sonda bakımı gibi hemşirelik işlemlerini de yapabilir. Hasta bakıcı ise kişisel bakım ve günlük yaşam desteğine odaklanır.",
            },
            {
                question: "Alzheimer hastası için evde bakım nasıl planlanır?",
                answer: "Hastanın evresi, günlük alışkanlıkları ve güvenlik ihtiyaçları değerlendirilir; buna uygun deneyimli bakım personeli ve ziyaret planı belirlenir.",
            },
            {
                question: "Bakım sürecinde aileye bilgi veriliyor mu?",
                answer: "Evet. Bakım personelimiz hastanın durumu, ilaç takibi ve günlük gelişmeler hakkında aile ile düzenli iletişim kurar.",
            },
        ],
    },
    "evde-yara-bakimi": {
        intro: "Evde yara bakımı hizmetimizde hemşirelerimiz ameliyat sonrası yaraların, diyabetik ayak yaralarının, bası yaralarının ve diğer kronik yaraların bakımını ve pansumanını evinizde yapar. Bakım hekim önerisine uygun şekilde, steril ve tek kullanımlık malzemelerle uygulanır; yaranın iyileşme süreci düzenli olarak takip edilir.",
        forWho: [
            "Ameliyat sonrası pansuman ve dikiş bakımı gereken hastalar",
            "Diyabetik ayak yarası olan hastalar",
            "Yatağa bağımlı ve bası yarası riski taşıyan bireyler",
            "İyileşmesi uzun süren kronik yaraları olanlar",
        ],
        faqs: [
            {
                question: "Pansuman ne sıklıkla yapılmalı?",
                answer: "Pansuman sıklığı yaranın türüne, akıntı miktarına ve hekimin önerisine göre belirlenir. Hemşiremiz uygun ziyaret planını sizinle birlikte oluşturur.",
            },
            {
                question: "Diyabetik ayak yarası evde tedavi edilebilir mi?",
                answer: "Hekim takibinde olan diyabetik ayak yaralarının bakım ve pansumanı evde düzenli olarak yapılabilir. Yarada kızarıklık, şişlik veya ateş gibi değişiklikler fark edilirse hekime bilgi verilir.",
            },
            {
                question: "Bası yarası nasıl önlenir?",
                answer: "Düzenli pozisyon değişimi, cilt temizliği ve uygun beslenme bası yarasını önlemede önemlidir. Ekibimiz bakım veren aile bireylerine de bu konuda bilgi verir.",
            },
            {
                question: "Yara bakımında hangi malzemeler kullanılıyor?",
                answer: "Yaranın durumuna uygun steril, tek kullanımlık pansuman malzemeleri kullanılır. Özel yara örtüleri hekim önerisiyle uygulanır.",
            },
        ],
    },
    "saglik-danismanlik": {
        intro: "Sağlık danışmanlığı hizmetimiz, sağlık sürecinde doğru adımları atmanız için yanınızda olan kişisel bir rehberdir. İhtiyacınıza uygun hastane, hekim ve hemşire önerileri, hasta bakıcı seçimi ve medikal malzeme konusunda size yol gösterir; böylece karar verirken zaman ve emek kaybını azaltırsınız.",
        forWho: [
            "Hangi hastane veya hekime başvuracağına karar vermekte zorlananlar",
            "Yaşlı ya da hasta yakını için bakım planı arayan aileler",
            "Evde kullanılacak medikal malzeme seçiminde destek isteyenler",
            "İstanbul'da sağlık hizmeti arayan şehir dışından gelen hastalar",
        ],
        faqs: [
            {
                question: "Sağlık danışmanlığı hizmeti neleri kapsar?",
                answer: "Kişiye özel sağlık çözümleri, hastane ve kurum önerileri, hekim ve hemşire önerileri, hasta bakıcı seçimi ve medikal malzeme önerisi hizmetlerimiz arasındadır.",
            },
            {
                question: "Danışmanlık hizmeti tanı veya tedavi yerine geçer mi?",
                answer: "Hayır. Danışmanlık hizmeti size doğru kişi ve kurumlara ulaşmanızda rehberlik eder; tanı ve tedavi kararları her zaman hekim tarafından verilir.",
            },
            {
                question: "Danışmanlık için nasıl ulaşabilirim?",
                answer: "Telefonla veya WhatsApp hattımızdan bize ulaşabilirsiniz. İhtiyacınızı dinledikten sonra size uygun seçenekleri paylaşırız.",
            },
            {
                question: "Medikal malzeme önerisi nasıl yapılıyor?",
                answer: "Hastanın durumu ve hekimin önerileri dikkate alınarak tekerlekli sandalye, oksijen konsantratörü gibi ihtiyaç duyulan medikal malzemelerin tedariki için rehberlik edilir.",
            },
        ],
    },
    "geleneksel-ve-tamamlayici-tip": {
        intro: "Geleneksel ve tamamlayıcı tıp uygulamalarımız akupunktur, sülük tedavisi, kupa terapisi (hacamat), apiterapi, fitoterapi, mezoterapi ve PRP hizmetlerini kapsar. Bu uygulamalar modern tıbbi tedavinin yerine değil, onu destekleyici olarak ve hekim değerlendirmesiyle planlanır; işlemlerde steril, tek kullanımlık malzeme kullanılır.",
        forWho: [
            "Mevcut tedavisini tamamlayıcı yöntemlerle desteklemek isteyenler",
            "Hekim önerisiyle akupunktur veya kupa terapisi almak isteyenler",
            "Cilt ve saç için mezoterapi ya da PRP uygulaması düşünenler",
            "Bu uygulamaları evinin konforunda almayı tercih edenler",
        ],
        faqs: [
            {
                question: "Tamamlayıcı tıp uygulamaları güvenli mi?",
                answer: "Uygulamalar, alanında yetkin uygulayıcılar tarafından ve hekim değerlendirmesiyle yapıldığında güvenle uygulanabilir. Kullandığınız ilaçlar ve mevcut hastalıklarınız mutlaka önceden paylaşılmalıdır.",
            },
            {
                question: "Tamamlayıcı tıp, ilaç tedavisinin yerine geçer mi?",
                answer: "Hayır. Geleneksel ve tamamlayıcı tıp uygulamaları mevcut tıbbi tedavinin yerine değil, onu destekleyici olarak kullanılır. Tedavinizi hekiminize danışmadan bırakmayın.",
            },
            {
                question: "Hangi uygulamalar evde yapılabilir?",
                answer: "Akupunktur, kupa terapisi, sülük tedavisi, apiterapi, fitoterapi danışmanlığı, mezoterapi ve PRP uygulamaları uygun koşullar sağlandığında evde planlanabilir.",
            },
            {
                question: "Kaç seans uygulama gerekir?",
                answer: "Seans sayısı uygulamanın türüne ve kişinin ihtiyacına göre değişir; ilk değerlendirme sonrasında size bilgi verilir.",
            },
        ],
    },
};

export const CATEGORY_STEPS = [
    { title: "Bize ulaşın", text: "Telefonla ya da WhatsApp hattımızdan ihtiyacınızı ve adresinizi paylaşın." },
    { title: "Ön değerlendirme", text: "Ekibimiz ihtiyacınızı dinler, gerekli belgeleri ve hazırlığı bildirir." },
    { title: "Evinize geliyoruz", text: "Uygun ekip İstanbul'un 39 ilçesinde 7/24 adresinize yönlendirilir." },
    { title: "Takip", text: "Uygulama sonrası durumunuz takip edilir, gerekirse yeni ziyaret planlanır." },
];
