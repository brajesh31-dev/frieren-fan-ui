export type ControlId = "people" | "reset" | "tokens";
export type OutputId = "remainder" | "shares" | "status" | "summary";
export type ComponentSlug = "supply-shares";
export type FixtureAction = {kind:"click"|"named"; selector:string}|{kind:"value";selector:string;value:string};
export interface Scenario {component:ComponentSlug;title:string;description:string;actions:FixtureAction[];expected:{selector:string;text:string}}
