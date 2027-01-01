import type { Group } from "three";
import type { Palette } from "./kit";

export type View = { eye: [number,number,number]; aim: [number,number,number]; fov?: number };
export interface Stop extends View { selector: string; name: string; align?: number }
export type Frame = { step:number; x:number; y:number; active:string; compact:boolean; progress:number; hover?:string };
export type World = {
  root:Group;
  stops:Stop[];
  animate:(state:Frame)=>void;
  focus?:(active:string,compact:boolean)=>View | undefined;
  selection?:()=>string;
  center?:(state:Frame)=>[number,number];
};
export type Builder = (p:Palette)=>World;
