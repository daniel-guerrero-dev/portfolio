import { Project } from "./Project";

export function Projects() {
    return (
        <div className="w-1/2 border rounded-2xl p-5 border-stone-500">
            <Project image="/swords.png" alt="Swords icon" link="">Guild tracker for a raid team I run, contains a home page, sidebar navigation and a TanStack Table implementation, all built with shadcn primitives.</Project>
        </div>
    )
}