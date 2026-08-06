type SocialButtonProps = {
    social: string;
}

export function SocialButton({social}:SocialButtonProps){
    return(
        <button className="border-2 border-amber-50 p-1">{social}</button>
    )
}