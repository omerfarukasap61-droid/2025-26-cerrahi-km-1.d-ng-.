

// DOM Elementlerini Seçme
const questionContainerElement = document.getElementById('quiz-container');
const questionElement = document.getElementById('question-text');
const answerButtonsElement = document.getElementById('answer-buttons');
const nextButton = document.getElementById('next-btn');
const resultsContainerElement = document.getElementById('results-container');
const scoreElement = document.getElementById('score-text');
const restartButton = document.getElementById('restart-btn');

// Soruları ve Cevapları Tanımlama (Toplam 100 Soru)
const questions = [
    // --- Test 1 Soruları (1-6) ---
    {
        question: "1-Aşağıdaki ifadelerden doğru olan ifadeyi işaretleyiniz",
        options: [
            "Fizik muayeneye başlamadan önce bize yardımcı olması için tüm kan tahlillerini istememiz gerekir",
            "Fizik muayeneye başlarken önce palpasyon ile başlanır, sonra oskültasyon ve en son inspeksiyon yapılır",
            "Fizik muayeneye başlamadan önce hastanın anamnezini almak gerekir",
            "Fizik muayeneye başlamadan önce bize yardımcı olması için PET-BT çektirmek gerekir",
            "Fizik muayeneye başlamadan önce bize yardımcı olması için Bilgisaraylı Tomografi çektirmek gerekir"
        ],
        correctAnswer: "Fizik muayeneye başlamadan önce hastanın anamnezini almak gerekir"
    },
    {
        question: "2-Aşağıdaki ifadelerden yanlış olanı işaretleyiniz",
        options: [
            "Pankreas karın içerisinde retroperitoneal yerleşimli bir organımızdır",
            "Pankreas dokusunun normal anatomik olan bulunması gereken yerin dışında başka bir organ içinde bulunmasına ektopik pankreas denir",
            "Akut pankreatitin en sık nedeni safra yolu taşları ve alkol kullanımıdır",
            "Intrauterin dönemde emriyogenezis esnasında pankreasın dorsal ve ventral kısmının birleşmemesine annuler pankreas denir",
            "Ektopik pankreas en sık mide, duodenum ve ileumda bulunur"
        ],
        correctAnswer: "Intrauterin dönemde emriyogenezis esnasında pankreasın dorsal ve ventral kısmının birleşmemesine annuler pankreas denir"
    },
    {
        question: "3-Dijital rektal muayene ile ilgili aşağıdaki ifadelerden hangisi yanlıştır?",
        options: [
            "GIS kanaması düşünülen hastada rektal tuşe fizik muayenenin önemli bir parçası değildir",
            "Anal kanalda ele gelen kitle olup olmadığı değerlendirilmelidir",
            "Fekal inkontinans durumlarında anal sfinkterlerdeki kas tonusu değerlendirilmelidir",
            "GIS kanamadan şüphelenilen hastalarda hematokezya ve ya melena olup olmadığı değerlendirilebilir",
            "İşlem öncesi hastaya muayenenin nasıl yapılacağı ve neden yapılacağı konusunda bilgi verilmelidir"
        ],
        correctAnswer: "GIS kanaması düşünülen hastada rektal tuşe fizik muayenenin önemli bir parçası değildir"
    },
    {
        question: "4-Aşağıdakilerden hangisi akut kolesistit sırasında tamamen çıkarılamayan safra kesesi ameliyatını tanımlamak için kullanılır?",
        options: [
            "Genişletilmiş kolesistektomi",
            "Parsiyel kolesistektomi",
            "Açık kolesistektomi",
            "Laparoskopik kolesistektomi",
            "Kolesistojejunostomi"
        ],
        correctAnswer: "Parsiyel kolesistektomi"
    },
    {
        question: "5-Aşağıdakilerden hangisi perihiler kolanjiokarsinom vakalarında preoperatif olarak perkütan kolanjiografi yolu ile internal-eksternal safra yolu drenaj kateterinin yerleştirilmesinin getirdiği avantajlardan değildir?",
        options: [
            "Ameliyat sırasında kolestazın yarattığı kanamaya eğilimi azaltır",
            "Ameliyat sırasında yapılan hepatikojejunostomi anastomozunun güvenle iyileşmesini sağlar",
            "Ameliyat öncesi özellikle kolanjiti olan hastalarda enfeksiyonun kontrol edilmesinde önemli rol oynar. Sepsis gelişimini azaltır.",
            "Karaciğer rezeksiyonu sonrasında geride kalacak karaciğer volümünün artmasını sağlar",
            "Kolestazın tedavisini sağlayarak preoperatif dönemde hastanın beslenmesi ve yağ sindirimi açısından avantaj sağlar"
        ],
        correctAnswer: "Karaciğer rezeksiyonu sonrasında geride kalacak karaciğer volümünün artmasını sağlar"
    },
    {
        question: "6-Akut apandisit'e bağlı karın ağrısının hangi vertebral ganglion seviyesinden başlaması beklenir?",
        options: [
            "8. torakal ganglion",
            "Lomber ganglion",
            "10. torakal ganglion",
            "3. lomber ganglion",
            "6. torakal ganglion"
        ],
        correctAnswer: "10. torakal ganglion"
    },
    // --- Test 2 Soruları (7-100) ---
    {
        question: "7-Yutma fizyolojisinde aşağıdaki olaylar hangi sıra ile oluşur?\n1. Dilin yukarıya hareketi\n2. Hyoidın yükselmesi\n3. Yumuşak damağın yükselmesi\n4. Larinksin yükselmesi\n5. Epiglottisin kapanması",
        options: [
            "1-3-2-4-5",
            "1-2-3-4-5",
            "5-4-3-2-1",
            "5-1-2-3-4",
            "1-3-4-5-2"
        ],
        correctAnswer: "1-3-2-4-5"
    },
    {
        question: "8-Aşağıdakilerden hangisi Özofagus squamöz hücreli kanseri için risk faktörleri arasında değildir?",
        options: [
            "Obesite",
            "Alkol",
            "Sigara",
            "Tylosis",
            "Akalazya"
        ],
        correctAnswer: "Obesite"
    },
    {
        question: "9-Aşağıdakilerden hangisi Mide Esas (Chief) hücrelerinden salınır?",
        options: [
            "Pepsinojen",
            "Gastrik asit",
            "Mukus",
            "Gastrin",
            "Intrensek faktör"
        ],
        correctAnswer: "Pepsinojen"
    },
    {
        question: "10-Aşağıdakilerden hangisi herediter mide kanserinde en sık görülen genetik bozukluktur?",
        options: [
            "E-cadherin delesyonu",
            "p53 delesyonu",
            "APC delesyonu",
            "COX-2 amplifikasyonu",
            "C-erb B2 overexpresyonu"
        ],
        correctAnswer: "E-cadherin delesyonu"
    },
    {
        question: "11-İleri evre kalın bağırsak kanseri olan hastalarda kanser hücrelerinin karın boşluğunu ve karın boşluğunun içerisinde bulunan organların üzerini kaplayan karın zarını tutmasına ne denir?",
        options: [
            "Peritoneal karsinomatozis",
            "Lokal ileri tümör",
            "Sitoredüksiyon",
            "Sister Mary Joseph nodülü",
            "Krukenberg tümörü"
        ],
        correctAnswer: "Peritoneal karsinomatozis"
    },
    {
        question: "12-Anal apse ile ilgili aşağıdaki ifadelerden hangisi yanlıştır?",
        options: [
            "En sık gözüken anal apse iskiorektal apsedır",
            "Anal apse gelişen hastaların %15-40 ında fistül gelişir",
            "Anal apse acil cerrahi müdahale gerektiren bir durumdur. Apsenin hızlı ve doğru cerrahi teknikle boşaltılması gerekir.",
            "Erkek cinsiyette daha sık gözükür",
            "Anüs çevresinde bulunan salgı bezlerinin enfeksiyonundan kaynaklanır."
        ],
        correctAnswer: "En sık gözüken anal apse iskiorektal apsedır"
    },
    {
        question: "13-Safra yolu obstrüksiyonu durumlarında hem tanısal hem de tedavi edici olan en noninvaziv yöntem hangisidir?",
        options: [
            "ERCP",
            "MRCP",
            "Perkütan biliyer drenaj",
            "Laparotomi ile kolesistektomi, koledokotomi ve T-Tüp",
            "Laparotomi ile kolesistektomi + koledokoduodenostomi"
        ],
        correctAnswer: "ERCP"
    },
    {
        question: "14-Ogilvie sendromunun tanı ve tedavisi hakkında aşağıdaki ifadelerden hangisi yanlıştır?",
        options: [
            "Ogilvie sendromu tedavisinde şiddetli vakalarda cerrahi tedavi ile segmenter kolon rezeksiyonu ya da ostomi açılması kesin çözümü olup başarı oranı yüksek tedavilerdir.",
            "Ogilvie sendromunda, oral yolla alımın kesilmesi ve intravenöz sıvı tedavisi genellikle ilk adımdır",
            "Neostigmin, monitorizasyon altında yavaş intravenöz infüzyonla verilerek kolonik dekompresyon sağlanabilir.",
            "Ogilvie sendromunun tanısında kolonik distansiyonun radyolojik olarak gösterilmesi esastır",
            "Şiddetli vakalarda ve diğer tedavilere yanıt alınamazsa kolonoskopik veya cerrahi dekompresyon gerekebilir"
        ],
        correctAnswer: "Ogilvie sendromu tedavisinde şiddetli vakalarda cerrahi tedavi ile segmenter kolon rezeksiyonu ya da ostomi açılması kesin çözümü olup başarı oranı yüksek tedavilerdir."
    },
    {
        question: "15-Bir hastada karaciğer detoksifikasyon fonksiyonlarının değerlendirilmesi gerekmektedir. Aşağıdaki testlerden hangisi karaciğerin bu fonksiyonunu en doğru şekilde yansıtmaktadır?",
        options: [
            "Serum alkol, ilaç metabolitleri ve toksik madde konsantrasyonlarının ölçülmesi",
            "Serum albumin ve pıhtılaşma faktörlerinin ölçülmesi",
            "Glikojen depolarının değerlendirilmesi ve açlık kan şekerinin ölçülmesi",
            "Serum bilirubin, aminotransferazlar ve alkalen fosfataz düzeyleri",
            "Indirekt Coombs testi ile eritrositlerin hemolizinin değerlendirilmesi"
        ],
        correctAnswer: "Serum alkol, ilaç metabolitleri ve toksik madde konsantrasyonlarının ölçülmesi"
    },
    {
        question: "16-Aşağıdakilerden hangisi intestinal obstrüksiyonunun ekstrinsik sebeplerindendir?",
        options: [
            "Volvulus",
            "Fitobezoar",
            "Lümende polipoid tümör",
            "Safra taşı ileusu",
            "Invajinasyon"
        ],
        correctAnswer: "Volvulus"
    },
    {
        question: "17-İnce barsak obstrüksiyonunun konservatif tedavisinde aşağıdakilerden hangisi önerilmemektedir?",
        options: [
            "Prokinetik ajan verilmesi",
            "Oral alımın kesilmesi",
            "Nazogastrik sonda uygulanması",
            "Intravenöz sıvı uygulanması",
            "Ardışık batın muayenesi yapılması"
        ],
        correctAnswer: "Prokinetik ajan verilmesi"
    },
    {
        question: "18-50 yaşında erkek hasta boyunda kitle nedeniyle değerlendirilmiş, Ultrasonda 2 cm tirads 4 nodül saptanması üzerine yapılan bx sonrasında patoloji sonucu foliküler neoplazi şüphesi olarak raporlanmıştır. Hastanın ses kısıklığı, yutma güçlüğü olmayıp, ultrasonda retrosternal uzanım saptanmamıştır. Hasta ötiroiddir. Yukarıda tariflenen hastaya yapılması gereken sıradaki işlem aşağıdakilerden hangisidir?",
        options: [
            "Cerrahi",
            "Izlem",
            "BT",
            "Biyopsi",
            "MR"
        ],
        correctAnswer: "Cerrahi"
    },
    {
        question: "19-Hastanede yatan hastalarda hiperkalseminin en sık nedeni aşağıdakilerden hangisidir?",
        options: [
            "Malignite",
            "Akut böbrek yetmezliği",
            "Sarkoidoz",
            "Paratiroid kanseri",
            "Paratiroid adenomu"
        ],
        correctAnswer: "Malignite"
    },
    {
        question: "20-40 yaşında erkek hastada papiller tiroid kanseri saptanmıştır. Servikal lenf nodlarında ve akciğerinde metastaz saptanan hasta TNM evresine göre kaçıncı evrededir?",
        options: [
            "Evre 2",
            "Evre 1",
            "Evre 3",
            "Evre 4B",
            "Evre 4C"
        ],
        correctAnswer: "Evre 2"
    },
    {
        question: "21-Hiperkalsemiye bağlı olarak aşağıdakilerden hangisinin görülmesi beklenmez?",
        options: [
            "Tetani",
            "Hipertansiyon",
            "Kabızlık",
            "Nefrolitiazis",
            "Poliüri"
        ],
        correctAnswer: "Tetani"
    },
    {
        question: "22-Aşağıdakilerden hangisi tiroidektomi ameliyatı sonrasında en sık görülen komplikasyondur?",
        options: [
            "Hipokalsemi",
            "Ses kısıklığı",
            "Hematom",
            "Yara yeri enfeksiyonu",
            "Özefagus yaralanması"
        ],
        correctAnswer: "Hipokalsemi"
    },
    {
        question: "23-Aşağıda inguinal bölge fıtıkları ile ilgili verilen bilgilerden yanlış olan seçenek hangisidir?",
        options: [
            "Kadınlarda en sık gözüken kasık fıtığı femoral hernidir",
            "Femoral herni femoral kanaldan çıkar ve uyluğun ön iç kısmında görülür",
            "Femoral herniler kadınlarda erkeklere göre daha sık gözükür",
            "Femoral hernilerde inkarserasyon ve strangulasyon daha sık gözükür",
            "Apandiksin inguinal herni kesesi içinde yer aldığı fıtık türünün ismi Amyand hernisidir"
        ],
        correctAnswer: "Kadınlarda en sık gözüken kasık fıtığı femoral hernidir"
    },
    {
        question: "24-Aşağıdakilerden hangisi memenin atipisiz proliferatif lezyonlarından biri değildir?",
        options: [
            "Duktal ektazi",
            "Intraduktal papillom",
            "Duktal epitelyal hiperplazi",
            "Kompleks sklerozan lezyon",
            "Sklerozan adenozis"
        ],
        correctAnswer: "Duktal ektazi"
    },
    {
        question: "25-Aşağıda belirtilen hastalardan hangisine obezite cerrahisi uygulamak kontraendikedir? (Vücut kitle indeksi=vki)",
        options: [
            "VKI 39.2 kg/m² olan ve Prader-Willi sendromu tanılı 22 yaşında erkek hasta",
            "Alkole bağlı olmayan karaciğer yağlanması ve kardiyovasküler hastalığı olan VKI 35.1 kg/m² olan bayan hasta",
            "VKI 37.4 kg/m² olan hipertansiyon ve uyku apne sendromu olan 53 yaşında erkek hasta",
            "VKI 40.3 kg/m² olan 42 yaşında bayan hasta",
            "Kan şekeri kontrolü kötü Tip II Diyabeti olan ve VKI 32.9 kg/m² olan 58 yaşında erkek hasta"
        ],
        correctAnswer: "VKI 39.2 kg/m² olan ve Prader-Willi sendromu tanılı 22 yaşında erkek hasta"
    },
    {
        question: "26-Organ nakli ile ilgili yukarıda belirtilen tanımlamalardan doğru olanların hepsi hangi seçenekte ifade edilmektedir?\nI- Ortotopik transplantasyon durumunda hasta organın çıkartılarak yerine donör organın yerleştirilmesi gerekir\nII- Singenetik transplantasyona örnek olarak tek yumurta ikizleri arasında yapılan nakiller gösterilebilir.\nIII- Heterotopik transplantasyon greftin normal anatomik yerine nakledilmesidir\nIV- İzogenetik transplantasyon aynı türden ancak farklı genetik yapılara sahip bireyler arasında yapılan nakillerdir.\nV- Ototransplantasyon bir greftin aynı bireyde bir anatomik bölgeden farklı bir anatomik bölgeye nakledilmesidir",
        options: [
            "I, II, V",
            "I, II, III, IV, V",
            "III, IV, V",
            "I, II, IV, V",
            "I, II, III, V"
        ],
        correctAnswer: "I, II, V"
    },
    {
        question: "27-Meme kanseriyle ve kanser öncüsü lezyonlar ile ilgili aşağıdaki ifadelerden hangisi yanlıştır?",
        options: [
            "Gebelerde meme kanseri genellikle tanı anında daha ileri evrededir, aksiller lenf nodu metastazı oranları yüksektir. İlk trimestırda uygun olan yaklaşım meme koruyucu cerrahi + sentinel lenf nodu biyopsisidir, radyoterapi ve kemoterapi ise gebelik sonrasına bırakılır",
            "Lobüler meme kanseri duktal kansere göre daha az gözükür. Daha kötü prognozlu olabileceği bildirilmekle beraber mevcut durumda yaklaşım algoritmaları duktal karsinom ile aynıdır.",
            "1.5-2 cm üzeri triple negatif meme kanserlerinde aksiller metastaz olmasa bile tedaviye kemoterapi ile başlamak genellikle tercih edilen yaklaşımdır",
            "Duktal karsinoma in situ kanser öncüsü bir lezyondur ve tedavide lezyonun ya da tutulan alanın boyutuna göre meme koruyucu cerrahi +/- sentinel lenf nodu biyopsisi ya da basit mastektomi +/- sentinel lenf nodu biyopsisi yapılır.",
            "Erken evre lüminal A ve lüminal B tümörlerde aksiller metastaz yok ise cerrahi tercih edilir."
        ],
        correctAnswer: "Gebelerde meme kanseri genellikle tanı anında daha ileri evrededir, aksiller lenf nodu metastazı oranları yüksektir. İlk trimestırda uygun olan yaklaşım meme koruyucu cerrahi + sentinel lenf nodu biyopsisidir, radyoterapi ve kemoterapi ise gebelik sonrasına bırakılır"
    },
    {
        question: "28-Defekasyon ve ıkınma ile belirginleşen ve elle redükte edilebilen internal hemoroid pakesinin evresi nedir?",
        options: [
            "Evre 3",
            "Evre 5",
            "Evre 4",
            "Evre 2",
            "Evre 1"
        ],
        correctAnswer: "Evre 3"
    },
    {
        question: "29-56 yaşında kadında travma sonrası meme üst iç kadranda ortaya çıkan ağrılı şişlik ve deride retraksiyon durumunda en muhtemel tanı hangisidir?",
        options: [
            "Yağ nekrozu",
            "Sistosarkoma filloides",
            "Lipom",
            "Fibroadenom",
            "Duktal papillom"
        ],
        correctAnswer: "Yağ nekrozu"
    },
    {
        question: "30-Aşağıdakilerden hangisi meme kanseri risk faktörlerinden değildir?",
        options: [
            "İlk gebelik yaşının 25 olması",
            "55 yaşından sonra menapoza girmek",
            "Kadın cinsiyete sahip olmak",
            "Ailede meme kanseri hikayesi olması",
            "12 yaşından önce menarş"
        ],
        correctAnswer: "İlk gebelik yaşının 25 olması"
    },
    {
        question: "31-Obezite ve obezite cerrahisi ile ilgili aşağıdaki ifadelerden hangisi yanlıştır?",
        options: [
            "Dünya sağlık örgütü (WHO) sınıflamasına göre 30-35 kg/m² preobez olarak olarak değerlendirilir",
            "Obezite günümüzde önlenebilir ölüm nedenleri arasında sigara içiminden sonra ikinci sırada yer alır",
            "Vücud kitle indeksi (BMI) Vücud ağırlığının (kg) boy uzunluğunun karesine (m²) bölünmesi ile hesaplanır",
            "Morbid obez yandaş hastalıklarla birlikte BMI in 35 kg/m² üzerinde olması veya yandaş hastalıklar olmaksızın BMI in 40 kg/m² nin üzerinde olmasıdır.",
            "Süper obez BMI'in 50 kg/m² nin üzerinde olmasıdır"
        ],
        correctAnswer: "Dünya sağlık örgütü (WHO) sınıflamasına göre 30-35 kg/m² preobez olarak olarak değerlendirilir"
    },
    {
        question: "32-Organ nakli ile ilgili yukarıda belirtilen tanımlamalardan doğru olanların hepsi hangi seçenekte ifade edilmektedir?\nI- Heterotopik transplantasyon greftin normal anatomik yerine nakledilmesine denir.\nII- Singenetik transplantasyon aynı genetik yapıya sahip bireyler arasında yapılan nakillerdir.\nIII- Ortotopik transplantasyon greftin normal anatomik yerinden farklı bir yere nakledilmesidir\nIV- Allojenik transplantasyon aynı türden ancak farklı genetik yapılara sahip bireyler arasında yapılan nakillerdir.\nV- Ototransplantasyon bir greftin aynı bireyde bir anatomik bölgeden farklı bir anatomik bölgeye nakledilmesidir.",
        options: [
            "II, IV, V",
            "I, II, III, V",
            "I, II, III, IV, V",
            "I, II, III",
            "II, V"
        ],
        correctAnswer: "II, IV, V"
    },
    {
        question: "33-Şekildeki verilen friedman eğrisine göre E eylemin hangi aşamasını ifade etmektedir?",
        options: [
            "Eylemin 2. evresi",
            "Eylemin 1. evresinin latent fazı",
            "Eylemin 1. evresinin akselerasyon fazı",
            "Eylemin 1. evresinin deselerasyon fazı",
            "Eylemin 3. evresi"
        ],
        correctAnswer: "Eylemin 2. evresi"
    },
    {
        question: "34-Aşağıdakilerden hangisi veya hangileri operatif doğum sonrası fetüste gelişebilecek komplikasyonlardandır?\nI: Sefal hematom\nII: Klavikula kırığı\nIII: Skalp laserasyonu\nIV: Yenidoğan sarılığı",
        options: [
            "I-II-III-IV",
            "I-II",
            "I-II-III",
            "I-IV",
            "I-III-IV"
        ],
        correctAnswer: "I-II-III-IV"
    },
    {
        question: "35-İkiz ikiz transfüzyon sendromunda doppler USG ile fetal anemiyi predikte etmesi açısından en duyarlı damar hangisidir?",
        options: [
            "Orta cerebral arter",
            "Posterior serebral arter",
            "Anterior serebral arter",
            "Umbilikal arter",
            "Uterin arter"
        ],
        correctAnswer: "Orta cerebral arter"
    },
    {
        question: "36-Monokoryonik ikiz gebeliklerin bir komplikasyonu olan TTTS'da günümüzde en sık kullanılan evreleme sistemi hangisidir?",
        options: [
            "Quintero evreleme sistemi",
            "Baden-Halfway evreleme sistemi",
            "Chicago evreleme sistemi",
            "Kardiyovasküler profil skor sınıflama sistemi",
            "Cincinnati evreleme sistemi"
        ],
        correctAnswer: "Quintero evreleme sistemi"
    },
    {
        question: "37-Acile jeneralize grand-mall nöbet geçiren 21 yaşında bekar kız getiriliyor. Status epileptikus için gereken tüm tedavi aşamaları uygulanmasına rağmen hastanın nöbeti durmuyor. Diğer fizik muayene bulguları normal sınırlarda olan hastada, batın elle muayenesinde göbek hizasına kadar uzanan globuler mobil yumuşak kitle saptanıyor. Hastanın bu bulgularına göre en olası tanı hangisinde verilmiştir?",
        options: [
            "Eklampsi",
            "Over seröz kist adenom",
            "Over malign neoplazisi",
            "Gastrointestinal stromal tümör",
            "Kranial tümör"
        ],
        correctAnswer: "Eklampsi"
    },
    {
        question: "38-Normal spontan vaginal doğum yapan 33 yaşında 3. gebeliği olan hasta doğum masasında başının döndüğünü, kalkamadığını ifade ediyor. Yapılan vaginal muayenesinde vaginal kanama olmadığı görülüyor. Tansiyon 60/40, nabız 124 ölçülen hastada batın ultrasonografide yaygın sıvı, kavitede herhangi bir retansiyon yok, uterus kontrakte saptanıyor. Hastanın hipotansiyon ve taşikardisi derinleşme devam ettiği durumda en uygun yaklaşım hangisinde verilmiştir?",
        options: [
            "Acil laparotomi",
            "Oksitosin infüzyonu",
            "Uterin arter embolizasyonu",
            "Aktive faktör 7 infüzyonu",
            "Kan transfüzyonu ve izlem"
        ],
        correctAnswer: "Acil laparotomi"
    },
    {
        question: "39-Normal spontan vaginal doğum yapan 33 yaşında 3. gebeliği olan hasta doğum masasında başının döndüğünü, kalkamadığını ifade ediyor. Yapılan vaginal muayenesinde vaginal kanama olmadığı görülüyor. Tansiyon 60/40, nabız 124 ölçülen hastada batın ultrasonografide yaygın sıvı, kavitede herhangi bir retansiyon yok, uterus kontrakte saptanıyor. En olası tanı hangisinde verilmiştir?",
        options: [
            "Uterin rüptür",
            "Uterin atoni",
            "Plasenta retansiyonu",
            "Dissemine intravasküler koagülasyon",
            "Plasenta akreata"
        ],
        correctAnswer: "Uterin rüptür"
    },
    {
        question: "40-Preeklampsinin, anne ve fetüs üzerindeki potansiyel ciddi etkilerinden biri aşağıdakilerden hangisi değildir?",
        options: [
            "Fetüste aşırı büyüme (makrozomi)",
            "Intrauterin gelişme kısıtlılığı",
            "Erken doğum",
            "Plasentanın erken ayrılması (ablasyo plasenta)",
            "Annede böbrek yetmezliği"
        ],
        correctAnswer: "Fetüste aşırı büyüme (makrozomi)"
    },
    {
        question: "41-Preeklampsi tanısı için en temel kriterlerden biri aşağıdakilerden hangisidir?",
        options: [
            "Gebeliğin 20. haftasından sonra ortaya çıkan yeni başlangıçlı hipertansiyon",
            "Hipertansiyonun yanı sıra şiddetli baş ağrısı ve görme bozuklukları",
            "Gebelik öncesi mevcut olan hipertansiyon",
            "Sadece idrarda protein kaçağının (proteinüri) tespiti",
            "Gebeliğin 37. haftasından sonra ortaya çıkan hipertansiyon"
        ],
        correctAnswer: "Gebeliğin 20. haftasından sonra ortaya çıkan yeni başlangıçlı hipertansiyon"
    },
    {
        question: "42-Heparin challence test aşağıdaki hastalıklardan hangisinin tanısında kullanılır?",
        options: [
            "Septik pelvik tromboflebit",
            "Parametrial flegmon",
            "Pyelonefrit",
            "Mastit",
            "Endomyometrit"
        ],
        correctAnswer: "Septik pelvik tromboflebit"
    },
    {
        question: "43-Aşağıdakilerden hangisi postpartum ateş nedenlerinden değildir?",
        options: [
            "Oveit",
            "Tromboflebit",
            "Atelektazi",
            "Mastit",
            "Endomyometrit"
        ],
        correctAnswer: "Oveit"
    },
    {
        question: "44-Anormal vaginal kanamanın sebebi polip ise hangi iki organ akla gelir?",
        options: [
            "Uterus-Cervix",
            "Tuba-Over",
            "Tuba-Vulva",
            "Vagen-Vulva",
            "Vagen-Over"
        ],
        correctAnswer: "Uterus-Cervix"
    },
    {
        question: "45-Hangisi infertil çiftte yapılması gereken ilk değerlendirmedir?",
        options: [
            "Sperm analizi",
            "Ovulasyonun değerlendirilmesi",
            "Tüplerin değerlendirilmesi",
            "Postkoital test",
            "Laparoskopi"
        ],
        correctAnswer: "Sperm analizi"
    },
    {
        question: "46-Servikal smear örneklemesinde 2 defa LGSİL gelen hastaya ikinci yaklaşım ne olmalıdır?",
        options: [
            "Kolposkopi",
            "TAH+BSO",
            "Konizasyon",
            "Kriyo",
            "Progesteron tedavisi"
        ],
        correctAnswer: "Kolposkopi"
    },
    {
        question: "47-Normal menstrüel siklusta ovulasyon öncesi gerçekleşen yukarıdaki olayların oluş sırası hangisinde doğru olarak verilmiştir?\nI) Östradiolün pik seviyeye ulaşması\nII) LH'nin pik seviyeye ulaşması\nIII) Oositte birinci mayozun tamamlanması",
        options: [
            "I-II-III",
            "I-III-II",
            "II-I-III",
            "II-III-I",
            "III-I-II"
        ],
        correctAnswer: "I-II-III"
    },
    {
        question: "48-Aşağıdakilerden hangisi omuz takılması için risk faktörü değildir?",
        options: [
            "Preeklampsi",
            "Fetal makrozomi",
            "Maternal diyabet",
            "Postterm gebelik",
            "Multiparite"
        ],
        correctAnswer: "Preeklampsi"
    },
    {
        question: "49-30 yaşında gravida: 6 para: 5 olan... Bu hastada tanınız nedir? Tedavide yaklaşım ne olmalıdır?",
        options: [
            "Tanı: Ablatio plasenta Tedavi Yaklaşımı: Çift damar yolu açarım, hemogram, pıhtılaşma testleri, kan grubu çalışırım, kan hazırlarım, kristaloid infüzyonu yaparım, idrar sondası takarım, fetal kardiak atımları monitorize ederim, acil sezeryan ile doğum planlarım",
            "Tanı: Plasenta previa Tedavi Yaklaşımı: Çift damar yolu açarım, hemogram, pıhtılaşma testleri, kan grubu çalışırım, kan hazırlarım, kristaloid infüzyonu yaparım, idrar sondası takarım, fetal kardiak atımları monitorize ederim, acil sezeryan ile doğum planlarım.",
            "Tanı: Vasa previa Tedavi yaklaşımı: Çift damar yolu açarım, hemogram, pıhtılaşma testleri, kan grubu çalışırım, kan hazırlarım, kristaloid infüzyonu yaparım, idrar sondası takarım, fetal kardiak atımları monitorize ederim, acil sezeryan ile doğum planlarım",
            "Tanı: Uterin Rüptür Tedavi yaklaşımı: Çift damar yolu açarım, hemogram, pıhtılaşma testleri, kan grubu çalışırım, kan hazırlarım, kristaloid infüzyonu yaparım, idrar sondası takarım, fetal kardiak atımları monitorize ederim, acil sezeryan ile doğum planlarım",
            "Tanı: Servikal yetersizlik Tedavi yaklaşımı: Çift damar yolu açarım, kan hazırlarım, kristaloid infüzyonu yaparım, idrar sondası takarım, vajinal doğum planlarım"
        ],
        correctAnswer: "Tanı: Ablatio plasenta Tedavi Yaklaşımı: Çift damar yolu açarım, hemogram, pıhtılaşma testleri, kan grubu çalışırım, kan hazırlarım, kristaloid infüzyonu yaparım, idrar sondası takarım, fetal kardiak atımları monitorize ederim, acil sezeryan ile doğum planlarım"
    },
    {
        question: "50-Gebelikte genom çapında yapılan fetal taramalar ile ilgili yukarıdaki ifadelerden hangisi veya hangileri yanlıştır?\nI. Birinci trimester kombine tarama testinde ultrasonografinin yanında maternal serum HCG ve PAPP-A ölçümleri yapılır.\nII. Ense saydamlığı (NT) ile tek başına tarama testi yapılabilir.\nIII. İkinci trimester dörtlü tarama testinde, maternal serum beta HCG, AFP, PAPP-A ve İnhibin A ölçümü yapılır.",
        options: [
            "Yalnız III",
            "Yalnız I",
            "Yalnız II",
            "I ve III",
            "I ve II"
        ],
        correctAnswer: "Yalnız III"
    },
    {
        question: "51-Aşırı aktif mesanenin olmazsa olmaz komponentleri hangi şıkta doğru verilmiştir?\nI. Sık idrara çıkma\nII. Sıkışma hissi\nIII. Stres üriner inkontinans\nIV. Urge üriner inkontinans",
        options: [
            "I, II",
            "I, II, III, IV",
            "I, III",
            "I, II, IV",
            "II, IV"
        ],
        correctAnswer: "I, II"
    },
    {
        question: "52-Pelvik taban disfonksiyonu ön tanılı hasta değerlendirilmesinde aşağıdaki tanı testlerinden hangisi birinci basamak testler arasında değildir?",
        options: [
            "Ürodinamik İncelemeler",
            "İdrar tahlili",
            "İdrar kültürü",
            "Fizik muayene",
            "Nörolojik muayene"
        ],
        correctAnswer: "Ürodinamik İncelemeler"
    },
    {
        question: "53-Aşağıdakilerden hangisi fonksiyonel üriner inkontinans sebeplerinden değildir?",
        options: [
            "Sıkışma Tipi Inkontinans",
            "Deliryum",
            "Atrofik vajinit",
            "İlaç kullanımı",
            "Kontrolsüz Diyabet"
        ],
        correctAnswer: "Sıkışma Tipi Inkontinans"
    },
    {
        question: "54-Partner tedavisi de gerektiren vajinit tipi aşağıdakilerden hangisidir?",
        options: [
            "Trikomonas vajiniti",
            "Kandida vajiniti",
            "Atrofik vajinit",
            "Bakteriyel vajinozis",
            "Hemorajik vajinit"
        ],
        correctAnswer: "Trikomonas vajiniti"
    },
    {
        question: "55-Aşağıdaki inkontinans tiplerinden hangisinin primer tedavisi cerrahi tedavidir?",
        options: [
            "Stres Üriner Inkontinans",
            "Urge Üriner Inkontinans",
            "Mikst Üriner Inkontinans",
            "Taşma Inkontinans",
            "Fonksiyonel Üriner Inkontinans"
        ],
        correctAnswer: "Stres Üriner Inkontinans"
    },
    {
        question: "56-Aşağıdaki anatomik pelvis ölçümlerinden hangisi pelvisin en dar çapı olup, kemik pelvisin doğum için uygunluğunu gösteren en önemli antropometrik ölçümdür?",
        options: [
            "Conjugata obstetrica",
            "Conjugata diagonalis",
            "Conjugata anatomica",
            "Transvers Pelvik çap",
            "Interspinöz çap"
        ],
        correctAnswer: "Conjugata obstetrica"
    },
    {
        question: "57-Cell free DNA (fetal DNA) ile ilgili yukarıdaki ifadelerden hangisi veya hangileri yanlıştır?\nI. Cell free DNA genom düzeyinde fetal tarama testidir\nII. Cell free DNA testi Trizomi 21 sonucu %100 doğruluktadır.\nIII. Cell free DNA ile fetüsün cinsiyet tayini yapılabilir.",
        options: [
            "Yalnız II",
            "Yalnız I",
            "Yalnız III",
            "I, II ve III",
            "II ve III"
        ],
        correctAnswer: "Yalnız II"
    },
    {
        question: "58-Birinci basamak hekimliğinde gebeliğin ilk izleminde aşağıdakilerden hangisi yapılmaz?",
        options: [
            "Fetüsün ağırlığı ölçülür",
            "Kilo ölçümü",
            "Tansiyon ölçümü",
            "Kan grubu tayını",
            "Gebelik sayısı ve gebelik haftası tayini"
        ],
        correctAnswer: "Fetüsün ağırlığı ölçülür"
    },
    {
        question: "59-Aşağıdakilerden hangisi tokoliz amaçlı kullanılamaz?",
        options: [
            "Karbetosin",
            "Nifedipin",
            "Magnezyum",
            "Indometazin",
            "Ritodrin"
        ],
        correctAnswer: "Karbetosin"
    },
    {
        question: "60-32 yaşında iki çocuklu... Aşağıdakilerden hangisinin varlığında kesin acil doğum planlanır?",
        options: [
            "Umblikal arter doppler ölçümünde diyastolik ters akım ve serebroplasental oran (CPR) ≤1",
            "Umblikal arter sistol/diyastol oranı %95 persentil üzerinde",
            "Umblikal arter diyastolik akım kaybı",
            "Uterin arterde çentik görünümü",
            "Duktus Venosus dopplerinde normal görünüm"
        ],
        correctAnswer: "Umblikal arter doppler ölçümünde diyastolik ters akım ve serebroplasental oran (CPR) ≤1"
    },
    {
        question: "61-Otuz yaşında daha önce doğum yapmamış... Yukarıdaki olguda ilk aşamada yapılması gereken nedir?",
        options: [
            "Magnezyum sülfat verilmesi ve doğuma alınması gerekir",
            "Indometazinle tokoliz uygulanır",
            "Nifedipin ile tokoliz uygulanır",
            "Hasta 1 hafta sonra kontrole çağrılır",
            "Tansiyonu düşürülür ve 3 gün sonra kontrol önerilir"
        ],
        correctAnswer: "Magnezyum sülfat verilmesi ve doğuma alınması gerekir"
    },
    {
        question: "62-FDA sınıflandırmasında B kategorisindeki ilaçların tanımı aşağıdakilerden hangisidir?",
        options: [
            "Hayvanda teratojen değil, insanda bilinmiyor",
            "İnsan ve hayvanda güvenli",
            "İnsan ve hayvanlarda etkisi bilinmiyor",
            "Gebelikte kesin olarak kullanılmaz",
            "İnsan ve hayvanda teratojen"
        ],
        correctAnswer: "Hayvanda teratojen değil, insanda bilinmiyor"
    },
    {
        question: "63-Estrojen+progesteron kombine kontraseptifler ile ilgili aşağıdakilerden hangisi doğrudur?",
        options: [
            "Etki mekanizmalarından biri ovulasyon inhibisyonudur",
            "Yalnızca intramusküler kullanımları mevcuttur.",
            "İçerdikleri estrojen miktarı 50 mcg üzerinde olmalıdır",
            "Sadece trifazik formları vardır.",
            "Hiçbir yan etkileri yoktur."
        ],
        correctAnswer: "Etki mekanizmalarından biri ovulasyon inhibisyonudur"
    },
    {
        question: "64-Uriner sistemin nonspesifik enfeksiyonları ile ilgili aşağıdaki ifadelerden hangisi/hangileri doğrudur?\nI. 3 yaşında ateşli ÜSE geçiren, konjenital malformasyonu olmayan bir çocuğa 10 günlük uygun antibiyotik tedavisi vermek yeterlidir\nII. Gebelerde üriner sistem enfeksiyon tedavisi 7 güne tamamlanmalıdır.\nIII. EAU kılavuzuna göre sistit atağı geçiren bir kadın hastada 3 günlük trimetoprim sulfmetaksazol, lokal antibiyotik direnci yoksa yeterlidir.\nIV. Sistit atağı geçiren bir gebede verdiğimiz antibiyotiğe yanıtsızlık olmuşsa kinolon grubu geniş spektrumlu bir antibiyotiğe geçmemiz gerekir",
        options: [
            "II ve III",
            "I, II ve III",
            "II, III ve IV",
            "I, II ve IV",
            "I ve III"
        ],
        correctAnswer: "II ve III"
    },
    {
        question: "65-Obstüktif üropatiyle ilgili aşağıdaki ifadelerden hangisi/ hangileri doğru değildir?\nI. Akut üriner retansiyonlar genellikle asemptomatiktir.\nII. Üst üriner sistem obstrüksiyonunda kolik ağrı olabilir.\nIII. Hastanın kullandığı ilaçlar da potansiyel bir retansiyon sebebi olarak akılda tutulmalıdır.\nIV. Suprapubik aspirasyon yapılırken sterilite şartlarına özen gösterilmesi zaruri değildir.",
        options: [
            "I ve IV",
            "I, II ve III",
            "II ve III",
            "I, III ve IV",
            "II, III ve IV"
        ],
        correctAnswer: "I ve IV"
    },
    {
        question: "66-BPH tedavisi ile ilgili aşağıdaki önermelerden hangisi/hangileri doğrudur?\nI. Akut üriner retansiyon ve cerrahi riskini azaltan medikal ajan PDE5 inhibitörü olan ajanlardır\nII. Alfa blokörler etkileri hızlı görüldüğü için yaygın kullanılan ajanlardandır fakat yalnızca semptomatik iyileşme sağlarlar.\nIII. Tekrarlayan üriner enfeksiyon kesin cerrahi endikasyonlardandır.\nIV. Konservatif izlemde hastaya soğuktan korunması, kabız kalmaması ve mesane iritan gıdalardan kaçınılması önerilmelidir.",
        options: [
            "II, III ve IV",
            "I ve II",
            "I, II ve IV",
            "I, III ve IV",
            "I, II, III ve IV"
        ],
        correctAnswer: "II, III ve IV"
    },
    {
        question: "67-Genitoüriner sistem travmaları ile ilgili aşağıdaki İfadelerden hangisi/hangileri doğrudur?\nI. Grade I böbrek yaralanması subkapsüler hematomu tanımlar\nII. Mesane rüptüründe en iyi tanı yöntemi sistografidir.\nIII. Penil fraktür vakalarının çoğu acil servise idrar yapamama şikayeti ile başvurur.\nIV. Skrotum travmasına bağlı tunika vajinalisin iki yaprağının arasına kan toplanmasına travmatik hidrosel denir.",
        options: [
            "I ve II",
            "I, II ve III",
            "I ve IV",
            "II ve III",
            "I, II ve IV"
        ],
        correctAnswer: "I ve II"
    },
    {
        question: "68-Üriner sistemin nonspesifik enfeksiyonları ile ilgili aşağıdaki ifadelerden hangisi/hangileri doğrudur?\nI. Sistit tedavisinden sonra iki hafta içinde aynı bakteri ile gelişen enfeksiyona reenfeksiyon denir.\nII. 50 yaşından sonra üriner sistem enfeksiyonları BPH nedeniyle erkeklerde aynı yaş grubundaki kadınlardan daha sık görülür.\nIII. Patojenler en sık asendan yolla enfeksiyona sebebiyet verirler.\nIV. Patogenezde en sık izole edilen mikroorganizma barsak florasında da bulunan enterokoklardır.\nV. Pollaküri/noktüri UÇEP'de üriner sistem enfeksiyonu ile ilişkilendirilmiş semptomlardandır.",
        options: [
            "III ve V",
            "I, III ve V",
            "II, III ve IV",
            "II, IV ve V",
            "I, II, III ve V"
        ],
        correctAnswer: "III ve V"
    },
    {
        question: "69-Üretritler için aşağıdaki önermelerden hangisi/hangileri doğrudur?\nI. Gonokoksik üretritlerde ilk seçenek antibiyotik kinolon grubu olmalıdır.\nII. Gonokoksik üretritli bir hastaya tedavi verirken mutlaka non-gonokoksik üretritleri de kapsamalıdır.\nIII. Antibiyotik tedavisi başlamadan önce mutlaka tanı kültür ile doğrulanmalıdır.",
        options: [
            "Yalnız II",
            "Yalnız I",
            "I ve II",
            "II ve III",
            "I, II ve III"
        ],
        correctAnswer: "Yalnız II"
    },
    {
        question: "70-CYBE ile ilgili etken hastalık eşleştirmelerinden hangisi yanlıştır?",
        options: [
            "Şankroid - HSV Tip 2",
            "Condyloma Accuminata - HPV",
            "Lenfogranuloma Venorum - Clamydia Trachomatis",
            "Sifiliz - Treponema Pallidum",
            "Üretrit - Neisseria Gonorrhoeae"
        ],
        correctAnswer: "Şankroid - HSV Tip 2"
    },
    {
        question: "71-BPH ile ilgili aşağıdaki önermelerden hangisi/hangileri doğrudur?\nI. Prostat bezinin fizik incelemesi yalnızca rektal yoldan yapılabilir.\nII. Prostat bezinin hacmi ne kadar artarsa hastanın obstrüktif semptomları o derecede fazla olur.\nIII. Prostat bezi hiperplazisi için çoğunlukla ortamda androjenlerin bulunması gerekir.\nIV. BPH hastaları tedavisiz kaldığında hastalar tarafımıza KBY ile başvurabilirler.",
        options: [
            "I, III ve IV",
            "I ve II",
            "I, II ve III",
            "II, III ve IV",
            "I, II, III ve IV"
        ],
        correctAnswer: "I, III ve IV"
    },
    {
        question: "72-Genitoüriner sistem travmaları ile ilgili aşağıdaki ifadelerden hangisi/hangileri doğrudur?\nI. Grade V böbrek yaralanmalarında laserasyon toplayıcı sisteme uzanır.\nII. İçinde hematom ile birlikte segmental renal arter veya ven hasarı Grade IV olarak sınıflandırılır.\nIII. Üreter travmalarının çoğu iyatrojenik şekilde oluşur",
        options: [
            "I, II ve III",
            "I ve III",
            "II ve III",
            "Yalnız I",
            "Yalnız III"
        ],
        correctAnswer: "I, II ve III"
    },
    {
        question: "73-Testis tümörleri ile ilgili olarak aşağıdakilerden hangisi/hangileri doğrudur?\nI. AFP tüm hastaların %50-70'inde yükselir.\nII. LDH koryokarsinomda yükselmez.\nIII. Serum yarılanma ömrü AFP=5-7 gün, hCG=2-3 gündür\nIV. HCG seminomda yükselebilir.",
        options: [
            "I ve IV",
            "I, II ve IV",
            "I, III ve IV",
            "I ve III",
            "II, III ve IV"
        ],
        correctAnswer: "I ve IV"
    },
    {
        question: "74-Prostat kanseri ile ilgili aşağıdakilerden hangisi/hangileri doğrudur?\nI. Prostat kanseri tanısı için en önemli yöntemler parmakla rektal muayene ve serum PSA düzeyi ölçümüdür\nII. Prostat kanserlerinin en sık semptomu ağrısız hematüridir.\nIII. Prostat kanserleri için en önemli risk faktörü yaş ve ırktır",
        options: [
            "I ve III",
            "Yalnız I",
            "I, II ve III",
            "I ve II",
            "II ve III"
        ],
        correctAnswer: "I ve III"
    },
    {
        question: "75-Aşağıdakilerden hangisi/hangileri böbrek tümörleri için doğrudur?\nI. Tüm hastalara cerrahi öncesi iğne biyopsisi ile tanı konulmalıdır.\nII. Böbreğin kistik lezyonlarının değerlendirilmesinde Bosniak klasifikasyonu kullanılır.\nIII. Wilms tümörü malign karakterli bir tümördür.",
        options: [
            "II ve III",
            "Yalnız I",
            "I ve II",
            "Yalnız II",
            "I, II ve III"
        ],
        correctAnswer: "II ve III"
    },
    {
        question: "76-Aşağıdakilerden hangisi/hangileri hematüri ile ilgili doğru bir tanımlamadır?\nI. Hematüri ile gelen her hastada travma öncelikle sorgulanmalıdır.\nII. Hematüriye sıklıkla hematokezya eşlik eder.\nIII. Aksi kanıtlanmadıkça hematüriler üriner sistem kaynaklı bir tümörün belirtisi olarak kabul edilmelidir",
        options: [
            "I ve III",
            "I, II ve III",
            "Yalnız I",
            "Yalnız II",
            "Yalnız III"
        ],
        correctAnswer: "I ve III"
    },
    {
        question: "77-Aşağıdakilerden hangisi ürolojik acillerden biri değildir?",
        options: [
            "Vezikoüreteral reflü",
            "Fournier Gangreni",
            "Priapizm",
            "Parafimozis",
            "Akut üriner retansiyon"
        ],
        correctAnswer: "Vezikoüreteral reflü"
    },
    {
        question: "78-Testis tümörleri ile ilgili aşağıdaki histolojik tiplerden hangisi/hangileri germ hücreli testis tümörü sınıfına girer?\nI. Disgerminom\nII. Koryokarsinom\nIII. Leydig hücreli tümör\nIV. Sertoli hücreli tümör",
        options: [
            "Yalnız I",
            "I ve II",
            "II, III ve IV",
            "I, II, III ve IV",
            "I, III ve IV"
        ],
        correctAnswer: "I ve II"
    },
    {
        question: "79-Aşağıdaki önermelerden hangisi/hangileri prostat kanserleri için doğrudur?\nI. Prostatta en sık malign histolojik tip adenokanserdir\nII. Nöroendokrin prostat kanserlerinde serum PSA değeri yükselmeyebilir.\nIII. Günümüzde prostat kanserlerinin çoğu radyoterapi ile tedavi edilmektedir.\nIV. Aktif izlemin prostat kanserinin tedavisinde yeri yoktur.",
        options: [
            "I ve II",
            "Yalnız I",
            "Yalnız II",
            "I, II ve III",
            "I, II ve IV"
        ],
        correctAnswer: "I ve II"
    },
    {
        question: "80-Aşağıdakilerden hangisi/hangileri mesane tümörleri ile ilgili olarak doğru bir tanımlamadır?\nI. Schistosoma haematobium enfeksiyonu mesane tümörü gelişimi için bir risk faktörüdür.\nII. En sık görülen histopatolojik tipi ürotelyal karsinoma ve varyantlarıdır.\nIII. En önemli tanısal değerlendirme yöntemi sistoskopidir.\nIV. Tüm hastalarda üst üriner sistem değerlendirilmelidir.",
        options: [
            "I, II, III ve IV",
            "II, III ve IV",
            "II ve III",
            "I, III ve IV",
            "I, II ve III"
        ],
        correctAnswer: "I, II, III ve IV"
    },
    {
        question: "81-Mesane tümörleri ile ilgili aşağıdakilerden hangisi yanlıştır?",
        options: [
            "E.coli enfeksiyonu predispozan faktörlerden biridir.",
            "Hastaların yaklaşık yarısında tütün kullanımı mevcuttur",
            "En sık olarak üreter orifisleri ve trigon çevresinde izlenir",
            "T2 mesane tümörlerinin tedavisinde Radikal sistektomi en uygun seçenektir.",
            "Intravezikal BCG kasa invaze olmayan ürotelyal mesane tümörlerinin tedavisinde kullanılmaktadır"
        ],
        correctAnswer: "E.coli enfeksiyonu predispozan faktörlerden biridir."
    },
    {
        question: "82-Alt üriner sistem disfonksiyonları ile ilgili yanlış ifadelerin bulunduğu seçenek hangisidir?\nI) İdrarın depolanma fazında, α-1 adrenerjik uyarım mesane çıkımının kapatılmasını sağlar.\nII) İdrarın boşaltım fazında, β-2 ve β-3 uyarımın kesilmesi mesane gövdesinde gevşemeye katkıda bulunur\nIII) Mesanenin, düşük intravezikal basınçta ve uygun his ile idrarın artan miktarına uyumuna kompliyans denir.\nIV) İdrarın boşaltım fazında parasempatik uyarım detrüsör relaksasyonuna sebep olur\nV) İdrarın depolanma fazında kontraktiliteyi sağlayan parasempatik uyarım engellenir.",
        options: [
            "II-IV",
            "I-II-III",
            "II-III-IV",
            "IV-V",
            "I-V"
        ],
        correctAnswer: "II-IV"
    },
    {
        question: "83-Alt üriner sistem disfonksiyonları ile ilgili doğru ifadelerin bulunduğu seçenek hangisidir?\nI) Alt üriner sistem disfonksiyonlarının 1. basamak değerlendirilmesinde ürodinami yer alır.\nII) Kadınlarda demans ve kognitif bozukluklar stres tip üriner inkontinans risk faktörleri içerisinde yer alır.\nIII) Üriner inkontinans tedavisinde artifisiyal üriner sfinkter takılması kadınlarda bir cerrahi tedavi seçeneği değildir.\nIV) Aşırı aktif mesane hastalarında sıkışma tipi idrar kaçırma görülür.\nV) Stres tip idrar kaçırma tedavisinde kegel egzersizlerinin herhangi bir etkisi yoktur.",
        options: [
            "II-IV",
            "I-V",
            "III-IV-V",
            "I-III-V",
            "I-II"
        ],
        correctAnswer: "II-IV"
    },
    {
        question: "84-Üretral kateterizasyonla ilgili ifadelerden hangisi yanlıştır?",
        options: [
            "Double (çift) J stent konulması sık kullanılan üretral kateterizasyon yöntemlerinden birisidir",
            "Kullanılan kateterlerin boyutları French (Fr) skalası ile belirtilir",
            "Kateterizasyon sırasında direnç varsa zorlanmamalı ve obstrüksiyon seviyesi belirlenmelidir.",
            "Üretra darlığı, zorlu bir üretral kateterizasyon işlemi sonrası gelişebilecek bir komplikasyondur",
            "Üretral kateterizasyon yapılamayan hastalarda, perkütan sistostomi konulması alternatif bir üriner diversiyon metodudur"
        ],
        correctAnswer: "Double (çift) J stent konulması sık kullanılan üretral kateterizasyon yöntemlerinden birisidir"
    },
    {
        question: "85-Hangisi fleksible sistoskop aletinin avantajlarından birisi değildir?",
        options: [
            "Irrigasyon kanalının daha geniş olması nedeniyle daha iyi görüş sağlar",
            "Sistoskopun distal ucu 180° ye kadar dönebilir.",
            "Daha az invaziv bir işlem olup hasta konforu daha iyidir.",
            "Yüksek mesane boynunda aletin mesaneye daha kolay geçmesini sağlar.",
            "Mesanenin her alanının iyi değerlendirilebilmesini sağlar."
        ],
        correctAnswer: "Irrigasyon kanalının daha geniş olması nedeniyle daha iyi görüş sağlar"
    },
    {
        question: "86-Üriner sistem taş hastalığında aşağıdakilerden hangisi cerrahi endikasyon oluşturmaz?",
        options: [
            "Üriner sistem taşına ek olarak unilateral veya bilateral çift toplayıcı sistem mevcut olması",
            "Üriner sistem taşlarına bağlı inatçı kolik ağrı şikayeti",
            "Üriner sistem taşına bağlı piyonefroz ya da ürosepsis riski olması durumu",
            "Üriner sistem taşının yaptığı obstrüksiyona bağlı gelişecek akut böbrek yetmezliği riski durumu",
            "Çapı 27 mm olan üreter taşı olması durumu"
        ],
        correctAnswer: "Üriner sistem taşına ek olarak unilateral veya bilateral çift toplayıcı sistem mevcut olması"
    },
    {
        question: "87-Üriner sistem taş hastalığı ile ilgili aşağıdaki ifadelerden hangisi yanlıştır?",
        options: [
            "İntravenöz piyelografinin kolik ağrı sırasında tanı değeri yüksektir",
            "Gut hastalığı, malabsorbsiyon, distal renal tübüler asidoz taş oluşumuna yatkınlık yaratan hastalıklardandır",
            "Süpersatürasyon, nükleasyon ve agregasyon taş oluşumu teorileri arasında yer almaktadır.",
            "Magnezyum, sitrat, sülfatlar, pirofosfat taş oluşumu inhibitörleri arasında yer almaktadır.",
            "Kalıtım, cinsiyet ve obezite taş oluşumunda etkili epidemiyolojik faktörlerdir"
        ],
        correctAnswer: "İntravenöz piyelografinin kolik ağrı sırasında tanı değeri yüksektir"
    },
    {
        question: "88-Doğru ifadelerin bulunduğu seçenek hangisidir?\nI) Unilateral renal agenezi 1/5.000-10.000 doğumda görülür ve erkeklerde daha sıktır.\nII) En sık görülen ektopik böbrek türü at nalı böbrektir.\nIII) Böbrek füzyon anomalilerine iskelet sistemi anomalileri eşlik edebilir.\nIV) Hipospadias cerrahi tedavisinde serbest greftler kullanılmaz.\nV) Epispadias ile birlikte inkontinans görülmez",
        options: [
            "I-III",
            "II-III-IV",
            "I-V",
            "III-IV",
            "IV-V"
        ],
        correctAnswer: "I-III"
    },
    {
        question: "89-At nalı böbrek ile ilgili ifadelerden hangisi yanlıştır?",
        options: [
            "Tanı konulduğunda mutlaka cerrahi müdahale yapılması gerekir.",
            "Böbrek füzyon anomalileri arasında en sık görülenidir.",
            "Üreteropelvik darlık ve vezikoüretral reflü gibi patolojiler eşlik edebilir.",
            "Obstrüksiyona sebep olarak taş oluşumu, hidronefroz ve hematüri görülebilir",
            "At nalı böbrekte birleşme yerine istmus adı verilir."
        ],
        correctAnswer: "Tanı konulduğunda mutlaka cerrahi müdahale yapılması gerekir."
    },
    {
        question: "90-Erkekte fertilite potansiyelini kötü yönde etkileyebilen durumları en iyi tanımlayan seçeneği bulunuz\nI. sigara\nII. obezite\nIII. egzersiz",
        options: [
            "I ve II",
            "I ve III",
            "I",
            "II",
            "I, II, III"
        ],
        correctAnswer: "I ve II"
    },
    {
        question: "91-Erektil disfonksiyon varlığında akla gelmesi gereken sorunlar listesini en iyi tanımlayan seçeneği bulunuz.\nI. Kardiyolojik sorunlar\nII. Endokrinolojik sorunlar\nIII. Nörolojik sorunlar",
        options: [
            "I ve II ve III",
            "yalnızca I",
            "I ve II",
            "I ve III",
            "II ve III"
        ],
        correctAnswer: "I ve II ve III"
    },
    {
        question: "92-İntraskrotal ekstratestiküler kitle tanımına uyanları en iyi tanımlayan seçeneği bulunuz\nI. inguinal herni\nII. varikosel\nIII. hidrosel\nIV. spermatik kord kisti",
        options: [
            "I ve II ve III ve IV",
            "yalnızca I",
            "yalnızca III",
            "I ve III",
            "II ve III"
        ],
        correctAnswer: "I ve II ve III ve IV"
    },
    {
        question: "93-Pelvik ağrı ile ilişkilendirilmiş, \"çekirdek hastalık\" veya \"klinik problem\" başlıkları içinde \"acil durumu tanımlayarak ilk tedavisini yapabilmeli, gerektiğinde uzmana yönlendirebilmeli\" düzeyine de sahip olan seçeneği bulunuz (UÇEP 2020 kapsamında)",
        options: [
            "Üriner sistem taş hastalığı",
            "Üriner sistem enfeksiyonları",
            "Premenstrüel sendrom",
            "Pelvik enflamatuvar hastalık",
            "Pelvik ağrı sendromu"
        ],
        correctAnswer: "Üriner sistem taş hastalığı"
    },
    {
        question: "94-UÇEP 2020'de Obstrüktif Üropati ile ilişkilendirilmeyen semptom hangisi/hangileridir?\nI. Pelvik kitle\nII. Pollaküri\nIII. Dizüri\nIV. Kolik ağrı",
        options: [
            "II ve III",
            "I, II ve III",
            "I ve IV",
            "I, III ve IV",
            "II, III ve IV"
        ],
        correctAnswer: "II ve III"
    },
    {
        question: "95-Aşağıdakilerden hangisi radyolojik görüntülemede \"Adenomyosis\" için doğru değildir?",
        options: [
            "Endometriyal dokunun uterus dışında başka organlarda yerleşimidir",
            "Endometriyal dokunun fokal veya diffüz olarak miyometriyum içerisine yerleşimidir",
            "Myometriyal/Endometriyal sınırda silinme izlenir",
            "Uterusta diffüz boyut artışı izlenir",
            "Myometriumda kistler izlenir."
        ],
        correctAnswer: "Endometriyal dokunun uterus dışında başka organlarda yerleşimidir"
    },
    {
        question: "96-Aşağıdakilerden hangisi intravenöz pyelografi' de (IVP) ayırt edilebilen anatomik yapılardan değildir?",
        options: [
            "Prostat bezi",
            "Böbrekler",
            "Pelvikaliksiyel yapılar",
            "Mesane",
            "Üreterler"
        ],
        correctAnswer: "Prostat bezi"
    },
    {
        question: "97-Aşağıdakilerden hangisi standardize bir mamografi raporunda bulunması gerekli bilgilerdendir?\n1. Tetkik endikasyonu\n2. Klinik bilgi\n3. Meme dansitesi\n4. Bulgular\n5. Eski tetkiklerle karşılaştırma\n6. Sonuç değerlendirmesi\n7. Öneriler",
        options: [
            "1, 2, 3, 4, 5, 6, 7",
            "4, 6, 7",
            "1, 3, 4, 5, 6",
            "1, 2, 3, 4, 5, 6",
            "1, 2, 3, 4, 6, 7"
        ],
        correctAnswer: "1, 2, 3, 4, 5, 6, 7"
    },
    {
        question: "98-Batın grafisinde aşağıdakilerden hangisi ince bağırsak obstrüksüyonu için doğru değildir?",
        options: [
            "Yatarak batın grafisinde hava sıvı seviyeleri",
            "3 cm den geniş bağırsak segmentleri",
            "3 den fazla genişlemiş bağırsak segmentleri",
            "Dilate bağırsak segmentleri santralde yerleşmiştir",
            "Kolonda azalmış hava ya da hava izlenmemesi"
        ],
        correctAnswer: "Yatarak batın grafisinde hava sıvı seviyeleri"
    },
    {
        question: "99-Dizüri şikayeti olan ve üriner sistem enfeksiyonu tanısı düşünülen bir hasta hakkında doğru ifadelerin bulunduğu seçenek hangisidir?\nI) Hamile olan kadınlarda gelişen üriner sistem enfeksiyonları komplike üriner sistem enfeksiyonu olarak kabul edilir\nII) Florokinon grubu antibiyotikler üriner sistem enfeksiyonu tedavisinde profilaksi amacıyla kullanılır\nIII) Üriner sistem enfeksiyonlarında en sık görülen yayılım şekli asendan yayılımdır\nIV) Hastanın idrar kültüründe vankomisine dirençli eriterekok üremesi panik bir değer değildir.\nV) Üriner sistem enfeksiyonu tanısında altın standart idrar kültürüdür.",
        options: [
            "I-III-V",
            "I-II",
            "II-V",
            "I-V",
            "II-III-IV"
        ],
        correctAnswer: "I-III-V"
    },
    {
        question: "100-Aşağıdaki maternal hastalıklardan hangileri konjenital anomaliye yol açabilir?\nI: Tip 1 Diabetes mellitus\nII: Gestasyonel Diyabet\nIII: Fenil ketonüri\nIV: Androjen salgılayan tümörler",
        options: [
            "I-III-IV",
            "I-II-III-IV",
            "III-IV",
            "I-II",
            "I-II-III"
        ],
        correctAnswer: "I-III-IV"
    }
];


