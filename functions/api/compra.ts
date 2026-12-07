// Cloudflare Pages Function: GET /api/compra?session_id=... (la lógica está en src/servidor/entrega.ts).
import { type Entorno, responderCompra } from "../../src/servidor/entrega";

export const onRequestGet = ({ request, env }: { request: Request; env: Entorno }) => responderCompra(request, env);
