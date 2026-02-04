import { useState } from "react";
import HeaderDash from "../../Components/HeaderDashboard";
import GameDash from "./Sections/Games";
import MangaDash from './Sections/Manga';
export default function PrincipalDashboard() {
    const [view, setView] = useState<'games' | 'manga' | null>(null);
    console.log(view)
    return (
        <div className="bg-[#f5f5f5] flex h-screen ">
            <HeaderDash onSelect={setView} />
            {view === 'games' && <GameDash />}
            {view === 'manga' && <MangaDash />}
        </div>
    )
}