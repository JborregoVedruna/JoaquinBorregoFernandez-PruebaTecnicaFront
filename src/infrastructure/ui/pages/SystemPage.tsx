import { useEffect, useState } from "react";
import { useAuth } from "../context/AuthContext";
import { usePagination } from "../hooks/usePagination";
import ApiRequestAdapter from "../../adapters/api/ApiRequestAdapter";
import type { PageModel } from "../../../domain/model/PageModel";
import { MainConverter } from "../../adapters/converters/MainConverter";
import type { LoanApplicationOutput } from "../../adapters/dto/LoanApplicationDTO";
import { Header } from "../components/Header";

const apiRequestAdapter = new ApiRequestAdapter();

export function SystemPage() {    
    const { accessToken } = useAuth();
    const [page] = usePagination();
    const [content, setContent] = useState<PageModel<LoanApplicationOutput>>();

    const getStatusColor = (status: string) => {
        switch (status) {
            case 'APPROVED': return 'bg-emerald-50 text-emerald-600 border border-emerald-100';
            case 'REJECTED': return 'bg-red-50 text-red-600 border border-red-100';
            default: return 'bg-amber-50 text-amber-600 border border-amber-100';
        }
    };

    useEffect(() => {
        if (accessToken) {
            apiRequestAdapter.getAllLoans().then((response) => {
                const dtoPage = MainConverter.toPageModel(response, MainConverter.toLoanApplicationOutput);
                setContent(dtoPage);
            });
        }
    }, [page, accessToken]);

    return (
        <div className="min-h-screen w-full bg-slate-50 text-slate-900 font-sans">
            <div className="w-full mx-auto p-4 md:p-8 lg:p-12">
                <Header title="Área de Gestión" />

                <main>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {content?.content && content.content.length > 0 ? (
                            content.content.map((loan: LoanApplicationOutput) => (
                                <div 
                                    key={loan.uuid} 
                                    className="group bg-white border border-slate-200 hover:border-blue-400 rounded-3xl p-6 transition-all duration-300 shadow-sm hover:shadow-xl hover:shadow-blue-900/5 relative overflow-hidden"
                                >
                                    <div className="absolute top-0 right-0 w-2 h-full bg-blue-600/5" />
                                    
                                    <div className="relative">
                                        <div className="flex justify-between items-start mb-6">
                                            <span className="text-[10px] uppercase tracking-widest text-slate-400 font-black">SOLICITUD DE PRÉSTAMO</span>
                                            <span className={`px-3 py-1 rounded-lg text-[10px] font-black uppercase tracking-tight ${
                                                getStatusColor(loan.status)
                                            }`}>
                                                {loan.status}
                                            </span>
                                        </div>
 
                                        <div className="space-y-4">
                                            <div>
                                                <p className="text-slate-400 text-xs font-bold mb-1 uppercase tracking-tighter">Importe solicitado</p>
                                                <p className="text-3xl font-black text-blue-900">
                                                    {new Intl.NumberFormat('es-ES', { style: 'currency', currency: loan.currency || 'EUR' }).format(loan.requestedAmount)}
                                                </p>
                                            </div>
 
                                            <div className="pt-5 border-t border-slate-100 space-y-4">
                                                <div className="flex justify-between items-center">
                                                    <span className="text-slate-400 text-[10px] font-black uppercase tracking-widest">ID Solicitud</span>
                                                    <span className="text-slate-500 font-mono text-[10px]">{loan.uuid}</span>
                                                </div>
                                                <div className="flex justify-between items-center">
                                                    <span className="text-slate-400 text-xs font-bold uppercase tracking-tighter">Titular</span>
                                                    <span className="text-blue-900 font-bold text-sm underline decoration-blue-200 underline-offset-4">{loan.applicantName}</span>
                                                </div>
                                                <div className="flex justify-between items-center text-sm">
                                                    <span className="text-slate-400 text-xs font-bold uppercase tracking-tighter">Identificación</span>
                                                    <span className="text-slate-700 font-semibold">{loan.applicantDni}</span>
                                                </div>
                                                <div className="flex justify-between items-center text-sm">
                                                    <span className="text-slate-400 text-xs font-bold uppercase tracking-tighter">Fecha registro</span>
                                                    <span className="text-slate-700 font-semibold">
                                                        {new Date(loan.createdDate).toLocaleDateString('es-ES')}
                                                    </span>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            ))
                        ) : (
                            <div className="col-span-full py-24 text-center bg-white rounded-[40px] border border-slate-200 shadow-inner">
                                <div className="mx-auto w-20 h-20 bg-slate-50 rounded-3xl flex items-center justify-center mb-6 border border-slate-100">
                                    <svg xmlns="http://www.w3.org/2000/svg" className="h-10 w-10 text-slate-300" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 13V6a2 2 0 00-2-2H6a2 2 0 00-2 2v7m16 0v5a2 2 0 01-2 2H6a2 2 0 01-2-2v-5m16 0h-2.586a1 1 0 00-.707.293l-2.414 2.414a1 1 0 01-.707.293h-3.172a1 1 0 01-.707-.293l-2.414-2.414A1 1 0 006.586 13H4" />
                                    </svg>
                                </div>
                                <h3 className="text-xl font-black text-slate-800 tracking-tight">Sin actividad reciente</h3>
                                <p className="text-slate-400 mt-2 font-medium max-w-xs mx-auto">No hay solicitudes de préstamos registradas en el sistema en este momento.</p>
                            </div>
                        )}
                    </div>
                </main>
            </div>
        </div>
    );
}
