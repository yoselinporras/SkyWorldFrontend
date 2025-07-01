import { useTranslation } from "react-i18next";

interface Props {
    zonaSeleccionada: string;
    onChange: (zona: string) => void;
}

const zonasHorarias = [
    "America/Costa_Rica",
    "America/New_York",
    "Europe/Madrid",
    "Europe/London",
    "America/Bogota",
    "America/Argentina/Buenos_Aires",
    "UTC",
];

export const ZonaHorariaSelect = ({ zonaSeleccionada, onChange }: Props) => {
    const { t } = useTranslation("homeScreen");

    return (
        <div className="mb-4">
            <label className="block font-semibold mb-1">{t("userTimezone")}</label>
            <select
                value={zonaSeleccionada}
                onChange={(e) => onChange(e.target.value)}
                className="border border-gray-300 rounded-md px-3 py-1"
            >
                {zonasHorarias.map((zona) => (
                    <option key={zona} value={zona}>
                        {zona}
                    </option>
                ))}
            </select>
        </div>
    );
};
