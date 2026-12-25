export type ControlId = "break" | "clear";
export type OutputId = "amounts" | "purse" | "status" | "summary" | "total";
export type ComponentSlug = "coin-purse";
export type FixtureAction = {kind:"click"|"named"; selector:string}|{kind:"value";selector:string;value:string};
export interface Scenario {component:ComponentSlug;title:string;description:string;actions:FixtureAction[];expected:{selector:string;text:string}}
