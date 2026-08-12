import { About } from "./Components/About";
import { Projects } from "./Components/Projects";
import { TitleCard } from "./Components/Titlecard";

export function App() {
  return (
    <div className="min-h-screen text-white flex flex-col items-center p-5 gap-5">
      <TitleCard />
      <div className="flex flex-col items-center gap-5">
        <About />
        <Projects />
      </div>
      <footer className="text-stone-900">
        <a
          href="https://www.flaticon.com/free-icons/linkedin"
          title="linkedin icons"
        >
          Linkedin icons created by riajulislam - Flaticon
        </a>
      </footer>
    </div>
  );
}
