export type ControlId = "end" | "progress" | "start";
export type OutputId = "distance" | "line" | "marker" | "status" | "summary" | "trail";
export type ComponentSlug = "trail-progress";
export type FixtureAction = {kind:"click"|"named"; selector:string}|{kind:"value";selector:string;value:string};
export interface Scenario {component:ComponentSlug;title:string;description:string;actions:FixtureAction[];expected:{selector:string;text:string}}
