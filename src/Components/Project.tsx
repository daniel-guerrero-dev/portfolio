type ProjectProps = {
  image: string;
  alt: string;
  link: string;
  children: string;
};

export function Project({ image, alt, link, children }: ProjectProps) {
  return (
    <div>
      <a
        href={link}
        className="flex p-2 gap-2 cursor-pointer inset-shadow-sm inset-shadow-stone-700 hover:bg-stone-800"
      >
        <img
          src={image}
          alt={alt}
          width="80px"
          height="80px"
          className="basis-full"
        />
        <p>{children}</p>
      </a>
    </div>
  );
}
