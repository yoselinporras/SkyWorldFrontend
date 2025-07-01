import { useTranslation } from "react-i18next";

interface Props {
    zonaSeleccionada: string;
    onChange: (zona: string) => void;
}

export const ZonaHorariaSelect = ({ zonaSeleccionada, onChange }: Props) => {
    const { t } = useTranslation("zonasHorarias");

    const zonasHorarias = [
        { label: t("costa_rica"), value: "America/Costa_Rica" },
        { label: t("united_states"), value: "America/New_York" },
        { label: t("mexico"), value: "America/Mexico_City" },
        { label: t("colombia"), value: "America/Bogota" },
        { label: t("argentina"), value: "America/Argentina/Buenos_Aires" },
        { label: t("brazil"), value: "America/Sao_Paulo" },
        { label: t("united_kingdom"), value: "Europe/London" },
        { label: t("spain"), value: "Europe/Madrid" },
        { label: t("france"), value: "Europe/Paris" },
        { label: t("italy"), value: "Europe/Rome" },
        { label: t("germany"), value: "Europe/Berlin" },
        { label: t("india"), value: "Asia/Kolkata" },
        { label: t("china"), value: "Asia/Shanghai" },
        { label: t("japan"), value: "Asia/Tokyo" },
        { label: t("south_korea"), value: "Asia/Seoul" },
        { label: t("australia"), value: "Australia/Sydney" },
    ];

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
