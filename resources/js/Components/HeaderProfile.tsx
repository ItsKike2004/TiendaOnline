import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faGamepad, faBook, faUser, faArrowLeft } from '@fortawesome/free-solid-svg-icons'
import { faPlaystation, faSteam, faXbox } from '@fortawesome/free-brands-svg-icons'
import { faDesktop } from '@fortawesome/free-solid-svg-icons'
import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from "framer-motion";
import Alert from './Alert';

export function Profile({ onClick }: { onClick: () => void }) {
    return (
        <div className="relative inline-block text-left">
            <button
                onClick={onClick}
                className="flex text-black items-center gap-2 px-4 py-7 transition duration-200 hover:bg-[#e5e2e2]"
            >
                <span className="font-semibold ">Profile</span>
            </button>
        </div>
    );
}

export function Purchase({ onClick }: { onClick: () => void }) {
    return (
        <div className="relative inline-block text-left">
            <button
                onClick={onClick}
                className="flex text-black items-center gap-2 px-4 py-7 transition duration-200 hover:bg-[#e5e2e2]"
            >
                <span className="font-semibold ">Purchases</span>
            </button>
        </div>
    );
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
        try{
            const response2 = await fetch('/logout',{
                headers:{
                    'Accept':'application/json' 
                }
            })
            const data = await response2.json();
            if(data.ok){
                showAlert('You have logged out','warning');
                setTimeout(() => {
                    window.location.href = '/';
                }, 1500);
            }
        }
        catch{
            showAlert('ERROR','error')
        }
    }
    useEffect(() => {
        const authChecker = async () => {
            try{
                const response = await fetch('/check-auth',{
                    headers: {
                        'Accept':'application/json'
                    }
                    
                })
                const data = await response.json();
                if(data.authenticated){
                    setUser({
                        name: data.user.name
                    })
                    showAlert(`Welcome ${data.user.name}`)
                    
                }
                else{
                    setUser(null);
                    console.log('No hay usuario')
                }
            }
            catch(error){
                console.log(error);
            }
        };
        authChecker();
    },[]);
    if(user){
        return(
            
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
    else{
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

export default function HeaderProfile({ onSelect }: { onSelect: (view: 'profile' | 'purchases') => void }) {  //Principal
    const [alert, setAlert] = useState<{ message: string; type: 'success' | 'error' | 'warning' } | null>(null);
  

 
    const showAlert = (message: string, type: 'success' | 'error' | 'warning' = 'success') => {
        setAlert({ message, type });
    };
    return (
        
        <div className="flex ">
            
            <div className="flex items-center ml-5">
                <FontAwesomeIcon icon={faArrowLeft} />
                <a href="/" className="font-semibold hover:text-blue-500">Atras</a>
            </div>
            <div className="flex justify-center items-center ml-[800px]">
                <Profile onClick={() => onSelect('profile')} />
                <Purchase onClick={() => onSelect('purchases')} />
            </div>
            <div className="ml-[700px]">
                <Perfil />
            </div>


        </div>
    );
}