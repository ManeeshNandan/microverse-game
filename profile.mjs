export const SKINS=Object.freeze([
 {id:'native',name:'Native',color:null,requirement:0},
 {id:'solar',name:'Solar flare',color:'#ffca73',requirement:2},
 {id:'aurora',name:'Aurora',color:'#bda7ff',requirement:4},
 {id:'crimson',name:'Crimson tide',color:'#ff779c',requirement:6},
 {id:'spectral',name:'Spectral',color:'#e6fcff',requirement:8}
]);
export function normalizeProfile(value,achievementCount=0){
 const count=Number.isFinite(achievementCount)?Math.max(0,Math.floor(achievementCount)):0;
 const available=SKINS.filter(s=>s.requirement<=count);
 return {skin:available.some(s=>s.id===value?.skin)?value.skin:'native',available:available.map(s=>s.id)};
}
export function selectSkin(id,count){return normalizeProfile({skin:id},count);}
export function skinColor(id,count,fallback){const p=normalizeProfile({skin:id},count);return SKINS.find(s=>s.id===p.skin)?.color||fallback;}
