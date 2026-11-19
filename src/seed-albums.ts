import path from 'path'
import fs from 'fs'
import dotenv from 'dotenv'
import { fileURLToPath } from 'url'

const __filename = fileURLToPath(import.meta.url)
const __dirname = path.dirname(__filename)

// Load environment variables before importing payload config
const envPaths = [
  path.resolve(process.cwd(), '.env.production'),
  path.resolve(process.cwd(), '.env.local'),
  path.resolve(process.cwd(), '.env'),
  path.resolve(__dirname, '../.env.production'),
  path.resolve(__dirname, '../.env.local'),
  path.resolve(__dirname, '../.env'),
]

for (const envPath of envPaths) {
  if (fs.existsSync(envPath)) {
    dotenv.config({ path: envPath })
  }
}

if (!process.env.PAYLOAD_SECRET) {
  process.env.PAYLOAD_SECRET = 'This7Is7Hezareh7'
}
if (!process.env.DATABASE_URL) {
  process.env.DATABASE_URL = 'mongodb://127.0.0.1:27017/hezarekala'
}

interface PhotoSeedDef {
  fileName: string
  caption: string
  alt: string
  order: number
}

const ALBUM_PHOTOS: PhotoSeedDef[] = [
  {
    fileName: 'tv-interview-01.jpg',
    caption: 'مصاحبه اختصاصی خبرنگار صدا و سیما با مدیریت عامل شرکت پیرامون جهش تولید و بومی‌سازی پمپ‌های صنعتی',
    alt: 'مصاحبه اختصاصی صدا و سیما با مدیرعامل شرکت هزاره کالا دانش اروند',
    order: 1,
  },
  {
    fileName: 'tv-interview-02.jpg',
    caption: 'تشریح زنجیره تأمین، تکنولوژی‌های نوین ساخت و چشم‌انداز توسعه بازارهای منطقه‌ای نفت و گاز',
    alt: 'تشریح دستاوردهای فنی ساخت پمپ در مصاحبه تلویزیونی هزاره کالا',
    order: 2,
  },
  {
    fileName: 'tv-interview-08.jpg',
    caption: 'تصویربرداری تیم مستندسازی صدا و سیما از سالن مونتاژ و ماشین‌کاری دقیق CNC',
    alt: 'تصویربرداری صدا و سیما از سالن مونتاژ و ماشین‌کاری هزاره کالا',
    order: 3,
  },
  {
    fileName: 'tv-interview-09.jpg',
    caption: 'بررسی مشخصات فنی پمپ‌های سانتریفیوژ و خودمکِش در حضور گروه فیلم‌برداری رسانه ملی',
    alt: 'بررسی مشخصات فنی پمپ‌های سانتریفیوژ در حضور دوربین صدا و سیما',
    order: 4,
  },
  {
    fileName: 'tv-interview-10.jpg',
    caption: 'مصاحبه با مهندسان ارشد و متخصصان واحد تحقیق و توسعه (R&D) در کارگاه تولید',
    alt: 'گفتگو با مهندسان واحد تحقیق و توسعه هزاره کالا',
    order: 5,
  },
  {
    fileName: 'tv-interview-11.jpg',
    caption: 'پوشش تصویری فرآیند تست هیدرواستاتیک و کنترل کیفیت قطعات ریخته‌گری',
    alt: 'پوشش تست هیدرواستاتیک پمپ در کارخانه هزاره کالا',
    order: 6,
  },
  {
    fileName: 'tv-interview-12.jpg',
    caption: 'کارشناسان تولید در حال تراشکاری و بالانس دینامیکی پروانه پمپ‌های سنگین',
    alt: 'تراشکاری و بالانس دینامیکی قطعات پمپ صنعتی',
    order: 7,
  },
  {
    fileName: 'tv-interview-13.jpg',
    caption: 'تصویربرداری از خطوط آماده‌سازی سطح، وت‌بلاست و رنگ‌آمیزی صنعتی',
    alt: 'خطوط آماده‌سازی سطح و وت‌بلاست در کارخانه هزاره کالا',
    order: 8,
  },
  {
    fileName: 'tv-interview-14.jpg',
    caption: 'گفتگو با پرسنل فنی پیرامون اشتغال‌زایی بومی و ظرفیت‌های صنعتی منطقه آزاد اروند',
    alt: 'گفتگوی تلویزیونی پیرامون اشتغال‌زایی در منطقه آزاد اروند',
    order: 9,
  },
  {
    fileName: 'tv-interview-15.jpg',
    caption: 'نمایی از خط تولید و تجهیزات آماده تحویل به پروژه‌های پالایشگاهی و پتروشیمی',
    alt: 'تجهیزات و پمپ‌های آماده تحویل در انبار هزاره کالا',
    order: 10,
  },
  {
    fileName: 'tv-interview-16.jpg',
    caption: 'عکس یادگاری گروه تولید صدا و سیما با پرسنل و مهندسان شرکت هزاره کالا دانش اروند',
    alt: 'عکس یادگاری گروه صدا و سیما با تیم مهندسی شرکت هزاره کالا',
    order: 11,
  },
]

