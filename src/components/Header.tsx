import React from 'react';
import { Heart, Moon, ShoppingBag, Sun } from 'lucide-react';
import type { StudioTheme } from '../types/showroom';

interface HeaderProps {
  studioTheme: StudioTheme;
  onToggleTheme: () => void;
  favoritesCount: number;
  cartCount: number;
  onOpenCart: () => void;
  modelsCount: number;
}

export const Header: React.FC<HeaderProps> = ({
  studioTheme,
  onToggleTheme,
  favoritesCount,
  cartCount,
  onOpenCart,
  modelsCount,
}) => {
  return (
    <header className="site-header">
      <div className="header-inner">
        <a href="#top" className="brand">
          <span className="brand-crest" aria-hidden="true">
            <span className="crest-stripe s1" />
            <span className="crest-stripe s2" />
            <span className="crest-stripe s3" />
          </span>
          <span>
            <span className="brand-title">BAYERNWERK</span>
            <span className="brand-subtitle">M STUDIO • BISHKEK</span>
          </span>
        </a>

        <nav className="header-nav" aria-label="Навигация по шоуруму">
          <a href="#models">Модели ({modelsCount})</a>
          <a href="#showroom">3D-Студия</a>
          <a href="#configurator">Конфигуратор</a>
          <a href="#specs">Характеристики</a>
        </nav>

        <div className="header-actions">
          <span className="currency-tag" title="Валюта расчёта">
            KGS • сом
          </span>

          <button
            type="button"
            className="header-icon-btn"
            onClick={onToggleTheme}
            title="Переключить оформление студии"
          >
            {studioTheme === 'light' ? <Moon size={15} /> : <Sun size={15} />}
            <span>{studioTheme === 'light' ? 'Тёмная студия' : 'Светлая галерея'}</span>
          </button>

          <button
            type="button"
            className={`header-icon-btn ${favoritesCount > 0 ? 'has-items' : ''}`}
            aria-label="Избранное"
            title="Сохранённые конфигурации"
          >
            <Heart size={15} />
            <span>{favoritesCount}</span>
          </button>

          <button
            type="button"
            className="header-cta-btn"
            onClick={onOpenCart}
          >
            <ShoppingBag size={14} />
            <span>Бронь</span>
            {cartCount > 0 && <span className="cart-badge">{cartCount}</span>}
          </button>
        </div>
      </div>
    </header>
  );
};
