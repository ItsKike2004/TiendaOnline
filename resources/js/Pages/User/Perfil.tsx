import HeaderProfile from "../../Components/HeaderProfile";
import { useState } from "react";
import ProfileUser from "./PerfilPage/Profile";
import PurchaseUser from "./PerfilPage/Purchase";

export default function Perfil() {
    const [activeView, setActiveView] = useState<'profile' | 'purchases' | null>(null);

    return (
        <>
            <HeaderProfile onSelect={(view) => setActiveView(view)} />
            
            <div className="min-h-screen flex items-center justify-center bg-gray-100">
                {activeView === 'profile' && (
                    <ProfileUser/>
                )}

                {activeView === 'purchases' && (
                  <PurchaseUser />
                )}
            </div>
        </>
    );
}
