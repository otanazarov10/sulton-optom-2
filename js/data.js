// Default mahsulotlar va localStorage yordamchi funksiyalar
const DATA_VERSION = "v23";
const DATA_VERSION_KEY = "oziq_data_version";
const DEFAULT_PRODUCTS = [
  // Choy va ziravor choylar
  { id: 1, name: "Ko'k choy — Exclusive №110", price: 0, unit: "1 dona", category: "Choy va ziravorlar", available: true, image: "images/choy-exclusive-110.png" },
  { id: 2, name: "Ko'k choy — Exclusive №95", price: 0, unit: "1 dona", category: "Choy va ziravorlar", available: true, image: "images/choy-exclusive-95.png" },
  { id: 3, name: "Zanjabilli ko'k choy — Exclusive Zanjabil", price: 0, unit: "1 dona", category: "Choy va ziravorlar", available: true, image: "images/choy-exclusive-zanjabil.png" },
  { id: 4, name: "Qora choy — Exclusive Kenya Gold", price: 0, unit: "1 dona", category: "Choy va ziravorlar", available: true, image: "images/choy-exclusive-kenya-gold.png" },
  { id: 5, name: "Ko'k choy — Exclusive Zira", price: 0, unit: "1 dona", category: "Choy va ziravorlar", available: true, image: "images/choy-exclusive-zira.png" },
  { id: 6, name: "Ko'k choy — Exclusive Ajdar", price: 0, unit: "1 dona", category: "Choy va ziravorlar", available: true, image: "images/choy-exclusive-ajdar.png" },
  { id: 7, name: "Jenshenli ko'k choy — Чёрный дракон", price: 0, unit: "1 dona", category: "Choy va ziravorlar", available: true, image: "images/choy-cherny-drakon.png" },
  { id: 8, name: "Choy — Weston", price: 0, unit: "1 dona", category: "Choy va ziravorlar", available: true, image: "images/choy-weston.png" },
  { id: 9, name: "Choy — Жамбо", price: 0, unit: "1 dona", category: "Choy va ziravorlar", available: true, image: "images/choy-jambo.png" },
  { id: 10, name: "Choy (ko'k qutida)", price: 0, unit: "1 dona", category: "Choy va ziravorlar", available: true, image: "images/choy-kok-qutida.png" },
  { id: 13, name: "Za'faron — Saffron", price: 0, unit: "1 dona", category: "Choy va ziravorlar", available: true, image: "images/zafaron-saffron.png" },
  { id: 14, name: "Choy kukuni — Camel Karak Tea", price: 0, unit: "1 dona", category: "Choy va ziravorlar", available: true, image: "images/choy-kukuni-camel-karak.png" },

  // Qahva
  { id: 15, name: "Qahva — Nescafe", price: 0, unit: "1 dona", category: "Qahva", available: true, image: "images/qahva-nescafe.png" },
  { id: 16, name: "Qahva — Jacobs", price: 0, unit: "1 dona", category: "Qahva", available: true, image: "images/qahva-jacobs.png" },
  { id: 18, name: "3 in 1 qahva — MacCoffee", price: 0, unit: "1 dona", category: "Qahva", available: true, image: "images/qahva-maccoffee.png" },
  { id: 19, name: "Kapuchino — Torabika", price: 0, unit: "1 dona", category: "Qahva", available: true, image: "images/qahva-torabika.png" },
  { id: 20, name: "Kapuchino — Good Day", price: 0, unit: "1 dona", category: "Qahva", available: true, image: "images/qahva-good-day.png" },
  { id: 21, name: "Muzli qahva — Café PHỐ", price: 0, unit: "1 dona", category: "Qahva", available: true, image: "images/qahva-cafe-pho.png" },
  { id: 22, name: "Kapuchino — DI TORINA (qizil finjonli)", price: 0, unit: "1 dona", category: "Qahva", available: true, image: "images/qahva-cappuccino-di-torino.png" },

  // Un
  { id: 23, name: "Un — BEST Kostanay", price: 0, unit: "1 qop", category: "Un", available: true, image: "images/un-kostanay.png" },
  { id: 25, name: "Un — Motabar (yuqori navli)", price: 0, unit: "1 qop", category: "Un", available: true, image: "images/un-motabar.png" },
  { id: 26, name: "Un — Dani Nan", price: 0, unit: "1 qop", category: "Un", available: true, image: "images/un-dani-nan.png" },
  { id: 27, name: "Un — Oltin Tegirmon", price: 0, unit: "1 qop", category: "Un", available: true, image: "images/un-oltin-tegirmon.png" },
  { id: 28, name: "Un — Пионер Элитная", price: 0, unit: "1 qop", category: "Un", available: true, image: "images/un-pioner.png" },
  { id: 29, name: "Un — Fayz Baraka", price: 0, unit: "1 qop", category: "Un", available: true, image: "images/un-fayz-baraka.png" },
  { id: 30, name: "Un — Gurlan", price: 0, unit: "1 qop", category: "Un", available: true, image: "images/un-gurlan.png" },
  { id: 31, name: "Un — Oynur", price: 0, unit: "1 qop", category: "Un", available: true, image: "images/un-oynur.png" },
  { id: 32, name: "Un — Oltin Boshoq", price: 0, unit: "1 qop", category: "Un", available: true, image: "images/un-oltin-boshoq.png" },
  { id: 33, name: "Un — Urganch", price: 0, unit: "1 qop", category: "Un", available: true, image: "images/un-urganch.png" },
  { id: 35, name: "Un — Восточная мука", price: 0, unit: "1 qop", category: "Un", available: true, image: "images/un-vostochnaya.png" },
  { id: 36, name: "Bug'doy uni — Makfa", price: 0, unit: "1 qop", category: "Un", available: true, image: "images/un-makfa.png" },
  { id: 106, name: "Un — Premium", price: 0, unit: "1 qop", category: "Un", available: true, image: "images/un-premium.png" },

  // Makaron, don va shakar
  { id: 37, name: "Makaron — Imperia", price: 0, unit: "1 dona", category: "Makaron va don", available: true, image: "images/makaron-imperia.png" },
  { id: 38, name: "Spagetti va makaron", price: 0, unit: "1 dona", category: "Makaron va don", available: true, image: "images/makaron-assorti.png" },
  { id: 110, name: "Vermishel (makaron)", price: 0, unit: "1 dona", category: "Makaron va don", available: true, image: "images/vermishel.png" },
  { id: 111, name: "Makaron — Makfa", price: 0, unit: "1 dona", category: "Makaron va don", available: true, image: "images/makaron-makfa.png" },
  { id: 42, name: "Grechka", price: 0, unit: "1 kg", category: "Makaron va don", available: true, image: "images/grechka.png" },
  { id: 43, name: "Mosh", price: 0, unit: "1 kg", category: "Makaron va don", available: true, image: "images/mosh.png" },
  { id: 44, name: "Shakar", price: 0, unit: "1 kg", category: "Makaron va don", available: true, image: "images/shakar-xorazm.png" },
  // Yog' va margarin
  { id: 50, name: "To'q rangli yog'", price: 0, unit: "1 L", category: "Yog' va margarin", available: true, image: "images/video-mahsulot.png" },
  { id: 56, name: "Margarin — Щедрое лето", price: 0, unit: "1 dona", category: "Yog' va margarin", available: true, image: "images/margarin-shedroe-leto.png" },
  { id: 57, name: "Margarin — Nonna", price: 0, unit: "1 dona", category: "Yog' va margarin", available: true, image: "images/margarin-nonna.png" },
  { id: 58, name: "Margarin — Miltér", price: 0, unit: "1 dona", category: "Yog' va margarin", available: true, image: "images/margarin-milter.png" },
  { id: 59, name: "Margarin — Домашнее застолье", price: 0, unit: "1 dona", category: "Yog' va margarin", available: true, image: "images/margarin-domashnee-zastolye.png" },
  { id: 60, name: "Margarin — Сливочные луга", price: 0, unit: "1 dona", category: "Yog' va margarin", available: true, image: "images/margarin-slivochye-luga.png" },
  { id: 107, name: "Margarin — Nobel", price: 0, unit: "1 dona", category: "Yog' va margarin", available: true, image: "images/margarin-nobel.png" },
  { id: 108, name: "Margarin — Затея", price: 0, unit: "1 dona", category: "Yog' va margarin", available: true, image: "images/margarin-zateya.png" },
  { id: 109, name: "Margarin — Jocko", price: 0, unit: "1 dona", category: "Yog' va margarin", available: true, image: "images/margarin-jocko.png" },

  // Shirin mahsulotlar
  { id: 61, name: "Shokoladli pasta — Chococream", price: 0, unit: "1 dona", category: "Shirinliklar", available: true, image: "images/shokolad-chococream.png" },
  { id: 62, name: "Shokoladli pasta — Chocotella Duo", price: 0, unit: "1 dona", category: "Shirinliklar", available: true, image: "images/shokolad-chocotella-duo.png" },
  // Sous va konservalar
  { id: 64, name: "Mayonez — Chimboy", price: 0, unit: "1 dona", category: "Sous va konservalar", available: true, image: "images/mayonez-chimboy.png" },
  { id: 65, name: "Ketchup — Chimboy", price: 0, unit: "1 dona", category: "Sous va konservalar", available: true, image: "images/sous-chimboy.png" },
  { id: 66, name: "Pishloqli sous — Chimboy", price: 0, unit: "1 dona", category: "Sous va konservalar", available: true, image: "images/sous-chimboy.png" },
  { id: 68, name: "Tomat pastasi — O'rikzor Baraka Savdo", price: 0, unit: "1 dona", category: "Sous va konservalar", available: true, image: "images/tomat-orikzor.png" },
  { id: 69, name: "Bodring (kornishon) — ECO", price: 0, unit: "1 dona", category: "Sous va konservalar", available: true, image: "images/bodring-ozurcy.png" },
  { id: 70, name: "Marinadlangan bodring — Мечта хозяйки", price: 0, unit: "1 dona", category: "Sous va konservalar", available: true, image: "images/bodring-marinad.png" },
  { id: 71, name: "Kornishon — Набережные", price: 0, unit: "1 dona", category: "Sous va konservalar", available: true, image: "images/kornishon-navi.png" },
  { id: 72, name: "Shampinyon — Настоящий продукт", price: 0, unit: "1 dona", category: "Sous va konservalar", available: true, image: "images/shampinyon-nastoyashiy.png" },
  { id: 73, name: "Xalapenyo qalampiri — Aziz", price: 0, unit: "1 dona", category: "Sous va konservalar", available: true, image: "images/xalapenyo-aziz.png" },
  { id: 74, name: "Mayda makkajo'xori — Mikado", price: 0, unit: "1 dona", category: "Sous va konservalar", available: true, image: "images/makka-mikado.png" },
  { id: 75, name: "Yashil no'xat — Naturella", price: 0, unit: "1 dona", category: "Sous va konservalar", available: true, image: "images/noxat-goroshek.png" },
  { id: 79, name: "Konserva — REAL", price: 0, unit: "1 dona", category: "Sous va konservalar", available: true, image: "images/konserva-baltika.png" },
  { id: 144, name: "Shampinyon (konserva)", price: 0, unit: "1 dona", category: "Sous va konservalar", available: true, image: "images/shampinyon-yangi.png" },

  { id: 112, name: "Tuxum", price: 0, unit: "1 dona", category: "Boshqa mahsulotlar", available: true, image: "images/tuxum-hamkorlik.png" },
  { id: 113, name: "Mahsulot (rasm 101211)", price: 0, unit: "1 dona", category: "Boshqa mahsulotlar", available: true, image: "images/mahsulot-101211.png" },
  { id: 114, name: "Mahsulot (rasm 101305)", price: 0, unit: "1 dona", category: "Boshqa mahsulotlar", available: true, image: "images/mahsulot-101305.png" },
  { id: 115, name: "Mahsulot (rasm 101328)", price: 0, unit: "1 dona", category: "Boshqa mahsulotlar", available: true, image: "images/mahsulot-101328.png" },
  { id: 116, name: "Mahsulot (rasm 102749)", price: 0, unit: "1 dona", category: "Boshqa mahsulotlar", available: true, image: "images/mahsulot-102749.png" },
  { id: 117, name: "Mahsulot (rasm 103048)", price: 0, unit: "1 dona", category: "Boshqa mahsulotlar", available: true, image: "images/mahsulot-103048.png" },
  { id: 118, name: "Mahsulot (rasm 103154)", price: 0, unit: "1 dona", category: "Boshqa mahsulotlar", available: true, image: "images/mahsulot-103154.png" },
  { id: 119, name: "Mahsulot (rasm 103312)", price: 0, unit: "1 dona", category: "Boshqa mahsulotlar", available: true, image: "images/mahsulot-103312.png" },
  { id: 120, name: "Mahsulot (rasm 103345)", price: 0, unit: "1 dona", category: "Boshqa mahsulotlar", available: true, image: "images/mahsulot-103345.png" },
  { id: 121, name: "Mahsulot (yangi rasm)", price: 0, unit: "1 dona", category: "Boshqa mahsulotlar", available: true, image: "images/mahsulot-upload-50f3757a.png" },
  { id: 122, name: "Mahsulot (rasm 103225 / ECO)", price: 0, unit: "1 dona", category: "Boshqa mahsulotlar", available: true, image: "images/mahsulot-eco-103225.png" },

  // Tuz, pishiriq masalliqlari va ichimliklar
  { id: 80, name: "Yodlangan tuz — Saodat", price: 0, unit: "1 dona", category: "Tuz va pishiriq", available: true, image: "images/tuz-saodat.png" },
  { id: 81, name: "Tuz — Илецкая (Руссоль)", price: 0, unit: "1 dona", category: "Tuz va pishiriq", available: true, image: "images/tuz-russol.png" },
  { id: 85, name: "Xamirturush — Fariman", price: 0, unit: "1 dona", category: "Tuz va pishiriq", available: true, image: "images/xamirturush-fariman.png" },
  // Ichimliklar

  // Ro'zg'or va gigiyena
  { id: 89, name: "Kir yuvish kukuni — Aprel", price: 0, unit: "1 dona", category: "Ro'zg'or va gigiyena", available: true, image: "images/kir-yuvish-aprel.png" },
  { id: 90, name: "Kir yuvish kukuni — Мэй", price: 0, unit: "1 dona", category: "Ro'zg'or va gigiyena", available: true, image: "images/kir-yuvish-mey.png" },
  { id: 92, name: "Idish yuvish geli — Aprel", price: 0, unit: "1 dona", category: "Ro'zg'or va gigiyena", available: true, image: "images/idish-gel-aprel.png" },
  { id: 93, name: "Idish yuvish vositasi — SEV", price: 0, unit: "1 dona", category: "Ro'zg'or va gigiyena", available: true, image: "images/idish-sev-liquid.png" },
  { id: 94, name: "Suyuq vosita (oq idish) — Aprel", price: 0, unit: "1 dona", category: "Ro'zg'or va gigiyena", available: true, image: "images/aprel-suyuq.png" },
  { id: 95, name: "Suyuq vosita — Ocean", price: 0, unit: "1 dona", category: "Ro'zg'or va gigiyena", available: true, image: "images/suyuq-ocean.png" },
  { id: 143, name: "Qo'l yuvish vositasi — LUX (Binafsha / Purple Orchid)", price: 0, unit: "1 dona", category: "Ro'zg'or va gigiyena", available: true, image: "images/lux-qol-yuvish-binafsha.png" },
  { id: 101, name: "Taglik — Chikako", price: 0, unit: "1 dona", category: "Ro'zg'or va gigiyena", available: true, image: "🧻" },
  // Yangi mahsulotlar (rasmlar joy-joyiga qo'shiladi)
  { id: 123, name: "Idish yuvish vositasi, lavandali: Lūvra", price: 0, unit: "1 dona", category: "Yangi mahsulotlar", available: true, image: "images/idish-luvra-lavanda.png" },
  { id: 124, name: "Idish yuvish vositasi, sariq (limon / bergamot): Lūvra", price: 0, unit: "1 dona", category: "Yangi mahsulotlar", available: true, image: "images/idish-luvra-lemon.png" },
  { id: 125, name: "Tozalash kukuni: Aprel", price: 0, unit: "1 dona", category: "Yangi mahsulotlar", available: true, image: "images/tozalash-kukuni-aprel.png" },
  { id: 126, name: "Kungaboqar yog‘i, 5 L: Алиф", price: 0, unit: "5 L", category: "Yangi mahsulotlar", available: true, image: "images/yog-alif-5l.png" },
  { id: 127, name: "Sirka 90%, tuzlama uchun: —", price: 0, unit: "1 dona", category: "Yangi mahsulotlar", available: true, image: "images/sirka-90.png" },
  { id: 128, name: "Sirka kislotasi 99%, 250 ml: —", price: 0, unit: "250 ml", category: "Yangi mahsulotlar", available: true, image: "images/sirka-kislotasi.png" },
  { id: 129, name: "Assorti (bodring va pomidor), 680 g: Real", price: 0, unit: "680 g", category: "Yangi mahsulotlar", available: true, image: "images/assorti-real.png" },
  { id: 130, name: "Xamir yaxshilagich: Paknar", price: 0, unit: "1 dona", category: "Yangi mahsulotlar", available: true, image: "images/xamir-yaxshilagich-paknar.png" },
  { id: 131, name: "Quruq qaymoq: Frima", price: 0, unit: "1 dona", category: "Yangi mahsulotlar", available: true, image: "images/quruq-qaymoq-frima.png" },
  { id: 132, name: "Qahva: Nescafé Gold", price: 0, unit: "1 dona", category: "Yangi mahsulotlar", available: true, image: "images/qahva-nescafe-gold.png" },
  { id: 133, name: "Ko‘k choy, limonli: Bayce", price: 0, unit: "1 dona", category: "Yangi mahsulotlar", available: true, image: "images/choy-bayce-limon-kok.png" },
  { id: 134, name: "Ko‘k choy, shaftolili: Bayce", price: 0, unit: "1 dona", category: "Yangi mahsulotlar", available: true, image: "images/choy-bayce-shaftoli.png" },
  { id: 135, name: "Ko‘k choy, qulupnayli: Bayce", price: 0, unit: "1 dona", category: "Yangi mahsulotlar", available: true, image: "images/choy-bayce-yellow.png" },
  { id: 136, name: "Qora choy, limonli: Bayce", price: 0, unit: "1 dona", category: "Yangi mahsulotlar", available: true, image: "images/choy-bayce-limon-qora.png" },
  { id: 137, name: "Choy Pleasure: Tess", price: 0, unit: "1 dona", category: "Yangi mahsulotlar", available: true, image: "images/choy-tess-pleasure.png" },
  { id: 138, name: "Choy Flirt: Tess", price: 0, unit: "1 dona", category: "Yangi mahsulotlar", available: true, image: "images/choy-tess-flirt.png" },
  { id: 139, name: "Choy: Curtis", price: 0, unit: "1 dona", category: "Yangi mahsulotlar", available: true, image: "images/choy-curtis.png" },
  { id: 140, name: "Sariq quyuq mahsulot (turi aniq emas): Darital", price: 0, unit: "1 dona", category: "Yangi mahsulotlar", available: true, image: "images/darital.png" },
  { id: 141, name: "Sariq quyuq mahsulot (turi aniq emas): Gap Yo‘q", price: 0, unit: "1 dona", category: "Yangi mahsulotlar", available: true, image: "images/gap-yoq.png" },
  { id: 142, name: "Ko‘k choy — Flecha Premium (200 g)", price: 0, unit: "1 dona", category: "Yangi mahsulotlar", available: true, image: "images/choy-flecha.png" },

];

