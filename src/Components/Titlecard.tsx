import { Avatar } from "../Components/Avatar";
import { SocialButton } from "./SocialButton";
export function TitleCard() {
    return (
        <div className="text-center flex flex-col gap-2">
            <Avatar source="./daniel.jpeg" alt="Image" />
            <h1 className="font-extrabold text-5xl">Daniel Guerrero</h1>
            <p>Frontend Developer</p>
            <div className="flex gap-1 justify-center">
                <SocialButton social="Github"/>
                <SocialButton social="LinkedIn"/>
                <SocialButton social="Email"/>
                <SocialButton social="x"/>
            </div>
        </div>
    )
}