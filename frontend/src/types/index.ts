export type TicketStatus = 'unverified' | 'new' | 'open' | 'read' | 'in_progress' | 'resolved' | 'closed' | 'rejected' | 'cancelled' | 'spam';
export type TicketPriority = 'low' | 'medium' | 'high' | 'urgent';

export interface Ticket {
  id: string;
  sender_name: string;
  sender_email: string;
  subject: string;
  category: string;
  priority: TicketPriority;
  urgency?: string;
  status: TicketStatus;
  email_status?: 'valid' | 'invalid' | 'bounced';
  app_name?: string;
  os_name?: string;
  app_version?: string;
  message_content?: string;
  content?: string;
  ai_summary?: string;
  ai_draft?: string;
  ai_suggested_reply?: string;
  created_at: string;
  updated_at: string;
}

export interface TicketEvent {
  id: number;
  message_id: string;
  actor: string;
  action: string;
  details?: string;
  created_at: string;
}

export interface TicketReply {
  id: string;
  message_id: string;
  admin_name: string;
  reply_content: string;
  sent_at: string;
}

export interface TicketDetailResponse {
  success: boolean;
  ticket: Ticket;
  events: TicketEvent[];
  replies: TicketReply[];
}

export interface CommentItem {
  id: string;
  post_id: string;
  post_type?: 'bizce' | 'aniltilar' | 'guncel' | string;
  post_slug?: string;
  author_name: string;
  author_email: string;
  content: string;
  status: 'pending' | 'approved' | 'rejected' | 'unverified';
  created_at: string;
}

export interface Subscriber {
  id: string;
  email: string;
  status?: string;
  is_verified: boolean;
  kvkk_consent?: boolean;
  unsubscribed_at?: string;
  preferences?: string;
  categories?: string[];
  created_at: string;
}

export interface AdminUser {
  id: string;
  username: string;
  name: string;
  role: 'super_admin' | 'moderator' | 'SUPER_ADMIN' | 'CONTENT_EDITOR' | 'SUPPORT_AGENT';
}

export interface BlogChannel {
  id: string;
  slug: string;
  name_tr: string;
  name_en?: string;
  name_ar?: string;
  description_tr?: string;
  description_en?: string;
  description_ar?: string;
  icon?: string;
  display_order?: number;
  is_active?: boolean | number;
}

export interface BlogPost {
  id: string;
  channel_id: string;
  channel_name?: string;
  channel_slug?: string;
  slug: string;
  title_tr: string;
  title_en?: string;
  title_ar?: string;
  content_tr: string;
  content_en?: string;
  content_ar?: string;
  summary_tr?: string;
  summary_en?: string;
  summary_ar?: string;
  cover_image?: string;
  video_url?: string;
  meta_keywords?: string;
  author_name?: string;
  status: 'draft' | 'scheduled' | 'published' | 'archived' | 'unpublished' | 'trash';
  views_count?: number;
  published_at?: string;
  created_at?: string;
}

export interface LayoutBlock {
  block_id: string;
  block_type: string;
  order: number;
  schema_version: number;
  payload: Record<string, any>;
}

export interface PostFormData {
  channel_id: string;
  slug: string;
  title_tr: string;
  title_en: string;
  title_ar: string;
  content_tr: string;
  content_en: string;
  content_ar: string;
  summary_tr: string;
  summary_en: string;
  summary_ar: string;
  cover_image: string;
  video_url?: string;
  meta_keywords: string;
  status: 'draft' | 'published' | 'unpublished' | 'trash';
  blocks?: LayoutBlock[];
}

export interface AppVersion {
  id: string;
  app_id: string;
  version_name: string;
  version_code?: number;
  changelog_tr?: string;
  changelog_en?: string;
  changelog_ar?: string;
  download_url: string;
  platform?: string;
  file_size_mb?: number;
  is_mandatory?: boolean;
  released_at?: string;
}

export interface AppStoreLinks {
  google_play?: string;
  app_store?: string;
  github?: string;
  google_drive?: string;
  web_url?: string;
  windows_store?: string;
  direct_apk?: string;
  guide_url?: string;
}

export interface AppFeatureCard {
  id?: string;
  icon: string;
  title_tr: string;
  title_en?: string;
  title_ar?: string;
  description_tr: string;
  description_en?: string;
  description_ar?: string;
  desc_tr?: string;
  desc_en?: string;
  desc_ar?: string;
}

