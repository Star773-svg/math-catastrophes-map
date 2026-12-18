import { useState } from "react";

interface DisasterStats {
  victims: string;
  zone: string;
  type: string;
}

interface Disaster {
  id: number;
  title: string;
  year: number;
  location: string;
  icon: string;
  severity: "critical" | "high" | "medium" | "low";
  lat: number;
  lng: number;
  zoom: number;
  image: string;
  description: string;
  stats: DisasterStats;
}

// События отсортированы в хронологическом порядке
const disasters: Disaster[] = [
  {
    id: 5,
    title: "Обрушение моста Tacoma Narrows",
    year: 1940,
    location: "Такома, штат Вашингтон, США",
    icon: "🌉",
    severity: "high",
    lat: 47.27,
    lng: -122.55,
    zoom: 6,
    image: "https://image.qwenlm.ai/generated-images/00878566-228a-4eee-99ee-a108fab0e313/_result.png",
    description:
      "Мост, прозванный «Галопирующей Жизнью», разрушился на ветру 42 мили в час: расчётчики не учли аэродинамические колебания (флаттер) и резонанс. Вердикт комиссии: «недостаточность инженерных знаний» — теперь это обязательный раздел в любом учебнике динамики конструкций.",
    stats: { victims: "0 погибших", zone: "Мост, $6,4 млн", type: "Игнорирование резонанса и флаттера" },
  },
  {
    id: 6,
    title: "Крушение лайнеров de Havilland Comet",
    year: 1954,
    location: "Средиземное море (у острова Эльба)",
    icon: "✈️",
    severity: "critical",
    lat: 43.0,
    lng: 10.3,
    zoom: 5,
    image: "https://image.qwenlm.ai/generated-images/3a0733a4-8f6d-4cd6-bca5-1f3cd4627cc7/_result.png",
    description:
      "Первый в мире реактивный лайнер стал ломаться в воздухе: прямоугольные окна-иллюминаторы концентрировали напряжения в углах, а усталостные испытания этого не выявили. Математика трещин была просто «не посчитана» — после переосмысления авиаконструирования самолёты строят с круглыми окнами.",
    stats: { victims: "56 погибших (два крушения)", zone: "Британский лайнер, 3 серии", type: "Неучтённая концентрация напряжений" },
  },
  {
    id: 8,
    title: "Катастрофа наводнения — прорыв плотины «Банцяо»",
    year: 1975,
    location: "Провинция Хэнань, Китай",
    icon: "🌊",
    severity: "critical",
    lat: 33.14,
    lng: 113.19,
    zoom: 5,
    image: "https://image.qwenlm.ai/generated-images/a149bfbd-9465-4919-9105-c4cf47452100/_result.png",
    description:
      "Система плотин в Китае проектировалась с ограничениями по осадкам и «пятитысячелетнему» максимуму паводка — и тайфун Нина превысил расчётные параметры. Часть рухнувших плотин специалисты связывают именно с заниженными гидрологическими допущениями в проектных расчётах.",
    stats: { victims: "сотни тысяч погибших (оценки расходятся)", zone: "62 плотины и резервуара", type: "Ошибочные расчётные допущения" },
  },
  {
    id: 7,
    title: "Обрушение переходов отеля Hyatt Regency",
    year: 1981,
    location: "Канзас-Сити, Миссури, США",
    icon: "🏨",
    severity: "critical",
    lat: 39.06,
    lng: -94.58,
    zoom: 6,
    image: "https://image.qwenlm.ai/generated-images/943123ec-c141-4917-addc-90db412e1d34/_result.png",
    description:
      "При изменении конструкции подвесов второй и четвёртый ярусы переходов стали опираться друг на друга — нагрузка на крепёж четвёртого яруса выросла примерно вдвое, но пересчитана не была. Под ногами у гостей, пришедших на танцы, всё рухнуло за секунды.",
    stats: { victims: "114 погибших, 216 раненых", zone: "Отельный лобби-атриум", type: "Ошибка в пересчёте нагрузок" },
  },
  {
    id: 3,
    title: "Ракета Patriot не сбила «Скад» в Дахране",
    year: 1991,
    location: "Дахран, Саудовская Аравия",
    icon: "💥",
    severity: "critical",
    lat: 26.28,
    lng: 50.2,
    zoom: 6,
    image: "https://image.qwenlm.ai/generated-images/89de4261-095c-4636-bfd6-e91618f0fe3e/_result.png",
    description:
      "Радарная система Patriot отсчитывала время в десятых долях секунды, умножая их на очень грубое приближение 1/10 в двоичной системе. За 100 часов работы накопилась ошибка в 0,34 секунды — этого хватило, чтобы ракета «промахнулась» мимо «Скада». Убитыми числятся 28 солдат.",
    stats: { victims: "28 погибших", zone: "Американская база", type: "Ошибка округления чисел с плавающей точкой" },
  },
  {
    id: 4,
    title: "Обрушение платформы Sleipner A",
    year: 1991,
    location: "Северное море, Норвегия",
    icon: "🏗️",
    severity: "high",
    lat: 58.36,
    lng: 1.89,
    zoom: 5,
    image: "https://image.qwenlm.ai/generated-images/0e83b1aa-180c-4eb7-8a5e-d1f817c3812b/_result.png",
    description:
      "Бетонная нефтяная платформа затонула при погружении из-за неверной конечно-элементной модели: инженеры упростили сетку расчётов в критическом узле и не увидели, что напряжения там занижены почти вдвое. Ущерб — около $700 млн.",
    stats: { victims: "0 (эвакуация прошла)", zone: "$700 млн", type: "Ошибка численного моделирования" },
  },
  {
    id: 2,
    title: "Взрыв ракеты Ariane 5 (полёт 501)",
    year: 1996,
    location: "Куру, Французская Гвиана",
    icon: "🚀",
    severity: "critical",
    lat: 5.24,
    lng: -52.77,
    zoom: 6,
    image: "https://image.qwenlm.ai/generated-images/674c2148-0e86-4fca-8007-4ae381f83fa4/_result.png",
    description:
      "Через 37 секунд после старта ракета с двумя спутниками на борту (плюс $370 млн) была уничтожена системой самоликвидации. Причина: 64-битное число с плавающей точкой конвертировалось в 16-битное целое и переполнилось — код из Ariane 4 просто не рассчитан на другую траекторию.",
    stats: { victims: "0 (потеряна ракета)", zone: "$370 млн", type: "Переполнение числа" },
  },
  {
    id: 1,
    title: "Гибель зонда Mars Climate Orbiter",
    year: 1999,
    location: "Марс (около планеты)",
    icon: "🛰️",
    severity: "critical",
    lat: 10.7,
    lng: -85.0,
    zoom: 4,
    image: "https://image.qwenlm.ai/generated-images/47dd7ab7-65cb-4795-947e-d74605165c43/_result.png",
    description:
      "Зонд стоимостью $125 млн сгорел в атмосфере Марса, потому что одна команда писала силу тяги в фунт-силах, а другая ожидала ньютон-секунды. Разница в коэффициент 4,45 — и аппарат зашёл слишком низко.",
    stats: { victims: "0 (потерян зонд)", zone: "Марс, 125 млн $", type: "Ошибка единиц измерения" },
  },
  {
    id: 9,
    title: "Шатание Лондонского моста тысячелетия",
    year: 2000,
    location: "Лондон, Великобритания",
    icon: "🚶",
    severity: "low",
    lat: 51.51,
    lng: -0.1,
    zoom: 6,
    image: "https://image.qwenlm.ai/generated-images/da1042b1-c858-402f-bf8a-aa2d8c8c25ca/_result.png",
    description:
      "Пешеходный мост через Темзу открыли и… закрыли через два дня: толпа, шагающая в такт, вызвала неожиданное боковое раскачивание — эффект синхронного бокового возбуждения в расчётах не учитывался. Жертв нет, но мост пришлось переконструировать.",
    stats: { victims: "0 погибших", zone: "Мост, £5 млн на доработку", type: "Неучтённый параметрический резонанс" },
  },
  {
    id: 10,
    title: "Мировой финансовый кризис 2008 года",
    year: 2008,
    location: "Уолл-стрит, Нью-Йорк, США (глобальные последствия)",
    icon: "📉",
    severity: "critical",
    lat: 40.71,
    lng: -74.01,
    zoom: 5,
    image: "https://image.qwenlm.ai/generated-images/cd34f502-515f-40c3-9929-0e968183d95d/_result.png",
    description:
      "Формула гауссовой копулы (известная как copula Дэвида Ли) сводила сложнейшую взаимозависимость рисков ипотечных бумаг к одной цифре корреляции — и гарантировала «безопасность» CDO. Когда рынок рухнул, корреляции взорвались, и даже хедж-фонды с «доказуемой» математикой понесли колоссальные потери.",
    stats: { victims: "Миллионы потерявших работу и жильё", zone: "Глобальная экономика", type: "Ошибочная математическая модель риска" },
  },
];

