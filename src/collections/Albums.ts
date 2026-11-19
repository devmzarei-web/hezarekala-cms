import type { CollectionConfig } from 'payload'

export const Albums: CollectionConfig = {
  slug: 'albums',
  labels: {
    singular: 'آلبوم رویداد',
    plural: 'آلبوم‌های تصاویر و رویدادها',
  },
  admin: {
    useAsTitle: 'title',
    defaultColumns: ['title', 'category', 'eventDate', 'isFeaturedOnHome', 'isActive', 'order'],
    group: 'محتوا و رسانه',
  },
  access: {
    read: () => true,
  },
  fields: [
    {
      name: 'title',
      type: 'text',
      required: true,
      label: 'عنوان آلبوم / رویداد',
    },
    {
      name: 'slug',
      type: 'text',
      required: true,
      unique: true,
      index: true,
      label: 'شناسه یکتا (Slug انگلیسی جهت آدرس‌دهی)',
    },
    {
      name: 'eventDate',
      type: 'date',
      required: true,
      label: 'تاریخ برگزاری رویداد',
      admin: {
        date: {
          pickerAppearance: 'dayOnly',
        },
      },
    },
    {
      name: 'category',
      type: 'select',
      required: true,
      defaultValue: 'media-coverage',
      label: 'دسته‌بندی موضوعی',
      options: [
        { label: 'پوشش رسانه‌ای و خبری', value: 'media-coverage' },
        { label: 'کارگاه و خط تولید', value: 'workshop' },
        { label: 'نمایشگاه‌ها و رویدادهای صنعتی', value: 'exhibition' },
        { label: 'افتخارات، بازدیدها و دستاوردها', value: 'milestone' },
        { label: 'سایر رویدادها', value: 'other' },
      ],
    },
    {
      name: 'coverImage',
      type: 'upload',
      relationTo: 'media',
      required: true,
      label: 'تصویر شاخص / کاور آلبوم',
    },
    {
      name: 'summary',
      type: 'textarea',
      required: true,
      label: 'خلاصه کوتاه رویداد (نمایش در کارت‌ها و کپسول صفحه اصلی)',
    },
    {
      name: 'description',
      type: 'textarea',
      label: 'شرح کامل و گزارش تفصیلی رویداد',
    },
    {
      name: 'videoUrl',
      type: 'text',
      label: 'آدرس ویدیو اصلی یا کد امبد (آپارات / لینک مستقیم mp4 / یوتیوب)',
    },
    {
      name: 'videoPoster',
      type: 'upload',
      relationTo: 'media',
      label: 'تصویر کاور اختصاصی ویدیو اصلی (اختیاری - در صورت خالی بودن از کاور آلبوم استفاده می‌شود)',
    },
    {
      name: 'videos',
      type: 'array',
      label: 'ویدیوهای بیشتر رویداد (پشتیبانی از چند ویدیو همزمان)',
      fields: [
        {
          name: 'title',
          type: 'text',
          label: 'عنوان و موضوع ویدیو',
        },
        {
          name: 'videoUrl',
          type: 'text',
          required: true,
          label: 'آدرس فایل ویدیو یا لینک مستقیم mp4 / آپارات',
        },
        {
          name: 'poster',
          type: 'upload',
          relationTo: 'media',
          label: 'تصویر کاور اختصاصی این ویدیو (اختیاری)',
        },
      ],
    },
    {
      name: 'photos',
      type: 'array',
      required: true,
      label: 'تصاویر آلبوم',
      minRows: 1,
      fields: [
        {
          name: 'image',
          type: 'upload',
          relationTo: 'media',
          required: true,
          label: 'تصویر',
        },
        {
          name: 'caption',
          type: 'text',
          label: 'توضیح / کپشن فارسی تصویر',
        },
        {
          name: 'order',
          type: 'number',
          label: 'ترتیب نمایش در آلبوم',
          defaultValue: 0,
        },
      ],
    },
    {
      name: 'isFeaturedOnHome',
      type: 'checkbox',
      label: 'نمایش ویژه در کپسول رویدادهای بالای صفحه اصلی (Hero)',
      defaultValue: false,
    },
    {
      name: 'order',
      type: 'number',
      label: 'ترتیب اولویت نمایش آلبوم‌ها',
      defaultValue: 0,
    },
    {
      name: 'isActive',
      type: 'checkbox',
      label: 'فعال / نمایش عمومی در سایت',
      defaultValue: true,
    },
  ],
}
