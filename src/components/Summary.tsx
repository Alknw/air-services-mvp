import type { Service } from '../types';

type Props = {
  selected: Service[];
  total: number;
  onRemove: (id: string) => void;
  onCheckout: () => void;
};

const formatMoney = new Intl.NumberFormat('ru-RU', {
  style: 'currency',
  currency: 'RUB',
  maximumFractionDigits: 0,
});

export function Summary({ selected, total, onRemove, onCheckout }: Props) {
  const isEmpty = selected.length === 0;

  return (
    <aside className="summary" aria-label="Итого">
      <h2 className="summary__title">Итого</h2>
      {isEmpty ? (
        <p className="summary__empty">Услуги не выбраны</p>
      ) : (
        <ul className="summary__list">
          {selected.map((s) => (
            <li key={s.id} className="summary__item">
              <div className="summary__item-main">
                <span className="summary__item-title">{s.title}</span>
                <span className="summary__item-price">{formatMoney.format(s.price)}</span>
              </div>
              <button className="btn btn--ghost" type="button" onClick={() => onRemove(s.id)}>
                Удалить
              </button>
            </li>
          ))}
        </ul>
      )}
      <div className="summary__total">
        <span>Сумма</span>
        <strong>{formatMoney.format(total)}</strong>
      </div>
      <button className="btn btn--accent" type="button" onClick={onCheckout} disabled={isEmpty}>
        Оформить заказ
      </button>
    </aside>
  );
}
