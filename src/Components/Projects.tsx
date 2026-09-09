import { Project } from "./Project";

export function Projects() {
  return (
    <div className="flex flex-col w-[90%] sm:w-3/4 lg:w-1/2 border rounded-2xl p-5 border-stone-500 bg-stone-900 gap-5 lg:flex-row">
      <Project
        image="/swords.png"
        title="Raid Team Tracker"
        alt="Swords icon"
        link="https://xera-raid-tracker-flax.vercel.app/"
      >
        Guild tracker for a raid team I run, contains a home page, sidebar
        navigation and a TanStack Table implementation, all built with shadcn
        primitives.
      </Project>
      <Project
        image="/rabbit.png"
        title="Daily Bunny Generator"
        alt="Rabbit icon"
        link="https://bunnysite.vercel.app/"
      >
        Webapp that generates an image of a bunny, together with it's race and a
        randomly generated name. It uses localStorage to simulate a backend for
        the bunny.
      </Project>
      <Project
        image="/menu.png"
        title="CV Maker"
        alt="Paper icon"
        link="https://cv-app-liard-two.vercel.app/"
      >
        Webapp that takes information provided by the user to format a CV like
        form. It uses react hooks to dynamically modify the CV Preview based on
        the user input.
      </Project>
    </div>
  );
}
