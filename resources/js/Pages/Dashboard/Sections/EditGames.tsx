import { faArrowLeft } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { useForm, usePage } from "@inertiajs/react";
import { FormEvent } from "react";

export default function GameEdit() {
    const { game, developers, genre } = usePage().props as unknown as {
        game: {
            id: number;
            name: string;
            description: string;
            price: number;
            developer_id: number;
            genre_id: number;
            game_image: string;
            recommended: boolean;
        },
        developers: Array<{
            id: string;
            name: string;
            address: string;
        }>,
        genre: Array<{
            id: string;
            name: string;
        }>
    };
    console.log(game.id)
    const { data, setData, put, processing } = useForm({
        name: game.name,
        description: game.description,
        price: game.price,
        developer_id: game.developer_id,
        genre_id: game.genre_id,
        recommended: game.recommended ? "true" : "false",
    });

    const handleSubmit = (e: FormEvent) => {

        e.preventDefault();
        console.log
        put(`/games/${game.id}`);
    };

    return (
        <div className="flex justify-center items-center">
            <form onSubmit={handleSubmit} className="bg-white rounded-2xl shadow-lg w-full max-w-md p-8 space-y-6">
                <h2 className="text-3xl font-bold text-gray-800 text-center">Edit Game</h2>

                <div className="flex flex-col items-center space-y-4">
                    <img
                        src={`/storage/${game.game_image}`}
                        alt="Game"
                        className="w-50 h-32 object-cover rounded-[10px]"
                    />

                    <div className="w-full">
                        <label className="block text-sm font-medium text-gray-700">Name</label>
                        <input
                            type="text"
                            value={data.name}
                            onChange={e => setData('name', e.target.value)}
                            className="mt-1 block w-full border-b-2 border-black py-2 px-1 focus:outline-none"
                        />
                    </div>

                    <div className="w-full">
                        <label className="block text-sm font-medium text-gray-700">Description</label>
                        <textarea
                            value={data.description}
                            onChange={e => setData('description', e.target.value)}
                            className="mt-1 block w-full border-b-2 border-black py-2 px-1 focus:outline-none"
                        />
                    </div>

                    <div className="w-full">
                        <label className="block text-sm font-medium text-gray-700">Price</label>
                        <input
                            type="number"
                            value={data.price}
                            onChange={e => setData('price', parseFloat(e.target.value))}
                            className="mt-1 block w-full border-b-2 border-black py-2 px-1 focus:outline-none"
                        />
                    </div>

                    <div className="w-full">
                        <label className="block text-sm font-medium text-gray-700">Developer</label>
                        <select
                            value={data.developer_id}
                            onChange={e => setData('developer_id', parseInt(e.target.value))}
                            className="w-full outline-none text-gray-700 border-b-2"
                        >
                            {developers.map(dev => (
                                <option key={dev.id} value={dev.id}>{dev.name}</option>
                            ))}
                        </select>
                    </div>

                    <div className="w-full">
                        <label className="block text-sm font-medium text-gray-700">Genre</label>
                        <select
                            value={data.genre_id}
                            onChange={e => setData('genre_id', parseInt(e.target.value))}
                            className="w-full outline-none text-gray-700 border-b-2"
                        >
                            {genre.map(g => (
                                <option key={g.id} value={g.id}>{g.name}</option>
                            ))}
                        </select>
                    </div>

                    <div className="w-full">
                        <label className="block text-sm font-medium text-gray-700">Recommended</label>
                        <select
                            value={data.recommended}
                            onChange={e => setData('recommended', e.target.value)}
                            className="w-full outline-none text-gray-700 border-b-2"
                        >
                            <option value="1">Yes</option>
                            <option value="0">No</option>
                        </select>
                    </div>

                    <button
                        type="submit"
                        disabled={processing}
                        className="bg-blue-500 hover:bg-blue-600 text-white font-semibold py-2 px-4 rounded-xl mt-4"
                    >
                        Save Changes
                    </button>
                </div>

                <div className="hover:text-blue-500 flex mt-4">
                    <FontAwesomeIcon icon={faArrowLeft} className="mt-1 pr-1" />
                    <a href="/dashboard" className="font-semibold">Atras</a>
                </div>
            </form>
        </div>
    );
}
