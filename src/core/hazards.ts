import { dangers } from './claims'
export type Hazard=keyof typeof dangers
export const hazards:Record<Hazard,{text:string,urgent?:string,after?:string,url:string}>=dangers
export const kinds=Object.keys(hazards) as Hazard[]
