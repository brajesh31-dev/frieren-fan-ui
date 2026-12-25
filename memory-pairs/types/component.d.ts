export type ControlId = "hide" | "reset";
export type OutputId = "board" | "result" | "status" | "summary";
export type ComponentSlug = "memory-pairs";
export type FixtureAction = {kind:"click"|"named"; selector:string}|{kind:"value";selector:string;value:string};
export interface Scenario {component:ComponentSlug;title:string;description:string;actions:FixtureAction[];expected:{selector:string;text:string}}
