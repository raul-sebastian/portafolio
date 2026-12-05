import type { Proyecto } from "../tipos";
import { atomicCurious } from "./atomiccurious";
import { expedienteClinico } from "./expediente-clinico";
import { venueFlow } from "./venueflow";

// El orden de esta lista es el orden en la página.
export const proyectos: Proyecto[] = [expedienteClinico, venueFlow, atomicCurious];