export interface AppItem {
  id: string;
  app_id: string;
  slug?: string;
  name?: string;
  name_tr: string;
  name_en?: string;
  name_ar?: string;
  summary_tr?: string;
  summary_en?: string;
  summary_ar?: string;
  tagline_tr?: string;
  tagline_en?: string;
  tagline_ar?: string;
  description?: string;
  description_tr: string;
  description_en?: string;
  description_ar?: string;
  features?: string[];
  features_tr?: string;
  features_en?: string;
  features_ar?: string;
  icon_url?: string;
  cover_url?: string;
  category?: string;
  platform?: string;
  status?: 'active' | 'in_development' | 'planned';
  sort_order?: number;
  display_order?: number;
  is_active?: boolean | number;
  guide_url?: string;
  store_links?: AppStoreLinks;
  store_links_json?: string;
  feature_cards?: AppFeatureCard[];
  feature_cards_json?: string;
  screenshots_json?: string;
  downloads_count?: number;
  latest_version?: string;
  latest_download_url?: string;
  versions?: AppVersion[];
}

export interface SiteTemplate {
  id: string;
  key_name: string;
  content_tr?: string;
  content_en?: string;
  content_ar?: string;
  meta_json?: string;
  is_active?: boolean | number;
}

export interface AdDeviceConfig {
  is_enabled: boolean;
  preset_size: string;
  custom_width?: number | null;
  custom_height?: number | null;
  margin_top: number;
  margin_right: number;
  margin_bottom: number;
  margin_left: number;
  align?: 'center' | 'left' | 'right';
  is_sticky?: boolean;
}

export interface AdPlacementSetting {
  id?: string;
  slot_key: string;
  title: string;
  description?: string;
  ad_client: string;
  ad_slot: string;
  is_enabled: boolean;
  desktop: AdDeviceConfig;
  mobile: AdDeviceConfig;
  target_scope?: 'all' | 'home' | 'blog' | 'apps' | 'corporate' | 'custom';
  target_paths?: string[];
  excluded_paths?: string[];
}

export type AdPageMatrixConfig = Record<string, Record<string, boolean>>;

export type StudioBlockType = 
  | 'hero' 
  | 'rich_text' 
  | 'features_grid' 
  | 'faq_accordion' 
  | 'contact_card' 
  | 'cta_banner' 
  | 'comparison_table' 
  | 'ad_hook';

export interface StudioBlockItem {
  id: string;
  title: string;
  title_tr?: string;
  title_en?: string;
  title_ar?: string;
  text: string;
  text_tr?: string;
  text_en?: string;
  text_ar?: string;
  icon?: string;
  link?: string;
  price?: string;
  price_en?: string;
  price_ar?: string;
  badge?: string;
  badge_en?: string;
  badge_ar?: string;
  highlight?: boolean;
}

export interface StudioBlock {
  id: string;
  type: StudioBlockType;
  title_tr: string;
  title_en?: string;
  title_ar?: string;
  subtitle_tr?: string;
  subtitle_en?: string;
  subtitle_ar?: string;
  content_tr?: string;
  content_en?: string;
  content_ar?: string;
  items?: StudioBlockItem[];
  padding_y?: 'none' | 'sm' | 'md' | 'lg';
  bg_variant?: 'default' | 'surface' | 'gradient' | 'muted';
  border_radius?: 'none' | 'sm' | 'md' | 'lg' | 'full';
  align?: 'left' | 'center' | 'right';
  ad_slot_key?: string;
  app_id?: string;
  badge_text?: string;
  badge_text_en?: string;
  badge_text_ar?: string;
  btn_primary_text?: string;
  btn_primary_text_en?: string;
  btn_primary_text_ar?: string;
  btn_primary_link?: string;
  btn_secondary_text?: string;
  btn_secondary_text_en?: string;
  btn_secondary_text_ar?: string;
  btn_secondary_link?: string;
  bg_image?: string;
  grid_columns?: 2 | 3 | 4;
}

export interface PageRevision {
  id: string;
  timestamp: string;
  formattedDate: string;
  author: string;
  note: string;
  blocks_count: number;
  blocks: StudioBlock[];
}

export interface SitePage {
  id: string;
  slug: string;
  title_tr: string;
  title_en?: string;
  title_ar?: string;
  summary_tr?: string;
  summary_en?: string;
  summary_ar?: string;
  content_tr: string;
  content_en?: string;
  content_ar?: string;
  hero_image?: string;
  meta_json?: string;
  status: 'draft' | 'published' | 'archived';
  display_order?: number;
  is_system?: boolean | number;
  created_at?: string;
  updated_at?: string;
}

export interface PageFormData {
  slug: string;
  title_tr: string;
  title_en: string;
  title_ar: string;
  summary_tr: string;
  summary_en: string;
  summary_ar: string;
  content_tr: string;
  content_en: string;
  content_ar: string;
  hero_image: string;
  meta_json?: string;
  meta_keywords?: string;
  meta_description_tr?: string;
  meta_description_en?: string;
  meta_description_ar?: string;
  status: 'draft' | 'published' | 'archived';
  display_order: number;
}

