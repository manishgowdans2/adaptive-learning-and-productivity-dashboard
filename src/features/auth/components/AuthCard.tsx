interface AuthCardProps {
    title: string;
    children: React.ReactNode;
}

const AuthCard = (authCardProps: AuthCardProps) =>
{
    return(
        <div className="container d-flex justify-content-center align-items-center"
        style={{height: "100vh" }}>
            <div className="card shadow p-4" style={{width: "420 px"}}>
                <h3 className="text-center mb-4">
                    {authCardProps.title}
                </h3>
                {authCardProps.children}
            </div>
        </div>
    )
}

export default AuthCard;