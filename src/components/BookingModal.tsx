import React, { useState } from 'react';
import { CheckCircle2, X } from 'lucide-react';
import { formatKgs } from '../data/carData';
import type {
  CaliperOption,
  CarModelSpec,
  ModalMode,
  PaintOption,
  TrimPackage,
} from '../types/showroom';

interface BookingModalProps {
  mode: ModalMode;
  onClose: () => void;
  carModel: CarModelSpec;
  selectedPaint: PaintOption;
  selectedCaliper: CaliperOption;
  selectedTrim: TrimPackage;
  onConfirmReserve: () => void;
}

export const BookingModal: React.FC<BookingModalProps> = ({
  mode,
  onClose,
  carModel,
  selectedPaint,
  selectedCaliper,
  selectedTrim,
  onConfirmReserve,
}) => {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [date, setDate] = useState('2026-12-14');
  const [submitted, setSubmitted] = useState(false);

  if (!mode) return null;

  const caliperCost = carModel.supportsCaliperColor ? selectedCaliper.priceDelta : 0;
  const totalPrice =
    carModel.basePriceKgs +
    selectedPaint.priceDelta +
    selectedTrim.priceDelta +
    caliperCost;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    if (mode === 'reserve') {
      onConfirmReserve();
    }
  };

  return (
    <div
      className="modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-title"
      onClick={onClose}
    >
      <div className="modal-card" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <h3 id="modal-title">
            {mode === 'reserve'
              ? 'Резервирование автомобиля'
              : 'Запись на тест-драйв'}
          </h3>
          <button
            type="button"
            className="close-btn"
            onClick={onClose}
            aria-label="Закрыть окно"
          >
            <X size={18} />
          </button>
        </div>

        {submitted ? (
          <div className="success-banner">
            <div className="success-icon">
              <CheckCircle2 size={28} />
            </div>
            <h4>
              {mode === 'reserve'
                ? 'Заявка успешно зарегистрирована'
                : 'Тест-драйв забронирован'}
            </h4>
            <p>
              Персональный консультант свяжется с вами по номеру{' '}
              <strong>{phone || 'указанному телефону'}</strong> для подтверждения
              комплектации <strong>{carModel.name}</strong> ({selectedPaint.name}).
            </p>
            <button type="button" className="btn-primary" onClick={onClose}>
              Вернуться в конфигуратор
            </button>
          </div>
        ) : (
          <>
            <div className="modal-summary">
              <div className="modal-summary-title">
                {carModel.name} — {selectedTrim.name}
              </div>
              <div className="modal-summary-meta">
                Цвет: {selectedPaint.name}
                {carModel.supportsCaliperColor ? ` • Суппорты: ${selectedCaliper.name}` : ''}
                {' • '}
                <strong>{formatKgs(totalPrice)}</strong>
              </div>
            </div>

            <form className="form-stack" onSubmit={handleSubmit}>
              <div className="form-field">
                <label htmlFor="client-name">Имя и фамилия</label>
                <input
                  id="client-name"
                  type="text"
                  required
                  placeholder="Например, Тимур Асанов"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                />
              </div>

              <div className="form-field">
                <label htmlFor="client-phone">Телефон для связи</label>
                <input
                  id="client-phone"
                  type="tel"
                  required
                  placeholder="+996 (555) 123-456"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                />
              </div>

              {mode === 'test-drive' && (
                <div className="form-field">
                  <label htmlFor="drive-date">Предпочтительная дата</label>
                  <input
                    id="drive-date"
                    type="date"
                    required
                    value={date}
                    onChange={(e) => setDate(e.target.value)}
                  />
                </div>
              )}

              <button type="submit" className="btn-primary" style={{ marginTop: 6 }}>
                {mode === 'reserve'
                  ? `Подтвердить бронь (${formatKgs(totalPrice)})`
                  : 'Подтвердить запись на тест-драйв'}
              </button>
            </form>
          </>
        )}
      </div>
    </div>
  );
};
