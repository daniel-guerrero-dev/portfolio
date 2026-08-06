type AvatarProps = {
    source: string;
    alt: string;
}

export function Avatar({ source, alt }: AvatarProps) {
    return (
        <div>
            <img src={source} alt={alt} className="rounded-full" />
        </div>
    )
}