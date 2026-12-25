export type ControlId = "n" | "save" | "step";
export type OutputId = "lines" | "points" | "sigil" | "status" | "summary";
export type ComponentSlug = "sigil-geometry";
export type FixtureAction = {kind:"click"|"named"; selector:string}|{kind:"value";selector:string;value:string};
export interface Scenario {component:ComponentSlug;title:string;description:string;actions:FixtureAction[];expected:{selector:string;text:string}}
