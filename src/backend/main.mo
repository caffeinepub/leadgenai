import Array "mo:base/Array";
import Time "mo:base/Time";
import Text "mo:base/Text";

actor {

  // ---- Types ----

  public type Lead = {
    id: Nat;
    name: Text;
    company: Text;
    title: Text;
    email: Text;
    industry: Text;
    companySize: Text;
    location: Text;
    intentScore: Nat;
    enrichmentStatus: Text;
    createdAt: Int;
  };

  public type Campaign = {
    id: Nat;
    name: Text;
    channel: Text;
    status: Text;
    leadsCount: Nat;
    openRate: Nat;
    replyRate: Nat;
  };

  public type ICPProfile = {
    id: Nat;
    name: Text;
    industries: [Text];
    companySizes: [Text];
    locations: [Text];
  };

  public type AIQuery = {
    id: Nat;
    queryText: Text;
    response: Text;
    createdAt: Int;
  };

  // ---- State ----

  stable var leads : [Lead] = [
    {id=1; name="Sarah Johnson"; company="Acme Corp"; title="VP Sales"; email="sarah@acme.com"; industry="SaaS"; companySize="201-500"; location="San Francisco, CA"; intentScore=92; enrichmentStatus="enriched"; createdAt=0},
    {id=2; name="Michael Chen"; company="TechFlow Inc"; title="CTO"; email="mchen@techflow.io"; industry="FinTech"; companySize="51-200"; location="New York, NY"; intentScore=87; enrichmentStatus="enriched"; createdAt=0},
    {id=3; name="Emily Rodriguez"; company="DataVault"; title="Head of Growth"; email="emily@datavault.com"; industry="Data Analytics"; companySize="11-50"; location="Austin, TX"; intentScore=78; enrichmentStatus="enriched"; createdAt=0},
    {id=4; name="James Williams"; company="CloudMatrix"; title="CEO"; email="james@cloudmatrix.co"; industry="Cloud Infrastructure"; companySize="201-500"; location="Seattle, WA"; intentScore=95; enrichmentStatus="enriched"; createdAt=0},
    {id=5; name="Priya Patel"; company="NexGen AI"; title="Director of Marketing"; email="priya@nexgenai.com"; industry="AI/ML"; companySize="51-200"; location="Boston, MA"; intentScore=83; enrichmentStatus="enriched"; createdAt=0},
    {id=6; name="Robert Kim"; company="HealthSync"; title="VP Product"; email="rkim@healthsync.com"; industry="HealthTech"; companySize="501-1000"; location="Chicago, IL"; intentScore=71; enrichmentStatus="partial"; createdAt=0},
    {id=7; name="Amanda Foster"; company="RetailEdge"; title="CMO"; email="afoster@retailedge.com"; industry="E-commerce"; companySize="201-500"; location="Los Angeles, CA"; intentScore=65; enrichmentStatus="partial"; createdAt=0},
    {id=8; name="David Martinez"; company="SecureNet"; title="CISO"; email="dmartinez@securenet.io"; industry="Cybersecurity"; companySize="51-200"; location="Denver, CO"; intentScore=88; enrichmentStatus="enriched"; createdAt=0},
    {id=9; name="Jessica Lee"; company="EduTech Pro"; title="Head of Sales"; email="jlee@edutechpro.com"; industry="EdTech"; companySize="11-50"; location="Miami, FL"; intentScore=59; enrichmentStatus="pending"; createdAt=0},
    {id=10; name="Thomas Anderson"; company="LogiChain"; title="COO"; email="tanderson@logichain.com"; industry="Supply Chain"; companySize="1001-5000"; location="Dallas, TX"; intentScore=76; enrichmentStatus="enriched"; createdAt=0},
    {id=11; name="Nina Sharma"; company="PayRoute"; title="VP Engineering"; email="nsharma@payroute.com"; industry="FinTech"; companySize="51-200"; location="San Jose, CA"; intentScore=90; enrichmentStatus="enriched"; createdAt=0},
    {id=12; name="Chris Brown"; company="MarketPulse"; title="Growth Lead"; email="cbrown@marketpulse.io"; industry="MarTech"; companySize="11-50"; location="Nashville, TN"; intentScore=67; enrichmentStatus="partial"; createdAt=0},
    {id=13; name="Laura White"; company="OptiOps"; title="CEO"; email="lwhite@optiops.com"; industry="Operations SaaS"; companySize="11-50"; location="Portland, OR"; intentScore=82; enrichmentStatus="enriched"; createdAt=0},
    {id=14; name="Kevin Zhang"; company="InfraCloud"; title="VP Sales"; email="kzhang@infracloud.net"; industry="Cloud Infrastructure"; companySize="201-500"; location="San Francisco, CA"; intentScore=94; enrichmentStatus="enriched"; createdAt=0},
    {id=15; name="Megan Torres"; company="BioSync"; title="Head of Revenue"; email="mtorres@biosync.bio"; industry="BioTech"; companySize="51-200"; location="San Diego, CA"; intentScore=73; enrichmentStatus="partial"; createdAt=0},
    {id=16; name="Alex Johnson"; company="SalesBoost"; title="SDR Manager"; email="ajohnson@salesboost.com"; industry="SaaS"; companySize="51-200"; location="Atlanta, GA"; intentScore=80; enrichmentStatus="enriched"; createdAt=0},
    {id=17; name="Rachel Green"; company="AutoDesk Pro"; title="CRO"; email="rgreen@autodeskpro.com"; industry="Engineering SaaS"; companySize="1001-5000"; location="Raleigh, NC"; intentScore=85; enrichmentStatus="enriched"; createdAt=0},
    {id=18; name="Marcus Hill"; company="StreamFlow"; title="CMO"; email="mhill@streamflow.tv"; industry="Media Tech"; companySize="201-500"; location="Los Angeles, CA"; intentScore=61; enrichmentStatus="pending"; createdAt=0},
    {id=19; name="Sophie Clark"; company="LegalEdge"; title="VP Partnerships"; email="sclark@legaledge.com"; industry="LegalTech"; companySize="11-50"; location="New York, NY"; intentScore=77; enrichmentStatus="enriched"; createdAt=0},
    {id=20; name="Derek Wilson"; company="PropTech360"; title="Co-Founder"; email="dwilson@proptech360.com"; industry="PropTech"; companySize="11-50"; location="Phoenix, AZ"; intentScore=69; enrichmentStatus="partial"; createdAt=0}
  ];

  stable var campaigns : [Campaign] = [
    {id=1; name="Q1 SaaS Outbound"; channel="email"; status="active"; leadsCount=342; openRate=38; replyRate=12},
    {id=2; name="FinTech Decision Makers"; channel="linkedin"; status="active"; leadsCount=187; openRate=52; replyRate=18},
    {id=3; name="Cloud Re-engagement"; channel="email"; status="paused"; leadsCount=95; openRate=29; replyRate=7}
  ];

  stable var icpProfiles : [ICPProfile] = [
    {id=1; name="Mid-Market SaaS Buyers"; industries=["SaaS","FinTech","Cloud Infrastructure"]; companySizes=["51-200","201-500"]; locations=["San Francisco, CA","New York, NY","Austin, TX"]}
  ];

  stable var aiQueries : [AIQuery] = [];
  stable var currentPlan : Text = "growth";
  stable var creditsRemaining : Nat = 850;
  stable var nextLeadId : Nat = 21;
  stable var nextCampaignId : Nat = 4;
  stable var nextICPId : Nat = 2;
  stable var nextQueryId : Nat = 1;

  // ---- Leads ----

  public query func getLeads() : async [Lead] {
    leads
  };

  public func addLead(name: Text, company: Text, title: Text, email: Text, industry: Text, companySize: Text, location: Text) : async Lead {
    let lead : Lead = {
      id = nextLeadId;
      name; company; title; email; industry; companySize; location;
      intentScore = 50;
      enrichmentStatus = "pending";
      createdAt = Time.now();
    };
    nextLeadId += 1;
    leads := Array.append(leads, [lead]);
    lead
  };

  public func enrichLead(id: Nat) : async ?Lead {
    var found : ?Lead = null;
    leads := Array.map<Lead, Lead>(leads, func(l) {
      if (l.id == id) {
        let score = if (l.intentScore + 10 > 100) 100 else l.intentScore + 10;
        let updated : Lead = {
          id = l.id; name = l.name; company = l.company; title = l.title;
          email = l.email; industry = l.industry; companySize = l.companySize;
          location = l.location; intentScore = score;
          enrichmentStatus = "enriched"; createdAt = l.createdAt;
        };
        found := ?updated;
        updated
      } else l
    });
    found
  };

  // ---- Campaigns ----

  public query func getCampaigns() : async [Campaign] {
    campaigns
  };

  public func addCampaign(name: Text, channel: Text) : async Campaign {
    let c : Campaign = {
      id = nextCampaignId;
      name; channel; status = "draft";
      leadsCount = 0; openRate = 0; replyRate = 0;
    };
    nextCampaignId += 1;
    campaigns := Array.append(campaigns, [c]);
    c
  };

  // ---- ICP Profiles ----

  public query func getICPProfiles() : async [ICPProfile] {
    icpProfiles
  };

  public func addICPProfile(name: Text, industries: [Text], companySizes: [Text], locations: [Text]) : async ICPProfile {
    let p : ICPProfile = {
      id = nextICPId; name; industries; companySizes; locations;
    };
    nextICPId += 1;
    icpProfiles := Array.append(icpProfiles, [p]);
    p
  };

  // ---- AI Queries ----

  public query func getAIQueries() : async [AIQuery] {
    aiQueries
  };

  public func addAIQuery(queryText: Text, response: Text) : async AIQuery {
    let q : AIQuery = {
      id = nextQueryId; queryText; response; createdAt = Time.now();
    };
    nextQueryId += 1;
    aiQueries := Array.append(aiQueries, [q]);
    q
  };

  // ---- Plan ----

  public query func getPlan() : async { plan: Text; credits: Nat } {
    { plan = currentPlan; credits = creditsRemaining }
  };

  public func setPlan(plan: Text) : async () {
    currentPlan := plan;
  };

};
