import { useMemo, useState } from 'react';
import { services } from './data/services';
import type { Service } from './types';
import { ServiceCard } from './components/ServiceCard';
import { Summary } from './components/Summary';
import './App.css';

export default function App() {
  const [selected, setSelected] = useState<Service[]>([]);

  const selectedIds = useMemo(() => new Set(selected.map((s) => s.id)), [selected]);
  const total = selected.reduce((sum, s) => sum + s.price, 0);

  const addService = (service: Service) =>
    setSelected((prev) => (prev.some((x) => x.id === service.id) ? prev : [...prev, service]));

  const removeService = (id: string) => setSelected((prev) => prev.filter((x) => x.id !== id));

  const checkout = () => alert('Заказ оформлен (MVP без оплаты).');

  return (
    <div className="page">
      <header className="header">
        <h1 className="header__title">Дополнительные услуги</h1>
        <p className="header__subtitle">Выберите опции для вашего перелёта</p>
      </header>
      <main className="layout">
        <section className="list" aria-label="Список услуг">
          {services.map((s) => (
            <ServiceCard key={s.id} service={s} isSelected={selectedIds.has(s.id)} onAdd={addService} />
          ))}
        </section>
        <Summary selected={selected} total={total} onRemove={removeService} onCheckout={checkout} />
      </main>
    </div>
  );
}
