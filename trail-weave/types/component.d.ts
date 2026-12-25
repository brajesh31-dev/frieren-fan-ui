export type StopId = 'inn'|'willow'|'grove'|'bridge'|'ridge'|'archive'|'camp';
export interface TrailState { readonly start:StopId;readonly limit:number;readonly path:readonly StopId[];readonly current:StopId;readonly distance:number;readonly remaining:number;readonly options:readonly StopId[] }
export interface TrailResult { readonly accepted:boolean;readonly reason:string;readonly state:TrailState }
export interface TrailModel { snapshot():TrailState;append(id:StopId):TrailResult;undo():TrailResult;reset():TrailResult;setStart(id:StopId):TrailState;setLimit(n:number):TrailState;setPath(value:StopId[]):TrailState }
export declare const STOPS: readonly Readonly<{id:StopId;label:string;x:number;y:number}>[];
export declare const TRAILS: readonly (readonly [StopId,StopId,number])[];
export declare function createTrailModel(config?:{start?:StopId;limit?:number}):TrailModel;
export interface TrailChangeDetail extends TrailState { readonly action:'append'|'undo'|'reset' }
export declare class TrailWeave extends HTMLElement { static observedAttributes:string[];readonly state:TrailState;path:StopId[];limit:number;reset():void;undo():TrailResult }
declare global { interface HTMLElementTagNameMap {'frieren-trail-weave':TrailWeave} interface HTMLElementEventMap {'trail-change':CustomEvent<TrailChangeDetail>} }
