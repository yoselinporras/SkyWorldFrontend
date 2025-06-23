import React from "react";

interface OtpFormProps {
    otpCode: string;
    onOtpChange: (val: string) => void;
    onSubmit: (e: React.FormEvent<HTMLFormElement>) => void;
}

const OtpForm: React.FC<OtpFormProps> = ({ otpCode, onOtpChange, onSubmit }) => (
    <form onSubmit={onSubmit} className="space-y-4">
        <div>
            <label className="block text-sm font-medium text-gray-700">Código OTP:</label>
            <input
                type="text"
                value={otpCode}
                onChange={(e) => onOtpChange(e.target.value)}
                required
                className="mt-1 block w-full rounded-lg border border-gray-300 p-2 focus:border-indigo-500 focus:outline-none focus:ring-1 focus:ring-indigo-500"
            />
        </div>
        <button
            type="submit"
            className="w-full rounded-lg bg-indigo-600 p-2 text-white hover:bg-indigo-700"
        >
            Verificar OTP
        </button>
    </form>
);

export default OtpForm;
