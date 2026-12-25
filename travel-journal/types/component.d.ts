export type ControlId = "add" | "day" | "save" | "text" | "undo";
export type OutputId = "entries" | "status" | "summary";
export type ComponentSlug = "travel-journal";
export type FixtureAction = {kind:"click"|"named"; selector:string}|{kind:"value";selector:string;value:string};
export interface Scenario {component:ComponentSlug;title:string;description:string;actions:FixtureAction[];expected:{selector:string;text:string}}
