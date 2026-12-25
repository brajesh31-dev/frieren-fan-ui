export type ControlId = "angle" | "count" | "save" | "width";
export type OutputId = "flower" | "petals" | "status" | "summary";
export type ComponentSlug = "flower-sigil";
export type FixtureAction = {kind:"click"|"named"; selector:string}|{kind:"value";selector:string;value:string};
export interface Scenario {component:ComponentSlug;title:string;description:string;actions:FixtureAction[];expected:{selector:string;text:string}}
