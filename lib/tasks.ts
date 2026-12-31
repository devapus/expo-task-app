export interface Task{id:string;title:string;done:boolean}
export function addTask(tasks:Task[],title:string):Task[]{const t=title.trim(); if(!t) return tasks;
 return [{id:Date.now().toString(),title:t,done:false},...tasks];}
export function toggleTask(tasks:Task[],id:string):Task[]{return tasks.map(t=>t.id===id?{...t,done:!t.done}:t);}
export function removeTask(tasks:Task[],id:string):Task[]{return tasks.filter(t=>t.id!==id);}
