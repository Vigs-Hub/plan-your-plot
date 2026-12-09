import { Helmet } from "react-helmet-async";
import { Link } from "react-router-dom";
import { pageMetadata, pageSchema } from "@/lib/seo";
import { ReportArticle, ReportActions, ReportFAQ } from "@/components/ReportArticle";

export const feasibilityFaqs = [
  { question: "What is a property development feasibility report?", answer: "It is a report that shows what a site can realistically support before you spend on design. The Building Clarity Pack covers site and services intelligence, a feature and level survey, a geotechnical report, a town planning controls summary, a constraint overlay review, concept options and yield ranges." },
  { question: "Is a feasibility report the same as a development application?", answer: "No. Our pack is designed to inform your decisions before you invest in full applications. It helps you understand what's possible so you can proceed with confidence, or pivot before spending more." },
  { question: "When should I get a development feasibility report?", answer: "Before you engage an architect or start a full design, and before you lodge a development application. Getting your feasibility assessment first can save redesign fees and delays." },
  { question: "Can I use it as a property due diligence report before I buy?", answer: "Yes, for the land itself. Buyers use the pack to know what they're buying: the build potential, the constraints and the risks. It is not legal, engineering or financial advice, so keep your conveyancer or solicitor involved." },
  { question: "Who is the report for?", answer: "Property owners, small developers, investors, buyers pre-purchase and builders who need to scope sites for clients accurately." },
  { question: "Do I need this if I already have an architect?", answer: "Yes. Many clients come to us after their architect has already started, and discovered costly constraints mid-design. Getting your feasibility assessment first can save redesign fees and delays." },
  { question: "What if my site has no major constraints?", answer: "That's great news, and valuable confirmation. You'll have documented evidence of your site's development potential, which can strengthen your position with lenders, partners, or when negotiating with builders." },
  { question: "How is the report priced?", answer: "It is a flat-fee entry service, and the fee is credited if you proceed to design, DA or build with us. Request your site assessment and our team will be in touch to discuss your site." },
];

