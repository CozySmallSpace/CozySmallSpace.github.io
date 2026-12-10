/* CozySmallSpace — Smart Space Planner
   Category data + matching engine. Pure client-side, no server, no dependencies. */

var PLANNER_CATEGORIES = [
  { slug:"mirrors-for-small-rooms", title:"Mirrors for Small Rooms", group:"Storage & Organization", tag:"storage",
    renter:true, rooms:["bedroom","living","studio","entryway"], priority:["decor"], price:[25,90],
    cluster:"", stage:4,
    img:"/mirrors-for-small-rooms.jpg" },
  { slug:"space-saving-beds-with-storage", title:"Space-Saving Beds with Storage", group:"Multi-functional Furniture", tag:"furniture",
    renter:true, rooms:["bedroom","studio"], priority:["sleeping","storage"], price:[150,450],
    cluster:"bed", stage:1,
    img:"/space-saving-beds-with-storage.jpg" },
  { slug:"murphy-wall-beds-small-bedrooms", title:"Murphy Beds & Wall Beds", group:"Multi-functional Furniture", tag:"furniture",
    renter:false, rooms:["bedroom","studio"], priority:["sleeping","storage"], price:[400,1200],
    cluster:"bed", stage:1,
    img:"/murphy-wall-beds-small-bedrooms.jpg" },
  { slug:"no-wiring-lighting-ideas", title:"No-Wiring Lighting Ideas", group:"Lighting", tag:"lighting",
    renter:true, rooms:["any"], priority:["lighting"], price:[15,60],
    cluster:"", stage:3,
    img:"/no-wiring-lighting-ideas.jpg" },
  { slug:"compact-wardrobes-closet-systems", title:"Compact Wardrobes & Closet Systems", group:"Storage & Organization", tag:"storage",
    renter:true, rooms:["bedroom","studio","dorm"], priority:["storage"], price:[60,200],
    cluster:"wardrobe", stage:2,
    img:"/compact-wardrobes-closet-systems.jpg" },
  { slug:"no-drill-wall-shelves", title:"No-Drill Wall Shelves", group:"Renter-Friendly", tag:"renter",
    renter:true, rooms:["any"], priority:["storage","decor"], price:[20,70],
    cluster:"", stage:2,
    img:"/no-drill-wall-shelves.jpg" },
  { slug:"command-hooks-adhesive-wall-organizers", title:"Command Hooks & Adhesive Organizers", group:"Renter-Friendly", tag:"renter",
    renter:true, rooms:["any"], priority:["storage"], price:[10,35],
    cluster:"", stage:2,
    img:"/command-hooks-adhesive-wall-organizers.jpg" },
  { slug:"no-drill-curtain-rods-tension-rods", title:"No-Drill Curtain & Tension Rods", group:"Renter-Friendly", tag:"renter",
    renter:true, rooms:["bedroom","living","studio","bathroom"], priority:["decor","lighting"], price:[15,45],
    cluster:"", stage:4,
    img:"/no-drill-curtain-rods-tension-rods.jpg" },
  { slug:"under-sink-storage-organizers", title:"Under-Sink Storage & Organizers", group:"Storage & Organization", tag:"storage",
    renter:true, rooms:["kitchen","bathroom"], priority:["storage"], price:[20,65],
    cluster:"", stage:2,
    img:"/under-sink-storage-organizers.jpg" },
  { slug:"modular-convertible-sofas-small-living-rooms", title:"Modular & Convertible Sofas", group:"Multi-functional Furniture", tag:"furniture",
    renter:true, rooms:["living","studio"], priority:["seating","sleeping"], price:[300,900],
    cluster:"sofa", stage:1,
    img:"/modular-convertible-sofas.jpg" },
  { slug:"compact-sectional-sofas-small-living-rooms", title:"Compact Sectional Sofas", group:"Multi-functional Furniture", tag:"furniture",
    renter:true, rooms:["living","studio"], priority:["seating"], price:[250,700],
    cluster:"sofa", stage:1,
    img:"/compact-sectional-sofas-small-living-rooms.jpg" },
  { slug:"multifunctional-furniture-studio", title:"Multi-Functional Furniture for Studios", group:"Multi-functional Furniture", tag:"furniture",
    renter:true, rooms:["studio"], priority:["storage","seating","office"], price:[100,350],
    cluster:"", stage:1,
    img:"/multifunctional-furniture-studio.jpg" },
  { slug:"small-space-home-office-desks", title:"Small-Space Home Office Desks", group:"Multi-functional Furniture", tag:"furniture",
    renter:true, rooms:["bedroom","studio","living","dorm"], priority:["office"], price:[60,220],
    cluster:"desk", stage:1,
    img:"/small-space-home-office-desks.jpg" },
  { slug:"small-bedroom-storage-ideas", title:"Small Bedroom Storage Ideas", group:"Storage & Organization", tag:"storage",
    renter:true, rooms:["bedroom"], priority:["storage"], price:[25,120],
    cluster:"", stage:2,
    img:"/small-bedroom-storage-ideas.jpg" },
  { slug:"dorm-room-storage-organization-ideas", title:"Dorm Room Storage Ideas", group:"Storage & Organization", tag:"storage",
    renter:true, rooms:["dorm"], priority:["storage"], price:[15,70],
    cluster:"", stage:2,
    img:"/dorm-room-storage-organization-ideas.jpg" },
  { slug:"balcony-small-patio-furniture", title:"Balcony & Small Patio Furniture", group:"Multi-functional Furniture", tag:"furniture",
    renter:true, rooms:["balcony"], priority:["seating","dining"], price:[70,250],
    cluster:"", stage:1,
    img:"/balcony-small-patio-furniture.jpg" },
  { slug:"kitchen-storage-small-apartments", title:"Space-Saving Kitchen Storage", group:"Storage & Organization", tag:"storage",
    renter:true, rooms:["kitchen"], priority:["storage"], price:[20,90],
    cluster:"", stage:2,
    img:"/kitchen-storage-small-apartments.jpg" },
  { slug:"space-saving-dining-sets", title:"Space-Saving Dining Sets", group:"Multi-functional Furniture", tag:"furniture",
    renter:true, rooms:["studio","kitchen","living"], priority:["dining"], price:[150,450],
    cluster:"dining", stage:1,
    img:"/space-saving-dining-sets.jpg" },
  { slug:"room-dividers-studio-apartments", title:"Room Dividers for Studios", group:"Multi-functional Furniture", tag:"furniture",
    renter:true, rooms:["studio"], priority:["storage","decor"], price:[50,200],
    cluster:"", stage:1,
    img:"/room-dividers-studio-apartments.jpg" },
  { slug:"bedroom-furniture-sets-small-apartments", title:"Bedroom Furniture Sets", group:"Multi-functional Furniture", tag:"furniture",
    renter:true, rooms:["bedroom"], priority:["sleeping","storage"], price:[200,600],
    cluster:"bed", stage:1,
    img:"/bedroom-furniture-sets-small-apartments.jpg" },
  { slug:"entryway-storage-benches", title:"Entryway Storage Benches", group:"Storage & Organization", tag:"storage",
    renter:true, rooms:["entryway"], priority:["storage","seating"], price:[60,180],
    cluster:"", stage:1,
    img:"/entryway-storage-benches.jpg" },
  { slug:"small-bathroom-storage-ideas", title:"Small Bathroom Storage Ideas", group:"Storage & Organization", tag:"storage",
    renter:true, rooms:["bathroom"], priority:["storage"], price:[20,80],
    cluster:"", stage:2,
    img:"/small-bathroom-storage-ideas.jpg" },
  { slug:"tv-stands-media-consoles", title:"TV Stands & Media Consoles", group:"Storage & Organization", tag:"storage",
    renter:true, rooms:["living","studio","bedroom"], priority:["storage","decor"], price:[80,250],
    cluster:"tv", stage:1,
    img:"/tv-stands-media-consoles.jpg" },
  { slug:"electric-fireplace-tv-stands", title:"Electric Fireplace TV Stands", group:"Multi-functional Furniture", tag:"furniture",
    renter:true, rooms:["living","studio"], priority:["storage","decor","lighting"], price:[150,400],
    cluster:"tv", stage:1,
    img:"/electric-fireplace-tv-stands.jpg" },
  { slug:"pantry-food-storage-small-apartments", title:"Pantry & Food Storage Organizers", group:"Pantry & Food Storage", tag:"pantry",
    renter:true, rooms:["kitchen"], priority:["storage"], price:[20,50],
    cluster:"", stage:2,
    img:"/pantry-food-storage-small-apartments.jpg" },
  { slug:"laundry-solutions-small-apartments", title:"Laundry Solutions", group:"Laundry Solutions", tag:"laundry",
    renter:true, rooms:["bedroom","bathroom","studio"], priority:["storage"], price:[15,40],
    cluster:"", stage:2,
    img:"/laundry-solutions-small-apartments.jpg" },
  { slug:"indoor-plants-planters-small-apartments", title:"Indoor Plants & Planters", group:"Indoor Plants & Planters", tag:"plants",
    renter:true, rooms:["any"], priority:["decor"], price:[10,35],
    cluster:"", stage:4,
    img:"/indoor-plants-planters-small-apartments.jpg" },
  { slug:"wall-decor-removable-art-renters", title:"Wall Decor & Removable Art", group:"Wall Decor & Removable Art", tag:"walldecor",
    renter:true, rooms:["any"], priority:["decor"], price:[10,70],
    cluster:"", stage:4,
    img:"/wall-decor-removable-art-renters.jpg" },
  { slug:"cleaning-tidying-small-apartments", title:"Cleaning & Tidying Essentials", group:"Cleaning & Tidying", tag:"cleaning",
    renter:true, rooms:["any"], priority:["storage"], price:[15,80],
    cluster:"", stage:3,
    img:"/cleaning-tidying-small-apartments.jpg" },
  { slug:"smart-home-compact-tech-apartments", title:"Smart Home & Compact Tech", group:"Smart Home & Compact Tech", tag:"smarthome",
    renter:true, rooms:["any"], priority:["lighting","decor"], price:[10,30],
    cluster:"", stage:3,
    img:"/smart-home-compact-tech-apartments.jpg" },
  { slug:"air-purifiers-small-apartments", title:"Air Purifiers for Small Apartments", group:"Air & Comfort", tag:"smarthome",
    renter:true, rooms:["bedroom","living","studio","dorm"], priority:["comfort"], price:[70,250], cluster:"air", stage:3,
    img:"/air-purifiers-small-apartments.jpg" },
  { slug:"dehumidifiers-small-apartments", title:"Dehumidifiers for Small Apartments", group:"Air & Comfort", tag:"smarthome",
    renter:true, rooms:["bathroom","bedroom","studio","living"], priority:["comfort"], price:[40,250], cluster:"humidity", stage:3,
    img:"/dehumidifiers-small-apartments.jpg" },
  { slug:"space-heaters-small-rooms", title:"Space Heaters for Small Rooms", group:"Air & Comfort", tag:"smarthome",
    renter:true, rooms:["bedroom","living","studio","dorm","bathroom"], priority:["comfort"], price:[30,130], cluster:"heat", stage:3,
    img:"/space-heaters-small-rooms.jpg" },
  { slug:"cordless-stick-vacuums-small-apartments", title:"Cordless Stick Vacuums", group:"Cleaning & Tidying", tag:"cleaning",
    renter:true, rooms:["any"], priority:["cleaning"], price:[100,400], cluster:"vacuum", stage:3,
    img:"/cordless-stick-vacuums-small-apartments.jpg" },
  { slug:"robot-vacuums-small-apartments", title:"Robot Vacuums for Small Apartments", group:"Cleaning & Tidying", tag:"cleaning",
    renter:true, rooms:["studio","living","bedroom","dorm"], priority:["cleaning"], price:[150,450], cluster:"vacuum", stage:3,
    img:"/robot-vacuums-small-apartments.jpg" },
  { slug:"compact-kitchen-appliances-small-apartments", title:"Compact Kitchen Appliances", group:"Kitchen", tag:"pantry",
    renter:true, rooms:["kitchen","studio","dorm"], priority:["dining"], price:[40,200], cluster:"", stage:2,
    img:"/compact-kitchen-appliances-small-apartments.jpg" },
  { slug:"guest-beds-small-apartments", title:"Guest Beds for Small Apartments", group:"Multi-functional Furniture", tag:"furniture",
    renter:true, rooms:["living","studio","bedroom"], priority:["guests"], price:[60,300], cluster:"guestbed", stage:1,
    img:"/guest-beds-small-apartments.jpg" },
  { slug:"home-gym-small-apartments", title:"Home Gym for Small Apartments", group:"Home Gym", tag:"furniture",
    renter:true, rooms:["living","studio","bedroom"], priority:["fitness"], price:[30,350], cluster:"", stage:2,
    img:"/home-gym-small-apartments.jpg" },
  { slug:"pet-furniture-small-apartments", title:"Pet Furniture for Small Apartments", group:"Pets", tag:"plants",
    renter:true, rooms:["any"], priority:["pets"], price:[25,150], cluster:"", stage:2,
    img:"/pet-furniture-small-apartments.jpg" },
  { slug:"washable-rugs-small-living-rooms", title:"Washable Rugs", group:"Wall Decor & Removable Art", tag:"walldecor",
    renter:true, rooms:["living","bedroom","studio","entryway","dorm"], priority:["decor","pets","comfort"], price:[40,200], cluster:"rug", stage:4,
    img:"/washable-rugs-small-living-rooms.jpg" }
];

