/**
 * catalog-products-data.ts
 * Comprehensive catalog dataset containing all Motorsazan Generating Sets (10 models),
 * Standalone Industrial Engines, and HezarehKala Heavy Pump Packages.
 *
 * NOTE: All items MUST default to `isActive: false` per User Mandate
 * to allow administrative review and verification before publishing.
 */

export interface ProductSeedItem {
  title: string;
  slug: string;
  category: "generators" | "gear-pumps" | "centrifugal" | "other";
  order: number;
  productCode?: string;
  price?: number;
  priceUnit?: "toman" | "rial" | "usd";
  callForPrice?: boolean;
  priceIncludesVat?: boolean;
  freeSetupCities?: string;
  warranty?: string;
  commercialTerms?: string;
  shortDescription: string;
  fullDescriptionParagraphs: string[];
  metaTitle: string;
  metaDescription: string;
  isFeatured: boolean;
  isActive: boolean; // Always false on initial seeding
  specifications: Array<{
    standardFeature: string;
    customLabel?: string;
    label?: string;
    value: string;
    unit?: string;
    isNumeric: boolean;
  }>;
}

export const GENERATOR_COMMERCIAL_TERMS = `۱. مالیات بر ارزش افزوده: کلیه قیمت‌های اعلام‌شده با احتساب مالیات و عوارض ارزش افزوده بوده و مبلغ آن در قیمت نهایی لحاظ شده است.

۲. گارانتی و خدمات پس از فروش: کلیه دستگاه‌های فوق دارای گارانتی و خدمات پس از فروش شرکت ماشین‌سازی تبریز می‌باشند. خدمات گارانتی و پشتیبانی فنی مطابق شرایط ضمانت‌نامه رسمی شرکت ارائه می‌گردد.

۳. تست و راه‌اندازی رایگان: خدمات تست، روشن‌کردن اولیه و راه‌اندازی دستگاه‌ها در محل خریدار، برای شهرهای آبادان و خرمشهر به‌صورت کاملاً رایگان (اشانتیون) توسط فروشنده ارائه می‌گردد.

۴. شرایط نصب: کلیه اقدامات اجرایی و زیرساختی مربوط به نصب دستگاه، شامل آماده‌سازی محل، اجرای فونداسیون، جانمایی و استقرار دستگاه، کابل‌کشی، اتصالات برقی و مکانیکی، تأمین زیرساخت گاز برای مدل گازسوز و سایر ملزومات نصب، به همراه هزینه‌های مربوطه بر عهده خریدار می‌باشد.

۵. باتری و مواد مصرفی: تأمین و خرید باتری، روغن موتور، مایع خنک‌کننده، سوخت و سایر مواد مصرفی موردنیاز جهت تست و راه‌اندازی، بر عهده خریدار بوده و هزینه آن‌ها در قیمت اعلام‌شده محاسبه نشده است.

۶. شرایط انجام راه‌اندازی: انجام تست و راه‌اندازی رایگان منوط به تکمیل عملیات نصب و آماده‌سازی دستگاه و تأمین کلیه ملزومات و مواد مصرفی توسط خریدار می‌باشد.`;