let currentQuestionIndex = 0;
let score = 0;
let shuffledQuestions = [];

// Testi başlatan fonksiyon
function startQuiz() {
    currentQuestionIndex = 0;
    score = 0;
    questionContainerElement.classList.remove('hide');
    resultsContainerElement.classList.add('hide');
    nextButton.classList.add('hide');
    
    // Soruları ve her sorunun seçeneğini karıştır
    shuffledQuestions = [...questions].sort(() => Math.random() - 0.5);
    shuffledQuestions.forEach(q => {
        q.options.sort(() => Math.random() - 0.5);
    });
    
    showQuestion(shuffledQuestions[currentQuestionIndex]);
}

// Soruyu ekrana getiren fonksiyon
function showQuestion(question) {
    resetState();
    
    // Soru numarasını (örn: "7-") ve metnini ayır
    const questionText = question.question.substring(question.question.indexOf('-') + 1).trim();
    const questionNumber = question.question.split('-')[0].trim();
    
    questionElement.innerHTML = `<strong>Soru ${currentQuestionIndex + 1} / ${questions.length} (Orijinal No: ${questionNumber}):</strong><br>${questionText.replace(/\n/g, '<br>')}`;
    
    question.options.forEach(optionText => {
        const button = document.createElement('button');
        button.innerText = optionText;
        button.classList.add('btn');
        button.addEventListener('click', () => selectAnswer(button, optionText, question.correctAnswer));
        answerButtonsElement.appendChild(button);
    });
}

