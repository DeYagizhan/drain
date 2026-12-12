// Exercise IDs are persistent keys in workout history and backups. Append new entries.
const exercises = [
  {
    "id": 0,
    "name": "Plate Loaded Chest Press",
    "region": "Göğüs",
    "category": "Gym",
    "guide": [
      "Tutacaklar göğsünün orta hizasına gelecek şekilde oturağı ayarla. Ayak tabanların zemine, sırtın mindere otursun.",
      "Bileklerini önkollarınla aynı çizgide tut. Omuzlarını öne yuvarlamadan tutacakları ileri it ve kontrollü dön."
    ]
  },
  {
    "id": 1,
    "name": "Smith Machine Low Incline Press",
    "region": "Göğüs",
    "category": "Gym",
    "guide": [
      "Sehpayı hafif eğime getir. Boş barı indirerek sehpayı, bar üst göğsüne yaklaştığında bileklerin dirseklerinin üzerinde kalacak şekilde yerleştir.",
      "Emniyet durdurucularını dene. Ayaklarını yere bas, sırtını sehpada tut ve barı ray boyunca it."
    ]
  },
  {
    "id": 2,
    "name": "Chest Fly Machine",
    "region": "Göğüs",
    "category": "Gym",
    "guide": [
      "Kolları kavradığında dirseklerin omuz hizasında veya biraz aşağıda olsun. Başlangıç açıklığını omzunun rahat ettiği aralığa getir.",
      "Sırtın destekteyken kollarını önde birleştir. Dirsek açını büyük ölçüde sabit tutarak geri aç."
    ]
  },
  {
    "id": 3,
    "name": "Shoulder Press Machine",
    "region": "Omuz",
    "category": "Gym",
    "guide": [
      "Tutacaklar omuzlarının hemen üzerinde başlayacak şekilde koltuğu ayarla. Bileklerin dirseklerin üzerinde, sırtın minderde olsun.",
      "Belini aşırı kavislendirmeden yukarı it. Dirseklerini hafif önde tutarak başlangıca dön."
    ]
  },
  {
    "id": 4,
    "name": "Lateral Raise",
    "region": "Omuz",
    "category": "Gym",
    "guide": [
      "Ayaklarını kalça genişliğinde aç. Dambıllar yanlarında, dirseklerin hafif bükülü olsun.",
      "Kollarını gövdenin biraz önünden yanlara kaldır. Omuz hizasına yaklaşınca kontrollü indir."
    ]
  },
  {
    "id": 5,
    "name": "Triceps Pushdown",
    "region": "Triceps",
    "category": "Gym",
    "guide": [
      "Makarayı yukarı al. Dirseklerin yanlarında, bileklerin düz, dizlerin hafif bükülü olsun.",
      "Üst kolları sabit tutarak dirseklerini aç. Ağırlık dönüşte omuzlarını yukarı çekmesin."
    ]
  },
  {
    "id": 6,
    "name": "Overhead Rope Extension",
    "region": "Triceps",
    "category": "Gym",
    "guide": [
      "İpi iki elle tutup makaraya sırtını dön. Bir ayağını öne al, ipi başının arkasına getir ve dirseklerini yukarı yönelt.",
      "Kaburgalarını kaldırmadan dirseklerini aç. Üst kollarının yönünü koruyarak ipi geri getir."
    ]
  },
  {
    "id": 7,
    "name": "Lat Pulldown",
    "region": "Sırt",
    "category": "Gym",
    "guide": [
      "Uyluk pedini bacaklarını rahatça sabitleyecek yüksekliğe getir. Ayaklarını yere bas, barı omuz genişliğinden biraz açık kavra.",
      "Gövdeni hafif geriye al. Dirseklerini aşağı çekerek barı üst göğsüne yaklaştır ve kontrollü bırak."
    ]
  },
  {
    "id": 8,
    "name": "Plate Loaded Wide Grip Row",
    "region": "Sırt",
    "category": "Gym",
    "guide": [
      "Göğüs pedini, kolların açıkken bile göğsün pede değecek şekilde ayarla. Geniş tutacakları bileklerin düzken kavra.",
      "Göğsünü pedde tutup dirseklerini geriye götür. Omuzlarını kulaklarına kaldırmadan kollarını yeniden uzat."
    ]
  },
  {
    "id": 9,
    "name": "Cable Row",
    "region": "Sırt",
    "category": "Gym",
    "guide": [
      "Ayaklarını platforma yerleştir. Dizlerini hafif bük, omurganı doğal konumunda tut ve tutacağı iki elinle kavra.",
      "Tutacağı alt kaburgalarına doğru çek. Gövdeni ileri geri sallamadan kollarını uzat."
    ]
  },
  {
    "id": 10,
    "name": "Incline Dumbbell Curl",
    "region": "Biceps",
    "category": "Gym",
    "guide": [
      "Eğimli sehpaya yaslan, ayaklarını yere bas. Kolların yanlarda serbestçe sarksın, avuçların öne dönük olsun.",
      "Üst kolunu öne savurmadan dirseğini bük. Dambılı kontrollü şekilde indir."
    ]
  },
  {
    "id": 11,
    "name": "Cable Curl",
    "region": "Biceps",
    "category": "Gym",
    "guide": [
      "Makarayı aşağıya al, yüzünü kabloya dön. Barı avuç içlerin yukarı bakacak şekilde tut.",
      "Dirseklerini gövdene yakın tutarak barı kaldır. Bileklerini bükmeden yavaşça indir."
    ]
  },
  {
    "id": 12,
    "name": "Hammer Curl",
    "region": "Biceps",
    "category": "Gym",
    "guide": [
      "Dambılları yanlarında, avuç içlerin birbirine bakacak biçimde tut. Omuzların gevşek olsun.",
      "Başparmakların yukarı bakarken dirseklerini bük. Gövdeni sallamadan indir."
    ]
  },
  {
    "id": 13,
    "name": "Reverse Barbell Curl",
    "region": "Ön kol",
    "category": "Gym",
    "guide": [
      "Barı avuç içlerin aşağı bakacak şekilde yaklaşık omuz genişliğinde kavra. Bileklerini önkollarınla hizala.",
      "Dirseklerin yanlarda kalırken barı kaldır. İnişte de aynı tutuşu koru."
    ]
  },
  {
    "id": 14,
    "name": "Leg Press",
    "region": "Ön bacak",
    "category": "Gym",
    "guide": [
      "Sırtını ve kalçanı mindere yasla. Ayaklarını platforma yaklaşık omuz genişliğinde yerleştir.",
      "Dizlerini ayak uçlarının yönünde bük. Kalçan pedden kalkmadan önce dur ve platformu tüm ayağınla it."
    ]
  },
  {
    "id": 15,
    "name": "Smith Machine Squat",
    "region": "Ön bacak",
    "category": "Gym",
    "guide": [
      "Barı üst sırtına yerleştir. Ayak konumunu boş barla dene ve emniyet durdurucularını çalışma derinliğine göre ayarla.",
      "Ayak tabanların yerde kalırken kalça ve dizlerini birlikte bük. Dizlerin ayak uçlarınla aynı yönde ilerlesin."
    ]
  },
  {
    "id": 16,
    "name": "Leg Extension",
    "region": "Ön bacak",
    "category": "Gym",
    "guide": [
      "Dizinin yanını makinenin dönme ekseniyle hizala. Alt pedi ayak bileğinin biraz üzerine, kaval kemiğinin önüne getir.",
      "Sırtın destekteyken dizlerini aç. Ağırlığı savurmadan başlangıca dön."
    ]
  },
  {
    "id": 17,
    "name": "Seated Leg Curl",
    "region": "Arka bacak",
    "category": "Gym",
    "guide": [
      "Dizini makinenin eksenine hizala. Alt silindir topuğunun hemen üzerinde, üst ped uyluğunda olsun.",
      "Kalçanı koltukta tutarak topuklarını aşağı ve geriye çek. Yavaşça geri dön."
    ]
  },
  {
    "id": 18,
    "name": "Cable Rear Delt Fly",
    "region": "Omuz",
    "category": "Gym",
    "guide": [
      "Makaraları yaklaşık omuz hizasına getir. Karşı kabloları tut, dirseklerini hafif bük ve gövdeni sabitle.",
      "Kolları omuz hizasına yakın bir yay çizerek yanlara aç. Dirsek açını koruyarak geri dön."
    ]
  },
  {
    "id": 19,
    "name": "Romanian Deadlift",
    "region": "Arka bacak",
    "category": "Gym",
    "guide": [
      "Barı uyluklarının önünde tut. Dizlerin hafif bükülü, ayakların kalça genişliğinde olsun.",
      "Kalçanı geriye gönderirken barı bacaklarına yakın tut. Sırt konumunu koruyabildiğin derinlikten doğrul."
    ]
  },
  {
    "id": 20,
    "name": "Cable Crunch",
    "region": "Karın",
    "category": "Gym",
    "guide": [
      "Üst makaraya ip tak. Dizlerinin üzerinde dengelen, ipin uçlarını başının yanında tut.",
      "Kalçanı sabit tutup kaburgalarını leğen kemiğine yaklaştır. Kollarınla çekmeden kontrollü doğrul."
    ]
  },
  {
    "id": 21,
    "name": "Standing Calf Raise",
    "region": "Baldır",
    "category": "Gym",
    "guide": [
      "Ayaklarının ön kısmını sağlam bir yüzeye yerleştir. Dengen için desteği hafifçe tut.",
      "Topuklarını kaldırırken ağırlığı ayaklarının önünde dengeli dağıt. Sekmeden geri in."
    ]
  },
  {
    "id": 22,
    "name": "Bench Press",
    "region": "Göğüs",
    "category": "Gym",
    "guide": [
      "Gözlerin barın altında, ayakların yerde olsun.",
      "Barı göğsüne kontrollü indirirken bileklerini dirseklerinin üzerinde tut."
    ]
  },
  {
    "id": 23,
    "name": "Dumbbell Bench Press",
    "region": "Göğüs",
    "category": "Gym",
    "guide": [
      "Sehpaya sırtüstü yat. Dambılları göğsünün iki yanında, önkolların dikken dengede tut.",
      "Ayaklarını sabit tutarak dambılları yukarı it."
    ]
  },
  {
    "id": 24,
    "name": "Pull-Up",
    "region": "Sırt",
    "category": "Gym",
    "guide": [
      "Barı üstten kavra ve ayaklarının zeminden kesilmesine yetecek boşluk bırak.",
      "Gövdeni sallamadan dirseklerini aşağı çekerek yüksel."
    ]
  },
  {
    "id": 25,
    "name": "Hip Thrust",
    "region": "Kalça",
    "category": "Gym",
    "guide": [
      "Üst sırtını sabit bir sehpanın kenarına yasla. Ayaklarını tepe konumunda kaval kemiklerin yaklaşık dik kalacak şekilde yerleştir.",
      "Kalçanı kaldırıp gövde ve uyluklarını hizala. Belini geriye atma."
    ]
  },
  {
    "id": 26,
    "name": "Goblet Squat",
    "region": "Ön bacak",
    "category": "Gym",
    "guide": [
      "Dambılı göğsünün önünde iki elinle kavra. Ayak tabanlarını yere bas.",
      "Dizlerini ayak uçlarınla aynı yönde büküp doğrul."
    ]
  },
  {
    "id": 27,
    "name": "Bulgarian Split Squat",
    "region": "Ön bacak",
    "category": "Gym",
    "guide": [
      "Arka ayağını alçak ve sabit bir desteğe yerleştir. Ön ayağınla dengeli bir adım mesafesi kur.",
      "Ön dizin ayağın yönünü izlerken aşağı in ve ön ayağınla zemini it."
    ]
  },
  {
    "id": 28,
    "name": "Dumbbell Row",
    "region": "Sırt",
    "category": "Gym",
    "guide": [
      "Bir elin ve dizin sehpada, gövden dengede olsun. Dambıl diğer elinde aşağı sarksın.",
      "Omuzlarını döndürmeden dirseğini kalçana doğru çek."
    ]
  },
  {
    "id": 29,
    "name": "Face Pull",
    "region": "Omuz",
    "category": "Gym",
    "guide": [
      "İpi yaklaşık yüz hizasına tak. Ayaklarını dengeli yerleştir.",
      "İpin uçlarını yüzünün iki yanına doğru ayırarak çek."
    ]
  },
  {
    "id": 30,
    "name": "Air Squat",
    "region": "Ön bacak",
    "category": "CrossFit",
    "guide": [
      "Ayaklarını yaklaşık omuz genişliğinde aç. Ağırlığını tüm ayağına dağıt.",
      "Kalça ve dizlerini birlikte bük. Topukların yerde ve dizlerin ayak uçlarınla aynı yönde kalsın."
    ]
  },
  {
    "id": 31,
    "name": "Front Squat",
    "region": "Ön bacak",
    "category": "CrossFit",
    "guide": [
      "Barı ön omuzlarının üzerine yerleştir. Dirseklerini ileri ve yukarı yönelt.",
      "Gövdeni dik tutarak çömel ve tüm ayağınla zemini it."
    ]
  },
  {
    "id": 32,
    "name": "Deadlift",
    "region": "Tam vücut",
    "category": "CrossFit",
    "guide": [
      "Barı orta ayağının üzerine getir. Kalçanı geriye gönderip barı bacaklarının dışından kavra.",
      "Gövdeni sabitleyip zemini it. Barı bacaklarına yakın tutarak doğrul."
    ]
  },
  {
    "id": 33,
    "name": "Push Press",
    "region": "Omuz",
    "category": "CrossFit",
    "guide": [
      "Bar ön omuzlarında, ellerin omuzlarından biraz açık olsun.",
      "Dik bir kısa çömelmeden sonra bacaklarınla hız ver ve barı baş üstüne it."
    ]
  },
  {
    "id": 34,
    "name": "Thruster",
    "region": "Tam vücut",
    "category": "CrossFit",
    "guide": [
      "Barı ön omuzlarına al ve ayaklarını squat konumuna getir.",
      "Ön squattan yükselirken bacaklarınla verdiğin hızı baş üstü itişe aktar."
    ]
  },
  {
    "id": 35,
    "name": "Kettlebell Swing",
    "region": "Tam vücut",
    "category": "CrossFit",
    "guide": [
      "Kettlebelli önüne koy. Kalçanı geriye gönderip iki elinle kavra.",
      "Ağırlığı bacaklarının arasından geçir. Kalçanı açarak yaklaşık göğüs hizasına taşı."
    ]
  },
  {
    "id": 36,
    "name": "Box Step-Up",
    "region": "Ön bacak",
    "category": "CrossFit",
    "guide": [
      "Sabit bir kutu seç ve bir ayağının tamamını üzerine yerleştir.",
      "Üstteki ayağınla iterek doğrul. Dengeni koruyarak aşağı adım at."
    ]
  },
  {
    "id": 37,
    "name": "Burpee",
    "region": "Tam vücut",
    "category": "CrossFit",
    "guide": [
      "Ayaklarını kalça genişliğinde yerleştir. Ellerini zemine omuz genişliğinde koy.",
      "Ayaklarını geriye alıp göğsünü kontrollü yere indir, yeniden kalk ve dik konumda küçük bir sıçrama yap."
    ]
  },
  {
    "id": 38,
    "name": "Push-Up",
    "region": "Göğüs",
    "category": "CrossFit",
    "guide": [
      "Ellerini omuzlarından biraz geniş yerleştir. Başından topuklarına bir çizgi kur.",
      "Dirseklerini büküp göğsünü ellerinin arasına doğru indir ve zemini it."
    ]
  },
  {
    "id": 39,
    "name": "Ring Row",
    "region": "Sırt",
    "category": "CrossFit",
    "guide": [
      "Halkaları eşit yüksekliğe getir. Topukların yerdeyken geriye yaslan.",
      "Vücudunu düz tutarak halkaları kaburgalarının yanına çek."
    ]
  },
  {
    "id": 40,
    "name": "Cable Lateral Raise · Kolluklu",
    "region": "Omuz",
    "category": "Gym",
    "guide": [
      "Makarayı diz hizana getir ve kolluğu çalışan kolunun bileğine tak. Makineye yan dön, boş elinle dikmeye tutun.",
      "Dirseğin hafif bükülü ve gövden sabitken çalışan kolunu yana kaldır. Kontrollü indir ve taraf değiştir."
    ]
  },
  {
    "id": 41,
    "name": "Lying Leg Curl",
    "region": "Arka bacak",
    "category": "Gym",
    "guide": [
      "Makineye yüzüstü uzan. Dizlerini dönme eksenine hizala. Silindiri alt bacağının arkasında topuğunun biraz üzerine ayarla.",
      "Kalçanı minderde tut. Dizlerini bükerek topuklarını kalçana doğru çek, ardından kontrollü biçimde geri uzat."
    ]
  },
  {
    "id": 42,
    "name": "Barbell Back Squat",
    "region": "Ön bacak",
    "category": "Gym",
    "guide": [
      "Barı üst sırtına al. Ayaklarını rahat bir squat genişliğinde yerleştir.",
      "Kalça ve dizlerini birlikte bük. Tüm ayağınla zemini iterek doğrul."
    ]
  },
  {
    "id": 43,
    "name": "Bent-Over Barbell Row",
    "region": "Sırt",
    "category": "Gym",
    "guide": [
      "Kalçanı geriye gönderip barı omuz genişliğinde kavra.",
      "Gövde açını koruyup dirseklerini geriye çek, barı kontrollü indir."
    ]
  },
  {
    "id": 44,
    "name": "Barbell Overhead Press",
    "region": "Omuz",
    "category": "Gym",
    "guide": [
      "Ayakta barı ön omuzlarına al. Bileklerini dirseklerin üzerinde tut.",
      "Gövdeni sabitleyerek barı baş üstüne it, kontrollü indir."
    ]
  },
  {
    "id": 45,
    "name": "Barbell Curl",
    "region": "Biceps",
    "category": "Gym",
    "guide": [
      "Barı avuçların yukarı bakacak şekilde tut. Dirseklerini yanlarına getir.",
      "Dirsekleri bükerek barı kaldır. Belinden sallanmayı önle."
    ]
  },
  {
    "id": 46,
    "name": "Dumbbell Curl",
    "region": "Biceps",
    "category": "Gym",
    "guide": [
      "Her iki elinde bir dambılla dik dur, avuçlarını öne çevir.",
      "Dirseklerini gövdene yakın tutarak dambılları kaldır ve kontrollü indir."
    ]
  },
  {
    "id": 47,
    "name": "Incline Dumbbell Press",
    "region": "Göğüs",
    "category": "Gym",
    "guide": [
      "Hafif eğimli sehpaya yaslan. Dambılları üst göğsünün iki yanında dengede tut.",
      "Ayakların sabitken kollarını yukarı uzat ve kontrollü geri getir."
    ]
  },
  {
    "id": 48,
    "name": "Parallel Bar Dip",
    "region": "Triceps",
    "category": "Gym",
    "guide": [
      "Paralel barları kavrayıp vücudunu dengede tut.",
      "Dirsekleri bükerek omuzlarının rahat ettiği derinliğe in, tutacakları iterek yüksel."
    ]
  },
  {
    "id": 49,
    "name": "Lying EZ-Bar Triceps Extension",
    "region": "Triceps",
    "category": "Gym",
    "guide": [
      "Sehpaya sırtüstü yat. EZ barı göğsünün üzerinde iki elle destekle.",
      "Üst kolların sabitken dirsekleri büküp barı başına doğru indir; kontrollü aç."
    ]
  },
  {
    "id": 50,
    "name": "Cable Crossover",
    "region": "Göğüs",
    "category": "Gym",
    "guide": [
      "Makaralar arasında ortalan. Bir adım önde dur ve dirsekleri yumuşak tut.",
      "Ellerini göğsünün önünde yay çizerek birleştir. Aynı yoldan geri dön."
    ]
  },
  {
    "id": 51,
    "name": "Dumbbell Reverse Lunge",
    "region": "Ön bacak",
    "category": "Gym",
    "guide": [
      "Dambıllar iki yanında, ayakların kalça genişliğinde olsun.",
      "Bir ayağınla geri adım at. Öndeki ayağından güç alıp başlangıca dön."
    ]
  },
  {
    "id": 52,
    "name": "High Plank",
    "region": "Karın",
    "category": "Gym",
    "guide": [
      "Ellerini omuzlarının altına yerleştir ve ayaklarını geriye uzat.",
      "Gövdeni başından topuklarına kadar aynı çizgide tutarak nefes al."
    ]
  },
  {
    "id": 53,
    "name": "Crunch",
    "region": "Karın",
    "category": "Gym",
    "guide": [
      "Sırtüstü yat. Dizlerini bük ve ayaklarını yere bas.",
      "Boynunu çekmeden kürek kemiklerini yerden hafifçe kaldır, yavaşça geri dön."
    ]
  },
  {
    "id": 54,
    "name": "Chin-Up",
    "region": "Sırt",
    "category": "Gym",
    "guide": [
      "Barı avuçların sana bakacak şekilde yaklaşık omuz genişliğinde kavra.",
      "Dirseklerini aşağı çekerek yüksel ve sallanmadan kontrollü in."
    ]
  },
  {
    "id": 55,
    "name": "Dumbbell Front Raise",
    "region": "Omuz",
    "category": "Gym",
    "guide": [
      "Dambılları uyluklarının önünde tut. Dirseklerini hafifçe bük.",
      "Ağırlıkları gövdeni sallamadan önünden omuz hizasına kadar kaldır."
    ]
  },
  {
    "id": 56,
    "name": "Standing Dumbbell Shoulder Press",
    "region": "Omuz",
    "category": "Gym",
    "guide": [
      "Dambılları omuz hizasında tut. Ayaklarını dengeli yerleştir.",
      "Bileklerinin dirseklerin üzerinde kalmasına dikkat ederek ağırlıkları yukarı it."
    ]
  },
  {
    "id": 57,
    "name": "Dumbbell Shrug",
    "region": "Trapez",
    "category": "Gym",
    "guide": [
      "Dambılları yanında tut, başını dik ve kollarını uzun bırak.",
      "Omuzlarını yukarı kaldır, kısa bir duraklamayla indir."
    ]
  },
  {
    "id": 58,
    "name": "EZ-Bar Preacher Curl",
    "region": "Biceps",
    "category": "Gym",
    "guide": [
      "Oturağa otur ve ayaklarını yere bas. Koltuğu üst kolların öndeki eğimli pede tam oturacak, dirseklerin pedin alt kenarına yakın kalacak şekilde ayarla. EZ barı alttan kavra.",
      "Üst kolların pedle temasını korurken yalnızca dirseklerini bük. Barı yavaşça indir ve alt konumda dirseğini zorlayarak kilitleme."
    ]
  },
  {
    "id": 59,
    "name": "Overhead Dumbbell Triceps Extension",
    "region": "Triceps",
    "category": "Gym",
    "guide": [
      "Dambılı başının üzerinde iki elle destekle.",
      "Dirseklerini büküp ağırlığı başının arkasına indir, tekrar yukarı uzat."
    ]
  },
  {
    "id": 60,
    "name": "Dumbbell Triceps Kickback",
    "region": "Triceps",
    "category": "Gym",
    "guide": [
      "Sehpadan destek al, üst kolunu gövdene paralel tut.",
      "Dirseğini sabit tutup önkolunu geriye uzat."
    ]
  },
  {
    "id": 61,
    "name": "Dumbbell Fly",
    "region": "Göğüs",
    "category": "Gym",
    "guide": [
      "Düz sehpaya yat, avuçlar birbirine dönük olsun.",
      "Dirseklerde hafif bükülmeyi koruyup kollarını yana aç ve yeniden birleştir."
    ]
  },
  {
    "id": 62,
    "name": "Dumbbell Pullover",
    "region": "Sırt",
    "category": "Gym",
    "guide": [
      "Sehpaya yat, tek dambılı göğsünün üstünde iki elle tut.",
      "Dirsek açını koruyarak dambılı başının arkasına götür ve geri getir."
    ]
  },
  {
    "id": 63,
    "name": "Smith Machine Bench Press",
    "region": "Göğüs",
    "category": "Gym",
    "guide": [
      "Sehpayı bar göğsünün orta bölümüne inecek şekilde hizala. Emniyetleri ayarla.",
      "Barı kontrollü indir ve ray boyunca yukarı it."
    ]
  },
  {
    "id": 64,
    "name": "Close-Grip Bench Press",
    "region": "Triceps",
    "category": "Gym",
    "guide": [
      "Barı yaklaşık omuz genişliğinde kavra. Bileklerini dik tut.",
      "Dirseklerini gövdene yakın tutup barı alt göğse indir ve it."
    ]
  },
  {
    "id": 65,
    "name": "Straight-Arm Pulldown",
    "region": "Sırt",
    "category": "Gym",
    "guide": [
      "Üst makaraya dön, gövdeni hafif öne eğ.",
      "Dirsek açısını koruyup tutacağı uyluklarına doğru bir yay çizerek çek."
    ]
  },
  {
    "id": 66,
    "name": "T-Bar Row",
    "region": "Sırt",
    "category": "Gym",
    "guide": [
      "Barın sabit ucunu kontrol et. Kalçadan eğilerek tutacağı kavra.",
      "Bel açını koruyarak dirseklerini geriye götür ve ağırlığı kontrollü indir."
    ]
  },
  {
    "id": 67,
    "name": "Hack Squat",
    "region": "Ön bacak",
    "category": "Gym",
    "guide": [
      "Omuzlarını pedlerin altına al, sırtını desteğe yerleştir.",
      "Dizlerini ayak yönünde bük ve platformu iterek kızağı yükselt."
    ]
  },
  {
    "id": 68,
    "name": "Belt Squat",
    "region": "Ön bacak",
    "category": "Gym",
    "guide": [
      "Kemeri kalçana oturt ve yük bağlantısını kontrol et.",
      "Ayak tabanların yerdeyken çömel ve dik konuma dön."
    ]
  },
  {
    "id": 69,
    "name": "Seated Hip Abduction",
    "region": "Kalça",
    "category": "Gym",
    "guide": [
      "Dış uyluklarını pedlere yasla ve ayaklarını desteklere koy.",
      "Gövdeni sabit tutup dizlerini yana aç, pedleri kontrollü geri getir."
    ]
  },
  {
    "id": 70,
    "name": "Seated Hip Adduction",
    "region": "İç bacak",
    "category": "Gym",
    "guide": [
      "İç uyluklarını pedlere yerleştir. Rahat bir başlangıç açıklığı seç.",
      "Dizlerini birbirine yaklaştır ve ağırlığın bacaklarını hızla açmasına izin vermeden dön."
    ]
  },
  {
    "id": 71,
    "name": "Seated Calf Raise",
    "region": "Baldır",
    "category": "Gym",
    "guide": [
      "Ayaklarının önünü platforma koy, diz pedini uyluklarına indir.",
      "Ön ayağını iterek topuklarını yükselt ve yavaşça indir."
    ]
  },
  {
    "id": 72,
    "name": "Glute Bridge",
    "region": "Kalça",
    "category": "Gym",
    "guide": [
      "Sırtüstü yat, dizlerini bük ve ayaklarını yere bas.",
      "Kalçanı kaldırarak gövde ve uyluklarını hizala. Kontrollü indir."
    ]
  },
  {
    "id": 73,
    "name": "Barbell Good Morning",
    "region": "Arka bacak",
    "category": "Gym",
    "guide": [
      "Bar üst sırtında, dizlerin hafif bükülü olsun.",
      "Kalçanı geriye göndererek gövdeni eğ, sırt konumunu koruyarak doğrul."
    ]
  },
  {
    "id": 74,
    "name": "Back Extension",
    "region": "Bel",
    "category": "Gym",
    "guide": [
      "Kalçanın önünü destek pedinin üst kenarına hizala. Ayaklarını sabitle.",
      "Kalçadan eğilip gövdeni bacaklarınla hizalanana kadar kaldır."
    ]
  },
  {
    "id": 75,
    "name": "Seated Wrist Curl",
    "region": "Ön kol",
    "category": "Gym",
    "guide": [
      "Önkollarını uyluklarına destekle, avuç içlerin yukarı baksın.",
      "Önkollar sabitken bileklerini bük ve kontrollü aç."
    ]
  },
  {
    "id": 76,
    "name": "Rope Triceps Pushdown",
    "region": "Triceps",
    "category": "Gym",
    "guide": [
      "Üst makaraya ip tak. Dirseklerini yanlarına al.",
      "Dirseklerini açarak ipin uçlarını aşağı götür."
    ]
  },
  {
    "id": 77,
    "name": "Cable Rope Hammer Curl",
    "region": "Biceps",
    "category": "Gym",
    "guide": [
      "İpi alt makaraya tak, başparmakların yukarı bakacak şekilde tut.",
      "Üst kolların sabitken dirseklerini bük ve yavaşça indir."
    ]
  },
  {
    "id": 78,
    "name": "Smith Machine Front Squat",
    "region": "Ön bacak",
    "category": "Gym",
    "guide": [
      "Barı ön omuzlarında destekle ve dirseklerini ileri yönelt.",
      "Emniyetleri ayarlayıp dizlerini ayaklarınla aynı yönde bükerek çömel."
    ]
  },
  {
    "id": 79,
    "name": "Hanging Knee Raise",
    "region": "Karın",
    "category": "Gym",
    "guide": [
      "Bara asıl ve gövdeni sallanmadan sabitle.",
      "Dizlerini bükerek kalçana doğru çek, kontrollü indir."
    ]
  },
  {
    "id": 80,
    "name": "Mountain Climber",
    "region": "Tam vücut",
    "category": "Gym",
    "guide": [
      "Eller omuz altında yüksek plank konumuna gel.",
      "Sırayla bir dizini göğsüne doğru getirirken gövdeni dengede tut."
    ]
  },
  {
    "id": 81,
    "name": "Dumbbell Floor Press",
    "region": "Göğüs",
    "category": "Gym",
    "guide": [
      "Yere sırtüstü yat. Dambılları göğüs hizasında dengede tut.",
      "Dambılları yukarı it. Üst kollar yere hafifçe değene kadar indir."
    ]
  },
  {
    "id": 82,
    "name": "Trap-Bar Deadlift",
    "region": "Tam vücut",
    "category": "Gym",
    "guide": [
      "Altıgen barın ortasına gir, kalça ve dizlerini büküp yan tutacakları kavra.",
      "Göğsünü ve kalçanı birlikte yükselterek doğrul; ağırlığı kontrollü indir."
    ]
  },
  {
    "id": 83,
    "name": "Reverse Lunge",
    "region": "Ön bacak",
    "category": "Gym",
    "guide": [
      "Ayakların kalça genişliğinde, gövden dengede olsun.",
      "Geri adım atıp iki dizini bük. Ön ayağınla zemini iterek dön."
    ]
  },
  {
    "id": 84,
    "name": "Concentration Curl",
    "region": "Biceps",
    "category": "Gym",
    "guide": [
      "Otur ve üst kolunu iç uyluğuna destekle.",
      "Dirseğini sabit tutup dambılı kaldır ve kontrollü indir."
    ]
  },
  {
    "id": 85,
    "name": "Bent-Over Reverse Fly",
    "region": "Omuz",
    "category": "Gym",
    "guide": [
      "Kalçadan öne eğil. Dambılları omuzlarının altında tut.",
      "Dirsek açını koruyarak kolları yanlara aç, omuzlarını silkmeden geri indir."
    ]
  },
  {
    "id": 86,
    "name": "Assisted Pull-Up",
    "region": "Sırt",
    "category": "Gym",
    "guide": [
      "Destek ağırlığını seçip dizlerini hareketli pede yerleştir.",
      "Dirseklerini aşağı çekerek yüksel, omuzlarını kontrollü uzatarak in."
    ]
  },
  {
    "id": 87,
    "name": "Assisted Dip",
    "region": "Triceps",
    "category": "Gym",
    "guide": [
      "Tutamakları kavra ve dizlerini destek platformuna yerleştir.",
      "Dirsekleri bükerek rahat derinliğe in, tutamakları aşağı it."
    ]
  },
  {
    "id": 88,
    "name": "Neutral-Grip Lat Pulldown",
    "region": "Sırt",
    "category": "Gym",
    "guide": [
      "Diz pedini sabitle ve paralel tutamakları kavra.",
      "Dirsekleri kaburgalarına çekip sapı üst göğsüne yaklaştır."
    ]
  },
  {
    "id": 89,
    "name": "Iso-Lateral High Row",
    "region": "Sırt",
    "category": "Gym",
    "guide": [
      "Göğsünü pede yasla, koltuğu üstten gelen tutamaklara göre ayarla.",
      "Dirseklerini aşağı ve geriye doğru çek."
    ]
  },
  {
    "id": 90,
    "name": "Chest-Supported Dumbbell Row",
    "region": "Sırt",
    "category": "Gym",
    "guide": [
      "Eğimli sehpaya yüzüstü yaslan, dambılları aşağı sarkıt.",
      "Göğsünü pedde tutarak dirseklerini kalçana doğru çek."
    ]
  },
  {
    "id": 91,
    "name": "Machine Preacher Curl",
    "region": "Biceps",
    "category": "Gym",
    "guide": [
      "Koltuk yüksekliğini dirseklerin makine eksenine yakın olacak şekilde ayarla.",
      "Üst kolları pedde tutup sapı kaldır, kontrollü indir."
    ]
  },
  {
    "id": 92,
    "name": "Reverse Pec Deck",
    "region": "Omuz",
    "category": "Gym",
    "guide": [
      "Göğsünü pede yasla, tutamakları omuz hizasında kavra.",
      "Dirsek açını koruyarak kollarını iki yana aç."
    ]
  },
  {
    "id": 93,
    "name": "Incline Barbell Bench Press",
    "region": "Göğüs",
    "category": "Gym",
    "guide": [
      "Eğimli sehpayı rack içinde ayarla, ayaklarını yere bas.",
      "Barı üst göğsüne kontrollü yaklaştır, yukarı it."
    ]
  },
  {
    "id": 94,
    "name": "Incline Dumbbell Fly",
    "region": "Göğüs",
    "category": "Gym",
    "guide": [
      "Eğimli sehpaya yaslan, dambılları üst göğsünün üzerinde tut.",
      "Dirsekleri hafif bükülü tutup kolları yay çizerek aç ve kapat."
    ]
  },
  {
    "id": 95,
    "name": "Machine Lateral Raise",
    "region": "Omuz",
    "category": "Gym",
    "guide": [
      "Dirsek pedlerini omuz eksenine göre ayarla, gövdeni sabitle.",
      "Üst kolları yana kaldır, omuzlarını silkmeden geri dön."
    ]
  },
  {
    "id": 96,
    "name": "Arnold Press",
    "region": "Omuz",
    "category": "Gym",
    "guide": [
      "Dambılları omuz önünde avuç içlerin sana bakacak şekilde tut.",
      "Yukarı iterken ellerini rahatça dışa çevir, aynı yoldan dön."
    ]
  },
  {
    "id": 97,
    "name": "Sumo Deadlift",
    "region": "Kalça",
    "category": "Gym",
    "guide": [
      "Geniş dur, barı ayak ortası üzerinde ve eller bacaklarının arasında kavra.",
      "Ayaklarla zemini it ve barı gövdene yakın tutarak doğrul."
    ]
  },
  {
    "id": 98,
    "name": "Dumbbell Romanian Deadlift",
    "region": "Arka bacak",
    "category": "Gym",
    "guide": [
      "Dambılları uyluk önünde tut, dizlerini hafif bük.",
      "Kalçayı geriye gönder ve dambılları bacaklarına yakın indir."
    ]
  },
  {
    "id": 99,
    "name": "Dumbbell Walking Lunge",
    "region": "Ön bacak",
    "category": "Gym",
    "guide": [
      "Dambılları yanlarında taşı, öne bir adım al.",
      "İki dizini bük ve öndeki ayağınla yükselerek sonraki adıma geç."
    ]
  },
  {
    "id": 100,
    "name": "Single-Leg Romanian Deadlift",
    "region": "Arka bacak",
    "category": "Gym",
    "guide": [
      "Tek ayağına yüklen, diğer ayağı hafifçe kaldır.",
      "Kalçadan öne eğilirken boşta kalan bacağı arkaya uzat."
    ]
  },
  {
    "id": 101,
    "name": "Cable Glute Kickback",
    "region": "Kalça",
    "category": "Gym",
    "guide": [
      "Ayak bileği kayışını alt makaraya takıp kuleye tutun.",
      "Gövdeni sabit tutarak bacağını arkaya uzat ve kontrollü dön."
    ]
  },
  {
    "id": 102,
    "name": "Machine Glute Drive",
    "region": "Kalça",
    "category": "Gym",
    "guide": [
      "Üst sırtı pede yerleştir ve kalça kemerini kapat.",
      "Ayaklardan iterek kalçayı kaldır, belini aşırı kavislendirme."
    ]
  },
  {
    "id": 103,
    "name": "Cable Pull-Through",
    "region": "Kalça",
    "category": "Gym",
    "guide": [
      "Sırtını alt makaraya dön, halatı bacaklarının arasından kavra.",
      "Kalçanı geriye gönder, ardından kalçayı öne getirerek doğrul."
    ]
  },
  {
    "id": 104,
    "name": "Landmine Press",
    "region": "Omuz",
    "category": "Gym",
    "guide": [
      "Barın sabitlenen ucunu kontrol et, diğer ucunu tek elle omuz önünde tut.",
      "Barı kendi yayı boyunca ileri ve yukarı it."
    ]
  },
  {
    "id": 105,
    "name": "Farmer Carry",
    "region": "Tam vücut",
    "category": "Gym",
    "guide": [
      "İki ağırlığı yanlarında taşı, omuzlarını dengede tut.",
      "Kısa, kontrollü adımlarla ilerle ve gövdeni dik tut."
    ]
  },
  {
    "id": 106,
    "name": "Hanging Leg Raise",
    "region": "Karın",
    "category": "Gym",
    "guide": [
      "Bara asıl ve salınımı durdur.",
      "Bacaklarını öne kaldırırken leğen kemiğini hafifçe geriye döndür."
    ]
  },
  {
    "id": 107,
    "name": "Dead Bug",
    "region": "Karın",
    "category": "Gym",
    "guide": [
      "Sırtüstü yat, kolları tavana uzat, kalça ve dizleri bük.",
      "Zıt kol ve bacağı yavaşça uzatıp merkeze dön, taraf değiştir."
    ]
  },
  {
    "id": 108,
    "name": "Incline Push-Up",
    "region": "Göğüs",
    "category": "Gym",
    "guide": [
      "Ellerini sabit bir sehpaya yerleştirip gövdeni düz tut.",
      "Göğsünü sehpaya yaklaştır, ellerinle iterek yüksel."
    ]
  },
  {
    "id": 109,
    "name": "Close-Grip Push-Up",
    "region": "Triceps",
    "category": "Gym",
    "guide": [
      "Ellerini omuzlarından biraz dar yerleştir, gövdeni hizala.",
      "Dirseklerini gövdene yakın tutarak alçal ve yüksel."
    ]
  },
  {
    "id": 110,
    "name": "Inverted Row",
    "region": "Sırt",
    "category": "Gym",
    "guide": [
      "Sabit barın altında gövdeni düz tut, topuklarla destek al.",
      "Göğsünü bara çekip kontrollü şekilde aşağı in."
    ]
  }
];

