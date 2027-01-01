import { Investigation } from "../../Investigation";
import metadata from "./metadata";
import "./article.css";
export default function Article() {
  return (
    <Investigation entry={metadata}>
      <div className="kroger-story">
        <p>
          A{" "}
          <a href="https://www.sotwe.com/CRFB_USA">
            television campaign about American jobs disappearing
          </a>{" "}
          sends viewers to Kroger Hurts Families. Follow the link, find the{" "}
          <a href="https://www.krogerhurtsfamilies.com/about">
            campaign’s four demands
          </a>
          , and look for a request to stop the layoffs.
        </p>
        <p>
          There isn’t one. There is a request to stop selling eggs from hens
          kept in battery cages.
        </p>
        <p>
          The campaign also wants changes to pricing, discounts, privacy and
          food safety. It discusses the layoffs on that very page. What caught
          my attention was the distance between the issue that got people
          watching and the changes the advertiser asks Kroger to make.
        </p>
        <p>
          That question led to a $500,000 grant recommendation, a previous
          campaign in New England and a claim about Kroger’s profits that grew
          more specific as it traveled from a financial statement to a petition.
        </p>
        <h2 id="the-advertiser-and-the-donors">
          The advertiser and the donors
        </h2>
        <p>
          The{" "}
          <a href="https://www.responsiblefoodbusiness.org/about">
            Center for Responsible Food Business
          </a>
          , or CRFB, says it makes and pays for the commercials. In 2026 the
          nonprofit changed its legal name to Center for Responsible Commerce.
          The food campaign still uses the old name. Both lead to{" "}
          <a href="https://projects.propublica.org/nonprofits/organizations/933747535">
            tax ID 93-3747535
          </a>
          .
        </p>
        <p>
          In December, CRFB president Taylor Warren{" "}
          <a href="https://www.tmj4.com/news/local-news/county-reporting/milwaukee-county/national-campaign-targets-pick-n-save-over-prices-milwaukee-closures">
            told Milwaukee’s TMJ4
          </a>{" "}
          that the national Kroger effort was costing about{" "}
          <strong>$10 million</strong>. That was his estimate for the broader
          campaign. The station itself carried the ads. In{" "}
          <a href="https://www.prnewswire.com/news-releases/crfb-report-kroger-overcharging-at-1-in-3-ohio-stores-analyzed-302876505.html">
            September
          </a>
          , CRFB had already reported more than $3 million in TV advertising.
          The two figures overlap.
        </p>
        <p>
          Kroger’s plans to cut roughly 3,000 corporate positions over three
          years{" "}
          <a href="https://www.reuters.com/business/kroger-plans-cut-about-third-corporate-roles-over-next-three-years-bloomberg-2026-10-12/">
            became public on October 12
          </a>
          . The campaign had been running since May. The layoffs gave it a new
          argument months into a multimillion-dollar effort.
        </p>
        <p>
          The campaign says individuals and foundations support its work and
          denies sponsorship by grocery competitors. When{" "}
          <a href="https://www.wosu.org/show/all-sides/2026-12-11/krogers-alleged-data-collection-and-price-gouging-has-consumers-concerned">
            Columbus public radio station WOSU
          </a>{" "}
          asked how the group could afford football broadcasts, Warren described
          types of donors. He gave no names in that answer. Some names do appear
          in the donors’ own records.
        </p>
        <h2 id="where-dustin-moskovitz-enters-the-story">
          Where Dustin Moskovitz enters the story
        </h2>
        <p>
          Facebook co-founder Dustin Moskovitz and Cari Tuna{" "}
          <a href="https://goodventures.org/our-story/">
            founded Good Ventures
          </a>
          . For much of its history, Open Philanthropy, now Coefficient Giving,{" "}
          <a href="https://coefficientgiving.org/research/the-story-behind-our-new-name/">
            effectively served as the foundation’s outside staff
          </a>
          . It also works with other donors. That distinction matters when
          assigning credit for a check.
        </p>
        <p>
          In November 2023, shortly after CRFB was founded, Open Philanthropy
          recommended <strong>$500,000 over two years</strong> to help start a
          U.S. group that would engage companies. The grantmaker filed the
          project under <strong>Farm Animal Welfare</strong>.
        </p>
        <p>
          The record is in its{" "}
          <a href="https://coefficientgiving.org/wp-content/uploads/Coefficient-Giving-Grants-Archive.csv">
            historical grant archive
          </a>
          . Search for “Center for Responsible Food Business — Corporate
          Engagement Group.” The{" "}
          <a href="https://heartlandpost.com/left-leaning-animal-rights-group-pays-for-anti-pick-n-save-ads/">
            Heartland Post
          </a>{" "}
          previously reported this entry. I checked the original file and
          compared it with the following payments.
        </p>
        <table aria-label="General support payments to CRFB">
          <thead>
            <tr>
              <th>Payer and record</th>
              <th>Reporting period</th>
              <th>Payment</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>
                <a href="https://funders.opengrants.io/recipients/933747535">
                  Open Philanthropy Action Fund
                </a>
              </td>
              <td>2023</td>
              <td>$120,000</td>
            </tr>
            <tr>
              <td>
                <a href="https://apps.irs.gov/pub/epostcard/cor/461008520_202406_990PF_2025052223439410.pdf#page=26">
                  Good Ventures Foundation
                </a>
              </td>
              <td>Year ended June 2024</td>
              <td>$280,000</td>
            </tr>
            <tr>
              <td>
                <a href="https://pdf.guidestar.org/PDF_Images/2024/812/644/2024-812644663-202513209349301211-9.pdf#page=34">
                  Open Philanthropy Action Fund
                </a>
              </td>
              <td>2024</td>
              <td>$100,000</td>
            </tr>
            <tr>
              <td>
                <strong>Total</strong>
              </td>
              <td></td>
              <td>
                <strong>$500,000</strong>
              </td>
            </tr>
          </tbody>
        </table>
        <p>
          All three payments were recorded as general support. The grant
          description explains why the grantmaker supported the organization.
          The tax records describe how the payments were classified. Those
          accounts can both be true.
        </p>
        <p>
          The amounts add up exactly to the recommendation. I found no shared
          grant identifier proving that these were its three installments, so I
          counted the payments once. The directly traceable Good Ventures
          portion is <strong>$280,000</strong>. I found no record identifying
          Moskovitz or Tuna as the source of the other $220,000 or tying any of
          these payments to Kroger airtime.
        </p>
        <p>
          The nonprofit’s{" "}
          <a href="https://philanthropy.org/990/report/933747535/center-for-responsible-food-business">
            2025 return
          </a>{" "}
          reports $1.53 million in revenue and $742,749 in advertising and
          promotion across all its work. That gives a sense of how quickly the
          scale changed. Comparing a prior year’s revenue with a later campaign
          estimate cannot tell us who financed the expansion.
        </p>
        <h2 id="the-earlier-campaign-explains-why-the-grant-matters">
          The earlier campaign explains why the grant matters
        </h2>
        <p>
          In 2025, CRFB investigated Ahold Delhaize USA, the parent of
          Hannaford, Food Lion and Stop &amp; Shop. Its own report,{" "}
          <a href="https://static1.squarespace.com/static/65282ce86f86554adcd502e6/t/68e95f78f7cbe72bda9ef5ca/1760124792347/Inside%2BFleeman%27s%2BFailures%2B2025%2BReport.pdf">
            <em>Inside Fleeman’s Failures</em>
          </a>
          , explains what drew the group to CEO JJ Fleeman. The company had
          disclosed that it would miss animal welfare commitments. CRFB says it
          raised concerns alongside other organizations and then broadened its
          investigation to labor, safety and management.
        </p>
        <p>
          In the section “Stakeholder Concerns,” CRFB lists itself among the
          groups pressing Ahold over cages. It describes advertising, mailers
          and billboards as part of the wider response to the company’s refusal
          to engage. The report calls for replacing the CEO.
        </p>
        <p>
          By November, shoppers were hearing from a group with a regional name,
          the New England Consumer Alliance. Its{" "}
          <a href="https://web.archive.org/web/20260205031102/https://www.whathappenedtohannaford.com/faq">
            archived FAQ
          </a>{" "}
          says CRFB funded and operated it. The answer about what would solve
          Hannaford’s problems stresses prices, standards and treatment of
          workers and customers. The{" "}
          <a href="https://web.archive.org/web/20260202061212/https://www.whathappenedtohannaford.com/">
            campaign homepage
          </a>{" "}
          also mentions cages. Both facts were available to readers who looked
          for them.
        </p>
        <p>
          On March 3, 2026,{" "}
          <a href="https://mercyforanimals.org/blog/ahold-delhaize-announces-accountability-roadmap-for-cage-free-transition-following-year-long-calls-from-consumers/">
            animal advocates announced an agreement
          </a>
          . Ahold had{" "}
          <a href="https://www.adusa.com/static-files/5c956e2d-6124-4f5b-87d0-994249f22c77">
            already set its 2032 deadline
          </a>
          . Its{" "}
          <a href="https://www.adusa.com/sustainability/animal-welfare/">
            March update
          </a>{" "}
          added measurable targets for 2026 and 2028.
        </p>
        <p>
          The next day, a writer using the name ElliotTep{" "}
          <a href="https://forum.effectivealtruism.org/posts/2wePKArWWr4Xx6Zvf/finally-some-good-news-ahold-delhaize-to-go-cage-free">
            credited CRFB by name
          </a>{" "}
          alongside The Humane League and other groups in a coordinated effort.
          That is a public account by a forum contributor. I could not establish
          the writer’s role in negotiations. CRFB’s own report offers stronger
          evidence of its participation. Neither document establishes an
          agreement to withdraw consumer ads in exchange for concessions.
        </p>
        <h2 id="what-kroger-shoppers-are-told">
          What Kroger shoppers are told
        </h2>
        <p>
          <a href="https://www.prnewswire.com/news-releases/the-humane-league-launches-national-campaign-urging-the-kroger-co-to-publish-roadmap-to-100-cage-free-eggs-302775471.html">
            The Humane League launched its Kroger campaign on May 19, 2026
          </a>
          , the same month CRFB says it began Kroger Hurts Families. The groups
          share a leadership connection. CRFB’s{" "}
          <a href="https://projects.propublica.org/nonprofits/organizations/933747535">
            2025 tax return
          </a>{" "}
          lists Mark Middleton as chair.{" "}
          <a href="https://thehumaneleague.org/our-leadership">
            The Humane League lists him as a director
          </a>
          .
        </p>
        <p>
          WOSU asked Warren whether animal rights were part of the Kroger
          campaign. He drew a distinction between animal rights and animal
          welfare, acknowledged that the campaign raises humane farming issues,
          and identified pricing and surveillance as its main concerns. There is
          a reasonable case for taking that explanation seriously. CRFB’s{" "}
          <a href="https://www.prnewswire.com/news-releases/crfb-report-kroger-overcharging-at-1-in-3-ohio-stores-analyzed-302876505.html">
            Ohio investigation
          </a>{" "}
          drew on government inspection records and reported overcharges at 36
          of 101 stores examined. The campaign also publishes its egg demand.
        </p>
        <p>
          The narrower question is what a viewer learns from the answer to “Who
          is paying?” The campaign names the nonprofit and rules out competing
          grocers. It leaves out the animal welfare purpose of its early funding
          and the institutional connection to a second group pressing Kroger. A
          reader could reasonably consider both relevant.
        </p>
        <h2 id="a-claim-shoppers-can-check">A claim shoppers can check</h2>
        <p>
          The clearest evidence of overstatement concerns the money Kroger makes
          from shoppers’ data. Compare three passages.
        </p>
        <ol type="1">
          <li>
            <strong>
              The <a href="https://www.krogerhurtsfamilies.com/">petition</a>
            </strong>{" "}
            attributes “more than a third” of Kroger’s net income to tracking
            shoppers and selling data.
          </li>
          <li>
            <strong>Farther down the same page</strong>, the claim becomes “Up
            to a third” from selling sensitive personal data. That version drops
            tracking and turns a lower bound into an upper bound.
          </li>
          <li>
            <strong>
              The{" "}
              <a href="https://www.consumerreports.org/media-room/press-releases/2025/05/consumer-reports-investigation-uncovers-krogers-widespread-data-collection-of-loyalty-program-members-to-create-secret-shopper-profiles/">
                Consumer Reports release linked by the campaign
              </a>
            </strong>{" "}
            puts the figure above 35% for Kroger’s entire alternative-profit
            business. It identifies precision marketing as one part of that
            business.
          </li>
        </ol>
        <p>
          Kroger’s figures show why this matters. For fiscal 2024, the latest
          full year when Consumer Reports published in May 2025, Kroger reported{" "}
          <a href="https://ir.kroger.com/news/news-details/2025/Kroger-Reports-Fourth-Quarter-and-Full-Year-2024-Results-Announces-Guidance-for-2025/default.aspx?ftag=MSFd61514f">
            $1.35 billion in operating profit from alternative businesses
          </a>
          . Its{" "}
          <a href="https://www.sec.gov/Archives/edgar/data/56873/000110465926060267/tm2614116d1_ars.pdf#page=142">
            annual report
          </a>{" "}
          shows $3.849 billion in total operating profit and $2.665 billion in
          net earnings attributable to Kroger for that year.
        </p>
        <blockquote>
          <p>
            <strong>$1.350 billion ÷ $3.849 billion = 35.1%</strong>
            <br />
            That is the share of operating profit from all alternative
            businesses. The data-sales share of net income remains unknown.
          </p>
        </blockquote>
        <p>
          The 35.1% is my calculation. I could not verify how Consumer Reports
          arrived at its percentage. Selling targeted advertising, providing
          analytics and selling customer information are different activities.
          Kroger can use purchase histories to show an ad and measure sales
          without handing the advertiser a shopper’s file. CRFB’s{" "}
          <a href="https://www.krogerhurtsfamilies.com/blog/surveillance-pricing">
            own longer explanation
          </a>{" "}
          says its data and advertising business <em>helped</em> generate the
          broader profit figure. The petition gives readers a certainty its
          citation cannot support.
        </p>
        <h2 id="where-the-trail-ends">Where the trail ends</h2>
        <p>
          There is a documented history of animal welfare funding and a previous
          campaign in which CRFB explicitly connected a missed cage-free pledge
          with broader corporate pressure. There is also a specific, checkable
          example of the Kroger campaign overstating what its source
          establishes. Neither finding settles the organizers’ private motives.
        </p>
        <p>
          The most useful missing record is a funding breakdown for the 2026
          effort. Until that emerges, the answer to who paid for the commercial
          is CRFB. Who supplied the money for this particular campaign remains
          an open question.
        </p>
        <hr />
        <h3 id="how-to-check-the-records">How to check the records</h3>
        <p>
          I reviewed these sources on January 1, 2027. The{" "}
          <a href="https://coefficientgiving.org/grant-publishing-process/">
            grantmaker’s publishing page
          </a>{" "}
          links to a CSV. In the copy reviewed, the CRFB grant is record 1,953
          of 2,714, counting parsed records after the header. The wording and
          category come from that file. The{" "}
          <a href="https://funders.opengrants.io/recipients/933747535">
            donor-side index
          </a>{" "}
          identifies the 2023 Action Fund payment under filing
          202403209349313635. I checked the other two amounts against the linked
          tax returns. The Good Ventures return identifies the recipient by name
          and Bethlehem, Pennsylvania address. The Action Fund’s 2024 Schedule I
          includes CRFB’s tax ID.
        </p>
      </div>
    </Investigation>
  );
}
