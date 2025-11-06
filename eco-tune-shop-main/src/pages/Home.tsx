import { useState } from 'react';
import { useAuth } from '@/contexts/AuthContext';
import { useCart } from '@/contexts/CartContext';
import { products } from '@/data/products';
import { ProductCard } from '@/components/ProductCard';
import { CartModal } from '@/components/CartModal';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { Search, ShoppingCart, User, LogOut, Music } from 'lucide-react';

const categorias = [
  'Todos',
  'Guitarras',
  'Bajos',
  'Baterías',
  'Teclados',
  'Viento',
  'Estudio/Audio',
  'Accesorios',
];

// Map product images
import guitarImage from '@/assets/guitar-electric.jpg';
import guitarLespaul from '@/assets/guitar-lespaul.jpg';
import guitarIbanez from '@/assets/guitar-ibanez.jpg';
import bassImage from '@/assets/bass-guitar.jpg';
import drumImage from '@/assets/drum-kit.jpg';
import keyboardImage from '@/assets/keyboard.jpg';
import micImage from '@/assets/microphone.jpg';
import saxImage from '@/assets/saxophone.jpg';
import trumpetImage from '@/assets/trumpet.jpg';

const productImages: Record<string, string> = {
  '1': guitarImage,
  '2': guitarLespaul,
  '3': guitarIbanez,
  '4': bassImage,
  '5': bassImage,
  '6': drumImage,
  '7': drumImage,
  '8': drumImage,
  '9': keyboardImage,
  '10': keyboardImage,
  '11': keyboardImage,
  '12': saxImage,
  '13': trumpetImage,
  '14': micImage,
  '15': micImage,
  '16': micImage,
  '17': micImage,
  '18': guitarImage,
  '19': guitarImage,
  '20': guitarImage,
};

export default function Home() {
  const [selectedCategory, setSelectedCategory] = useState('Todos');
  const [searchQuery, setSearchQuery] = useState('');
  const [cartOpen, setCartOpen] = useState(false);
  const { user, logout } = useAuth();
  const { totalItems } = useCart();

  const filteredProducts = products
    .filter((product) => {
      if (selectedCategory !== 'Todos' && product.categoria !== selectedCategory) {
        return false;
      }
      if (searchQuery) {
        const query = searchQuery.toLowerCase();
        return (
          product.nombre.toLowerCase().includes(query) ||
          product.marca.toLowerCase().includes(query) ||
          product.categoria.toLowerCase().includes(query)
        );
      }
      return true;
    })
    .map((product) => ({
      ...product,
      imagen: productImages[product.id] || guitarImage,
    }));

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="sticky top-0 z-50 border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between gap-4">
            <div className="flex items-center gap-2">
              <div className="w-10 h-10 bg-primary rounded-full flex items-center justify-center">
                <Music className="w-6 h-6 text-primary-foreground" />
              </div>
              <h1 className="text-2xl font-bold hidden sm:block">MusicStore</h1>
            </div>

            <div className="flex-1 max-w-xl">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input
                  placeholder="Buscar instrumentos, marcas..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-10"
                />
              </div>
            </div>

            <div className="flex items-center gap-2">
              <Button
                variant="outline"
                size="icon"
                className="relative"
                onClick={() => setCartOpen(true)}
              >
                <ShoppingCart className="h-5 w-5" />
                {totalItems > 0 && (
                  <Badge
                    variant="destructive"
                    className="absolute -top-2 -right-2 h-5 w-5 p-0 flex items-center justify-center text-xs"
                  >
                    {totalItems}
                  </Badge>
                )}
              </Button>

              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button variant="outline" size="icon">
                    <User className="h-5 w-5" />
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end" className="w-56">
                  <DropdownMenuLabel>
                    <div className="flex flex-col space-y-1">
                      <p className="text-sm font-medium">{user?.name}</p>
                      <p className="text-xs text-muted-foreground">{user?.email}</p>
                    </div>
                  </DropdownMenuLabel>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem onClick={logout} className="text-destructive">
                    <LogOut className="mr-2 h-4 w-4" />
                    Cerrar sesión
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            </div>
          </div>
        </div>
      </header>

      {/* Categories */}
      <div className="border-b bg-muted/30">
        <div className="container mx-auto px-4 py-4">
          <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-hide">
            {categorias.map((categoria) => (
              <Button
                key={categoria}
                variant={selectedCategory === categoria ? 'default' : 'outline'}
                size="sm"
                onClick={() => setSelectedCategory(categoria)}
                className="whitespace-nowrap"
              >
                {categoria}
              </Button>
            ))}
          </div>
        </div>
      </div>

      {/* Products Grid */}
      <main className="container mx-auto px-4 py-8">
        <div className="mb-6">
          <h2 className="text-2xl font-bold">
            {selectedCategory === 'Todos' ? 'Todos los instrumentos' : selectedCategory}
          </h2>
          <p className="text-muted-foreground">
            {filteredProducts.length} producto(s) encontrado(s)
          </p>
        </div>

        {filteredProducts.length === 0 ? (
          <div className="text-center py-16">
            <p className="text-muted-foreground text-lg">
              No se encontraron productos
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {filteredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        )}
      </main>

      {/* Cart Modal */}
      <CartModal open={cartOpen} onOpenChange={setCartOpen} />

      {/* Mobile Cart Button */}
      <div className="fixed bottom-4 right-4 sm:hidden">
        <Button
          size="lg"
          className="h-14 w-14 rounded-full shadow-lg"
          onClick={() => setCartOpen(true)}
        >
          <ShoppingCart className="h-6 w-6" />
          {totalItems > 0 && (
            <Badge
              variant="destructive"
              className="absolute -top-1 -right-1 h-6 w-6 p-0 flex items-center justify-center"
            >
              {totalItems}
            </Badge>
          )}
        </Button>
      </div>
    </div>
  );
}
