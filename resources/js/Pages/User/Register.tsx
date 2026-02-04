import { faEnvelope, faImage, faKey, faSignature } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { useState } from "react";

interface FormDataState {
    Name: string;
    Email: string;
    Password: string;
}

export default function Register() {
    const [data, setData] = useState<FormDataState>({
        Name: '',
        Email: '',
        Password: ''
    });
    const [image, setImage] = useState<File | null>(null); // 👈 Nuevo estado para la imagen

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const { name, value } = e.target;
        setData((prevData) => ({
            ...prevData,
            [name]: value,
        }));
    };

    const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        if (e.target.files && e.target.files[0]) {
            setImage(e.target.files[0]);
        }
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();

        const formData = new FormData();
        formData.append('Name', data.Name);
        formData.append('Email', data.Email);
        formData.append('Password', data.Password);
        if (image) {
            formData.append('image', image);
        }

        try {
            const response = await fetch('/api/register', {
                method: 'POST',
                headers: {
                    'X-CSRF-TOKEN': document.querySelector('meta[name="csrf-token"]')?.getAttribute('content') || '',
                },
                body: formData
            });

            if (response.ok) {
                alert('User created successfully');
                window.location.href = '/';
            } else {
                alert('Error creating the user');
            }
        } catch {
            alert('Error processing the application');
        }
    };

    return (
        <body className="bg-[#f5f5f5]">

            <div className="flex justify-center items-center h-screen">

                <form onSubmit={handleSubmit} className="flex flex-col justify-center radius-xl items-center bg-white shadow-lg rounded-lg p-8 w-[400px]">
                    <h1 className="font-semibold text-[22px] p-6">Register</h1><br></br>
                    <div className="flex items-center mt-4 border-b-2">
                        <FontAwesomeIcon icon={faSignature} className="text-2xl mr-2 mt-2" />
                        <input
                            onChange={handleChange}
                            type="text"
                            placeholder="Name"
                            name="Name"
                            value={data.Name}
                            className="border-b-2 border-none  border-black w-full py-2 px-1 focus:border-blue-500"
                        />
                    </div>

                    <div className="flex items-center mt-4 border-b-2">
                        <FontAwesomeIcon icon={faEnvelope} className="text-2xl mr-2 mt-2" />
                        <input
                            onChange={handleChange}
                            type="email"
                            value={data.Email}
                            placeholder="Email"
                            name="Email"
                            className="border-b-2  border-none  border-black w-full py-2 px-1 focus:border-blue-500"
                        />
                    </div>
                    <div className="flex items-center mt-4 border-b-2">
                        <FontAwesomeIcon icon={faKey} className="text-2xl mr-2 mt-2" />
                        <input
                            onChange={handleChange}
                            value={data.Password}
                            name="Password"
                            type="password"
                            placeholder="Password"
                            className="border-b-2  border-none  border-black w-full py-2 px-1 focus:border-blue-500"
                        />
                    </div>
                    <div className="flex items-center mt-4 ml-14 border-none">
                        <FontAwesomeIcon icon={faImage} className="mr-3 text-2xl" />
                        <input type="file" name="image" onChange={handleImageChange} />
                    </div>
                    <button className=" border-2 border-solid border-black w-full h-8 mt-6 rounded-xl">
                        Send
                    </button>
                </form>
            </div>
        </body>
    )
}
