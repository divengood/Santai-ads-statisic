
export interface MetaAccount {
  id: string;
  name: string;
  accessToken: string;
  adAccountId: string;
}

export interface AdInsights {
  account_id: string;
  account_name: string;
  spend: number;
  impressions: number;
  clicks: number;
  reach: number;
  conversions: number;
  cpc: number;
  ctr: number;
  cpm: number;
  roas: number;
}

export interface AggregatedStats {
  totalSpend: number;
  totalImpressions: number;
  totalClicks: number;
  totalConversions: number;
  avgCtr: number;
  avgCpc: number;
  avgRoas: number;
}
