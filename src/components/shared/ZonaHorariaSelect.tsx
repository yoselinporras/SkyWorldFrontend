import { useTranslation } from "react-i18next";

interface Props {
    zonaSeleccionada: string;
    onChange: (zona: string) => void;
}

const zonasHorarias = [
    { label: "Costa Rica (UTC-06:00)", value: "America/Costa_Rica" },
    { label: "Estados Unidos (UTC-05:00)", value: "America/New_York" },
    { label: "México (UTC-06:00)", value: "America/Mexico_City" },
    { label: "Colombia (UTC-05:00)", value: "America/Bogota" },
    { label: "Argentina (UTC-03:00)", value: "America/Argentina/Buenos_Aires" },
    { label: "Brasil (UTC-03:00)", value: "America/Sao_Paulo" },
    { label: "Reino Unido (UTC+00:00)", value: "Europe/London" },
    { label: "España (UTC+01:00)", value: "Europe/Madrid" },
    { label: "Francia (UTC+01:00)", value: "Europe/Paris" },
    { label: "Italia (UTC+01:00)", value: "Europe/Rome" },
    { label: "Alemania (UTC+01:00)", value: "Europe/Berlin" },
    { label: "India (UTC+05:30)", value: "Asia/Kolkata" },
    { label: "China (UTC+08:00)", value: "Asia/Shanghai" },
    { label: "Japón (UTC+09:00)", value: "Asia/Tokyo" },
    { label: "Corea del Sur (UTC+09:00)", value: "Asia/Seoul" },
    { label: "Australia (UTC+10:00)", value: "Australia/Sydney" },
];

interface Props {
    zonaSeleccionada: string;
    onChange: (zona: string) => void;
}

export const ZonaHorariaSelect = ({ zonaSeleccionada, onChange }: Props) => {
    const { t } = useTranslation("homeScreen");

    return (
        <div className="mb-4">
            <label className="block font-semibold mb-1">{t("userTimezone")}</label>
            <select
                value={zonaSeleccionada}
                onChange={(e) => onChange(e.target.value)}
                className="w-full px-4 py-2 border border-blue-700 rounded-xl bg-white shadow-sm text-blue-900 font-medium text-sm focus:outline-none focus:border-orange-400"
            >
                {zonasHorarias.map((zona) => (
                    <option key={zona.value} value={zona.value}>
                        {zona.label}
                    </option>
                ))}
            </select>
        </div>
    );
};
