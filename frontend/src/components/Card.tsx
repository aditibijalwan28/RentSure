
type CardProps = {
  title: string;
  description: string;
  icon: string;
};

function Card({ title, description, icon }: CardProps) {
  return (
    <div className="feature-card">

      <div className="feature-icon">
        {icon}
      </div>

      <h3>{title}</h3>

      <p>{description}</p>

    </div>
  );
}

export default Card;