async function seedAlbums() {
  console.log('🚀 آغاز سیدینگ آلبوم رویدادها در Payload CMS...')

  const { getPayload } = await import('payload')
  const configModule = await import('./payload.config')
  const config = configModule.default

  const payload = await getPayload({ config })
  const cmsPublicMedia = path.resolve(process.cwd(), 'public/media')

  if (!fs.existsSync(cmsPublicMedia)) {
    fs.mkdirSync(cmsPublicMedia, { recursive: true })
  }

  const uploadedPhotoDocs: { image: string; caption: string; order: number }[] = []
  let coverImageId: string | null = null

  for (const photo of ALBUM_PHOTOS) {
    const candidatePaths = [
      path.join(process.cwd(), 'media-seed/events', photo.fileName),
      path.join(process.cwd(), 'media-seed', photo.fileName),
      path.join(cmsPublicMedia, photo.fileName),
      path.join(process.cwd(), '../hezarekala-frontend/public/images/events/tv-interview-2026', photo.fileName),
    ]

    let fileBuffer: Buffer | null = null
    for (const p of candidatePaths) {
      if (fs.existsSync(p)) {
        fileBuffer = fs.readFileSync(p)
        break
      }
    }

    if (!fileBuffer) {
      console.warn(`⚠️ فایل عکس یافت نشد: ${photo.fileName}`)
      continue
    }

    // Check if media doc already exists
    let mediaDocId: string | null = null
    const existingMedia = await payload.find({
      collection: 'media',
      where: {
        or: [
          { filename: { equals: photo.fileName } },
          { alt: { equals: photo.alt } },
        ],
      },
      limit: 1,
    })

    if (existingMedia.docs.length > 0) {
      mediaDocId = existingMedia.docs[0].id as string
      console.log(`✓ عکس موجود است: ${photo.fileName} (ID: ${mediaDocId})`)
    } else {
      console.log(`در حال ایجاد مدیا: ${photo.fileName}...`)
      const createdMedia = await payload.create({
        collection: 'media',
        data: {
          alt: photo.alt,
        },
        file: {
          data: fileBuffer,
          mimetype: 'image/jpeg',
          name: photo.fileName,
          size: fileBuffer.length,
        },
      })
      mediaDocId = createdMedia.id as string
      console.log(`✓ مدیا ایجاد شد: ${photo.fileName} (ID: ${mediaDocId})`)
    }

    if (!coverImageId) {
      coverImageId = mediaDocId
    }

    uploadedPhotoDocs.push({
      image: mediaDocId,
      caption: photo.caption,
      order: photo.order,
    })
  }

  if (uploadedPhotoDocs.length === 0 || !coverImageId) {
    console.error('❌ هیچ تصویری برای ثبت آلبوم بارگذاری نشد.')
    process.exit(1)
  }

  const albumSlug = 'national-tv-interview'
  const albumPayload = {
    title: 'گزارش اختصاصی صدا و سیما از دستاوردها و خطوط تولید شرکت هزاره کالا دانش اروند',
    slug: albumSlug,
    eventDate: '2026-11-19T00:00:00.000Z',
    category: 'media-coverage',
    coverImage: coverImageId,
    summary:
      'بازدید و پوشش ویژه خبری رسانه ملی از توانمندی‌های بومی‌سازی پمپ‌های صنعتی بزرگ، فرآیند ساخت و مونتاژ استاندارد API 610 و مصاحبه با مدیریت و تیم مهندسی در کارخانه آبادان.',
    description:
      'تیم مستندسازی و خبرنگاران صدا و سیما با حضور در کارخانه شرکت هزاره کالا دانش اروند واقع در شهرک صنعتی آبادان (منطقه آزاد اروند)، گزارش ویژه‌ای از دستاوردهای نوین این مجموعه در زمینه خودکفایی و طراحی پمپ‌های صنعتی بزرگ، دیزل‌ژنراتورها و تجهیزات فرآیندی صنایع نفت، گاز و پتروشیمی تهیه نمودند. در این برنامه، مدیریت عامل و کادر فنی شرکت به تشریح مراحل مهندسی معکوس دقیق، ریخته‌گری آلیاژی، ماشین‌کاری قطعات حساس و تست‌های کارگاهی مطابق استانداردهای بین‌المللی پرداختند.',
    videoUrl: '/media/tv-interview-video-03.mp4',
    videos: [
      {
        title: 'بخش دوم: تصویربرداری صدا و سیما از سالن مونتاژ و ماشین‌کاری CNC',
        videoUrl: '/media/tv-interview-video-04.mp4',
        poster: coverImageId,
      },
      {
        title: 'بخش سوم: مصاحبه با مهندسان پیرامون کنترل کیفیت و تست کارگاهی',
        videoUrl: '/media/tv-interview-video-05.mp4',
        poster: coverImageId,
      },
      {
        title: 'بخش چهارم: نمایی از خط تولید و انبار پمپ‌های آماده تحویل',
        videoUrl: '/media/tv-interview-video-07.mp4',
        poster: coverImageId,
      },
    ],
    photos: uploadedPhotoDocs,
    isFeaturedOnHome: true,
    order: 10,
    isActive: true,
  }

  const existingAlbum = await payload.find({
    collection: 'albums' as any,
    where: {
      slug: { equals: albumSlug },
    },
    limit: 1,
  })

  if (existingAlbum.docs.length > 0) {
    console.log(`در حال بروزرسانی آلبوم موجود [${albumSlug}]...`)
    await payload.update({
      collection: 'albums' as any,
      id: existingAlbum.docs[0].id,
      data: albumPayload as any,
    })
    console.log(`✅ آلبوم با شناسه ${existingAlbum.docs[0].id} با موفقیت بروزرسانی شد.`)
  } else {
    console.log(`در حال ایجاد آلبوم جدید [${albumSlug}]...`)
    const created = await payload.create({
      collection: 'albums' as any,
      data: albumPayload as any,
    })
    console.log(`✅ آلبوم جدید با شناسه ${created.id} با موفقیت ثبت شد.`)
  }

  console.log('\n🎉 عملیات سیدینگ آلبوم رویداد تلویزیونی با موفقیت به پایان رسید!')
  process.exit(0)
}

seedAlbums().catch((error) => {
  console.error('❌ خطا در اجرای seedAlbums:', error)
  process.exit(1)
})
