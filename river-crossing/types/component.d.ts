export type ControlId = "duration" | "reset" | "time";
export type OutputId = "departures" | "result" | "status" | "summary";
export type ComponentSlug = "river-crossing";
export type FixtureAction = {kind:"click"|"named"; selector:string}|{kind:"value";selector:string;value:string};
export interface Scenario {component:ComponentSlug;title:string;description:string;actions:FixtureAction[];expected:{selector:string;text:string}}
