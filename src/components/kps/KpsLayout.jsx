import { useState, useEffect, useRef } from 'react'
import { initPixel, trackPageView, trackLead } from './metaPixel'
import { initGA } from './googleAnalytics'

const NAVY   = '#1B2B4B'
const CREAM  = '#FAFAF8'
const WARM   = '#F4F1EB'
const STONE  = '#E8E4DC'
const GOLD   = '#C9A84C'
const MUTED  = '#8A8278'
const BORDER = '#E4E0D8'
const RUST   = '#C4622D'

const LOGO_WHITE = '/kps/logo-white.png'
const LOGO_BLUE  = '/kps/logo-blue.png'
const PATTERN_URL = '/kps/pattern.jpg'

const MEMORIAL = {
  name: 'Memorial',
  address: '8412 Interstate 10 Frontage Rd #350, Houston, TX 77024',
  phone: '(713) 677-0921',
  email: 'kerrypauly@gmail.com',
  resy: 'https://resy.com/cities/houston-tx/venues/kps-kitchen',
  order: 'https://order.toasttab.com/online/kpskitchen-spring-valley?diningOption=takeout',
  hours: [
    { day: 'Monday', closed: true },
    { day: 'Tuesday', time: '11:00 AM – 9:00 PM' },
    { day: 'Wednesday', time: '11:00 AM – 9:00 PM' },
    { day: 'Thursday', time: '11:00 AM – 9:00 PM' },
    { day: 'Friday', time: '11:00 AM – 9:00 PM' },
    { day: 'Saturday', time: '11:00 AM – 9:00 PM' },
    { day: 'Sunday', time: '10:00 AM – 8:00 PM' },
  ]
}

// ─── Design system ────────────────────────────────────────────
const EYEBROW_STYLE = { fontFamily:'DM Sans', fontSize:10, fontWeight:700, letterSpacing:'4px', textTransform:'uppercase', color:MUTED, marginBottom:14 }
const H2_STYLE = { fontFamily:'Playfair Display,serif', fontSize:'clamp(26px,3.5vw,42px)', fontWeight:400, fontStyle:'italic', color:NAVY, lineHeight:1.15 }
const PILL_BTN = { background:'none', border:`1px solid ${NAVY}`, borderRadius:999, fontFamily:'DM Sans', fontSize:11, fontWeight:700, letterSpacing:'3px', textTransform:'uppercase', color:NAVY, cursor:'pointer', padding:'11px 24px', transition:'all 0.2s' }
const SOLID_BTN = { background:NAVY, border:`1px solid ${NAVY}`, borderRadius:999, fontFamily:'DM Sans', fontSize:11, fontWeight:700, letterSpacing:'3px', textTransform:'uppercase', color:'#fff', cursor:'pointer', padding:'12px 26px', transition:'opacity 0.2s' }

const PRESS_ITEMS = [
  { label:'EATER', quote:"One of Houston's best hidden gem restaurants.", url:'https://houston.eater.com/maps/best-hidden-gem-underrated-restaurants-houston' },
  { label:'SHOUTOUT HTX', quote:'Heartfelt service meets culinary excellence.', url:'https://shoutouthtx.com/meet-kerry-pauly-owner-kps-kitchen/' },
]

// ─── Menu data (lunch & dinner) ───────────────────────────────
const MEMORIAL_MENU = [
  { name:'Starters', items:[
    { name:'Cheese & Charcuterie Plate*', description:'Houston Dairymaids cheeses and charcuterie, fruit, nuts and toasted crostini', price:'19' },
    { name:'Mama Pauly\'s Meatballs', description:'All beef meatballs, marinara and garlic bread', price:'16' },
    { name:'Popcorn Chicken Bites', price:'12' },
    { name:'Third-Coast Crab Cake*', price:'23' },
    { name:'Pear & Hazelnut Burrata', price:'16' },
    { name:"KP's Wicked Wings", description:'Buffalo, hot honey, bbq, lemon pepper', price:'12' },
    { name:'Chipotle Pimento Cheese Dip', description:'Crostinis', price:'12' },
    { name:'Spinach & Artichoke Dip', price:'14' },
    { name:'White Truffle Devil Eggs*', description:'Chips', price:'15' },
    { name:'Crispy Artichoke Hearts', price:'12' },
  ]},
  { name:'Soup & Salads', note:'Add a protein: grilled chicken $6 · chicken tenders (2) $6 · grilled salmon $10', items:[
    { name:'Simple House Salad', description:'Mixed greens, carrots, cucumbers and herb vinaigrette', price:'7' },
    { name:'Classic Caesar*', description:'Chopped romaine, Caesar dressing, rustic croutons, parmesan', price:'14' },
    { name:'Farro Salad', description:'Mixed greens, crispy artichokes, grapes, and herb vinaigrette', price:'16' },
    { name:'Cobb Salad*', description:'Blue cheese, avocado, egg, roasted chicken, ham, bacon', price:'20' },
    { name:'Crunchy Asian Salad*', description:'Mixed greens, wontons, snow peas, sprouts, sesame seeds', price:'16' },
  ]},
  { name:'Sides', note:'$12 each', items:[
    { name:"'Elote' Mac N Cheese", description:'Cheesy mac loaded with corn, chile-lime and cilantro. A Mexican twist.' },
    { name:'Fried Brussels Sprouts', description:'Fish sauce caramel' },
    { name:'Crispy Cauliflower', description:'Marcona almonds, currants, basil' },
    { name:'Braised Red Cabbage', description:'Goat cheese' },
    { name:'Truffle-Parmesan Fries' },
    { name:'Beans | Greens | Corn', description:'Fresh kale, sweet corn, and butter beans finished with fennel and rosemary' },
    { name:'Potatoes Au Gratin' },
    { name:'Market Veggie Medley', description:'Roasted broccoli, carrots and cauliflower with herb butter' },
  ]},
  { name:'Handhelds', items:[
    { name:"KP's Bacon Double Cheeseburger", description:'American cheese, dijonaise & brioche bun', price:'17' },
    { name:'Sliders & Fries', description:'Pick two: classic burger, Italian meatball, hot chicken or steak sandwich (+$1)', price:'14' },
    { name:'Veggie Burger', description:'Homemade veggie burger, red pepper aioli, lettuce, tomato, pickle, onions and toasted brioche', price:'16' },
    { name:'Hot Chicken Sandwich', description:'Hot honey & ranch, coleslaw, on a brioche bun', price:'17' },
    { name:'The Prime Drip Steak Sandwich*', description:'Shaved prime rib, Monterey Jack, red pepper aioli, & house made au jus', price:'23' },
    { name:'Club Sandwich', description:'Ham, turkey and bacon with basil aioli, tomato and dueling cheeses', price:'19' },
  ]},
  { name:'Fire Grill Features', items:[
    { name:"Today's Catch*", description:'Simply grilled and served over a savory succotash of sweet corn, gigante beans, and kale', price:'29' },
    { name:'Twelve Hour Ribs', description:'Hand cut fries and slaw', price:'28' },
    { name:'Grilled Salmon Plate*', description:'Atlantic Salmon, chimichurri, hazelnut vinegar, roasted veggies and pea puree', price:'26' },
    { name:"Papa Fred's Pork Chop", description:'Braised red cabbage, mashed potatoes, and apricot glaze', price:'32' },
    { name:'Steak Feature*', description:'Premium steak, expertly grilled and paired with gratin potatoes and grilled asparagus', price:'MKT' },
  ]},
  { name:'House Specialties', items:[
    { name:'Rigatoni Bolognese', description:'100% beef bolognese with tomatoes, red wine, rigatoni and parmigiano reggiano', price:'26' },
    { name:'Rosemary-Lemon Chicken', description:'Roasted half chicken over orzo, spinach and mushrooms', price:'26' },
    { name:"Crispy Sweet n' Sour Shrimp", description:'Served with fries, slaw and ranch', price:'26' },
    { name:'Buttermilk Chicken Platter', description:'Hand cut fries and ranch', price:'19' },
    { name:'Butternut & Chickpea Masala', description:'Indian spices, tomatoes, and roasted butternut squash, served with basmati rice', price:'21' },
  ]},
  { name:'Lunch', note:'Available 11 – 3, weekdays', items:[
    { name:'Seasonal Quiche*', description:'What is chef cooking in the kitchen? Order and find out. Served with house salad', price:'16' },
    { name:"KP's 'One & Done' Burger", description:'Single patty burger, American cheese, bacon, Dijonnaise & fries', price:'12' },
    { name:'Soup & Salad', description:'Soup of the day and your choice of house or caesar salad', price:'12' },
    { name:'Grilled Salmon Plate*', description:'Grilled salmon filet, sweet peas and chimichurri, market veggies', price:'20' },
    { name:'Hot Chicken Sandwich', description:'Crispy chicken breast, draped in hot honey with slaw, ranch & chips', price:'16' },
    { name:'Grilled Chicken & Veggies', description:'Herb grilled chicken breast on a bed of seasonal market fresh veggies', price:'16' },
  ]},
  { name:'Kids', note:'$10 each', items:[
    { name:'Cheeseburger', price:'10' },
    { name:'Chicken Tenders', price:'10' },
    { name:'Mac and Cheese and Corn', price:'10' },
    { name:'Grilled Cheese | Chips', price:'10' },
    { name:'Butter Pasta', price:'10' },
  ]},
]

// Menu-wide notes shown at the foot of the /menu page
const MENU_NOTES = [
  'All of our food is made from scratch. Some items will have limited availability. If you have allergies, please alert us — not all ingredients are listed. A 20% gratuity is added to parties of six or more.',
  '*Consuming raw or undercooked meat, seafood or eggs may increase your risk of foodborne illness.',
]

// Happy Hour is a separate menu with its own page. Every item is $7.
const HAPPY_HOUR = {
  hours: 'All Day Wednesday & Saturday · Tuesday, Thursday & Friday 3–6 PM',
  drinks: [
    { name:'Moscow Mule', description:'Ginger laced and made with sake-based vodka', price:'7' },
    { name:'Grapefruit Paloma', description:'Tangy grapefruit, lime, Sabe tequila-sake', price:'7' },
    { name:'Les Allies Brut, FR', description:'Dry, crispy, mineral', price:'7' },
    { name:'Yealands Sauvignon Blanc, NZ', description:'Dry, lime zest, mango, dill', price:'7' },
    { name:'Man Family Chardonnay, SA', description:'Pineapple, peaches, light oak', price:'7' },
    { name:'La Meridiana Rosé, IT', description:'Dry rosé from the Lake Garda region, Italy', price:'7' },
    { name:'Padrillos Malbec, AR', description:'Ripe plum, leather, pepper', price:'7' },
  ],
  bites: [
    { name:'Mama Pauly\'s Meatballs', price:'7' },
    { name:'Chipotle Pimento Cheese Dip', price:'7' },
    { name:'White Truffle Devil Eggs', price:'7' },
    { name:'Buttermilk Popcorn Chicken Bites', price:'7' },
    { name:'Chicken Fried Artichoke Hearts', price:'7' },
    { name:'Parmesan Truffle Fries', price:'7' },
    { name:'Single Cheeseburger', description:'Classic cheeseburger with lettuce, tomatoes, pickles', price:'7' },
  ],
}

