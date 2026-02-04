import { AlertCircle, AlertTriangle, CheckCircle } from 'lucide-react';
import { useEffect } from 'react';
interface Alert{
    message:string;
    type?:'success'| 'error' | 'warning';
    onClose: () => void;
    className?: string;
}
export default function Alert({message,type = 'success', onClose,className}: Alert){
    useEffect(() => {
        const timer = setTimeout(onClose,3000);
        return () => clearTimeout(timer);
    }, [onClose]);
    const bgColor = {
        success: 'bg-green-500',
        error: 'bg-red-500',
        warning: 'bg-yellow-500',
    }[type];
    return(
        <div className={`${bgColor} ${className}`}>
            <div className="flex items-center space-x-2">
            {type === 'success' && <CheckCircle className="w-5 h-5 text-white" />}
            {type === 'error' && <AlertTriangle className="w-5 h-5 text-white" />}
            {type === 'warning' && <AlertCircle className="w-5 h-5 text-white" />}
                <span>{message}</span>
            </div>
        </div>
    );
}