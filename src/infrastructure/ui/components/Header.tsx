import { useAuth } from "../context/AuthContext";
import { MainConverter } from "../../adapters/converters/MainConverter";

interface HeaderProps {
    readonly title: string;
    readonly dotColor?: string;
}

export function Header({ 
    title, 
    dotColor = "bg-emerald-500" 
}: HeaderProps) {
    const { user, logout } = useAuth();
    const userDto = user ? MainConverter.toUserDto(user) : null;

    return (
        <header className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-6 mb-12 bg-white p-6 rounded-2xl border border-slate-200 shadow-lg relative overflow-hidden">
            {/* Blue accent bar */}
            <div className="absolute top-0 left-0 w-full h-[3px] bg-blue-600" />
            
            <div className="relative">
                <h1 className={`text-3xl font-black text-blue-900 tracking-tight`}>
                    {title}
                </h1>
                <div className="mt-2 flex items-center gap-4 text-slate-500">
                    <p className="flex items-center gap-2">
                        <span className={`w-2.5 h-2.5 rounded-full ${dotColor}`} />
                        <span className="font-semibold text-slate-700">{userDto?.username}</span>
                    </p>
                    <span className="text-slate-300">|</span>
                    <p className="px-2 py-0.5 rounded-md bg-blue-50 text-blue-700 text-[10px] font-bold uppercase tracking-wider border border-blue-100">
                        {userDto?.rol}
                    </p>
                </div>
            </div>
            <button 
                onClick={logout}
                className="w-full sm:w-auto px-6 py-2.5 rounded-xl bg-slate-100 text-slate-600 hover:bg-red-50 hover:text-red-600 border border-slate-200 hover:border-red-200 transition-all duration-300 font-bold flex items-center justify-center gap-2 group"
            >
                <span>Cerrar sesión</span>
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 group-hover:translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
                </svg>
            </button>
        </header>
    );
}