// ─── Brunch menu (weekends) ───────────────────────────────────
const BRUNCH_MENU = [
  { name:'Priorities', note:'Our cocktails are made with ‘Sabe’ brand sake-based spirits', items:[
    { name:'Lavender Lemonade Freeze', description:'Frozen lavender and lemon cocktail with a perfect balance of floral notes and fresh citrus', price:'10' },
    { name:'Mimosas of the Moment', description:'Glass or carafe, pick your flavor', price:'$5 | $20' },
    { name:'Espresso Martini', description:'Our twist on a classic espresso martini will take the edge off', price:'14' },
  ]},
  { name:'Hungry Classics', items:[
    { name:'Crispy Fried Rice', description:'Crispy chicken, signature fried rice, hot honey & red pepper aioli, fried egg', price:'18', tag:'New' },
    { name:'Crab Cake & Eggs Your Way', description:'Grilled asparagus, hollandaise', price:'25', tag:'New' },
    { name:'French Toast Breakfast Sandwich', description:'Scrambled eggs, ham, American cheese, lettuce, tomato, breakfast potatoes', price:'21', tag:'New' },
    { name:'Steak and Eggs', description:'Premium steak, roasted potatoes, eggs your way', price:'MKT', tag:'New' },
    { name:'Chicken Benny Sliders', description:'Crispy chicken, poached eggs, topped with hollandaise, buffalo sauce and a drizzle of hot honey', price:'17' },
    { name:'All American Breakfast', description:'Eggs your way, bacon, sausage and roasted potatoes. Choose a croissant or homemade buttermilk biscuit', price:'18' },
    { name:'Classic Egg Benedict', description:'Buttermilk biscuit topped with smoked ham, poached egg, hollandaise and a side of crispy potatoes', price:'20' },
    { name:'Seasonal Quiche*', description:'What is chef cooking in the kitchen? Order and find out. Served with house salad', price:'19' },
    { name:'Brioche French Toast', description:'French toast, whipped cream, berries, maple syrup & bacon', price:'16' },
    { name:'Buttermilk Pancakes & Bacon', description:'Homemade pancakes, whipped butter, and bacon', price:'17' },
  ]},
  { name:'Sundays Only · Fried Chicken Family Meal', items:[
    { name:'Our Famous Fried Chicken', description:'Sundays all day! Buttermilk-brined fried chicken (half or whole) served with mashed potatoes, coleslaw, a giant buttermilk biscuit (or two), and housemade jelly', price:'$38 | $56' },
  ]},
  { name:'A La Carte', items:[
    { name:'Mixed Fruit Bowl', price:'6' },
    { name:'Sausage Patties', price:'5' },
    { name:'Chicken Tenders (2)', price:'6' },
    { name:'Side of Bacon', price:'6' },
    { name:'Hand Cut Fries', price:'8' },
    { name:'Single Pancake', price:'6' },
    { name:'Two Eggs, Any Style', price:'6' },
    { name:'Roasted Potatoes', price:'8' },
    { name:'Baked Croissant', price:'5' },
    { name:'Biscuits and Jelly', price:'5' },
  ]},
]

const SPECIALS_LIST = [
  { day:'Tuesday', deal:'$12 Burger Day + Kids Eat Free' },
  { day:'Wednesday', deal:'All Day Happy Hour + Prime Rib Night + $1 Red Wine' },
  { day:'Thursday', deal:'Steak Night + $1 Red Wine + $15 Caymus / Veuve Clicquot' },
  { day:'Friday', deal:'Fish & Chips Night + $1 Champagne' },
  { day:'Saturday', deal:'Brunch + All Day Happy Hour' },
  { day:'Sunday', deal:'Brunch + Fried Chicken Family Meal' },
]

// ─── Router (tiny, dependency-free) ───────────────────────────
// Every path serves index.html (vercel rewrite), so we just read the
// pathname and render the matching page. ?site=kps is preserved in preview.
function useRoute() {
  const [path, setPath] = useState(() =>
    typeof window === 'undefined' ? '/' : window.location.pathname)
  useEffect(() => {
    const onPop = () => setPath(window.location.pathname)
    window.addEventListener('popstate', onPop)
    return () => window.removeEventListener('popstate', onPop)
  }, [])
  return (path.replace(/\/+$/, '') || '/')
}

function navigate(to) {
  const search = window.location.search
  if (to === window.location.pathname) { window.scrollTo(0, 0); return }
  window.history.pushState({}, '', to + search)
  window.dispatchEvent(new PopStateEvent('popstate'))
  window.scrollTo(0, 0)
}

const go = to => e => { e.preventDefault(); navigate(to) }

// Internal link styled as a pill button
function PillLink({ to, gold, children, style }) {
  const base = gold ? { ...PILL_BTN, borderColor:GOLD, color:GOLD } : PILL_BTN
  return (
    <a href={to} onClick={go(to)} style={{ ...base, display:'inline-block', textDecoration:'none', ...style }}
      onMouseOver={e=>{ e.currentTarget.style.background=gold?GOLD:NAVY; e.currentTarget.style.color='#fff' }}
      onMouseOut={e=>{ e.currentTarget.style.background='none'; e.currentTarget.style.color=gold?GOLD:NAVY }}>
      {children}
    </a>
  )
}

// One location, so Order / Reserve open the right link directly.
function openAction(type) {
  const url = type === 'order' ? MEMORIAL.order : MEMORIAL.resy
  window.open(url, '_blank', 'noopener,noreferrer')
}

// ─── Hours status (Google-style) ──────────────────────────────
function getHoursStatus(hours) {
  const now = new Date()
  const dayNames = ['Sunday','Monday','Tuesday','Wednesday','Thursday','Friday','Saturday']
  const todayName = dayNames[now.getDay()]
  const h = hours.find(h => h.day === todayName)
  if (!h || h.closed) return { label:'Closed today', color:'#C0392B' }
  const parts = h.time.split(' – ')
  if (parts.length < 2) return { label:'See hours', color:MUTED }
  const parseTime = str => {
    const isPM = str.includes('PM'), isAM = str.includes('AM')
    let [hh, mm] = str.replace(' PM','').replace(' AM','').split(':').map(Number)
    if (isPM && hh !== 12) hh += 12
    if (isAM && hh === 12) hh = 0
    return hh * 60 + (mm || 0)
  }
  const openMins = parseTime(parts[0])
  const closeMins = parseTime(parts[1])
  const nowMins = now.getHours() * 60 + now.getMinutes()
  if (nowMins < openMins) return { label:`Opens ${parts[0]}`, color:MUTED }
  const remaining = closeMins - nowMins
  if (remaining <= 0) return { label:'Closed now', color:'#C0392B' }
  if (remaining <= 60) return { label:`Closes soon · ${parts[1]}`, color:'#E67E22' }
  return { label:`Open until ${parts[1]}`, color:'#27AE60' }
}

// ─── Photo Collage (polaroid-style, up to 3 photos) ───────────
const COLLAGE_FOOD    = ['/kps/food-biscuits.jpg', '/kps/food-cobb.jpg', '/kps/food-burger.jpg']
const COLLAGE_DRINKS  = ['/kps/food-caymus.jpg', '/kps/food-dessert.jpg', '/kps/food-chickensandwich.jpg']
const COLLAGE_EVENTS  = ['/kps/catering-party.jpg', '/kps/catering-breakfast.jpg', '/kps/int-overhead.jpg']

const COLLAGE_LAYOUTS = [
  [ // slot 1
    { x:'8%',  y:'14%', w:'52%', h:'58%', rot:-3,   z:2 },
    { x:'52%', y:'6%',  w:'44%', h:'46%', rot:3.5,  z:1 },
    { x:'40%', y:'52%', w:'48%', h:'42%', rot:-1.5, z:3 },
  ],
  [ // slot 2
    { x:'40%', y:'8%',  w:'54%', h:'54%', rot:3,    z:2 },
    { x:'8%',  y:'24%', w:'44%', h:'48%', rot:-2.5, z:3 },
    { x:'36%', y:'50%', w:'50%', h:'44%', rot:1.5,  z:1 },
  ],
  [ // slot 3
    { x:'6%',  y:'10%', w:'48%', h:'52%', rot:2.5,  z:1 },
    { x:'50%', y:'20%', w:'46%', h:'50%', rot:-3,   z:3 },
    { x:'20%', y:'52%', w:'52%', h:'44%', rot:2,    z:2 },
  ],
]

function PhotoCollage({ photos, slot = 1 }) {
  if (!photos?.length) return null
  const layout = COLLAGE_LAYOUTS[(slot - 1) % COLLAGE_LAYOUTS.length]
  return (
    <div style={{ position:'relative', width:'100%', paddingBottom:'95%', height:0 }}>
      {photos.slice(0,3).map((src,i) => {
        const cfg = layout[i]
        if (!cfg) return null
        return (
          <div key={i}
            style={{ position:'absolute', left:cfg.x, top:cfg.y, width:cfg.w, height:cfg.h,
              transform:`rotate(${cfg.rot}deg)`, zIndex:cfg.z,
              transition:'transform 0.5s cubic-bezier(0.25,0.46,0.45,0.94)',
              boxShadow:'0 12px 40px rgba(0,0,0,0.18), 0 4px 12px rgba(0,0,0,0.10)',
              overflow:'hidden', background:'#fff', padding:6 }}
            onMouseOver={e=>{ e.currentTarget.style.transform=`rotate(${cfg.rot}deg) scale(1.03)`; e.currentTarget.style.zIndex=10 }}
            onMouseOut={e=>{ e.currentTarget.style.transform=`rotate(${cfg.rot}deg) scale(1)`; e.currentTarget.style.zIndex=cfg.z }}>
            <img src={src} alt="" loading="lazy" decoding="async" style={{ width:'100%', height:'100%', objectFit:'cover', display:'block' }}/>
          </div>
        )
      })}
    </div>
  )
}

// Collage in a padded column, with optional caption + CTA beneath.
// Pass either onCta (function) or ctaTo (internal route) for the button.
function CollageBlock({ id, photos, slot, eyebrow, title, cta, onCta, ctaTo, sub, subTo }) {
  return (
    <div id={id} className="kps-collage-col" style={{ padding:'48px 40px', display:'flex', flexDirection:'column', justifyContent:'center' }}>
      <PhotoCollage photos={photos} slot={slot} />
      {(eyebrow || title || cta || sub) && (
        <div style={{ textAlign:'center', marginTop:28 }}>
          {eyebrow && <div style={{ ...EYEBROW_STYLE, marginBottom:8 }}>{eyebrow}</div>}
          {title && <div style={{ fontFamily:'Playfair Display,serif', fontStyle:'italic', fontSize:'clamp(18px,2.4vw,24px)', color:NAVY, marginBottom:(cta||sub)?16:0 }}>{title}</div>}
          {cta && (ctaTo
            ? <PillLink to={ctaTo}>{cta}</PillLink>
            : <button onClick={onCta} style={PILL_BTN}
                onMouseOver={e=>{e.currentTarget.style.background=NAVY;e.currentTarget.style.color='#fff'}}
                onMouseOut={e=>{e.currentTarget.style.background='none';e.currentTarget.style.color=NAVY}}>{cta}</button>)}
          {sub && subTo && (
            <div style={{ marginTop:14 }}>
              <a href={subTo} onClick={go(subTo)} style={{ fontFamily:'DM Sans', fontSize:10, fontWeight:700, letterSpacing:'3px', textTransform:'uppercase', color:MUTED, textDecoration:'none', borderBottom:`1px solid ${BORDER}`, paddingBottom:3 }}>{sub} →</a>
            </div>
          )}
        </div>
      )}
    </div>
  )
}

