import { useState } from "react";
import { useAuthToken } from "./useAuthToken";
import { registrarCompra } from "../services/compraService";
import { toast } from "react-toastify";
import { useTranslation } from "react-i18next";

export const useCompras = () => {
    const token = useAuthToken();
    const [loadingCompra, setLoadingCompra] = useState(false);
    const { t } = useTranslation("vueloCard");

    const compras = async (usuarioId: string, vueloId: string) => {
        if (!token) {
            toast.error(t("authTokenUnavailable"));
            return;
        }

        setLoadingCompra(true);

        try {
            const res = await registrarCompra(usuarioId, vueloId, token);
            const messageKey = res.code || null;

            if (messageKey && t(messageKey) !== messageKey) {
                toast.success(t(messageKey));
            } else {
                toast.success(t("purchaseSuccess"));
            }
            // toast.success(res.mensaje || t("purchaseSuccess"));
        } catch (error: any) {
            console.error(t("purchaseErrorLog"), error);
            const errorKey = error.code || null;
            if (errorKey && t(errorKey) !== errorKey) {
                toast.error(t(errorKey));
            } else {
                toast.error(t("purchaseError"));
            }

            // toast.error(error.message || t("purchaseError"));
        } finally {
            setLoadingCompra(false);
        }
    };

    return {
        compras,
        loadingCompra
    };
};
