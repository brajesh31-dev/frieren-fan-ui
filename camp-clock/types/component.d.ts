export type ControlId = "reset" | "shift" | "time";
export type OutputId = "hour" | "minute" | "readout" | "status" | "summary" | "ticks";
export type ComponentSlug = "camp-clock";
export type FixtureAction = {kind:"click"|"named"; selector:string}|{kind:"value";selector:string;value:string};
export interface Scenario {component:ComponentSlug;title:string;description:string;actions:FixtureAction[];expected:{selector:string;text:string}}
