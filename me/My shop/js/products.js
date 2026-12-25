const PRODUCTS=[
    {id:1, name:"Blue Cat6 UTP Cable(305m box)", category:"Cables", price:990, hue:24, featured:true, description:"High-quality CAt6 cable with RJ45 connectors for reliable natwork connections",image:"images/bcat6.jpg"},
    {id:2, name:"Grey Cat6 UTP Cable(305m box)", category:"Cables", price:990, hue:140, featured:false, description:"High-quality CAt6 cable with RJ45 connectors for reliable natwork connections",image:"images/gcat6.jpg"},
    {id:3, name:"Green Cat6 Patch Cable", category:"Cables", price:600, hue:210, featured:true, description:"High-quality CAt6 cable with RJ45 connectors for reliable natwork connections ",image:"images/gpatch.jpg"},
    {id:4, name:"Yellow Single mode fibre cable", category:"Cables", price:190, hue:210, featured:false, description:"Single-mode Fibre-optic cable designed for high-speed data transmission over long distances in telecommunications and network infrastructure ",image:"images/yfo.jpg"},
    {id:5, name:"White Fibre-optic Patch cable", category:"Cables", price:155, hue:10, featured:true, description:"Fibre-optic patch cable designed to connect compactible optical networking equipment for reliable data transmition",image:"images/wfo.jpg"},
    {id:6, name:"Dual-Band Wi-Fi Router", category:"Network devices", price:650, hue:45, featured:false, description:"Dual-band wireless router that provides reliable Wi-Fi connectivity for multiple devices in homes and small offices ",image:"images/fr.jpg"},
    {id:7, name:"wireless Router(3 Antennas)", category:"Network devices", price:450, hue:45, featured:false, description:"Wireless routers featuring 3 external antennas to provide improved network coverage and stable internet connectivity.",image:"images/wr.jpg"},
    {id:8, name:"8-Port Gigabit Switch ", category:"Network devices", price:350, hue:38, featured:false, description:"Compact 8-port Giga bit Ethernet switch that aloows multiple wired devices to connect to same local network",image:"images/pgs.jpg"},
    {id:9, name:"48-Port PoE Switch", category:"Network devices", price:5000, hue:330, featured:true, description:"48-port Power over Ethernet switch designed to connect multiple network devices while suppling power to compatible cables through Ethernet cables  ",image:"images/poe.jpg"},
    {id:10, name:"RJ45 Connectors(100 pieces)", category:"Accessories", price:90, hue:260, featured:false, description:"Pack of 100 RJ45 connectors designed for terminating Ethernet cables and creating reliable wired connections",image:"images/rj.jpg"},
    {id:11, name:"Cat6 keystone Jack", category:"Accessories", price:25, hue:90, featured:false, description:"Cat6 keystone jack designed for structured network installation,wall outlets and patch panel connections",image:"images/k.jpg"},
    {id:12, name:"24-Port Patch Panel", category:"Accessories", price:550, hue:16, featured:false, description:"24-port network patch panel designed to organise and manage Ethernet cable connection in server rooms and network cabinets",image:"images/ppp.jpg"},
    {id:13, name:"RJ45 Crimping Tool", category:"Tools", price:140, hue:50, featured:true, description:"Hand held crimping tool designed for attaching RJ45 connectors to Ethernet cables during network installation and maintainance",image:"images/tool.jpg"},
    {id:14, name:"Modular Patch Panel", category:"Accessories", price:750, hue:79, featured:false, description:"Modular Patch Panel that provides and organised soltion for managing structured network cabling and multiple connections",image:"images/mpp.jpg"},
    {id:15, name:"HDMI-3m", category:"Cables", price:50, hue:79, featured:false, description:"Quality HDMI for connection between devices like TVS, latops, projectors and game consoles",image:"images/hd.jpg"},
    {id:18, name:"HDMI-20m", category:"Cables", price:180, hue:79, featured:false, description:"Quality HDMI for connection between devices like TVS, latops, projectors and game consoles",image:"images/hd.jpg"},
    {id:19, name:"Cat6a", category:"Cables", price:300, hue:79, featured:false, description:"High speed network cable with extra shieldind",image:"images/cat.jpg"}, 
    {id:20, name:"Coaxial cable", category:"Cables", price:50, hue:79, featured:false, description:"High frequency coaxial cable suitable for TV to antennas, and moderm connections",image:"images/coa.jpg"},
    {id:21, name:"4G Modem", category:"Network devices", price:250, hue:79, featured:false, description:"Wireless and portable modem to connectto connect to cellular or wireless networks",image:"images/mod.jpg"},
    {id:22, name:"7 Tools Network Case Kit", category:"Tools", price:740, hue:79, featured:false, description:"Quality HDMI for connection between devices like TVS, latops, projectors and game consoles",image:"images/toolk.jpg"},
     {id:15, name:"15-in-1 Networking Toolkit", category:"Tools", price:1400, hue:79, featured:false, description:"Quality HDMI for connection between devices like TVS, latops, projectors and game consoles",image:"images/15toolkit.jpg"},
];
const CATEGORIES=[...new Set(PRODUCTS.map(p => p.category))];
function formatPrice(n){
    return "GH₵" +n.toFixed(2);
}
function productMedia(p){
    if (p.image){
        return`<img src="${p.image}" alt="${p.name}" loading="lazy">`;
    }
    return `<div class="placeholder" style="--h:${p.hue}" aria-hidden="true">${p.name.charAt(0)}</div>`;
}
function productCard(p){
    return`
    <article class="card">
        <div class="card-media">${productMedia(p)}</div>
        <div class="card-body">
            <p class="card-cat">${p.category}</p>
            <h3 class="card-title">${p.name}</h3>
            <p class="card-desc">${p.description}</p>
            <div class="card-foot">
                <span class="price">${formatPrice(p.price)}</span>
                <button class="btn btn-small" data-add="${p.id}">Add to Cart</button>
            </div>
        </div>

    </article>`;
}
 