import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { ShoppingCart, Eye } from 'lucide-react';
import { MenuItem } from '@/types';
import { useCart } from '@/contexts/CartContext';
import { Model3DViewer } from './3d/Model3DViewer';
import { toast } from 'sonner';

interface MenuCardProps {
  item: MenuItem;
}

export const MenuCard: React.FC<MenuCardProps> = ({ item }) => {
  const { t } = useTranslation();
  const { addItem } = useCart();
  const [show3D, setShow3D] = useState(false);

  const handleAddToCart = () => {
    addItem(item);
    toast.success(`${item.name} added to cart!`);
  };

  return (
    <div className="bg-background border rounded-lg overflow-hidden shadow-lg hover:shadow-xl transition-shadow">
      {show3D ? (
        <Model3DViewer item={item} />
      ) : (
        <img
          src={item.image}
          alt={item.name}
          className="w-full h-48 object-cover"
        />
      )}

      <div className="p-4">
        <div className="flex justify-between items-start mb-2">
          <h3 className="text-xl font-semibold">{item.name}</h3>
          <span className="text-lg font-bold text-primary">
            ${item.price.toFixed(2)}
          </span>
        </div>

        <p className="text-sm text-muted-foreground mb-4">
          {item.description}
        </p>

        <div className="flex gap-2">
          <button
            onClick={() => setShow3D(!show3D)}
            className="flex-1 px-4 py-2 bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 rounded-lg transition-colors flex items-center justify-center gap-2"
          >
            <Eye size={18} />
            {show3D ? 'Show Image' : t('menu.view3D')}
          </button>
          <button
            onClick={handleAddToCart}
            className="flex-1 px-4 py-2 bg-primary text-primary-foreground hover:opacity-90 rounded-lg transition-opacity flex items-center justify-center gap-2"
          >
            <ShoppingCart size={18} />
            {t('menu.addToCart')}
          </button>
        </div>
      </div>
    </div>
  );
};