// ─── Shared: menu item list ───────────────────────────────────
function ItemList({ items, note, link }) {
  return (
    <div>
      {note && <div style={{ padding:'10px 0 14px', fontFamily:'DM Sans', fontSize:10, fontWeight:700, letterSpacing:'3px', textTransform:'uppercase', color:GOLD }}>{note}</div>}
      {items.map((item,i)=>(
        <div key={i} style={{ display:'flex', justifyContent:'space-between', alignItems:'baseline', gap:16, padding:'14px 0', borderBottom:`1px solid ${BORDER}` }}>
          <div>
            <div style={{ fontFamily:'DM Sans', fontSize:12, fontWeight:700, letterSpacing:'1.5px', textTransform:'uppercase', color:NAVY, marginBottom:item.description?3:0 }}>
              {item.name}
              {item.tag && <span style={{ marginLeft:8, fontSize:8, fontWeight:700, letterSpacing:'1px', color:GOLD, border:`1px solid ${GOLD}`, borderRadius:3, padding:'1px 5px', verticalAlign:'middle', textTransform:'uppercase' }}>{item.tag}</span>}
            </div>
            {item.description && <p style={{ fontFamily:'Georgia,serif', fontSize:12, color:MUTED, fontStyle:'italic', lineHeight:1.5 }}>{item.description}</p>}
          </div>
          {item.price && <div style={{ fontFamily:'DM Sans', fontSize:12, color:MUTED, flexShrink:0, fontWeight:600 }}>{/^\d+$/.test(String(item.price)) ? `$${item.price}` : item.price}</div>}
        </div>
      ))}
      {link && <a href={link} target="_blank" rel="noreferrer" style={{ display:'block', marginTop:20, fontFamily:'DM Sans', fontSize:10, fontWeight:700, letterSpacing:'3px', textTransform:'uppercase', color:NAVY, textDecoration:'none', borderBottom:`1px solid ${NAVY}`, paddingBottom:3, width:'fit-content' }}>View Full Menu →</a>}
    </div>
  )
}

// ─── Shared: hours dropdown ───────────────────────────────────
function HoursDropdown({ hours, defaultOpen = false }) {
  const [open, setOpen] = useState(defaultOpen)
  const status = getHoursStatus(hours)
  const today = new Date().getDay()
  const dayNames = ['Sunday','Monday','Tuesday','Wednesday','Thursday','Friday','Saturday']
  return (
    <div style={{ marginBottom:24 }}>
      <button onClick={()=>setOpen(o=>!o)}
        style={{ background:'none', border:'none', cursor:'pointer', display:'flex', alignItems:'center', justifyContent:'center', gap:10, padding:'10px 0', width:'100%' }}>
        <span style={{ width:7, height:7, borderRadius:'50%', background:status.color, flexShrink:0, display:'inline-block' }}/>
        <span style={{ fontFamily:'DM Sans', fontSize:13, color:status.color, fontWeight:500 }}>{status.label}</span>
        <span style={{ fontFamily:'DM Sans', fontSize:10, fontWeight:700, letterSpacing:'2px', textTransform:'uppercase', color:MUTED, marginLeft:8 }}>Hours {open?'↑':'↓'}</span>
      </button>
      {open && hours.map((h,i)=>{
        const isToday = dayNames[today]===h.day
        return (
          <div key={i} style={{ display:'flex', justifyContent:'space-between', padding:'6px 0' }}>
            <span style={{ fontFamily:'DM Sans', fontSize:13, color:isToday?NAVY:MUTED, fontWeight:isToday?600:400 }}>{h.day}</span>
            <span style={{ fontFamily:'DM Sans', fontSize:13, fontStyle:'italic', color:isToday?NAVY:(h.closed?STONE:MUTED) }}>{h.closed?'Closed':h.time}</span>
          </div>
        )
      })}
    </div>
  )
}

// ─── Shared: inquiry form (private events / catering) ─────────
function InquiryForm({ subject, successMsg, cta = 'Send Inquiry' }) {
  const [form, setForm] = useState({ name:'', email:'', phone:'', date:'', guests:'', message:'', company:'' })
  const [status, setStatus] = useState('idle') // idle | sending | sent | error
  const [fieldError, setFieldError] = useState('')
  const set = k => e => setForm(f=>({ ...f, [k]:e.target.value }))
  const handleSubmit = async () => {
    if (status === 'sending') return
    if (!form.name.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      setFieldError('Please fill in your name and a valid email address.')
      return
    }
    setFieldError('')
    setStatus('sending')
    try {
      const res = await fetch('/api/inquiry', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ subject, ...form }),
      })
      const data = await res.json().catch(() => null)
      if (res.ok && data && data.success) {
        trackLead(subject)
        setStatus('sent')
      } else {
        setStatus('error')
      }
    } catch {
      setStatus('error')
    }
  }
  const input = { width:'100%', fontFamily:'Georgia,serif', fontSize:14, color:NAVY, background:'#fff', border:'none', borderBottom:`1px solid ${BORDER}`, padding:'10px 0', outline:'none', marginBottom:20 }
  if (status === 'sent') return (
    <div style={{ textAlign:'center', padding:'24px 0' }}>
      <div style={{ fontFamily:'DM Sans', fontSize:13, fontWeight:700, letterSpacing:'3px', textTransform:'uppercase', color:NAVY, marginBottom:12 }}>Thank You</div>
      <p style={{ fontFamily:'Georgia,serif', fontSize:14, color:MUTED, fontStyle:'italic', lineHeight:1.8 }}>{successMsg}</p>
    </div>
  )
  return (
    <>
      <input style={input} placeholder="Your Name" value={form.name} onChange={set('name')}/>
      <input style={input} placeholder="Email Address" type="email" value={form.email} onChange={set('email')}/>
      <input style={input} placeholder="Phone Number" value={form.phone} onChange={set('phone')}/>
      <input style={input} placeholder="Preferred Date" value={form.date} onChange={set('date')}/>
      <input style={input} placeholder="Number of Guests" value={form.guests} onChange={set('guests')}/>
      <textarea style={{ ...input, resize:'vertical', minHeight:90, marginBottom:32 }} placeholder="Tell us about your event" value={form.message} onChange={set('message')}/>
      {/* Honeypot — hidden from humans, bots fill it and get silently dropped */}
      <input style={{ position:'absolute', left:'-9999px', width:1, height:1, opacity:0 }} tabIndex={-1} autoComplete="off" aria-hidden="true" placeholder="Company" value={form.company} onChange={set('company')}/>
      {fieldError && (
        <p style={{ fontFamily:'Georgia,serif', fontSize:13, fontStyle:'italic', color:RUST, margin:'-12px 0 20px' }}>{fieldError}</p>
      )}
      {status === 'error' && (
        <p style={{ fontFamily:'Georgia,serif', fontSize:13, fontStyle:'italic', color:RUST, margin:'-12px 0 20px' }}>
          Something went wrong sending your inquiry. Please try again, or email us directly at <a href={`mailto:${MEMORIAL.email}?subject=${encodeURIComponent(subject)}`} style={{ color:NAVY }}>{MEMORIAL.email}</a>.
        </p>
      )}
      <button onClick={handleSubmit} disabled={status === 'sending'}
        style={{ width:'100%', padding:'16px', background:NAVY, color:'#fff', border:'none', fontFamily:'DM Sans', fontSize:11, fontWeight:700, letterSpacing:'4px', textTransform:'uppercase', cursor: status==='sending'?'wait':'pointer', opacity: status==='sending'?0.7:1, transition:'opacity 0.2s' }}
        onMouseOver={e=>{ if(status!=='sending') e.currentTarget.style.opacity='0.85' }} onMouseOut={e=>{ if(status!=='sending') e.currentTarget.style.opacity='1' }}>
        {status === 'sending' ? 'Sending…' : cta}
      </button>
    </>
  )
}

// ─── Nav ──────────────────────────────────────────────────────
const NAV_LINKS = [
  ['/menu','Menu'], ['/brunch','Brunch'], ['/happy-hour','Happy Hour'],
  ['/private-events','Private Events'], ['/catering','Catering'], ['/contact','Contact'],
]
const MOBILE_LINKS = [
  ['/menu','Menu'], ['/brunch','Brunch'], ['/happy-hour','Happy Hour'], ['/specials','Specials'],
  ['/private-events','Private Events'], ['/catering','Catering'],
  ['/about','Our Story'], ['/contact','Contact'],
]

