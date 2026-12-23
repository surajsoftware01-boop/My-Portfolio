// [category, name, type, description, tags]
const projects = [
  ["crm int","Zoho CRM Integration","Third-party Integration","Custom third-party integrations with Zoho CRM for sales, inventory and automation workflows.",["Zoho CRM","API","Integration"]],
  ["web","Izzi Restaurant","Restaurant Management","End-to-end restaurant management system covering orders, menu, billing and customer engagement.",["Web App","Restaurant"]],
  ["crm","HLB Hamt","Audit & Tax Sales Automation","End-to-end sales workflow with Avaya CTI, WhatsApp Business API and dynamic SLA management.",["SuiteCRM","Laravel","Avaya"]],
  ["crm","LOS Systems","Loan Origination Platform","Home, personal and vehicle loan workflows with credit scoring and KYC — 45% faster processing.",["SugarCRM","Angular","Finance"]],
  ["crm int","Vega Vision","Router Delivery & Billing","Delivery lifecycle, PayFast/Razorpay recurring billing and Laravel reseller portal.",["SuiteCRM","PayFast","Laravel"]],
  ["crm","Smart Meter v4","Field Force Automation","Meter allocation, geo-tagged attendance and payroll automation for 200+ field staff.",["SuiteCRM","Laravel","REST API"]],
  ["crm","AIR SEWA","SLA & Escalations","Citizen-grievance workflows with multi-level escalations for government sector.",["SuiteCRM","Workflow","Gov"]],
  ["web","BSES Rajdhani","Validation Framework","Multi-layer Laravel validation reducing consumer data-entry errors by 65%.",["Laravel","AJAX","Compliance"]],
  ["crm","Driver Shaab","Portal & CRM Customisation","SugarCRM dashboards, hierarchical approvals and Laravel driver portal.",["SugarCRM","Laravel","Portal"]],
  ["web","BSES-DMS","Dashboard Management System","Operational dashboard for monitoring and analysing BSES data.",["Dashboard","Analytics"]],
  ["web","BSES-MOM","Meeting Management System","Minutes-of-meeting system that streamlines corporate documentation.",["Workflow"]],
  ["crm int","Office 365 Integration","SuiteCRM Integration","Connected Office 365 with SuiteCRM for streamlined business processes.",["SuiteCRM","Office 365"]],
  ["crm int","SuiteCRM Plugins","Custom Modules","Twilio WhatsApp/SMS, duplicate detection and DocuSign integration.",["Twilio","DocuSign"]],
  ["crm","AEW","Smart Meter Solution","Smart meter solution for efficient energy monitoring and management.",["Energy","Monitoring"]]
];

const grid = document.getElementById('grid');
if (grid) {
  function render(filter) {
    const list = projects
      .filter(p => filter === 'all' || p[0].includes(filter))
      .slice(0, Number(grid.dataset.limit) || 99);
    grid.innerHTML = list.map(p => `
      <article class="card">
        <div class="cover"></div>
        <h3>${p[1]}</h3>
        <p>${p[2]}. ${p[3]}</p>
        <div class="chips">${p[4].map(t => `<span>${t}</span>`).join('')}</div>
      </article>`).join('');
  }
  render('all');
  document.querySelectorAll('[data-f]').forEach(btn => {
    btn.onclick = () => {
      document.querySelectorAll('[data-f]').forEach(x => x.classList.toggle('on', x === btn));
      render(btn.dataset.f);
    };
  });
}
