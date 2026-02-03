import { useState } from "react";
import { Header } from "../components/Header";
import { useAuth } from "../context/AuthContext";
import ApiRequestAdapter from "../../adapters/api/ApiRequestAdapter";
import type { LoanApplicationModel, LoanStatus } from "../../../domain/model/LoanApplicationModel";
import { LoanStatusEnum } from "../../../domain/model/LoanApplicationModel";
import type { Uuid } from "../../../domain/model/Types";

const apiRequestAdapter = new ApiRequestAdapter();

export function ManagerPage() {
    const { accessToken } = useAuth();
    const [loanId, setLoanId] = useState<string>("");
    const [loan, setLoan] = useState<LoanApplicationModel | null>(null);
    const [loading, setLoading] = useState(false);
    const [message, setMessage] = useState<{ type: 'success' | 'error', text: string } | null>(null);

    const handleSearch = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!accessToken || !loanId) return;

        setLoading(true);
        setMessage(null);
        setLoan(null);

        try {
            const data = await apiRequestAdapter.getLoanById(loanId as Uuid);
            setLoan(data);
        } catch (error) {
            setMessage({ type: 'error', text: 'No se encontró la solicitud o hubo un error' });
            console.error(error);
        } finally {
            setLoading(false);
        }
    };

    const handleStatusChange = async (newStatus: LoanStatus) => {
        if (!accessToken || !loan) return;

        setLoading(true);
        setMessage(null);

        try {
            const updatedLoan = await apiRequestAdapter.changeLoanStatus(loan.uuid, newStatus);
            setLoan(updatedLoan);
            setMessage({ type: 'success', text: `Estado cambiado a ${newStatus} correctamente` });
        } catch (error) {
            setMessage({ type: 'error', text: 'Error al cambiar el estado' });
            console.error(error);
        } finally {
            setLoading(false);
        }
    };

    const getAvailableStatuses = (currentStatus: LoanStatus): LoanStatus[] => {
        if (currentStatus === LoanStatusEnum.PENDING) {
            return [LoanStatusEnum.APPROVED, LoanStatusEnum.REJECTED];
        }
        if (currentStatus === LoanStatusEnum.APPROVED) {
            return [LoanStatusEnum.CANCELLED];
        }
        return [];
    };

    return (
        <div className="min-h-screen w-full bg-slate-50 text-slate-900 font-sans">
            <div className="w-full mx-auto p-4 md:p-8 lg:p-12">
                <Header 
                    title="Panel de Operaciones" 
                    dotColor="bg-blue-600"
                />

                <main className="space-y-8">
                    {/* Search Section */}
                    <section className="bg-white border border-slate-200 rounded-[32px] p-8 shadow-sm">
                        <h2 className="text-xl font-black mb-6 text-blue-900 flex items-center gap-3">
                            <span className="p-2 bg-blue-50 rounded-xl text-blue-600">
                                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                                </svg>
                            </span>
                            Buscar Solicitud
                        </h2>
                        <form onSubmit={handleSearch} className="flex gap-4">
                            <div className="flex-1">
                                <input 
                                    type="text" 
                                    value={loanId}
                                    onChange={(e) => setLoanId(e.target.value)}
                                    placeholder="Introduce el UUID de la solicitud"
                                    className="w-full bg-slate-50 border border-slate-200 text-slate-900 px-6 py-4 rounded-2xl focus:border-blue-600 focus:ring-2 focus:ring-blue-600/10 outline-none transition-all font-medium"
                                />
                            </div>
                                <button 
                                    type="submit"
                                    disabled={loading || !loanId}
                                    className="bg-blue-50 text-blue-600 border border-blue-200 px-8 py-4 rounded-2xl font-black hover:bg-blue-100 hover:border-blue-600 disabled:opacity-50 transition-all flex items-center justify-center"
                                >
                                    <span className="text-blue-600 uppercase tracking-widest text-xs">{loading && !loan ? 'Buscando...' : 'Buscar'}</span>
                                </button>
                        </form>
                        {message && message.type === 'error' && (
                            <p className="text-red-600 text-sm font-bold mt-4">{message.text}</p>
                        )}
                    </section>

                    {/* Loan Details & Management */}
                    {loan ? (
                        <section className="bg-white border border-slate-200 rounded-[32px] overflow-hidden shadow-sm animate-in fade-in slide-in-from-bottom-4 duration-500">
                            <div className="p-8 border-b border-slate-100 bg-slate-50/50 flex justify-between items-center">
                                <div>
                                    <h2 className="font-black text-xl text-blue-900">Detalles de la Solicitud</h2>
                                    <p className="text-xs text-slate-400 font-bold uppercase tracking-widest mt-1">ID: {loan.uuid}</p>
                                </div>
                                <span className={`px-6 py-2 rounded-2xl text-xs font-black ${
                                    loan.status === LoanStatusEnum.APPROVED ? 'bg-emerald-100 text-emerald-700' :
                                    loan.status === LoanStatusEnum.REJECTED ? 'bg-red-100 text-red-700' :
                                    loan.status === LoanStatusEnum.CANCELLED ? 'bg-slate-200 text-slate-600' :
                                    'bg-blue-100 text-blue-700'
                                }`}>
                                    {loan.status}
                                </span>
                            </div>
                            
                            <div className="p-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                                <div>
                                    <p className="text-[10px] font-black uppercase tracking-widest text-slate-400 mb-1">Cliente</p>
                                    <p className="text-lg font-bold text-slate-700">{loan.userModel.username}</p>
                                    <p className="text-sm text-slate-400">{loan.userModel.userDni}</p>
                                </div>
                                <div>
                                    <p className="text-[10px] font-black uppercase tracking-widest text-slate-400 mb-1">CANTIDAD Y MONEDA</p>
                                    <p className="text-2xl font-black text-blue-900">{loan.requestedAmount} {loan.currency}</p>
                                </div>
                                <div>
                                    <p className="text-[10px] font-black uppercase tracking-widest text-slate-400 mb-1">FECHA SOLICITUD</p>
                                    <p className="text-lg font-bold text-slate-700">{new Date(loan.createdDate).toLocaleString()}</p>
                                </div>
                            </div>

                            <div className="p-8 bg-blue-50/30 border-t border-slate-100 flex flex-col md:flex-row md:items-center justify-between gap-6">
                                <div>
                                    <h3 className="font-black text-blue-900">Gestionar Estado</h3>
                                    <p className="text-xs text-slate-500 font-medium">Cambia el estado de la solicitud según la normativa.</p>
                                </div>
                                
                                <div className="flex gap-4 items-center">
                                    {getAvailableStatuses(loan.status).length > 0 ? (
                                        <div className="flex gap-2">
                                            {getAvailableStatuses(loan.status).map((status) => (
                                                <button
                                                    key={status}
                                                    onClick={() => handleStatusChange(status)}
                                                    disabled={loading}
                                                    className={`px-6 py-3 rounded-xl font-black text-xs transition-all border ${
                                                        status === LoanStatusEnum.APPROVED ? 'text-emerald-600 bg-emerald-50 border-emerald-100 hover:bg-emerald-100 hover:border-emerald-600' :
                                                        status === LoanStatusEnum.REJECTED ? 'text-red-600 bg-red-50 border-red-100 hover:bg-red-100 hover:border-red-600' :
                                                        'text-slate-600 bg-slate-50 border-slate-200 hover:bg-slate-100 hover:border-slate-600'
                                                    } disabled:opacity-50`}
                                                >
                                                    {status === LoanStatusEnum.APPROVED ? 'APROBAR' : 
                                                     status === LoanStatusEnum.REJECTED ? 'RECHAZAR' : 'CANCELAR'}
                                                </button>
                                            ))}
                                        </div>
                                    ) : (
                                        <p className="text-xs font-bold text-slate-400 italic">No hay acciones disponibles para este estado</p>
                                    )}
                                </div>
                            </div>
                            {message && message.type === 'success' && (
                                <div className="px-8 pb-8">
                                    <p className="bg-emerald-50 text-emerald-700 p-4 rounded-2xl text-sm font-bold flex items-center gap-2">
                                        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                                            <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                                        </svg>
                                        {message.text}
                                    </p>
                                </div>
                            )}
                        </section>
                    ) : (
                        <div className="p-20 text-center bg-white border border-slate-200 rounded-[40px] shadow-sm">
                            <div className="mx-auto w-24 h-24 bg-slate-50 rounded-[32px] flex items-center justify-center mb-6">
                                <svg xmlns="http://www.w3.org/2000/svg" className="h-10 w-10 text-slate-200" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                                </svg>
                            </div>
                            <h3 className="text-slate-400 font-black text-xl">Busca una solicitud para gestionarla</h3>
                            <p className="text-slate-400 text-sm mt-1">Podrás ver los detalles y actualizar el estado.</p>
                        </div>
                    )}
                </main>
            </div>
        </div>
    );
}
