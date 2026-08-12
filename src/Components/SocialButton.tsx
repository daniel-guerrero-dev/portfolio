type SocialButtonProps = {
  social: string;
  alt: string;
  link: string;
};

export function SocialButton({ social, alt, link }: SocialButtonProps) {
  return (
    <a
      href={link}
      className="rounded-full p-1 bg-stone-600 cursor-pointer inline-flex items-center justify-center hover:bg-stone-500 transition-colors"
      target="_blank"
      rel="noopener noreferrer"
    >
      <img
        src={social}
        alt={alt}
        width="20px"
        height="20px"
        className="pointer-events-none"
      />
    </a>
  );
}
