export type ControlId = "a" | "b" | "ratio" | "save" | "swap";
export type OutputId = "a-view" | "b-view" | "hex" | "mix" | "status" | "summary";
export type ComponentSlug = "ink-blender";
export type FixtureAction = {kind:"click"|"named"; selector:string}|{kind:"value";selector:string;value:string};
export interface Scenario {component:ComponentSlug;title:string;description:string;actions:FixtureAction[];expected:{selector:string;text:string}}
