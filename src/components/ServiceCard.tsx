import type { Service } from '../types';

type Props = {
  service: Service;
  isSelected: boolean;
  onAdd: (service: Service) => void;
};

const formatMoney = new Intl.NumberFormat('ru-RU', {
  style: 'currency',
  currency: 'RUB',
  maximumFractionDigits: 0,
});

export function ServiceCard({ service, isSelected, onAdd }: Props) {
  const handleAdd = () => onAdd(service);

  return (
    <article className="card">
      <div className="card__body">
        <h3 className="card__title">{service.title}</h3>
        <div className="card__price">{formatMoney.format(service.price)}</div>
      </div>
      <button className="btn btn--primary" type="button" onClick={handleAdd} disabled={isSelected}>
        {isSelected ? 'Добавлено' : 'Добавить'}
      </button>
    </article>
  );
}