const STORAGE_KEY = "oziq_dokon_products_v4";
const ADMIN_USER_KEY = "oziq_dokon_admin_user_v2";
const ADMIN_PASS_KEY = "oziq_dokon_admin_pass_v2";
const DEFAULT_ADMIN_USER = "maqsad";
const DEFAULT_ADMIN_PASS = "2007.2007";

const IMG_MIGRATION_KEY = "oziq_dokon_img_migrated_v2";

const PRODUCT_IMAGES = {
  1: "images/choy-exclusive-110.png",
  2: "images/choy-exclusive-95.png",
  3: "images/choy-exclusive-zanjabil.png",
  4: "images/choy-exclusive-kenya-gold.png",
  5: "images/choy-exclusive-zira.png",
  6: "images/choy-exclusive-ajdar.png",
  7: "images/choy-cherny-drakon.png",
  8: "images/choy-weston.png",
  9: "images/choy-jambo.png",
  10: "images/choy-kok-qutida.png",
  13: "images/zafaron-saffron.png",
  14: "images/choy-kukuni-camel-karak.png",
  15: "images/qahva-nescafe.png",
  16: "images/qahva-jacobs.png",
  18: "images/qahva-maccoffee.png",
  19: "images/qahva-torabika.png",
  20: "images/qahva-good-day.png",
  21: "images/qahva-cafe-pho.png"
};

