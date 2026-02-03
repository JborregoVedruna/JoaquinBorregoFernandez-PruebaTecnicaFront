import { useEffect, useState } from "react";
import { Header } from "../components/Header";
import { useAuth } from "../context/AuthContext";
import ApiRequestAdapter from "../../adapters/api/ApiRequestAdapter";
import type { LoanApplicationModel } from "../../../domain/model/LoanApplicationModel";
import { LoanStatusEnum } from "../../../domain/model/LoanApplicationModel";
import type { UserModel } from "../../../domain/model/UserModel";
import { useForm } from "react-hook-form";
import type { LoanApplicationInput, LoanApplicationOutput } from "../../adapters/dto/LoanApplicationDTO";
import { MainConverter } from "../../adapters/converters/MainConverter";

const apiRequestAdapter = new ApiRequestAdapter();

export function CustomerPage() {
    const { accessToken } = useAuth();
    const [profile, setProfile] = useState<UserModel | null>(null);
    const [loading, setLoading] = useState(false);
    const [message, setMessage] = useState<{ type: 'success' | 'error', text: string } | null>(null);
    const [loanResult, setLoanResult] = useState<LoanApplicationOutput | null>(null);
    
    const { register, handleSubmit, reset, formState: { errors } } = useForm<LoanApplicationInput>({
        defaultValues: {
            currency: "EUR"
        }
    });

    useEffect(() => {
        if (accessToken) {
            apiRequestAdapter.getMyProfile()
                .then(setProfile)
                .catch(console.error);
        }
    }, [accessToken]);

    const onLoanSubmit = async (data: LoanApplicationInput) => {
        if (!accessToken || !profile) return;

        setLoading(true);
        setMessage(null);
        setLoanResult(null);

        const loanRequest: LoanApplicationModel = {
            uuid: "" as any,
            requestedAmount: data.requestedAmount,
            currency: data.currency,
            createdDate: new Date().toISOString(),
            status: LoanStatusEnum.PENDING,
            userModel: profile
        };

        try {
            const resultModel = await apiRequestAdapter.requestLoan(loanRequest);
            setLoanResult(MainConverter.toLoanApplicationOutput(resultModel));
            setMessage({ type: 'success', text: 'Solicitud enviada correctamente' });
            reset();
            const updatedUser = await apiRequestAdapter.getMyProfile();
            setProfile(updatedUser);
        } catch (err: any) {
            const errorMsg = err.response?.data?.message || err.response?.data?.error || 'Error al solicitar el préstamo';
            setMessage({ type: 'error', text: errorMsg });
            console.error(err);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen w-full bg-slate-50 text-slate-900 font-sans">
            <div className="w-full mx-auto p-4 md:p-8 lg:p-12">
                <Header title={`Hola, ${profile?.username || 'Bienvenido'}`} />

                <main className="w-full space-y-10">
                    <section className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
                        {/* Profile Section */}
                        <div className="bg-white border border-slate-200 rounded-[32px] p-8 md:p-10 shadow-sm hover:shadow-md transition-shadow duration-300">
                            <h2 className="text-2xl font-black mb-8 flex items-center gap-4 text-blue-900 tracking-tight">
                                <span className="p-3.5 bg-blue-50 rounded-2xl text-blue-600 shadow-sm">
                                    <svg xmlns="http://www.w3.org/2000/svg" className="h-7 w-7" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                                    </svg>
                                </span>
                                <span>Mi Perfil Personal</span>
                            </h2>
                            <div className="grid grid-cols-1 sm:grid-cols-3 gap-10">
                                <div className="space-y-1">
                                    <p className="text-[10px] font-black uppercase tracking-widest text-slate-400 opacity-80">Usuario</p>
                                    <p className="text-xl font-bold text-blue-900/80">{profile?.username || '---'}</p>
                                </div>
                                <div className="space-y-1">
                                    <p className="text-[10px] font-black uppercase tracking-widest text-slate-400 opacity-80">Documento DNI</p>
                                    <p className="text-xl font-bold text-blue-900/80">{profile?.userDni || '---'}</p>
                                </div>
                                <div className="space-y-1">
                                    <p className="text-[10px] font-black uppercase tracking-widest text-slate-400 opacity-80">Tipo de Cuenta</p>
                                    <p className="px-3 py-1 bg-blue-50 text-blue-700 text-[10px] font-black rounded-lg border border-blue-100 inline-block uppercase tracking-wider">
                                        {profile?.rol?.replace('ROLE_', '') || '---'}
                                    </p>
                                </div>
                            </div>
                        </div>
                        
                        {/* Request Loan Form */}
                        <div className="bg-linear-to-br from-blue-600 to-blue-800 p-8 md:p-12 rounded-[40px] text-white shadow-2xl shadow-blue-900/20 relative overflow-hidden group">
                            <div className="absolute top-0 right-0 w-64 h-64 bg-white/5 rounded-full -mr-32 -mt-32 blur-3xl group-hover:bg-white/10 transition-colors duration-700" />
                            <div className="absolute bottom-0 left-0 w-48 h-48 bg-blue-400/10 rounded-full -ml-24 -mb-24 blur-2xl" />
                            
                            <div className="relative z-10 w-full">
                                <h3 className="text-3xl md:text-5xl font-black mb-4 tracking-tight">¿Necesitas financiación inmediata?</h3>
                                <p className="text-blue-100/80 mb-12 text-lg md:text-xl font-medium w-full">Solicita tu préstamo en segundos con las mejores condiciones del mercado. Respuesta garantizada en 24h.</p>
                                
                                <form onSubmit={handleSubmit(onLoanSubmit)} className="w-full space-y-8">
                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                        <div className="space-y-3">
                                            <label htmlFor="requestedAmount" className="text-[11px] font-black uppercase tracking-widest text-blue-100/90 ml-1">
                                                Cantidad (Monto)
                                            </label>
                                            <div className="relative">
                                                <input 
                                                    id="requestedAmount"
                                                    type="number" 
                                                    step="0.01"
                                                    {...register("requestedAmount", { 
                                                        required: "La cantidad es obligatoria",
                                                        min: { value: 1, message: "Mínimo 1€" },
                                                        valueAsNumber: true,
                                                        validate: (v) => {
                                                            const parts = v.toString().split('.');
                                                            if (parts[0].length > 13) return "Máximo 13 dígitos enteros";
                                                            if (parts[1] && parts[1].length > 2) return "Máximo 2 decimales";
                                                            return true;
                                                        }
                                                    })}
                                                    className={`w-full bg-white/10 border-2 ${errors.requestedAmount ? 'border-red-400' : 'border-white/20'} text-white px-6 py-4 rounded-2xl focus:bg-white/20 focus:border-white/40 outline-none transition-all placeholder:text-blue-100/30 font-black text-xl`}
                                                    placeholder="0.00"
                                                />
                                            </div>
                                            {errors.requestedAmount && (
                                                <p className="text-red-300 text-[10px] font-black mt-2 p-2 bg-red-900/20 rounded-lg inline-block uppercase tracking-wider">
                                                    {errors.requestedAmount.message}
                                                </p>
                                            )}
                                        </div>

                                        <div className="space-y-3">
                                            <label htmlFor="currency" className="text-[11px] font-black uppercase tracking-widest text-blue-100/90 ml-1">
                                                Moneda (ISO)
                                            </label>
                                            <input 
                                                id="currency"
                                                type="text"
                                                {...register("currency", { 
                                                    required: "La moneda es obligatoria",
                                                    minLength: { value: 3, message: "Debe tener 3 caracteres" },
                                                    maxLength: { value: 3, message: "Debe tener 3 caracteres" },
                                                    pattern: { value: /^[A-Z]{3}$/i, message: "Formato inválido (Ej: EUR)" }
                                                })}
                                                onInput={(e) => (e.currentTarget.value = e.currentTarget.value.toUpperCase())}
                                                className={`w-full bg-white/10 border-2 ${errors.currency ? 'border-red-400' : 'border-white/20'} text-white px-6 py-4 rounded-2xl focus:bg-white/20 focus:border-white/40 outline-none transition-all font-black text-xl placeholder:text-blue-100/20`}
                                                placeholder="EUR"
                                                maxLength={3}
                                            />
                                            {errors.currency && (
                                                <p className="text-red-300 text-[10px] font-black mt-2 p-2 bg-red-900/20 rounded-lg inline-block uppercase tracking-wider">
                                                    {errors.currency.message}
                                                </p>
                                            )}
                                        </div>
                                    </div>

                                    <button 
                                        type="submit"
                                        disabled={loading}
                                        className="w-full md:w-max bg-white text-blue-700 py-5 px-12 rounded-2xl font-black text-lg hover:bg-blue-50 transform hover:scale-[1.02] active:scale-[0.98] transition-all shadow-xl shadow-blue-900/40 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-4"
                                    >
                                        {loading ? (
                                            <>
                                                <svg className="animate-spin h-5 w-5 text-blue-600" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                                                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                                                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                                                </svg>
                                                <span>Procesando...</span>
                                            </>
                                        ) : (
                                            <>
                                                <span>Solicitar Préstamo Ahora</span>
                                                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                                                </svg>
                                            </>
                                        )}
                                    </button>
                                    
                                    {message && (
                                        <div className={`text-sm font-bold mt-4 p-4 rounded-2xl animate-in zoom-in-95 duration-300 flex items-center gap-3 ${
                                            message.type === 'success' ? 'bg-emerald-500/20 text-emerald-100 border border-emerald-500/30' : 'bg-red-500/20 text-red-100 border border-red-500/30'
                                        }`}>
                                            <div className={`w-2 h-2 rounded-full ${message.type === 'success' ? 'bg-emerald-400' : 'bg-red-400'} animate-pulse`} />
                                            {message.text}
                                        </div>
                                    )}

                                    {loanResult && (
                                        <div className="mt-12 p-10 bg-white/10 border border-white/20 rounded-[40px] space-y-8 animate-in slide-in-from-top-6 duration-700 backdrop-blur-md w-full">
                                            <div className="flex items-center justify-between pb-6 border-b border-white/10">
                                                <p className="text-xs font-black uppercase tracking-[0.3em] text-blue-100/70">Confirmación de Solicitud</p>
                                                <div className="bg-emerald-500/20 text-emerald-300 px-4 py-1.5 rounded-full text-[10px] font-black uppercase tracking-widest border border-emerald-500/30">
                                                    Procesada con éxito
                                                </div>
                                            </div>
                                            
                                            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
                                                <div className="space-y-2">
                                                    <p className="text-[11px] font-bold text-blue-100/40 uppercase tracking-wider">ID Seguimiento</p>
                                                    <p className="text-sm font-mono font-bold text-white break-all bg-white/5 p-3 rounded-xl border border-white/5">{loanResult.uuid}</p>
                                                </div>
                                                <div className="space-y-2">
                                                    <p className="text-[11px] font-bold text-blue-100/40 uppercase tracking-wider">Estado Actual</p>
                                                    <p className="text-xl font-black text-amber-400 flex items-center gap-3">
                                                        <span className="w-2.5 h-2.5 bg-amber-400 rounded-full animate-pulse shadow-[0_0_8px_rgba(251,191,36,0.5)]" />
                                                        {loanResult.status}
                                                    </p>
                                                </div>
                                                <div className="space-y-2">
                                                    <p className="text-[11px] font-bold text-blue-100/40 uppercase tracking-wider">Monto Solicitado</p>
                                                    <p className="text-3xl font-black text-white">{new Intl.NumberFormat('es-ES').format(loanResult.requestedAmount)} <span className="text-blue-200 text-xl">{loanResult.currency}</span></p>
                                                </div>
                                                <div className="space-y-2">
                                                    <p className="text-[11px] font-bold text-blue-100/40 uppercase tracking-wider">Fecha de Registro</p>
                                                    <p className="text-xl font-bold text-white">{new Date(loanResult.createdDate).toLocaleDateString(undefined, { day: 'numeric', month: 'long', year: 'numeric' })}</p>
                                                </div>
                                            </div>
                                            
                                            <div className="pt-6 flex justify-end">
                                                <button 
                                                    onClick={() => setLoanResult(null)} 
                                                    className="bg-white text-blue-700 py-5 px-12 rounded-2xl font-black text-lg hover:bg-blue-50 transform hover:scale-[1.02] active:scale-[0.98] transition-all shadow-xl shadow-blue-900/40"
                                                >
                                                    Nueva Operación
                                                </button>
                                            </div>
                                        </div>
                                    )}
                                </form>
                            </div>
                        </div>
                    </section>
                </main>
            </div>
        </div>
    );
}
