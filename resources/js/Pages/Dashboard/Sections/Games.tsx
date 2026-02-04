import { faCode, faDisplay, faEnvelope, faGun, faImage, faKey, faPencil, faTag, faTrash } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { usePage } from "@inertiajs/react";
import { useState } from "react";
import Alert from "@/Components/Alert";
import { AnimatePresence, motion } from "framer-motion";
export default function GameDash() {
    const [alert, setAlert] = useState<{ message: string; type: 'success' | 'error' | 'warning' } | null>(null);

    const showAlert = (message: string, type: 'success' | 'error' | 'warning' = 'success') => {
        setAlert({ message, type });
    };
    const { consoles } = usePage<{
        props: {
            consoles: Array<{
                id: number;
                name: string;
            }>;
        };
    }>().props;
    const { developers } = usePage<{
        props: {
            developers: Array<{
                id: string;
                name: string;
                address: string;
            }>;

        };
    }>().props;
    const { genre } = usePage<{
        props: {
            genre: Array<{
                id: string;
                name: string;
            }>;
        }
    }>().props;
    const { game } = usePage<{
        props: {
            games: {
                data: Array<{
                    id: number;
                    name: string;
                    price: number;
                    developer_id: number;
                    genre_id: number;
                }>;
                current_page: number;
                last_page: number;
                next_page_url: string | null;
                prev_page_url: string | null;
            };
        };
    }>().props;
    const [data, setData] = useState<FormDataState>({
        nameG: '',
        description: '',
        price: '',
        developerG: '',
        genre: '',
        console: [],
    });
    const { gameAll } = usePage<{
        props: {
            gameAll: number; // Asegúrate de definirlo correctamente en el tipo
        };
    }>().props;
    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const { name, value } = e.target;
        setData((prevData: any) => ({
            ...prevData,
            [name]: value,
        }));
    };
    const [image, setImage] = useState<File | null>(null);
    const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        if (e.target.files && e.target.files[0]) {
            setImage(e.target.files[0]);
        }
    };
    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        const formData = new FormData();
        formData.append('nameG', data.nameG);
        formData.append('description', data.description);
        formData.append('price', data.price);
        formData.append('developerG', data.developerG);
        formData.append('genre', data.genre);
        data.console.forEach(c => {
            formData.append('console[]', c);
        });
        if (image) {
            formData.append('imageG', image);
        }
        try {
            const response = await fetch('/games', {
                method: 'POST',
                headers: {
                    'X-CSRF-TOKEN': document.querySelector('meta[name="csrf-token"]')?.getAttribute('content') || '',
                },
                body: formData
            })

            if (response.ok) {
                showAlert('Game added correctly', 'success');
                setTimeout(() => {
                    location.reload();
                }, 2000);
            }
            else {
                showAlert('There was an error adding the game', 'error');
            }
        }
        catch {
            showAlert('Internal Error', 'error');
        }
    }
    const handleDelete = async (id: number) => {
        if (!confirm('Are you sure you want to delete this game?')) return;

        try {
            const response = await fetch(`/games/${id}`, {
                method: 'POST',
                headers: {
                    'X-CSRF-TOKEN': document.querySelector('meta[name="csrf-token"]')?.getAttribute('content') || '',
                    'Content-Type': 'application/json',
                },
            });

            if (response.ok) {
                showAlert('Game deleted successfully', 'success');
                setTimeout(() => {
                    location.reload();
                }, 2000);
            } else {
                showAlert('Failed to delete the game', 'error');
            }
        } catch (error) {
            showAlert('Internal server error', 'error');
        }
    };
    const generatePageNumbers = () => {
        const pageNumbers = [];
        for (let i = 1; i <= game.last_page; i++) {
            pageNumbers.push(i);
        }
        return pageNumbers;
    };

    const handlePageChange = (pageNumber: number) => {
        // Redirige a la URL de la página seleccionada
        window.location.href = `/dashboard?page=${pageNumber}`;
    };

    const handleDeleteAll = async() => {
        const deleteAll = await fetch('/games/deleteAll',{
            method:'DELETE',
              headers: {
                    'X-CSRF-TOKEN': document.querySelector('meta[name="csrf-token"]')?.getAttribute('content') || '',
                    'Content-Type': 'application/json',
                },
        })

        if(deleteAll.ok){
            showAlert('All Games Deleated','success');
            setTimeout(() => {
                    location.reload();
                }, 2000);
        }
    }
    return (
        <div className="min-h-screen bg-gray-100 py-10 px-4">
            <AnimatePresence>
                {alert && (
                    <motion.div
                        key="alert"
                        initial={{ opacity: 0, y: -20 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -20 }}
                        transition={{ duration: 0.4 }}
                        className="fixed top-20 left-1/2 transform -translate-x-1/2 z-50"
                    >
                        <Alert
                            message={alert.message}
                            type={alert.type}
                            className="w-[500px] max-w-[90%] text-[16px] flex justify-center items-center p-4 rounded-xl shadow-lg text-white bg-opacity-90"
                            onClose={() => setAlert(null)}
                        />
                    </motion.div>
                )}
            </AnimatePresence>
            <div className="flex">
                <div className="max-w-4xl mx-auto bg-white rounded-lg shadow-md p-8 mb-10">
                    <h1 className="text-2xl font-bold text-center mb-6">Add New Game</h1>
                    <form onSubmit={handleSubmit} className="space-y-6">
                        {/* Name */}
                        <div className="flex items-center border-b border-gray-300 pb-2">
                            <FontAwesomeIcon icon={faEnvelope} className="text-xl mr-3 text-gray-600" />
                            <input
                                onChange={handleChange}
                                type="text"
                                placeholder="Name"
                                name="nameG"
                                value={data.nameG}
                                className="w-full border-none outline-none text-gray-700"
                            />
                        </div>

                        
                        <div>
                            <textarea
                                name="description"
                                onChange={handleChange}
                                placeholder="Description"
                                value={data.description}
                                className="w-full border border-gray-300 rounded-md p-3 resize-y focus:ring focus:ring-blue-300"
                                rows={4}
                            />
                        </div>

                        {/* Price */}
                        <div className="flex items-center border-b border-gray-300 pb-2">
                            <FontAwesomeIcon icon={faTag} className="text-xl mr-3 text-gray-600" />
                            <input
                                type="number"
                                placeholder="Price"
                                onChange={handleChange}
                                value={data.price}
                                name="price"
                                className="w-full border-none outline-none text-gray-700"
                            />
                        </div>

                      
                        <div className="flex items-center border-b border-gray-300 pb-2">
                            <FontAwesomeIcon icon={faCode} className="text-xl mr-3 text-gray-600" />
                            <select
                                onChange={handleChange}
                                name="developerG"
                                value={data.developerG}
                                required
                                className="w-full border-none outline-none text-gray-700"
                            >
                                <option value="">Select Developer</option>
                                {developers.map(dev => (
                                    <option key={dev.id} value={dev.id}>{dev.name}</option>
                                ))}
                            </select>
                        </div>

                       
                        <div className="flex items-center border-b border-gray-300 pb-2">
                            <FontAwesomeIcon icon={faGun} className="text-xl mr-3 text-gray-600" />
                            <select
                                onChange={handleChange}
                                name="genre"
                                value={data.genre}
                                required
                                className="w-full border-none outline-none text-gray-700"
                            >
                                <option value="">Select Genre</option>
                                {genre.map(g => (
                                    <option key={g.id} value={g.id}>{g.name}</option>
                                ))}
                            </select>
                        </div>
                        <div className="flex items-center border-b border-gray-300 pb-2">
                            <FontAwesomeIcon icon={faDisplay} className="text-xl mr-3 text-gray-600" />
                            <select
                                name="console"
                                multiple
                                value={data.console}
                                onChange={(e) =>
                                    setData(prevData => ({
                                        ...prevData,
                                        console: Array.from(e.target.selectedOptions, option => option.value)
                                    }))
                                }
                                className="w-full border-none outline-none text-gray-700"
                            >
                                {consoles.map(g => (
                                    <option key={g.id} value={g.id}>{g.name}</option>
                                ))}
                            </select>

                        </div>

                       
                        <div className="flex items-center">
                            <FontAwesomeIcon icon={faImage} className="text-xl mr-3 text-gray-600" />
                            <input type="file" name="imageG" onChange={handleImageChange} />
                        </div>


                      
                        <button
                            type="submit"
                            className="w-full bg-black text-white py-2 rounded-xl hover:bg-gray-800 transition duration-200"
                        >
                            Add Game
                        </button>
                    </form>

                </div>
                {/*Tabla de Juegos*/}
                <div className="max-w-4xl mx-auto bg-white rounded-lg shadow-md p-8 mb-10">
                    <table className="min-w-full table-auto text-left border border-gray-200">
                        <thead className="bg-gray-100">
                            <tr>
                                <th className="px-4 py-2 border">Name</th>
                                <th className="px-4 py-2 border">Price</th>
                                <th className="px-4 py-2 border">Developer</th>
                                <th className="px-4 py-2 border">Genre</th>
                               
                                <th className="px-4 py-2 border">Options</th>

                            </tr>
                        </thead>
                        <tbody>
                            {/* Si tienes un array de juegos como props */}
                            {game.data.map((g) => (
                                <tr key={g.id} className="hover:bg-gray-50">
                                    <td className="px-4 py-2 border">{g.name}</td>
                                    <td className="px-4 py-2 border">${g.price}</td>
                                    <td className="px-4 py-2 border">{g.developer_id}</td>
                                    <td className="px-4 py-2 border">{g.genre_id}</td>
                                    <td className="p-2">
                                        <a href={`/games/${g.id}`}><FontAwesomeIcon icon={faPencil} /></a>
                                        <FontAwesomeIcon onClick={() => handleDelete(g.id)} icon={faTrash} className="ml-4 cursor-pointer" />
                                    </td>
                                </tr>
                            ))}
                        </tbody>

                    </table>
                    <div className="mt-4 flex ml-[190px] justify-center items-center">
                        <label htmlFor="page-select" className="mr-2 text-gray-700">Page:</label>
                        <select
                            id="page-select"
                            value={game.current_page}
                            onChange={(e) => handlePageChange(Number(e.target.value))}
                            className="border rounded px-7 py-1"
                        >
                            {generatePageNumbers().map((pageNumber) => (
                                <option key={pageNumber} value={pageNumber}>
                                    {pageNumber}
                                </option>
                            ))}
                        </select>
                        <div className="flex ml-[150px]">Total Games: {gameAll}</div>
                    </div>
                    <button onClick={handleDeleteAll} className="ml-[510px] mt-[210px]">DELETE ALL</button>
                </div>
                
            </div>





        </div>
    )
}