export default function PropertyDevelopmentFeasibilityReport() {
  const page = pageMetadata["/property-development-feasibility-report"];
  return <><Helmet>
    <title>{page.title}</title><meta name="description" content={page.description} /><link rel="canonical" href={page.url} />
    <meta property="og:title" content={page.title} /><meta property="og:description" content={page.description} /><meta property="og:url" content={page.url} />
    <meta name="twitter:title" content={page.title} /><meta name="twitter:description" content={page.description} />
    <script type="application/ld+json">{JSON.stringify(pageSchema(page, feasibilityFaqs))}</script>
  </Helmet><ReportArticle title="Property Development Feasibility Report for NSW Sites">
    <p>A property development feasibility report tells you what your site can realistically support before you spend on design. The Building Clarity Pack is our property development feasibility report. It brings together the services on and around your site, a detailed feature and level survey, a geotechnical report, a town planning controls summary and a constraint overlay review, then turns them into practical architect concept options, yield ranges and what councils will actually support.</p>
    <p>You walk away with clear build potential, known constraints, known risks and your next steps, based on actual planning controls, not assumptions or guesswork.</p>
    <ReportActions />
    <h2>Why get a development feasibility report before you design</h2>
    <p>Without proper upfront investigation, you're gambling with your investment. The problems that hurt most are the ones found late: consultants "discovering" problems later, expensive delays and scope changes, designs that can't be approved, wasted architect fees and time, structural or servicing cost blowouts, budget overruns that kill projects, false feasibility assumptions and bad investment decisions.</p>
    <p>A development feasibility report puts those questions first. Our protection-first approach reveals constraints before they become costly surprises, so you can proceed with confidence, or pivot before spending more.</p>
    <h2>What the report checks</h2>
    <p>Each part of the pack answers a different question about your land. Together they show what your site can support and what stands in the way.</p>
    <h3>Services and DBYD</h3>
    <p>We start with what sits under and around the ground. The pack includes a DBYD (Dial Before You Dig) search and maps the sewer location and depth, the water main location, gas infrastructure, electrical mains and NBN assets. Service clashes can force redesigns and add cost, so knowing where these assets are shapes where a building can go and what connecting to them involves.</p>
    <h3>Feature and level survey</h3>
    <p>A detailed feature and level survey records the shape of your land, its levels and the features on it. It is the base the planning review and the concept options are drawn on, and it is one of the professionally prepared surveys that councils expect when you enter the DA process.</p>
    <h3>Geotechnical report</h3>
    <p>The geotechnical report looks at buildability and cost risk: what the ground means for footings, earthworks and structural requirements. These are some of the true cost drivers of a site, so understanding them early helps your budget reflect reality.</p>
    <h3>Planning controls</h3>
    <p>The town planning controls summary sets out the controls that apply to your land, such as zoning, height limits and setbacks. In NSW these come mainly from your council's Local Environmental Plan (LEP) and Development Control Plan (DCP), along with State Environmental Planning Policies. You can look up your zoning on the <a href="https://www.planningportal.nsw.gov.au/spatialviewer" className="text-primary hover:underline">NSW Planning Portal Spatial Viewer</a>. The pack explains what those controls mean for your site in plain terms.</p>
    <h3>Overlays such as flood, bushfire and heritage</h3>
    <p>The constraint overlay review checks the overlays that can limit or change what you build, such as flood, bushfire and heritage. Every overlay, setback, easement and heritage consideration is mapped and explained, so there are no surprises during design or approval.</p>
    <h3>Concept options</h3>
    <p>Practical architect concept options show how your site could be used within its controls and constraints. They let you compare directions before you commit to a full design.</p>
    <h3>Yield ranges</h3>
    <p>Yield ranges (not fantasy numbers) show the realistic yield your site can support, based on its planning controls and constraints, alongside what councils will actually support.</p>
    <h2>Property due diligence report: checking a site before you buy</h2>
    <p>If you are buying, the same checks work as a property due diligence report on the land itself. For buyers pre-purchase, the pack is about knowing what you're buying: the build potential, the constraints and the risks, before you commit.</p>
    <p>The pack looks at the site and its development potential. Our deliverables are provided for informational and planning purposes and are not legal, engineering or financial advice, so the pack sits alongside the work of your conveyancer or solicitor, not instead of it.</p>
    <h2>Who needs a property development feasibility report</h2>
    <ul className="list-disc pl-6 space-y-2 mb-6">
      <li>Property owners: maximise your site's potential.</li><li>Small developers: validate before you commit.</li><li>Investors: assess feasibility with confidence.</li><li>Buyers pre-purchase: know what you're buying.</li><li>Builders: scope sites for clients accurately.</li>
    </ul>
    <h2>Where it fits: before design and before the DA</h2>
    <p>The pack is designed to inform your decisions before you invest in full applications. Think of it as your pre-design intelligence. It does not replace a development application (DA). Instead, you enter the DA process with professionally prepared reports and surveys that councils expect, reducing back-and-forth and approval delays.</p>
    <p>Many clients come to us after their architect has already started, and discovered costly constraints mid-design. Getting your feasibility assessment first can save redesign fees and delays.</p>
    <p>The pack finishes with your next steps: a practical roadmap tailored to your goals, whether you proceed to design, seek DA approval, or decide to hold off. It is a flat-fee entry service, and the fee is credited if you proceed to design, DA or build with us.</p>
    <p>If your question is whether a duplex will work on your land, read <Link to="/can-i-build-a-duplex-on-my-land-nsw" className="text-primary hover:underline">Can I build a duplex on my land in NSW?</Link></p>
    <ReportActions /><ReportFAQ faqs={feasibilityFaqs} />
  </ReportArticle></>;
}
