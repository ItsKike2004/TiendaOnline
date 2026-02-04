import { usePage } from "@inertiajs/react";
import { AnimatePresence, motion } from "framer-motion";
import { useState } from "react";
import Alert from "../../../Components/Alert";

export default function ProfileUser() {
    const [alert, setAlert] = useState<{ message: string; type: 'success' | 'error' | 'warning' } | null>(null);

    const showAlert = (message: string, type: 'success' | 'error' | 'warning' = 'success') => {
        setAlert({ message, type });
    };
    const { user } = usePage<{
        props: {
            user: {
                name: string;
                email: string;
                created_at: string;
                profile_image: string | null;
            };
        };
    }>().props;
    const [data, setData] = useState<{
        name: string;
        email: string;
        profile_image: string | File;
    }>({
        name: user.name || '',
        email: user.email || '',
        profile_image: user.profile_image ? `/storage/${user.profile_image}` : '',
    });
    const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (file) {
            setData((prevData) => ({
                ...prevData,
                profile_image: file,
            }));
        }
    };
    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const { name, value } = e.target;
        setData((prevData) => ({
            ...prevData,
            [name]: value,
        }));
    };

    const handleSubmit = async () => {
        const formData = new FormData();
        formData.append('name', data.name);
        formData.append('email', data.email);
        if (data.profile_image instanceof File) {
            formData.append('profile_image', data.profile_image);
        }

        const response = await fetch('/profile/edit', {
            method: 'POST',
            headers: {
                'X-CSRF-TOKEN': document.querySelector('meta[name="csrf-token"]')?.getAttribute('content') || '',
            },
            credentials: 'same-origin',
            body: formData,
        });

        if (response.ok) {
            showAlert('User Updated!!', 'success');
            setTimeout(() => {
                location.reload();
            }, 2000);
        }
    };
    // Ruta pública a la imagen (asegúrate de haber ejecutado "php artisan storage:link")
    const profileImageUrl = user.profile_image
        ? `/storage/${user.profile_image}`
        : 'https://via.placeholder.com/150'; // Imagen por defecto si no hay foto

    return (
        <div className="bg-white rounded-2xl shadow-lg w-full max-w-md p-8 space-y-6">
            <AnimatePresence>
                {alert && (
                    <motion.div
                        key="alert"
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -20 }}
                        transition={{ duration: 0.4 }}
                        className="top-90"
                    >
                        <Alert
                            message={alert.message}
                            type={alert.type}
                            className="absolute w-[500px] max-w-[90%] top-20 left-1/2 transform -translate-x-1/2 text-[16px] flex justify-center items-center z-50 p-4 rounded-xl shadow-lg text-white bg-opacity-90"
                            onClose={() => setAlert(null)}
                        />
                    </motion.div>

                )}
            </AnimatePresence>
            <h2 className="text-3xl font-bold text-gray-800 text-center">Profile</h2>

            <div className="flex flex-col items-center space-y-4">
                <img
                    src={profileImageUrl}
                    alt="Profile"
                    className="w-32 h-32  object-cover rounded-xl "
                />
                <input type="file" onChange={handleFileChange} />
                <div className="w-full">
                    <label className="block text-sm font-medium text-gray-700">Name</label>
                    <input
                        type="text"
                        value={data.name}
                        onChange={handleChange}
                        name="name"
                        className="mt-1 block w-full border-b-2 border-black py-2 px-1 focus:outline-none"
                    />
                </div>
                <div className="w-full">
                    <label className="block text-sm font-medium text-gray-700">Email</label>
                    <input
                        type="email"
                        name="email"
                        value={data.email}
                        onChange={handleChange}
                        className="mt-1 block w-full border-b-2 border-black py-2 px-1 focus:outline-none"
                    />
                </div>
                <div className="w-full">
                    <label className="block text-sm font-medium text-gray-700">Member Since</label>
                    <input
                        type="text"
                        value={new Date(user.created_at).toLocaleDateString()}
                        readOnly
                        className="mt-1 block w-full border-b-2 border-black py-2 px-1 focus:outline-none"
                    />
                </div>
                <div className="w-full">
                    <button onClick={handleSubmit}>Save</button>
                </div>
            </div>
        </div>
    );
}
