import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { useToast } from '@/components/ui/use-toast';
import { operationalLinks, administrativeLinks, trafficLinks, SiteLink } from '@/config/links';
import { ShieldAlert, Trash2, Edit2, Info, CheckCircle2 } from 'lucide-react';
import { Navigation } from '@/components/landing/Navigation';

const ADMIN_PASSWORD = import.meta.env.VITE_ADMIN_PASSWORD as string | undefined;

interface CustomLinks {
    operacional: SiteLink[];
    administrativo: SiteLink[];
    transito: SiteLink[];
}

const Admin = () => {
    const { toast } = useToast();
    const [isAuthenticated, setIsAuthenticated] = useState(false);
    const [password, setPassword] = useState('');

    // Popup state
    const [popupActive, setPopupActive] = useState(false);
    const [popupMessage, setPopupMessage] = useState('');

    // Links state
    const [links, setLinks] = useState<CustomLinks>({
        operacional: [],
        administrativo: [],
        transito: []
    });

    // Edit mode
    const [editingLink, setEditingLink] = useState<{ category: keyof CustomLinks, index: number } | null>(null);
    const [editForm, setEditForm] = useState<SiteLink>({ name: '', description: '', url: '' });

    // Active tab in links manager
    const [activeCategory, setActiveCategory] = useState<keyof CustomLinks>('operacional');

    // Initialization
    useEffect(() => {
        // Load popup state
        const storedPopup = localStorage.getItem('qaphub_announcement');
        if (storedPopup) {
            try {
                const data = JSON.parse(storedPopup);
                setPopupActive(data.active || false);
                setPopupMessage(data.message || '');
            } catch (e) {
                console.error(e);
            }
        }

        // Load custom links or fallback
        const storedLinks = localStorage.getItem('qaphub_custom_links');
        if (storedLinks) {
            try {
                setLinks(JSON.parse(storedLinks));
            } catch (e) {
                console.error(e);
                loadDefaultLinks();
            }
        } else {
            loadDefaultLinks();
        }
    }, []);

    const loadDefaultLinks = () => {
        setLinks({
            operacional: [...operationalLinks],
            administrativo: [...administrativeLinks],
            transito: [...trafficLinks]
        });
    };

    const saveLinks = (newLinks: CustomLinks) => {
        localStorage.setItem('qaphub_custom_links', JSON.stringify(newLinks));
        setLinks(newLinks);
        window.dispatchEvent(new Event('storage'));
    };

    const handleLogin = (e: React.FormEvent) => {
        e.preventDefault();
        if (!ADMIN_PASSWORD) {
            toast({
                title: "Painel desabilitado",
                description: "Defina VITE_ADMIN_PASSWORD no ambiente para habilitar o acesso administrativo.",
                variant: "destructive"
            });
            return;
        }
        if (password === ADMIN_PASSWORD) {
            setIsAuthenticated(true);
            toast({
                title: "Acesso Liberado",
                description: "Bem-vindo ao Painel de Comando.",
            });
        } else {
            toast({
                title: "Acesso Negado",
                description: "Senha incorreta.",
                variant: "destructive"
            });
        }
    };

    const savePopupSettings = () => {
        const data = {
            active: popupActive,
            message: popupMessage
        };
        localStorage.setItem('qaphub_announcement', JSON.stringify(data));
        toast({
            title: "Configurações Salvas",
            description: "O popup de aviso foi atualizado na página principal.",
        });
    };

    const handleDeleteLink = (category: keyof CustomLinks, index: number) => {
        if (confirm('Tem certeza que deseja excluir este link?')) {
            const newLinks = { ...links };
            newLinks[category].splice(index, 1);
            saveLinks(newLinks);
            toast({ title: "Link excluído" });
        }
    };

    const handleEditLink = (category: keyof CustomLinks, index: number) => {
        setEditingLink({ category, index });
        setEditForm({ ...links[category][index] });
    };

    const submitEditForm = (e: React.FormEvent) => {
        e.preventDefault();
        if (!editingLink) return;

        const newLinks = { ...links };
        newLinks[editingLink.category][editingLink.index] = { ...editForm };
        saveLinks(newLinks);

        setEditingLink(null);
        toast({ title: "Link atualizado com sucesso" });
    };

    const renderAuth = () => (
        <div className="min-h-screen bg-[#050505] flex items-center justify-center p-4">
            <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-slate-900/40 via-[#050505] to-[#050505] pointer-events-none" />

            <main id="conteudo-principal" className="w-full max-w-sm relative z-10 animate-in fade-in zoom-in duration-500">
                <div className="bg-[#0a0a0a] border border-white/10 rounded-2xl p-8 shadow-2xl relative overflow-hidden">
                    <div className="absolute top-0 left-0 right-0 h-1 bg-cyan-500" aria-hidden="true"></div>

                    <div className="flex flex-col items-center mb-8 text-center">
                        <div className="w-16 h-16 bg-cyan-500/10 rounded-full flex items-center justify-center text-cyan-400 mb-4 border border-cyan-500/20">
                            <ShieldAlert size={32} aria-hidden="true" />
                        </div>
                        <h1 className="text-xl font-bold text-white tracking-widest uppercase">Área Restrita</h1>
                        <p className="text-slate-300 text-sm mt-2">Autenticação necessária</p>
                    </div>

                    {!ADMIN_PASSWORD && (
                        <div role="status" className="mb-4 rounded-xl bg-amber-500/10 border border-amber-500/30 p-3 text-xs text-amber-200 leading-relaxed">
                            Acesso administrativo desabilitado neste ambiente. Configure a variável de ambiente{" "}
                            <code className="font-mono text-amber-100">VITE_ADMIN_PASSWORD</code> para ativar.
                        </div>
                    )}

                    <form onSubmit={handleLogin} className="space-y-4">
                        <div>
                            <label htmlFor="admin-password" className="sr-only">Senha de acesso</label>
                            <Input
                                id="admin-password"
                                type="password"
                                placeholder="Senha de acesso..."
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                disabled={!ADMIN_PASSWORD}
                                className="bg-[#111] border-white/10 text-white placeholder:text-slate-400 text-center tracking-[0.3em] font-mono py-6"
                                autoFocus={Boolean(ADMIN_PASSWORD)}
                            />
                        </div>
                        <Button
                            type="submit"
                            disabled={!ADMIN_PASSWORD}
                            className="w-full bg-cyan-600 hover:bg-cyan-500 text-white py-6 rounded-xl font-bold tracking-widest uppercase disabled:opacity-40"
                        >
                            Acessar Painel
                        </Button>
                    </form>
                </div>
            </main>
        </div>
    );

    const renderDashboard = () => (
        <div className="min-h-screen bg-[#050505] text-slate-200">
            <div className="fixed inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-blue-900/10 via-[#050505] to-[#050505] pointer-events-none" />

            <Navigation />

            <main id="conteudo-principal" className="relative pt-24 px-4 pb-20 max-w-3xl mx-auto w-full flex flex-col gap-8">
                {/* Header */}
                <div className="flex flex-col items-start gap-2 mb-4 border-b border-white/10 pb-6">
                    <div className="flex items-center gap-3">
                        <div className="h-2 w-2 bg-cyan-500 rounded-full animate-pulse shadow-[0_0_10px_#06b6d4]" aria-hidden="true"></div>
                        <p className="text-xs font-mono tracking-widest text-cyan-400 uppercase">Sistema Autenticado</p>
                    </div>
                    <h1 className="text-3xl font-bold text-white tracking-wider glow-text uppercase">Painel de Comando</h1>
                </div>

                {/* Gerenciador de Avisos */}
                <div className="bg-[#0a0a0a] border border-white/10 rounded-2xl overflow-hidden shadow-xl">
                    <div className="px-6 py-4 bg-white/5 border-b border-white/10 flex justify-between items-center">
                        <h2 className="font-bold text-lg tracking-wide flex items-center gap-2">
                            <Info size={18} className="text-blue-400" aria-hidden="true" />
                            GERENCIADOR DE AVISOS
                        </h2>
                        <div className="flex items-center gap-3">
                            <span className={`text-xs font-bold ${popupActive ? 'text-green-400' : 'text-slate-400'}`}>
                                {popupActive ? 'ATIVO' : 'INATIVO'}
                            </span>
                            <button
                                type="button"
                                role="switch"
                                aria-checked={popupActive}
                                aria-label="Ativar ou desativar popup de aviso"
                                onClick={() => setPopupActive(!popupActive)}
                                className={`w-12 h-6 rounded-full relative transition-colors duration-300 ${popupActive ? 'bg-green-500/30 border border-green-500/50' : 'bg-slate-800 border border-slate-700'}`}
                            >
                                <div className={`absolute top-1/2 -translate-y-1/2 w-4 h-4 rounded-full transition-transform duration-300 ${popupActive ? 'bg-green-400 left-[calc(100%-1.25rem)]' : 'bg-slate-400 left-1'}`}></div>
                            </button>
                        </div>
                    </div>
                    <div className="p-6">
                        <label htmlFor="admin-popup-message" className="sr-only">Mensagem do aviso</label>
                        <textarea
                            id="admin-popup-message"
                            value={popupMessage}
                            onChange={(e) => setPopupMessage(e.target.value)}
                            placeholder="Digite a mensagem do aviso que aparecerá no pop-up..."
                            className="w-full h-32 bg-[#111] border border-white/10 rounded-xl p-4 text-sm text-slate-200 placeholder:text-slate-400 focus:outline-none focus:border-cyan-500/50 focus:ring-1 focus:ring-cyan-500/50 transition-all custom-scrollbar resize-none mb-4"
                        />
                        <Button type="button" onClick={savePopupSettings} className="bg-[#111] border border-white/10 hover:bg-white/5 hover:border-white/20 text-slate-200">
                            <CheckCircle2 className="w-4 h-4 mr-2 text-green-500" aria-hidden="true" />
                            Salvar Aviso
                        </Button>
                    </div>
                </div>

                {/* Gerenciador de Links */}
                <div className="bg-[#0a0a0a] border border-white/10 rounded-2xl overflow-hidden shadow-xl">
                    <div className="px-6 py-4 bg-white/5 border-b border-white/10">
                        <h2 className="font-bold text-lg tracking-wide flex items-center gap-2">
                            <span className="text-cyan-400" aria-hidden="true">#</span> GERENCIADOR DE LINKS
                        </h2>
                    </div>
                    <div className="p-6">

                        {/* Tabs de Categoria */}
                        <div className="flex gap-2 mb-6 overflow-x-auto pb-2 custom-scrollbar" role="tablist" aria-label="Categorias de links">
                            {(['operacional', 'administrativo', 'transito'] as const).map(cat => (
                                <button
                                    type="button"
                                    role="tab"
                                    aria-selected={activeCategory === cat}
                                    key={cat}
                                    onClick={() => setActiveCategory(cat)}
                                    className={`px-4 py-2 rounded-lg text-sm font-bold tracking-wider uppercase whitespace-nowrap transition-all border ${activeCategory === cat
                                            ? 'bg-cyan-500/20 border-cyan-500/50 text-cyan-300'
                                            : 'bg-[#111] border-white/5 text-slate-400 hover:text-slate-200 hover:bg-[#1a1a1a]'
                                        }`}
                                >
                                    {cat}
                                </button>
                            ))}
                        </div>

                        {/* Editor form (if active) */}
                        {editingLink && editingLink.category === activeCategory && (
                            <div className="mb-6 p-4 bg-blue-900/10 border border-blue-500/30 rounded-xl animate-in flip-in-x duration-300">
                                <h3 className="text-sm font-bold text-blue-400 mb-3 uppercase">Editando Link</h3>
                                <form onSubmit={submitEditForm} className="space-y-3">
                                    <div>
                                        <label htmlFor="edit-link-name" className="text-xs text-slate-300 font-mono mb-1 block">Nome</label>
                                        <Input
                                            id="edit-link-name"
                                            value={editForm.name}
                                            onChange={e => setEditForm({ ...editForm, name: e.target.value })}
                                            className="bg-[#050505] border-white/10" required
                                        />
                                    </div>
                                    <div>
                                        <label htmlFor="edit-link-description" className="text-xs text-slate-300 font-mono mb-1 block">Descrição</label>
                                        <Input
                                            id="edit-link-description"
                                            value={editForm.description}
                                            onChange={e => setEditForm({ ...editForm, description: e.target.value })}
                                            className="bg-[#050505] border-white/10" required
                                        />
                                    </div>
                                    <div>
                                        <label htmlFor="edit-link-url" className="text-xs text-slate-300 font-mono mb-1 block">URL (Padrão)</label>
                                        <Input
                                            id="edit-link-url"
                                            value={editForm.url}
                                            onChange={e => setEditForm({ ...editForm, url: e.target.value })}
                                            className="bg-[#050505] border-white/10" required
                                        />
                                    </div>
                                    <div className="flex gap-2 pt-2">
                                        <Button type="submit" className="bg-blue-600 hover:bg-blue-500 text-white">Salvar Alterações</Button>
                                        <Button type="button" variant="ghost" onClick={() => setEditingLink(null)}>Cancelar</Button>
                                    </div>
                                </form>
                            </div>
                        )}

                        {/* Lista de links na categoria */}
                        <div className="flex flex-col gap-2">
                            {links[activeCategory].map((link, index) => (
                                <div key={`${link.name}-${index}`} className="flex items-center justify-between p-3 bg-[#111] border border-white/5 rounded-xl hover:bg-[#151515] transition-colors group">
                                    <div className="flex flex-col overflow-hidden">
                                        <span className="font-bold text-sm text-slate-200 truncate">{link.name}</span>
                                        <span className="text-xs text-slate-400 truncate">{link.url}</span>
                                    </div>
                                    <div className="flex items-center gap-1 opacity-70 group-hover:opacity-100 focus-within:opacity-100 transition-opacity">
                                        <Button
                                            type="button"
                                            variant="ghost"
                                            size="icon"
                                            aria-label={`Editar link ${link.name}`}
                                            onClick={() => handleEditLink(activeCategory, index)}
                                            className="h-8 w-8 text-slate-300 hover:text-white hover:bg-white/10"
                                        >
                                            <Edit2 size={14} aria-hidden="true" />
                                        </Button>
                                        <Button
                                            type="button"
                                            variant="ghost"
                                            size="icon"
                                            aria-label={`Excluir link ${link.name}`}
                                            onClick={() => handleDeleteLink(activeCategory, index)}
                                            className="h-8 w-8 text-red-400 hover:text-red-300 hover:bg-red-500/20"
                                        >
                                            <Trash2 size={14} aria-hidden="true" />
                                        </Button>
                                    </div>
                                </div>
                            ))}

                            {links[activeCategory].length === 0 && (
                                <div className="text-center p-6 text-slate-400 text-sm border border-dashed border-white/10 rounded-xl">
                                    Nenhum link nesta categoria.
                                </div>
                            )}
                        </div>

                    </div>
                </div>

            </main>
        </div>
    );

    return isAuthenticated ? renderDashboard() : renderAuth();
};

export default Admin;
