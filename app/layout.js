// Next.js-এর metadata অবজেক্ট ব্যবহার করে ফেভিকন যোগ করুন

import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { Inter } from 'next/font/google';

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

// ফেভিকন এবং ট্যাবের শিরোনাম নিশ্চিত করতে প্রয়োজনীয় মেটাডেটা যোগ করা হয়েছে।
export const metadata = {
  title: 'Alamin', // আপনার ট্যাবের টাইটেল
  description: 'Projects and services by Amer.',
  // ফেভিকন সেট করার জন্য সঠিক Metadata
  icons: {
    icon: '/favicon.png', // নিশ্চিত করুন যে আপনার favicon.png public ফোল্ডারে আছে।
    shortcut: '/favicon.png',
    apple: '/apple-icon.png', // যদি আপনি iOS-এর জন্য একটি কাস্টম আইকন ব্যবহার করতে চান
  },
};

// `display: swap` প্রপার্টিটি এখানে ব্যবহার করা হয়েছে।
const inter = Inter({ subsets: ['latin'], display: 'swap' }); 

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={inter.className}>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
