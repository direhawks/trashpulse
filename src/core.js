export const themes=["Terrarium", "Paper Peaks", "Moon Pool", "City Grid", "Prism", "Botanical", "Tide Chart", "Nordic Clay", "Signal Ring", "Parcel Lab", "Rail Station", "Arcade Alley", "Enamel Sign", "Vinyl Club", "Polaroid", "Workshop", "Nixie Tube", "Post Office", "Space Age", "Luggage Tag", "Launch Pad", "Curious Fox", "Harbour Crane", "Jack in the Box", "Night Train", "Sorting Robot", "Magic Hat", "Garden Swing", "Deep Dive", "Balloon Ride", "Morgenruten", "Byruten", "Klaptavlen", "Svævebanen", "Baglæsseren", "Fraktionsbåndet", "Varevognen", "Tipladet"];
const retiredTrash={"Kerbside": "Baglæsseren", "Night Loader": "Byruten", "Dockside": "Svævebanen", "Paper Press": "Klaptavlen", "Bottle Line": "Fraktionsbåndet", "Urban Sweeper": "Varevognen", "Timber Yard": "Varevognen", "Skip Express": "Tipladet", "Canal Cleanup": "Morgenruten", "Depot Shift": "Byruten"};

// Represent local calendar dates as UTC day numbers to avoid DST offsets.
export function calendarDay(date, timeZone) {
 const parts = new Intl.DateTimeFormat('en-CA',{timeZone,year:'numeric',month:'numeric',day:'numeric'}).formatToParts(date);
 const {year,month,day} = Object.fromEntries(parts.map(p=>[p.type,+p.value]));
 return Date.UTC(year,month-1,day)/86400000;
}
export function days(value,today,zone) {
 const s=String(value??'').trim().toLowerCase();
 if (/^(unknown|unavailable|none|)$/.test(s)) return null;
 if (/^\d{4}-\d\d-\d\dt.*(z|[+-]\d\d:?\d\d)$/.test(s) && Number.isFinite(Date.parse(s)))
   return calendarDay(new Date(s),zone)-today;
 // Home Assistant serializes whole-day counts as decimal strings too.
 // Only match a complete count so "2.01" still denotes a calendar date.
 const count=s.match(/^(?:om |in )?(-?\d{1,4})(?:\.0+)?(?:\s*(?:dage?|days?))?$/);
 if(count)return Number(count[1]);
 const iso=s.match(/\b(\d{4})-(\d{2})-(\d{2})/);
 const local=s.match(/\b(\d{1,2})[./-](\d{1,2})(?:[./-](\d{4}|\d{2}))?(?!\d)/);
 let y,m,d;
 if(iso) [,y,m,d]=iso;
 else if(local) [,d,m,y]=local;
 if(d){
   const year=y ? (+y<100?2000+ +y:+y) : new Date(today*86400000).getUTCFullYear();
   for(let i=year;i<=year+(y?0:4);i++){
     const dt=new Date(Date.UTC(i,m-1,+d));
     if(dt.getUTCMonth()!==m-1||dt.getUTCDate()!==+d) continue;
     const delta=dt.getTime()/86400000-today;
     if(y||delta>=0)return delta;
   }
   return null;
 }
 if(/\b(i dag|today)\b/.test(s))return 0;
 if(/\b(i morgen|tomorrow)\b/.test(s))return 1;
 const n=s.match(/^(?:om |in )?(-?\d{1,4})(?:\.0+)?(?:\s*(?:dage?|days?)\b|$)/);
 return n?+n[1]:null;
}
export const due=(d,x)=>d!==null&&d>=0&&d<=x;
