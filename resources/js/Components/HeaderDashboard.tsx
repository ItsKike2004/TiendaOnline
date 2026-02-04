import { faBook, faGamepad } from '@fortawesome/free-solid-svg-icons'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'

export function Games({ onClick }: { onClick: () => void }){
    return(
    <div  onClick={onClick} className="mt-9 flex flex-col hover:bg-[#efebeb] pl-9 pr-9 pt-2 pb-2 rounded-xl">
        <FontAwesomeIcon icon={faGamepad} className="text-[21px]" />
        <p  className="text-[17px]">Games</p>
    </div>
    )
}
export function Manga({ onClick }: { onClick: () => void }){
    return(
    <div  onClick={onClick} className="mt-9 flex flex-col hover:bg-[#efebeb] pl-9 pr-9 pt-2 pb-2 rounded-xl">
       <FontAwesomeIcon icon={faBook} className="text-[21px]" />
        <p  className="text-[17px]">Mangas</p>
    </div>
    )
}

export default function HeaderDash({ onSelect }: { onSelect: (view: 'games' | 'manga') => void }){
    return(
        <div  className="bg-white flex flex-col items-center w-[160px] h-screen">
            <h1 className="text-[20px] font-semibold">Dashboard</h1>
            <Games  onClick={() => onSelect('games')}/>
            <Manga onClick={() => onSelect('manga')} />
        </div>
    )
}