export function NotFound() {    
    return (
        <div className="min-h-screen w-full bg-white flex items-center justify-center p-6 relative overflow-hidden font-sans">
            {/* Background pattern */}
            <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(#e5e7eb_1px,transparent_1px)] bg-size-[16px_16px] mask-[radial-gradient(ellipse_50%_50%_at_50%_50%,#000_70%,transparent_100%)] opacity-20"></div>
            
            <div className="text-center relative z-10 max-w-lg">
                <h2 className="text-[120px] md:text-[160px] font-black text-blue-900/5 leading-none select-none">404</h2>
                
                <div className="-mt-12 md:-mt-16">
                    <h1 className="text-3xl md:text-5xl font-black text-blue-900 mb-6 tracking-tight">Página no disponible</h1>
                    <p className="text-slate-500 mb-10 text-lg font-medium leading-relaxed max-w-md mx-auto">
                        Lo sentimos, la página que buscas no existe o ha sido movida temporalmente.
                    </p>
                    
                    <div className="flex flex-col sm:flex-row gap-4 justify-center">
                        <button 
                            onClick={() => globalThis.location.href = "/"} 
                            className="px-8 py-4 bg-blue-600 text-white font-black rounded-2xl hover:bg-blue-700 transition-all duration-300 shadow-xl shadow-blue-600/20 flex items-center justify-center gap-3 text-sm md:text-base group"
                        >
                            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 group-hover:-translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l-7-7m-7 7h18" />
                            </svg>
                            Volver al inicio
                        </button>
                    </div>
                </div>
                
                <div className="mt-20 pt-8 border-t border-slate-100 italic text-slate-400 text-sm font-medium">
                    "La estrella de CaixaBank te guía de nuevo a casa"
                </div>
            </div>
        </div>
    );
}