function KpsNav({ solid }) {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 40)
    fn()
    window.addEventListener('scroll', fn, { passive: true })
    return () => window.removeEventListener('scroll', fn)
  }, [])

  const show = solid || scrolled || menuOpen
  const goto = to => e => { e.preventDefault(); setMenuOpen(false); navigate(to) }

  return (
    <>
      <nav style={{
        position: 'fixed', top: 0, left: 0, right: 0, zIndex: 200,
        height: 72, display: 'flex', alignItems: 'center',
        padding: '0 48px', justifyContent: 'space-between',
        background: show ? 'rgba(250,250,248,0.97)' : 'transparent',
        borderBottom: show ? `1px solid ${BORDER}` : 'none',
        transition: 'background 0.4s ease, border-color 0.4s ease',
      }}>
        {/* Logo — links home; visible when nav is solid */}
        <a href="/" onClick={goto('/')} style={{ flexShrink: 0, width: 64, height: 52, display:'flex', alignItems:'center', opacity: show ? 1 : 0, transition: 'opacity 0.4s ease', pointerEvents: show ? 'auto' : 'none' }}>
          <img src={LOGO_BLUE} alt="KP's Kitchen"
            style={{ height: 52, width: 'auto', objectFit: 'contain' }}
            onError={e => { e.target.style.display='none' }}/>
        </a>

        {/* Desktop nav */}
        <div className="kps-nav-links" style={{ display:'flex', gap:28, alignItems:'center' }}>
          {NAV_LINKS.map(([to,label])=>(
            <a key={to} href={to} onClick={goto(to)} style={{ fontSize:13, color:NAVY, cursor:'pointer', fontFamily:'DM Sans', fontWeight:500, textDecoration:'none', transition:'opacity 0.2s', opacity:0.85 }}
              onMouseOver={e=>e.currentTarget.style.opacity='1'} onMouseOut={e=>e.currentTarget.style.opacity='0.85'}>
              {label}
            </a>
          ))}
        </div>

        {/* CTAs */}
        <div className="kps-nav-cta" style={{ display:'flex', gap:10, alignItems:'center' }}>
          <button onClick={()=>openAction('order')} style={{ padding:'8px 18px', background:'none', border:`1px solid ${NAVY}`, color:NAVY, fontSize:12, fontFamily:'DM Sans', fontWeight:500, cursor:'pointer', transition:'all 0.2s' }}
            onMouseOver={e=>{e.currentTarget.style.background=NAVY;e.currentTarget.style.color='#fff'}}
            onMouseOut={e=>{e.currentTarget.style.background='none';e.currentTarget.style.color=NAVY}}>
            Order
          </button>
          <button onClick={()=>openAction('reserve')} style={{ padding:'8px 20px', background:NAVY, border:`1px solid ${NAVY}`, color:'#fff', fontSize:12, fontFamily:'DM Sans', fontWeight:600, cursor:'pointer', transition:'all 0.2s' }}
            onMouseOver={e=>e.currentTarget.style.opacity='0.85'} onMouseOut={e=>e.currentTarget.style.opacity='1'}>
            Reserve
          </button>
        </div>

        {/* Hamburger */}
        <button className="kps-ham" onClick={()=>setMenuOpen(!menuOpen)} style={{ display:'none', background:'none', border:'none', flexDirection:'column', gap:5, cursor:'pointer', padding:4 }}>
          {[0,1,2].map(i=><span key={i} style={{ display:'block', width:24, height:2, background:NAVY, transition:'0.3s', transform:i===0&&menuOpen?'rotate(45deg) translate(5px,5px)':i===2&&menuOpen?'rotate(-45deg) translate(5px,-5px)':'none', opacity:i===1&&menuOpen?0:1 }}/>)}
        </button>
      </nav>

      {menuOpen && (
        <div style={{ position:'fixed', inset:0, background:'#fff', zIndex:199, paddingTop:72, display:'flex', flexDirection:'column', overflowY:'auto' }}>
          {MOBILE_LINKS.map(([to,label])=>(
            <a key={to} href={to} onClick={goto(to)}
              style={{ textDecoration:'none', borderBottom:`1px solid ${BORDER}`, padding:'20px 32px', display:'flex', justifyContent:'space-between', alignItems:'center', transition:'opacity 0.2s' }}
              onMouseOver={e=>e.currentTarget.style.opacity='0.5'} onMouseOut={e=>e.currentTarget.style.opacity='1'}>
              <span style={{ fontFamily:'DM Sans', fontSize:12, fontWeight:700, letterSpacing:'4px', textTransform:'uppercase', color:NAVY }}>{label}</span>
              <span style={{ color:MUTED, fontSize:16, opacity:0.4 }}>→</span>
            </a>
          ))}
          <div style={{ display:'flex', gap:10, padding:'24px 32px' }}>
            <button onClick={()=>openAction('reserve')} style={{ ...SOLID_BTN, flex:1 }}>Reserve</button>
            <button onClick={()=>openAction('order')} style={{ ...PILL_BTN, flex:1 }}>Order</button>
          </div>
        </div>
      )}

      <style>{`
        @media(max-width:960px){
          .kps-nav-links{display:none!important}
          .kps-nav-cta{display:none!important}
          .kps-ham{display:flex!important}
          nav{padding:0 24px!important}
        }
      `}</style>
    </>
  )
}

// ─── Home Hero Slideshow ──────────────────────────────────────
const HERO_PHOTOS = ['/kps/hero-patio.jpg', '/kps/hero-table.jpg', '/kps/hero-room.jpg']

function KpsHero() {
  const [current, setCurrent] = useState(0)
  useEffect(() => {
    const t = setInterval(() => setCurrent(c => (c+1) % HERO_PHOTOS.length), 5000)
    return () => clearInterval(t)
  }, [])
  return (
    <div className="kps-hero" style={{ height:'100vh', minHeight:600, position:'relative', overflow:'hidden', background:CREAM, paddingTop:72 }}>
      {HERO_PHOTOS.map((src,i) => (
        <img key={i} src={src} alt="" style={{ position:'absolute', inset:0, width:'100%', height:'100%', objectFit:'cover', objectPosition:'top center', opacity:i===current?1:0, transition:'opacity 1.2s ease' }}/>
      ))}
      <div style={{ position:'absolute', top:0, left:0, right:0, height:160, background:'linear-gradient(to bottom, rgba(250,250,248,1) 0%, rgba(250,250,248,0.6) 50%, transparent 100%)', pointerEvents:'none' }}/>
      <div style={{ position:'relative', height:'100%', display:'flex', alignItems:'center', justifyContent:'center', pointerEvents:'none' }}>
        <img src={LOGO_WHITE} alt="KP's Kitchen"
          style={{ width:'clamp(200px,28vw,340px)', height:'auto', objectFit:'contain', filter:'drop-shadow(0 4px 24px rgba(0,0,0,0.55)) drop-shadow(0 1px 6px rgba(0,0,0,0.4))' }}
          onError={e=>e.target.style.display='none'}/>
      </div>
    </div>
  )
}

// ─── Interior page header ─────────────────────────────────────
function PageHero({ eyebrow, title, subtitle, children }) {
  return (
    <div style={{ position:'relative', background:NAVY, padding:'140px 32px 68px', textAlign:'center', overflow:'hidden' }}>
      <div style={{ position:'absolute', inset:0, backgroundImage:`url(${PATTERN_URL})`, backgroundRepeat:'repeat', backgroundSize:'auto 100px', opacity:0.06 }}/>
      <div style={{ position:'relative' }}>
        {eyebrow && <div style={{ ...EYEBROW_STYLE, color:GOLD, marginBottom:14 }}>{eyebrow}</div>}
        <h1 style={{ fontFamily:'Playfair Display,serif', fontStyle:'italic', fontWeight:400, fontSize:'clamp(30px,5vw,48px)', color:'#fff', lineHeight:1.15 }}>{title}</h1>
        {children}
        {subtitle && <p style={{ fontFamily:'Georgia,serif', fontSize:15, color:'rgba(255,255,255,0.75)', fontStyle:'italic', margin:'16px auto 0', maxWidth:560, lineHeight:1.7 }}>{subtitle}</p>}
      </div>
    </div>
  )
}

// Bottom order/reserve CTA row used on interior pages
function CtaRow({ children }) {
  return (
    <div style={{ display:'flex', gap:12, justifyContent:'center', flexWrap:'wrap', marginTop:44 }}>
      <button onClick={()=>openAction('reserve')} style={SOLID_BTN}
        onMouseOver={e=>e.currentTarget.style.opacity='0.85'} onMouseOut={e=>e.currentTarget.style.opacity='1'}>Reserve a Table</button>
      <button onClick={()=>openAction('order')} style={PILL_BTN}
        onMouseOver={e=>{e.currentTarget.style.background=NAVY;e.currentTarget.style.color='#fff'}}
        onMouseOut={e=>{e.currentTarget.style.background='none';e.currentTarget.style.color=NAVY}}>Order Online</button>
      {children}
    </div>
  )
}

// ══════════════════════════════════════════════════════════════
// HOME PAGE SECTIONS
// ══════════════════════════════════════════════════════════════

// Row 1: About (left) | food collage (right)
function KpsAbout() {
  return (
    <section style={{ background:'#fff' }}>
      <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr' }} className="kps-split">
        <div style={{ padding:'72px 56px', display:'flex', flexDirection:'column', justifyContent:'center', alignItems:'center', textAlign:'center' }} className="kps-split-text">
          <a href="/about" onClick={go('/about')} style={{ ...EYEBROW_STYLE, marginBottom:20, textDecoration:'none' }}>Our Story</a>
          <h2 style={{ fontFamily:'DM Sans', fontSize:'clamp(15px,2vw,20px)', fontWeight:700, letterSpacing:'7px', textTransform:'uppercase', color:NAVY, marginBottom:24 }}>KP's Kitchen</h2>
          <p style={{ fontFamily:'Georgia,serif', fontSize:15, color:NAVY, lineHeight:1.9, marginBottom:36, opacity:0.85, maxWidth:380 }}>
            Upscale American comfort food served with genuine neighborhood hospitality. From scratch-made classics to a curated beer and wine list — KP's Kitchen has become a Houston institution for those who want an elevated dining experience without the pretense.
          </p>
          <div style={{ display:'flex', gap:10, flexWrap:'wrap', justifyContent:'center' }}>
            <button onClick={()=>openAction('reserve')} style={PILL_BTN}
              onMouseOver={e=>{e.currentTarget.style.background=NAVY;e.currentTarget.style.color='#fff'}}
              onMouseOut={e=>{e.currentTarget.style.background='none';e.currentTarget.style.color=NAVY}}>
              Reserve
            </button>
            <PillLink to="/menu"><span className="kps-btn-full">View </span>Menu</PillLink>
            <PillLink to="/about">Our Story</PillLink>
          </div>
        </div>
        <CollageBlock photos={COLLAGE_FOOD} slot={1} eyebrow="From Our Kitchen" title="Scratch-made comfort classics" cta="Order Online" onCta={()=>openAction('order')} />
      </div>
    </section>
  )
}

// Row 2: Menus sneak-peek (left) | happy hour collage (right)
function KpsMenusTeaser() {
  const rows = [
    { label:'Lunch', sub:'Available 11 – 3 · weekdays', to:'/menu' },
    { label:'Dinner', sub:'Fire grill, handhelds & house specialties', to:'/menu' },
    { label:'Brunch', sub:'Weekends · classics & Sunday fried chicken', to:'/brunch' },
    { label:'Happy Hour', sub:'All Day Wed & Sat · Tue, Thu & Fri 3–6 PM', to:'/happy-hour' },
    { label:'Specials', sub:'Daily deals you don\'t want to miss', to:'/specials' },
  ]
  return (
    <section style={{ background:'#fff' }}>
      <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr' }} className="kps-split">
        <div style={{ padding:'72px 56px', display:'flex', flexDirection:'column', justifyContent:'center', alignItems:'center', textAlign:'center' }} className="kps-split-text">
          <a href="/menu" onClick={go('/menu')} style={{ ...EYEBROW_STYLE, letterSpacing:'5px', marginBottom:36, textDecoration:'none' }}>Menus</a>
          <div style={{ width:'100%', maxWidth:320 }}>
            {rows.map((h,i)=>(
              <a key={i} href={h.to} onClick={go(h.to)}
                style={{ textDecoration:'none', cursor:'pointer', padding:'14px 0', width:'100%', textAlign:'center', display:'block', transition:'opacity 0.2s' }}
                onMouseOver={e=>e.currentTarget.style.opacity='0.5'} onMouseOut={e=>e.currentTarget.style.opacity='1'}>
                <div style={{ fontFamily:'DM Sans', fontSize:13, fontWeight:700, letterSpacing:'4px', textTransform:'uppercase', color:NAVY, marginBottom:3 }}>{h.label}</div>
                <div style={{ fontFamily:'Georgia,serif', fontSize:12, color:MUTED, fontStyle:'italic' }}>{h.sub}</div>
              </a>
            ))}
          </div>
        </div>
        <CollageBlock photos={COLLAGE_DRINKS} slot={2} eyebrow="All Day Wed & Sat · Tue, Thu & Fri 3–6 PM" title="Happy Hour" cta="See Happy Hour" ctaTo="/happy-hour" />
      </div>
    </section>
  )
}

