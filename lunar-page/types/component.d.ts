export type ControlId = "phase";
export type OutputId = "light" | "lit" | "moon" | "status" | "summary";
export type ComponentSlug = "lunar-page";
export type FixtureAction = {kind:"click"|"named"; selector:string}|{kind:"value";selector:string;value:string};
export interface Scenario {component:ComponentSlug;title:string;description:string;actions:FixtureAction[];expected:{selector:string;text:string}}
