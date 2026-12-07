// Cloudflare Pages Function: GET /api/descarga?session_id=... (la lógica está en src/servidor/entrega.ts).
import { type Entorno, responderDescarga } from "../../src/servidor/entrega";

export const onRequestGet = ({ request, env }: { request: Request; env: Entorno }) => responderDescarga(request, env);