// Row 3: events collage (left) | location sneak-peek (right)
function KpsLocationTeaser() {
  return (
    <section style={{ background:'#fff' }}>
      <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr' }} className="kps-split">
        <div className="kps-loc-photo">
          <CollageBlock
            photos={COLLAGE_EVENTS}
            slot={3}
            eyebrow="Private Dining & Catering"
            title="Office lunches, celebrations & events"
            cta="Private Events"
            ctaTo="/private-events"
            sub="Catering & drop-off"
            subTo="/catering"
          />
        </div>
        <div style={{ padding:'72px 56px', display:'flex', flexDirection:'column', justifyContent:'center', alignItems:'center', textAlign:'center' }} className="kps-split-text kps-loc-text">
          <a href="/contact" onClick={go('/contact')} style={{ ...EYEBROW_STYLE, letterSpacing:'5px', marginBottom:40, textDecoration:'none' }}>Visit Us</a>
          <div style={{ width:'100%', maxWidth:340 }}>
            <div style={{ fontFamily:'DM Sans', fontSize:10, fontWeight:700, letterSpacing:'4px', textTransform:'uppercase', color:MUTED, marginBottom:8, opacity:0.6 }}>{MEMORIAL.name}</div>
            <p style={{ fontFamily:'Georgia,serif', fontSize:14, color:NAVY, lineHeight:1.8, marginBottom:2, fontStyle:'italic' }}>{MEMORIAL.address}</p>
            <a href={`tel:${MEMORIAL.phone}`} style={{ fontFamily:'Georgia,serif', fontSize:14, color:MUTED, fontStyle:'italic', textDecoration:'none', display:'block', marginBottom:12 }}
              onMouseOver={e=>e.target.style.color=NAVY} onMouseOut={e=>e.target.style.color=MUTED}>{MEMORIAL.phone}</a>
            <HoursDropdown hours={MEMORIAL.hours}/>
            <div style={{ display:'flex', gap:8, justifyContent:'center', flexWrap:'wrap' }}>
              <button onClick={()=>openAction('reserve')} style={PILL_BTN}
                onMouseOver={e=>{e.currentTarget.style.background=NAVY;e.currentTarget.style.color='#fff'}}
                onMouseOut={e=>{e.currentTarget.style.background='none';e.currentTarget.style.color=NAVY}}>Reserve</button>
              <PillLink to="/contact" style={{ color:MUTED, borderColor:MUTED }}>Hours &amp; Map</PillLink>
              <PillLink to="/menu" style={{ color:MUTED, borderColor:MUTED }}>Menu</PillLink>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

function HomePage() {
  return (
    <>
      <KpsHero />
      <KpsAbout />
      <KpsLocationTeaser />
      <KpsMenusTeaser />
    </>
  )
}

// ══════════════════════════════════════════════════════════════
// INTERIOR PAGES
// ══════════════════════════════════════════════════════════════

// ─── Holiday Prime Rib take-home (seasonal, auto-expiring) ─────
const HOLIDAY_PACKAGES = [
  { name:'Holiday Feast for 4', price:'$295', desc:'Seasoned, ready-to-cook prime rib with au jus, horseradish cream and cooking instructions. Includes chipotle-pimento cheese dip, Caesar salad, mashed potatoes, crispy Brussels sprouts, dinner rolls and brioche bread pudding.' },
  { name:'Holiday Feast for 8', price:'$575', desc:'The same feast, sized for a bigger table.' },
  { name:'NYE for Two', price:'$159', desc:"Ready-to-cook prime rib dinner for two with your choice of 2 sides. New Year's Eve pickup only." },
]

function HolidayTakeHome() {
  const now = new Date()
  if (now > new Date(2026, 11, 27, 23, 59, 59)) return null        // whole section down after Sun 12/27
  const showChristmas = now <= new Date(2026, 11, 20, 23, 59, 59)  // Christmas dates down after Sun 12/20
  const mapHref = `https://maps.google.com?q=${encodeURIComponent('8412 Katy Freeway #350, Houston, TX 77024')}`
  return (
    <div style={{ border:`1px solid ${BORDER}`, background:WARM, padding:'36px 28px', marginBottom:56 }}>
      <div style={{ ...EYEBROW_STYLE, color:GOLD, textAlign:'center' }}>Christmas Eve Take-Home Package</div>
      <h2 style={{ ...H2_STYLE, textAlign:'center', marginBottom:10 }}>Holiday Prime Rib, Ready to Cook at Home</h2>
      <p style={{ fontFamily:'Georgia,serif', fontSize:16, fontStyle:'italic', color:MUTED, textAlign:'center', lineHeight:1.5, marginBottom:28 }}>We do the prep. You roast it, carve it and take the credit.</p>

      <div style={{ display:'grid', gap:14, marginBottom:28 }}>
        {HOLIDAY_PACKAGES.map((p,i)=>(
          <div key={i} style={{ background:'#fff', border:`1px solid ${BORDER}`, padding:'18px 20px' }}>
            <div style={{ display:'flex', justifyContent:'space-between', alignItems:'baseline', gap:12, marginBottom:6 }}>
              <span style={{ fontFamily:'Playfair Display,serif', fontSize:20, fontStyle:'italic', color:NAVY }}>{p.name}</span>
              <span style={{ fontFamily:'DM Sans', fontSize:15, fontWeight:700, letterSpacing:'1px', color:GOLD, whiteSpace:'nowrap' }}>{p.price}</span>
            </div>
            <p style={{ fontFamily:'Georgia,serif', fontSize:14, color:MUTED, lineHeight:1.6, margin:0 }}>{p.desc}</p>
          </div>
        ))}
      </div>

      <div style={{ textAlign:'center', fontFamily:'DM Sans', fontSize:13, color:NAVY, lineHeight:1.9, marginBottom:24 }}>
        {showChristmas && <div><strong style={{ letterSpacing:'0.5px' }}>Christmas:</strong> order by Sunday 12/20. Pickup Wednesday 12/23 or Thursday 12/24.</div>}
        <div><strong style={{ letterSpacing:'0.5px' }}>New Year&rsquo;s Eve:</strong> order by Sunday 12/27. Pickup Thursday 12/31.</div>
      </div>

      <div style={{ textAlign:'center' }}>
        <a href={`tel:${MEMORIAL.phone}`} style={{ ...SOLID_BTN, display:'inline-block', textDecoration:'none' }}
          onMouseOver={e=>e.currentTarget.style.opacity=0.85} onMouseOut={e=>e.currentTarget.style.opacity=1}>
          Call {MEMORIAL.phone} to Order
        </a>
        <p style={{ fontFamily:'Georgia,serif', fontSize:13, fontStyle:'italic', color:MUTED, marginTop:14, marginBottom:4 }}>Quantities are limited.</p>
        <p style={{ fontFamily:'Georgia,serif', fontSize:13, color:MUTED, margin:0 }}>
          Pickup at KP&rsquo;s Kitchen, <a href={mapHref} target="_blank" rel="noreferrer" style={{ color:NAVY, textDecoration:'underline' }}>8412 Katy Freeway #350, Houston, TX 77024</a>
        </p>
      </div>
    </div>
  )
}

function MenuPage() {
  return (
    <>
      <PageHero eyebrow="KP's Kitchen" title="Our Menu"
        subtitle="Scratch-made American comfort classics, served all week in Memorial." />
      <div style={{ maxWidth:720, margin:'0 auto', padding:'64px 24px 88px' }}>
        <HolidayTakeHome/>
        {MEMORIAL_MENU.map((s,i)=>(
          <div key={i} style={{ marginBottom:56 }}>
            <h2 style={{ ...H2_STYLE, textAlign:'center', marginBottom:s.note?6:22 }}>{s.name}</h2>
            {s.note && <div style={{ textAlign:'center', fontFamily:'DM Sans', fontSize:10, fontWeight:700, letterSpacing:'2px', textTransform:'uppercase', color:GOLD, marginBottom:16 }}>{s.note}</div>}
            <ItemList items={s.items} link={s.link}/>
          </div>
        ))}
        <div style={{ marginTop:8 }}>
          {MENU_NOTES.map((n,i)=>(
            <p key={i} style={{ fontFamily:'Georgia,serif', fontSize:12, color:MUTED, fontStyle:'italic', lineHeight:1.6, textAlign:'center', marginBottom:10 }}>{n}</p>
          ))}
        </div>
        <CtaRow/>
      </div>
    </>
  )
}

function HappyHourPage() {
  const hh = HAPPY_HOUR
  const subHead = { ...H2_STYLE, textAlign:'center', fontSize:'clamp(22px,2.8vw,30px)', marginBottom:18 }
  return (
    <>
      <PageHero title="Happy Hour at KP's Kitchen"
        subtitle="Join us for one of Memorial and Spring Valley's best-value happy hours, featuring $7 drinks and $7 bites. Happy Hour is available all day every Wednesday and Saturday, and Tuesday, Thursday and Friday from 3–6 PM.">
        <div style={{ ...EYEBROW_STYLE, color:GOLD, fontSize:12, marginTop:20, marginBottom:10 }}>All Day Wednesday &amp; Saturday</div>
        <div style={{ ...EYEBROW_STYLE, color:'rgba(255,255,255,0.85)', marginBottom:14 }}>Tuesday, Thursday &amp; Friday · 3–6 PM</div>
        <div style={{ fontFamily:'Georgia,serif', fontSize:17, fontStyle:'italic', color:'#fff' }}>$7 drinks &amp; $7 bites</div>
      </PageHero>
      <div style={{ maxWidth:920, margin:'0 auto', padding:'56px 24px 88px' }}>
        <div style={{ maxWidth:480, margin:'0 auto 48px' }}>
          <PhotoCollage photos={COLLAGE_DRINKS} slot={2} />
        </div>
        <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:48 }} className="kps-split">
          <div>
            <h2 style={subHead}>Drinks</h2>
            <ItemList items={hh.drinks}/>
          </div>
          <div>
            <h2 style={subHead}>Bar Snacks</h2>
            <ItemList items={hh.bites}/>
          </div>
        </div>
        <CtaRow/>
      </div>
    </>
  )
}

function BrunchPage() {
  return (
    <>
      <PageHero eyebrow="Weekends at KP's" title="Brunch"
        subtitle="Breakfast classics, mimosas by the glass or carafe, and our famous Sunday fried chicken family meal." />
      <div style={{ maxWidth:720, margin:'0 auto', padding:'64px 24px 88px' }}>
        {BRUNCH_MENU.map((s,i)=>(
          <div key={i} style={{ marginBottom:56 }}>
            <h2 style={{ ...H2_STYLE, textAlign:'center', marginBottom:s.note?6:22 }}>{s.name}</h2>
            {s.note && <div style={{ textAlign:'center', fontFamily:'DM Sans', fontSize:10, fontWeight:700, letterSpacing:'2px', textTransform:'uppercase', color:GOLD, marginBottom:16 }}>{s.note}</div>}
            <ItemList items={s.items}/>
          </div>
        ))}
        <div style={{ marginTop:8 }}>
          {MENU_NOTES.map((n,i)=>(
            <p key={i} style={{ fontFamily:'Georgia,serif', fontSize:12, color:MUTED, fontStyle:'italic', lineHeight:1.6, textAlign:'center', marginBottom:10 }}>{n}</p>
          ))}
        </div>
        <CtaRow/>
      </div>
    </>
  )
}

