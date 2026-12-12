import { LEGAL } from '../../shared/legal';

/** Logo lengkap (ikon S + tulisan Sukses Seleksi), latar transparan. Atur tinggi lewat className, mis. "h-9". */
export function BrandLogo({ className = 'h-9' }: { className?: string }) {
  return (
    <img
      src="/brand/logo.png"
      alt={LEGAL.siteName}
      width={597}
      height={200}
      decoding="async"
      className={`${className} w-auto select-none`}
      draggable={false}
    />
  );
}

/** Ikon aplikasi (kotak biru dengan huruf S), untuk ruang sempit. */
export function BrandIcon({ className = 'h-8 w-8' }: { className?: string }) {
  return (
    <img
      src="/icons/icon-192.png"
      alt={LEGAL.siteName}
      width={192}
      height={192}
      decoding="async"
      className={`${className} shrink-0 select-none rounded-[22%]`}
      draggable={false}
    />
  );
}