// Bir önceki sorunun durumunu sıfırlayan fonksiyon
function resetState() {
    nextButton.classList.add('hide');
    while (answerButtonsElement.firstChild) {
        answerButtonsElement.removeChild(answerButtonsElement.firstChild);
    }
}

// Cevap seçildiğinde çalışan fonksiyon
function selectAnswer(selectedButton, selectedAnswer, correctAnswer) {
    // Tüm butonları devre dışı bırak
    Array.from(answerButtonsElement.children).forEach(button => {
        button.disabled = true;
        // Doğru cevabı yeşil yap
        if (button.innerText === correctAnswer) {
            button.classList.add('correct');
        }
    });

    // Seçilen cevap yanlışsa kırmızı yap
    if (selectedAnswer !== correctAnswer) {
        selectedButton.classList.add('incorrect');
    } else {
        // Doğruysa skoru artır
        score++;
    }

    // "Sonraki Soru" butonunu göster
    if (shuffledQuestions.length > currentQuestionIndex + 1) {
        nextButton.innerText = `Sonraki Soru (${currentQuestionIndex + 2} / ${questions.length})`;
        nextButton.classList.remove('hide');
    } else {
        // Test bittiyse sonuçları göster
        showResults();
    }
}

// Sonuçları gösteren fonksiyon
function showResults() {
    questionContainerElement.classList.add('hide');
    resultsContainerElement.classList.remove('hide');
    scoreElement.innerText = `${score} / ${questions.length}`;
}

// "Sonraki Soru" butonuna tıklandığında
nextButton.addEventListener('click', () => {
    currentQuestionIndex++;
    showQuestion(shuffledQuestions[currentQuestionIndex]);
});

// "Tekrar Başla" butonuna tıklandığında
restartButton.addEventListener('click', startQuiz);

// Testi Başlat
startQuiz();
