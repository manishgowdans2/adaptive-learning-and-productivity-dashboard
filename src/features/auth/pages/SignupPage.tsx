import { useState } from "react";
import useSignup from "../hooks/useSignup";
import AuthCard from "../components/AuthCard";
import InputField from "../components/InputField";

const SignupPage = () => 
{
    const { signup, loading, errors } = useSignup();

    const [form, setForm] = useState(
        {
            firstname:"",
            lastname: "",
            email:"",
            password:""
        }
    );

    const handleChange = ((field: string, value: string) =>
    {
        setForm((prev) => 
        (
            {
                ...prev, [field]: value
            }
        ))
    });

    const handleSubmit = async(e: React.FormEvent) =>
    {
        e.preventDefault();
        const result = await signup(form);
        if(result.success)
        {
            alert("Signup successful!");
            setForm({firstname:"", lastname:"", email:"", password:""});
        }
    }

    return(
        <AuthCard title="Create an Account">
            <form onSubmit={handleSubmit}>
                <InputField
                label="First Name"
                value={form.firstname}
                onChange={(e) => handleChange("firstname", e.target.value)}
                error={errors.firstname}
                />

                <InputField
                label="Last Name"
                value={form.lastname}
                onChange={(e) => handleChange("lastname", e.target.value)}
                error={errors.lastname}
                />

                <InputField
                label="Email"
                type="email"
                value={form.email}
                onChange={(e) => handleChange("email", e.target.value)}
                error={errors.email}
                />

                <InputField
                label="Password"
                type="password"
                value={form.password}
                onChange={(e) => handleChange("password", e.target.value)}
                error={errors.password}
                />

                <button 
                className="btn btn-primary w-100 mt-2"
                type="submit"
                disabled={loading}
                >
                    {loading ? "Creating Account..." : "Sign Up"}
                </button>
            </form>
        </AuthCard>
    )
}

export default SignupPage;