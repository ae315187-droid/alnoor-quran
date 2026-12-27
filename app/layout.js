export const metadata = {
  title: "مدرسة النور لتحفيظ القرآن الكريم بالجارحي",
  description: "خيركم من تعلم القرآن وعلمه",
};

export default function RootLayout({ children }) {
  return (
    <html lang="ar" dir="rtl">
      <body style={{ margin: 0 }}>{children}</body>
    </html>
  );
}
