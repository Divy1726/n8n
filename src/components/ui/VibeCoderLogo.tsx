import Image from 'next/image';

interface VibeCoderLogoProps {
  width?: number;
  className?: string;
  priority?: boolean;
}

export function VibeCoderLogo({ width = 220, className = '', priority = false }: VibeCoderLogoProps) {
  const height = Math.round((width * 724) / 2172);

  return (
    <Image
      src="/vibe-coder-logo.png"
      alt="VIBE CODER"
      width={width}
      height={height}
      priority={priority}
      className={className}
    />
  );
}
