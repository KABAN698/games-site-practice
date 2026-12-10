import { Link } from 'react-router-dom';

export function HomePage() {
  return (
    <div className="home-page">
      <section className="hero">
        <span className="hero-badge">Игровая библиотека</span>
        <h1 className="hero-title">Твой проводник в мир видеоигр</h1>
        <p className="hero-subtitle">
          Исследуй каталог культовых проектов, читай описания, сравнивай рейтинги и находи во что поиграть сегодня.
        </p>
        <div className="hero-actions">
          <Link to="/catalog" className="btn-primary">
            Перейти в каталог
          </Link>
        </div>
      </section>

      <section className="features">
        <div className="feature-card">
          <h3> Большой выбор</h3>
          <p>Подборка игр разных жанров и годов выхода в одном месте.</p>
        </div>
        <div className="feature-card">
          <h3> Быстрый поиск</h3>
          <p>Мгновенная фильтрация по названию, чтобы не тратить время.</p>
        </div>
        <div className="feature-card">
          <h3> Честные оценки</h3>
          <p>Актуальные рейтинги и подробная карточка для каждой игры.</p>
        </div>
      </section>
    </div>
  );
}
