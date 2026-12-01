# Buku Resep
 
Aplikasi buku resep makanan berbasis **Expo (React Native)** dengan **Firebase** sebagai backend. Pengguna bisa menelusuri resep, memfilter berdasarkan kategori dan bahan, mencoret langkah memasak yang sudah dilakukan, serta menyimpan resep sebagai favorit atau bookmark.
 
## Fitur
 
- **Daftar resep** dengan pencarian nama dan filter kategori (Sarapan, Makan Siang, Makan Malam, Dessert)
- **Filter bahan**: masukkan bahan yang kamu punya, resep diurutkan dari yang paling banyak cocok (pencocokan sebagian, misalnya `ayam` cocok dengan "Dada ayam")
- **Detail resep**: info waktu, porsi, tingkat kesulitan, daftar bahan, dan langkah-langkah
- **Checklist bahan dan langkah**: bisa dicoret, ada bar progres, progres tersimpan per akun di Firestore
- **Favorit** (ikon hati) dan **Simpan/bookmark** (ikon penanda), masing-masing punya tab sendiri
- **Autentikasi** email dan password (Firebase Auth) dengan pesan error berbahasa Indonesia
- **Cari tempat belanja terdekat**: tombol yang membuka Google Maps (tanpa API key), otomatis tersembunyi saat semua bahan sudah dicentang
- **Cache offline** untuk daftar dan detail resep
- **Dark mode** otomatis mengikuti tema perangkat
- **Skeleton loading**, empty state, dan pesan error yang jelas
## Teknologi
 
| Kebutuhan | Pilihan |
|---|---|
| Framework | Expo (SDK terbaru) + TypeScript |
| Navigasi | Expo Router (file-based) |
| Backend | Firebase Auth + Cloud Firestore |
| Data fetching dan cache | TanStack Query + persist ke AsyncStorage |
| Penyimpanan lokal | `@react-native-async-storage/async-storage` |
| Ikon | `@expo/vector-icons` (Ionicons) |
 
## Prasyarat
 
- Node.js (versi LTS)
- Aplikasi **Expo Go** di HP, atau emulator Android/iOS
- Akun Firebase
## Instalasi
 
```bash
git clone <url-repo-kamu>
cd resep-app
npm install
```
 
## Konfigurasi Firebase
 
