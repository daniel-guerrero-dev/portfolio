type ProjectProps = {
  image: string;
  title: string;
  alt: string;
  link: string;
  children: string;
};

export function Project({ image, title, alt, link, children }: ProjectProps) {
  return (
    <div>
      <a
        href={link}
        className="flex p-2 gap-2 cursor-pointer inset-shadow-sm inset-shadow-stone-700 hover:bg-stone-800 transition-colors items-center"
        target="_blank"
        rel="noopener noreferrer"
      >
        <img
          src={image}
          alt={alt}
          width="80px"
          height="80px"
          className="basis-full"
        />
        <div className="flex flex-col gap-2">
          <p className="font-extrabold text-2xl">{title}</p>
          <p>{children}</p>
        </div>
      </a>
    </div>
  );
}
