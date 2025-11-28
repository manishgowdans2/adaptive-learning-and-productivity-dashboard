import { useState } from "react"
import { signupSchema, type SignupFormData } from "../validations/signupSchema";

const useSignup = () =>
{
    const [loading, setLoading] = useState(false);
    const [errors, setErrors] = useState<Partial<Record<keyof SignupFormData, string>>>({});

    const signup = async (data: SignupFormData) =>
    {
        const validation = signupSchema.safeParse(data);

        if(!validation.success)
        {
            //was not allowed to use any type here, hence, used Record<string, string>
            const formatted: Record<string, string> = {};

            validation.error.issues.forEach((issue) =>
            {
                formatted[String(issue.path[0])] = issue.message;
            });

            setErrors(formatted);
            return {success : false};
        }

        setErrors({});
        setLoading(true);

        //Mock API
        await new Promise((resolve) => setTimeout(resolve, 1000));

        setLoading(false);
        return {success : true};
    };

    return {signup, loading, errors};
}

export default useSignup;