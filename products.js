/* ============================================================
   PRODUCTS AND SERVICES
   Edit this file to change what shows on the website.

   Each item looks like this:
   { id:"x", name:"Name", desc:"Short description", price:25, category:"T-Shirts", img:"images/photo.jpg" }

   - price: a number like 25 or 113.5. Use null to show "Ask for price".
   - unit: optional text after the price, like "a copy" or "for each page".
   - img: a photo in the images folder. Leave it out to show an icon instead.
   - category: items with a category listed under "serviceCategories"
     (Shipping, Printing, Scanning, Fax, Notary, Services). The category "MoneyGram" has its own section appear in the
     Services section. Every other category appears under Merchandise.
   - Keep a comma after each item except the last one.
   ============================================================ */
window.PRODUCTS = [
  /* ---------- T-Shirts ---------- */
  { id:"tee-all-things", name:"I Can Do All Things Through Christ", desc:"Black graphic tee with tone-on-tone lettering. Ask us about sizes.", price:25, category:"T-Shirts", img:"images/tee-all-things.jpg" },
  { id:"tee-godly-woman", name:"A Godly Woman", desc:"Black graphic tee with bright pink lettering. Ask us about sizes.", price:25, category:"T-Shirts", img:"images/tee-godly-woman.jpg" },
  { id:"tee-daily-prayer", name:"Daily Prayer", desc:"Natural cream graphic tee with a prayer print. Ask us about sizes.", price:25, category:"T-Shirts", img:"images/tee-daily-prayer.jpg" },
  { id:"tee-god-first", name:"Putting God First", desc:"Bright neon yellow graphic tee with black lettering. Ask us about sizes.", price:25, category:"T-Shirts", img:"images/tee-god-first.jpg" },
  { id:"tee-daughter", name:"Daughter of the Most High", desc:"Purple graphic tee with tone-on-tone script. Ask us about sizes.", price:25, category:"T-Shirts", img:"images/tee-daughter.jpg" },
  { id:"tee-but-first", name:"But First I Prayed", desc:"Red graphic tee with bold black lettering. Ask us about sizes.", price:25, category:"T-Shirts", img:"images/tee-but-first.jpg" },
  { id:"tee-aglow", name:"A Glow That Can Only Come From God", desc:"Natural cream graphic tee with dark green lettering. Ask us about sizes.", price:25, category:"T-Shirts", img:"images/tee-aglow.jpg" },
  { id:"tee-blessed", name:"If Blessed Was a Person", desc:"Green graphic tee with a distressed block print. Ask us about sizes.", price:25, category:"T-Shirts", img:"images/tee-blessed.jpg" },
  { id:"tee-win-within", name:"How You Gonna Win", desc:"Brown graphic tee with a colorful portrait print. Ask us about sizes.", price:25, category:"T-Shirts", img:"images/tee-win-within.jpg" },

  /* ---------- Bags ---------- */
  { id:"bag-coach", name:"Coach Crossbody", desc:"Signature-print crossbody with a black adjustable strap.", price:113, category:"Bags", img:"images/bag-coach.jpg" },
  { id:"bag-mk", name:"Michael Kors Sling Bag", desc:"Navy and white logo-print sling bag with a front zip pocket.", price:95, category:"Bags", img:"images/bag-mk.jpg" },
  { id:"bag-dooney", name:"Dooney & Bourke Crossbody Set", desc:"Black multicolor logo-print crossbody with a matching wristlet.", price:null, category:"Bags", img:"images/bag-dooney.jpg" },

  /* ---------- MoneyGram (its own section) ---------- */
  { id:"mg-cash", name:"Cash Pickup", desc:"Send money for the receiver to pick up as cash.", price:null, category:"MoneyGram" },
  { id:"mg-wallet", name:"To Mobile Wallets", desc:"Send money straight to a mobile wallet.", price:null, category:"MoneyGram" },
  { id:"mg-debit", name:"To Debit Cards", desc:"Send money to a debit card.", price:null, category:"MoneyGram" },
  { id:"mg-bank", name:"To Bank Accounts", desc:"Send money to a bank account.", price:null, category:"MoneyGram" },
  { id:"mg-orders", name:"Print Money Orders", desc:"Money orders printed at the counter.", price:null, category:"MoneyGram" },

  /* ---------- Services (prices on request) ---------- */
  { id:"svc-fedex", name:"FedEx Shipping & Pickup", desc:"Ship your packages with FedEx and pick up held packages here.", price:null, category:"Shipping" },
  { id:"svc-ups", name:"UPS Shipping & Pickup", desc:"Ship your packages with UPS and pick up held packages here.", price:null, category:"Shipping" },
  { id:"svc-supplies", name:"Packing Supplies", desc:"Bubble wrap, boxes, envelopes, premade bags and other packaging materials.", price:null, category:"Shipping" },
  { id:"svc-copies", name:"Copies", desc:"Copies made at the counter.", price:1, unit:"a copy", category:"Printing" },
  { id:"svc-envelopes", name:"Envelopes", desc:"Regular envelopes without shipping (FedEx and UPS).", price:1, category:"Shipping" },
  { id:"svc-print", name:"Printing", desc:"Document printing.", price:null, category:"Printing" },
  { id:"svc-scan", name:"Scanning", desc:"Document scanning services.", price:null, category:"Scanning" },
  { id:"svc-fax", name:"Fax", desc:"Send and receive faxes.", price:1, unit:"for each page", category:"Fax" },
  { id:"svc-notary", name:"Notary Services", desc:"Notary public services at the counter.", price:20, category:"Notary" }
];
