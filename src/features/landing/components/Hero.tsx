const Hero = () =>
{
    return(
        <section
        className="text-center text-light container py-5"
        style={{marginTop: "5rem"}}
        >
            <h1 className="display-4 fw-bold">
                Learn Faster, Work Smarter.
                <span className="text-primary"> Boost your productivity with this all-in-one dashboard. </span>
                {/* or Powered By AI. */}
            </h1>

            <p className="lead mt-3 mx-auto" style={{maxWidth: "600px"}}>
                An adaptive learning and productivity dashboard designed to help you analyze your progress and build a personalized path using insights.
            </p>

            <div className="mt-4 d-flex justify-content-center gap-3">
                <button className="btn btn-primary btn-lg d-flex align-items-center gap-2">
                    Get Started
                </button>
                <button className="btn btn-outline-light btn-lg">
                    Live Demo
                </button>
            </div>
        </section>
    )
}

export default Hero;