const regions = [
  "Göğüs",
  "Sırt",
  "Omuz",
  "Biceps",
  "Triceps",
  "Ön bacak",
  "Karın",
  "Tam vücut",
  "Arka bacak",
  "Kalça",
  "İç bacak",
  "Baldır",
  "Ön kol",
  "Trapez",
  "Bel"
];
const names = exercises.map(item => item.name);
const guides = exercises.map(item => item.guide);
const categories = exercises.map(item => item.category);
const regionIndex = exercises.map(item => regions.indexOf(item.region));
const schedule = [
  [],
  [
    [
      0,
      2,
      "5–6",
      "RIR 1"
    ],
    [
      1,
      2,
      "5–6",
      "RIR 1"
    ],
    [
      2,
      1,
      "6–8",
      "Failure"
    ],
    [
      3,
      2,
      "6–8",
      "RIR 1"
    ],
    [
      4,
      3,
      "8–10",
      "Failure"
    ],
    [
      5,
      2,
      "6–8",
      "Failure"
    ],
    [
      6,
      2,
      "8–10",
      "Failure"
    ]
  ],
  [
    [
      7,
      2,
      "6–8",
      "RIR 1–Failure"
    ],
    [
      8,
      3,
      "6–8",
      "RIR 1–Failure"
    ],
    [
      9,
      1,
      "8–10",
      "Failure"
    ],
    [
      10,
      2,
      "6–8",
      "Failure"
    ],
    [
      11,
      2,
      "6–8",
      "Failure"
    ],
    [
      12,
      2,
      "8–10",
      "Süperset · Failure"
    ],
    [
      13,
      2,
      "8–10",
      "Süperset · Failure"
    ]
  ],
  [
    [
      14,
      2,
      "6–8",
      "RIR 1–2"
    ],
    [
      15,
      2,
      "6–8",
      "RIR 1–2"
    ],
    [
      16,
      2,
      "8–10",
      "Failure"
    ],
    [
      17,
      3,
      "8–10",
      "RIR 1"
    ]
  ],
  [],
  [
    [
      3,
      2,
      "6–8",
      "RIR 1"
    ],
    [
      4,
      3,
      "8–10",
      "Failure"
    ],
    [
      1,
      2,
      "5–6",
      "RIR 1"
    ],
    [
      2,
      2,
      "6–8",
      "Failure"
    ],
    [
      18,
      2,
      "8–10",
      "Failure"
    ],
    [
      5,
      2,
      "6–8",
      "Failure"
    ],
    [
      6,
      2,
      "8–10",
      "Failure"
    ]
  ],
  [
    [
      8,
      3,
      "6–8",
      "RIR 1–Failure"
    ],
    [
      7,
      3,
      "6–8",
      "RIR 1–Failure"
    ],
    [
      11,
      2,
      "6–8",
      "Failure"
    ],
    [
      12,
      2,
      "8–10",
      "Süperset · Failure"
    ],
    [
      13,
      2,
      "8–10",
      "Süperset · Failure"
    ],
    [
      16,
      2,
      "6–8",
      "Failure"
    ],
    [
      17,
      1,
      "8–10",
      "Failure"
    ]
  ]
];
const week = [
  "Pazartesi",
  "Salı",
  "Çarşamba",
  "Perşembe",
  "Cuma",
  "Cumartesi",
  "Pazar"
];
const short = [
  "Pzt",
  "Sal",
  "Çar",
  "Per",
  "Cum",
  "Cmt",
  "Paz"
];
const cardioMedia = [
  [
    "Ön bacak · kalça · baldır",
    "Doğal bir adımla yürü. Hız ve eğimi bant ekranından gir.",
    0
  ],
  [
    "Ön bacak · arka bacak · baldır",
    "Kısa, rahat adımlarla koş. Hızı ve eğimi kaydet.",
    1
  ],
  [
    "Ön bacak · kalça",
    "Seleyi pedal en alttayken diz hafif bükülü kalacak şekilde ayarla.",
    2
  ],
  [
    "Ön bacak · kalça",
    "Ayaklarını pedallarda ortala ve kollarla bacakları karşılıklı hareket ettir.",
    3
  ],
  [
    "Bacak · sırt",
    "Önce bacaklarla it, sonra gövdeyi hafifçe açıp sapı alt kaburgalara çek. Dönüşte sırayı tersine çevir.",
    4
  ],
  [
    "Kalça · ön bacak",
    "Basamağa dengeli bas. Tutamakları hafifçe kavra.",
    5
  ],
  [
    "Sırt · omuz · gövde",
    "Serbest stilde kolları sırayla suya uzat, küçük dönüşlerle yana nefes al.",
    6
  ],
  [
    "Ön bacak · kalça",
    "Pedalları akıcı bir ritimle çevir.",
    7
  ],
  [
    "Baldır · ön kol",
    "İpi bileklerinden çevir, kısa sıçramalarla yumuşak in.",
    8
  ],
  [
    "Bacak · gövde",
    "Dik dur ve su direncine karşı dengeli adımlar at.",
    9
  ],
  [
    "Kalça · bacak · baldır",
    "Arazinin eğimine göre adımını ve hızını ayarla.",
    10
  ],
  [
    "Bacak · gövde",
    "Düşük darbeli adımlarla ritmi takip et.",
    11
  ]
];
