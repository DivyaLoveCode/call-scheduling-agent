'use client';
import Image from 'next/image';

export function AuthSideNav() {
  return (
    <div className="relative hidden bg-white md:block">
      <Image
        src="/images/signin/Call center.png"
        alt="Call center background"
        fill
        priority
        className="object-cover"
      />
    </div>
  );
}

/*export function AuthSideNav() {
    return (
      <div className="relative hidden bg-white md:block ">
        <img
          src="/images/signin/Call center.png"
          alt="Image"
          className="absolute inset-0 h-full w-full object-cover"
        />
      </div>
    );
  }*/