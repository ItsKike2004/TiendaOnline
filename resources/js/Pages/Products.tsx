import { usePage } from "@inertiajs/react";
import Header from "../Components/Header";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import Alert from "../Components/Alert";

export default function Products() {
    const [alert, setAlert] = useState<{ message: string; type: 'success' | 'error' | 'warning' } | null>(null);

    const showAlert = (message: string, type: 'success' | 'error' | 'warning' = 'success') => {
        setAlert({ message, type });
    };
    const { games } = usePage<{
        props: {
            games: {
                name: string;
                description: string;
                price: number;
                developer_id: number;
                genre_id: number;
                game_image: string;
            }[];
        }
    }>().props;
    const { console2 } = usePage<{
        props: {
            console2: string;
        }
    }>().props;
    const [user, setUser] = useState<number | null>(null);

    useEffect(() => {
        const authChecker = async () => {
            try {
                const response = await fetch('/check-auth', {
                    headers: {
                        'Accept': 'application/json'
                    }

                })
                const data = await response.json();
                if (data.authenticated) {
                    setUser(data.user.id);


                }
                else {
                    setUser(null);
                    console.error('No hay usuario')
                }
            }
            catch (error) {

            }
        };
        authChecker();
    }, []);
    console.log(user)
    const handleSubmit = async (game: typeof games[0]) => {
        if (!user) {
            showAlert("Debes iniciar sesión para agregar al carrito.", "warning");
            return;
        }
        console.log(games)
        try {
            const response = await fetch("/cart", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                    "Accept": "application/json",
                    "X-CSRF-TOKEN": (document.querySelector('meta[name="csrf-token"]') as HTMLMetaElement)?.content || ''
                },
                body: JSON.stringify({
                    price: game.price,
                    Game: true,
                    Manga: false,
                    user_id: user, // Asegúrate que `user.name` es el `id`, parece que es así por tu `setUser`
                    game_id: game.id,   // Asegúrate de incluir `id` en los datos de `games` desde Laravel
                    manga_id: null
                }),
            });
    
            if (!response.ok) {
                throw new Error("Error al agregar al carrito");
            }
    
            
            showAlert("Producto agregado al carrito con éxito", "success");
            
            
        } catch (error) {
            console.error(error);
            showAlert("Hubo un problema al agregar al carrito", "error");
        }
    };
    const { cart } = usePage().props;
    const {totalQuantity} = usePage().props;
    
    return (
        <>
            <Header cart={cart} totalQuantity={totalQuantity} />
            <div className="bg-[#f5f5f5] py-10">
            <AnimatePresence>
                    {alert && (
                        <motion.div
                            key="alert"
                            initial={{ opacity: 0, y: -20 }}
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
                <div className="flex justify-center text-[60px] mb-9">
                    
                    <h1>{console2}</h1>
                </div>

                <div className="max-w-6xl mx-auto grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">

                    {games.map((m) => (
                        <div key={m.name} className="bg-white p-4 rounded-lg shadow-lg hover:shadow-xl transition duration-300 flex flex-col">
                            <div className="flex justify-center mb-4">
                                <img
                                    src={`/storage/${m.game_image}`}
                                    alt={m.name}
                                    className="w-full h-52 object-cover rounded-md"
                                />
                            </div>
                            <h2 className="text-xl font-semibold text-center text-gray-800 mb-2">{m.name}</h2>
                            <p className="text-gray-600 text-sm text-center my-2 overflow-hidden flex-grow">{m.description}</p>

                            <div className="flex justify-between items-end mt-4">
                                <span className="text-lg font-bold text-gray-900">${m.price}</span>
                                <button onClick={() => handleSubmit(m)} className="bg-blue-500 text-white py-2 px-4 rounded-lg hover:bg-blue-600 transition duration-200">
                                    Add to Cart
                                </button>

                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </>
    );
}
