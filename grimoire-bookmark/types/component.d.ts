export type ControlId = "mark" | "page" | "pages" | "restore";
export type OutputId = "meter" | "reading" | "remaining" | "ribbon" | "status" | "summary";
export type ComponentSlug = "grimoire-bookmark";
export type FixtureAction = {kind:"click"|"named"; selector:string}|{kind:"value";selector:string;value:string};
export interface Scenario {component:ComponentSlug;title:string;description:string;actions:FixtureAction[];expected:{selector:string;text:string}}
