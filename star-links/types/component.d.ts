export type ControlId = "connect" | "from" | "save" | "to" | "undo";
export type OutputId = "links" | "sky" | "stars" | "status" | "summary";
export type ComponentSlug = "star-links";
export type FixtureAction = {kind:"click"|"named"; selector:string}|{kind:"value";selector:string;value:string};
export interface Scenario {component:ComponentSlug;title:string;description:string;actions:FixtureAction[];expected:{selector:string;text:string}}
