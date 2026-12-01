const MESSAGES: Record<string, string> = {
  'auth/invalid-email': 'Format email tidak valid.',
  'auth/invalid-credential': 'Email atau password salah.',
  'auth/user-not-found': 'Akun dengan email ini tidak ditemukan.',
  'auth/wrong-password': 'Email atau password salah.',
  'auth/email-already-in-use': 'Email ini sudah terdaftar. Coba masuk.',
  'auth/weak-password': 'Password terlalu lemah (minimal 6 karakter).',
  'auth/missing-password': 'Password belum diisi.',
  'auth/network-request-failed': 'Tidak ada koneksi internet.',
  'auth/too-many-requests': 'Terlalu banyak percobaan. Coba lagi beberapa saat.',
};

export function authErrorMessage(e: unknown): string {
  const code = (e as { code?: string })?.code ?? '';
  return MESSAGES[code] ?? 'Terjadi kesalahan. Coba lagi.';
}