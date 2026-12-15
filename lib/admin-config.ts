export type Field={k:string;l:string;t?:'area'|'image'|'tags'|'number'|'select';o?:string[]}
export const CONFIG:Record<string,{label:string;fields:Field[];title:string}>={
  projects:{label:'Projects',title:'title',fields:[{k:'title',l:'Title'},{k:'description',l:'Description',t:'area'},{k:'image_url',l:'Thumbnail',t:'image'},{k:'tech',l:'Technologies (comma separated)',t:'tags'},{k:'live_url',l:'Live demo URL'},{k:'github_url',l:'GitHub URL'}]},
  skills:{label:'Skills',title:'name',fields:[{k:'name',l:'Name'},{k:'level',l:'Level (0–100)',t:'number'}]},
  experience:{label:'Experience',title:'title',fields:[{k:'kind',l:'Type',t:'select',o:['work','education','achievement']},{k:'title',l:'Title'},{k:'org',l:'Organisation'},{k:'period',l:'Period'},{k:'description',l:'Description',t:'area'}]},
}
export const SETTINGS:Field[]=[{k:'headline',l:'Homepage headline'},{k:'roles',l:'Animated phrases (comma separated)',t:'tags'},{k:'intro',l:'Short introduction',t:'area'},{k:'about',l:'About me',t:'area'},{k:'avatar_url',l:'Profile picture',t:'image'},{k:'email',l:'Contact email'},{k:'github',l:'GitHub URL'},{k:'linkedin',l:'LinkedIn URL'},{k:'seo_title',l:'SEO title'},{k:'seo_description',l:'SEO description',t:'area'}]
