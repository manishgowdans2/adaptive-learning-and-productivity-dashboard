interface InputFieldProps {
    label: string;
    type?: string;
    value: string;
    onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
    error?: string;
    placeholder?: string;
}

const InputField = (inputFieldProps: InputFieldProps) =>
{
    return(
        <div className="mb-3">
            <label className="form-label">
                {inputFieldProps.label}
            </label>
            <input 
            type={inputFieldProps.type}
            className={`form-control ${inputFieldProps.error ? "is-invalid" : ""}`}
            value={inputFieldProps.value}
            onChange={inputFieldProps.onChange}
            placeholder={inputFieldProps.placeholder}
            />
            {inputFieldProps.error &&
            <div className="invalid-feedback">
                {inputFieldProps.error}
            </div>
            }
        </div>
    )
}

export default InputField;