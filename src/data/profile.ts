/**
 * بيانات الملف الشخصي للمطور ووسائل التواصل (GitHub والبريد الإلكتروني فقط)
 */

export interface SocialLink {
  id: 'github' | 'email';
  label: string;
  href: string;
  external?: boolean;
}

export const DEVELOPER_PROFILE = {
  name: 'السيد صالح',
  roleTitle: 'مطور برمجيات',
  bio: 'مطور برمجيات أبني تطبيقات ويب عصرية وأدوات ذكية بتجربة مستخدم سلسة.',
  availabilityText: 'متاح للتعاون',
  email: 'alsydsalhalsydsalh53@gmail.com',
  socialLinks: [
    {
      id: 'github',
      label: 'GitHub',
      href: 'https://github.com/alsdv',
      external: true,
    },
    {
      id: 'email',
      label: 'البريد الإلكتروني',
      href: 'mailto:alsydsalhalsydsalh53@gmail.com',
      external: false,
    },
  ] satisfies SocialLink[],
};
