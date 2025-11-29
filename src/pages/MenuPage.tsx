import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { MenuCard } from '@/components/MenuCard';
import { menuItems } from '@/data/menu';
import { MenuItem } from '@/types';

type Category = 'all' | 'appetizer' | 'main' | 'dessert' | 'drink';

export const MenuPage = () => {
  const { t } = useTranslation();
  const [selectedCategory, setSelectedCategory] = useState<Category>('all');

  const categories: { key: Category; label: string }[] = [
    { key: 'all', label: 'All' },
    { key: 'appetizer', label: t('menu.appetizers') },
    { key: 'main', label: t('menu.mains') },
    { key: 'dessert', label: t('menu.desserts') },
    { key: 'drink', label: t('menu.drinks') },
  ];

  const filteredItems = selectedCategory === 'all'
    ? menuItems
    : menuItems.filter(item => item.category === selectedCategory);

  return (
    <div className="min-h-screen py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h1 className="text-4xl font-bold text-center mb-8">{t('menu.title')}</h1>

        <div className="flex flex-wrap justify-center gap-4 mb-12">
          {categories.map(({ key, label }) => (
            <button
              key={key}
              onClick={() => setSelectedCategory(key)}
              className={`px-6 py-2 rounded-full transition-all ${
                selectedCategory === key
                  ? 'bg-primary text-primary-foreground'
                  : 'bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700'
              }`}
            >
              {label}
            </button>
          ))}
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredItems.map(item => (
            <MenuCard key={item.id} item={item} />
          ))}
        </div>
      </div>
    </div>
  );
};