function SpecialsPage() {
  const dayMap = { 2:'Tuesday', 3:'Wednesday', 4:'Thursday', 5:'Friday', 6:'Saturday', 0:'Sunday' }
  const todayName = dayMap[new Date().getDay()]
  return (
    <>
      <PageHero eyebrow="Every Week at KP's" title="Weekly Specials"
        subtitle="A different reason to come in every day — from $12 Burger Tuesdays to Prime Rib Wednesdays and Sunday family meals." />
      <div style={{ maxWidth:620, margin:'0 auto', padding:'56px 24px 88px' }}>
        <div style={{ ...EYEBROW_STYLE, textAlign:'center', marginBottom:10 }}>The Weekly Lineup</div>
        {SPECIALS_LIST.map((s,i)=>(
          <div key={i} style={{ display:'flex', gap:20, padding:'18px 0', borderBottom:`1px solid ${BORDER}`, alignItems:'flex-start' }}>
            <div style={{ fontFamily:'DM Sans', fontSize:12, fontWeight:700, letterSpacing:'2px', textTransform:'uppercase', color:s.day===todayName?GOLD:NAVY, minWidth:100, paddingTop:2, opacity:s.day===todayName?1:0.75 }}>
              {s.day}
              {s.day===todayName && <div style={{ fontSize:9, letterSpacing:'1px', color:GOLD, marginTop:2 }}>TODAY</div>}
            </div>
            <div style={{ fontFamily:'Georgia,serif', fontSize:15, color:NAVY, lineHeight:1.7, fontStyle:'italic' }}>{s.deal}</div>
          </div>
        ))}
        <CtaRow/>
      </div>
    </>
  )
}

function InquiryPage({ eyebrow, title, subtitle, blurb, photos, slot, subject, successMsg }) {
  return (
    <>
      <PageHero eyebrow={eyebrow} title={title} subtitle={subtitle} />
      <div style={{ maxWidth:1000, margin:'0 auto', padding:'56px 24px 88px' }}>
        <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:40, alignItems:'center' }} className="kps-split">
          <div style={{ padding:'8px 16px' }}>
            <PhotoCollage photos={photos} slot={slot} />
            <p style={{ fontFamily:'Georgia,serif', fontSize:14.5, color:NAVY, lineHeight:1.9, opacity:0.85, marginTop:28, textAlign:'center' }}>{blurb}</p>
          </div>
          <div style={{ padding:'8px 16px' }}>
            <div style={{ ...EYEBROW_STYLE, marginBottom:10 }}>Tell Us About Your Event</div>
            <p style={{ fontFamily:'Georgia,serif', fontSize:13, color:MUTED, fontStyle:'italic', marginBottom:28, lineHeight:1.6 }}>
              Fill out the form below and our team will be in touch, or email <a href={`mailto:${MEMORIAL.email}`} style={{ color:NAVY }}>{MEMORIAL.email}</a> directly.
            </p>
            <InquiryForm subject={subject} successMsg={successMsg}/>
          </div>
        </div>
      </div>
    </>
  )
}

function PrivateEventsPage() {
  return (
    <InquiryPage
      eyebrow="Entertain at KP's"
      title="Private Events"
      subtitle="Rehearsal dinners, birthdays, corporate gatherings and holiday parties — hosted with the warmth KP's is known for."
      blurb="From intimate dinners to full buyouts, our team handles every detail — custom menus, wine pairings, and service that makes your guests feel at home."
      photos={COLLAGE_EVENTS}
      slot={3}
      subject="Private Event Inquiry"
      successMsg="Your private event inquiry has been sent. We'll be in touch shortly to plan the details."
    />
  )
}

const CATERING_MENU_PDF = '/kps/catering-menu.pdf'

function CateringPage() {
  return (
    <>
      <PageHero eyebrow="KP's To Go" title="Catering"
        subtitle="Office lunches, client meetings, and celebrations. KP's comfort classics delivered and set up wherever you gather." />

      {/* Catering menu */}
      <div style={{ maxWidth:860, margin:'0 auto', padding:'52px 24px 16px', textAlign:'center' }}>
        <div style={{ ...EYEBROW_STYLE, marginBottom:14 }}>The Catering Menu</div>
        <p style={{ fontFamily:'Georgia,serif', fontSize:15, color:NAVY, lineHeight:1.85, opacity:0.9, maxWidth:620, margin:'0 auto 24px' }}>
          Party bites, build-your-own packages, holiday tables, and boxed office lunches. Drop-off or full service, for groups of every size.
        </p>
        <a href={CATERING_MENU_PDF} target="_blank" rel="noreferrer" style={{ ...SOLID_BTN, textDecoration:'none', display:'inline-block' }}
          onMouseOver={e=>e.currentTarget.style.opacity='0.85'} onMouseOut={e=>e.currentTarget.style.opacity='1'}>
          View / Download Full Menu
        </a>
        <div style={{ marginTop:36, display:'flex', flexDirection:'column', gap:20 }}>
          {[1,2,3,4].map(n=>(
            <a key={n} href={CATERING_MENU_PDF} target="_blank" rel="noreferrer" aria-label={`Open the full catering menu (PDF), page ${n}`} style={{ display:'block' }}>
              <img src={`/kps/catering-menu-pg-${n}.jpg`} alt={`KP's Kitchen catering menu, page ${n}`} loading="lazy"
                style={{ display:'block', width:'100%', height:'auto', border:`1px solid ${BORDER}`, boxShadow:'0 10px 36px rgba(0,0,0,0.10)' }}/>
            </a>
          ))}
        </div>
      </div>

      {/* Request a quote */}
      <div style={{ maxWidth:620, margin:'0 auto', padding:'44px 24px 88px' }}>
        <div style={{ ...EYEBROW_STYLE, marginBottom:10, textAlign:'center' }}>Request a Quote</div>
        <p style={{ fontFamily:'Georgia,serif', fontSize:13, color:MUTED, fontStyle:'italic', marginBottom:28, lineHeight:1.6, textAlign:'center' }}>
          Send us your date, guest count, and what you have in mind, and our team will build your order. You can also email <a href={`mailto:${MEMORIAL.email}`} style={{ color:NAVY }}>{MEMORIAL.email}</a> directly.
        </p>
        <InquiryForm subject="Catering Inquiry" successMsg="Your catering inquiry has been sent. We'll be in touch shortly to build your order."/>
      </div>
    </>
  )
}

function AboutPage() {
  return (
    <>
      <PageHero eyebrow="Houston, Texas" title="Our Story"
        subtitle="A neighborhood kitchen built on scratch-made comfort food and genuine hospitality." />
      <div style={{ maxWidth:680, margin:'0 auto', padding:'64px 24px 40px', textAlign:'center' }}>
        <p style={{ fontFamily:'Georgia,serif', fontSize:16, color:NAVY, lineHeight:1.95, marginBottom:28 }}>
          KP's Kitchen is upscale American comfort food served with the warmth of your favorite neighborhood spot. Founded by Kerry Pauly, KP's pairs scratch-made classics like Mama Pauly's meatballs, smashed cheeseburgers and Friday fish n' chips with a curated beer and wine list and weekly specials that keep regulars coming back.
        </p>
        <p style={{ fontFamily:'Georgia,serif', fontSize:16, color:NAVY, lineHeight:1.95, opacity:0.85 }}>
          What began as a single Houston dining room has grown into a local institution for people who want an elevated experience without the pretense — the kind of place where the team knows your name and the kitchen never cuts a corner.
        </p>
      </div>
      <div style={{ maxWidth:560, margin:'0 auto', padding:'0 24px' }}>
        <PhotoCollage photos={['/kps/hero-room.jpg', '/kps/food-burger.jpg', '/kps/int-overhead.jpg']} slot={2} />
      </div>
      <div style={{ maxWidth:820, margin:'0 auto', padding:'56px 24px 88px' }}>
        <div style={{ ...EYEBROW_STYLE, textAlign:'center', marginBottom:28 }}>In the Press</div>
        <div style={{ display:'grid', gridTemplateColumns:'repeat(auto-fit,minmax(220px,1fr))', gap:24 }}>
          {PRESS_ITEMS.map((p,i)=>(
            <a key={i} href={p.url} target="_blank" rel="noreferrer"
              style={{ textDecoration:'none', border:`1px solid ${BORDER}`, padding:'28px 24px', textAlign:'center', transition:'box-shadow 0.2s', display:'block' }}
              onMouseOver={e=>e.currentTarget.style.boxShadow='0 8px 30px rgba(0,0,0,0.08)'} onMouseOut={e=>e.currentTarget.style.boxShadow='none'}>
              <div style={{ fontFamily:'DM Sans', fontSize:10, fontWeight:700, letterSpacing:'3px', textTransform:'uppercase', color:GOLD, marginBottom:12 }}>{p.label}</div>
              <p style={{ fontFamily:'Georgia,serif', fontSize:14, color:NAVY, fontStyle:'italic', lineHeight:1.6 }}>"{p.quote}"</p>
            </a>
          ))}
        </div>
        <CtaRow/>
      </div>
    </>
  )
}

function ContactPage() {
  const mapSrc = `https://maps.google.com/maps?q=${encodeURIComponent(MEMORIAL.address)}&output=embed`
  return (
    <>
      <PageHero eyebrow="Visit Us" title="Contact &amp; Hours"
        subtitle="Find us in Memorial, off the I-10 frontage road. Walk-ins welcome, reservations recommended." />
      <div style={{ maxWidth:1000, margin:'0 auto', padding:'56px 24px 88px' }}>
        <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:40, alignItems:'start' }} className="kps-split">
          <div style={{ textAlign:'center', padding:'8px 16px' }}>
            <div style={{ fontFamily:'DM Sans', fontSize:10, fontWeight:700, letterSpacing:'4px', textTransform:'uppercase', color:MUTED, marginBottom:10, opacity:0.6 }}>{MEMORIAL.name}</div>
            <p style={{ fontFamily:'Georgia,serif', fontSize:15, color:NAVY, lineHeight:1.8, fontStyle:'italic', marginBottom:14 }}>{MEMORIAL.address}</p>
            <a href={`tel:${MEMORIAL.phone}`} style={{ display:'block', fontFamily:'Georgia,serif', fontSize:15, color:NAVY, fontStyle:'italic', textDecoration:'none', marginBottom:6 }}>{MEMORIAL.phone}</a>
            <a href={`mailto:${MEMORIAL.email}`} style={{ display:'block', fontFamily:'Georgia,serif', fontSize:15, color:MUTED, fontStyle:'italic', textDecoration:'none', marginBottom:24 }}>{MEMORIAL.email}</a>
            <div style={{ maxWidth:300, margin:'0 auto', textAlign:'left' }}>
              <HoursDropdown hours={MEMORIAL.hours} defaultOpen/>
            </div>
            <div style={{ display:'flex', gap:10, justifyContent:'center', flexWrap:'wrap', marginTop:8 }}>
              <button onClick={()=>openAction('reserve')} style={SOLID_BTN}
                onMouseOver={e=>e.currentTarget.style.opacity='0.85'} onMouseOut={e=>e.currentTarget.style.opacity='1'}>Reserve</button>
              <a href={`https://maps.google.com?q=${encodeURIComponent(MEMORIAL.address)}`} target="_blank" rel="noreferrer" style={{ ...PILL_BTN, textDecoration:'none' }}
                onMouseOver={e=>{e.currentTarget.style.background=NAVY;e.currentTarget.style.color='#fff'}}
                onMouseOut={e=>{e.currentTarget.style.background='none';e.currentTarget.style.color=NAVY}}>Get Directions</a>
            </div>
          </div>
          <div style={{ padding:'8px 16px' }}>
            <iframe title="KP's Kitchen map" src={mapSrc} width="100%" height="380" style={{ border:0, display:'block' }} loading="lazy" referrerPolicy="no-referrer-when-downgrade"/>
          </div>
        </div>
      </div>
    </>
  )
}

