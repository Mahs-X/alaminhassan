'use client'; // ⬅️ এই ফাইলটিকে ক্লায়েন্ট কম্পোনেন্ট করুন

import dynamic from 'next/dynamic';
import React from 'react';

// আপনার সব কম্পোনেন্টগুলির Dynamic Import লজিক এখানে নিয়ে আসুন:
const LazyAbout = dynamic(() => import("./about"), { 
    ssr: false, // এখন ssr: false এখানে অনুমোদিত কারণ এটি একটি ক্লায়েন্ট কম্পোনেন্টের ভেতরে আছে
    loading: () => <div className="h-40 my-10 bg-gray-100 dark:bg-gray-800 animate-pulse">About সেকশন লোড হচ্ছে...</div>
});

const LazyChose = dynamic(() => import("./chose"), { 
    ssr: false, // এখন ssr: false এখানে অনুমোদিত কারণ এটি একটি ক্লায়েন্ট কম্পোনেন্টের ভেতরে আছে
    loading: () => <div className="h-40 my-10 bg-gray-100 dark:bg-gray-800 animate-pulse">About সেকশন লোড হচ্ছে...</div>
});

const LazySkills = dynamic(() => import("./akill"), { 
    ssr: false,
    loading: () => <div className="h-40 my-10 bg-gray-100 dark:bg-gray-800 animate-pulse">দক্ষতা সেকশন লোড হচ্ছে...</div>
});

const LazyProjects = dynamic(() => import("./project"), { ssr: false });
const LazyContact = dynamic(() => import("./contact"), { ssr: false });


// সব Lazy কম্পোনেন্টগুলিকে রেন্ডার করার জন্য একটি কম্পোনেন্ট তৈরি করুন
const LazySectionWrapper = () => {
    return (
        <>
            <LazyAbout />
            <LazyChose />
            <LazySkills />
            <LazyProjects />
            <LazyContact />
        </>
    );
};

export default LazySectionWrapper;