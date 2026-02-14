import '../styles/style.css'

export const WeatherSkeleton = () => {
    return (
      <div style={{ width: 250 }}>
        <div className="skeleton title" />
        <div className="skeleton temp" />
        <div className="skeleton line" />
        <div className="skeleton line" />
        <div className="skeleton line" />
      </div>
    );
  };
  