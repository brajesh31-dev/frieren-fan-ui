export type ControlId = "a" | "b" | "equal" | "swap";
export type OutputId = "beam" | "left" | "result" | "right" | "status" | "summary";
export type ComponentSlug = "pack-balance";
export type FixtureAction = {kind:"click"|"named"; selector:string}|{kind:"value";selector:string;value:string};
export interface Scenario {component:ComponentSlug;title:string;description:string;actions:FixtureAction[];expected:{selector:string;text:string}}
