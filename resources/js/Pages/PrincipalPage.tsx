import Header from "@/Components/Header";
import { usePage } from "@inertiajs/react";
export default function PrincipalPage(){
    const { cart } = usePage().props;
    const {totalQuantity} = usePage().props;
    return(
        <div className="">
            <Header cart={cart} totalQuantity={totalQuantity} />
            <body className="bg-[#f5f5f5]">
                <div className="flex flex-col items-center justify-center h-screen">
                    <h1 className="text-4xl font-bold mb-4">Bienvenido a la Página Principal</h1>
                    <p className="text-lg">Esta es la página principal de tu aplicación.</p>
                    <p className="text-lg">Puedes agregar más contenido aquí.</p>
                </div>
            </body>

            
        </div>
    )
}