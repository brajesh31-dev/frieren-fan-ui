export type ControlId = "file" | "folder" | "letter" | "undo";
export type OutputId = "letters" | "status" | "summary";
export type ComponentSlug = "letter-sort";
export type FixtureAction = {kind:"click"|"named"; selector:string}|{kind:"value";selector:string;value:string};
export interface Scenario {component:ComponentSlug;title:string;description:string;actions:FixtureAction[];expected:{selector:string;text:string}}
