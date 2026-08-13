import { Avatar } from "../Components/Avatar";
import { SocialButton } from "./SocialButton";
export function TitleCard() {
  return (
    <div className="text-center flex flex-col gap-2  justify-center items-center ">
      <Avatar source="./daniel.jpeg" alt="Daniel Guerrero" />
      <h1 className="font-extrabold text-5xl">Daniel Guerrero</h1>
      <p>Frontend Developer</p>
      <div className="flex gap-1 justify-center">
        <SocialButton
          social="/github-sign.png"
          alt="Github link"
          link="https://github.com/daniel-guerrero-dev"
        />
        <SocialButton
          social="/linkedin.png"
          alt="LinkedIn link"
          link="https://www.linkedin.com/in/daniel-guerrero-9b5065424/"
        />
        <SocialButton
          social="/email.png"
          alt="Email link"
          link="mailto:danielguerrerodev6@gmail.com"
        />
        <SocialButton
          social="/whatsapp.png"
          alt="Whatsapp link"
          link="https://wa.me/573188361536"
        />
        <a
          href="/resume.pdf"
          target="_blank"
          rel="noopener noreferrer"
          className="rounded-full px-4 py-1 bg-stone-600 hover:bg-stone-500 transition-colors text-sm font-medium"
        >
          Resume
        </a>
      </div>
    </div>
  );
}