// Keyinchalik qo'shilgan rasmlar uchun alohida migratsiya (eski rasmlarni qayta yozmaslik uchun)
const IMG_MIGRATION_KEY_V3 = "oziq_dokon_img_migrated_v8";

const PRODUCT_IMAGE_UPDATES = {
  22: "images/qahva-cappuccino-di-torino.png",
  23: "images/un-kostanay.png",
  25: "images/un-motabar.png",
  26: "images/un-dani-nan.png",
  27: "images/un-oltin-tegirmon.png",
  28: "images/un-pioner.png",
  29: "images/un-fayz-baraka.png",
  30: "images/un-gurlan.png",
  31: "images/un-oynur.png",
  32: "images/un-oltin-boshoq.png",
  33: "images/un-urganch.png",
  35: "images/un-vostochnaya.png",
  36: "images/un-makfa.png",
  37: "images/makaron-imperia.png",
  38: "images/makaron-assorti.png",
  42: "images/grechka.png",
  43: "images/mosh.png",
  44: "images/shakar-xorazm.png",
  50: "images/video-mahsulot.png",
  56: "images/margarin-shedroe-leto.png",
  57: "images/margarin-nonna.png",
  58: "images/margarin-milter.png",
  59: "images/margarin-domashnee-zastolye.png",
  60: "images/margarin-slivochye-luga.png",
  106: "images/un-premium.png",
  107: "images/margarin-nobel.png",
  108: "images/margarin-zateya.png",
  109: "images/margarin-jocko.png",
  110: "images/vermishel.png",
  111: "images/makaron-makfa.png"
};