var PLANNER_ROOMS = [
  { key:"studio", label:"Studio Apartment", icon:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" > <path d="M12 10h.01" /> <path d="M12 14h.01" /> <path d="M12 6h.01" /> <path d="M16 10h.01" /> <path d="M16 14h.01" /> <path d="M16 6h.01" /> <path d="M8 10h.01" /> <path d="M8 14h.01" /> <path d="M8 6h.01" /> <path d="M9 22v-3a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v3" /> <rect x="4" y="2" rx="2" /> </svg>' },
  { key:"bedroom", label:"Small Bedroom", icon:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" > <path d="M2 4v16" /> <path d="M2 8h18a2 2 0 0 1 2 2v10" /> <path d="M2 17h20" /> <path d="M6 8v9" /> </svg>' },
  { key:"living", label:"Living Room", icon:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" > <path d="M20 9V6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v3" /> <path d="M2 16a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-5a2 2 0 0 0-4 0v1.5a.5.5 0 0 1-.5.5h-11a.5.5 0 0 1-.5-.5V11a2 2 0 0 0-4 0z" /> <path d="M4 18v2" /> <path d="M20 18v2" /> <path d="M12 4v9" /> </svg>' },
  { key:"dorm", label:"Dorm Room", icon:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" > <path d="M21.42 10.922a1 1 0 0 0-.019-1.838L12.83 5.18a2 2 0 0 0-1.66 0L2.6 9.08a1 1 0 0 0 0 1.832l8.57 3.908a2 2 0 0 0 1.66 0z" /> <path d="M22 10v6" /> <path d="M6 12.5V16a6 3 0 0 0 12 0v-3.5" /> </svg>' },
  { key:"balcony", label:"Balcony / Patio", icon:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" > <path d="M11 20a10 10 0 0010-10 25.9 25.9 0 00-1.04-7.281 1 1 0 00-1.755-.325C15.833 5.5 13 5.5 9.8 6.1A7 7 0 0011 20" /> <path d="M2 21a5 5 0 012.911-4.544C7.613 15.212 8.351 15.24 11 13" /> </svg>' },
  { key:"kitchen", label:"Kitchen", icon:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" > <path d="M2 12h20" /> <path d="M20 12v8a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2v-8" /> <path d="m4 8 16-4" /> <path d="m8.86 6.78-.45-1.81a2 2 0 0 1 1.45-2.43l1.94-.48a2 2 0 0 1 2.43 1.46l.45 1.8" /> </svg>' },
  { key:"bathroom", label:"Bathroom", icon:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" > <path d="m4 4 2.5 2.5" /> <path d="M13.5 6.5a4.95 4.95 0 0 0-7 7" /> <path d="M15 5 5 15" /> <path d="M14 17v.01" /> <path d="M10 16v.01" /> <path d="M13 13v.01" /> <path d="M16 10v.01" /> <path d="M11 20v.01" /> <path d="M17 14v.01" /> <path d="M20 11v.01" /> </svg>' },
  { key:"entryway", label:"Entryway", icon:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" > <path d="M10 21H2" /> <path d="M10 3H7a2 2 0 00-2 2v16" /> <path d="M14 12h.01" /> <path d="M19 21V5a2 2 0 00-1.675-1.974l-6.163-1.013A1 1 0 0010 3v18a1 1 0 001.124.992z" /> <path d="M22 21h-3" /> </svg>' }
];

var PLANNER_PRIORITIES = [
  { key:"storage", label:"More storage", icon:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" > <path d="M11 21.73a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73z" /> <path d="M12 22V12" /> <polyline points="3.29 7 12 12 20.71 7" /> <path d="m7.5 4.27 9 5.15" /> </svg>' },
  { key:"seating", label:"Seating", icon:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" > <path d="M19 9V6a2 2 0 0 0-2-2H7a2 2 0 0 0-2 2v3" /> <path d="M3 16a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-5a2 2 0 0 0-4 0v1.5a.5.5 0 0 1-.5.5h-9a.5.5 0 0 1-.5-.5V11a2 2 0 0 0-4 0z" /> <path d="M5 18v2" /> <path d="M19 18v2" /> </svg>' },
  { key:"sleeping", label:"A place to sleep", icon:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" > <path d="M2 20v-8a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v8" /> <path d="M4 10V6a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v4" /> <path d="M12 4v6" /> <path d="M2 18h20" /> </svg>' },
  { key:"office", label:"Home office", icon:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" > <path d="M18 5a2 2 0 0 1 2 2v8.526a2 2 0 0 0 .212.897l1.068 2.127a1 1 0 0 1-.9 1.45H3.62a1 1 0 0 1-.9-1.45l1.068-2.127A2 2 0 0 0 4 15.526V7a2 2 0 0 1 2-2z" /> <path d="M20.054 15.987H3.946" /> </svg>' },
  { key:"lighting", label:"Better lighting", icon:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" > <path d="M15 14c.2-1 .7-1.7 1.5-2.5 1-.9 1.5-2.2 1.5-3.5A6 6 0 0 0 6 8c0 1 .2 2.2 1.5 3.5.7.7 1.3 1.5 1.5 2.5" /> <path d="M9 18h6" /> <path d="M10 22h4" /> </svg>' },
  { key:"dining", label:"Cooking & dining", icon:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" > <path d="m16 2-2.3 2.3a3 3 0 0 0 0 4.2l1.8 1.8a3 3 0 0 0 4.2 0L22 8" /> <path d="M15 15 3.3 3.3a4.2 4.2 0 0 0 0 6l7.3 7.3c.7.7 2 .7 2.8 0L15 15Zm0 0 7 7" /> <path d="m2.1 21.8 6.4-6.3" /> <path d="m19 5-7 7" /> </svg>' },
  { key:"decor", label:"Visual / decor upgrade", icon:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" > <path d="M11 6 8 9" /> <path d="m16 7-8 8" /> <rect x="4" y="2" rx="2" /> </svg>' },
  { key:"cleaning", label:"Easier cleaning", icon:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3l1.9 5.1L19 10l-5.1 1.9L12 17l-1.9-5.1L5 10l5.1-1.9z"/><path d="M19 15v4M17 17h4"/></svg>' },
  { key:"comfort", label:"Air, warmth & comfort", icon:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M17.7 7.7a2.5 2.5 0 1 1 1.8 4.3H2"/><path d="M9.6 4.6A2 2 0 1 1 11 8H2"/><path d="M12.6 19.4A2 2 0 1 0 14 16H2"/></svg>' },
  { key:"guests", label:"Room for guests", icon:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>' },
  { key:"fitness", label:"Space to work out", icon:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M6 6v12M18 6v12M3 9v6M21 9v6M6 12h12"/></svg>' },
  { key:"pets", label:"Pet-friendly setup", icon:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="4" r="2"/><circle cx="18" cy="8" r="2"/><circle cx="20" cy="16" r="2"/><path d="M9 10a5 5 0 0 1 5 5v3.5a3.5 3.5 0 0 1-6.84 1.045Q6.52 17.48 4.46 16.84A3.5 3.5 0 0 1 5.5 10Z"/></svg>' }
];

var PLANNER_ROOM_LABEL = {};
PLANNER_ROOMS.forEach(function(r){ PLANNER_ROOM_LABEL[r.key] = r.label; });
var PLANNER_PRIORITY_LABEL = {};
PLANNER_PRIORITIES.forEach(function(p){ PLANNER_PRIORITY_LABEL[p.key] = p.label; });

var PLANNER_ROOM_LABEL = {};
PLANNER_ROOMS.forEach(function(r){ PLANNER_ROOM_LABEL[r.key] = r.label; });
var PLANNER_PRIORITY_LABEL = {};
PLANNER_PRIORITIES.forEach(function(p){ PLANNER_PRIORITY_LABEL[p.key] = p.label; });

/* ---- Translation helper: translated pages load /<lang>/planner-local.js which sets PLANNER_T ---- */
function PT(s, args){
  var t = (window.PLANNER_T && window.PLANNER_T[s]) || s;
  if (args) for (var k in args) t = t.split('{' + k + '}').join(args[k]);
  return t;
}
function plannerGuideUrl(slug){
  return (window.PLANNER_LINKS && window.PLANNER_LINKS[slug]) || ('/' + slug + '.html');
}

/* ---- Matching engine ---- */
function plannerBuildPlan(state){
  var room = state.room, renter = state.renter, priorities = state.priorities || [], budget = state.budget || 500;

  /* Only categories that suit this room (or any room) and the drilling answer */
  var pool = PLANNER_CATEGORIES.filter(function(c){
    return (!renter || c.renter) && (c.rooms.indexOf(room) !== -1 || c.rooms.indexOf("any") !== -1);
  }).map(function(c){
    var score = c.rooms.indexOf(room) !== -1 ? 3 : 1.2, matchedPriorities = [];
    priorities.forEach(function(p){
      if (c.priority.indexOf(p) !== -1) { score += 4; matchedPriorities.push(p); }
    });
    var over = c.price[0] > budget;
    if (over) score -= 3;
    else if (c.price[0] <= budget / Math.max(priorities.length, 1)) score += 1.5;
    return { cat:c, score:score, matchedRoom:true, matchedPriorities:matchedPriorities, over:over };
  }).sort(function(a,b){ return (b.score - a.score) || (a.over && b.over ? a.cat.price[0] - b.cat.price[0] : 0); });

  var picks = [], used = {}, clusters = {}, committed = 0;
  function free(x){ return !used[x.cat.slug] && !(x.cat.cluster && clusters[x.cat.cluster]); }
  function take(x){
    picks.push(x); used[x.cat.slug] = true;
    if (x.cat.cluster) clusters[x.cat.cluster] = true;
    if (!x.over) committed += x.cat.price[0];
  }

  /* 1) best match for each priority (even if it starts above budget: shown honestly) */
  priorities.forEach(function(p){
    for (var i=0;i<pool.length;i++){
      if (free(pool[i]) && pool[i].matchedPriorities.indexOf(p) !== -1){ take(pool[i]); break; }
    }
  });
  /* 2) fill up to 6 with affordable picks, one per need (no 3 beds), only while the budget covers each starting price */
  for (var i=0;i<pool.length && picks.length < 6;i++){
    var x = pool[i];
    if (!free(x) || x.over || x.score <= 0) continue;
    if (picks.length && committed + x.cat.price[0] > budget) continue;
    take(x);
  }

  if (picks.length === 0){
    PLANNER_CATEGORIES.filter(function(c){ return (!renter || c.renter) && c.price[0] <= budget; }).slice(0,4)
      .forEach(function(c){ picks.push({cat:c, score:0, matchedRoom:false, matchedPriorities:[], over:false, fallback:true}); });
  }

  /* Buying order: what you asked for first; inside that, big furniture, then storage, comfort/tech, decor. An over-budget idea stays next to what you asked for, labeled honestly. */
  picks.sort(function(a,b){
    var am = a.matchedPriorities.length ? 0 : 1, bm = b.matchedPriorities.length ? 0 : 1;
    return (am - bm) || (a.over - b.over) || (a.cat.stage - b.cat.stage) || (b.score - a.score);
  });

  /* Budget: every affordable pick gets at least its starting price,
     the rest is spread toward each pick's typical top price. */
  var inBudget = picks.filter(function(x){ return !x.over; });
  var left = budget;
  inBudget.forEach(function(x){ x.alloc = Math.min(x.cat.price[0], left); left -= x.alloc; });
  var headroom = inBudget.reduce(function(a,x){ return a + (x.cat.price[1] - x.alloc); }, 0);
  if (left > 0 && headroom > 0){
    var share = Math.min(1, left / headroom);
    inBudget.forEach(function(x){ x.alloc += Math.round((x.cat.price[1] - x.alloc) * share); });
  }
  var n = 0;
  picks.forEach(function(x){
    if (x.over) x.alloc = 0;
    x.fits = !x.over && x.alloc >= x.cat.price[0];
    x.step = x.over ? 0 : ++n;
  });
  picks.leftover = Math.max(0, budget - inBudget.reduce(function(a,x){ return a + x.alloc; }, 0));
  return picks;
}

/* Which 2 products to show inside a plan card: the ones whose price tier best matches the money set aside */
function plannerPickProducts(x, n){
  var slug = x.cat.slug;
  var list = (window.PLANNER_PRODUCTS_LOCAL && window.PLANNER_PRODUCTS_LOCAL[slug]) ||
             (window.PLANNER_PRODUCTS && window.PLANNER_PRODUCTS[slug]) || [];
  var level = 0;
  if (!x.over){
    var span = Math.max(1, x.cat.price[1] - x.cat.price[0]);
    var r = (x.alloc - x.cat.price[0]) / span;
    level = r < 0.34 ? 0 : (r < 0.67 ? 1 : 2);
  }
  return list.map(function(p, i){ return {p:p, i:i, d:Math.abs(p.t - level)}; })
    .sort(function(a,b){ return (a.d - b.d) || (a.i - b.i); })
    .slice(0, n).map(function(o){ return o.p; });
}

function plannerReasonChips(x, state){
  var chips = [];
  if (x.fallback){ chips.push(PT("Popular pick for your setup")); return chips; }
  if (x.over) chips.push(PT("Starts at ${n} (above your budget)", {n:x.cat.price[0]}));
  x.matchedPriorities.forEach(function(p){ chips.push(PT("Matches: {x}", {x:PT(PLANNER_PRIORITY_LABEL[p])})); });
  if (state.renter && x.cat.renter) chips.push(PT("No drilling needed"));
  if (x.matchedRoom){
    var rl = PT(PLANNER_ROOM_LABEL[state.room] || "Small space");
    chips.push(PT("Fits your {room}", {room: window.PLANNER_T ? rl : rl.toLowerCase()}));
  }
  if (x.fits) chips.push(PT("Fits your budget"));
  return chips.slice(0,3);
}
