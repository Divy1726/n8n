import Image from 'next/image';

export function LogoMark({ className = '' }: { className?: string }) {
  return (
    <Image
      src="/vibe-coder-icon.png"
      alt="VIBE CODER"
      width={128}
      height={128}
      className={className}
    />
  );
}
