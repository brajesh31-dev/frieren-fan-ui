export type ControlId = "era" | "first" | "second";
export type OutputId = "span" | "status" | "summary" | "timeline";
export type ComponentSlug = "memory-years";
export type FixtureAction = {kind:"click"|"named"; selector:string}|{kind:"value";selector:string;value:string};
export interface Scenario {component:ComponentSlug;title:string;description:string;actions:FixtureAction[];expected:{selector:string;text:string}}
