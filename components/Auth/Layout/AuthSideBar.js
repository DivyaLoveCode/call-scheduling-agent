'use client';
import Image from 'next/image';

export function AuthSideBar() {
  return (
    <div className="relative hidden bg-white md:block">
      <Image
        src="/images/signin/Admin-bro.png"
        alt="Call center background"
        fill
        priority
        className="object-cover"
      />
    </div>
  );
}