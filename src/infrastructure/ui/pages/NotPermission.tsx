export function NotPermission() {    
    return (
        <div className="min-h-screen w-full bg-slate-50 flex items-center justify-center p-6 relative overflow-hidden font-sans">
            <div className="absolute top-0 left-0 w-full h-1.5 bg-blue-600" />
            
            <div className="text-center relative z-10 max-w-lg bg-white p-8 md:p-14 rounded-[40px] border border-slate-200 shadow-2xl shadow-blue-900/5">
                <div className="w-24 h-24 bg-red-50 rounded-3xl flex items-center justify-center mx-auto mb-8 border border-red-100">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-12 w-12 text-red-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8-8v4" />
                    </svg>
                </div>
                
                <h1 className="text-3xl md:text-4xl font-black text-blue-900 mb-6 tracking-tight">Acceso Restringido</h1>
                <p className="text-slate-500 mb-10 text-lg font-medium leading-relaxed">
                    Tu usuario no tiene los permisos necesarios para visualizar este contenido. Si crees que esto es un error, contacta con tu gestor.
                </p>
                
                <div className="space-y-4">
                    <button 
                        onClick={() => globalThis.location.href = "/"} 
                        className="w-full px-8 py-4 bg-blue-600 text-white font-black rounded-2xl hover:bg-blue-700 transition-all duration-300 shadow-lg shadow-blue-600/20 text-sm md:text-base"
                    >
                        Identificarse de nuevo
                    </button>
                    
                    <button 
                        onClick={() => globalThis.location.href = "/"} 
                        className="w-full text-slate-400 hover:text-blue-600 text-xs md:text-sm font-bold transition-colors py-2"
                    >
                        Contactar con soporte técnico
                    </button>
                </div>
                
                <div className="mt-12 pt-8 border-t border-slate-50 flex items-center justify-center gap-2">
                    <div className="w-1.5 h-1.5 rounded-full bg-blue-600" />
                    <div className="w-1.5 h-1.5 rounded-full bg-slate-200" />
                    <div className="w-1.5 h-1.5 rounded-full bg-slate-200" />
                </div>
            </div>
        </div>
    );
}