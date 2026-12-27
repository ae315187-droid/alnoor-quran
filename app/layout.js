export const metadata = {
  title: "مدرسة النور لتحفيظ القرآن الكريم بالجارحي",
  description: "منصة الحفظ والمراجعة والتسميع والمسابقات",
};

export default function RootLayout({ children }) {
  return (
    <html lang="ar" dir="rtl">
      <body style={{ margin: 0 }}>{children}</body>
    </html>
  );
}
