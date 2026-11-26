# Sonamonir School — Native Android APK Build Guide

এই ফোল্ডারে (`android-app/`) **Sonamonir School** অ্যাপের সম্পূর্ণ নেটিভ Android Studio (Kotlin + Google Mobile Ads SDK) প্রোজেক্ট দেওয়া আছে।

## আপনার AdMob IDs (ইতোমধ্যে যুক্ত করা আছে)
- **Banner ID:** `ca-app-pub-6763360098013991/5029074088`
- **Interstitial ID:** `ca-app-pub-6763360098013991/2845763871`

## APK তৈরি করার ৪টি সহজ ধাপ

1. **AdMob App ID বসান (খুব গুরুত্বপূর্ণ):**
   `android-app/app/src/main/AndroidManifest.xml` ফাইলটি খুলে `ca-app-pub-6763360098013991~0000000000` এর জায়গায় আপনার AdMob ড্যাশবোর্ডের **App ID** (যেটিতে `~` চিহ্ন থাকে) বসান।
2. **অ্যাপের বিল্ড তৈরি করুন:**
   রুট ফোল্ডারে টার্মিনালে চালান:
   ```bash
   npm install
   npm run build
   ```
3. **বিল্ড ফাইল কপি করুন:**
   `dist/` ফোল্ডারের সব ফাইল কপি করে `android-app/app/src/main/assets/` ফোল্ডারের ভেতর রাখুন (যেন `android-app/app/src/main/assets/index.html` থাকে)।
4. **Android Studio দিয়ে APK বানান:**
   Android Studio-তে `android-app/` ফোল্ডারটি ওপেন করুন, Gradle Sync শেষ হলে মেনু থেকে **Build > Build Bundle(s) / APK(s) > Build APK(s)** ক্লিক করলেই `.apk` তৈরি হয়ে যাবে।
