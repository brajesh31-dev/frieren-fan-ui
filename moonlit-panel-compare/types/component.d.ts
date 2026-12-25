export interface PanelState {readonly reveal:number;readonly day:number;readonly night:number}
export interface PanelModel {set(value:number):PanelState;snapshot():PanelState}
export declare function createPanelModel(initial?:number):PanelModel;
export interface RevealChangeDetail extends PanelState {readonly action:'slider'|'preset'|'scene'}
export declare class MoonlitPanelCompare extends HTMLElement {static observedAttributes:string[];readonly state:PanelState;reveal:number}
declare global {interface HTMLElementTagNameMap {'frieren-moonlit-panel-compare':MoonlitPanelCompare} interface HTMLElementEventMap {'reveal-change':CustomEvent<RevealChangeDetail>}}
