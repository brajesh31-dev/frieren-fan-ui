export type ControlId = "degrees" | "north" | "reverse";
export type OutputId = "direction" | "needle" | "status" | "summary";
export type ComponentSlug = "signpost-bearing";
export type FixtureAction = {kind:"click"|"named"; selector:string}|{kind:"value";selector:string;value:string};
export interface Scenario {component:ComponentSlug;title:string;description:string;actions:FixtureAction[];expected:{selector:string;text:string}}
