export type ControlId = "category" | "clear" | "favorites" | "query";
export type OutputId = "notices" | "status" | "summary";
export type ComponentSlug = "guild-notices";
export type FixtureAction = {kind:"click"|"named"; selector:string}|{kind:"value";selector:string;value:string};
export interface Scenario {component:ComponentSlug;title:string;description:string;actions:FixtureAction[];expected:{selector:string;text:string}}
