import { faCode, faEnvelope, faImage, faPencil, faTag, faTrash } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { usePage } from "@inertiajs/react";
import { AnimatePresence, motion } from "framer-motion";
import { useState } from "react";
import Alert from "../../../Components/Alert";

export default function MangaDash() {
    const [alert, setAlert] = useState<{ message: string; type: 'success' | 'error' | 'warning' } | null>(null);

    const showAlert = (message: string, type: 'success' | 'error' | 'warning' = 'success') => {
        setAlert({ message, type });
    };
    const { editorial } = usePage<{
        props: {
            editorial: {
                id: number;
                name: string;
                address: string;
            }
        };
    }>().props;
    const { mangaAll } = usePage<{
        props: {
            mangaAll: number; // Asegúrate de definirlo correctamente en el tipo
        };
    }>().props;
    const { mangas } = usePage<{
        props: {
            mangas: {
                data: Array<{
                    id: number;
                    name: string;
                    price: number;
                    editorial_id: number;
                    volumes:number;

                }>;
                current_page: number;
                last_page: number;
                next_page_url: string | null;
                prev_page_url: string | null;
            }
        };
    }>().props;
    const generatePageNumbers = () => {
        const pageNumbers = [];
        for (let i = 1; i <= mangas.last_page; i++) {
            pageNumbers.push(i);
        }
        return pageNumbers;
    };
    console.log(mangas);
    const handlePageChange = (pageNumber: number) => {
        // Redirige a la URL de la página seleccionada
        window.location.href = `/dashboard?page=${pageNumber}`;
    };
    const [data, setData] = useState<FormDataState>({
        nameM: '',
        descriptionM: '',
        priceM: '',
        editorial: '',
        volumesM:''

    });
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
        formData.append('nameM', data.nameM);
        formData.append('descriptionM', data.descriptionM);
        formData.append('priceM', data.priceM);
        formData.append('editorial', data.editorial);
        formData.append('volumesM', data.volumesM);

        if (image) {
            formData.append('imageM', image);
        }
        try {
            const response = await fetch('/mangas', {
                method: 'POST',
                headers: {
                    'X-CSRF-TOKEN': document.querySelector('meta[name="csrf-token"]')?.getAttribute('content') || '',
                },
                body: formData
            })

            if (response.ok) {
                showAlert('Manga added correctly', 'success');
                setTimeout(() => {
                    location.reload();
                }, 2000);
            }
            else {
                showAlert('There was an error adding the manga', 'error');
            }
        }
        catch {
            showAlert('Internal Error', 'error');
        }
    }
    const handleDelete = async (id: number) => {
        if (!confirm('Are you sure you want to delete this manga?')) return;

        try {
            const response = await fetch(`/mangas/${id}`, {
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
                    <h1 className="text-2xl font-bold text-center mb-6">Add New Mangas</h1>
                    <form className="space-y-6" onSubmit={handleSubmit}>
                        <div className="flex items-center border-b border-gray-300 pb-2">
                            <FontAwesomeIcon icon={faEnvelope} className="text-xl mr-3 text-gray-600" />
                            <input
                                onChange={handleChange}
                                type="text"
                                value={data.nameM}
                                placeholder="Name"
                                name="nameM"

                                className="w-full border-none outline-none text-gray-700"
                            />
                        </div>
                        <div>
                            <textarea
                                name="descriptionM"
                                onChange={handleChange}
                                placeholder="Description"
                                value={data.descriptionM}
                                className="w-full border border-gray-300 rounded-md p-3 resize-y focus:ring focus:ring-blue-300"
                                rows={4}
                            />
                        </div>
                        <div className="flex items-center border-b border-gray-300 pb-2">
                            <FontAwesomeIcon icon={faTag} className="text-xl mr-3 text-gray-600" />
                            <input
                                type="number"
                                placeholder="Price"
                                onChange={handleChange}
                                value={data.priceM}
                                name="priceM"
                                className="w-full border-none outline-none text-gray-700"
                            />
                        </div>
                        <div className="flex items-center border-b border-gray-300 pb-2">
                            <FontAwesomeIcon icon={faTag} className="text-xl mr-3 text-gray-600" />
                            <input
                                type="number"
                                placeholder="Volumes"
                                onChange={handleChange}
                                value={data.volumesM}
                                name="volumesM"
                                className="w-full border-none outline-none text-gray-700"
                            />
                        </div>
                        <div className="flex items-center border-b border-gray-300 pb-2">
                            <FontAwesomeIcon icon={faCode} className="text-xl mr-3 text-gray-600" />
                            <select
                                onChange={handleChange}
                                name="editorial"
                                value={data.editorial}
                                required
                                className="w-full border-none outline-none text-gray-700"
                            >
                                <option value="">Select Editorial</option>
                                {editorial.map(editorials => (
                                    <option key={editorials.id} value={editorials.id}>{editorials.name}</option>
                                ))}
                            </select>
                        </div>
                        <div className="flex items-center">
                            <FontAwesomeIcon icon={faImage} className="text-xl mr-3 text-gray-600" />
                            <input type="file" name="imageM" onChange={handleImageChange} />
                        </div>
                        <button
                            type="submit"
                            className="w-full bg-black text-white py-2 rounded-xl hover:bg-gray-800 transition duration-200"
                        >
                            Add Game
                        </button>
                    </form>
                </div>
                <div className="max-w-4xl mx-auto bg-white rounded-lg shadow-md p-8 mb-10">
                    <table className="min-w-full table-auto text-left border border-gray-200">
                        <thead className="bg-gray-100">
                            <tr>
                                <th className="px-4 py-2 border">Name</th>
                                <th className="px-4 py-2 border">Price</th>
                                <th className="px-4 py-2 border">Editorial</th>
                                <th className="px-4 py-2 border">Volumes</th>
                                <th className="px-4 py-2 border">Options</th>
                            </tr>
                        </thead>
                        <tbody>
                            {/* Si tienes un array de juegos como props */}
                            {mangas.data.map((m) => (
                                <tr key={m.id} className="hover:bg-gray-50">
                                    <td className="px-4 py-2 border">{m.name}</td>
                                    <td className="px-4 py-2 border">${m.price}</td>
                                    <td className="px-4 py-2 border">{m.editorial_id}</td>
                                    <td className="px-4 py-2 border">{m.volumes}</td>
                                    <td className="p-2">
                                        <a href={`/mangas/${m.id}`}><FontAwesomeIcon icon={faPencil} /></a>
                                        <FontAwesomeIcon onClick={() => handleDelete(m.id)} icon={faTrash} className="ml-4 cursor-pointer" />
                                    </td>

                                </tr>
                            ))}
                        </tbody>

                    </table>
                    <div className="mt-4 flex justify-center items-center">
                        <label htmlFor="page-select" className="mr-2 text-gray-700">Page:</label>
                        <select
                            id="page-select"
                            value={mangas.current_page}
                            onChange={(e) => handlePageChange(Number(e.target.value))}
                            className="border rounded px-7 py-1"
                        >
                            {generatePageNumbers().map((pageNumber) => (
                                <option key={pageNumber} value={pageNumber}>
                                    {pageNumber}
                                </option>
                            ))}
                        </select>
                        <div className="flex ml-[150px]">Total Games: {mangaAll}</div>
                    </div>
                </div>

            </div>
        </div>
    )
}