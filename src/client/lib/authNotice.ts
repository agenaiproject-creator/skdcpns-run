/** Pesan "Anda keluar karena ..." yang ditampilkan sekali di halaman login. */
const KEY = 'auth_notice';

export function setAuthNotice(message: string): void {
  try {
    sessionStorage.setItem(KEY, message);
  } catch {
    /* penyimpanan tidak tersedia: abaikan */
  }
}

export function peekAuthNotice(): string {
  try {
    return sessionStorage.getItem(KEY) || '';
  } catch {
    return '';
  }
}

export function clearAuthNotice(): void {
  try {
    sessionStorage.removeItem(KEY);
  } catch {
    /* abaikan */
  }
}