export interface UnifiedInboxItem {
  id: string;
  type: 'ticket' | 'email' | 'comment';
  title: string;
  sender_name: string;
  sender_email: string;
  snippet: string;
  status: string;
  urgency?: string;
  category?: string;
  target_route: 'tickets' | 'comments';
  created_at: string;
}

export interface UnifiedInboxResponse {
  success: boolean;
  counts: {
    total_unread: number;
    tickets: number;
    emails: number;
    comments: number;
  };
  items: UnifiedInboxItem[];
}

export interface InboxSummaryBlogChannel {
  id: string;
  slug: string;
  name: string;
  icon: string;
  pending: number;    // O: Onay Bekleyen
  unverified: number; // D: Doğrulama Bekleyen
}

export interface InboxSummarySupportCategory {
  key: 'hata' | 'istek' | 'tesekkur' | 'fikir' | 'muhtelif';
  name: string;
  icon: string;
  new: number;        // Y: Yeni
  in_progress: number;// İ: İşlemde
  urgent: number;     // !: Acil
}

export interface InboxSummaryEmailBox {
  key: 'iletisim' | 'destek' | 'sistem' | 'muhtelif';
  name: string;
  address: string;
  icon: string;
  new: number;        // Y: Yeni / Cevap Bekleyen
}

export interface InboxSummaryResponse {
  success: boolean;
  timestamp: string;
  totals: {
    blog_pending: number;
    blog_unverified: number;
    support_new: number;
    support_in_progress: number;
    support_urgent: number;
    email_new: number;
    all_actionable: number;
  };
  blog_channels: InboxSummaryBlogChannel[];
  support_categories: InboxSummarySupportCategory[];
  email_boxes: InboxSummaryEmailBox[];
}

export interface MaintenanceRoute {
  path: string;
  title: string;
  enabled: boolean;
}

export interface MaintenanceConfig {
  global: boolean;
  message: string;
  eta: string;
  routes: MaintenanceRoute[];
  allowed_ips: string[];
}

export interface SiteSettingsData {
  siteTitle: string;
  siteUrl: string;
  senderName: string;
  senderEmail: string;
  turnstileEnabled: boolean;
  pushEnabled: boolean;
  maintenance: MaintenanceConfig;
  maintenanceMode?: boolean;
  analyticsEmbedUrl?: string;
  gaMeasurementId?: string;
}

export interface AnalyticsBreakdownItem {
  name: string;
  code?: string;
  users: number;
  percentage: number;
}

export interface AnalyticsSummaryResponse {
  success: boolean;
  period: 'realtime' | 'today' | '7d' | '30d';
  activeUsers: number;
  pageViews: number;
  sessions: number;
  totalCountries: number;
  totalCities: number;
  countries: AnalyticsBreakdownItem[];
  cities: AnalyticsBreakdownItem[];
  languages?: AnalyticsBreakdownItem[];
  source: 'ga4' | 'cache' | 'unconfigured' | 'error';
  notice?: string;
  lastUpdated: string;
}

export interface CloudflareQuotaItem {
  id: string;
  service: 'Workers' | 'D1' | 'R2' | 'Pages & Assets' | 'Email Routing';
  label: string;
  used: number | null;
  limit: number | null;
  unit: string;
  usedDisplay: string;
  limitDisplay: string;
  percentage: number | null;
  paidAndOverageNote: string;
  behaviorNote: string;
  overageType: 'hard_stop' | 'auto_bill' | 'free';
}

export interface CloudflareQuotasResponse {
  success: boolean;
  source: 'cloudflare' | 'cache' | 'unconfigured' | 'error';
  notice?: string;
  lastUpdated: string;
  accountId: string;
  items: CloudflareQuotaItem[];
}

export interface DownloadsSummaryResponse {
  success: boolean;
  totalDownloads: number;
  apps: { appSlug: string; totalDownloads: number; lastDownloadedAt: string }[];
  versions: { appSlug: string; version: string; downloadCount: number; lastDownloadedAt: string }[];
  lastUpdated: string;
}

export interface TelemetryAppLeagueItem {
  appId: string;
  deviceCount: number;
  totalLaunches: number;
  avgLaunchesPerDevice: number;
  avgRetentionDays: number;
  reinstallCount: number;
}

export interface TelemetryOverviewResponse {
  success: boolean;
  totals: {
    totalDevices: number;
    totalInstallations: number;
    totalLaunches: number;
    unresolvedCrashes: number;
  };
  appLeague: TelemetryAppLeagueItem[];
  crossApp: {
    multiAppBuckets: { twoPlus: number; threePlus: number; fivePlus: number };
    appCorrelations: Record<string, { coAppId: string; sharedDevices: number; percentage: number }[]>;
    topCombinations: { apps: string[]; deviceCount: number }[];
  };
  lastUpdated: string;
}



