export type ControlId = "color" | "reset" | "rotate" | "undo";
export type OutputId = "mosaic" | "status" | "summary";
export type ComponentSlug = "mosaic-rotation";
export type FixtureAction = {kind:"click"|"named"; selector:string}|{kind:"value";selector:string;value:string};
export interface Scenario {component:ComponentSlug;title:string;description:string;actions:FixtureAction[];expected:{selector:string;text:string}}
