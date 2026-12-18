export type Incident = { id: number; title: string; category: string; region: string; district: string; severity: string; status: string; date: string; description: string; lat: number; lng: number };
export type Resource = { id: number; name: string; type: string; region: string; district: string; status: string; lat: number; lng: number };
export const regions = ['Lower Juba', 'Middle Juba', 'Gedo'];
// Illustrative demonstration locations only. Replace with verified Ministry/GIS data before operational use.
export const initialIncidents: Incident[] = [
  {id:1,title:'Seasonal water stress observation',category:'Drought',region:'Gedo',district:'Bardhere',severity:'High',status:'Under review',date:'2026-11-18',description:'Illustrative field observation of reduced water availability.',lat:2.344,lng:42.276},
  {id:2,title:'Riverbank erosion report',category:'Land degradation',region:'Middle Juba',district:'Jilib',severity:'Medium',status:'Open',date:'2026-11-21',description:'Sample report requiring field verification.',lat:0.489,lng:42.785},
  {id:3,title:'Solid waste concern',category:'Pollution',region:'Lower Juba',district:'Kismayo',severity:'Low',status:'Resolved',date:'2026-11-25',description:'Demonstration record for the prototype.',lat:-0.358,lng:42.545},
  {id:4,title:'Flood-risk monitoring point',category:'Flooding',region:'Lower Juba',district:'Afmadow',severity:'High',status:'Monitoring',date:'2026-12-02',description:'Sample monitoring location; not an official alert.',lat:0.518,lng:42.071}
];
export const initialResources: Resource[] = [
  {id:1,name:'Juba River monitoring point',type:'River / water source',region:'Lower Juba',district:'Kismayo',status:'Sample record',lat:-0.358,lng:42.545},
  {id:2,name:'Jilib vegetation observation area',type:'Forest / vegetation',region:'Middle Juba',district:'Jilib',status:'Needs verification',lat:0.489,lng:42.785},
  {id:3,name:'Bardhere water point',type:'Water source',region:'Gedo',district:'Bardhere',status:'Sample record',lat:2.344,lng:42.276},
  {id:4,name:'Afmadow land observation',type:'Land / soil',region:'Lower Juba',district:'Afmadow',status:'Sample record',lat:0.518,lng:42.071}
];
export const projects = [
  {id:1,name:'Community tree-planting initiative',region:'Lower Juba',status:'In progress',progress:62},
  {id:2,name:'Water-source condition assessment',region:'Gedo',status:'Planning',progress:25},
  {id:3,name:'Land restoration demonstration',region:'Middle Juba',status:'In progress',progress:48}
];