// ─── Legal pages (Privacy Policy / Terms of Service) ──────────
const LEGAL_EFFECTIVE = 'November 10, 2026'

function LegalPage({ title, intro, sections }) {
  const proseP = { fontFamily:'Georgia,serif', fontSize:15, color:NAVY, lineHeight:1.85, marginTop:14, opacity:0.9 }
  const h2 = { fontFamily:'DM Sans', fontSize:13, fontWeight:700, letterSpacing:'2px', textTransform:'uppercase', color:NAVY, marginBottom:2 }
  const li = { fontFamily:'Georgia,serif', fontSize:15, color:NAVY, lineHeight:1.75, opacity:0.9, marginTop:8 }
  return (
    <>
      <PageHero eyebrow="KP's Kitchen" title={title} />
      <div style={{ maxWidth:760, margin:'0 auto', padding:'52px 24px 88px' }}>
        <div style={{ ...EYEBROW_STYLE, textAlign:'center', marginBottom:30 }}>Effective {LEGAL_EFFECTIVE}</div>
        {intro && <p style={proseP}>{intro}</p>}
        {sections.map((s,i)=>(
          <div key={i} style={{ marginTop:36 }}>
            <h2 style={h2}>{s.h}</h2>
            {s.body.map((b,j)=> Array.isArray(b)
              ? <ul key={j} style={{ margin:'4px 0 0', paddingLeft:22 }}>{b.map((it,k)=><li key={k} style={li}>{it}</li>)}</ul>
              : <p key={j} style={proseP}>{b}</p>
            )}
          </div>
        ))}
        <CtaRow/>
      </div>
    </>
  )
}

function PrivacyPage() {
  return (
    <LegalPage
      title="Privacy Policy"
      intro={'This Privacy Policy explains how KP’s Kitchen ("KP’s Kitchen," "we," "us," or "our") collects, uses, and shares information when you visit www.kps-kitchen.com (the "Site") or contact us. By using the Site or communicating with us, you agree to the practices described in this policy.'}
      sections={[
        { h:'Who We Are', body:['KP’s Kitchen is a restaurant located at 8412 Interstate 10 Frontage Road, Suite 350, Houston, Texas 77024. You can reach us at (713) 677-0921 or kerrypauly@gmail.com.'] },
        { h:'Information You Provide', body:[
          'When you submit our catering or private event inquiry forms, you send us the details you enter, such as your name, email address, phone number, event date, number of guests, and your message. This information is transmitted through the Site and delivered to us by email using our email service provider.',
          'We also receive information when you contact us directly by phone, email, text message, social media, or a messaging channel such as Google Business messages.' ] },
        { h:'Information Collected Automatically', body:[
          'When you visit the Site, some information is collected automatically through cookies and similar technologies, including your device and browser type, the pages you view, the website that referred you, a general location derived from your IP address, and how you interact with the Site.',
          'We use the following analytics and advertising technologies:',
          ['Google Analytics 4, which helps us understand how visitors use the Site. Google may set cookies and process usage data under Google’s own privacy policy.',
           'Meta (Facebook) Pixel, which measures the performance of our advertising and may be used to show you relevant ads on Meta platforms.'] ] },
        { h:'Reservations and Online Ordering', body:[
          'Table reservations are handled by Resy and online ordering is handled by Toast. When you follow those links you leave our Site and interact with those providers directly. Any information you enter is collected and governed by their own privacy policies, not ours.' ] },
        { h:'Messaging and Communications', body:[
          'If you message us through Google Business messages, text message, social media, email, or our forms, we receive the content of your message and the contact details you use. We use this information to respond to you and to provide the service or information you request. Standard message and data rates from your carrier may apply, and you can opt out of text messages at any time by replying STOP.' ] },
        { h:'How We Use Information', body:[
          ['Respond to inquiries and requests for catering, private events, reservations, and general questions',
           'Operate, maintain, and improve the Site',
           'Measure and improve our marketing and advertising',
           'Protect the Site and our guests, and comply with legal obligations'] ] },
        { h:'How We Share Information', body:[
          'We do not sell your personal information. We share information with service providers that help us operate, including Google (analytics), Meta (advertising), Resy (reservations), Toast (online ordering), and our website hosting, email delivery, and messaging providers. We may also disclose information when required by law or to protect our rights, our guests, or our business.' ] },
        { h:'Cookies and Your Choices', body:[
          'Most browsers let you refuse or delete cookies through their settings. You can opt out of Google Analytics using Google’s browser add-on at tools.google.com/dlpage/gaoptout, and you can manage ad preferences in your Meta account settings. Blocking some cookies may affect how the Site works.' ] },
        { h:'Data Retention', body:[
          'We keep inquiry and contact information for as long as we need it to respond to you and for our ordinary business and legal purposes, then we delete or de-identify it.' ] },
        { h:'Your Rights', body:[
          'Depending on where you live, you may have the right to request access to, correction of, or deletion of the personal information we hold about you, and to opt out of certain uses. Texas residents may have rights under the Texas Data Privacy and Security Act. To make a request, contact us at kerrypauly@gmail.com, and we will respond as required by applicable law.' ] },
        { h:'Children’s Privacy', body:[
          'The Site is not directed to children under 13, and we do not knowingly collect personal information from children under 13.' ] },
        { h:'Third-Party Links', body:[
          'The Site contains links to third-party websites and services. We are not responsible for the content or privacy practices of those sites, and we encourage you to review their policies.' ] },
        { h:'Changes to This Policy', body:[
          'We may update this Privacy Policy from time to time. When we do, we will revise the effective date shown above. Your continued use of the Site means you accept the updated policy.' ] },
        { h:'Contact Us', body:[
          'If you have questions about this Privacy Policy or our data practices, contact KP’s Kitchen at kerrypauly@gmail.com or (713) 677-0921.' ] },
      ]}
    />
  )
}

function TermsPage() {
  return (
    <LegalPage
      title="Terms of Service"
      intro={'These Terms of Service ("Terms") govern your use of www.kps-kitchen.com (the "Site"), operated by KP’s Kitchen. By using the Site, you agree to these Terms. If you do not agree, please do not use the Site.'}
      sections={[
        { h:'Use of the Site', body:[
          'The Site is provided for general information about KP’s Kitchen, including our menu, hours, location, events, and services. You agree to use the Site only for lawful purposes and not to interfere with its operation or security.' ] },
        { h:'Menus, Prices, and Availability', body:[
          'Menu items, pricing, hours, promotions, and availability are subject to change without notice and may contain errors. The information on the Site does not constitute an offer and may not be current or accurate at all times. Please contact us to confirm details.' ] },
        { h:'Reservations and Online Ordering', body:[
          'Reservations are provided through Resy and online ordering is provided through Toast. These services are operated by third parties and are subject to their own terms and policies. We are not responsible for transactions, charges, or issues that occur on those platforms.' ] },
        { h:'Food Allergies and Dietary Needs', body:[
          'If you have a food allergy or dietary restriction, please tell our staff before ordering. We prepare food in a kitchen that handles common allergens, and we cannot guarantee that any item is free of a particular allergen.' ] },
        { h:'Communications and Messaging', body:[
          'If you contact us through a form, email, text message, or a messaging channel such as Google Business messages, you consent to receive responses from us at the contact details you provide. Message and data rates may apply, and you can opt out of text messages by replying STOP. Messaging is intended for guest service and inquiries, not for emergencies.' ] },
        { h:'Intellectual Property', body:[
          'The content on the Site, including text, logos, graphics, photographs, and design, is owned by KP’s Kitchen or its licensors and is protected by law. You may not copy, reproduce, or use it without our permission, except as needed for your personal, non-commercial use of the Site.' ] },
        { h:'Disclaimers', body:[
          'The Site is provided on an "as is" and "as available" basis, without warranties of any kind, whether express or implied, including warranties of accuracy, merchantability, or fitness for a particular purpose. We do not warrant that the Site will be uninterrupted, secure, or error free.' ] },
        { h:'Limitation of Liability', body:[
          'To the fullest extent permitted by law, KP’s Kitchen and its owners, employees, and vendors will not be liable for any indirect, incidental, or consequential damages arising from your use of the Site or your reliance on its content. Our total liability for any claim relating to the Site will not exceed one hundred dollars.' ] },
        { h:'Indemnification', body:[
          'You agree to indemnify and hold harmless KP’s Kitchen and its owners and employees from any claims or expenses arising out of your misuse of the Site or your violation of these Terms.' ] },
        { h:'Governing Law', body:[
          'These Terms are governed by the laws of the State of Texas, without regard to its conflict of laws rules. Any dispute relating to the Site will be handled in the state or federal courts located in Harris County, Texas.' ] },
        { h:'Changes to These Terms', body:[
          'We may update these Terms from time to time. When we do, we will revise the effective date shown above. Your continued use of the Site means you accept the updated Terms.' ] },
        { h:'Contact Us', body:[
          'Questions about these Terms can be sent to KP’s Kitchen at kerrypauly@gmail.com or (713) 677-0921.' ] },
      ]}
    />
  )
}

