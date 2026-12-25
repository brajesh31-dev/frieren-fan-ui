export type ControlId = "nights" | "rate" | "rooms" | "save";
export type OutputId = "items" | "receipt" | "status" | "summary" | "total";
export type ComponentSlug = "inn-night-math";
export type FixtureAction = {kind:"click"|"named"; selector:string}|{kind:"value";selector:string;value:string};
export interface Scenario {component:ComponentSlug;title:string;description:string;actions:FixtureAction[];expected:{selector:string;text:string}}
