type ProjectProps = {
    image: string;
    alt: string;
    link: string;
    children: string;
}

export function Project({ image, alt, link, children }: ProjectProps) {
    return (
        <div >
            <a href={link} className="flex gap-2 cursor-pointer">
                <img src={image} alt={alt} width="80px" height="80px" className="basis-full" />
                <p>{children}</p>
            </a>
        </div>
    )
}