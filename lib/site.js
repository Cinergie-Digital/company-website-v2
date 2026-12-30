/* Ported verbatim from 'Cinergie Website.html' (data, templates and page logic). Server-safe: DOM access is guarded. */
const LOCKUP="/assets/embedded/fa3eb55371.svg";
const DEMO="https://cinergiedigital.com/demos";
const SHARED_FAQ=[["How do you price an engagement?","Fixed price for a defined scope such as discovery or a proof of concept. Time and materials, or a monthly managed-service fee, for delivery and run. The model is agreed before work starts and written into the statement of work."],["Who owns the code and the documentation?","You do. Source code, infrastructure-as-code, runbooks and design documents sit in your repositories from the first sprint, not at handover."]];
const SERVICES=[
{s:"advisory-data-strategy",g:"Advise",n:"Advisory & data strategy",l:"Roadmaps, business cases and data strategy your board can act on.",
d:[["Technology roadmap","A sequenced 12 to 24 month plan with owners, dependencies and the cost of each stage."],["Business case","Costed options with the ROI model your finance team will check, and every assumption written down."],["Data strategy","An inventory of your data estate, a governance model and the first three use cases worth funding."]],
w:[["Discover","1–2 wks","Interviews with leadership and a read of the systems in scope."],["Assess","1 wk","Current state, costs and risks, scored against your priorities."],["Roadmap","1 wk","Sequenced options with a business case for each."],["Handover","1 wk","Board pack, named delivery team and a start date."]],
c:["regrep","predictive","revenue"],p:["bct","tibco"],
q:[["What do we get at the end of four weeks?","A roadmap, a business case and a named team to deliver the first stage. Each document is written for your board to decide on."],["Do you need access to our data?","Read access to the systems in scope, under your security controls. Where data cannot leave your estate, we work on site or through your own virtual desktops."]]},
{s:"application-development",g:"Build",n:"Application development",l:"Cloud-native builds delivered in weeks, with the code and the runbook handed over.",
d:[["Production application","Working software in your environment, built to the specification your team signed off."],["Source code and runbook","The repository, the deployment scripts and a runbook your operations team can follow at 3 a.m."],["Test and release pipeline","Automated tests and a CI/CD pipeline, so the next release does not depend on us."]],
w:[["Discover","1–2 wks","Roadmap, audit and technology recommendations."],["Design","2–3 wks","User flows, architecture and specifications."],["Build","6–10 wks","Build, integrate and test in two-week sprints."],["Go live","1–2 wks","Go live, train your users, improve."]],
c:["wms","hms","concierge"],p:["akinon","tibco"],
q:[["Which stacks do you build in?",".NET, React, Node, Python, Postgres and SQL Server are our defaults. Where you already have standards, we build to yours."],["How often will we see progress?","A working demo every two weeks, in your environment where possible, with the backlog and burn-down visible to your team throughout."]]},
{s:"application-modernisation-maintenance",g:"Build",n:"Application modernisation & maintenance",l:"Legacy migrated without downtime, then kept current.",
d:[["Migration plan and cutover rehearsal","A dependency map, a cutover runbook and at least two full rehearsals before the real one."],["Modernised application","The same business behaviour on a supported stack, with performance measured before and after."],["Maintenance agreement","Patching, framework upgrades and fixes under response times written into the contract."]],
w:[["Assess","2 wks","Code, dependencies and data mapped; risks ranked."],["Design","2–3 wks","Target architecture and the cutover plan."],["Migrate","8–12 wks","Parallel run, reconciliation and rehearsed cutover."],["Maintain","Ongoing","Upgrades and fixes against agreed SLAs."]],
c:["revenue","agency","singlestore"],p:["singlestore","tibco"],
q:[["Can you migrate without downtime?","Close to it. The airline revenue management cutover took about 20 minutes of downtime with zero rollbacks across three releases, because the cutover was rehearsed until it was routine."],["What happens to the legacy system?","It runs in parallel until reconciliation passes, then it is retired on a date you sign off."]]},
{s:"data-engineering-analytics",g:"Build",n:"Data engineering & analytics",l:"Pipelines, warehouses and Power BI estates with lineage you can audit.",
d:[["Data pipelines with lineage","Ingestion and transformation jobs where every published figure traces back to its source table."],["Governed warehouse","A modelled warehouse or lakehouse with access controls and a single set of business definitions."],["Reporting estate","Power BI or Spotfire reports your teams use daily, with refresh schedules and owners."]],
w:[["Discover","1–2 wks","Sources, definitions and the reports that matter."],["Model","2–3 wks","Warehouse design and the semantic layer."],["Build","6–10 wks","Pipelines, reports and data-quality checks."],["Operate","1–2 wks","Handover, monitoring and refresh ownership."]],
c:["regrep","singlestore","predictive"],p:["singlestore","tibco","bct"],
q:[["Which BI tools do you support?","Power BI and TIBCO Spotfire most often, on SQL Server, Oracle, Amazon Redshift or SingleStore underneath."],["Can auditors trace a figure back to source?","Yes. Every published measure carries lineage to the source table and the transformation that produced it."]]},
{s:"artificial-intelligence-automation",g:"Build",n:"Artificial intelligence & automation",l:"AI and RPA inside your existing systems, on-prem where it has to be.",
d:[["Use-case assessment","A scored shortlist of processes, with the ones not ready for automation named and the reason given."],["Deployed model or bot","An AI model or RPA workflow running in production against your real systems."],["Audit log and controls","Every prompt, decision and action logged, with the access controls your risk team asked for."]],
w:[["Assess","1–2 wks","Processes scored for readiness and value."],["Prototype","2–4 wks","A working proof on your data."],["Integrate","4–8 wks","Production deployment inside your systems."],["Run","Ongoing","Monitoring, retraining and exception review."]],
c:["onprem","loan","cargo"],p:["nintex","bct"],
q:[["Can the model run on our own infrastructure?","Yes. For a regulated bank we deployed the model on-prem with zero data egress and every interaction auditable."],["When is a process ready to automate?","When it is standardised and measured. If it is not, we fix the process first, because automating an unstable process only makes it fail faster."]]},
{s:"integration",g:"Build",n:"Integration",l:"ERP, CRM and API layers that make separate systems behave as one.",
d:[["Integration architecture","A map of every system, interface and data contract, with owners."],["Governed API layer","Versioned, documented APIs with authentication, throttling and a developer portal."],["Monitoring and error handling","Alerting, retries and a dashboard that shows which interface failed and why."]],
w:[["Map","1–2 wks","Systems, interfaces and data contracts."],["Design","2 wks","Target integration architecture."],["Build","6–8 wks","APIs, flows and automated tests."],["Run","Ongoing","Monitoring and partner onboarding."]],
c:["api","cargo","freight"],p:["tibco","nintex"],
q:[["Do we need to replace our ERP or CRM?","No. The integration layer sits between the systems you already run and makes them exchange data on agreed contracts."],["How long does partner onboarding take once the layer is live?","In the API enablement programme, partner onboarding went from weeks to days."]]},
{s:"qa-devops",g:"Build",n:"QA & DevOps",l:"Quality gates, CI/CD and SLOs that make releases routine.",
d:[["Test strategy and automated suites","Risk-based test plans with regression suites that run on every commit."],["CI/CD pipeline","Build, test and deploy pipelines with approval gates your change board accepts."],["SLOs and release dashboard","Agreed service levels and a dashboard that shows release health in one view."]],
w:[["Audit","1 wk","Current tests, pipelines and release pain."],["Design","2 wks","Test strategy and pipeline design."],["Automate","4–8 wks","Suites, pipelines and quality gates."],["Run","Ongoing","SLO reporting and pipeline upkeep."]],
c:["aieng","api","agency"],p:[],
q:[["Can you work with our existing test tools?","Yes. We extend what you have before we propose anything new, and we document the reason when we do."],["What do SLOs change?","They turn release quality into a number both sides agree on, so decisions about risk stop being matters of opinion."]]},
{s:"managed-services",g:"Run",n:"Managed services",l:"SLO-backed uptime, monitoring and incident playbooks, 24/7.",
d:[["Service-level agreement","Uptime, response and resolution targets per system, with service credits written in."],["24/7 monitoring and on-call","Named engineers on rota, alerting tuned to your systems and incident playbooks."],["Monthly service review","Incidents, trends, capacity and FinOps findings, reviewed with your team every month."]],
w:[["Transition","2–4 wks","Knowledge transfer and a shadow period."],["Stabilise","4 wks","Monitoring tuned, backlog of fixes cleared."],["Run","Ongoing","24/7 on-call against agreed SLOs."],["Improve","Quarterly","Service and FinOps reviews."]],
c:["freight","revenue","predictive"],p:["tibco","singlestore","akinon"],
q:[["Can you take over a system someone else built?","Yes. Transition starts with documented knowledge transfer and a shadow period before we take the pager."],["How are incidents reported?","Every P1 and P2 gets a written review within five working days: timeline, cause, fix and what changes as a result."]]},
{s:"teams-as-a-service",g:"Run",n:"Teams as a service",l:"Engineering pods that stay together from delivery into steady state.",
d:[["Named engineering pod","Engineers, QA and a scrum lead who work together on your programme and nothing else."],["Accountable delivery lead","A lead in Dubai who owns the outcome and attends your steering meetings."],["Shared delivery metrics","Velocity, quality and cost reported monthly against the targets you set."]],
w:[["Scope","1 wk","Outcomes, roles and ways of working."],["Assemble","2–3 wks","Pod named, onboarded and briefed."],["Deliver","Sprints","Two-week sprints with demos."],["Run","Ongoing","The same pod runs what it built."]],
c:["agency","aieng","api"],p:[],
q:[["How is a pod different from resource augmentation?","A pod is a team we manage to an outcome. Augmentation places individual specialists who work under your lead."],["Where does the pod sit?","In Dubai, with an accountable lead on your account. Pods work Gulf hours alongside your own team."]]},
{s:"resource-augmentation",g:"Run",n:"Resource augmentation",l:"Named specialists placed inside your programme, screened by us.",
d:[["Screened shortlist","Profiles assessed against your requirement, with interview notes and scores attached."],["Placed specialist","A named engineer, analyst or manager working inside your team, on your site or remotely."],["Monthly performance review","Timesheets, feedback and any changes agreed with your delivery lead each month."]],
w:[["Brief","1–2 days","Requirement and assessment criteria agreed."],["Shortlist","1 wk","Screened profiles submitted."],["Interview","1–2 wks","Your interviews, our scheduling."],["Onboard","2–4 wks","Notice period, visa and first day."]],
c:["agency","revenue","cargo"],p:[],
q:[["How fast can you submit profiles?","Shortlists usually arrive within a week of a signed requirement, each profile screened against an assessment guide."],["What if a placement is not working?","Tell the account lead. We replace the specialist at no extra cost and manage the handover."]]}];
const IND=[
{s:"banking-financial-services-insurance",n:"Banking, financial services & insurance",l:"Solutions for banks, insurers and payment firms.",lead:"Banks and insurers run on systems that cannot go down and data that cannot leave the building. We build inside those constraints: on-prem AI, governed reporting and automation that passes audit the first time.",
st:["70%|fewer bugs","2×|faster releases","+45%|faster lead response"],
so:[["Banking & financial services","Core-adjacent platforms, reporting and digital channels built around the systems you already run."],["Payment processing & fraud detection","Real-time transaction monitoring and rules that flag risk before settlement."],["Regulatory compliance & audit automation","Governed reporting where every figure traces to source and exceptions surface before submission."],["Customer onboarding & identity verification","Faster KYC with automated checks and a full audit trail for every decision."]],
sv:["data-engineering-analytics","artificial-intelligence-automation","integration","qa-devops","managed-services"],c:["onprem","loan","regrep"],pc:["ai-assistant-for-power-bi","ai-customer-care-voice-agent"]},
{s:"transport-logistics",n:"Transport & logistics",l:"Airlines, freight and cargo, where timing is the product.",lead:"Freight, cargo and airline operations move on timing. We connect the systems that track shipments, load aircraft and settle with partners, so operations teams see one picture while it is still useful.",
st:["+90%|audit compliance","35%|fewer delays","Real-time|visibility"],
so:[["Fleet management & route optimisation","Scheduling and routing that account for capacity, cost and delay in one model."],["Supply chain visibility & predictive analytics","One view of shipments across regions, with risk flagged before it becomes a delay."],["ERP-CRM integration & RPA automation","Finance, customer and operations systems exchanging data without manual rekeying."],["Real-time tracking & IoT","Sensor and scan events turned into live status for cargo, baggage and fleet."]],
sv:["integration","artificial-intelligence-automation","data-engineering-analytics","application-modernisation-maintenance","managed-services"],c:["cargo","freight","revenue","agency"],pc:["wms-pro"]},
{s:"healthcare",n:"Healthcare",l:"Hospital systems, patient records and clinical data.",lead:"Hospitals need one patient record, fast registration and data that stays private. We build systems that clinical and administrative staff actually use, with compliance designed in from the first sprint.",
st:["180%|ROI","3×|faster reporting","AI-driven|decisions"],
so:[["Patient data security & HIPAA/GDPR compliance","Access controls, encryption and audit logs mapped to the regulations you report against."],["AI-powered diagnostics & clinical decision support","Models that assist clinicians with the evidence shown alongside every suggestion."],["Telehealth & remote patient monitoring","Virtual consultations and device data connected to the patient record."],["Digital health portals & patient engagement","Appointments, results and billing in one portal patients can use on a phone."]],
sv:["application-development","data-engineering-analytics","artificial-intelligence-automation","integration","managed-services"],c:["hms","predictive"],pc:["cinergie-hms"]},
{s:"retail-ecommerce",n:"Retail & ecommerce",l:"Commerce, warehousing and customer service on one record.",lead:"Retailers and distributors need stock, orders and customers on one record across every channel. We implement commerce platforms and build the warehouse and service tools behind them.",
st:["Go-live|in 10 weeks","Omnichannel|ready","Cloud-native|"],
so:[["Omnichannel experience & unified customer view","One customer and one stock position across stores, marketplaces and apps."],["Cloud-native e-commerce platforms","Headless storefronts on Akinon, integrated with your ERP and warehouse."]],
sv:["application-development","integration","data-engineering-analytics","managed-services"],c:["wms","concierge"],pc:["wms-pro","digital-concierge-for-auto-manufacturers"]},
{s:"enterprise-delivery",n:"Enterprise delivery",l:"Engineering pods and delivery discipline for large programmes.",lead:"Large delivery organisations need releases that are routine and outcomes that are predictable. We embed pods that share accountability for delivery and then run what they build.",
st:["2×|faster releases","Predictable|outcomes","Audit-ready|"],
so:[["DevOps automation & CI/CD pipelines","Pipelines and quality gates that make a release a non-event."],["Embedded engineering pods & shared accountability","Teams that sit inside your programme and are measured on your outcomes."]],
sv:["teams-as-a-service","qa-devops","integration","data-engineering-analytics","resource-augmentation"],c:["api","aieng","singlestore","predictive"],pc:["ai-enabled-hr-portal"]}];
const PLAT=[
{s:"akinon",n:"Akinon",t:"Enterprise omnichannel commerce.",b:["A headless commerce platform for storefronts, marketplaces and mobile apps.","Order management and inventory across stores, warehouses and marketplaces.","Built for retailers running several brands or countries on one stack.","APIs for ERP, payment and logistics providers."],gl:[["Category","Omnichannel commerce"],["Deployment","Cloud"],["Used for","Storefronts, OMS, marketplaces"],["Industries","Retail & ecommerce"]],
w:["Storefront, OMS and marketplace set up to your catalogue, pricing and fulfilment rules.","Connected to your ERP, warehouse, payment gateway and last-mile carriers.","Releases, monitoring and platform upgrades under a managed-service SLA."],c:["wms","concierge"]},
{s:"tibco",n:"TIBCO",t:"Integration, analytics and connected intelligence.",b:["Integration middleware for connecting applications, APIs and events.","Spotfire for interactive analytics on large operational datasets.","Data virtualisation and streaming for real-time decisions."],gl:[["Category","Integration and analytics"],["Deployment","On-prem, cloud or hybrid"],["Used for","APIs, events, Spotfire analytics"],["Industries","Aviation, logistics, enterprise"]],
w:["Integration flows and Spotfire analytics designed around your data contracts.","Connected to SingleStore, Oracle, SQL Server and your line-of-business systems.","Monitoring, upgrades and performance tuning in steady state."],c:["singlestore","api","freight"]},
{s:"nintex",n:"Nintex",t:"Process automation and workflow.",b:["Workflow automation for approvals, forms and document generation.","RPA for repetitive tasks in systems without APIs.","Process mapping to find what is worth automating first."],gl:[["Category","Process automation"],["Deployment","Cloud or on-prem"],["Used for","Workflow, forms, RPA"],["Industries","Banking, enterprise"]],
w:["Processes mapped, standardised and built as Nintex workflows.","Connected to core banking, ERP, SharePoint and document stores.","Bot monitoring, exception queues and change requests under SLA."],c:["loan","regrep"]},
{s:"singlestore",n:"SingleStore",t:"Real-time distributed SQL.",b:["A distributed SQL database for transactions and analytics in one engine.","Queries in seconds on data volumes that slow traditional warehouses.","Standard SQL, so existing tools and skills carry over."],gl:[["Category","Distributed SQL database"],["Deployment","Cloud or self-managed"],["Used for","Real-time analytics"],["Industries","Enterprise, finance"]],
w:["Benchmarked on your real workloads before you commit, then deployed.","Connected to Spotfire, Power BI and your upstream Oracle or SQL Server sources.","Capacity planning, tuning and upgrades in steady state."],c:["singlestore"]},
{s:"bct",n:"BCT",t:"AI, analytics and automation platforms from Bahwan CyberTek.",b:["Bahwan CyberTek platforms for predictive analytics and operational intelligence.","Pre-built models for supply chain, utilities and distributed operations.","Automation that sits on existing enterprise systems."],gl:[["Category","AI, analytics and automation"],["Deployment","Cloud or on-prem"],["Used for","Predictive intelligence"],["Industries","Logistics, enterprise"]],
w:["Predictive models configured to your operational data and thresholds.","Connected to ERP, telemetry and reporting systems you already run.","Model monitoring, retraining and reporting in steady state."],c:["predictive","freight","cargo"]},
{s:"peoplestrong",n:"PeopleStrong",t:"HR technology for hiring, core HR, payroll and people experience.",b:["A cloud HR platform covering recruitment, core HR, payroll, attendance and performance.","Employee and manager self-service on web and mobile.","Built for multi-country organisations with local payroll and compliance rules.","APIs and connectors for ERP, finance and identity systems."],gl:[["Category","HR technology (HCM)"],["Deployment","Cloud"],["Used for","Hiring, core HR, payroll, attendance"],["Industries","Enterprise, all sectors"]],
w:["Core HR, payroll and attendance configured to your policies, grades and country rules.","Connected to your ERP, finance, identity and biometric attendance systems.","Releases, payroll-cycle support and change requests under a managed-service SLA."],c:[]}];
let POCS=[],CASES=[],POSTS=[],ROLES=[],NAVD={cases:[],pocs:[]},STATS={roles:0};
const SSR={};const $=(s,r)=>typeof document==="undefined"?(SSR[s]||(SSR[s]={})):(r||document).querySelector(s),$$=(s,r)=>typeof document==="undefined"?[]:[...(r||document).querySelectorAll(s)];
const MON=["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"];
const RM=typeof matchMedia!=="undefined"&&matchMedia("(prefers-reduced-motion: reduce)").matches;
const slug=t=>t.toLowerCase().replace(/&/g,"and").replace(/['’$]/g,"").replace(/[^a-z0-9]+/g,"-").replace(/^-|-$/g,"");
const esc=s=>String(s).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;");

const decodeEntities = (s) => {
  const entities = {
    "&rsquo;": "’",
    "&lsquo;": "‘",
    "&rdquo;": "”",
    "&ldquo;": "“",
    "&mdash;": "—",
    "&ndash;": "–",
    "&nbsp;": " ",
    "&apos;": "'",
  };

  return String(s ?? "").replace(
    /&(?:rsquo|lsquo|rdquo|ldquo|mdash|ndash|nbsp|apos|#\d+|#x[0-9a-f]+);/gi,
    (entity) => {
      if (entities[entity.toLowerCase()]) {
        return entities[entity.toLowerCase()];
      }

      if (/^&#(?:\d+|x[0-9a-f]+);$/i.test(entity)) {
        const hex = /^&#x/i.test(entity);
        const value = Number.parseInt(entity.slice(hex ? 3 : 2, -1), hex ? 16 : 10);

        if (Number.isInteger(value) && value >= 0 && value <= 0x10ffff) {
          return String.fromCodePoint(value);
        }
      }

      return entity;
    }
  );
};

const fd=d=>{const[y,m,x]=d.split("-");return x+" "+MON[m-1]+" "+y};
const today=()=>{const d=new Date();return String(d.getDate()).padStart(2,"0")+" "+MON[d.getMonth()]+" "+d.getFullYear()};
const by=(a,s)=>a.find(x=>x.s===s);
const svN=s=>(by(SERVICES,s)||{}).n||"",inN=s=>(by(IND,s)||{}).n||"";
const H=t=>{t=esc(t).replace(/\.$/,"");return t+'<span class="dot">.</span>'};
const eb=t=>`<div class="eb"><span class="brk"></span>${t}</div>`;
const CRN='<i class="c tl"></i><i class="c tr"></i><i class="c bl"></i><i class="c br"></i>';
function phSrc(label,w,h){const u=Math.min(w,h),s=u*.24,cx=w*.66,cy=h*.48,sw=Math.max(5,u*.03),fs=Math.max(12,Math.round(u*.026));
const L1=`M${cx-s} ${cy+s*.55}V${cy-s}H${cx+s*.55}`,L2=`M${cx+s} ${cy-s*.55}V${cy+s}H${cx-s*.55}`;
const svg=`<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}"><rect width="${w}" height="${h}" fill="#1F212B"/><g fill="none" stroke-linecap="square" stroke-width="${sw}"><path d="${L1}" stroke="#9AA0B8" stroke-opacity=".12"/><path d="${L2}" stroke="#9AA0B8" stroke-opacity=".12"/><path d="M${cx+s} ${cy-s*.55}V${cy+s}" stroke="#C97D4B" stroke-opacity=".8"/></g><path d="M${fs*2} ${fs*2+14}V${fs*2}H${fs*2+14}" fill="none" stroke="#858A9B" stroke-width="2"/><text x="${fs*2}" y="${h-fs*2}" font-family="IBM Plex Mono,ui-monospace,Menlo,monospace" font-size="${fs}" letter-spacing="${(fs*.12).toFixed(1)}" fill="#858A9B">${esc((label+" · "+w+" × "+h).toUpperCase())}</text></svg>`;
return "data:image/svg+xml,"+encodeURIComponent(svg)}
const ph=(label,w,h,alt,cls="")=>`<img class="${cls}" src="${phSrc(label,w,h)}" width="${w}" height="${h}" alt="${esc(alt)}" loading="lazy">`;
const IMGS={poc:{},show:{},cs:{},cover:{},header:{}};const IMG={home:s=>IMGS.show[s]||IMGS.poc[s]||"",poc:s=>IMGS.poc[s]||"",cs:s=>IMGS.cs[s]||"",cover:s=>IMGS.cover[s]||"",header:s=>IMGS.header[s]||IMGS.cover[s]||""};
const TOPICS=["Aviation","Strategy","Data","Operating model","Automation","AI"];
const locShort=l=>String(l||"").replace(/\s*\(client site\)/i,"");
const emptyInner=(t,p,btns)=>`<div class="empty"><h3>${H(t)}</h3><p class="muted">${esc(p)}</p><div class="btns">${btns||'<a class="btn" href="/contact">Talk to us</a>'}</div></div>`;
const emptySec=(t,p,btns)=>`<section style="padding:0 0 96px"><div class="wrap">${emptyInner(t,p,btns)}</div></section>`;
const im=(src,label,w,h,alt,cls="",st="",pri=0)=>src?`<img class="${cls}" src="${esc(src)}" width="${w}" height="${h}" alt="${esc(alt)}" ${pri?'loading="eager" fetchpriority="high"':'loading="lazy"'} decoding="async" data-ph="${esc(label)}" style="object-fit:cover;${st}" onerror="this.onerror=null;this.src=phSrc(this.dataset.ph,${w},${h})">`:ph(label,w,h,alt,cls);
function num(v){const m=v.match(/^([~<>#$]*)(\d[\d.,]*)(.*)$/);if(!m)return`<div class="n t">${esc(v)}</div>`;
const u=m[3],sym=(u.match(/^[%+×M]+/)||[""])[0],rest=u.slice(sym.length).trim();
return`<div class="n">${esc(m[1]+m[2])}${sym?`<span class="u">${esc(sym)}</span>`:""}${rest?`<span class="u in">${esc(rest)}</span>`:""}</div>`}
const stats=a=>`<div class="stats rv">${a.map(f=>{const[n,l]=f.split("|");return`<div class="stat">${num(n)}<div class="l">${esc(l||"")}</div></div>`}).join("")}</div>`;
const dline=(st,cur,done)=>`<div class="dline rv" style="--n:${st.length}">${st.map((s,i)=>`<div class="wp${i===cur?" cur":""}${done&&i<cur?" done":""}"><div class="wn">${esc(s[0])}</div>${s[1]?`<div class="wm">${esc(s[1])}</div>`:""}${s[2]?`<p>${esc(s[2])}</p>`:""}</div>`).join("")}</div>`;
const figOf=c=>((c.f&&c.f[0])||"|").split("|");
function field(){return`<svg viewBox="0 0 600 500" preserveAspectRatio="xMaxYMid slice" aria-hidden="true"><g fill="none" stroke-linecap="square" stroke-width="30"><path d="M170 420V110H430" stroke="#9AA0B8" stroke-opacity=".07"/><path d="M510 80V390H250" stroke="#9AA0B8" stroke-opacity=".07"/><path d="M510 80V390" stroke="#E39F72" stroke-opacity=".55"/></g><g fill="none" stroke="#9AA0B8" stroke-opacity=".08" stroke-width="1"><path d="M60 0V500M600 250H0"/></g></svg>`}
const closing=()=>`<section class="dark band closing"><div class="field">${field()}</div><div class="wrap"><div class="inner rv">${eb("Contact")}<h2>${H("Talk to us.")}</h2><p class="lead">We reply within one working day, with a named person, not a form ID.</p><div class="btns"><a class="btn gh" href="/contact">Talk to us →</a></div></div></div></section>`;
const phead=(e,t,lead,extra="",crumb="",leadClass="")=>`<section class="phead"><div class="wrap">${crumb}${e?eb(e):""}<h1${t.length>48?' style="font-size:clamp(34px,4.2vw,58px);max-width:24ch"':""}>${H(t)}</h1>${lead?`<p class="lead ${leadClass}">${lead}</p>`:""}${extra}</div></section>`;
const caseTile=c=>{const[n,l]=figOf(c);return`<a class="tile rv" href="/case-studies/${c.s}"><div class="tb"><div class="ebs">${esc(inN(c.ind))} · ${esc(svN(c.sv))}</div><div class="fig">${esc(n)}</div><div class="fl">${esc(l)}</div><h3>${esc(c.t)}</h3><p>${esc(c.su)}</p><span class="go">Read the case study →</span></div></a>`};
const caseFeat=c=>{const[n,l]=figOf(c);return`<a class="tile feat dark bf rv" href="/case-studies/${c.s}" style="border-color:transparent">${CRN}<div class="tb rsp" style="padding:48px;display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1.2fr);gap:48px;align-items:end"><div><div class="ebs" style="margin-bottom:20px">Featured · ${esc(inN(c.ind))}</div><div class="fig">${esc(n)}</div><div class="fl" style="margin-top:14px">${esc(l)}</div></div><div style="display:grid;gap:14px"><div class="ebs">${esc(svN(c.sv))}</div><h3 style="font-size:clamp(24px,2.4vw,32px);line-height:1.15">${esc(c.t)}</h3><p style="font-size:17px">${esc(c.su)}</p><span class="go">Read the case study →</span></div></div></a>`};
const pocBtns=p=>p.st==="live"?`<a class="btn sm" href="${esc(p.demo||DEMO)}" target="_blank" rel="noopener">Open live demo</a><a class="btn sm gh" href="/contact">Request a walkthrough</a>`:`<a class="btn sm" href="${esc(p.demo||DEMO)}" target="_blank" rel="noopener">Watch the walkthrough</a><a class="btn sm gh" href="/contact">Request a walkthrough</a>`;
const pocTag=p=>p.st==="live"?'<span class="tag sky">Live</span>':'<span class="tag">Video</span>';
const pocTile=p=>`<div class="tile rv"><div class="frame" style="margin:10px 10px 0">${im(IMG.poc(p.s),"POC screenshot",1200,750,p.n+" screenshot")}</div><div class="tb"><div style="display:flex;justify-content:space-between;gap:12px;align-items:center"><span class="ebs">${esc(p.stack)}</span>${pocTag(p)}</div><h3><a href="/demos/${p.s}" style="color:inherit">${esc(p.n)}</a></h3><p>${esc(p.d)}</p><div class="btns" style="margin-top:auto;padding-top:8px">${pocBtns(p)}</div></div></div>`;
const postTile=p=>`<a class="tile rv" href="/blogs/${p.s}">${im(IMG.cover(p.s),"Insight cover",1200,627,"Cover image for "+p.t,"cover")}<div class="tb"><div class="ebs">${esc(p.tp)} · ${p.rt} min read</div><h3>${esc(p.t)}</h3><div class="ebs" style="margin-top:auto;padding-top:8px">${fd(p.dt)}</div></div></a>`;
const cards=(a)=>a.map(([t,d])=>`<div class="card rv"><span class="mk"></span><h4>${esc(t)}</h4><p>${esc(d)}</p></div>`).join("");
const dirRows=a=>`<div class="dir">${a.map((x,i)=>`<a href="${x.h}" class="rv"><span class="i">${String(i+1).padStart(2,"0")}</span><h4>${esc(x.n)}</h4><p>${esc(x.l)}</p><span class="ar">→</span></a>`).join("")}</div>`;
const LOGOS={"akinon":"/assets/embedded/0ed9e210d6.png","tibco":"/assets/embedded/ffdb566823.png","nintex":"/assets/embedded/34118ac1e7.png","singlestore":"/assets/embedded/a93f36e2c5.png","bct":"/assets/embedded/4960b35b14.png","peoplestrong":"/assets/embedded/ab967fb581.png"};const LOGOC={"akinon":"/assets/embedded/8522a94cce.png","tibco":"/assets/embedded/fe8f7a67fe.png","nintex":"/assets/embedded/1559146973.png","singlestore":"/assets/embedded/ea8ac37023.png","bct":"/assets/embedded/f6d9b70813.png","peoplestrong":"/assets/embedded/d122126b26.png"};const LOGOBG={"akinon":"rgb(208,43,47)","tibco":"rgb(29,92,249)","nintex":"rgb(33,53,107)","singlestore":"rgb(25,25,25)","peoplestrong":"rgb(23,1,200)"};const LOGOH={"akinon":34,"tibco":30,"nintex":32,"singlestore":30,"bct":46,"peoplestrong":28};
const plogo=(s,sc=1)=>{const p=by(PLAT,s);return`<img class="plogo" src="${LOGOS[s]}" alt="${esc(p.n)}" style="height:${Math.round(LOGOH[s]*sc)}px">`};
const OEM={akinon:"https://akinon.com",singlestore:"https://www.singlestore.com",tibco:"https://www.tibco.com",nintex:"https://www.nintex.com",bct:"https://www.bahwancybertek.com",peoplestrong:"https://www.peoplestrong.com"};const pmark=s=>{const p=by(PLAT,s);return`<a class="pmark" href="${OEM[s]}" target="_blank" rel="noopener" aria-label="${esc(p.n)}" style="--bg:${LOGOBG[s]||"#fff"}"><span class="pl-w">${plogo(s)}<img class="plogo pl-c" src="${LOGOC[s]}" alt="" aria-hidden="true" style="height:${LOGOH[s]}px"></span></a>`};
const marks=a=>`<div class="marks rv">${a.map(s=>{const p=by(PLAT,s);return pmark(s)}).join("")}</div>`;
const sec=(inner,cls="")=>`<section class="sec ${cls}"><div class="wrap">${inner}</div></section>`;
const hd=(e,t,more)=>`<div class="hd rv"><div>${e?eb(e):""}<h2>${H(t)}</h2></div>${more||""}</div>`;
const chipRow=(g,label,opts,counts)=>`<div class="frow"><span class="fl">${label}</span><div class="chips">${opts.map((o,i)=>`<button type="button" class="chip" data-chip="${g}" data-v="${esc(o[0])}" aria-pressed="${i===0}">${esc(o[1])}${counts?`<span class="ct">${counts[i]}</span>`:""}</button>`).join("")}</div></div>`;
const chipVal=g=>{const b=$(`[data-chip="${g}"][aria-pressed="true"]`);return b&&b.dataset?b.dataset.v:""};
const HOME_STATS=["$2M+|Saved for clients","12 wks|Average delivery","15%|Annual growth","95%|Positive ratings"];
const ENG=[["Discover","1–2 weeks","Roadmaps, audit, technology recommendations."],["Design","2–3 weeks","User flows, architecture, specifications."],["Build","6–10 weeks","Build, integrate, test."],["Go live","1–2 weeks","Go live, train, improve."]];
const P2P=[["Proof of concept","2–4 wks","Working software on synthetic data, built by our engineers."],["Pilot in your estate","4–8 wks","Your data, your users, your security controls."],["Production","4–8 wks","Hardened, integrated and handed to a run team."]];
const HIRE=[["Apply","","Send your CV through the form on the role page."],["Screen","5 days","A reply within five working days, whichever way it goes."],["Interview","2 rounds","Two conversations: one technical, one with the delivery lead you would work with."],["Offer","1 week","A written offer within a week of the last interview, with the salary band you saw on this page."]];

/* estate map */
const NODES={pss:["PSS",0,0],erp:["ERP",0,1],crm:["CRM",0,3],hr:["HR & PAYROLL",0,4],api:["API LAYER",1,0],cin:["CINERGIE",1,2],dw:["DATA WAREHOUSE",1,3],rpa:["RPA",1,4],rm:["REVENUE MANAGEMENT",2,0],cargo:["CARGO OPERATIONS",2,1],pbi:["POWER BI",2,3],aud:["AUDIT REPORTING",2,4]};
const LINKS={L1:[[116,18],[200,18]],L2:[[316,18],[400,18]],L3:[[316,26],[358,26],[358,82],[400,82]],L4:[[116,76],[150,76],[150,204],[200,204]],L5:[[116,214],[200,214]],L6:[[316,210],[400,210]],L7:[[116,88],[136,88],[136,268],[200,268]],L8:[[116,280],[200,280]],L9:[[316,274],[400,274]],L10:[[258,128],[258,36]],L11:[[258,164],[258,192]],L12:[[316,150],[340,150],[340,262],[316,262]]};
const ROUTES=[{n:["pss","api","rm"],l:["L1","L2"]},{n:["pss","api","cargo"],l:["L1","L3"]},{n:["erp","dw","pbi"],l:["L4","L6"]},{n:["crm","dw","pbi"],l:["L5","L6"]},{n:["erp","rpa","aud"],l:["L7","L9"]},{n:["hr","rpa","aud"],l:["L8","L9"]},{n:["cin","api"],l:["L10"]},{n:["cin","dw"],l:["L11"]},{n:["cin","rpa"],l:["L12"]}];
function estateSVG(){let s='<svg viewBox="-8 -8 532 308" role="img" aria-label="Estate map: systems Cinergie connects, from PSS and ERP through the API layer, data warehouse and RPA to revenue management, cargo, Power BI and audit reporting">';
for(const[id,p]of Object.entries(LINKS)){s+=`<polyline class="lk" data-l="${id}" points="${p.map(q=>q.join(",")).join(" ")}"/>`;p.slice(1,-1).forEach(q=>s+=`<rect class="bd" data-l="${id}" x="${q[0]-2.5}" y="${q[1]-2.5}" width="5" height="5" transform="rotate(45 ${q[0]} ${q[1]})"/>`)}
for(const[id,[lb,c,r]]of Object.entries(NODES)){const x=c*200,y=r*64,cin=id==="cin";const two=lb.length>15?lb.split(" "):[lb];
s+=`<g class="node" data-n="${id}" tabindex="0"><rect class="tile-r" x="${x}" y="${y}" width="116" height="36"${cin?' style="stroke:#fff"':""}/>${cin?`<path d="M${x+4} ${y+12}V${y+4}H${x+12}" fill="none" stroke="#E39F72" stroke-width="1.5"/>`:""}`;
two.forEach((t,i)=>s+=`<text class="tile-t" x="${x+10}" y="${y+(two.length>1?15+i*12:22)}"${cin?' style="fill:#fff"':""}>${esc(t)}</text>`);s+="</g>"}
return s+'<rect id="trav" x="-1.5" y="-1.5" width="3" height="3" fill="#E39F72" transform="translate(-99 -99) rotate(45)" opacity="0"/></svg>'}
let GEN=0;const bumpGen=()=>++GEN;
function initEstate(){const box=$("#estate");if(!box)return;const g=GEN;let pinned=null,timers=[];
const clear=()=>{timers.forEach(clearTimeout);timers=[];box.classList.remove("act","cin");$$(".on",box).forEach(e=>{e.classList.remove("on");e.style.transitionDelay=""})};
const hl=(n,instant)=>{clear();box.classList.add("act");if(n==="cin"){if(!RM)box.classList.add("cin");$(`[data-n="cin"]`,box).classList.add("on");const E=[];ROUTES.forEach(r=>r.l.forEach((l,j)=>E.push([r.n[j],r.n[j+1],l])));const seen=new Set(["cin"]);let fr=["cin"],d=0;while(fr.length){const nx=[];E.forEach(([p,q,l])=>{const o=fr.includes(p)?q:fr.includes(q)?p:null;if(!o||(seen.has(o)&&!nx.includes(o)))return;const dl=instant?0:d*160;$$(`[data-l="${l}"]`,box).forEach(e=>{e.style.transitionDelay=dl+"ms";e.classList.add("on")});const nd=$(`[data-n="${o}"]`,box);if(instant)nd.classList.add("on");else timers.push(setTimeout(()=>nd.classList.add("on"),dl+160));if(!seen.has(o)){seen.add(o);nx.push(o)}});fr=nx;d++}return}const rs=n==="cin"?ROUTES:ROUTES.filter(r=>r.n.includes(n));
$(`[data-n="${n}"]`,box).classList.add("on");
rs.forEach(r=>{const idx=n==="cin"?0:r.n.indexOf(n);r.l.forEach((l,j)=>{const d=instant?0:(j>=idx?j-idx:idx-1-j)*120;const tgt=j>=idx?r.n[j+1]:r.n[j];
$$(`[data-l="${l}"]`,box).forEach(e=>{e.style.transitionDelay=d+"ms";e.classList.add("on")});
const nd=$(`[data-n="${tgt}"]`,box);if(instant)nd.classList.add("on");else timers.push(setTimeout(()=>nd.classList.add("on"),d+120))});
})};
$$(".node",box).forEach(nd=>{const n=nd.dataset.n;
nd.addEventListener("mouseenter",()=>{if(!pinned)hl(n)});nd.addEventListener("focus",()=>hl(n));
nd.addEventListener("mouseleave",()=>{pinned?hl(pinned,true):clear()});nd.addEventListener("blur",()=>{pinned?hl(pinned,true):clear()});
nd.addEventListener("click",e=>{e.stopPropagation();pinned=pinned===n?null:n;pinned?hl(pinned):clear()})});
document.addEventListener("click",function un(){if(g!==GEN)return document.removeEventListener("click",un);if(pinned){pinned=null;clear()}});
if(RM){hl("cin",true);return}
const tr=$("#trav",box);
const run=()=>{if(g!==GEN||!document.body.contains(box))return;const r=ROUTES[Math.floor(Math.random()*ROUTES.length)];
const pts=[];r.l.forEach(l=>LINKS[l].forEach((p,i)=>{if(!pts.length||i>0)pts.push(p)}));
const seg=[];let tot=0;for(let i=1;i<pts.length;i++){const d=Math.hypot(pts[i][0]-pts[i-1][0],pts[i][1]-pts[i-1][1]);seg.push(d);tot+=d}
const t0=performance.now();tr.setAttribute("opacity","1");
const step=t=>{if(g!==GEN)return;let k=Math.min(1,(t-t0)/1600),dist=k*tot,i=0;while(i<seg.length-1&&dist>seg[i]){dist-=seg[i];i++}
const a=pts[i],b=pts[i+1],f=seg[i]?Math.min(1,dist/seg[i]):0;tr.setAttribute("transform",`translate(${a[0]+(b[0]-a[0])*f} ${a[1]+(b[1]-a[1])*f}) rotate(45)`);
if(k<1)requestAnimationFrame(step);else tr.setAttribute("opacity","0")};requestAnimationFrame(step)};
const iv=setInterval(()=>{if(g!==GEN)return clearInterval(iv);run()},3000);setTimeout(run,800)}
const ticks=()=>{let s="";for(let i=0;i<=40;i++){const lg=i%5===0;s+=`<span class="tk${lg?" lg":""}" style="top:${i*2.5}%;width:${lg?16:8}px"></span>`;if(lg)s+=`<span class="tl" style="top:${i*2.5}%">FL${String(400-i*10).padStart(3,"0")}</span>`}return s};

/* poc showcase */
const pocShowItems=()=>POCS.filter(p=>p.feat).slice(0,3);
function pocShow(items){return`<div class="ps rv" id="ps"><div class="ps-tabs" role="tablist" aria-label="Proofs of concept">${items.map((p,i)=>`<button type="button" role="tab" id="pst${i}" aria-controls="psp${i}" aria-selected="${!i}" class="${i?"":"on"}" data-ps="${i}"><span class="ps-n"><i></i><span class="ps-nt">${esc(p.n)}</span></span><span class="ps-c">${esc((p.eb||"").split(" · ")[1]||p.cat)}</span></button>`).join("")}</div>
${items.map((p,i)=>{const head=p.hd||p.d;return`<div class="ps-p" role="tabpanel" id="psp${i}" aria-labelledby="pst${i}"${i?" hidden":""}><div class="ps-img">${im(IMG.home(p.s),"POC screenshot",1200,675,p.n+" screenshot")}<span class="tag sky ps-live">${p.st==="live"?"Live":"Video"}</span><div class="ps-cap"><b>${esc(p.n)}</b><span>${esc(p.stack)}</span></div></div>
<div class="ps-body"><div class="ebs ps-eb"><span class="brk"></span>${esc(p.eb||p.cat)}</div><h3 aria-label="${esc(head)}">${head.split(" ").map((w,k)=>`<span class="w" aria-hidden="true" style="--i:${k}">${esc(w)}</span>`).join(" ")}</h3><p class="ps-d">${esc(p.d)}</p>${p.hl.length?`<div class="ps-st">${p.hl.map(f=>{const[n,l]=f.split("|");return`<div>${num(n)}<div class="l">${esc(l)}</div></div>`}).join("")}</div>`:""}
<div class="ps-a"><a class="btn" href="${esc(p.demo||DEMO)}" target="_blank" rel="noopener">${p.st==="live"?"Open live demo →":"Watch the walkthrough →"}</a><a class="ps-l" href="/demos/${p.s}">See what it proves</a>${p.c?`<a class="ps-l" href="/case-studies/${esc(p.c)}">Read the case study</a>`:""}</div></div></div>`}).join("")}</div>`}
function initPocShow(){const ps=$("#ps");if(!ps)return;const g=GEN,tabs=$$("[data-ps]",ps);let cur=0;
const count=p=>{if(RM)return;$$(".ps-st .n",p).forEach(n=>{const t=n.firstChild;if(!t||t.nodeType!==3)return;const m=t.textContent.match(/^([~<>#$]*)(\d+)$/);if(!m)return;const to=+m[2],t0=performance.now();
const st=k=>{if(g!==GEN)return;const f=Math.min(1,(k-t0)/900),v=Math.round(to*(1-Math.pow(1-f,3)));t.textContent=m[1]+v;if(f<1)requestAnimationFrame(st)};t.textContent=m[1]+"0";requestAnimationFrame(st)})};
const sel=(i,f)=>{cur=i;tabs.forEach((b,j)=>{const on=i===j;b.classList.toggle("on",on);b.setAttribute("aria-selected",on);b.tabIndex=on?0:-1;const p=$("#psp"+j);p.hidden=!on;p.classList.remove("enter");if(on&&!RM){void p.offsetWidth;p.classList.add("enter")}});if(f)tabs[i].focus();count($("#psp"+i))};
tabs.forEach((b,i)=>{b.tabIndex=i?-1:0;b.addEventListener("click",()=>sel(i));b.addEventListener("keydown",e=>{if(e.key==="ArrowRight"||e.key==="ArrowLeft"){e.preventDefault();sel((i+(e.key==="ArrowRight"?1:tabs.length-1))%tabs.length,1)}});
b.addEventListener("animationend",e=>{if(e.animationName==="psbar"&&g===GEN&&b.classList.contains("on"))sel((cur+1)%tabs.length)})});
if(RM)return;const pause=v=>ps.classList.toggle("paused",v);let hov=false,vis=false;const upd=()=>pause(hov||!vis);
ps.addEventListener("mouseenter",()=>{hov=true;upd()});ps.addEventListener("mouseleave",()=>{hov=false;upd()});
ps.addEventListener("focusin",()=>{hov=true;upd()});ps.addEventListener("focusout",()=>{hov=false;upd()});
if("IntersectionObserver"in window){const io=new IntersectionObserver(es=>{if(g!==GEN)return io.disconnect();vis=es[0].isIntersecting;if(vis&&!ps.dataset.seen){ps.dataset.seen=1;sel(0)}upd()},{threshold:.35});io.observe(ps)}else{vis=true}}
/* pages */
function home(){const[rev,op,ag]=CASES,showPocs=pocShowItems();
const sec2=(c,n,l)=>`<a class="tile rv" href="/case-studies/${c.s}"><div class="tb"><div class="ebs">${esc(inN(c.ind))}</div><div class="fig">${esc(n)}</div><div class="fl">${esc(l)}</div><h3>${esc(c.t)}</h3><span class="go">Read the case study →</span></div></a>`;
return{t:"Cinergie Digital · One partner from strategy to steady state",tr:1,init:()=>{initEstate();initPocShow()},h:`
<section class="dark hero"><div class="wrap"><div class="hgrid"><div>${eb("Enterprise IT services · Dubai")}<h1>${H("One partner from strategy to steady state.")}</h1><p class="lead">We build, modernise and run enterprise software through data-led advisory, modern engineering and managed services, with the outcome measured and signed off. Proven in aviation, now across banking, logistics, healthcare and retail.</p><div class="btns"><a class="btn wh" href="/contact">Talk to us</a><a class="btn gh" href="/case-studies">See the proof</a></div></div>
<div class="estate" id="estate">${estateSVG()}<div class="cap mono">Hover a system to see what it depends on</div></div></div><div class="hstats">${stats(HOME_STATS)}</div></div></section>
${sec(hd("What we do","Advise, build, run.",'<a class="more" href="/services">All services →</a>')+`<div class="g5 sqg">${SERVICES.map(s=>`<a class="card rv" href="/services/${s.s}"><span class="mk"></span><h4>${esc(s.n)}</h4><p>${esc(s.l)}</p></a>`).join("")}</div>`)}
${rev?`<section class="dark band"><div class="wrap">${hd("Proof","Value delivered.",'<a class="more" href="/case-studies">All case studies →</a>')}
<div style="display:grid;grid-template-columns:${op?"minmax(0,1.35fr) minmax(0,1fr)":"minmax(0,1fr)"};gap:24px" class="rsp"><a class="tile feat bf rv" href="/case-studies/${rev.s}">${CRN}<div class="tb" style="padding:44px"><div class="ebs">${esc(inN(rev.ind))} · ${esc(svN(rev.sv))}</div><div class="fig" style="margin-top:28px">${esc(figOf(rev)[0])}</div><div class="fl">${esc(figOf(rev)[1])}</div><h3 style="font-size:28px;margin-top:20px">${esc(rev.t)}</h3><p style="font-size:17px">${esc(rev.su)}</p><span class="go">Read the case study →</span></div></a>
<div style="display:grid;gap:24px">${[op,ag].filter(Boolean).map(c=>sec2(c,...figOf(c))).join("")}</div></div></div></section>`:""}
${showPocs.length?sec(hd("Proofs of concept","Working software, not slideware.",'<a class="more" href="/demos">All proofs of concept →</a>')+`<p class="lead rv" style="margin:-24px 0 48px">Built by our engineers to show how it would run in your estate. Open them and click around.</p>${pocShow(showPocs)}`,"pocsec"):""}
${sec(hd("Industries","Where the proof comes from.")+dirRows(IND.map(i=>({h:"/industries/"+i.s,n:i.n,l:i.l}))),"soft")}
${sec(hd("Platform partners","Platforms we implement and run.")+marks(["akinon","tibco","nintex","singlestore","bct","peoplestrong"]))}
${POSTS.length?sec(hd("Insights","What we're learning on live programmes.",'<a class="more" href="/blogs">All insights →</a>')+`<div class="g3">${POSTS.slice(0,3).map(postTile).join("")}</div>`):""}
<section class="soft" style="padding:56px 0;border-top:1px solid var(--line)"><div class="wrap strip rv">${STATS.roles?`<h3>Hiring in Dubai: ${STATS.roles} open role${STATS.roles===1?"":"s"}<span class="dot">.</span></h3><a class="btn gh" href="/careers">View roles</a>`:`<h3>Always glad to meet good engineers<span class="dot">.</span></h3><a class="btn gh" href="/careers">Careers</a>`}</div></section>
${closing()}`}}
function services(){const grp=g=>SERVICES.filter(s=>s.g===g);let i=0;
const block=(g,lab)=>`<div style="margin-top:48px"><div class="ebs rv" style="margin-bottom:16px">${lab}</div><div class="dir">${grp(g).map(s=>`<a class="rv" href="/services/${s.s}"><span class="i">${String(++i).padStart(2,"0")}</span><h4>${esc(s.n)}</h4><p>${esc(s.l)}</p><span class="ar">→</span></a>`).join("")}</div></div>`;
return{t:"Services · Cinergie Digital",h:phead("What we do","Advise, build, run.","Ten services, grouped by where they sit in the life of a system. Most engagements use more than one, under one accountable lead.")+
`<section style="padding:0 0 96px"><div class="wrap">${block("Advise","Advise")}${block("Build","Build")}${block("Run","Run")}</div></section>`+
sec(hd("Engagement model","How an engagement runs.")+dline(ENG,0),"soft")+
(CASES.length?sec(hd("Proof","Outcomes, with the numbers.",'<a class="more" href="/case-studies">All case studies →</a>')+`<div class="g3">${CASES.slice(0,3).map(caseTile).join("")}</div>`):"")+closing()}}
function service(sl){const s=by(SERVICES,sl);if(!s)return;const cs=CASES.filter(c=>c.sv===s.s).slice(0,3);
return{t:s.n+" · Cinergie Digital",h:phead(s.g,s.n,esc(s.l),`<div class="btns"><a class="btn" href="/contact">Talk to us</a><a class="btn gh" href="/services">All services</a></div>`,'<a class="crumb" href="/services">← All services</a>')+
sec(hd("","What you get.")+`<div class="g3">${cards(s.d)}</div>`)+
sec(hd("","How it runs.")+dline(s.w,0),"soft")+
(cs.length?sec(hd("Proof","Where we have done this.",'<a class="more" href="/case-studies">All case studies →</a>')+`<div class="g3">${cs.map(caseTile).join("")}</div>`):"")+
(s.p.length?sec(hd("Platforms","Platforms we use for this.")+`<div class="marks rv" style="grid-template-columns:repeat(${Math.max(3,s.p.length)},minmax(0,1fr))">${s.p.map(x=>pmark(x)).join("")}</div>`,"soft"):"")+
sec(`<div class="split"><div>${hd("Questions","What buyers ask us.")}</div><div class="acc rv">${[...s.q,...SHARED_FAQ].map(([q,a])=>`<details><summary>${esc(q)}<span class="cv">›</span></summary><div class="ans">${esc(a)}</div></details>`).join("")}</div></div>`)+closing()}}
function industries(){return{t:"Industries · Cinergie Digital",h:phead("Industries","Where the proof comes from.","Aviation is the reference case. The same delivery discipline now runs in banking, logistics, healthcare and retail.")+
`<section style="padding:0 0 96px"><div class="wrap">${dirRows(IND.map(i=>({h:"/industries/"+i.s,n:i.n,l:i.l})))}</div></section>`+closing()}}
function industry(sl){const i=by(IND,sl);if(!i)return;const cs=CASES.filter(c=>c.ind===i.s),pcs=POCS.filter(p=>p.ind===i.s);
return{t:i.n+" · Cinergie Digital",h:phead("Industries",i.n,esc(i.lead),"",'<a class="crumb" href="/industries">← All industries</a>')+
`<section style="padding:0 0 88px"><div class="wrap" style="border-top:1px solid var(--line);padding-top:48px">${stats(i.st)}</div></section>`+
sec(hd("","What we solve.")+`<div class="g2">${cards(i.so)}</div>`,"soft")+
sec(hd("Services","Services for this industry.",'<a class="more" href="/services">All services →</a>')+dirRows(i.sv.map(s=>{const x=by(SERVICES,s);return{h:"/services/"+s,n:x.n,l:x.l}})))+
(cs.length?sec(hd("Proof","Case studies.")+`<div style="display:grid;gap:24px">${caseFeat(cs[0])}${cs.length>1?`<div class="g3">${cs.slice(1).map(caseTile).join("")}</div>`:""}</div>`,"soft"):"")+
(pcs.length?sec(hd("Proofs of concept","Working software to click through.")+`<div class="g3">${pcs.map(pocTile).join("")}</div>`):"")+closing()}}

function platforms(){return{t:"Platforms · Cinergie Digital",h:phead("Platforms","Platforms we implement and run.","Six technology partners. We implement them, connect them to the rest of your estate and run them under a service level.")+
`<section style="padding:0 0 96px"><div class="wrap"><div class="g3">${PLAT.map(p=>`<a class="card rv" href="${OEM[p.s]}" target="_blank" rel="noopener"><span class="mk"></span><div style="height:56px;display:flex;align-items:center">${plogo(p.s,1.15)}</div><p>${esc(p.t)}</p><span class="go">${p.n} website ↗</span></a>`).join("")}</div></div></section>`+closing()}}

function platform(sl){const p=by(PLAT,sl);if(!p)return;const cs=CASES.filter(c=>c.pk.includes(p.s));
return{t:p.n+" · Cinergie Digital",h:phead("Platform partner",p.n+", delivered by Cinergie.",esc(p.t),"",'<a class="crumb" href="/products">← All platforms</a>')+
sec(`<div class="split"><div class="rv"><h3 style="margin-bottom:24px">What it is<span class="dot">.</span></h3><ul class="sq">${p.b.map(x=>`<li>${esc(x)}</li>`).join("")}</ul></div><div class="box rv"><div class="ebs">At a glance</div><dl>${p.gl.map(([a,b])=>`<dt>${a}</dt><dd>${b}</dd>`).join("")}</dl></div></div>`)+
sec(hd("","What we do with it.")+`<div class="g3">${cards([["Implement",p.w[0]],["Integrate",p.w[1]],["Run",p.w[2]]])}</div>`,"soft")+
(cs.length?sec(hd("Proof","Case studies that used it.")+`<div class="g3">${cs.map(caseTile).join("")}</div>`):"")+closing()}}

function caseIndex(){if(!CASES.length)return{t:"Case studies · Cinergie Digital",h:phead("Proof","Outcomes, with the numbers.")+emptySec("Case studies are on the way","We are writing up recent programmes, with the numbers. New case studies will appear here as soon as they are published. In the meantime, talk to us about the outcome you need to prove.")+closing()};const inds=[["","All"],...IND.map(i=>[i.s,i.n])],svs=[["","All"],...SERVICES.filter(s=>CASES.some(c=>c.sv===s.s)).map(s=>[s.s,s.n])];
return{t:"Case studies · Cinergie Digital",h:phead("Proof","Outcomes, with the numbers.")+`<section style="padding:0 0 96px"><div class="wrap"><div class="fbar">${chipRow("ind","Industry",inds)}${chipRow("sv","Service",svs)}</div><div class="count" id="cnt" style="margin-bottom:24px"></div><div id="res"></div></div></section>`+closing(),
init(){const f=()=>{const a=chipVal("ind"),b=chipVal("sv");const r=CASES.filter(c=>(!a||c.ind===a)&&(!b||c.sv===b));$("#cnt").textContent=`Showing ${r.length} of ${CASES.length} case studies`;
$("#res").innerHTML=r.length?`<div style="display:grid;gap:24px">${caseFeat(r[0])}${r.length>1?`<div class="g3">${r.slice(1).map(caseTile).join("")}</div>`:""}</div>`:`<div class="empty"><h3>No case studies match those filters<span class="dot">.</span></h3><p class="muted">Try another industry or service, or ask us about work we have not written up yet.</p><div class="btns"><button class="btn gh sm" type="button" data-act="clear">Clear filters</button><a class="btn sm" href="/contact">Talk to us</a></div></div>`;reveal()};globalThis.__f=f;f()}}}

function caseStudy(sl){
   const c=by(CASES,sl);
   if(!c)return;
   const secs=["Context","Challenge","What we did","Outcome","What is next"];
   const rel=(c.relSlugs||[]).map(s=>by(CASES,s)).filter(Boolean),poc=by(POCS,c.pocSlug);
   const sh_=c.secsH||[],body=c.html;
 
   return{
     t:c.t+" · Cinergie Digital",
     h:phead(
       `${esc(inN(c.ind))} · ${esc(svN(c.sv))}${c.dt?" · "+esc(c.dt.slice(0,4)):""}`,
       c.t,
       "",
       `<div class="meta"><span>Client <b>${esc(c.cl)}</b></span><span>Timeline <b>${esc(c.tl)}</b></span></div>`,
       '<a class="crumb" href="/case-studies">← All case studies</a>'
     )+
     (IMG.cs(c.s)?`<section style="padding:0 0 40px"><div class="wrap"><figure style="margin:0" class="rv">${im(IMG.cs(c.s), "Case study cover", 1600, 700, "Case study image for "+c.t, "", "width:100%;height:auto;aspect-ratio:1600/700;display:block", 1)}</figure></div></section>`:"")+
     `<section style="padding:0 0 80px"><div class="wrap" style="border-top:1px solid var(--line);padding-top:48px">${stats(c.f)}</div></section>`+
     `<section style="padding:0 0 96px"><div class="wrap"><div class="art"><article class="prose">${body}</article><aside class="aside"><div class="box bf">${CRN}<div class="ebs">At a glance</div><dl><dt>Client</dt><dd>${esc(c.cl)}</dd><dt>Industry</dt><dd><a href="/industries/${c.ind}">${esc(inN(c.ind))}</a></dd><dt>Service</dt><dd><a href="/services/${c.sv}">${esc(svN(c.sv))}</a></dd><dt>Platform</dt><dd>${esc(c.pl)}</dd><dt>Timeline</dt><dd>${esc(c.tl)}</dd><dt>Team</dt><dd>${esc(c.tm)}</dd></dl></div>${sh_.length?`<div class="box"><div class="ebs">Contents</div><div class="toc">${sh_.map((h,i)=>`<button type="button" data-to="s${i}">${esc(h)}</button>`).join("")}</div></div>`:""}</aside></div></div></section>`+
     (rel.length||poc?sec(hd("Related","More proof.")+`<div class="g3">${rel.map(caseTile).join("")}${poc?pocTile(poc):""}</div>`,"soft"):"")+closing()
   }
 }
function pocIndex(){if(!POCS.length)return{t:"Proofs of concept · Cinergie Digital",h:phead("Proof","Working software, not slideware.")+emptySec("Proofs of concept are on the way","Our engineers are preparing working demos you can open and click through. They will appear here as soon as they are ready. If you would like a walkthrough sooner, ask us.",'<a class="btn" href="/contact">Request a walkthrough</a>')+closing()};return{t:"Proofs of concept · Cinergie Digital",h:phead("Proof","Working software, not slideware.",`Built by our engineers to show how it would run in your estate. Open them and click around. ${POCS.filter(p=>p.st==="live").length} live, ${POCS.filter(p=>p.st==="video").length} walkthroughs.`).replace('class="phead"','class="phead compact"')+
`<section style="padding:0 0 96px"><div class="wrap"><div class="fbar" style="display:flex;flex-wrap:wrap;gap:14px 48px;align-items:center;margin-bottom:20px">${chipRow("cat","Type",[["","All"],...[...new Set(POCS.map(p=>p.cat))].map(c=>[c,c])])}${chipRow("st","Format",[["","All"],["live","Live"],["video","Video"]])}</div><div class="count" id="cnt" style="margin-bottom:12px"></div><div id="res"></div></div></section>`+
sec(hd("","From proof to production.")+dline(P2P,0),"soft")+closing(),
init(){const f=()=>{const a=chipVal("cat"),b=chipVal("st");const r=POCS.filter(p=>(!a||p.cat===a)&&(!b||p.st===b));$("#cnt").textContent=`Showing ${r.length} of ${POCS.length} proofs of concept`;
$("#res").innerHTML=r.length?`<div class="g3 pocg">${r.map(pocTile).join("")}</div>`:`<div class="empty"><h3>Nothing matches those filters<span class="dot">.</span></h3><div class="btns"><button class="btn gh sm" type="button" data-act="clear">Clear filters</button><a class="btn sm" href="/contact">Request a walkthrough</a></div></div>`;reveal()};globalThis.__f=f;f()}}}
function poc(sl){const p=by(POCS,sl);if(!p)return;const c=by(CASES,p.c);
return{t:p.n+" · Cinergie Digital",h:phead(`Proof of concept · ${p.cat}`,p.n,esc(p.d),`<div class="meta"><span>Stack <b>${esc(p.stack)}</b></span><span>Status <b>${p.st==="live"?"Live":"Video walkthrough"}</b></span></div><div class="btns">${pocBtns(p).replace(/ sm/g,"")}</div>`,'<a class="crumb" href="/demos">← All proofs of concept</a>')+
(()=>{const shots=[IMG.poc(p.s),...(p.scr||[])].filter(Boolean);return shots.length?`<section style="padding:0 0 96px"><div class="wrap"><div class="g3" style="grid-template-columns:repeat(${Math.min(shots.length,3)},minmax(0,1fr))">${shots.map((src,i)=>`<figure class="rv" style="margin:0"><div class="frame">${im(src,p.n+" · screen "+(i+1),1200,750,p.n+": screen "+(i+1))}</div><figcaption class="cap">Screen ${i+1}${i?"":" · Main screen"}</figcaption></figure>`).join("")}</div></div></section>`:""})()+
sec(`<div class="art rsp" style="grid-template-columns:minmax(0,1fr) minmax(0,1fr) 340px;gap:48px"><div class="rv"><h3 style="margin-bottom:24px">What it proves<span class="dot">.</span></h3><ul class="sq">${p.p.map(x=>`<li>${esc(x)}</li>`).join("")}</ul></div><div class="rv"><h3 style="margin-bottom:24px">What it deliberately leaves out<span class="dot">.</span></h3><ul class="sq">${p.x.map(x=>`<li>${esc(x)}</li>`).join("")}</ul></div><div class="box rv"><div class="ebs">At a glance</div><dl><dt>Stack</dt><dd>${esc(p.stack)}</dd><dt>Status</dt><dd>${p.st==="live"?"Live":"Video walkthrough"}</dd><dt>Data</dt><dd>Synthetic</dd><dt>Access</dt><dd>Open</dd></dl></div></div>`,"soft")+
sec(hd("","From proof to production.")+dline(P2P,0))+
(c?sec(hd("Related","The case study behind it.")+`<div class="g3">${caseTile(c)}</div>`,"soft"):"")+closing()}}
function insights(){if(!POSTS.length)return{t:"Insights · Cinergie Digital",h:phead("Insights","What we're learning on live programmes.")+emptySec("No insights published yet","We write up what we learn on live programmes: data, automation, AI and how teams run. New articles will appear here as soon as they are published.")+closing()};const tps=[...TOPICS.filter(t=>POSTS.some(p=>p.tp===t)),...new Set(POSTS.map(p=>p.tp).filter(t=>!TOPICS.includes(t)))];
return{t:"Insights · Cinergie Digital",h:phead("Insights","What we're learning on live programmes.")+`<section style="padding:0 0 96px"><div class="wrap"><div class="fbar">${chipRow("tp","Topic",[["","All"],...tps.map(t=>[t,t])])}</div><div id="res"></div></div></section>`+closing(),
init(){const f=()=>{const a=chipVal("tp");const r=POSTS.filter(p=>!a||p.tp===a);const p=r[0];if(!p){$("#res").innerHTML="";return}
$("#res").innerHTML=`<a class="tile rv" href="/blogs/${p.s}" class="rsp" style="display:grid;grid-template-columns:minmax(0,1.2fr) minmax(0,1fr);margin-bottom:24px" id="featpost">${im(IMG.cover(p.s),"Insight cover",1200,627,"Cover image for "+p.t,"cover")}<div class="tb" style="padding:40px;justify-content:center"><div class="ebs">Latest · ${esc(p.tp)} · ${p.rt} min read</div><h3 style="font-size:clamp(24px,2.4vw,32px);line-height:1.15">${esc(p.t)}</h3><p>${esc(decodeEntities(p.sf))}</p><div class="ebs">${fd(p.dt)}</div></div></a>${r.length>1?`<div class="g3">${r.slice(1).map(postTile).join("")}</div>`:""}`;reveal()};globalThis.__f=f;f()}}}
function post(sl){const p=by(POSTS,sl);if(!p)return;const rel=(p.relSlugs||[]).map(s=>by(POSTS,s)).filter(Boolean);
  return{t:p.t+" · Cinergie Digital",h:phead(`${esc(p.tp)} · ${p.rt} min read`,p.t,"",`<div class="meta"><span>Published <b>${fd(p.dt)}</b></span><span>${esc(p.author||"Cinergie Digital")}</span></div>`,'<a class="crumb" href="/blogs">←All insights</a>','blog-subtitle')+
(IMG.header(p.s)?`<section style="padding:0 0 40px"><div class="wrap"><figure style="margin:0" class="rv">${im(IMG.header(p.s),"Insight cover",1600,700,p.alt||"Header image for "+p.t,"","width:100%;height:auto;aspect-ratio:1600/700;display:block",1)}<figcaption class="cap">${esc(p.tp)} · ${fd(p.dt)}</figcaption></figure></div></section>`:"")+
`<section style="padding:48px 0 96px"><div class="wrap"><div class="art"><article class="prose">${p.html||p.x.map(([h,t],i)=>`<h2 id="s${i}">${H(h)}</h2><p>${esc(t)}</p>`).join("")}</article><aside class="aside">${p.x.length?`<div class="box"><div class="ebs">Contents</div><div class="toc">${p.x.map(([h],i)=>`<button type="button" data-to="s${i}">${esc(h)}</button>`).join("")}</div></div>`:""}<div class="box"><div class="ebs" style="margin-bottom:12px">Share this article</div><button class="btn gh sm full" type="button" data-act="share">Copy link</button></div></aside></div></div></section>`+
(rel.length?sec(hd("Related","More from live programmes.")+`<div class="g3">${rel.map(postTile).join("")}</div>`,"soft"):"")+closing()}}
const FNS=["Project management","Engineering","Data & database","Business analysis","QA","Support"];
const roleRow=r=>`<tr class="rl" data-href="/careers/${r.s}"><td class="t"><a href="/careers/${r.s}">${esc(r.t)}</a></td><td>${esc(r.fn)}</td><td>${esc(locShort(r.loc))}</td><td>${esc(r.type)}</td><td class="m">${esc(r.sal)}</td><td class="ap"><a href="/careers/${r.s}">Apply →</a></td></tr>`;
const roleCard=r=>`<a class="card" href="/careers/${r.s}" style="padding:22px"><div class="ebs">${esc(r.fn)} · ${esc(locShort(r.loc))}</div><h4>${esc(r.t)}</h4><div class="ebs">${esc(r.type)} · ${esc(r.sal)}</div><span class="go">Apply →</span></a>`;
function careers(){const none=!ROLES.length,fns=[...FNS,...new Set(ROLES.map(r=>r.fn).filter(f=>!FNS.includes(f)))],cnt=[ROLES.length,...fns.map(f=>ROLES.filter(r=>r.fn===f).length)];
return{t:"Careers · Cinergie Digital",h:phead("Careers","Open roles.")+
`<section style="padding:0 0 96px"><div class="wrap">${none?emptyInner("No open roles right now","We are not advertising any roles at the moment. We still read every CV: send yours with a note on what you do, and we will contact you before the next role is posted.",'<a class="btn" href="/careers/general">Send your CV</a>'):`<div class="fbar">${chipRow("fn","Function",[["","All"],...fns.map(f=>[f,f])],cnt)}</div><div class="count" id="cnt" style="margin-bottom:24px"></div><div id="res"></div>`}</div></section>`+
`<section class="soft" style="padding:56px 0"><div class="wrap strip rv"><div><h3>No role that fits? Send your CV and tell us what you do<span class="dot">.</span></h3><p class="muted" style="margin-top:8px">Or write to careers@cinergiedigital.com</p></div><a class="btn" href="/careers/general">Send your CV</a></div></section>`+closing(),
init(){if(none)return;const PP=10;const f=(pg=0)=>{const a=chipVal("fn");const all=ROLES.filter(x=>!a||x.fn===a);const np=Math.ceil(all.length/PP);pg=Math.min(pg,Math.max(np-1,0));const r=all.slice(pg*PP,pg*PP+PP);$("#cnt").textContent=`${all.length} open role${all.length===1?"":"s"}`+(np>1?` · Showing ${pg*PP+1}–${pg*PP+r.length}`:"");
$("#res").innerHTML=r.length?`<table class="roles"><thead><tr><th>Role</th><th>Function</th><th>Location</th><th>Type</th><th>Salary band / month</th><th></th></tr></thead><tbody>${r.map(roleRow).join("")}</tbody></table><div class="rcards">${r.map(roleCard).join("")}</div>`+(np>1?`<nav class="pager" aria-label="Pages"><button type="button" data-pg="${pg-1}"${pg?"":" disabled"} aria-label="Previous page">←</button>${Array.from({length:np},(_,i)=>`<button type="button" data-pg="${i}"${i===pg?' aria-current="page"':""}>${i+1}</button>`).join("")}<button type="button" data-pg="${pg+1}"${pg<np-1?"":" disabled"} aria-label="Next page">→</button></nav>`:""):
`<div class="empty"><h3>No roles match that filter<span class="dot">.</span></h3><p class="muted">We post new roles most weeks. Send your CV and we will match it to the next one that fits.</p><div class="btns"><button class="btn gh sm" type="button" data-act="clear">Clear filters</button><a class="btn sm" href="/careers/general">Send your CV</a></div></div>`;$$("#res .pager button:not([disabled])").forEach(btn=>btn.onclick=()=>{f(+btn.dataset.pg);const y=$("#cnt").getBoundingClientRect().top+scrollY-120;if(y<scrollY)window.scrollTo({top:y,behavior:RM?"auto":"smooth"})})};globalThis.__f=()=>f(0);f()}}}
function fld(id,label,input,err,opt){return`<div class="fld" data-f="${id}"><label for="${id}">${label}${opt?' <span class="opt">(optional)</span>':""}</label>${input}<div class="err">${err}</div></div>`}
const qOpts=a=>a.map(o=>`<option>${esc(o)}</option>`).join("");
function qCtl(q,i){const id=`ans${i}`;
if(q.type==="Yes/No")return`<select id="${id}" data-v="req"><option value="">Choose one</option>${qOpts(["Yes","No"])}</select>`;
if(q.type==="MCQ")return`<select id="${id}" data-v="req"><option value="">Choose one</option>${qOpts(q.opts)}</select>`;
if(q.type==="Numerical")return`<input id="${id}" data-v="req" type="number" inputmode="decimal" step="any" min="0" max="999999999999">`;
return`<input id="${id}" data-v="req" maxlength="600">`}
function applyForm(ref,general,r){return`<form class="formbox" id="applyform" novalidate data-ref="${esc(ref)}" data-job="${esc(r?r.s:"")}">${eb(general?"General application":"Apply for this role")}
${general?fld("area","Area of work",`<select id="area" data-v="req"><option value="">Choose one</option>${[...FNS,"Other"].map(f=>`<option>${esc(f)}</option>`).join("")}</select>`,"Choose the area you work in."):""}
${fld("fn","Full name",'<input id="fn" autocomplete="name" data-v="req">',"Enter your full name.")}
${fld("em","Email",'<input id="em" type="email" autocomplete="email" data-v="email">',"Enter an email address we can reply to.")}
${fld("phn","Phone (with country code)",'<input id="phn" type="tel" inputmode="tel" autocomplete="tel" maxlength="16" placeholder="+971501234567" data-v="phone">',"Use digits only, with an optional + at the start, for example +971501234567.")}
${fld("loc","Current location",'<input id="loc" placeholder="City, country" data-v="req">',"Tell us where you are based now.")}
${fld("li","LinkedIn URL",'<input id="li" type="url" placeholder="https://www.linkedin.com/in/" data-v="url">',"Enter a full LinkedIn URL, or leave this blank.",1)}
${fld("np","Notice period",'<select id="np" data-v="req"><option value="">Choose one</option><option>Immediate</option><option>1 month</option><option>2 months</option><option>3 months</option></select>',"Choose your notice period.")}
${fld("sal","Expected monthly salary (AED)",'<input id="sal" inputmode="numeric" data-v="numopt">',"Enter a number, or leave this blank.",1)}
${((r&&r.qs)||[]).map((q,i)=>fld("ans"+i,esc(q.t),qCtl(q,i),q.type==="Numerical"?"Enter a number.":q.type==="Text"?"Please answer this question.":"Please choose an answer.")).join("")}
<div class="fld" data-f="cv"><span class="lb">Attach your CV</span><label class="drop" id="drop" for="cv"><b id="cvname">Drop your CV here or browse</b><span id="cvhint">PDF or DOCX, up to 5 MB</span></label><input id="cv" type="file" accept=".pdf,.docx" hidden data-v="file"><div class="err">Attach your CV as PDF or DOCX, up to 5 MB.</div></div>
${fld("nt","Note",'<textarea id="nt" rows="3"></textarea>',"",1)}
<div class="fld" data-f="ok"><label class="chk"><input type="checkbox" id="ok" data-v="chk">I agree to Cinergie Digital storing my details for recruitment purposes.</label><div class="err">Tick this so we can keep your CV on file.</div></div>
<div class="hp" aria-hidden="true" style="position:absolute;left:-9999px;width:1px;height:1px;overflow:hidden"><label>Leave this empty<input id="hp" tabindex="-1" autocomplete="off"></label></div>
<div class="fld" data-f="form"><div class="err" id="formerr" role="alert"></div></div>
<button class="btn full" type="submit">Submit application</button><div class="note">A reply within five working days</div></form>`}
function showErr(f,m){const w=$('[data-f="form"]',f);if(!w)return;w.classList.toggle("bad",!!m);const e=$(".err",w);if(e)e.textContent=m}
function validate(form){let ok=true,first=null;$$("[data-v]",form).forEach(el=>{const v=(el.value||"").trim(),t=el.dataset.v;let good=true;
if(t==="req")good=!!v;else if(t==="email")good=/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v);else if(t==="phone")good=/^\+?\d{7,15}$/.test(v);
else if(t==="url")good=!v||/^https?:\/\/(www\.)?[a-z]{0,3}\.?linkedin\.com\/.+/i.test(v);else if(t==="numopt")good=!v||/^[\d,]+$/.test(v);
else if(t==="chk")good=el.checked;else if(t==="file"){const f=form._file;good=!!f&&/\.(pdf|docx)$/i.test(f.name)&&f.size<=5*1024*1024}
const w=el.closest(".fld");w.classList.toggle("bad",!good||w.dataset.srv==="1");if(!good){ok=false;first=first||el}});
if(first){(first.type==="file"?$("#drop",form):first).focus();const y=first.closest(".fld").getBoundingClientRect().top+scrollY-110;if(Math.abs(y-scrollY)>200)window.scrollTo({top:y,behavior:RM?"auto":"smooth"})}return ok}
function onlyPhone(el){el.addEventListener("input",()=>{const v=el.value.replace(/[^\d+]/g,"").replace(/(?!^)\+/g,"");if(v!==el.value)el.value=v})}
function bindApply(){const form=$("#applyform");if(!form)return;if($("#phn",form))onlyPhone($("#phn",form));const cv=$("#cv"),drop=$("#drop");
const setF=f=>{form._file=f;$("#cvname").textContent=f?f.name:"Drop your CV here or browse";$("#cvhint").textContent=f?(f.size/1048576).toFixed(1)+" MB · click to replace":"PDF or DOCX, up to 5 MB";if(form._tried)validate(form)};
cv.addEventListener("change",()=>setF(cv.files[0]));
drop.addEventListener("dragover",e=>{e.preventDefault();drop.classList.add("ov")});drop.addEventListener("dragleave",()=>drop.classList.remove("ov"));
drop.addEventListener("drop",e=>{e.preventDefault();drop.classList.remove("ov");setF(e.dataTransfer.files[0])});
drop.tabIndex=0;drop.addEventListener("keydown",e=>{if(e.key==="Enter"||e.key===" "){e.preventDefault();cv.click()}});
form.addEventListener("input",e=>{const w=e.target.closest&&e.target.closest(".fld");if(w&&w.dataset.srv){delete w.dataset.srv;const er=$(".err",w);if(er&&w.dataset.err0){er.textContent=w.dataset.err0;delete w.dataset.err0}}if(form._tried)validate(form)});form.addEventListener("change",()=>{if(form._tried)validate(form)});
form.addEventListener("submit",async e=>{e.preventDefault();form._tried=true;if(form._busy||!validate(form))return;
const btn=$("button[type=submit]",form),label=btn.textContent,g=id=>($("#"+id,form)||{value:""}).value.trim();form._busy=true;btn.disabled=true;btn.textContent="Sending…";showErr(form,"");
const body=new FormData();Object.entries({fullName:g("fn"),email:g("em"),phone:g("phn"),location:g("loc"),linkedinUrl:g("li"),noticePeriod:g("np"),expectedSalary:g("sal"),note:g("nt"),website:g("hp"),area:g("area"),jobSlug:form.dataset.job||"GENERAL"}).forEach(([k,v])=>body.append(k,v));
body.append("consent",$("#ok",form).checked?"true":"");$$("[id^=ans]",form).forEach((el,i)=>body.append("answer"+i,el.value.trim()));body.append("cv",form._file);
try{const r=await fetch("/api/applications",{method:"POST",body}),j=await r.json().catch(()=>({}));
if(r.ok){const ref=j.reference||form.dataset.ref;form.outerHTML=`<div class="formbox okpanel" id="applyform">${eb("Application received")}<h3>Application received<span class="dot">.</span></h3><div class="mono" style="color:var(--inks)">Ref ${esc(ref)} · ${today()}</div>${dline([["Apply","Done"],["Screen","5 days"],["Interview","2 rounds"],["Offer","1 week"]],1,true)}<p class="muted" style="font-size:15.5px">We reply within five working days, from a named person. If you have not heard from us by then, write to careers@cinergiedigital.com with your reference.</p><a class="btn gh" href="/careers">Back to all roles</a></div>`;
$("#mbar").classList.remove("on");document.body.classList.remove("hasbar");window.scrollTo({top:$("#applyform").getBoundingClientRect().top+scrollY-100});$$("#applyform .rv").forEach(e=>e.classList.add("in"));return}
const ids={fullName:"fn",email:"em",phone:"phn",location:"loc",linkedinUrl:"li",noticePeriod:"np",expectedSalary:"sal",consent:"ok",cv:"cv",area:"area"};let shown=false;
let firstBad=null;for(const[k,m]of Object.entries(j.fields||{})){const el=$("#"+(ids[k]||k.replace(/^answer/,"ans")),form),w=el&&el.closest(".fld");if(w){w.classList.add("bad");w.dataset.srv="1";const er=$(".err",w);if(er&&m){if(!w.dataset.err0)w.dataset.err0=er.textContent;er.textContent=m}shown=true;firstBad=firstBad||el}}
if(firstBad&&firstBad.focus)firstBad.focus();
showErr(form,shown?"Please fix the fields marked in red.":r.status===429?"You have sent several applications recently. Please try again later, or email careers@cinergiedigital.com.":r.status===410?"This role has just closed. Please check the careers page for other roles.":(r.status>=400&&r.status<500&&![401,403].includes(r.status)&&j.error?j.error:"We could not send your application. Please try again, or email it to careers@cinergiedigital.com."))}
catch{showErr(form,"We could not reach the server. Check your connection and try again.")}
form._busy=false;btn.disabled=false;btn.textContent=label})}
const hireLine=`<div style="margin-top:72px;padding-top:40px;border-top:1px solid var(--line)"><div class="ebs" style="margin-bottom:28px">How we hire</div>${dline(HIRE.map(h=>[h[0],h[1]]),0)}</div>`;
function role(sl){const r=by(ROLES,sl);if(!r)return;const others=(r.relSlugs||[]).map(s=>by(ROLES,s)).filter(Boolean);
return{t:r.t+" · Careers · Cinergie Digital",bar:1,init:bindApply,h:`<section class="phead" style="padding-bottom:48px"><div class="wrap"><a class="crumb" href="/careers">← All roles</a>${eb(esc(r.fn)+" · "+esc(locShort(r.loc)))}<h1 style="font-size:clamp(34px,4.2vw,56px);max-width:22ch">${H(r.t)}</h1>
<div class="meta"><span>Location <b>${esc(r.loc)}</b></span><span>Type <b>${esc(r.type)}</b></span>${r.sal?`<span>Salary / month <b>${esc(r.sal)}</b></span>`:""}<span>Experience <b>${esc(r.exp)}</b></span><span>Reference <b>${esc(r.ref)}</b></span><span>Posted <b>${fd(r.dt)}</b></span></div>
<div class="btns"><button class="btn" type="button" data-act="toform">Apply for this role</button><button class="btn gh" type="button" data-act="share">Share</button></div></div></section>
<section style="padding:0 0 96px"><div class="wrap"><div class="art rt"><div><article class="prose" style="max-width:680px">${r.html}${r.perks?`<h2>${H("Benefits")}</h2><p>${esc(r.perks.replace(/\.$/,""))}.</p>`:""}</article>
${hireLine}
${others.length?`<div style="margin-top:64px"><div class="ebs" style="margin-bottom:8px">Other open roles</div><div class="dir">${others.map(o=>`<a href="/careers/${o.s}" style="grid-template-columns:minmax(0,1.5fr) minmax(0,1fr) 28px"><h4 style="font-size:18px">${esc(o.t)}</h4><p class="mono" style="font-size:12px;grid-column:auto">${esc(o.fn)}${o.sal?" · "+esc(o.sal):""}</p><span class="ar">→</span></a>`).join("")}</div></div>`:""}</div>
<aside class="aside" style="top:96px">${applyForm(r.ref,0,r)}</aside></div></div></section>`}}
function general(){return{t:"General application · Careers · Cinergie Digital",init:bindApply,h:`<section class="phead" style="padding-bottom:48px"><div class="wrap"><a class="crumb" href="/careers">← All roles</a>${eb("Careers · General application")}<h1>${H("Tell us what you do.")}</h1></div></section>
<section style="padding:0 0 96px"><div class="wrap"><div class="art rt"><div><article class="prose" style="max-width:680px"><p>We hire project managers, engineers, data and database specialists, business analysts, QA engineers and application support engineers, mostly for enterprise programmes in aviation, banking and logistics.</p><p>Most roles sit at client sites in Dubai, with a Cinergie lead on the account.</p><p>We read every CV. When a role opens that fits what you do, we will contact you before we post it. If nothing fits yet, we keep your details on file with your consent and tell you when that changes.</p></article>${hireLine}</div><aside class="aside">${applyForm("GENERAL",1)}</aside></div></div></section>`}}
function about(){return{t:"About · Cinergie Digital",h:phead("About",
"One partner from strategy to steady state.","Cinergie Digital is an enterprise IT services firm headquartered in Dubai. We advise, build and run software for airlines, banks, logistics networks, hospitals and retailers, and we stay accountable from the first workshop to the on-call rota.")+
`<section class="dark band"><div class="wrap">${stats(HOME_STATS)}</div></section>`+
sec(hd("Approach","A proven approach in four stages.")+dline(ENG,0))+
sec(hd("Values","How we work.")+`<div class="vals">${[["Outcomes first","Measured in ROI, not tasks closed."],["Transparency always","Open sprints, clear docs, audit trails."],["Security by default","Encryption and access controls everywhere."],["Build for change","Modular, maintainable, scalable architecture."],["One team","Embedded pods with shared accountability."],["Stewardship of spend","FinOps discipline, predictable costs, clear ROI."]].map(([t,d])=>`<div class="val rv"><span class="s"></span><h4>${t}</h4><p>${d}</p></div>`).join("")}</div>`,"soft")+
sec(hd("","Three reasons clients stay.")+`<div class="g3">${cards([["Proven leadership","Global IT consulting expertise with local guidance; a leadership team averaging 15+ years of enterprise technology experience."],["Skilled professionals","Certified consultants, engineers and data experts delivering scalable solutions with measurable business impact."],["Tailored solutions","No one-size-fits-all; built to match your estate and constraints in AI, cloud and data engineering."]])}</div>`)+
sec(hd("Office","Where to find us.")+`<div class="g2"><div class="card rv"><div class="ebs">Headquarters</div><h3>Dubai</h3><p>Office 1701, The Binary, Al Abraj Street, Business Bay, Dubai, United Arab Emirates</p><p class="mono" style="font-size:12px">info@cinergiedigital.com · +971 4 551 4344</p></div></div>`,"soft")+
sec(hd("Platform partners","Platforms we implement and run.")+marks(["akinon","tibco","nintex","singlestore","bct","peoplestrong"]))+closing()}}
function contact(){return{t:"Contact · Cinergie Digital",h:phead("Contact","Talk to us.","We reply within one working day, with a named person.")+
`<section style="padding:0 0 96px"><div class="wrap"><div class="split rsp" style="grid-template-columns:minmax(0,1.2fr) minmax(0,1fr)"><div id="cwrap"><form class="formbox" id="cform" novalidate>
${fld("cn","Full name",'<input id="cn" autocomplete="name" data-v="req">',"Enter your full name.")}
${fld("ce","Work email",'<input id="ce" type="email" autocomplete="email" data-v="email">',"Enter an email address we can reply to.")}
${fld("cc","Company",'<input id="cc" autocomplete="organization" data-v="req">',"Tell us which company you are with.")}
${fld("cw","What do you need?",'<select id="cw" data-v="req"><option value="">Choose one</option><option>Advisory</option><option>Delivery</option><option>Managed services</option><option>Resource augmentation</option><option>Careers</option><option>Other</option></select>',"Choose the closest option.")}
${fld("cm","Message",'<textarea id="cm" rows="5" data-v="req"></textarea>',"Tell us a little about what you need.")}
<div class="hp" aria-hidden="true" style="position:absolute;left:-9999px;width:1px;height:1px;overflow:hidden"><label>Leave this empty<input id="hp" tabindex="-1" autocomplete="off"></label></div>
<div class="fld" data-f="form"><div class="err" id="formerr" role="alert"></div></div>
<button class="btn full" type="submit">Send</button><div class="note">No newsletters. One reply.</div></form></div>
<div style="display:grid;gap:24px;align-content:start"><div class="box bf">${CRN}<div class="ebs">Dubai headquarters</div><p style="margin:14px 0 8px">Office 1701, The Binary, Al Abraj Street, Business Bay, Dubai, United Arab Emirates</p>
<div class="copyrow"><span>info@cinergiedigital.com</span><button class="linkbtn" type="button" data-copy="info@cinergiedigital.com">Copy</button></div><div class="copyrow" style="border-bottom:0"><span>+971 4 551 4344</span><button class="linkbtn" type="button" data-copy="+971 4 551 4344">Copy</button></div></div>
<figure class="map rv" style="margin:0"><div class="mapf"><iframe title="Map: Cinergie Digital, Office 1701, The Binary, Business Bay, Dubai" src="https://www.google.com/maps?q=The+Binary+by+Omniyat,+Al+Abraj+Street,+Business+Bay,+Dubai&amp;z=16&amp;output=embed" loading="lazy" referrerpolicy="no-referrer-when-downgrade" allowfullscreen></iframe></div><figcaption class="cap" style="display:flex;justify-content:space-between;gap:12px;flex-wrap:wrap"><span>The Binary · Business Bay · Dubai</span><a href="https://www.google.com/maps/search/?api=1&amp;query=The+Binary+by+Omniyat,+Al+Abraj+Street,+Business+Bay,+Dubai" target="_blank" rel="noopener" style="letter-spacing:0;text-transform:none;font:500 14px var(--fb)">Open in Google Maps →</a></figcaption></figure>
<p class="muted" style="font-size:15.5px">Looking for a job? Roles and applications are on the <a href="/careers">careers page</a>.</p></div></div></div></section>`,
init(){const f=$("#cform");f.addEventListener("input",()=>{if(f._tried)validate(f)});f.addEventListener("submit",async e=>{e.preventDefault();f._tried=true;if(f._busy||!validate(f))return;f._busy=true;const btn=$("button[type=submit]",f),label=btn.textContent;btn.disabled=true;btn.textContent="Sending…";showErr(f,"");
try{const r=await fetch("/api/contact",{method:"POST",headers:{"content-type":"application/json"},body:JSON.stringify({fullName:$("#cn").value.trim(),email:$("#ce").value.trim(),company:$("#cc").value.trim(),topic:$("#cw").value,message:$("#cm").value.trim(),website:$("#hp").value})});
if(r.ok){const n=$("#cn").value.trim().split(/\s+/)[0];$("#cwrap").innerHTML=`<div class="formbox okpanel">${eb("Message received")}<h3>Thanks, ${esc(n)}<span class="dot">.</span></h3><p class="muted">A named person from our Dubai office will reply to ${esc($("#ce").value.trim())} within one working day.</p><div class="mono" style="color:var(--inks)">${today()}</div><a class="btn gh" href="/">Back to home</a></div>`;return}
const j=await r.json().catch(()=>({}));showErr(f,r.status===429?"You have sent several messages recently. Please try again later, or email info@cinergiedigital.com.":(r.status<500&&j.error&&!j.fields?j.error:"We could not send your message. Please check the details and try again, or email info@cinergiedigital.com."))}
catch{showErr(f,"We could not reach the server. Check your connection and try again.")}
f._busy=false;btn.disabled=false;btn.textContent=label})}}}
function privacy(){const S=[["What we collect","When you contact us or apply for a role, we collect the details you give us: your name, email, phone number, company, location, CV and any notes. We do not use advertising trackers on this site."],["Why we collect it","To reply to your enquiry, to assess your application against open roles, and to contact you about roles that fit if you have agreed to us keeping your CV on file."],["Who sees it","Our delivery and recruitment staff in Dubai. When you apply for a role at a client site, we share your CV with that client only after telling you. We do not sell personal data."],["How long we keep it","Enquiries for up to two years. CVs for up to two years from your last contact with us, unless you ask us to delete them sooner."],["Your rights","You can ask to see, correct or delete the personal data we hold about you, or withdraw consent at any time. Write to info@cinergiedigital.com and we will respond within 30 days."]];
return{t:"Privacy · Cinergie Digital",h:phead("Privacy","Privacy policy.","How Cinergie Digital FZCO handles the personal data you give us.",'<div style="margin-top:24px"><span class="tag cu">Draft for legal review</span></div>')+
`<section style="padding:0 0 96px"><div class="wrap"><article class="prose measure">${S.map(([h,t])=>`<h2>${H(h)}</h2><p>${t}</p>`).join("")}<p class="mono" style="font-size:12px;color:var(--inkf);margin-top:40px">Last updated ${today()}</p></article></div></section>`+closing()}}
function notFound(){return{t:"Page not found · Cinergie Digital",h:`<section class="phead" style="min-height:60vh"><div class="wrap">${eb("404")}<h1>${H("Page not found.")}</h1><p class="lead">The page you are looking for does not exist, or it has moved or been removed. Check the address, or head back to somewhere useful.</p><div class="btns"><a class="btn" href="/">Home</a><a class="btn gh" href="/contact">Talk to us</a></div></div></section>`+closing()}}
const ROUTER=[[/^$/,home],[/^services$/,services],[/^services\/([^/]+)$/,service],[/^industries$/,industries],[/^industries\/([^/]+)$/,industry],[/^products$/,platforms],[/^products\/([^/]+)$/,platform],[/^case-studies$/,caseIndex],[/^case-studies\/([^/]+)$/,caseStudy],[/^demos$/,pocIndex],[/^demos\/([^/]+)$/,poc],[/^blogs$/,insights],[/^blogs\/([^/]+)$/,post],[/^careers$/,careers],[/^careers\/general$/,general],[/^careers\/([^/]+)$/,role],[/^about-us$/,about],[/^contact$/,contact],[/^privacy$/,privacy]];
function mcol(t,items,all,empty){return`<div class="mc"><h5><span class="brk"></span>${t}</h5>${items.length?items.map(([h,n])=>`<a href="${h}"${h[0]==="#"||h[0]==="/"?"":' target="_blank" rel="noopener"'}>${esc(n)}</a>`).join(""):`<span style="display:block;padding:7px 0;font-size:14px;line-height:1.45;color:var(--inks)">${esc(empty||"Coming soon.")}</span>`}${all?`<a class="all" href="${all[0]}">${all[1]}</a>`:""}</div>`}
const MEGA1=[mcol("Services",SERVICES.map(s=>["/services/"+s.s,s.n]),["/services","All services →"]),mcol("Industries",IND.map(i=>["/industries/"+i.s,i.n]),["/industries","All industries →"]),mcol("Platforms",PLAT.map(p=>[OEM[p.s],p.n]),["/products","All platforms →"])];
const mega2=n=>[mcol("Case studies",n.cases.map(c=>["/case-studies/"+c.s,c.t]),["/case-studies","All case studies →"],"Case studies are on the way."),mcol("Proofs of concept",n.pocs.map(p=>["/demos/"+p.s,p.n]),["/demos","All proofs of concept →"],"Proofs of concept are on the way.")];
const navHtml=(n=NAVD)=>`<div class="wrap"><a class="logo" href="/" aria-label="Cinergie Digital home"><img src="${LOCKUP}" alt="Cinergie Digital" width="90" height="36"></a><nav class="nls" aria-label="Main">
<div class="nl"><button type="button" aria-expanded="false">What we do <span class="cv">▾</span></button><div class="mega" style="grid-template-columns:1.3fr 1.2fr .8fr;min-width:880px">${MEGA1.join("")}</div></div>
<div class="nl"><button type="button" aria-expanded="false">Proof <span class="cv">▾</span></button><div class="mega" style="grid-template-columns:1.6fr 1fr;min-width:760px">${mega2(n).join("")}</div></div>
<div class="nl"><a href="/blogs">Insights</a></div><div class="nl"><a href="/careers">Careers</a></div><div class="nl"><a href="/about-us">About</a></div></nav>
<a class="btn sm cta" href="/contact">Talk to us</a><button class="burger" type="button" aria-label="Open menu" id="burger"><span></span><span></span><span></span></button></div>`;

const drawerHtml=(n=NAVD)=>`<div class="dt"><img src="${LOCKUP}" alt="Cinergie Digital" width="80" height="32"><button class="x" type="button" aria-label="Close menu" id="dx">×</button></div>
<details><summary>What we do <span>▾</span></summary><div class="dg">${MEGA1.join("")}</div></details>
<details><summary>Proof <span>▾</span></summary><div class="dg">${mega2(n).join("")}</div></details>
<a class="dl1" href="/blogs">Insights</a><a class="dl1" href="/careers">Careers</a><a class="dl1" href="/about-us">About</a><a class="btn wh" href="/contact">Talk to us</a>`;
const FOOT_HTML=`<div class="wrap"><div class="fg"><div><img class="flogo" src="/assets/lockup-stacked-inverse.svg" alt="Cinergie Digital" width="120" height="121"><div class="tagline">One partner from strategy to steady state.</div><div class="addr">Office 1701, The Binary, Al Abraj Street, Business Bay, Dubai, United Arab Emirates<br><a href="mailto:info@cinergiedigital.com">info@cinergiedigital.com</a> · <a href="tel:+97145514344">+971 4 551 4344</a></div></div>
<div class="fc"><h5>What we do</h5><a href="/services">Services</a><a href="/industries">Industries</a><a href="/products">Platforms</a></div>
<div class="fc"><h5>Proof and insights</h5><a href="/case-studies">Case studies</a><a href="/demos">Proofs of concept</a><a href="/blogs">Insights</a></div>
<div class="fc"><h5>Company</h5><a href="/about-us">About</a><a href="/careers">Careers</a><a href="/contact">Contact</a><a href="/privacy">Privacy</a></div></div>
<div class="bot"><span>© 2026 CINERGIE DIGITAL FZCO · IFZA LICENCE</span><div class="soc"><a href="https://www.linkedin.com/company/cinergie-digital" target="_blank" rel="noopener" aria-label="LinkedIn"><svg viewBox="0 0 24 24"><path d="M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5zM3 9h4v12H3zM9 9h3.8v1.7h.05c.53-1 1.83-2.05 3.77-2.05 4.03 0 4.78 2.65 4.78 6.1V21h-4v-5.6c0-1.34-.03-3.06-1.86-3.06-1.87 0-2.15 1.46-2.15 2.96V21H9z"/></svg></a><a href="https://x.com/cinergiedigital" target="_blank" rel="noopener" aria-label="X"><svg viewBox="0 0 24 24"><path d="M17.8 3h3.1l-6.8 7.8L22 21h-6.2l-4.9-6.4L5.3 21H2.2l7.3-8.3L2 3h6.4l4.4 5.8zm-1.1 16.2h1.7L7.4 4.7H5.6z"/></svg></a><a href="https://www.facebook.com/cinergiedigital.official" target="_blank" rel="noopener" aria-label="Facebook"><svg viewBox="0 0 24 24"><path d="M13.5 21v-8h2.7l.4-3.2h-3.1V7.8c0-.9.3-1.6 1.6-1.6h1.7V3.4c-.3 0-1.3-.1-2.5-.1-2.5 0-4.1 1.5-4.1 4.2v2.3H7.4V13h2.8v8z"/></svg></a><a href="https://www.instagram.com/cinergiedigital/?hl=en" target="_blank" rel="noopener" aria-label="Instagram"><svg viewBox="0 0 24 24"><path fill-rule="evenodd" d="M7.5 2h9A5.5 5.5 0 0 1 22 7.5v9a5.5 5.5 0 0 1-5.5 5.5h-9A5.5 5.5 0 0 1 2 16.5v-9A5.5 5.5 0 0 1 7.5 2zm0 2A3.5 3.5 0 0 0 4 7.5v9A3.5 3.5 0 0 0 7.5 20h9a3.5 3.5 0 0 0 3.5-3.5v-9A3.5 3.5 0 0 0 16.5 4zM12 7a5 5 0 1 1 0 10 5 5 0 0 1 0-10zm0 2a3 3 0 1 0 0 6 3 3 0 0 0 0-6zm5.3-3.6a1.3 1.3 0 1 1 0 2.6 1.3 1.3 0 0 1 0-2.6z"/></svg></a></div></div></div>`;
let obs=null;function reveal(){if(typeof document==="undefined")return;if(RM||!("IntersectionObserver"in window)){$$(".rv").forEach(e=>e.classList.add("in"));return}
obs=obs||new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add("in");obs.unobserve(e.target)}}),{rootMargin:"0px 0px -40px 0px"});
$$(".rv:not(.in)").forEach(e=>obs.observe(e))}
function toast(m){const t=$("#toast");t.innerHTML=`<span class="brk" style="border-color:var(--cub)"></span>${esc(m)}`;t.classList.add("on");clearTimeout(t._t);t._t=setTimeout(()=>t.classList.remove("on"),2400)}
function copy(s){const done=()=>toast("Copied: "+s);if(navigator.clipboard&&window.isSecureContext)navigator.clipboard.writeText(s).then(done,()=>fallback());else fallback();
function fallback(){const a=document.createElement("textarea");a.value=s;a.style.position="fixed";a.style.opacity="0";document.body.appendChild(a);a.select();try{document.execCommand("copy")}catch(e){}a.remove();done()}}

/* ---- next.js glue ---- */
function resolve(path){const h=String(path||"").replace(/^\/+/,"").replace(/\/+$/,"");let out=null;
for(const[re,fn]of ROUTER){const m=h.match(re);if(m){out=fn(...m.slice(1));break}}return out||notFound()}
function resolveSSR(path){for(const k in SSR)delete SSR[k];const out=resolve(path);
if(/^(blogs|case-studies|demos|careers)$/.test(String(path||"").replace(/^\/+|\/+$/g,""))&&out.init){out.init();
const res=SSR["#res"],cnt=SSR["#cnt"];if(res&&res.innerHTML!=null)out.h=out.h.replace('<div id="res"></div>','<div id="res">'+res.innerHTML+'</div>');
if(cnt&&cnt.textContent!=null)out.h=out.h.replace(/(id="cnt"[^>]*>)(<\/div>)/,"$1"+cnt.textContent+"$2")}
return out}
/* Content comes from the content API (see lib/content.js); this module only renders it.
   applyContent() swaps the per-request data in. Always call it immediately before a synchronous render. */
function applyContent(d){d=d||{};POSTS=d.posts||[];CASES=d.cases||[];POCS=d.pocs||[];ROLES=d.roles||[];NAVD=d.nav||{cases:[],pocs:[]};STATS=d.stats||{roles:ROLES.length};
for(const m in IMGS)for(const k in IMGS[m])delete IMGS[m][k];
POSTS.forEach(p=>{IMGS.cover[p.s]=p.img;IMGS.header[p.s]=p.himg||p.img});CASES.forEach(c=>{IMGS.cs[c.s]=c.img});POCS.forEach(p=>{IMGS.poc[p.s]=p.img;IMGS.show[p.s]=p.showImg})}
function renderPage(d,path){applyContent(d);return resolveSSR(path)}
export{SERVICES,IND,PLAT,POCS,CASES,POSTS,ROLES,FNS,TOPICS,LOCKUP,DEMO,OEM,IMG,slug,esc,by,fd,inN,svN,resolve,resolveSSR,renderPage,applyContent,navHtml,drawerHtml,FOOT_HTML,reveal,toast,copy,bumpGen,phSrc,SHARED_FAQ,MON,locShort};