function applyImageUpdates(products) {
  if (localStorage.getItem(IMG_MIGRATION_KEY_V3) === "1") return products;
  let changed = false;
  products.forEach(function (p) {
    if (!p) return;
    const img = PRODUCT_IMAGE_UPDATES[Number(p.id)];
    if (img) {
      p.image = img;
      changed = true;
    }
    if (p.id === 25 && p.name === "Un — Notabar") {
      p.name = "Un — Motabar (yuqori navli)";
      changed = true;
    }
    if (p.price !== 0) {
      p.price = 0;
      changed = true;
    }
  });
  [106, 107, 108, 109, 110, 111, 112, 113, 114, 115, 116, 117, 118, 119, 120, 121, 122].forEach(function (id) {
    const exists = products.some(function (p) { return Number(p.id) === id; });
    if (exists) return;
    const src = DEFAULT_PRODUCTS.filter(function (d) { return Number(d.id) === id; })[0];
    if (src) {
      products.push(Object.assign({}, src));
      changed = true;
    }
  });
  var before = products.length;
  products = products.filter(function (p) {
    if (!p) return false;
    var img = String(p.image || '').trim();
    return img.length > 0;
  });
  if (products.length !== before) changed = true;
  if (changed) saveProducts(products);
  localStorage.setItem(IMG_MIGRATION_KEY_V3, "1");
  return products;
}

