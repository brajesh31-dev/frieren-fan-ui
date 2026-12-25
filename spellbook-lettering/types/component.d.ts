export type ControlId = "line" | "save" | "size" | "text" | "title";
export type OutputId = "body" | "heading" | "paper" | "status" | "summary";
export type ComponentSlug = "spellbook-lettering";
export type FixtureAction = {kind:"click"|"named"; selector:string}|{kind:"value";selector:string;value:string};
export interface Scenario {component:ComponentSlug;title:string;description:string;actions:FixtureAction[];expected:{selector:string;text:string}}
