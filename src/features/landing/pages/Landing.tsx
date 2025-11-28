//Landing Page, which combines our components together

import FeatureCard from "../components/FeatureCard";
import Hero from "../components/Hero";
import Navbar from "../components/Navbar";

function Landing() {
    return (
        <div className="bg-black min-vh-100">

            <Navbar />
            <Hero />

            <section className="container mt-5 pb-5">
                <div className="row g-4">
                    <div className="col-md-4">
                        <FeatureCard
                            title="Personalized Tracker"
                            description="Instant tracking system that adapts to your learning and productivity patterns." />
                    </div>

                    <div className="col-md-4">
                        <FeatureCard
                            title="Real-Time Tracker"
                            description="Track performance & productivity patterns that help you improve consistently." />
                    </div>

                    <div className="col-md-4">
                        <FeatureCard
                            title="Gamified Challenges"
                            description="Fun Learning and Challenging section to improve the data insights." />
                    </div>
                </div>
            </section>
        </div>
    )
}

export default Landing;