// Yangi rasmlarni mavjud ma'lumotlarga bir marta qo'shish (admin o'zgarishlarini yo'qotmasdan)
function applyImageMigrations(products) {
  if (localStorage.getItem(IMG_MIGRATION_KEY) === "1") return products;
  let changed = false;
  products.forEach(function (p) {
    if (!p) return;
    const img = PRODUCT_IMAGES[Number(p.id)];
    if (img) {
      p.image = img;
      changed = true;
    }
  });
  if (changed) saveProducts(products);
  localStorage.setItem(IMG_MIGRATION_KEY, "1");
  return products;
}

// Eski ma'lumotlardan og'irlik (kg) maydonini tozalash
function stripWeights(products) {
  let changed = false;
  products.forEach(function (p) {
    if (p && Object.prototype.hasOwnProperty.call(p, "weight")) {
      delete p.weight;
      changed = true;
    }
  });
  if (changed) saveProducts(products);
  return products;
}

function loadProducts() {
  // Yangi ma'lumotlar GitHub'ga yuklansa, eski saqlanib qolgan nusxa o'chiriladi
  if (location.pathname.indexOf('admin') === -1 &&
      localStorage.getItem(DATA_VERSION_KEY) !== DATA_VERSION) {
    localStorage.removeItem(STORAGE_KEY);
    localStorage.setItem(DATA_VERSION_KEY, DATA_VERSION);
  }
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    let parsed;
    if (!raw) {
      parsed = DEFAULT_PRODUCTS.map(function (p) { return Object.assign({}, p); });
      localStorage.setItem(IMG_MIGRATION_KEY, "1");
      localStorage.setItem(STORAGE_KEY, JSON.stringify(parsed));
    } else {
      parsed = JSON.parse(raw);
      if (!Array.isArray(parsed)) throw new Error("Invalid data");
      if (parsed.length === 0) throw new Error("Empty cache");
      parsed = applyImageMigrations(parsed);
    }
    return applyImageUpdates(stripWeights(parsed));
  } catch (e) {
    const list = DEFAULT_PRODUCTS.map(function (p) { return Object.assign({}, p); });
    localStorage.setItem(IMG_MIGRATION_KEY, "1");
    localStorage.setItem(STORAGE_KEY, JSON.stringify(list));
    return list;
  }
}

function saveProducts(products) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(products));
}

function nextId(products) {
  return products.reduce((max, p) => Math.max(max, Number(p.id) || 0), 0) + 1;
}

function formatPrice(value) {
  const n = Number(value) || 0;
  return n.toString().replace(/\B(?=(\d{3})+(?!\d))/g, " ") + " so'm";
}

function getAdminUser() {
  return localStorage.getItem(ADMIN_USER_KEY) || DEFAULT_ADMIN_USER;
}

function getAdminPassword() {
  return localStorage.getItem(ADMIN_PASS_KEY) || DEFAULT_ADMIN_PASS;
}

function setAdminPassword(pass) {
  localStorage.setItem(ADMIN_PASS_KEY, pass);
}

function setAdminUser(user) {
  localStorage.setItem(ADMIN_USER_KEY, user);
}

function isLoggedIn() {
  return sessionStorage.getItem("oziq_admin_logged") === "1";
}

function setLoggedIn(val) {
  if (val) sessionStorage.setItem("oziq_admin_logged", "1");
  else sessionStorage.removeItem("oziq_admin_logged");
}
