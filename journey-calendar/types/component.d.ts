export type ControlId = "day" | "days" | "reset";
export type OutputId = "arrival" | "departure" | "status" | "summary";
export type ComponentSlug = "journey-calendar";
export type FixtureAction = {kind:"click"|"named"; selector:string}|{kind:"value";selector:string;value:string};
export interface Scenario {component:ComponentSlug;title:string;description:string;actions:FixtureAction[];expected:{selector:string;text:string}}