// ─── Footer ───────────────────────────────────────────────────
function KpsFooter() {
  const cols = [
    { head:'Explore', links:[['/menu','Menu'],['/brunch','Brunch'],['/happy-hour','Happy Hour'],['/specials','Specials'],['/about','Our Story']] },
    { head:'Events', links:[['/private-events','Private Events'],['/catering','Catering'],['/contact','Contact & Hours']] },
  ]
  return (
    <footer style={{ background:NAVY, padding:'56px 48px 40px', color:'#fff' }}>
      <div style={{ maxWidth:900, margin:'0 auto' }}>
        <div style={{ display:'flex', gap:48, justifyContent:'center', flexWrap:'wrap', marginBottom:40, textAlign:'center' }}>
          {cols.map((c,i)=>(
            <div key={i}>
              <div style={{ fontFamily:'DM Sans', fontSize:10, fontWeight:700, letterSpacing:'3px', textTransform:'uppercase', color:GOLD, marginBottom:16 }}>{c.head}</div>
              {c.links.map(([to,label])=>(
                <a key={to} href={to} onClick={go(to)} style={{ display:'block', fontFamily:'Georgia,serif', fontSize:14, color:'rgba(255,255,255,0.6)', fontStyle:'italic', textDecoration:'none', marginBottom:10, transition:'color 0.2s' }}
                  onMouseOver={e=>e.currentTarget.style.color='#fff'} onMouseOut={e=>e.currentTarget.style.color='rgba(255,255,255,0.6)'}>{label}</a>
              ))}
            </div>
          ))}
          <div>
            <div style={{ fontFamily:'DM Sans', fontSize:10, fontWeight:700, letterSpacing:'3px', textTransform:'uppercase', color:GOLD, marginBottom:16 }}>Visit</div>
            <a href={`https://maps.google.com?q=${encodeURIComponent(MEMORIAL.address)}`} target="_blank" rel="noreferrer" style={{ display:'block', fontFamily:'Georgia,serif', fontSize:14, color:'rgba(255,255,255,0.6)', fontStyle:'italic', textDecoration:'none', marginBottom:10, maxWidth:200 }}
              onMouseOver={e=>e.currentTarget.style.color='#fff'} onMouseOut={e=>e.currentTarget.style.color='rgba(255,255,255,0.6)'}>8412 I-10 Frontage Rd, Houston TX</a>
            <a href={`tel:${MEMORIAL.phone}`} style={{ display:'block', fontFamily:'Georgia,serif', fontSize:14, color:'rgba(255,255,255,0.6)', fontStyle:'italic', textDecoration:'none', marginBottom:10 }}
              onMouseOver={e=>e.currentTarget.style.color='#fff'} onMouseOut={e=>e.currentTarget.style.color='rgba(255,255,255,0.6)'}>{MEMORIAL.phone}</a>
            <a href={`mailto:${MEMORIAL.email}`} style={{ display:'block', fontFamily:'Georgia,serif', fontSize:14, color:'rgba(255,255,255,0.6)', fontStyle:'italic', textDecoration:'none' }}
              onMouseOver={e=>e.currentTarget.style.color='#fff'} onMouseOut={e=>e.currentTarget.style.color='rgba(255,255,255,0.6)'}>{MEMORIAL.email}</a>
          </div>
        </div>
        <div style={{ borderTop:'1px solid rgba(255,255,255,0.1)', paddingTop:24, textAlign:'center' }}>
          <div style={{ display:'flex', gap:16, justifyContent:'center', flexWrap:'wrap', marginBottom:14 }}>
            {[['/privacy','Privacy Policy'],['/terms','Terms of Service']].map(([to,label])=>(
              <a key={to} href={to} onClick={go(to)} style={{ fontFamily:'DM Sans', fontSize:11, fontWeight:600, letterSpacing:'1px', textTransform:'uppercase', color:'rgba(255,255,255,0.5)', textDecoration:'none', transition:'color 0.2s' }}
                onMouseOver={e=>e.currentTarget.style.color='#fff'} onMouseOut={e=>e.currentTarget.style.color='rgba(255,255,255,0.5)'}>{label}</a>
            ))}
          </div>
          <div style={{ fontFamily:'DM Sans', fontSize:11, color:'rgba(255,255,255,0.25)', letterSpacing:'1px' }}>
            © {new Date().getFullYear()} KP's Kitchen · <a href="https://ecwebco.com" target="_blank" rel="noreferrer" style={{ color:'rgba(255,255,255,0.25)', textDecoration:'none' }}>Website by EC Web Co</a>
          </div>
        </div>
      </div>
    </footer>
  )
}

// ─── Sticky Bar (mobile) ──────────────────────────────────────
function KpsStickyBar() {
  return (
    <>
      <div className="kps-sticky" style={{ position:'fixed', bottom:0, left:0, right:0, zIndex:200, display:'none', background:'#fff', borderTop:`1px solid ${BORDER}`, paddingBottom:'env(safe-area-inset-bottom)' }}>
        <button onClick={()=>openAction('reserve')}
          style={{ flex:1, display:'flex', alignItems:'center', justifyContent:'center', padding:'14px 8px', background:NAVY, color:'#fff', border:'none', cursor:'pointer', fontFamily:'DM Sans', fontSize:11, fontWeight:600, letterSpacing:'0.5px', textTransform:'uppercase', borderRight:'1px solid rgba(255,255,255,0.1)' }}>
          Reserve
        </button>
        <button onClick={()=>openAction('order')}
          style={{ flex:1, display:'flex', alignItems:'center', justifyContent:'center', padding:'14px 8px', background:'#fff', color:NAVY, border:'none', cursor:'pointer', fontFamily:'DM Sans', fontSize:11, fontWeight:500, letterSpacing:'0.5px', textTransform:'uppercase', borderRight:`1px solid ${BORDER}` }}>
          Order
        </button>
        <a href={`tel:${MEMORIAL.phone}`}
          style={{ flex:1, display:'flex', alignItems:'center', justifyContent:'center', padding:'14px 8px', background:'#fff', color:NAVY, textDecoration:'none', cursor:'pointer', fontFamily:'DM Sans', fontSize:11, fontWeight:500, letterSpacing:'0.5px', textTransform:'uppercase' }}>
          Call
        </a>
      </div>
      <div className="kps-sticky-spacer" style={{ display:'none', height:56 }}/>
      <style>{`@media(max-width:768px){.kps-sticky{display:flex!important}.kps-sticky-spacer{display:block!important}}`}</style>
    </>
  )
}

// ─── Holiday Gift Card Bonus Promo ────────────────────────────
// Shows the client's holiday gift card flyer (public/kps/holiday-giftcard-2026.jpg).
// Auto-shows once per session through the holidays, then self-expires
// (see the date gate in KpsLayout).
function HolidayGiftCardPopup({ onClose }) {
  useEffect(() => {
    document.body.style.overflow = 'hidden'
    const onKey = e => { if (e.key === 'Escape') onClose() }
    window.addEventListener('keydown', onKey)
    return () => { document.body.style.overflow = ''; window.removeEventListener('keydown', onKey) }
  }, [onClose])

  return (
    <div style={{ position:'fixed', inset:0, zIndex:800, display:'flex', alignItems:'center', justifyContent:'center', padding:16 }}>
      <div style={{ position:'absolute', inset:0, background:'rgba(0,0,0,0.6)', backdropFilter:'blur(6px)' }} onClick={onClose}/>
      <div style={{ position:'relative', width:'min(480px, 94vw)', maxHeight:'92vh', overflowY:'auto', background:'#fff', animation:'kpsFadeUp 0.3s ease', boxShadow:'0 24px 70px rgba(0,0,0,0.4)' }}>
        <button aria-label="Close" onClick={onClose}
          style={{ position:'absolute', top:6, right:8, zIndex:1, background:'#fff', border:'none', borderRadius:'50%', color:NAVY, fontSize:18, lineHeight:1, cursor:'pointer', padding:8, boxShadow:'0 2px 10px rgba(0,0,0,0.15)' }}>✕</button>

        {/* The client's holiday gift card flyer */}
        <img src="/kps/holiday-giftcard-2026.jpg"
          alt="KP's Kitchen Holiday Gift Card Bonus. Buy a $50 gift card and receive $10 free. Buy a $100 gift card and receive $25 free."
          style={{ display:'block', width:'100%', height:'auto' }}/>

        {/* Actions */}
        <div style={{ display:'flex', gap:12, justifyContent:'center', alignItems:'center', flexWrap:'wrap', padding:'16px 24px 22px', borderTop:`1px solid ${BORDER}` }}>
          <a href="https://gifts.kps-kitchen.com" target="_blank" rel="noreferrer" style={{ ...SOLID_BTN, textDecoration:'none' }}
            onMouseOver={e=>e.currentTarget.style.opacity='0.85'} onMouseOut={e=>e.currentTarget.style.opacity='1'}>
            Buy a Gift Card
          </a>
        </div>
      </div>
    </div>
  )
}

// ─── Route table + document titles ────────────────────────────
const PAGES = {
  '/': { title: "KP's Kitchen | Your Go-To for Comfort Classics", render: () => <HomePage/> },
  '/menu': { title: "Menu | KP's Kitchen", render: () => <MenuPage/> },
  '/brunch': { title: "Brunch | KP's Kitchen", render: () => <BrunchPage/> },
  '/happy-hour': { title: "Happy Hour in Memorial Houston | KP's Kitchen", render: () => <HappyHourPage/> },
  '/specials': { title: "Weekly Specials | KP's Kitchen", render: () => <SpecialsPage/> },
  '/private-events': { title: "Private Events | KP's Kitchen", render: () => <PrivateEventsPage/> },
  '/catering': { title: "Catering | KP's Kitchen", render: () => <CateringPage/> },
  '/about': { title: "Our Story | KP's Kitchen", render: () => <AboutPage/> },
  '/contact': { title: "Contact & Hours | KP's Kitchen", render: () => <ContactPage/> },
  '/privacy': { title: "Privacy Policy | KP's Kitchen", render: () => <PrivacyPage/> },
  '/terms': { title: "Terms of Service | KP's Kitchen", render: () => <TermsPage/> },
}

// ─── Main ─────────────────────────────────────────────────────
export default function KpsLayout() {
  const route = useRoute()
  const page = PAGES[route] || PAGES['/']
  const isHome = route === '/'
  const [promoOpen, setPromoOpen] = useState(false)

  useEffect(() => { document.title = page.title }, [page])
  useEffect(() => { window.scrollTo(0, 0) }, [route])

  // Auto-show the holiday gift card promo after 2s, once per session.
  // Self-expires after Dec 31, 2026.
  useEffect(() => {
    if (new Date() > new Date(2026, 11, 31, 23, 59, 59)) return
    if (sessionStorage.getItem('kps-promo-giftcard26-seen')) return
    const t = setTimeout(() => {
      setPromoOpen(true)
      sessionStorage.setItem('kps-promo-giftcard26-seen', '1')
    }, 2000)
    return () => clearTimeout(t)
  }, [])

  // Meta Pixel: init fires the first PageView; SPA route changes fire the rest
  useEffect(() => { initPixel(); initGA() }, [])
  const firstRoute = useRef(true)
  useEffect(() => {
    if (firstRoute.current) { firstRoute.current = false; return }
    trackPageView()
  }, [route])

  return (
    <div style={{ fontFamily:'DM Sans,sans-serif', background:'#fff', color:NAVY, overflowX:'hidden' }}>
      <KpsNav solid={!isHome} />
      {page.render()}
      <KpsFooter />
      <KpsStickyBar />
      {promoOpen && <HolidayGiftCardPopup onClose={()=>setPromoOpen(false)} />}

      <style>{`
        @keyframes kpsFadeUp{from{opacity:0;transform:translateY(14px)}to{opacity:1;transform:translateY(0)}}
        @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,700;1,400;1,700&family=DM+Sans:wght@300;400;500;600;700&display=swap');
        *{box-sizing:border-box;margin:0;padding:0}
        html{scroll-behavior:smooth}
        img{display:block;max-width:100%}
        @media(max-width:768px){
          .kps-split{grid-template-columns:1fr!important}
          .kps-split-text{padding:48px 24px!important}
          .kps-hero{height:75vh!important;padding-top:0!important}
          nav{padding:0 24px!important}
          .kps-loc-text{order:1}
          .kps-loc-photo{order:2}
          .kps-btn-full{display:none}
        }
      `}</style>
    </div>
  )
}
