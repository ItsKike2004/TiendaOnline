import { faArrowLeft } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { usePage } from "@inertiajs/react";
import { dd } from "framer-motion/client";

export default function MangaEdit() {
    const { mangas } = usePage<{
        props: {
            mangas: {
                name: string;
                description: string;
                price: number;
                editorial: {
                    name: string;
                };
                manga_image: string;
                volumes: number;
            }
        }
    }>().props;

    return (
        <div className="flex justify-center items-center">
            <div className="bg-white rounded-2xl shadow-lg w-full max-w-md p-8 space-y-6">
                <h2 className="text-3xl font-bold text-gray-800 text-center">Profile</h2>

                <div className="flex flex-col items-center space-y-4">
                    <img
                        src={`/storage/${mangas.manga_image}`}
                        alt="Profile"
                        className="w-50 h-32  object-cover  "
                    />
                    <div className="w-full">
                        <label className="block text-sm font-medium text-gray-700">Name</label>
                        <input
                            type="text"
                            value={mangas.name}
                            readOnly
                            className="mt-1 block w-full border-b-2 border-black py-2 px-1 focus:outline-none"
                        />
                    </div>
                    <div className="w-full">
                        <label className="block text-sm font-medium text-gray-700">Description</label>
                        <textarea

                            value={mangas.description}
                            readOnly
                            className="mt-1 block w-full border-b-2 border-black py-2 px-1 focus:outline-none">
                        </textarea>
                    </div>
                    <div className="w-full">
                        <label className="block text-sm font-medium text-gray-700">Price</label>
                        <input
                            type="price"
                            value={`${mangas.price}$`}
                            readOnly
                            className="mt-1 block w-full border-b-2 border-black py-2 px-1 focus:outline-none"
                        />
                    </div>
                    <div className="w-full">
                        <label className="block text-sm font-medium text-gray-700">Volumes</label>
                        <input
                            type="number"
                            value={mangas.volumes}
                            readOnly
                            className="mt-1 block w-full border-b-2 border-black py-2 px-1 focus:outline-none"
                        />
                    </div>
                    <div className="w-full">
                        <label className="block text-sm font-medium text-gray-700">Editorial</label>
                        <input
                            type="text"
                            value={mangas.editorial.name}
                            readOnly
                            className="mt-1 block w-full border-b-2 border-black py-2 px-1 focus:outline-none"
                        />
                    </div>




                </div>
                <div className="hover:text-blue-500 flex">
                    <FontAwesomeIcon icon={faArrowLeft} className="mt-1 pr-1" />
                    <a href="/dashboard" className="font-semibold ">Atras</a>
                </div>

            </div>

        </div>
    )
}