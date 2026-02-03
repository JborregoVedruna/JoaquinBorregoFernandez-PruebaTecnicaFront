import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import type { LoginRequestDTO } from "../../adapters/dto/AuthDTO";
import { useForm } from "react-hook-form";

export function LoginPage() {    
    const context = useAuth();
    const navigate = useNavigate();
    
    const { register, handleSubmit, formState: { errors } } = useForm<LoginRequestDTO>();

    useEffect(() => {
        if (context.user?.rol) {
            console.log("Detectado usuario con rol:", context.user.rol);
            switch (context.user.rol) {
                case 'ROLE_CUSTOMER': navigate("/customer"); break;
                case 'ROLE_MANAGER': navigate("/manager"); break;
                case 'ROLE_SYSTEM': navigate("/system"); break;
                default: console.warn("Rol no reconocido:", context.user.rol);
            }
        }
    }, [context.user, navigate]);
    
    const onSubmit = (data: LoginRequestDTO) => {
        context.login(data);
    }

    return (
        <div className="min-h-screen w-full flex bg-white py-12 px-4 sm:px-6 lg:px-8">
            <div className="max-w-7xl mx-auto flex w-full bg-white shadow-2xl rounded-3xl overflow-hidden border border-slate-100">
                {/* Left Panel - Immersive Content (Visible on Desktop) */}
                <div className="hidden lg:flex lg:w-1/2 bg-blue-900 relative items-center justify-center p-20 overflow-hidden">
                    <div className="absolute top-0 right-0 w-64 h-64 bg-blue-800 rounded-full -mr-32 -mt-32 opacity-50" />
                    <div className="absolute bottom-0 left-0 w-96 h-96 bg-blue-800 rounded-full -ml-48 -mb-48 opacity-30" />
                    
                    <div className="relative z-10 text-white space-y-8 max-w-lg">
                        <div className="text-5xl font-black tracking-tighter flex items-center gap-2">
                            <span>CaixaBank</span>
                            <div className="w-4 h-4 bg-yellow-400 rounded-full mt-3" />
                        </div>
                        <h1 className="text-4xl font-bold leading-tight">Tu banco online, estés donde estés.</h1>
                        <p className="text-blue-200 text-lg font-medium">Gestiona tus finanzas con la máxima seguridad y comodidad. Accede a todas tus cuentas y solicita préstamos en segundos.</p>
                    </div>
                </div>

                {/* Right Panel - Form */}
                <div className="w-full lg:w-1/2 flex items-center justify-center p-8 md:p-16 bg-slate-50 lg:bg-white relative">
                    <div className="max-w-md w-full relative">
                        <div className="bg-white lg:bg-transparent border border-slate-200 lg:border-none p-8 md:p-10 lg:p-0 rounded-3xl shadow-2xl lg:shadow-none shadow-blue-900/10">
                            <div className="text-center lg:text-left mb-10">
                                <h2 className="text-2xl font-black text-blue-900 lg:text-3xl mb-2">Bienvenido de nuevo</h2>
                                <p className="text-slate-500 text-sm font-medium">Introduce tus claves para entrar en tu área personal</p>
                            </div>

                            <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
                                <div className="space-y-2">
                                    <label className="text-xs font-black uppercase tracking-widest text-blue-900/60 ml-1">Usuario</label>
                                    <input 
                                        {...register("username", { 
                                            required: "El usuario es obligatorio",
                                            minLength: { value: 3, message: "Mínimo 3 caracteres" },
                                            maxLength: { value: 45, message: "Máximo 45 caracteres" }
                                        })}
                                        className={`w-full bg-slate-50 border ${errors.username ? 'border-red-500' : 'border-slate-200'} text-slate-900 px-4 py-4 rounded-xl focus:border-blue-600 outline-none transition-all placeholder:text-slate-400 font-medium`}
                                        placeholder="Introduce tu usuario"
                                    />
                                    {errors.username && <p className="text-red-500 text-[10px] font-bold ml-1 uppercase">{errors.username.message}</p>}
                                </div>

                                <div className="space-y-2">
                                    <label className="text-xs font-black uppercase tracking-widest text-blue-900/60 ml-1">Contraseña</label>
                                    <input 
                                        type="password"
                                        {...register("password", { required: "La contraseña es obligatoria" })}
                                        className={`w-full bg-slate-50 border ${errors.password ? 'border-red-500' : 'border-slate-200'} text-slate-900 px-4 py-4 rounded-xl focus:border-blue-600 outline-none transition-all placeholder:text-slate-400 font-medium`}
                                        placeholder="••••••••"
                                    />
                                    {errors.password && <p className="text-red-500 text-[10px] font-bold ml-1 uppercase">{errors.password.message}</p>}
                                </div>

                                <button 
                                    type="submit" 
                                    className="w-full bg-blue-50 text-blue-600 border border-blue-200 font-bold py-4 px-4 rounded-full shadow-lg shadow-blue-600/5 hover:bg-blue-100 hover:border-blue-600 transform active:scale-[0.98] transition-all duration-300 mt-4 flex items-center justify-center gap-3 group"
                                >
                                    <span className="text-base font-black uppercase tracking-widest text-blue-600">Entrar</span>
                                    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-blue-600/80 group-hover:translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                                    </svg>
                                </button>
                            </form>
                            
                            <div className="mt-8 text-center pt-6 border-t border-slate-100 lg:text-left lg:border-none">
                                <p className="text-slate-500 text-sm font-medium">
                                    ¿Aún no eres cliente? <a href="/register" className="text-blue-600 hover:text-blue-700 font-bold transition-colors underline-offset-4 hover:underline">Hazte cliente ahora</a>
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
