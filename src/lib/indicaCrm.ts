/*
 * indicaCrm — envio de leads da LP /indica (parceiro indicador) para o
 * webhook de intake do CRM. É o único destino do formulário (sem n8n/Web3Forms).
 */

import { logEvent } from "./logger";

const INDICA_CRM_URL = "https://crmbackend.helptechbr.com.br/intake/e26363e4-ed3d-48e5-8585-a8aace1cfa33";
const INDICA_CRM_SECRET = "df90fa1dba7a40b630242c7d176cf37e38f16d8c0f21b913";

const PAGE_NAME = "Indica (Parceiro)";

export interface IndicaLeadInput {
  nome: string;
  /** Pode vir formatado: "(11) 99999-8888". */
  whatsapp: string;
  email: string;
  cidade: string;
  /** UF, ex.: "SP". */
  estado: string;
}

/** Nunca lança. Resolve `true` somente se o CRM respondeu OK. */
export async function sendIndicaLeadToCrm(input: IndicaLeadInput): Promise<boolean> {
  const tracking = window.getTrackingData?.() || ({} as Partial<ReturnType<typeof window.getTrackingData>>);
  const meta = window.getMetaTrackingData?.() || ({} as Partial<ReturnType<typeof window.getMetaTrackingData>>);

  let phone = input.whatsapp.replace(/\D/g, "");
  if (phone.startsWith("55") && phone.length > 11) phone = phone.slice(2);

  const payload = {
    name: input.nome.trim(),
    phone,
    email: input.email.trim(),
    city: input.cidade,
    state: input.estado,
    utm_source: tracking.utm_source || "",
    utm_medium: tracking.utm_medium || "",
    utm_campaign: tracking.utm_campaign || "",
    utm_content: tracking.utm_content || "",
    utm_term: tracking.utm_term || "",
    utm_id: tracking.utm_id || "",
    fbp: meta.fbp || "",
    fbc: meta.fbc || "",
    fbclid: meta.fbclid || "",
  };

  try {
    const res = await fetch(INDICA_CRM_URL, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "x-intake-secret": INDICA_CRM_SECRET,
      },
      body: JSON.stringify(payload),
    });
    if (!res.ok) {
      logEvent(PAGE_NAME, "crm_error", `Erro CRM: status ${res.status}`, {
        response: await res.text().catch(() => ""),
      });
      return false;
    }
    logEvent(PAGE_NAME, "crm_success", "CRM respondeu OK", { status: res.status });
    return true;
  } catch (err) {
    logEvent(PAGE_NAME, "crm_error", "Erro de rede no CRM", { error: String(err) });
    return false;
  }
}
