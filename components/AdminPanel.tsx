import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, Save, RotateCcw, Lock, Image as ImageIcon, Edit3, Plus, Trash2, LogOut, User, Sparkles, Watch, Upload } from "lucide-react";
import { Button } from "./ui/Button";
import { Input } from "./ui/Input";
import { Label } from "./ui/Label";
import { Product, Artist } from "../types";
import { cn } from "../lib/utils";

interface AdminPanelProps {
  isOpen: boolean;
  onClose: () => void;
  products: Product[];
  setProducts: (products: Product[]) => void;
  artists: Artist[];
  setArtists: (artists: Artist[]) => void;
  onReset: () => void;
}

const AdminPanel: React.FC<AdminPanelProps> = ({ 
  isOpen, 
  onClose, 
  products, 
  setProducts, 
  artists,
  setArtists,
  onReset 
}) => {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  
  const [activeTab, setActiveTab] = useState<'products' | 'artists'>('products');
  
  const [localProducts, setLocalProducts] = useState<Product[]>(products);
  const [localArtists, setLocalArtists] = useState<Artist[]>(artists);

  // Sync local state when props change
  useEffect(() => {
    setLocalProducts(products);
  }, [products]);

  useEffect(() => {
    setLocalArtists(artists);
  }, [artists]);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (username === "admin" && password === "admin") {
      setIsAuthenticated(true);
    } else {
      alert("Usuário ou senha incorretos. Tente admin / admin");
    }
  };

  const handleLogout = () => {
    setIsAuthenticated(false);
    setUsername("");
    setPassword("");
  };

  // --- Image Upload Handler ---
  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>, id: number, type: 'product' | 'artist') => {
    const file = e.target.files?.[0];
    if (file) {
        // Limit size to avoid LocalStorage crash (approx 800KB limit for safety)
        if (file.size > 800 * 1024) {
            alert("⚠️ Imagem muito grande!\n\nPara salvar no navegador, a imagem deve ter menos de 800KB. Por favor, comprima a imagem ou escolha outra menor.");
            return;
        }

        const reader = new FileReader();
        reader.onloadend = () => {
            const base64String = reader.result as string;
            if (type === 'product') {
                handleSaveProduct(id, 'image', base64String);
            } else {
                handleSaveArtist(id, 'image', base64String);
            }
        };
        reader.readAsDataURL(file);
    }
  };

  // --- Product Handlers ---
  const handleSaveProduct = (id: number, field: keyof Product, value: string) => {
    setLocalProducts(prev => 
      prev.map(p => p.id === id ? { ...p, [field]: value } : p)
    );
  };

  const handleDeleteProduct = (id: number) => {
    if (confirm("Tem certeza que deseja remover este produto?")) {
      setLocalProducts(prev => prev.filter(p => p.id !== id));
    }
  };

  const handleAddNewProduct = () => {
    const newId = localProducts.length > 0 ? Math.max(...localProducts.map(p => p.id)) + 1 : 1;
    const newProduct: Product = {
      id: newId,
      name: "Novo Relógio",
      description: "Descrição do novo relógio",
      image: "https://via.placeholder.com/400"
    };
    setLocalProducts([...localProducts, newProduct]);
  };

  // --- Artist Handlers ---
  const handleSaveArtist = (id: number, field: keyof Artist, value: string) => {
    setLocalArtists(prev => 
      prev.map(a => a.id === id ? { ...a, [field]: value } : a)
    );
  };

  const handleDeleteArtist = (id: number) => {
    if (confirm("Tem certeza que deseja remover este artista?")) {
      setLocalArtists(prev => prev.filter(a => a.id !== id));
    }
  };

  const handleAddNewArtist = () => {
    const newId = localArtists.length > 0 ? Math.max(...localArtists.map(a => a.id)) + 1 : 1;
    const newArtist: Artist = {
      id: newId,
      name: "Novo Artista",
      image: "https://via.placeholder.com/200"
    };
    setLocalArtists([...localArtists, newArtist]);
  };

  const handleSaveChanges = () => {
    try {
        setProducts(localProducts);
        setArtists(localArtists);
        alert("Todas as alterações foram salvas com sucesso!");
        onClose();
    } catch (error) {
        alert("Erro ao salvar! Provavelmente as imagens são muito pesadas e excederam o limite do navegador.");
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center px-2 sm:px-4">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="absolute inset-0 bg-black/80 backdrop-blur-sm"
            onClick={onClose}
          />
          
          <motion.div
            initial={{ scale: 0.95, opacity: 0, y: 20 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.95, opacity: 0, y: 20 }}
            className="relative w-full max-w-5xl bg-gray-50 rounded-xl sm:rounded-2xl shadow-2xl overflow-hidden max-h-[95vh] flex flex-col"
          >
            {/* Header */}
            <div className="bg-gray-900 p-4 sm:p-6 flex justify-between items-center text-white shrink-0">
              <div className="flex items-center gap-2">
                <Edit3 className="w-5 h-5 text-amber-500" />
                <h2 className="text-lg sm:text-xl font-bold">Painel do Dono</h2>
              </div>
              <div className="flex items-center gap-1 sm:gap-2">
                {isAuthenticated && (
                  <Button 
                    variant="ghost" 
                    size="sm" 
                    onClick={handleLogout}
                    className="text-gray-400 hover:text-white hover:bg-gray-800 text-xs sm:text-sm px-2 sm:px-4"
                  >
                    <LogOut className="w-4 h-4 sm:mr-2" />
                    <span className="hidden sm:inline">Sair</span>
                  </Button>
                )}
                <button onClick={onClose} className="p-2 hover:bg-gray-800 rounded-full transition-colors">
                  <X className="w-5 h-5" />
                </button>
              </div>
            </div>

            {/* Content */}
            <div className="p-0 overflow-hidden flex-1 flex flex-col">
              {!isAuthenticated ? (
                <div className="flex-1 overflow-y-auto p-4 sm:p-6">
                    <div className="max-w-xs mx-auto text-center py-8 sm:py-12">
                    <div className="bg-white p-4 rounded-full inline-block mb-4 shadow-md">
                        <Lock className="w-8 h-8 text-amber-500" />
                    </div>
                    <h3 className="text-lg font-bold mb-6 text-gray-900">Acesso Restrito</h3>
                    <form onSubmit={handleLogin} className="space-y-4 text-left">
                        <div>
                        <Label>Usuário</Label>
                        <div className="relative">
                            <User className="absolute left-3 top-2.5 w-4 h-4 text-gray-400" />
                            <Input 
                            type="text" 
                            placeholder="admin" 
                            value={username}
                            onChange={(e) => setUsername(e.target.value)}
                            className="pl-9"
                            />
                        </div>
                        </div>
                        <div>
                        <Label>Senha</Label>
                        <div className="relative">
                            <Lock className="absolute left-3 top-2.5 w-4 h-4 text-gray-400" />
                            <Input 
                            type="password" 
                            placeholder="admin" 
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            className="pl-9"
                            />
                        </div>
                        </div>
                        <Button type="submit" className="w-full bg-amber-500 hover:bg-amber-600 mt-2">
                        Entrar no Painel
                        </Button>
                    </form>
                    </div>
                </div>
              ) : (
                <>
                  {/* Tabs */}
                  <div className="flex border-b bg-white shrink-0">
                    <button
                      onClick={() => setActiveTab('products')}
                      className={cn(
                        "flex-1 py-3 sm:py-4 text-sm font-medium border-b-2 transition-colors flex items-center justify-center gap-2",
                        activeTab === 'products' ? "border-amber-500 text-amber-600 bg-amber-50/50" : "border-transparent text-gray-500 hover:text-gray-700"
                      )}
                    >
                      <Watch className="w-4 h-4" />
                      Produtos
                    </button>
                    <button
                      onClick={() => setActiveTab('artists')}
                      className={cn(
                        "flex-1 py-3 sm:py-4 text-sm font-medium border-b-2 transition-colors flex items-center justify-center gap-2",
                        activeTab === 'artists' ? "border-purple-500 text-purple-600 bg-purple-50/50" : "border-transparent text-gray-500 hover:text-gray-700"
                      )}
                    >
                      <Sparkles className="w-4 h-4" />
                      Artistas VIPs
                    </button>
                  </div>

                  {/* Tab Content */}
                  <div className="flex-1 overflow-y-auto p-4 sm:p-6 bg-gray-50/50">
                    {/* Controls */}
                    <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-6 gap-3 sm:gap-0">
                        <h3 className="font-bold text-gray-700 text-lg">
                          {activeTab === 'products' ? "Gerenciar Relógios" : "Gerenciar Artistas"}
                        </h3>
                        <div className="flex gap-2 w-full sm:w-auto">
                          <Button variant="outline" size="sm" onClick={onReset} className="flex-1 sm:flex-none text-red-600 hover:bg-red-50 border-red-200">
                            <RotateCcw className="w-4 h-4 mr-2" />
                            Restaurar
                          </Button>
                          <Button variant="outline" size="sm" onClick={activeTab === 'products' ? handleAddNewProduct : handleAddNewArtist} className="flex-1 sm:flex-none">
                            <Plus className="w-4 h-4 mr-2" />
                            Novo
                          </Button>
                        </div>
                    </div>

                    {/* Products Grid */}
                    {activeTab === 'products' && (
                        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 sm:gap-6">
                            {localProducts.map((product) => (
                            <div key={product.id} className="bg-white p-4 rounded-xl border border-gray-200 shadow-sm relative group hover:border-amber-300 transition-colors">
                                <div className="absolute top-2 right-2 flex gap-1 z-10">
                                    <button 
                                        onClick={() => handleDeleteProduct(product.id)}
                                        className="p-2 bg-red-100 text-red-600 rounded-md hover:bg-red-200 opacity-100 sm:opacity-0 sm:group-hover:opacity-100 transition-opacity"
                                        title="Excluir produto"
                                    >
                                        <Trash2 className="w-4 h-4" />
                                    </button>
                                </div>

                                <div className="flex flex-col sm:flex-row gap-4 mb-4">
                                  <div className="w-full sm:w-24 h-40 sm:h-24 rounded-lg overflow-hidden bg-gray-100 shrink-0 border border-gray-200 relative">
                                     {product.image ? (
                                        <img src={product.image} alt="" className="w-full h-full object-cover" />
                                     ) : (
                                        <div className="w-full h-full flex items-center justify-center text-gray-300">
                                            <ImageIcon className="w-8 h-8" />
                                        </div>
                                     )}
                                  </div>
                                  <div className="flex-1 space-y-3 pt-2 sm:pt-0">
                                    <div>
                                      <Label className="text-xs text-gray-500 mb-1">Nome do Relógio</Label>
                                      <Input 
                                          value={product.name} 
                                          onChange={(e) => handleSaveProduct(product.id, 'name', e.target.value)}
                                          className="font-medium"
                                      />
                                    </div>
                                    <div className="hidden sm:block">
                                        <Label className="text-xs text-gray-500 mb-1">Descrição</Label>
                                        <Input 
                                        value={product.description} 
                                        onChange={(e) => handleSaveProduct(product.id, 'description', e.target.value)}
                                        className="text-sm"
                                        />
                                    </div>
                                  </div>
                                </div>

                                <div className="sm:hidden mb-3">
                                    <Label className="text-xs text-gray-500 mb-1">Descrição</Label>
                                    <Input 
                                    value={product.description} 
                                    onChange={(e) => handleSaveProduct(product.id, 'description', e.target.value)}
                                    />
                                </div>
                                
                                <div className="space-y-3">
                                <div>
                                    <Label className="text-xs text-gray-500 mb-1">Imagem (URL ou Upload)</Label>
                                    <div className="flex flex-col sm:flex-row gap-2">
                                        <div className="hidden sm:flex items-center justify-center w-10 bg-gray-100 rounded border border-gray-200 shrink-0">
                                            <ImageIcon className="w-4 h-4 text-gray-400" />
                                        </div>
                                        <Input 
                                            value={product.image} 
                                            onChange={(e) => handleSaveProduct(product.id, 'image', e.target.value)}
                                            className="text-xs font-mono flex-1"
                                            placeholder="https://... ou botão upload"
                                        />
                                        <label className="cursor-pointer bg-amber-500 hover:bg-amber-600 text-white p-2 rounded-md flex items-center justify-center shrink-0 h-10 transition-colors shadow-sm w-full sm:w-10">
                                            <div className="flex items-center gap-2 sm:hidden">
                                                <Upload className="w-4 h-4" />
                                                <span className="text-sm font-medium">Enviar Foto</span>
                                            </div>
                                            <Upload className="w-4 h-4 hidden sm:block" />
                                            <input 
                                                type="file" 
                                                className="hidden" 
                                                accept="image/*" 
                                                onChange={(e) => handleImageUpload(e, product.id, 'product')} 
                                            />
                                        </label>
                                    </div>
                                </div>
                                </div>
                            </div>
                            ))}
                        </div>
                    )}

                    {/* Artists Grid */}
                    {activeTab === 'artists' && (
                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
                             {localArtists.map((artist) => (
                                <div key={artist.id} className="bg-white p-4 rounded-xl border border-gray-200 shadow-sm relative group hover:border-purple-300 transition-colors">
                                    <div className="absolute top-2 right-2 flex gap-1 z-10">
                                        <button 
                                            onClick={() => handleDeleteArtist(artist.id)}
                                            className="p-2 bg-red-100 text-red-600 rounded-md hover:bg-red-200 opacity-100 sm:opacity-0 sm:group-hover:opacity-100 transition-opacity"
                                            title="Excluir artista"
                                        >
                                            <Trash2 className="w-4 h-4" />
                                        </button>
                                    </div>

                                    <div className="flex flex-row sm:flex-col items-center gap-4 sm:gap-0 mb-4">
                                        <div className="w-16 h-16 sm:w-24 sm:h-24 rounded-full overflow-hidden bg-gray-100 border-2 border-purple-200 relative mb-0 sm:mb-3 shrink-0">
                                            {artist.image ? (
                                                <img src={artist.image} alt="" className="w-full h-full object-cover" />
                                            ) : (
                                                <div className="w-full h-full flex items-center justify-center text-gray-300">
                                                    <User className="w-8 h-8" />
                                                </div>
                                            )}
                                        </div>
                                        <div className="w-full">
                                            <Label className="text-xs text-left sm:text-center text-gray-500 mb-1">Nome do Artista</Label>
                                            <Input 
                                                value={artist.name} 
                                                onChange={(e) => handleSaveArtist(artist.id, 'name', e.target.value)}
                                                className="text-left sm:text-center font-bold"
                                            />
                                        </div>
                                    </div>

                                    <div>
                                        <Label className="text-xs text-gray-500 mb-1">Foto (URL ou Upload)</Label>
                                        <div className="flex flex-col sm:flex-row gap-2">
                                            <div className="hidden sm:flex items-center justify-center w-10 bg-gray-100 rounded border border-gray-200 shrink-0">
                                                <ImageIcon className="w-4 h-4 text-gray-400" />
                                            </div>
                                            <Input 
                                                value={artist.image} 
                                                onChange={(e) => handleSaveArtist(artist.id, 'image', e.target.value)}
                                                className="text-xs font-mono flex-1"
                                                placeholder="https://... ou upload"
                                            />
                                            <label className="cursor-pointer bg-purple-500 hover:bg-purple-600 text-white p-2 rounded-md flex items-center justify-center shrink-0 h-10 transition-colors shadow-sm w-full sm:w-10">
                                                <div className="flex items-center gap-2 sm:hidden">
                                                    <Upload className="w-4 h-4" />
                                                    <span className="text-sm font-medium">Enviar Foto</span>
                                                </div>
                                                <Upload className="w-4 h-4 hidden sm:block" />
                                                <input 
                                                    type="file" 
                                                    className="hidden" 
                                                    accept="image/*" 
                                                    onChange={(e) => handleImageUpload(e, artist.id, 'artist')} 
                                                />
                                            </label>
                                        </div>
                                    </div>
                                </div>
                             ))}
                        </div>
                    )}
                  </div>
                </>
              )}
            </div>

            {/* Footer */}
            {isAuthenticated && (
              <div className="p-4 bg-white border-t shrink-0 flex justify-end gap-3 z-10">
                <Button variant="secondary" onClick={onClose} className="flex-1 sm:flex-none">Cancelar</Button>
                <Button className="bg-green-600 hover:bg-green-700 text-white flex-1 sm:flex-none" onClick={handleSaveChanges}>
                  <Save className="w-4 h-4 mr-2" />
                  Salvar
                </Button>
              </div>
            )}
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};

export default AdminPanel;