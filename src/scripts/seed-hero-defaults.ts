import path from 'path';
import dotenv from 'dotenv';

dotenv.config({ path: path.resolve(process.cwd(), '.env.production') });
dotenv.config({ path: path.resolve(process.cwd(), '.env.local') });
dotenv.config({ path: path.resolve(process.cwd(), '.env') });

export async function seedHeroDefaults() {
  console.log('==================================================');
  console.log('🚀 شروع به‌روزرسانی اطلاعات پیش‌فرض اسلایدهای Hero صفحه خانه');
  console.log('==================================================');

  const { getPayload } = await import('payload');
  const configModule = await import('../payload.config');
  const config = configModule.default;
  const payload = await getPayload({ config });

  // ۱. یافتن صفحه home
  const existingPage = await payload.find({
    collection: 'pages',
    where: { slug: { equals: 'home' } },
    limit: 1,
    depth: 0,
  });

  if (!existingPage || existingPage.docs.length === 0) {
    console.log('⚠️ صفحه با اسلاگ home یافت نشد.');
    return;
  }

  const homeDoc = existingPage.docs[0];
  const existingSlides = (homeDoc.heroSlides as any[]) || [];

  console.log('تعداد اسلایدهای موجود:', existingSlides.length);

  const forceOverwrite = process.argv.includes('--force');

  const defaultCopies = [
    {
      title: 'پمپ‌های خودمکش دیزلی و پکیج‌های پرتابل صنعتی',
      badge: 'ساخت ایران • استانداردهای API 610 و ISO 5199',
      titleLine1: 'طراحی و ساخت تخصصی',
      titleHighlight: 'پمپ‌های خودمکش دیزلی و پکیج‌های پرتابل صنعتی',
      titleLine3: 'دبی تا ۶۰۰ مترمکعب بر ساعت و سامانه وت‌بلاست بدون غبار',
      description:
        'تولید پمپ‌های خودمکش تمام‌اتوماتیک ۴ تا ۸ اینچ، دیزل‌پمپ دنده‌ای پرتابل سایلنت و دستگاه‌های وت‌بلاست صنعتی؛ طراحی‌شده برای پالایشگاه‌ها، پتروشیمی‌ها و عملیات اضطراری.',
      primaryCtaText: 'مشاهده کاتالوگ محصولات',
      primaryCtaLink: '/products',
      secondaryCtaText: 'استعلام قیمت و مشاوره',
      secondaryCtaLink: '/contact',
    },
    {
      title: 'دیزل‌ژنراتور و ژنراتور گازسوز موتورسازان تبریز',
      badge: 'عرضه رسمی با تابلو اتوماتیک • تحویل فوری از انبار',
      titleLine1: 'دیزل‌ژنراتور و ژنراتور گازسوز',
      titleHighlight: 'موتورسازان تبریز ۴۵ تا ۱۵۰ کاوا',
      titleLine3: 'گارانتی رسمی و راه‌اندازی رایگان در آبادان و خرمشهر',
      description:
        'عرضه مستقیم انواع دیزل‌ژنراتورهای ۴ و ۶ سیلندر و ژنراتور گازسوز ۵۵ کاوا موتورسازان با کانوپی سایلنت، تابلو برق اتوماتیک، قیمت شفاف با ارزش افزوده و خدمات پس از فروش رسمی.',
      primaryCtaText: 'لیست قیمت ژنراتورها',
      primaryCtaLink: '/products?category=generators',
      secondaryCtaText: 'درخواست پیش‌فاکتور',
      secondaryCtaLink: '/contact',
    },
    {
      title: 'ماشین‌کاری فوق‌سنگین CNC و گزارش ویژه صدا و سیما',
      badge: 'کارخانه مجهز منطقه آزاد اروند • پوشش ویژه صدا و سیما',
      titleLine1: 'ماشین‌کاری فوق‌سنگین CNC و مبدل‌شاپ',
      titleHighlight: 'بومی‌سازی تجهیزات استراتژیک نفت، گاز و پتروشیمی',
      titleLine3: 'تراشکاری تا ۲۰ تن، تست هیدرواستاتیک و مهندسی معکوس',
      description:
        'از تراشکاری سنگین قطعات تا ۶ متر و ساخت و ریتوب مبدل‌های پوسته و لوله تا ایستگاه تست هیدرولیک؛ گزارش اختصاصی رسانه ملی از خطوط تولید کارخانه آبادان را ببینید.',
      primaryCtaText: 'مشاهده گزارش و گالری',
      primaryCtaLink: '/gallery?album=national-tv-interview',
      secondaryCtaText: 'توانمندی‌های کارخانه',
      secondaryCtaLink: '/capabilities',
    },
  ];

  // به‌روزرسانی فیلدهای متن اسلایدها بدون حذف تصویر یا ویدیوی قبلی
  const updatedSlides = existingSlides.map((slide, idx) => {
    const copy = defaultCopies[idx] || defaultCopies[0];
    return {
      ...slide,
      title: forceOverwrite ? copy.title : slide.title || copy.title,
      badge: forceOverwrite ? copy.badge : slide.badge || copy.badge,
      titleLine1: forceOverwrite ? copy.titleLine1 : slide.titleLine1 || copy.titleLine1,
      titleHighlight: forceOverwrite ? copy.titleHighlight : slide.titleHighlight || copy.titleHighlight,
      titleLine3: forceOverwrite ? copy.titleLine3 : slide.titleLine3 || copy.titleLine3,
      description: forceOverwrite ? copy.description : slide.description || copy.description,
      primaryCtaText: forceOverwrite ? copy.primaryCtaText : slide.primaryCtaText || copy.primaryCtaText,
      primaryCtaLink: forceOverwrite ? copy.primaryCtaLink : slide.primaryCtaLink || copy.primaryCtaLink,
      secondaryCtaText: forceOverwrite ? copy.secondaryCtaText : slide.secondaryCtaText || copy.secondaryCtaText,
      secondaryCtaLink: forceOverwrite ? copy.secondaryCtaLink : slide.secondaryCtaLink || copy.secondaryCtaLink,
    };
  });

  // فیلدهای پیش‌فرض برای ویدیوی تکی در صورت فعال شدن
  const defaultVideoContent = {
    badge: 'تولید ملی با دانش مهندسی و نوآوری صنعتی',
    titleLine1: 'طراحی، ساخت و مهندسی معکوس',
    titleHighlight: 'تجهیزات استراتژیک صنایع نفت، گاز و پتروشیمی',
    titleLine3: 'در کارخانه مجهز آبادان - منطقه آزاد اروند',
    description:
      'شرکت هزاره کالا دانش اروند؛ پیشرو در تولید پمپ‌های صنعتی بزرگ، ماشین‌کاری قطعات سنگین تا ۲۰ تن، ساخت مبدل‌های حرارتی و بسته‌بندی دیزل‌ژنراتورهای موتورسازان.',
    primaryCtaText: 'مشاهده توانمندی‌ها',
    primaryCtaLink: '/capabilities',
    secondaryCtaText: 'درخواست مشاوره و استعلام',
    secondaryCtaLink: '/contact',
  };

  await payload.update({
    collection: 'pages',
    id: homeDoc.id,
    data: {
      heroSlides: updatedSlides,
      heroVideoContent: (homeDoc as any).heroVideoContent || defaultVideoContent,
    },
  });

  console.log('✅ اسلایدهای Hero صفحه خانه با موفقیت به‌روزرسانی شدند.');
}

if (process.argv[1] && process.argv[1].replace(/\\/g, '/').includes('seed-hero-defaults.ts')) {
  seedHeroDefaults()
    .then(() => process.exit(0))
    .catch((err) => {
      console.error('❌ خطا در به‌روزرسانی اسلایدهای Hero:', err);
      process.exit(1);
    });
}