1. Buka [Firebase Console](https://console.firebase.google.com) dan buat project baru.
2. Di **Project settings → Your apps**, tambahkan aplikasi **Web (`</>`)** lalu salin objek `firebaseConfig`.
3. **Build → Authentication → Get started**, aktifkan provider **Email/Password**.
4. **Build → Firestore Database → Create database**, pilih lokasi terdekat (misalnya `asia-southeast2` Jakarta).
5. Pasang **Security Rules** (lihat bagian di bawah).
6. Masukkan data resep ke koleksi `recipes` (lihat bagian *Menambah resep*).
### Environment variable
 
Buat file `.env` di root project (sudah masuk `.gitignore`, jangan di-commit):
 
```
EXPO_PUBLIC_FIREBASE_API_KEY=xxxx
EXPO_PUBLIC_FIREBASE_AUTH_DOMAIN=xxxx.firebaseapp.com
EXPO_PUBLIC_FIREBASE_PROJECT_ID=xxxx
EXPO_PUBLIC_FIREBASE_STORAGE_BUCKET=xxxx.appspot.com
EXPO_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=xxxx
EXPO_PUBLIC_FIREBASE_APP_ID=xxxx
```
 
Awalan `EXPO_PUBLIC_` wajib agar nilainya terbaca di aplikasi. Setelah mengubah `.env`, restart dengan `npx expo start -c`.
 
### Konfigurasi TypeScript
 
`tsconfig.json` perlu alias berikut agar import `@/...` dan tipe Firebase untuk React Native terbaca:
 
```json
{
  "extends": "expo/tsconfig.base",
  "compilerOptions": {
    "strict": true,
    "paths": {
      "@/*": ["./src/*"],
      "@/assets/*": ["./assets/*"],
      "@firebase/auth": ["./node_modules/@firebase/auth/dist/index.rn.d.ts"]
    }
  }
}
```
 
Di `app.json`, pastikan ada pengaturan berikut di dalam objek `expo`:
 
```json
"userInterfaceStyle": "automatic",
"web": { "output": "single" }
```
 
`userInterfaceStyle` agar dark mode terbaca, dan `output: "single"` menghindari peringatan hydration di web.
 
## Menjalankan
 
```bash
npx expo start        # jalankan dev server, scan QR dengan Expo Go
npx expo start -c     # jalankan dengan cache bersih
```
 
Dari terminal Expo: tekan `a` (Android), `i` (iOS), atau `w` (web).
 
## Struktur folder
 
Template Expo terbaru memakai `src/app/` sebagai folder route, dan alias `@/` mengarah ke `src/`.
 
```
src/
├── app/
│   ├── _layout.tsx              # provider (query cache, auth, user data) + tema navigasi
│   ├── (tabs)/
│   │   ├── _layout.tsx          # tab bar
│   │   ├── index.tsx            # daftar resep, pencarian, filter
│   │   ├── favorites.tsx
│   │   ├── bookmarks.tsx
│   │   └── profile.tsx          # login / daftar / keluar
│   └── recipe/
│       └── [id].tsx             # detail resep + checklist
├── components/
│   ├── CategoryChips.tsx
│   ├── IngredientFilter.tsx
│   ├── NearbyStores.tsx
│   ├── RecipeActions.tsx        # tombol hati dan bookmark
│   ├── RecipeCard.tsx
│   ├── SavedList.tsx            # dipakai tab Favorit dan Simpan
│   ├── Skeleton.tsx
│   └── StateMessage.tsx         # empty state dan error state
├── constants/categories.ts
├── data/seedRecipes.ts          # contoh data resep (arsip, tidak diimpor aplikasi)
├── hooks/
│   ├── useAuth.tsx              # status login
│   ├── useProgress.ts           # centang bahan dan langkah
│   ├── useRecipes.ts            # query daftar dan detail resep
│   └── useUserData.tsx          # favorit dan bookmark
├── services/
│   ├── firebase.ts              # inisialisasi Firebase
│   └── recipes.ts               # baca resep dari Firestore
├── theme/index.ts               # warna terang/gelap, spacing, radius
├── types/recipe.ts
└── utils/
    ├── authError.ts             # terjemahan pesan error Firebase Auth
    ├── maps.ts                  # buka Google Maps
    └── promptLogin.ts           # ajakan login (web dan native)
```
 
## Model data Firestore
 
```
recipes/{recipeId}
  title, description, emoji
  category: "breakfast" | "lunch" | "dinner" | "dessert"
  cookTime (menit), servings, difficulty: "easy" | "medium" | "hard"
  ingredients: [{ name, qty, unit }]
  ingredientKeywords: ["ayam", "bawang putih", ...]   # nama bahan huruf kecil, untuk filter
  steps: [{ order, text }]
 
users/{uid}
  favorites: [recipeId, ...]
  bookmarks: [recipeId, ...]
 
users/{uid}/progress/{recipeId}
  completedSteps: [1, 2]            # nomor langkah yang sudah dicoret
  checkedIngredients: [0, 3]        # index bahan yang sudah dicentang
  updatedAt
```
 
## Security Rules
 
Resep dapat dibaca siapa pun tetapi tidak bisa ditulis dari aplikasi. Data user hanya bisa diakses pemiliknya. Tempel di **Firestore Database → Rules** lalu **Publish**:
 
```
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
 
    function isOwner(uid) {
      return request.auth != null && request.auth.uid == uid;
    }
 
    match /recipes/{recipeId} {
      allow read: if true;
      allow write: if false;
    }
 
    match /users/{uid} {
      allow read, delete: if isOwner(uid);
      allow create, update: if isOwner(uid)
        && request.resource.data.keys().hasOnly(['favorites', 'bookmarks']);
 
      match /progress/{recipeId} {
        allow read, delete: if isOwner(uid);
        allow create, update: if isOwner(uid)
          && request.resource.data.keys().hasOnly(['completedSteps', 'checkedIngredients', 'updatedAt']);
      }
    }
  }
}
```
 
Uji lewat **Rules Playground**: baca `/recipes/...` tanpa login harus **Allowed**, tulis ke `/recipes/...` harus **Denied**, dan membaca `/users/{uid}` milik orang lain harus **Denied**.
 
## Menambah resep
 
Karena `recipes` tidak bisa ditulis dari aplikasi, resep ditambahkan lewat **Firebase Console → Firestore → koleksi `recipes` → Add document**:
 
- **Document ID**: slug, misalnya `nasi-goreng-sederhana`
- Isi field sesuai model data di atas. `ingredients` dan `steps` bertipe array berisi map, `ingredientKeywords` array string huruf kecil (harus sesuai nama bahan agar filter bahan berfungsi)
Contoh data lengkap ada di `src/data/seedRecipes.ts`. Skrip seed otomatis (misalnya dengan Firebase Admin SDK) belum disertakan.
 
## Cache offline dan batasan
 
- Daftar resep disimpan di AsyncStorage (kunci `resep-query-cache`, berlaku 7 hari). Detail resep dibaca dari cache daftar, sehingga tetap bisa dibuka tanpa internet.
- Jika struktur data resep berubah, naikkan nilai `buster` di `src/app/_layout.tsx` agar cache lama dibuang.
- Offline hanya berlaku untuk **membaca resep**. Favorit, bookmark, dan progres memerlukan koneksi untuk tersimpan permanen.
- Instalasi pertama harus dibuka sekali saat online agar cache terisi.
