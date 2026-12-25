export type ControlId = "available" | "category" | "order";
export type OutputId = "items" | "status" | "summary";
export type ComponentSlug = "trader-inventory";
export type FixtureAction = {kind:"click"|"named"; selector:string}|{kind:"value";selector:string;value:string};
export interface Scenario {component:ComponentSlug;title:string;description:string;actions:FixtureAction[];expected:{selector:string;text:string}}
