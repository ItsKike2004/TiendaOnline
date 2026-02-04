import { faEnvelope, faKey } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { useState } from "react";
import Alert from "../../Components/Alert";
import { AnimatePresence, motion } from "framer-motion";
interface FormLogin {
    email: string;
    password: string;
}
export default function Login() {
    const [data, setData] = useState<FormLogin>({
        email: '',
        password: ''
    });
    const [alert, setAlert] = useState<{ message: string; type: 'success' | 'error' | 'warning' } | null>(null);

    const showAlert = (message: string, type: 'success' | 'error' | 'warning' = 'success') => {
        setAlert({ message, type });
    };
    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const { name, value } = e.target;
        setData((prevData) => ({
            ...prevData,
            [name]: value,
        }));
    };
    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        try {
            const response = await fetch('/api/login', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'Accept': 'application/json', // 👈 Asegurar que Laravel devuelve JSON
                    'X-CSRF-TOKEN': document.querySelector('meta[name="csrf-token"]')?.getAttribute('content') || '',
                },
                body: JSON.stringify(data)
            })
            if (response.ok) {
                showAlert('Logged Successfully', 'success');
                setTimeout(() => {
                    window.location.href = '/';
                }, 1500);

            }
            else {
                showAlert('Email or Password are Incorrect', 'warning')
            }
        }
        catch {
            showAlert('Error processing the application', 'error')
        }
    }

    return (
        <body className="bg-[#f5f5f5]">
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
            <div className="flex justify-center items-center h-screen">

                <form onSubmit={handleSubmit} className="flex flex-col justify-center radius-xl items-center bg-white shadow-lg rounded-lg p-8 w-[400px]">

                    <h1 className="font-semibold text-[22px] p-6">Login</h1><br></br>


                    <div className="flex items-center mt-4 border-b-2">
                        <FontAwesomeIcon icon={faEnvelope} className="text-2xl mr-2 mt-2" />
                        <input
                            onChange={handleChange}
                            type="email"
                            value={data.email}
                            placeholder="Email"
                            name="email"
                            className="border-b-2  border-none  border-black w-full py-2 px-1 focus:border-blue-500"
                        />
                    </div>
                    <div className="flex items-center mt-4 border-b-2">
                        <FontAwesomeIcon icon={faKey} className="text-2xl mr-2 mt-2" />
                        <input
                            onChange={handleChange}
                            value={data.password}
                            name="password"
                            type="password"
                            placeholder="Password"
                            className="border-b-2  border-none  border-black w-full py-2 px-1 focus:border-blue-500"
                        />
                    </div>
                    <button className=" border-2 border-solid border-black w-full h-8 mt-6 rounded-xl">
                        Send
                    </button>
                </form>
            </div>
        </body>
    )
}