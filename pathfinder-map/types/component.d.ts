export type ControlId = "closed" | "end" | "reset" | "start";
export type OutputId = "edges" | "map" | "nodes" | "route" | "status" | "summary";
export type ComponentSlug = "pathfinder-map";
export type FixtureAction = {kind:"click"|"named"; selector:string}|{kind:"value";selector:string;value:string};
export interface Scenario {component:ComponentSlug;title:string;description:string;actions:FixtureAction[];expected:{selector:string;text:string}}
