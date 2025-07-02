import React from "react";
import { useTranslation } from "react-i18next";

interface OtpFormProps {
  otpCode: string;
  onOtpChange: (val: string) => void; //cambio del código OTP
  onSubmit: (e: React.FormEvent<HTMLFormElement>) => void;
}

const OtpForm = ({ otpCode, onOtpChange, onSubmit }: OtpFormProps) => {
  const { t } = useTranslation("otp");

  return (
    <form onSubmit={onSubmit} className="space-y-5 text-left">
      <div>
        <label className="block text-sm font-semibold text-blue-900 mb-1">{t("label")}:</label>
        <input
          type="text"
          value={otpCode}
          onChange={(e) => {
            let value = e.target.value.replace(/\D/g, "");//solo entran numeros
            if (value.length > 6) value = value.slice(0, 6);
            const formatted = value.replace(/(\d{3})(\d{0,3})/, "$1 $2").trim(); //da el formato del otp
            onOtpChange(formatted);
          }}
          required
          className="w-full rounded-md border border-gray-300 p-2 focus:border-orange-500 focus:ring-2 focus:ring-orange-300 focus:outline-none transition"
        />
      </div>
      <button
        type="submit"
        className="w-full bg-blue-900 hover:bg-orange-500 transition-colors duration-300 text-white font-bold py-2 px-4 rounded-lg shadow"
      >
        {t("submit")}
      </button>
    </form>
  );
};

export default OtpForm;
