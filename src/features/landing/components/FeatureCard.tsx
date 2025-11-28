interface FeatureCardProps {
    title: string;
    description: string;
}

const FeatureCard = (featureCardProps: FeatureCardProps) => {
    return (
        <div className="card bg-dark text-light border-secondary h-100 shadow-sm p-3 hover-shadow"
            style={{ transition: "0.3s", cursor: "pointer" }}
            onMouseEnter={(e) => e.currentTarget.style.transform = "scale(1.03)"}
            onMouseLeave={(e) => e.currentTarget.style.transform = "scale(1)"}
        >
            <div className="card-body">
                <h4 className="card-title fw-bold">{featureCardProps.title}</h4>
                <p className="card-text text-light opacity-75">{featureCardProps.description}</p>
            </div>
        </div>
    )
}

export default FeatureCard;