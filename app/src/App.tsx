const routes = [
  'Aeroporto de Fortaleza → Jericoacoara',
  'Jericoacoara → Aeroporto de Fortaleza',
  'Translado na região',
  'Trajeto personalizado'
];

const vehicles = [
  { name: 'Buggy', capacity: 4, price: 'R$ 390' },
  { name: 'Hilux', capacity: 4, price: 'R$ 450' },
  { name: 'SW4', capacity: 7, price: 'R$ 600' },
  { name: 'Jardineira/Van', capacity: 12, price: 'R$ 780' }
];

export function App() {
  return (
    <main className="container">
      <header className="hero">
        <h1>Giro Jeri</h1>
        <p>Reserve seu translado privativo em poucos passos.</p>
      </header>

      <section>
        <h2>1) Escolha a rota</h2>
        <div className="grid">
          {routes.map((route) => (
            <button key={route} className="card card-button" type="button">
              {route}
            </button>
          ))}
        </div>
      </section>

      <section>
        <h2>2) Veículos compatíveis</h2>
        <div className="grid">
          {vehicles.map((vehicle) => (
            <article key={vehicle.name} className="card">
              <h3>{vehicle.name}</h3>
              <p>Capacidade: até {vehicle.capacity} passageiros</p>
              <strong>{vehicle.price}</strong>
            </article>
          ))}
        </div>
      </section>

      <section className="summary">
        <h2>Resumo de preço (exemplo)</h2>
        <ul>
          <li>Base da rota + veículo: R$ 450</li>
          <li>Adicional (cadeira infantil): R$ 20</li>
          <li>Alta temporada (10%): R$ 47</li>
        </ul>
        <p className="total">Total estimado: R$ 517</p>
      </section>
    </main>
  );
}