function getSeverityLabel(severity: string): string {
  switch (severity) {
    case "critical":
      return "Критическая";
    case "high":
      return "Высокая";
    case "medium":
      return "Средняя";
    case "low":
      return "Низкая";
    default:
      return "";
  }
}

function getSeverityClass(severity: string): string {
  switch (severity) {
    case "critical":
      return "severity-critical";
    case "high":
      return "severity-high";
    case "medium":
      return "severity-medium";
    case "low":
      return "severity-low";
    default:
      return "";
  }
}

export default function App() {
  const [selectedId, setSelectedId] = useState<number | null>(null);
  const [infoPanelVisible, setInfoPanelVisible] = useState(false);

  const selectedDisaster = disasters.find((d) => d.id === selectedId);

  const handleSelect = (id: number) => {
    setSelectedId(id);
    setInfoPanelVisible(true);
  };

  const handleClose = () => {
    setInfoPanelVisible(false);
  };

  return (
    <>
      <style>{`
        * {
          margin: 0;
          padding: 0;
          box-sizing: border-box;
        }

        body {
          font-family: 'Inter', sans-serif;
          background: #0f1923;
          color: #e0e0e0;
          height: 100vh;
          overflow: hidden;
        }

        .container {
          display: flex;
          height: 100vh;
        }

        .sidebar {
          width: 380px;
          min-width: 380px;
          background: linear-gradient(180deg, #1a2a3a 0%, #0f1923 100%);
          border-right: 1px solid rgba(255, 255, 255, 0.06);
          display: flex;
          flex-direction: column;
          overflow: hidden;
        }

        .sidebar-header {
          padding: 28px 24px 20px;
          border-bottom: 1px solid rgba(255, 255, 255, 0.06);
        }

        .sidebar-header h1 {
          font-size: 1.3rem;
          font-weight: 700;
          color: #ffffff;
          margin-bottom: 6px;
          letter-spacing: -0.02em;
        }

        .sidebar-header p {
          font-size: 0.82rem;
          color: #7a8a9a;
          font-weight: 400;
        }

        .menu-list {
          flex: 1;
          overflow-y: auto;
          padding: 12px;
        }

        .menu-list::-webkit-scrollbar {
          width: 4px;
        }

        .menu-list::-webkit-scrollbar-track {
          background: transparent;
        }

        .menu-list::-webkit-scrollbar-thumb {
          background: rgba(255, 255, 255, 0.1);
          border-radius: 4px;
        }

        .menu-item {
          display: flex;
          align-items: flex-start;
          gap: 14px;
          padding: 16px;
          border-radius: 12px;
          cursor: pointer;
          transition: all 0.25s ease;
          margin-bottom: 4px;
          border: 1px solid transparent;
        }

        .menu-item:hover {
          background: rgba(255, 255, 255, 0.04);
          border-color: rgba(255, 255, 255, 0.06);
        }

        .menu-item.active {
          background: rgba(59, 130, 246, 0.08);
          border-color: rgba(59, 130, 246, 0.25);
        }

        .menu-item-icon {
          width: 40px;
          height: 40px;
          min-width: 40px;
          border-radius: 10px;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 1.2rem;
          background: rgba(255, 255, 255, 0.05);
        }

        .menu-item.active .menu-item-icon {
          background: rgba(59, 130, 246, 0.15);
        }

        .menu-item-content {
          flex: 1;
        }

        .menu-item-title {
          font-size: 0.88rem;
          font-weight: 600;
          color: #e8edf2;
          margin-bottom: 4px;
          line-height: 1.3;
        }

        .menu-item-meta {
          font-size: 0.75rem;
          color: #6b7b8a;
          display: flex;
          gap: 8px;
          align-items: center;
          flex-wrap: wrap;
        }

        .menu-item-meta span {
          display: flex;
          align-items: center;
          gap: 4px;
        }

        .severity-badge {
          display: inline-block;
          padding: 2px 8px;
          border-radius: 20px;
          font-size: 0.65rem;
          font-weight: 600;
          text-transform: uppercase;
          letter-spacing: 0.04em;
        }

        .severity-critical {
          background: rgba(239, 68, 68, 0.15);
          color: #f87171;
        }

        .severity-high {
          background: rgba(245, 158, 11, 0.15);
          color: #fbbf24;
        }

        .severity-medium {
          background: rgba(59, 130, 246, 0.15);
          color: #60a5fa;
        }

        .severity-low {
          background: rgba(34, 197, 94, 0.15);
          color: #4ade80;
        }

        .timeline-badge {
          display: inline-flex;
          align-items: center;
          gap: 4px;
          padding: 3px 10px;
          border-radius: 20px;
          font-size: 0.7rem;
          font-weight: 500;
          background: rgba(59, 130, 246, 0.1);
          color: #60a5fa;
          border: 1px solid rgba(59, 130, 246, 0.15);
        }

        .map-area {
          flex: 1;
          position: relative;
          display: flex;
          flex-direction: column;
        }

        .map-toolbar {
          padding: 16px 24px;
          background: rgba(15, 25, 35, 0.9);
          border-bottom: 1px solid rgba(255, 255, 255, 0.06);
          display: flex;
          align-items: center;
          justify-content: space-between;
          backdrop-filter: blur(10px);
          z-index: 10;
        }

        .map-toolbar-title {
          font-size: 0.9rem;
          font-weight: 500;
          color: #a0b0c0;
        }

        .map-toolbar-title strong {
          color: #ffffff;
          font-weight: 600;
        }

        .map-container {
          flex: 1;
          position: relative;
        }

        .map-container iframe {
          width: 100%;
          height: 100%;
          border: none;
          filter: saturate(0.85) contrast(1.05);
        }

        .map-placeholder {
          width: 100%;
          height: 100%;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          background: linear-gradient(135deg, #1a2a3a 0%, #0f1923 50%, #1a2535 100%);
          position: relative;
          overflow: hidden;
        }

        .map-placeholder::before {
          content: '';
          position: absolute;
          width: 600px;
          height: 600px;
          border-radius: 50%;
          background: radial-gradient(circle, rgba(59, 130, 246, 0.05) 0%, transparent 70%);
          animation: pulse 4s ease-in-out infinite;
        }

        @keyframes pulse {
          0%, 100% { transform: scale(1); opacity: 0.5; }
          50% { transform: scale(1.1); opacity: 1; }
        }

        .map-placeholder-icon {
          font-size: 4rem;
          margin-bottom: 20px;
          opacity: 0.6;
          position: relative;
          z-index: 1;
        }

        .map-placeholder-text {
          font-size: 1.1rem;
          color: #5a6a7a;
          font-weight: 400;
          position: relative;
          z-index: 1;
        }

        .map-placeholder-sub {
          font-size: 0.85rem;
          color: #3a4a5a;
          margin-top: 8px;
          position: relative;
          z-index: 1;
        }

        .info-panel {
          position: absolute;
          bottom: 24px;
          left: 24px;
          right: 24px;
          background: rgba(15, 25, 35, 0.95);
          backdrop-filter: blur(20px);
          border: 1px solid rgba(255, 255, 255, 0.08);
          border-radius: 16px;
          display: none;
          animation: slideUp 0.3s ease;
          max-height: 60vh;
          overflow: hidden;
          overflow-y: auto;
        }

        .info-panel.visible {
          display: block;
        }

        @keyframes slideUp {
          from { opacity: 0; transform: translateY(10px); }
          to { opacity: 1; transform: translateY(0); }
        }

        .info-panel-image {
          width: 100%;
          height: 180px;
          object-fit: cover;
          display: block;
        }

        .info-panel-body {
          padding: 18px 24px 20px;
        }

        .info-panel-header {
          display: flex;
          align-items: center;
          justify-content: space-between;
          margin-bottom: 10px;
        }

        .info-panel-title {
          font-size: 1rem;
          font-weight: 600;
          color: #ffffff;
        }

        .info-panel-close {
          width: 28px;
          height: 28px;
          border-radius: 8px;
          background: rgba(255, 255, 255, 0.06);
          border: none;
          color: #7a8a9a;
          cursor: pointer;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 1rem;
          transition: all 0.2s;
        }

        .info-panel-close:hover {
          background: rgba(255, 255, 255, 0.1);
          color: #ffffff;
        }

        .info-panel-description {
          font-size: 0.82rem;
          color: #8a9aaa;
          line-height: 1.6;
        }

        .info-panel-stats {
          display: flex;
          gap: 24px;
          margin-top: 14px;
          padding-top: 14px;
          border-top: 1px solid rgba(255, 255, 255, 0.06);
          flex-wrap: wrap;
        }

        .info-stat {
          display: flex;
          flex-direction: column;
          gap: 2px;
        }

        .info-stat-value {
          font-size: 0.9rem;
          font-weight: 600;
          color: #e0e8f0;
        }

        .info-stat-label {
          font-size: 0.7rem;
          color: #5a6a7a;
          text-transform: uppercase;
          letter-spacing: 0.05em;
        }

        @media (max-width: 768px) {
          .container {
            flex-direction: column;
          }
          .sidebar {
            width: 100%;
            min-width: 100%;
            height: 45vh;
          }
          .map-area {
            height: 55vh;
          }
          .info-panel {
            left: 12px;
            right: 12px;
            bottom: 12px;
          }
          .info-panel-image {
            height: 120px;
          }
        }
      `}</style>

      <div className="container">
        {/* Sidebar */}
        <aside className="sidebar">
          <div className="sidebar-header">
            <h1>🌍 Международные катастрофы</h1>
            <p>Хронология: от 1940 до 2008 года</p>
          </div>
          <nav className="menu-list">
            {disasters.map((disaster) => (
              <div
                key={disaster.id}
                className={`menu-item ${selectedId === disaster.id ? "active" : ""}`}
                onClick={() => handleSelect(disaster.id)}
              >
                <div className="menu-item-icon">{disaster.icon}</div>
                <div className="menu-item-content">
                  <div className="menu-item-title">{disaster.title}</div>
                  <div className="menu-item-meta">
                    <span className="timeline-badge">📅 {disaster.year}</span>
                    <span>📍 {disaster.location}</span>
                    <span className={`severity-badge ${getSeverityClass(disaster.severity)}`}>
                      {getSeverityLabel(disaster.severity)}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </nav>
        </aside>

        {/* Map Area */}
        <main className="map-area">
          <div className="map-toolbar">
            <div className="map-toolbar-title">
              {selectedDisaster ? (
                <>
                  <strong>
                    {selectedDisaster.icon} {selectedDisaster.title}
                  </strong>{" "}
                  — {selectedDisaster.year}
                </>
              ) : (
                "Выберите катастрофу из списка"
              )}
            </div>
          </div>
          <div className="map-container">
            {selectedDisaster ? (
              <iframe
                src={`https://maps.google.com/maps?q=${selectedDisaster.lat},${selectedDisaster.lng}&z=${selectedDisaster.zoom}&output=embed`}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            ) : (
              <div className="map-placeholder">
                <div className="map-placeholder-icon">🗺️</div>
                <div className="map-placeholder-text">Выберите катастрофу из меню</div>
                <div className="map-placeholder-sub">
                  События отсортированы в хронологическом порядке
                </div>
              </div>
            )}
          </div>

          {/* Info Panel */}
          {selectedDisaster && (
            <div className={`info-panel ${infoPanelVisible ? "visible" : ""}`}>
              <img
                className="info-panel-image"
                src={selectedDisaster.image}
                alt={selectedDisaster.title}
              />
              <div className="info-panel-body">
                <div className="info-panel-header">
                  <div className="info-panel-title">
                    {selectedDisaster.icon} {selectedDisaster.title} ({selectedDisaster.year})
                  </div>
                  <button className="info-panel-close" onClick={handleClose}>
                    ✕
                  </button>
                </div>
                <div className="info-panel-description">{selectedDisaster.description}</div>
                <div className="info-panel-stats">
                  <div className="info-stat">
                    <div className="info-stat-value">{selectedDisaster.stats.victims}</div>
                    <div className="info-stat-label">Жертвы</div>
                  </div>
                  <div className="info-stat">
                    <div className="info-stat-value">{selectedDisaster.stats.zone}</div>
                    <div className="info-stat-label">Зона</div>
                  </div>
                  <div className="info-stat">
                    <div className="info-stat-value">{selectedDisaster.stats.type}</div>
                    <div className="info-stat-label">Тип ошибки</div>
                  </div>
                </div>
              </div>
            </div>
          )}
        </main>
      </div>
    </>
  );
}