export const CATALOG_PRODUCTS: ProductSeedItem[] = [
  // ── 1. Generator: 3DN23G-40UFA (25 kVA) ──
  {
    title: "موتور ژنراتور دیزلی ۲۵ کاوا موتورسازان (مدل 3DN23G-40UFA)",
    slug: "generator-3dn23g-40ufa-25kva",
    category: "generators",
    order: 10,
    shortDescription:
      "دیزل ژنراتور سه فاز ۲۵ کاوا (۲۰ کیلووات اضطراری) مجهز به موتور دیزل موتورسازان 3.152G، آلترناتور سنکرون براشلس ۴۰۰ ولت، شاسی باکدار ۶۵ لیتری و سیستم کنترل اتوماتیک/دستی.",
    fullDescriptionParagraphs: [
      "دیزل ژنراتور صنعتی مدل 3DN23G-40UFA مجهز به موتور دیزل سه سیلندر خطی آب‌خنک موتورسازان تبریز مدل 3.152G با کد قطعه ۳۱۱۵۲۳۳۶ است. این دستگاه توانایی تولید توان اضطراری ۲۵ کاوا (۲۰ کیلووات) در فرکانس ۵۰ هرتز و دور ۱۵۰۰ دور بر دقیقه را دارا می‌باشد.",
      "موتور ۳ سیلندر با حجم جابجایی ۲.۵ لیتر و سیستم تنفس طبیعی با کورس ۱۲۷ میلی‌متر و قطر سیلندر ۹۱.۴ میلی‌متر، پایداری حرارتی بی‌نظیر و مصرف سوخت بسیار اقتصادی را در کاربری‌های مداوم و اضطراری فراهم می‌کند.",
      "آلترناتور دستگاه از نوع سنکرون بدون جاروبک (Brushless) چهار قطبی با کلاس عایق‌بندی H و ضریب حفاظت IP23 است. رگولاتور ولتاژ اتوماتیک (AVR) نوسانات ولتاژ خروجی را در محدوده ۱± درصد تثبیت می‌نماید.",
      "شاسی دستگاه از فولاد ضخیم صنعتی ساخته شده و مجهز به مخزن سوخت یکپارچه ۶۵ لیتری، لرزه‌گیرهای ارتعاشی لاستیکی-فولادی، باطری و اگزوز استاندارد کارگاهی می‌باشد. تابلو کنترل در دو نسخه اتوماتیک اضطراری (ATS) و دستی ارائه می‌گردد.",
    ],
    metaTitle: "دیزل ژنراتور ۲۵ کاوا موتورسازان 3DN23G-40UFA | هزاره کالا",
    metaDescription:
      "مشخصات فنی دیزل ژنراتور ۲۵ کاوا با موتور موتورسازان 3.152G، توان استندبای ۲۰ کیلووات، سیستم خنک‌کننده آب‌خنک و تابلو هوشمند کنترل اضطراری.",
    isFeatured: false,
    isActive: false,
    specifications: [
      { standardFeature: "kva", value: "25", unit: "kVA", isNumeric: true },
      { standardFeature: "power", value: "20", unit: "kW", isNumeric: true },
      { standardFeature: "engineModel", value: "موتورسازان تبریز 3.152G (کد قطعه: 31152336)", isNumeric: false },
      { standardFeature: "speed", value: "1500", unit: "RPM", isNumeric: true },
      { standardFeature: "coolingType", value: "آب‌خنک با رادیاتور گرمسیری مدار بسته", isNumeric: false },
      { standardFeature: "weight", value: "690", unit: "kg", isNumeric: true },
      { standardFeature: "casingMaterial", value: "شاسی فولادی صلب صنعتی با باک یکپارچه", isNumeric: false },
      { standardFeature: "custom", customLabel: "کد سفارش ژنراتور اتوماتیک", value: "31152340", isNumeric: false },
      { standardFeature: "custom", customLabel: "کد سفارش ژنراتور دستی", value: "31152339", isNumeric: false },
      { standardFeature: "custom", customLabel: "توان دائم (Prime Power)", value: "22.5", unit: "kVA", isNumeric: true },
      { standardFeature: "custom", customLabel: "تعداد سیلندر و آرایش", value: "۳ سیلندر خطی", isNumeric: false },
      { standardFeature: "custom", customLabel: "حجم جابجایی موتور", value: "2.5", unit: "L", isNumeric: true },
      { standardFeature: "custom", customLabel: "ظرفیت باک سوخت", value: "65", unit: "L", isNumeric: true },
      { standardFeature: "custom", customLabel: "ابعاد دستگاه (L x W x H)", value: "1450 x 750 x 1150", unit: "mm", isNumeric: false },
      { standardFeature: "custom", customLabel: "وضعیت تأمین و تحویل", value: "قابل سفارش / ساخت سفارشی", isNumeric: false },
    ],
  },

  // ── 2. Generator: 4GN30G-50UFA (35 kVA Gas) ──
  {
    title: "موتور ژنراتور گازسوز ۳۵ کاوا موتورسازان (مدل 4GN30G-50UFA)",
    slug: "generator-4gn30g-50ufa-35kva-gas",
    category: "generators",
    order: 20,
    shortDescription:
      "ژنراتور گازسوز دائم‌کار ۳۵ کاوا (۲۸ کیلووات) مجهز به موتور گازسوز ۴ سیلندر موتورسازان MN440A-45GN، سازگار با گاز طبیعی و CNG شهری، کم‌صدا و سازگار با محیط زیست.",
    fullDescriptionParagraphs: [
      "موتور ژنراتور پایه گازسوز مدل 4GN30G-50UFA با موتور ۴ سیلندر صنعتی موتورسازان تبریز مدل MN440A-45GN (کد قطعه ۳۱۲۴۴۵۳۳) یک انتخاب ایده‌آل برای مجتمع‌های مسکونی، تجاری و مزارع پرورش طیور با خطوط گاز شهری است.",
      "توان اضطراری دستگاه ۳۵ کاوا (۲۸ کیلووات) و توان دائم‌کار آن ۳۱.۵ کاوا (۲۵.۲ کیلووات) است. این موتور گازسوز با حجم ۴.۰۶ لیتر و سیستم مدیریت سوخت گازسوز اختصاصی، کاهش چشمگیر در هزینه‌های سوخت و آلایندگی نسبت به دیزل به همراه دارد.",
      "دستگاه به رگولاتور گاز ایمن، میکسر گاز و هوا، گاورنر الکترونیکی دقیق با زمان پاسخ‌دهی سریع به تغییرات بار ناگهانی و آلترناتور سنکرون براشلس مجهز شده است.",
    ],
    metaTitle: "ژنراتور گازسوز ۳۵ کاوا موتورسازان 4GN30G-50UFA | هزاره کالا",
    metaDescription:
      "ژنراتور گازسوز صنعتی ۳۵ کاوا با موتور ۴ سیلندر موتورسازان، کارکرد بدون بو و کم‌صدا با گاز شهری و CNG، گارانتی و خدمات پس از فروش رسمی.",
    isFeatured: false,
    isActive: false,
    specifications: [
      { standardFeature: "kva", value: "35", unit: "kVA", isNumeric: true },
      { standardFeature: "power", value: "28", unit: "kW", isNumeric: true },
      { standardFeature: "engineModel", value: "موتورسازان تبریز MN440A-45GN (کد قطعه: 31244533)", isNumeric: false },
      { standardFeature: "speed", value: "1500", unit: "RPM", isNumeric: true },
      { standardFeature: "coolingType", value: "آب‌خنک با رادیاتور گرمسیری مدار بسته", isNumeric: false },
      { standardFeature: "weight", value: "770", unit: "kg", isNumeric: true },
      { standardFeature: "custom", customLabel: "کد سفارش ژنراتور اتوماتیک", value: "31244437", isNumeric: false },
      { standardFeature: "custom", customLabel: "کد سفارش ژنراتور دستی", value: "31244436", isNumeric: false },
      { standardFeature: "custom", customLabel: "نوع سوخت", value: "گاز طبیعی شهری (NG) / گاز فشرده (CNG)", isNumeric: false },
      { standardFeature: "custom", customLabel: "توان دائم (Prime Power)", value: "31.5", unit: "kVA", isNumeric: true },
      { standardFeature: "custom", customLabel: "تعداد سیلندر و آرایش", value: "۴ سیلندر خطی گازسوز", isNumeric: false },
      { standardFeature: "custom", customLabel: "حجم جابجایی موتور", value: "4.06", unit: "L", isNumeric: true },
      { standardFeature: "custom", customLabel: "ابعاد دستگاه (L x W x H)", value: "1650 x 800 x 1250", unit: "mm", isNumeric: false },
      { standardFeature: "custom", customLabel: "وضعیت تأمین و تحویل", value: "قابل سفارش / ساخت سفارشی", isNumeric: false },
    ],
  },

  // ── 3. Generator: 4DN42G-60UFA (47 kVA) ──
  {
    title: "موتور ژنراتور دیزلی ۴۷ کاوا موتورسازان (مدل 4DN42G-60UFA)",
    slug: "generator-4dn42g-60ufa-47kva",
    category: "generators",
    order: 30,
    shortDescription:
      "دیزل ژنراتور ۴۷ کاوا (۳۷.۶ کیلووات) مجهز به موتور دیزل ۴ سیلندر موتورسازان 4.236G (کلاس پرکینز)، کم‌استهلاک، بادوام و مناسب کارگاه‌ها و پروژه‌های عمرانی.",
    fullDescriptionParagraphs: [
      "مدل 4DN42G-60UFA بر پایه موتور شناخته‌شده و فوق‌العاده با دوام ۴ سیلندر موتورسازان تبریز مدل 4.236G (کد قطعه ۳۱۲۳۶۴۴۰) مونتاژ گردیده است. این موتور دارای حجم جابجایی ۳.۸۶ لیتر با نسبت تراکم ۱۶:۱ و تنفس طبیعی است.",
      "توان خروجی اضطراری دستگاه ۴۷ کاوا (۳۷.۶ کیلووات) و توان پیوسته آن ۴۲.۵ کاوا (۳۴ کیلووات) در ۱۵۰۰ دور در دقیقه می‌باشد. استهلاک پایین قطعات یدکی و فراوانی فوق‌العاده لوازم در سراسر ایران، این مدل را به پرفروش‌ترین دیزل ژنراتور میان‌رده تبدیل کرده است.",
      "مجهز به آلترناتور سنکرون ۴ پل با بازدهی ۹۰ درصد، مخزن سوخت ۱۰۰ لیتری و اگزوز استاندارد خفه‌کننده صدا.",
    ],
    metaTitle: "دیزل ژنراتور ۴۷ کاوا موتورسازان 4DN42G-60UFA | هزاره کالا",
    metaDescription:
      "دیزل ژنراتور صنعتی ۴۷ کاوا با موتور موتورسازان 4.236G، راندمان بالا، در دسترس بودن قطعات در سراسر کشور و شاسی مستحکم باکدار.",
    isFeatured: false,
    isActive: false,
    specifications: [
      { standardFeature: "kva", value: "47", unit: "kVA", isNumeric: true },
      { standardFeature: "power", value: "37.6", unit: "kW", isNumeric: true },
      { standardFeature: "engineModel", value: "موتورسازان تبریز 4.236G (کد قطعه: 31236440)", isNumeric: false },
      { standardFeature: "speed", value: "1500", unit: "RPM", isNumeric: true },
      { standardFeature: "coolingType", value: "آب‌خنک با رادیاتور گرمسیری مدار بسته", isNumeric: false },
      { standardFeature: "weight", value: "950", unit: "kg", isNumeric: true },
      { standardFeature: "custom", customLabel: "کد سفارش ژنراتور اتوماتیک", value: "31236474", isNumeric: false },
      { standardFeature: "custom", customLabel: "کد سفارش ژنراتور دستی", value: "31236473", isNumeric: false },
      { standardFeature: "custom", customLabel: "توان دائم (Prime Power)", value: "42.5", unit: "kVA", isNumeric: true },
      { standardFeature: "custom", customLabel: "تعداد سیلندر و آرایش", value: "۴ سیلندر خطی", isNumeric: false },
      { standardFeature: "custom", customLabel: "حجم جابجایی موتور", value: "3.86", unit: "L", isNumeric: true },
      { standardFeature: "custom", customLabel: "ظرفیت باک سوخت", value: "100", unit: "L", isNumeric: true },
      { standardFeature: "custom", customLabel: "ابعاد دستگاه (L x W x H)", value: "1750 x 800 x 1300", unit: "mm", isNumeric: false },
      { standardFeature: "custom", customLabel: "وضعیت تأمین و تحویل", value: "قابل سفارش / ساخت سفارشی", isNumeric: false },
    ],
  },

  // ── 4. Generator: 4DN44G-75UFA (45/50 kVA Diesel) ──
  {
    title: "موتور ژنراتور دیزلی ۴۵ کاوا موتورسازان (مدل 4DN44G-75UFA با تابلو برق اتوماتیک)",
    slug: "generator-4dn44g-75ufa-50kva",
    category: "generators",
    order: 40,
    productCode: "244441",
    price: 1491600000,
    priceUnit: "toman",
    callForPrice: false,
    priceIncludesVat: true,
    freeSetupCities: "آبادان و خرمشهر",
    warranty: "دارای گارانتی و خدمات پس از فروش رسمی شرکت ماشین‌سازی تبریز",
    commercialTerms: GENERATOR_COMMERCIAL_TERMS,
    shortDescription:
      "دیزل ژنراتور ۴۵ کاوا (توان اضطراری ۴۵ KVA) مجهز به موتور ۴ سیلندر موتورسازان تبریز با ژنراتور و تابلو برق اتوماتیک، رادیاتور فابریک و عملکرد فوق‌العاده پایدار.",
    fullDescriptionParagraphs: [
      "دیزل ژنراتور ردیف ۱۲ کارخانه‌ای مدل 4DN44G-75UFA (کد کالا: ۲۴۴۴۴۱) مجهز به موتور دیزل ۴ سیلندر تقویت‌شده موتورسازان مدل MN440A-60GD به همراه ژنراتور سنکرون براشلس و تابلو برق اتوماتیک اضطراری (ATS) است.",
      "توان اضطراری (Standby) دستگاه ۴۵ کاوا می‌باشد. این موتور حجم جابجایی ۴.۰۶ لیتر و ساختاری فوق‌العاده مقاوم در برابر فشارهای مکانیکی دارد و برای کارخانجات، کارگاه‌های صنعتی، مجتمع‌های تجاری و تجهیزات حساس طراحی شده است.",
      "سیستم برق ۲۴ ولت به همراه دینام شارژر باتری، رادیاتور با راندمان بالا برای اقلیم‌های گرم و مرطوب جنوب کشور و کوپلینگ مستقیم صنعتی با هوزینگ SAE.",
    ],
    metaTitle: "دیزل ژنراتور ۴۵ کاوا موتورسازان کد 244441 با تابلو اتوماتیک | هزاره کالا",
    metaDescription:
      "قیمت و مشخصات فنی دیزل ژنراتور ۴۵ کاوا موتورسازان با ژنراتور و تابلو برق اتوماتیک کد ۲۴۴۴۴۱، تست و راه‌اندازی رایگان در آبادان و خرمشهر.",
    isFeatured: true,
    isActive: false,
    specifications: [
      { standardFeature: "kva", value: "45", unit: "kVA", isNumeric: true },
      { standardFeature: "power", value: "36", unit: "kW", isNumeric: true },
      { standardFeature: "engineModel", value: "موتورسازان تبریز MN440A-60GD (کد قطعه: 31244550)", isNumeric: false },
      { standardFeature: "speed", value: "1500", unit: "RPM", isNumeric: true },
      { standardFeature: "coolingType", value: "آب‌خنک با رادیاتور گرمسیری مدار بسته", isNumeric: false },
      { standardFeature: "weight", value: "950", unit: "kg", isNumeric: true },
      { standardFeature: "custom", customLabel: "کد محصول / سفارش", value: "244441", isNumeric: false },
      { standardFeature: "custom", customLabel: "شرح تجهیزات", value: "موتور ۴۵ KVA با ژنراتور و تابلو برق اتوماتیک", isNumeric: false },
      { standardFeature: "custom", customLabel: "توان اضطراری (Standby)", value: "45", unit: "kVA", isNumeric: true },
      { standardFeature: "custom", customLabel: "کد سفارش ژنراتور اتوماتیک", value: "31244441", isNumeric: false },
      { standardFeature: "custom", customLabel: "تعداد سیلندر و آرایش", value: "۴ سیلندر خطی", isNumeric: false },
      { standardFeature: "custom", customLabel: "حجم جابجایی موتور", value: "4.06", unit: "L", isNumeric: true },
      { standardFeature: "custom", customLabel: "ظرفیت باک سوخت", value: "100", unit: "L", isNumeric: true },
      { standardFeature: "custom", customLabel: "ابعاد دستگاه (L x W x H)", value: "1750 x 800 x 1300", unit: "mm", isNumeric: false },
      { standardFeature: "custom", customLabel: "وضعیت تأمین و تحویل", value: "تحویل کارخانه / انبار هزاره کالا", isNumeric: false },
    ],
  },

  // ── 5. Generator: 4GTI44G-70UFA (55 kVA Gas - In Stock) ──
  {
    title: "موتور ژنراتور گازسوز ۵۵ کاوا موتورسازان (مدل 4GTI44G-70UFA با تابلو برق اتوماتیک)",
    slug: "generator-4gti44g-70ufa-50kva-gas",
    category: "generators",
    order: 50,
    productCode: "244542",
    price: 2428800000,
    priceUnit: "toman",
    callForPrice: false,
    priceIncludesVat: true,
    freeSetupCities: "آبادان و خرمشهر",
    warranty: "دارای گارانتی و خدمات پس از فروش رسمی شرکت ماشین‌سازی تبریز",
    commercialTerms: GENERATOR_COMMERCIAL_TERMS,
    shortDescription:
      "ژنراتور پایه گازسوز ۵۵ کاوا (موتور گازسوز ۵۰ KVA با ژنراتور و تابلو برق اتوماتیک، کد کالا ۲۴۴۵۴۲)، توربوشارژ اینترکولر، موجود و آماده تحویل فوری از انبار هزاره کالا.",
    fullDescriptionParagraphs: [
      "موتور ژنراتور توربوشارژ پایه گازسوز ردیف ۹ کارخانه‌ای مدل 4GTI44G-70UFA (کد کالا: ۲۴۴۵۴۲) مجهز به موتور قدرتمند ۴ سیلندر گازسوز توربوشارژ همراه با اینترکولر (MTI440A-70GN) با ژنراتور سنکرون و تابلو برق اتوماتیک اضطراری است.",
      "توان اضطراری (Standby) دستگاه ۵۵ کاوا است. این دستگاه مستقیماً در انبار ۸۵۴ شرکت هزاره کالا دانش اروند موجود بوده و آماده تحویل آنی به پروژه‌ها، کارخانجات و مجتمع‌ها می‌باشد.",
      "بهره‌گیری از سیستم توربوشارژ همراه با خنک‌کننده میانی هوا (Intercooler) سبب احتراق کامل گاز شهری یا CNG و دستیابی به توان پایدار با کمترین مصرف سوخت و آلایندگی گردیده است.",
    ],
    metaTitle: "ژنراتور گازسوز ۵۵ کاوا موتورسازان کد 244542 | تحویل فوری هزاره کالا",
    metaDescription:
      "قیمت و مشخصات فنی ژنراتور گازسوز ۵۵ کاوا موتورسازان با تابلو اتوماتیک کد ۲۴۴۵۴۲، تحویل فوری همراه با گارانتی و راه‌اندازی رایگان در آبادان و خرمشهر.",
    isFeatured: true,
    isActive: false, // Draft mode per mandate
    specifications: [
      { standardFeature: "kva", value: "55", unit: "kVA", isNumeric: true },
      { standardFeature: "power", value: "44", unit: "kW", isNumeric: true },
      { standardFeature: "engineModel", value: "موتورسازان تبریز MTI440A-70GN گازسوز توربو اینترکولر (کد: 31244535)", isNumeric: false },
      { standardFeature: "speed", value: "1500", unit: "RPM", isNumeric: true },
      { standardFeature: "coolingType", value: "آب‌خنک با رادیاتور هوی‌دیوتی و اینترکولر هوا به هوا", isNumeric: false },
      { standardFeature: "weight", value: "1095", unit: "kg", isNumeric: true },
      { standardFeature: "custom", customLabel: "کد محصول / انبار", value: "244542", isNumeric: false },
      { standardFeature: "custom", customLabel: "شرح تجهیزات", value: "موتور گازسوز ۵۰ KVA با ژنراتور و تابلو برق اتوماتیک", isNumeric: false },
      { standardFeature: "custom", customLabel: "توان اضطراری (Standby)", value: "55", unit: "kVA", isNumeric: true },
      { standardFeature: "custom", customLabel: "کد سفارش ژنراتور اتوماتیک", value: "31244542", isNumeric: false },
      { standardFeature: "custom", customLabel: "وضعیت تأمین و تحویل", value: "موجود در انبار هزاره کالا (تحویل فوری)", isNumeric: false },
      { standardFeature: "custom", customLabel: "تعداد سیلندر و آرایش", value: "۴ سیلندر خطی گازسوز", isNumeric: false },
      { standardFeature: "custom", customLabel: "حجم جابجایی موتور", value: "4.06", unit: "L", isNumeric: true },
      { standardFeature: "custom", customLabel: "ابعاد دستگاه (L x W x H)", value: "1850 x 850 x 1350", unit: "mm", isNumeric: false },
    ],
  },

  // ── 6. Generator: 4DT56G-85UFA (60 kVA) ──
  {
    title: "موتور ژنراتور دیزلی ۶۰ کاوا موتورسازان (مدل 4DT56G-85UFA با تابلو برق اتوماتیک)",
    slug: "generator-4dt56g-85ufa-63kva",
    category: "generators",
    order: 60,
    productCode: "244558",
    price: 1569480000,
    priceUnit: "toman",
    callForPrice: false,
    priceIncludesVat: true,
    freeSetupCities: "آبادان و خرمشهر",
    warranty: "دارای گارانتی و خدمات پس از فروش رسمی شرکت ماشین‌سازی تبریز",
    commercialTerms: GENERATOR_COMMERCIAL_TERMS,
    shortDescription:
      "دیزل ژنراتور ۶۰ کاوا (توان اضطراری ۶۰ KVA) مجهز به موتور دیزل ۴ سیلندر توربوشارژ موتورسازان با ژنراتور و تابلو برق اتوماتیک (کد کالا: ۲۴۴۵۵۸).",
    fullDescriptionParagraphs: [
      "دیزل ژنراتور ردیف ۱۵ کارخانه‌ای مدل 4DT56G-85UFA (کد کالا: ۲۴۴۵۵۸) مجهز به موتور دیزل ۴ سیلندر توربوشارژ موتورسازان تبریز مدل MT440A-75GD با ژنراتور سنکرون و تابلو برق اتوماتیک است.",
      "توان اضطراری (Standby) دستگاه ۶۰ کاوا است. موتور توربوشارژ با گشتاور بالا در دورهای کاری، تحمل عالی در پذیرش ناگهانی بارهای الکتروموتوری سنگین را بدون افت فرکانس و ولتاژ تضمین می‌کند.",
      "سیستم خنک‌کننده مداربسته با پروانه دمنده قوی، مخزن سوخت ۱۲۰ لیتری و شاسی صلب مجهز به لرزه‌گیرهای ارتعاشی صنعتی.",
    ],
    metaTitle: "دیزل ژنراتور ۶۰ کاوا موتورسازان کد 244558 با تابلو اتوماتیک | هزاره کالا",
    metaDescription:
      "قیمت دیزل ژنراتور ۶۰ کاوا موتورسازان با ژنراتور و تابلو اتوماتیک کد ۲۴۴۵۵۸، گارانتی رسمی ماشین‌سازی تبریز و راه‌اندازی رایگان.",
    isFeatured: false,
    isActive: false,
    specifications: [
      { standardFeature: "kva", value: "60", unit: "kVA", isNumeric: true },
      { standardFeature: "power", value: "48", unit: "kW", isNumeric: true },
      { standardFeature: "engineModel", value: "موتورسازان تبریز MT440A-75GD توربوشارژ (کد قطعه: 31244541)", isNumeric: false },
      { standardFeature: "speed", value: "1500", unit: "RPM", isNumeric: true },
      { standardFeature: "coolingType", value: "آب‌خنک با رادیاتور گرمسیری مدار بسته", isNumeric: false },
      { standardFeature: "weight", value: "950", unit: "kg", isNumeric: true },
      { standardFeature: "custom", customLabel: "کد محصول / سفارش", value: "244558", isNumeric: false },
      { standardFeature: "custom", customLabel: "شرح تجهیزات", value: "موتور ۶۰ KVA با ژنراتور و تابلو برق اتوماتیک", isNumeric: false },
      { standardFeature: "custom", customLabel: "توان اضطراری (Standby)", value: "60", unit: "kVA", isNumeric: true },
      { standardFeature: "custom", customLabel: "کد سفارش ژنراتور اتوماتیک", value: "31244558", isNumeric: false },
      { standardFeature: "custom", customLabel: "تعداد سیلندر و سیستم تنفس", value: "۴ سیلندر خطی توربوشارژ", isNumeric: false },
      { standardFeature: "custom", customLabel: "حجم جابجایی موتور", value: "4.06", unit: "L", isNumeric: true },
      { standardFeature: "custom", customLabel: "ظرفیت باک سوخت", value: "120", unit: "L", isNumeric: true },
      { standardFeature: "custom", customLabel: "ابعاد دستگاه (L x W x H)", value: "1750 x 800 x 1300", unit: "mm", isNumeric: false },
    ],
  },

  // ── 7. Generator: 4DTI71G-130UFA (80 kVA) ──
  {
    title: "موتور ژنراتور دیزلی ۸۰ کاوا موتورسازان (مدل 4DTI71G-130UFA با تابلو برق اتوماتیک)",
    slug: "generator-4dti71g-130ufa-80kva",
    category: "generators",
    order: 70,
    productCode: "400438",
    price: 1838760000,
    priceUnit: "toman",
    callForPrice: false,
    priceIncludesVat: true,
    freeSetupCities: "آبادان و خرمشهر",
    warranty: "دارای گارانتی و خدمات پس از فروش رسمی شرکت ماشین‌سازی تبریز",
    commercialTerms: GENERATOR_COMMERCIAL_TERMS,
    shortDescription:
      "دیزل ژنراتور توربو اینترکولر ۸۰ کاوا (توان اضطراری ۸۰ KVA) مجهز به موتور دیزل ۴ سیلندر موتورسازان با ژنراتور و تابلو برق اتوماتیک (کد کالا: ۴۰۰۴۳۸).",
    fullDescriptionParagraphs: [
      "دیزل ژنراتور ردیف ۱۸ کارخانه‌ای مدل 4DTI71G-130UFA (کد کالا: ۴۰۰۴۳۸) مجهز به موتور پیشرفته ۴ سیلندر توربو اینترکولر موتورسازان تبریز مدل MTI440C-100GD با ژنراتور سنکرون و تابلو اتوماتیک اضطراری است.",
      "توان اضطراری دستگاه ۸۰ کاوا (۶۴ کیلووات) می‌باشد. مناسب کارگاه‌های صنعتی، صنایع بسته‌بندی، سردخانه‌ها، بیمارستان‌ها و مراکز صنعتی.",
      "آلترناتور کلاس H با درجه حفاظت صنعتی، تابلو کنترل میکروپروسسوری پیشرفته، شاسی فولادی با وزن ۱۱۹۵ کیلوگرم و باک یکپارچه ۱۴۰ لیتری.",
    ],
    metaTitle: "دیزل ژنراتور ۸۰ کاوا موتورسازان کد 400438 با تابلو اتوماتیک | هزاره کالا",
    metaDescription:
      "مشخصات فنی و قیمت دیزل ژنراتور ۸۰ کاوا موتورسازان با تابلو برق اتوماتیک کد ۴۰۰۴۳۸، تست و راه‌اندازی رایگان در آبادان و خرمشهر.",
    isFeatured: false,
    isActive: false,
    specifications: [
      { standardFeature: "kva", value: "80", unit: "kVA", isNumeric: true },
      { standardFeature: "power", value: "64", unit: "kW", isNumeric: true },
      { standardFeature: "engineModel", value: "موتورسازان تبریز MTI440C-100GD توربو اینترکولر (کد قطعه: 31400434)", isNumeric: false },
      { standardFeature: "speed", value: "1500", unit: "RPM", isNumeric: true },
      { standardFeature: "coolingType", value: "آب‌خنک با رادیاتور گرمسیری و اینترکولر", isNumeric: false },
      { standardFeature: "weight", value: "1195", unit: "kg", isNumeric: true },
      { standardFeature: "custom", customLabel: "کد محصول / سفارش", value: "400438", isNumeric: false },
      { standardFeature: "custom", customLabel: "شرح تجهیزات", value: "موتور ۸۰ KVA با ژنراتور و تابلو برق اتوماتیک", isNumeric: false },
      { standardFeature: "custom", customLabel: "توان اضطراری (Standby)", value: "80", unit: "kVA", isNumeric: true },
      { standardFeature: "custom", customLabel: "کد سفارش ژنراتور اتوماتیک", value: "31400438", isNumeric: false },
      { standardFeature: "custom", customLabel: "تعداد سیلندر و سیستم تنفس", value: "۴ سیلندر خطی توربو اینترکولر", isNumeric: false },
      { standardFeature: "custom", customLabel: "حجم جابجایی موتور", value: "4.06", unit: "L", isNumeric: true },
      { standardFeature: "custom", customLabel: "ظرفیت باک سوخت", value: "140", unit: "L", isNumeric: true },
      { standardFeature: "custom", customLabel: "ابعاد دستگاه (L x W x H)", value: "1900 x 850 x 1400", unit: "mm", isNumeric: false },
    ],
  },

  // ── 8. Generator: 6DT89G-150UFA (110 kVA) ──
  {
    title: "موتور ژنراتور دیزلی ۱۱۰ کاوا ۶ سیلندر موتورسازان (مدل 6DT89G-150UFA با تابلو برق اتوماتیک)",
    slug: "generator-6dt89g-150ufa-110kva",
    category: "generators",
    order: 80,
    productCode: "600645",
    price: 2174040000,
    priceUnit: "toman",
    callForPrice: false,
    priceIncludesVat: true,
    freeSetupCities: "آبادان و خرمشهر",
    warranty: "دارای گارانتی و خدمات پس از فروش رسمی شرکت ماشین‌سازی تبریز",
    commercialTerms: GENERATOR_COMMERCIAL_TERMS,
    shortDescription:
      "دیزل ژنراتور سنگین ۱۱۰ کاوا (توان اضطراری ۱۱۰ KVA) مجهز به موتور دیزل ۶ سیلندر ۶ لیتری موتورسازان با ژنراتور و تابلو برق اتوماتیک (کد کالا: ۶۰۰۶۴۵).",
    fullDescriptionParagraphs: [
      "دیزل ژنراتور ردیف ۲۱ کارخانه‌ای مدل 6DT89G-150UFA (کد کالا: ۶۰۰۶۴۵) از موتور سنگین ۶ سیلندر خطی توربوشارژ موتورسازان تبریز مدل MT660A-130GD به همراه ژنراتور سنکرون و تابلو برق اتوماتیک بهره می‌برد.",
      "توان اضطراری دستگاه ۱۱۰ کاوا (۸۸ کیلووات) است. حجم موتور ۶.۰ لیتر بوده و نیروی مکانیکی پایدار و بدون لرزشی را برای صنایع نفت و گاز و خطوط تولید مستمر تأمین می‌نماید.",
      "مجهز به باک گازوئیل ۱۸۰ لیتری در داخل شاسی، لرزه‌گیرهای هیدرولیکی-لاستیکی، عایق‌بندی کامل سیم‌پیچی‌های ژنراتور با رزین وکیوم و سیستم حفاظت الکترونیکی پیشرفته.",
    ],
    metaTitle: "دیزل ژنراتور ۱۱۰ کاوا موتورسازان کد 600645 با تابلو اتوماتیک | هزاره کالا",
    metaDescription:
      "مشخصات فنی و قیمت دیزل ژنراتور ۱۱۰ کاوا ۶ سیلندر موتورسازان با ژنراتور و تابلو اتوماتیک کد ۶۰۰۶۴۵، گارانتی و تست رایگان در آبادان و خرمشهر.",
    isFeatured: false,
    isActive: false,
    specifications: [
      { standardFeature: "kva", value: "110", unit: "kVA", isNumeric: true },
      { standardFeature: "power", value: "88", unit: "kW", isNumeric: true },
      { standardFeature: "engineModel", value: "موتورسازان تبریز MT660A-130GD توربوشارژ (کد قطعه: 31600638)", isNumeric: false },
      { standardFeature: "speed", value: "1500", unit: "RPM", isNumeric: true },
      { standardFeature: "coolingType", value: "آب‌خنک با رادیاتور گرمسیری هوی‌دیوتی مدار بسته", isNumeric: false },
      { standardFeature: "weight", value: "1355", unit: "kg", isNumeric: true },
      { standardFeature: "custom", customLabel: "کد محصول / سفارش", value: "600645", isNumeric: false },
      { standardFeature: "custom", customLabel: "شرح تجهیزات", value: "موتور ۱۱۰ KVA با ژنراتور و تابلو برق اتوماتیک", isNumeric: false },
      { standardFeature: "custom", customLabel: "توان اضطراری (Standby)", value: "110", unit: "kVA", isNumeric: true },
      { standardFeature: "custom", customLabel: "کد سفارش ژنراتور اتوماتیک", value: "31600645", isNumeric: false },
      { standardFeature: "custom", customLabel: "تعداد سیلندر و سیستم تنفس", value: "۶ سیلندر خطی توربوشارژ", isNumeric: false },
      { standardFeature: "custom", customLabel: "حجم جابجایی موتور", value: "6.0", unit: "L", isNumeric: true },
      { standardFeature: "custom", customLabel: "ظرفیت باک سوخت", value: "180", unit: "L", isNumeric: true },
      { standardFeature: "custom", customLabel: "ابعاد دستگاه (L x W x H)", value: "2200 x 950 x 1500", unit: "mm", isNumeric: false },
    ],
  },

  // ── 9. Generator: 6DTI115G-200UFA (135 kVA - In Stock) ──
  {
    title: "موتور ژنراتور دیزلی ۱۳۵ کاوا ۶ سیلندر موتورسازان (مدل 6DTI115G-200UFA با تابلو برق اتوماتیک)",
    slug: "generator-6dti115g-200ufa-135kva",
    category: "generators",
    order: 90,
    productCode: "600659",
    price: 2703360000,
    priceUnit: "toman",
    callForPrice: false,
    priceIncludesVat: true,
    freeSetupCities: "آبادان و خرمشهر",
    warranty: "دارای گارانتی و خدمات پس از فروش رسمی شرکت ماشین‌سازی تبریز",
    commercialTerms: GENERATOR_COMMERCIAL_TERMS,
    shortDescription:
      "دیزل ژنراتور قدرتمند ۱۳۵ کاوا (توان اضطراری ۱۳۵ KVA) مجهز به موتور دیزل ۶ سیلندر توربو اینترکولر با ژنراتور و تابلو برق اتوماتیک (کد کالا: ۶۰۰۶۵۹).",
    fullDescriptionParagraphs: [
      "دیزل ژنراتور ردیف ۲۴ کارخانه‌ای مدل 6DTI115G-200UFA (کد کالا: ۶۰۰۶۵۹) مجهز به موتور دیزل ۶ سیلندر توربو اینترکولر موتورسازان تبریز مدل MTI660A-163GD به همراه ژنراتور سنکرون و تابلو برق اتوماتیک است.",
      "توان اضطراری دستگاه ۱۳۵ کاوا (۱۰۸ کیلووات) می‌باشد. این دستگاه در انبار ۸۵۴ شرکت هزاره کالا موجود بوده و بالاترین سطح اطمینان را برای صنایع نفت، گاز، پتروشیمی و معادن به ارمغان می‌آورد.",
      "دستگاه دارای آلترناتور سنکرون ۴ پل کلاس H با رگولاتور ولتاژ خودکار AVR، شاسی هوی‌دیوتی با باک ۲۲۰ لیتری، لرزه‌گیرهای جذب ارتعاش و تابلو مانیتورینگ پارامترها است.",
    ],
    metaTitle: "دیزل ژنراتور ۱۳۵ کاوا موتورسازان کد 600659 با تابلو اتوماتیک | هزاره کالا",
    metaDescription:
      "قیمت و مشخصات فنی دیزل ژنراتور ۱۳۵ کاوا ۶ سیلندر توربو اینترکولر موتورسازان کد ۶۰۰۶۵۹، تحویل فوری همراه با خدمات نصب و راه‌اندازی رایگان.",
    isFeatured: true,
    isActive: false, // Draft mode per mandate
    specifications: [
      { standardFeature: "kva", value: "135", unit: "kVA", isNumeric: true },
      { standardFeature: "power", value: "108", unit: "kW", isNumeric: true },
      { standardFeature: "engineModel", value: "موتورسازان تبریز MTI660A-163GD توربو اینترکولر (کد قطعه: 31600652)", isNumeric: false },
      { standardFeature: "speed", value: "1500", unit: "RPM", isNumeric: true },
      { standardFeature: "coolingType", value: "آب‌خنک با رادیاتور گرمسیری هوی‌دیوتی مدار بسته و اینترکولر", isNumeric: false },
      { standardFeature: "weight", value: "1500", unit: "kg", isNumeric: true },
      { standardFeature: "custom", customLabel: "کد محصول / سفارش", value: "600659", isNumeric: false },
      { standardFeature: "custom", customLabel: "شرح تجهیزات", value: "موتور ۱۳۵ KVA با ژنراتور و تابلو برق اتوماتیک", isNumeric: false },
      { standardFeature: "custom", customLabel: "توان اضطراری (Standby)", value: "135", unit: "kVA", isNumeric: true },
      { standardFeature: "custom", customLabel: "کد سفارش ژنراتور اتوماتیک", value: "31600659", isNumeric: false },
      { standardFeature: "custom", customLabel: "وضعیت تأمین و تحویل", value: "موجود در انبار هزاره کالا (تحویل فوری)", isNumeric: false },
      { standardFeature: "custom", customLabel: "تعداد سیلندر و سیستم تنفس", value: "۶ سیلندر خطی توربو اینترکولر", isNumeric: false },
      { standardFeature: "custom", customLabel: "حجم جابجایی موتور", value: "6.0", unit: "L", isNumeric: true },
      { standardFeature: "custom", customLabel: "ظرفیت باک سوخت", value: "220", unit: "L", isNumeric: true },
      { standardFeature: "custom", customLabel: "ابعاد دستگاه (L x W x H)", value: "2350 x 950 x 1550", unit: "mm", isNumeric: false },
    ],
  },

  // ── 10. Generator: 6DTI120G-216UFA (150 kVA Standby) ──
  {
    title: "موتور ژنراتور دیزلی ۱۵۰ کاوا ۶ سیلندر موتورسازان (مدل 6DTI120G-216UFA با تابلو برق اتوماتیک)",
    slug: "generator-6dti120g-216ufa-150kva",
    category: "generators",
    order: 100,
    productCode: "600669",
    price: 2889480000,
    priceUnit: "toman",
    callForPrice: false,
    priceIncludesVat: true,
    freeSetupCities: "آبادان و خرمشهر",
    warranty: "دارای گارانتی و خدمات پس از فروش رسمی شرکت ماشین‌سازی تبریز",
    commercialTerms: GENERATOR_COMMERCIAL_TERMS,
    shortDescription:
      "قدرتمندترین دیزل ژنراتور رده موتورسازان، ۱۵۰ کاوا (توان اضطراری ۱۵۰ KVA) مجهز به موتور ۶ سیلندر توربو اینترکولر با ژنراتور و تابلو برق اتوماتیک (کد کالا: ۶۰۰۶۶۹).",
    fullDescriptionParagraphs: [
      "دیزل ژنراتور ردیف ۲۶ کارخانه‌ای مدل 6DTI120G-216UFA (کد کالا: ۶۰۰۶۶۹) مجهز به قدرتمندترین موتور ۶ سیلندر توربو اینترکولر موتورسازان تبریز مدل MTI660A-181GD به همراه ژنراتور سنکرون و تابلو برق اتوماتیک است.",
      "توان اضطراری (Standby) دستگاه ۱۵۰ کاوا (۱۲۰ کیلووات) است. این مدل بالاترین توان خروجی در میان خانواده دیزل ژنراتورهای موتورسازان را به ارمغان می‌آورد.",
      "موتور ۶ لیتری با رادیاتور سایز بزرگ برای مقاومت در دمای هوای بالای ۵۰ درجه سانتی‌گراد مناطق نفت‌خیز جنوب طراحی شده و مجهز به تابلو کنترل تمام دیجیتال اضطراری می‌باشد.",
    ],
    metaTitle: "دیزل ژنراتور ۱۵۰ کاوا موتورسازان کد 600669 با تابلو اتوماتیک | هزاره کالا",
    metaDescription:
      "قیمت و مشخصات فنی دیزل ژنراتور ۱۵۰ کاوا موتورسازان با تابلو برق اتوماتیک کد ۶۰۰۶۶۹، تست و راه‌اندازی رایگان در آبادان و خرمشهر.",
    isFeatured: true,
    isActive: false,
    specifications: [
      { standardFeature: "kva", value: "150", unit: "kVA", isNumeric: true },
      { standardFeature: "power", value: "120", unit: "kW", isNumeric: true },
      { standardFeature: "engineModel", value: "موتورسازان تبریز MTI660A-181GD توربو اینترکولر (کد قطعه: 31600665)", isNumeric: false },
      { standardFeature: "speed", value: "1500", unit: "RPM", isNumeric: true },
      { standardFeature: "coolingType", value: "آب‌خنک با رادیاتور گرمسیری هوی‌دیوتی سایز بزرگ", isNumeric: false },
      { standardFeature: "weight", value: "1500", unit: "kg", isNumeric: true },
      { standardFeature: "custom", customLabel: "کد محصول / سفارش", value: "600669", isNumeric: false },
      { standardFeature: "custom", customLabel: "شرح تجهیزات", value: "موتور ۱۵۰ KVA با ژنراتور و تابلو برق اتوماتیک", isNumeric: false },
      { standardFeature: "custom", customLabel: "توان اضطراری (Standby)", value: "150", unit: "kVA", isNumeric: true },
      { standardFeature: "custom", customLabel: "کد سفارش ژنراتور اتوماتیک", value: "31600669", isNumeric: false },
      { standardFeature: "custom", customLabel: "تعداد سیلندر و سیستم تنفس", value: "۶ سیلندر خطی توربو اینترکولر", isNumeric: false },
      { standardFeature: "custom", customLabel: "حجم جابجایی موتور", value: "6.0", unit: "L", isNumeric: true },
      { standardFeature: "custom", customLabel: "ظرفیت باک سوخت", value: "220", unit: "L", isNumeric: true },
      { standardFeature: "custom", customLabel: "ابعاد دستگاه (L x W x H)", value: "2350 x 950 x 1550", unit: "mm", isNumeric: false },
    ],
  },

  // ── 11. Standalone Engine: Motorsazan 4.244 (In Stock) ──
  {
    title: "موتور دیزل صنعتی موتورسازان مدل 4.244 (Motorsazan 4.244 Diesel Engine)",
    slug: "motorsazan-4-244-diesel-engine",
    category: "generators",
    order: 110,
    shortDescription:
      "موتور دیزل ۴ سیلندر صنعتی آب‌خنک موتورسازان تبریز مدل 4.244 (کد انبار ۲۴۴۵۵۴)، توان ۸۲ اسب بخار، مناسب کوپلینگ با پمپ‌های صنعتی و ژنراتور، موجود و آماده تحویل فوری.",
    fullDescriptionParagraphs: [
      "موتور دیزل صنعتی ۴ سیلندر آب‌خنک موتورسازان تبریز مدل 4.244 با کد قطعه کارخانه‌ای ۳۱۲۴۴۵۵۴ و کد فاکتور رسمی ۲۴۴۵۵۴ مستقیماً در انبار ۸۵۴ شرکت هزاره کالا موجود است.",
      "این موتور بر پایه پلتفرم بسیار با دوام پرکینز طراحی شده و توانی معادل ۸۲ اسب بخار (۶۱ کیلووات) در دور ۲۲۰۰ RPM تولید می‌کند. گشتاور بالا در دورهای پایین و استهلاک قطعات بسیار کم، آن را به گزینه‌ای ایده‌آل برای به حرکت درآوردن پمپ‌های صنعتی، دستگاه‌های حفاری، کمپروسورها و ماشین‌آلات کشاورزی و ساختمانی تبدیل کرده است.",
      "موتور به صورت کامل به همراه رادیاتور فابریک، استارت، دینام ۲۴ ولت، فیلتراسیون دوبل گازوئیل و فلایویل استاندارد SAE جهت اتصال آسان به پمپ یا آلترناتور ارائه می‌شود.",
    ],
    metaTitle: "موتور دیزل موتورسازان 4.244 | تحویل فوری انبار هزاره کالا",
    metaDescription:
      "موتور دیزل صنعتی موتورسازان مدل 4.244 کد ۲۴۴۵۵۴، توان ۸۲ اسب بخار، ۴ سیلندر آب‌خنک، موجود در انبار هزاره کالا با تحویل فوری.",
    isFeatured: true,
    isActive: false, // Draft mode per mandate
    specifications: [
      { standardFeature: "power", value: "61", unit: "kW (82 HP)", isNumeric: true },
      { standardFeature: "engineModel", value: "موتورسازان تبریز مدل 4.244 (کد قطعه: 31244554)", isNumeric: false },
      { standardFeature: "speed", value: "2200", unit: "RPM", isNumeric: true },
      { standardFeature: "coolingType", value: "آب‌خنک با رادیاتور هوی‌دیوتی صنعتی", isNumeric: false },
      { standardFeature: "custom", customLabel: "کد فاکتور رسمی / انبار", value: "244554 (انبار ۸۵۴ هزاره کالا)", isNumeric: false },
      { standardFeature: "custom", customLabel: "وضعیت تأمین و تحویل", value: "موجود در انبار هزاره کالا (تحویل فوری)", isNumeric: false },
      { standardFeature: "custom", customLabel: "تعداد و آرایش سیلندرها", value: "۴ سیلندر خطی عمودی", isNumeric: false },
      { standardFeature: "custom", customLabel: "قطر سیلندر و کورس پیستون", value: "100 x 127", unit: "mm", isNumeric: false },
      { standardFeature: "custom", customLabel: "حجم جابجایی موتور", value: "4.0", unit: "L", isNumeric: true },
      { standardFeature: "custom", customLabel: "سیستم تنفس", value: "تنفس طبیعی (Naturally Aspirated)", isNumeric: false },
      { standardFeature: "custom", customLabel: "کاربری اصلی", value: "محرک پمپ‌های صنعتی، بوسترپمپ، کمپرسور و دیزل ژنراتور", isNumeric: false },
    ],
  },

  // ── 12. Portable Gear Pump: HKDA-DGP-4D-001 (In Stock) ──
  {
    title: "پمپ دنده‌ای پرتابل ۴ اینچ دیزلی هزاره کالا (مدل HKDA-DGP-4D-001)",
    slug: "diesel-gear-pump-4-inch",
    category: "gear-pumps",
    order: 120,
    shortDescription:
      "پکیج پمپ دنده‌ای سنگین ۴ اینچ پرتابل با موتور دیزل، دبی ۳۵ مترمکعب بر ساعت و فشار ۶ بار، ویژه تخلیه مخازن سوخت، مازوت، قیر و روغن‌های صنعتی سنگین، موجود و آماده تحویل فوری.",
    fullDescriptionParagraphs: [
      "پکیج پمپ دنده‌ای سنگین پرتابل مدل HKDA-DGP-4D-001 محصول مهندسی شرکت هزاره کالا دانش اروند است که به طور اختصاصی جهت تخلیه، جابجایی و بارگیری سیالات فوق‌العاده ویسکوز نظیر نفت خام، مازوت، روغن‌های صنعتی سنگین، قیر مذاب و مواد پتروشیمی طراحی و تولید شده است.",
      "این سامانه از دنده‌های هلیکال ضدسایش سخت‌کاری‌شده سطحی با متریال فولاد آلیاژی بهره می‌برد که جریان سیال بدون ضربه و یکنواخت با دبی ۳۵ متر مکعب در ساعت در فشار ۶ بار را تأمین می‌کند.",
      "پکیج مجهز به شاسی چرخ‌دار کارگاهی صلب با قابلیت یدک‌کشی، موتور دیزل هواخنک ۱۵ اسب بخار با استارت الکتریکی و باتری صنعتی و شیر بای‌پس ایمنی (Relief Valve) قابل تنظیم است.",
    ],
    metaTitle: "پمپ دنده‌ای پرتابل ۴ اینچ دیزلی | تحویل فوری هزاره کالا",
    metaDescription:
      "پمپ دنده‌ای ۴ اینچ دیزلی پرتابل ساخت شرکت هزاره کالا جهت انتقال قیر، مازوت و سوخت‌های سنگین با دبی ۳۵ مترمکعب در ساعت و فشار ۶ بار.",
    isFeatured: true,
    isActive: false, // Draft mode per mandate
    specifications: [
      { standardFeature: "flowRate", value: "35", unit: "m³/h", isNumeric: true },
      { standardFeature: "maxPressure", value: "6", unit: "bar", isNumeric: true },
      { standardFeature: "power", value: "11", unit: "kW (15 HP)", isNumeric: true },
      { standardFeature: "speed", value: "750", unit: "RPM", isNumeric: true },
      { standardFeature: "casingMaterial", value: "چدن داکتیل مقاوم در برابر سایش", isNumeric: false },
      { standardFeature: "impellerMaterial", value: "دنده‌های جناغی و هلیکال فولاد آلیاژی سخت‌کاری‌شده سطحی", isNumeric: false },
      { standardFeature: "sealType", value: "پکینگ گرافیت تفلون نسوز مجهز به سیستم روانکاری گریس", isNumeric: false },
      { standardFeature: "maxTemp", value: "180", unit: "°C", isNumeric: true },
      { standardFeature: "custom", customLabel: "کد شناسایی و سفارش", value: "HKDA-DGP-4D-001", isNumeric: false },
      { standardFeature: "custom", customLabel: "وضعیت تأمین و تحویل", value: "موجود در انبار هزاره کالا (تحویل فوری)", isNumeric: false },
      { standardFeature: "custom", customLabel: "سایز ورودی و خروجی", value: "۴ اینچ (DN100) فلنجی", isNumeric: false },
      { standardFeature: "custom", customLabel: "ویسکوزیته مجاز سیال", value: "تا 50,000 cSt", isNumeric: false },
    ],
  },

  // ── 13. Self-Priming Trash Pump: 4-inch (In Stock) ──
  {
    title: "پمپ خودمکش ۴ اینچ لجن‌کش دیزلی پرتابل",
    slug: "self-priming-trash-pump-4-inch",
    category: "centrifugal",
    order: 130,
    shortDescription:
      "پمپ خودمکش ۴ اینچ دیزلی چرخ‌دار با دبی ۱۲۰ مترمکعب در ساعت، پروانه ضدگرفتگی چشم‌باز با قابلیت عبور جامدات تا ۵۰ میلی‌متر، موجود در انبار هزاره کالا.",
    fullDescriptionParagraphs: [
      "پمپ خودمکش لجن‌کش ۴ اینچ دیزلی هزاره کالا، راهکاری سریع و بی‌نیاز از پر کردن اولیه خط لوله (Self-Priming) جهت تخلیه آب‌های آلوده، گودال‌های حفاری عمرانی، سپتیک تانک‌ها و کانال‌های آب صنعتی است.",
      "مجهز به پروانه چشم‌باز از جنس چدن آلیاژی ضدسایش با توانایی عبور ذرات جامد تا قطر ۵۰ میلی‌متر و شاسی چرخ‌دار قابل حمل با موتور دیزل تک‌سیلندر پرقدرت ۲۴ اسب بخار.",
    ],
    metaTitle: "پمپ خودمکش ۴ اینچ لجن‌کش دیزلی | هزاره کالا",
    metaDescription:
      "پمپ خودمکش دیزلی ۴ اینچ با دبی ۱۲۰ مترمکعب بر ساعت، عبور ذرات ۵۰ میلی‌متر، شاسی پرتابل، موجود در انبار هزاره کالا.",
    isFeatured: false,
    isActive: false,
    specifications: [
      { standardFeature: "flowRate", value: "120", unit: "m³/h", isNumeric: true },
      { standardFeature: "head", value: "28", unit: "m", isNumeric: true },
      { standardFeature: "power", value: "18", unit: "kW (24 HP)", isNumeric: true },
      { standardFeature: "suctionDepth", value: "7.5", unit: "m", isNumeric: true },
      { standardFeature: "solidsHandling", value: "50", unit: "mm", isNumeric: true },
      { standardFeature: "casingMaterial", value: "چدن آلیاژی GG25 ضدسایش", isNumeric: false },
      { standardFeature: "sealType", value: "مکانیکال سیل کاربید سیلیسیم", isNumeric: false },
      { standardFeature: "custom", customLabel: "وضعیت تأمین و تحویل", value: "موجود در انبار هزاره کالا (تحویل فوری)", isNumeric: false },
    ],
  },

  // ── 14. Self-Priming Heavy Pump: 6-inch (In Stock) ──
  {
    title: "پمپ خودمکش ۶ اینچ دیزلی سنگین کارگاهی",
    slug: "self-priming-trash-pump-6-inch",
    category: "centrifugal",
    order: 140,
    shortDescription:
      "پمپ خودمکش ۶ اینچ دیزلی سنگین با دبی ۳۲۰ مترمکعب بر ساعت و هد ۳۵ متر، موتور دیزل موتورسازان، شاسی تقویت‌شده، موجود در انبار هزاره کالا.",
    fullDescriptionParagraphs: [
      "پمپ دیزلی ۶ اینچ خودمکش هزاره کالا طراحی‌شده برای عملیات سنگین آب‌اندازی، پروژه‌های انتقال آب شور و پساب کارخانجات پتروشیمی. مجهز به موتور دیزل موتورسازان تبریز با رادیاتور مداربسته و پروانه ضدگرفتگی با قابلیت عبور اجسام صلب تا ۷۶ میلی‌متر.",
      "دارای قابلیت مکش از عمق ۸ متری بدون نیاز به فوت‌ولو (Foot Valve) و کارکرد طولانی مدت در شرایط عملیاتی دشوار بیابانی و بنادر جنوب کشور.",
    ],
    metaTitle: "پمپ ۶ اینچ خودمکش دیزلی سنگین | هزاره کالا",
    metaDescription:
      "پمپ خودمکش دیزلی ۶ اینچ با دبی ۳۲۰ مترمکعب در ساعت، موتور موتورسازان، شاسی صلب و عبور جامدات ۷۶ میلی‌متر، موجود در انبار هزاره کالا.",
    isFeatured: true,
    isActive: false,
    specifications: [
      { standardFeature: "flowRate", value: "320", unit: "m³/h", isNumeric: true },
      { standardFeature: "head", value: "35", unit: "m", isNumeric: true },
      { standardFeature: "power", value: "45", unit: "kW", isNumeric: true },
      { standardFeature: "suctionDepth", value: "8", unit: "m", isNumeric: true },
      { standardFeature: "solidsHandling", value: "76", unit: "mm", isNumeric: true },
      { standardFeature: "casingMaterial", value: "چدن داکتیل GGG40", isNumeric: false },
      { standardFeature: "sealType", value: "مکانیکال سیل دابل کاربید تنگستن با روغن‌دان مستقل", isNumeric: false },
      { standardFeature: "custom", customLabel: "وضعیت تأمین و تحویل", value: "موجود در انبار هزاره کالا (تحویل فوری)", isNumeric: false },
    ],
  },

  // ── 15. Heavy Flood Pump: 8-inch ──
  {
    title: "پمپ دیزلی خودمکش ۸ اینچ مدیریت سیلاب و تخلیه گل و لای",
    slug: "self-priming-trash-pump-8-inch",
    category: "centrifugal",
    order: 150,
    shortDescription:
      "پمپ پرقدرت خودمکش ۸ اینچ دیزلی با دبی ۶۵۰ مترمکعب بر ساعت مجهز به سیستم وکیوم پرایمینگ کمکی جهت مدیریت بحران سیلاب و زهکشی بنادر.",
    fullDescriptionParagraphs: [
      "سامانه پمپاژ پرتابل ۸ اینچ هزاره کالا دانش اروند، غول‌پیکرترین سامانه خودمکش شرکت جهت مقابله با سیلاب، زهکشی اراضی صنعتی، لایروبی حوضچه‌های آرامش و تخلیه حوضچه‌های خشک بنادر و اسکله‌های کشتیرانی است.",
      "این ایستگاه پمپاژ متحرک مجهز به موتور دیزل پرقدرت ۷۰ کیلووات موتورسازان تبریز، پمپ وکیوم کمکی با ظرفیت مکش هوا ۱۰۰ CFM، و پروانه چشم‌باز با قابلیت انتقال ذرات جامد تا قطر ۱۰۰ میلی‌متر می‌باشد.",
    ],
    metaTitle: "پمپ خودمکش ۸ اینچ دیزلی سیلاب و گل‌ولای | هزاره کالا",
    metaDescription:
      "پمپ دیزلی خودمکش ۸ اینچ با دبی ۶۵۰ مترمکعب در ساعت، موتور موتورسازان، سیستم وکیوم پرایمینگ و گذردهی ذرات ۱۰۰ میلی‌متر ساخت هزاره کالا.",
    isFeatured: true,
    isActive: false,
    specifications: [
      { standardFeature: "flowRate", value: "650", unit: "m³/h", isNumeric: true },
      { standardFeature: "head", value: "32", unit: "m", isNumeric: true },
      { standardFeature: "power", value: "70", unit: "kW", isNumeric: true },
      { standardFeature: "suctionDepth", value: "8.5", unit: "m", isNumeric: true },
      { standardFeature: "solidsHandling", value: "100", unit: "mm", isNumeric: true },
      { standardFeature: "casingMaterial", value: "حلزونی چدن آلیاژی ضدسایش", isNumeric: false },
      { standardFeature: "impellerMaterial", value: "پروانه چشم‌باز ضدسایش با گذردهی بالا", isNumeric: false },
      { standardFeature: "sealType", value: "سیل مکانیکال کاربید تنگستن غوطه‌ور در روغن", isNumeric: false },
      { standardFeature: "custom", customLabel: "سیستم پرایمینگ کمکی", value: "پمپ وکیوم با ظرفیت 100 CFM", isNumeric: false },
      { standardFeature: "custom", customLabel: "ظرفیت باک سوخت", value: "80", unit: "L", isNumeric: true },
      { standardFeature: "custom", customLabel: "وضعیت تأمین و تحویل", value: "قابل سفارش / ساخت سفارشی", isNumeric: false },
    ],
  },

  // ── 16. Wet Blast Unit ──
  {
    title: "دستگاه وت‌بلاست و آماده‌سازی سطح پرتابل بدون غبار",
    slug: "portable-wet-blast-unit",
    category: "other",
    order: 160,
    shortDescription:
      "سامانه سندبلاست مرطوب (وت‌بلاست) بدون گرد و غبار جهت رسوب‌زدایی، زنگ‌زدایی و آماده‌سازی سطح خطوط لوله، مخازن و سازه‌های دریایی نفت و گاز.",
    fullDescriptionParagraphs: [
      "سامانه وت‌بلاست پرتابل هزاره کالا، راهکاری مدرن و بدون غبار برای عملیات آماده‌سازی سطح، رنگ‌زدایی، زنگ‌زدایی و رسوب‌زدایی خطوط لوله و مخازن است.",
      "با ترکیب کنترل‌شده آب و ذرات ساینده، میزان پراکندگی ذرات معلق در هوا تا ۹۵ درصد نسبت به سندبلاست خشک سنتی کاهش یافته و از خطرات تنفسی و آلودگی محیط زیست جلوگیری می‌کند.",
      "مجهز به مخزن فولادی تحت فشار با گواهی استاندارد، شیرهای پنوماتیک ضدسایش و شاسی چرخ‌دار کارگاهی با مانورپذیری بالا.",
    ],
    metaTitle: "دستگاه وت‌بلاست بدون غبار پرتابل | هزاره کالا",
    metaDescription:
      "دستگاه وت‌بلاست پرتابل بدون غبار ساخت شرکت هزاره کالا دانش اروند مناسب سندبلاست مرطوب، رنگ‌زدایی و آماده‌سازی سطح مخازن نفت و گاز.",
    isFeatured: true,
    isActive: false,
    specifications: [
      { standardFeature: "maxPressure", value: "12", unit: "bar", isNumeric: true },
      { standardFeature: "casingMaterial", value: "مخزن فولادی تحت فشار با پوشش محافظ اپوکسی ضدخوردگی", isNumeric: false },
      { standardFeature: "custom", customLabel: "سیستم پاشش", value: "ترکیب آب و ذرات ساینده بدون ایجاد گرد و غبار", isNumeric: false },
      { standardFeature: "custom", customLabel: "نوع شاسی", value: "شاسی چرخ‌دار کارگاهی قابل‌حمل", isNumeric: false },
      { standardFeature: "custom", customLabel: "استاندارد آماده‌سازی سطح", value: "دستیابی به استاندارد Sa 2.5 و Sa 3", isNumeric: false },
      { standardFeature: "custom", customLabel: "وضعیت تأمین و تحویل", value: "قابل سفارش / ساخت سفارشی", isNumeric: false },
    ],
  },
];
