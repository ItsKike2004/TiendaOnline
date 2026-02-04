import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faGamepad, faBook, faUser } from '@fortawesome/free-solid-svg-icons'
import { faPlaystation, faSteam, faXbox } from '@fortawesome/free-brands-svg-icons'
import { faTrash } from '@fortawesome/free-solid-svg-icons';
import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from "framer-motion";
import Alert from './Alert';
import { router, usePage } from '@inertiajs/react';

export function Juegos() {
    const [gameMenu, setGameMenu] = useState(false);

    const handleConsoleClick = (console: string) => {
        router.visit(`/products?console=${console}`);
    };

    return (
        <>
            <div className="relative inline-block text-left">
                <button
                    onMouseEnter={() => setGameMenu(true)}
                    onMouseLeave={() => setGameMenu(false)}
                    onClick={() => setGameMenu(true)}
                    className="flex text-black items-center gap-2 px-4 py-7  transition duration-200 hover:bg-[#e5e2e2]"
                >
                    <FontAwesomeIcon icon={faGamepad} />
                    <span className="font-semibold ">Juegos</span>
                </button>
                <AnimatePresence>
                    {gameMenu && (
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: 20 }}
                            transition={{ duration: 0.3, ease: "easeOut" }}
                        >
                            <div
                                onMouseEnter={() => setGameMenu(true)}
                                onMouseLeave={() => setGameMenu(false)}
                                className="absolute flex ml-[55px] transform -translate-x-1/2  w-[800px] h-[250px] bg-white shadow-xl rounded-lg z-20"
                            >
                                <div className="p-4">
                                    <h3 className="text-lg font-semibold mb-2 pb-2">Consolas</h3>
                                    <ul className="flex flex-col gap-2">
                                        <li className="cursor-pointer hover:text-blue-600 transition duration-200" onClick={() => handleConsoleClick('PlayStation')}><FontAwesomeIcon icon={faPlaystation} className="mr-2" />Playstation</li>
                                        <li className="cursor-pointer hover:text-blue-600 transition duration-200" onClick={() => handleConsoleClick('Xbox')}><FontAwesomeIcon icon={faXbox} className="mr-2" />Xbox</li>
                                        <li className="cursor-pointer hover:text-blue-600 transition duration-200 flex items-center gap-2" onClick={() => handleConsoleClick('Nintendo')}>
                                            <img src="/iconos/Switch.png" alt="Nintendo Switch" className="w-4 h-4" />
                                            Nintendo Switch
                                        </li>
                                        <li className="cursor-pointer hover:text-blue-600 transition duration-200" onClick={() => handleConsoleClick('All')} >All</li>
                                    </ul>
                                </div>
                                <div className="p-4 ">
                                    <h3 className="text-lg font-semibold mb-2  pb-2 flex justify-center">PC</h3>
                                    <ul className="flex flex-col  gap-2">
                                        <li className="cursor-pointer hover:text-blue-600 transition duration-200" onClick={() => handleConsoleClick('Steam')}><FontAwesomeIcon icon={faSteam} className="mr-2" />Steam</li>
                                        <li className="cursor-pointer hover:text-blue-600 transition duration-200 flex items-center gap-2" onClick={() => handleConsoleClick('Epic Games')}>
                                            <img src="/iconos/EpicGames.png" alt="Nintendo Switch" className="w-5 h-5" />
                                            Epic Games
                                        </li>
                                        <li className="cursor-pointer hover:text-blue-600 transition duration-200 flex items-center gap-2" onClick={() => handleConsoleClick('Ubisoft Connect')}>
                                            <img src="/iconos/UBISOFT.png" alt="Nintendo Switch" className="w-5 h-5" />
                                            Ubisoft Connect
                                        </li>
                                        <li className="cursor-pointer hover:text-blue-600 transition duration-200 flex items-center gap-2" onClick={() => handleConsoleClick('BattleNet')}>
                                            <img src="/iconos/UBISOFT.png" alt="Nintendo Switch" className="w-5 h-5" />
                                            Battle.net
                                        </li>
                                    </ul>
                                </div>
                            </div>
                        </motion.div>
                    )}
                </AnimatePresence>

            </div>


        </>

    )
}
export function Mangas() {
    const [gameManga, setMangaMenu] = useState(false);
    return (
        <div className="relative inline-block text-left">
            <button
                className="flex items-center text-black gap-2 px-4 py-7  transition duration-200 hover:bg-[#e5e2e2]"
                onMouseEnter={() => setMangaMenu(true)}
                onMouseLeave={() => setMangaMenu(false)}
                onClick={() => setMangaMenu(true)}
            >
                <FontAwesomeIcon icon={faBook} />
                <span className="font-semibold ">Mangas</span>
            </button>
            <AnimatePresence>
                {gameManga && (
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: 20 }}
                        transition={{ duration: 0.3, ease: "easeOut" }}
                    >
                        <div
                            onMouseEnter={() => setMangaMenu(true)}
                            onMouseLeave={() => setMangaMenu(false)}
                            className="absolute flex justify-center items-center ml-[55px] transform -translate-x-1/2  w-[800px] h-[250px] bg-white shadow-xl rounded-lg z-20"
                        >
                            <p>Coming Soon...</p>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    )
}
interface HeaderProps {
    cart: any;
    totalQuantity: any; 
}
export function Cart({ cart, totalQuantity }: HeaderProps) {
    const [cartMenu, setCartMenu] = useState(false);
    const [alert, setAlert] = useState<{ message: string; type: 'success' | 'error' | 'warning' } | null>(null);

    const showAlert = (message: string, type: 'success' | 'error' | 'warning' = 'success') => {
        setAlert({ message, type });
    };

    const handleDelete = async (id: number) => {

        const delete2 = await fetch(`/cart/delete/${id}`, {
            method: 'POST',
            headers: {
                'X-CSRF-TOKEN': document.querySelector('meta[name="csrf-token"]')?.getAttribute('content') || '',
            },
        })

        if (delete2.ok) {
            showAlert('Product deleated', 'success');
            setTimeout(() => {
                    location.reload();
                }, 2000);
        }
        else {
            showAlert('ERROR', 'error')
        }
    }
    const [totalQuantities,setTotalQuantities] = useState(false);

    useEffect(() => {
        setTotalQuantities(totalQuantity !== 0);
    }, [totalQuantity]);
    return (
        <>
        
            <div className="relative inline-block text-left">

                <button
                    className="flex items-center text-black gap-2 px-4 py-7  transition duration-200 hover:bg-[#e5e2e2]"
                    onMouseEnter={() => setCartMenu(true)}
                    onMouseLeave={() => setCartMenu(false)}
                    onClick={() => setCartMenu(true)}
                >
                    <FontAwesomeIcon icon={faBook} />
                    <span className="font-semibold ">Cart</span>
                </button>
                <AnimatePresence>
                    {cartMenu && (
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: 20 }}
                            transition={{ duration: 0.3, ease: "easeOut" }}
                        >
                            <div
                                onMouseEnter={() => setCartMenu(true)}
                                onMouseLeave={() => setCartMenu(false)}
                                className="absolute flex ml-[5px] transform -translate-x-1/2 w-[400px] bg-white shadow-xl rounded-lg z-20 p-8"
                            >
                                <div className="flex flex-col gap-4">
                                    {cart.map((c, index) => (

                                        <div key={c.id}>
                                            <div className="flex items-center">
                                                <img
                                                    src={`/storage/${c.game_image}`}
                                                    alt={c.game_name}
                                                    className="w-18 h-16 object-cover rounded-md"
                                                />

                                                <p className="ml-3 font-semibold text-[16px]">{c.game_name}</p>
                                                <div className="ml-[65px]">
                                                    <p>{c.price}$</p>
                                                </div>
                                                <FontAwesomeIcon icon={faTrash} className="ml-5 cursor-pointer hover:text-red-600" onClick={() => handleDelete(c.id)} />
                                            </div>


                                            {/* Línea divisoria */}
                                            {index !== cart.length - 1 && (
                                                <div className="border-b border-gray-300 my-2" />
                                            )}
                                        </div>

                                    ))}
                                    {totalQuantities && (
                                        <p className="flex ml-[250px] font-semibold text-[18px]">Total: {totalQuantity}$</p>
                                    )}
                                    

                                </div>

                            </div>
                        </motion.div>
                    )}
                </AnimatePresence>
            </div>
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
        </>
    )
}
export function Perfil() {
    const [profile, setProfile] = useState(false);
    const [alert, setAlert] = useState<{ message: string; type: 'success' | 'error' | 'warning' } | null>(null);

    const showAlert = (message: string, type: 'success' | 'error' | 'warning' = 'success') => {
        setAlert({ message, type });
    };
    const [user, setUser] = useState<{ name: string } | null>(null);
    const handleLogout = async (e: React.FormEvent) => {
        e.preventDefault();
        try {
            const response2 = await fetch('/logout', {
                headers: {
                    'Accept': 'application/json'
                }
            })
            const data = await response2.json();
            if (data.ok) {
                showAlert('You have logged out', 'warning');
                setTimeout(() => {
                    window.location.href = '/';
                }, 1500);
            }
        }
        catch {
            showAlert('ERROR', 'error')
        }
    }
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
                    setUser({
                        name: data.user.name
                    })
                    showAlert(`Welcome ${data.user.name}`)

                }
                else {
                    setUser(null);
                    console.log('No hay usuario')
                }
            }
            catch (error) {
                console.log(error);
            }
        };
        authChecker();
    }, []);
    if (user) {
        return (

            <div className="relative inline-block text-left">

                <button
                    className="flex items-center text-black gap-2 px-4 py-7   transition duration-200 hover:bg-[#e5e2e2]"
                    onMouseEnter={() => setProfile(true)}
                    onMouseLeave={() => setProfile(false)}
                    onClick={() => setProfile(true)}
                >
                    <FontAwesomeIcon icon={faUser} />
                    <span className="font-semibold ">{user.name}</span>
                </button>
                <AnimatePresence>
                    {profile && (
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: 20 }}
                            transition={{ duration: 0.3, ease: "easeOut" }}
                        >
                            <div
                                onMouseEnter={() => setProfile(true)}
                                onMouseLeave={() => setProfile(false)}
                                className="absolute ml-[40px] transform -translate-x-1/2 w-[150px] h-[150px] bg-white shadow-xl rounded-lg z-20 flex flex-col items-center justify-center gap-y-4"
                            >
                                <a href="/profile" className="font-semibold hover:text-blue-500">Perfil</a>
                                <a href="#" onClick={handleLogout} className="font-semibold hover:text-blue-500">Cerrar Session</a>
                            </div>
                        </motion.div>
                    )}
                </AnimatePresence>
            </div>
        )

    }
    else {
        return (
            <div className="relative inline-block text-left">
                <button
                    className="flex items-center text-black gap-2 px-4 py-7   transition duration-200 hover:bg-[#e5e2e2]"
                    onMouseEnter={() => setProfile(true)}
                    onMouseLeave={() => setProfile(false)}
                    onClick={() => setProfile(true)}
                >
                    <FontAwesomeIcon icon={faUser} />
                    <span className="font-semibold ">Perfil</span>
                </button>
                <AnimatePresence>
                    {profile && (
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: 20 }}
                            transition={{ duration: 0.3, ease: "easeOut" }}
                        >
                            <div
                                onMouseEnter={() => setProfile(true)}
                                onMouseLeave={() => setProfile(false)}
                                className="absolute ml-[40px] transform -translate-x-1/2 w-[150px] h-[150px] bg-white shadow-xl rounded-lg z-20 flex flex-col items-center justify-center gap-y-4"
                            >
                                <a href="/login" className="font-semibold hover:text-blue-500">Iniciar Sesión</a>
                                <a href="/register" className="font-semibold hover:text-blue-500">Registrarse</a>
                            </div>
                        </motion.div>
                    )}
                </AnimatePresence>
            </div>
        )
    }
}

export default function Header({ cart, totalQuantity }: HeaderProps) {
    const [alert, setAlert] = useState<{ message: string; type: 'success' | 'error' | 'warning' } | null>(null);


    const showAlert = (message: string, type: 'success' | 'error' | 'warning' = 'success') => {
        setAlert({ message, type });
    };
    return (

        <div className="flex ">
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

            <div className="flex justify-center items-center ml-[800px]">
                <Juegos />
                <Mangas />
            </div>
            <div className="ml-[700px]">
                <Perfil />
                <Cart cart={cart} totalQuantity={totalQuantity} />
            </div>


        </div>
    );
}