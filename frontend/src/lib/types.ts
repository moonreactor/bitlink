import type { VerificationType } from "@/lib/verification";

export type SocialIconStyle = "brand" | "mono";

export type Theme = {
  preset: string;
  background_color: string;
  background_image: string | null;
  button_color: string;
  button_text_color: string;
  button_style: string;
  font_family: string;
  text_color: string;
  /** brand = official colors; mono = single color for all social logos */
  social_icon_style: SocialIconStyle;
  /** Used when social_icon_style is mono */
  social_icon_color: string;
  /** Second color: background becomes a gradient from background_color to this. */
  background_gradient_to?: string | null;
  button_variant?: ButtonVariant;
};

/** solid = filled; outline = border + text in button_color; glass = translucent blur; hard = offset shadow. */
export type ButtonVariant = "solid" | "outline" | "glass" | "hard";

export type LinkType = "url" | "youtube" | "spotify" | "header" | "contact" | "release";

/** A song/album on every store (link_type "release"). */
export type ReleasePlatform = { key: string; label: string; url: string };
export type Release = {
  title: string | null;
  artist: string | null;
  kind: "song" | "album";
  artwork_url: string | null;
  platforms: ReleasePlatform[];
  has_preview: boolean;
};
export type SectionLayout = "list" | "grid";

/** A titled, orderable group of links. `position` shares the page order with loose links. */
export type LinkSection = {
  id: string;
  title: string;
  layout: SectionLayout;
  position: number;
  created_at: string;
  updated_at: string;
};

export type PublicSection = { id: string; title: string; layout: SectionLayout };

export type Profile = {
  id: string;
  username: string;
  display_name: string;
  bio: string | null;
  avatar_url: string | null;
  theme_json: Theme;
  seo_title: string | null;
  seo_description: string | null;
  remove_branding: boolean;
  is_verified: boolean;
  verification_type: VerificationType | null;
  verified_at: string | null;
  show_email_capture: boolean;
  show_phone_capture: boolean;
  tip_jar_enabled: boolean;
  tip_jar_url: string | null;
  tip_jar_label: string;
  google_analytics_id: string | null;
  meta_pixel_id: string | null;
  qr_fg_color: string;
  qr_bg_color: string;
  qr_logo_enabled: boolean;
  background_music_url: string | null;
  background_music_enabled: boolean;
  background_music_video_id: string | null;
  has_profile_lock: boolean;
  redirect_link_id: string | null;
  custom_domain: string | null;
  custom_domain_verified: boolean;
  custom_domain_verify_token: string | null;
  language: "en" | "es" | "pt" | "id" | "fr" | "tr" | null;
  discoverable: boolean;
  is_suspicious: boolean;
  suspicious_at: string | null;
  suspicious_note: string | null;
  suspicious_reason: string | null;
  suspicious_reason_text: string | null;
  created_at: string;
  updated_at: string;
};

export type DomainInfo = {
  custom_domain: string | null;
  custom_domain_verified: boolean;
  custom_domain_verify_token: string | null;
  txt_hostnames: string[];
  cname_target: string | null;
};

export type ProductItem = {
  id: string;
  title: string;
  description: string | null;
  price_label: string | null;
  checkout_url: string;
  thumbnail_url: string | null;
  position: number;
  is_active: boolean;
  created_at: string;
  updated_at: string;
};

export type PublicProduct = {
  id: string;
  title: string;
  description: string | null;
  price_label: string | null;
  checkout_url: string;
  thumbnail_url: string | null;
};

export type LinkDisplay = "button" | "icon";

export type LinkItem = {
  id: string;
  title: string;
  url: string;
  link_type: LinkType;
  display: LinkDisplay;
  section_id: string | null;
  thumbnail_url: string | null;
  icon: string | null;
  animation: string;
  is_active: boolean;
  is_featured: boolean;
  position: number;
  visible_from: string | null;
  visible_until: string | null;
  has_lock: boolean;
  release?: Release | null;
  created_at: string;
  updated_at: string;
};

export type LinkEmbed = {
  provider: string;
  id: string;
  kind?: string;
  embed_url: string;
};

export type PublicLink = {
  id: string;
  title: string;
  url: string | null;
  link_type: LinkType;
  section_id: string | null;
  thumbnail_url: string | null;
  icon: string | null;
  animation: string;
  is_featured: boolean;
  has_lock: boolean;
  embed: LinkEmbed | null;
  release?: Release | null;
};

export type SocialLink = {
  id?: string;
  platform: string;
  url: string;
  position: number;
};

export type PublicProfile = {
  username: string;
  display_name: string;
  bio: string | null;
  avatar_url: string | null;
  theme_json: Theme;
  seo_title: string | null;
  seo_description: string | null;
  remove_branding: boolean;
  is_verified: boolean;
  verification_type: VerificationType | null;
  verified_at: string | null;
  /** Custom domain the owner proved they control. */
  verified_domain: string | null;
  show_email_capture: boolean;
  show_phone_capture: boolean;
  tip_jar_enabled: boolean;
  tip_jar_url: string | null;
  tip_jar_label: string;
  google_analytics_id: string | null;
  meta_pixel_id: string | null;
  is_suspicious?: boolean;
  suspicious_reason?: string | null;
  suspicious_reason_text?: string | null;
  is_locked: boolean;
  redirect_url: string | null;
  background_music_enabled: boolean;
  background_music_video_id: string | null;
  links: PublicLink[];
  sections: PublicSection[];
  social_links: SocialLink[];
  products: PublicProduct[];
  language: "en" | "es" | "pt" | "id" | "fr" | "tr" | null;
  discoverable: boolean;
  created_at: string | null;
  updated_at: string | null;
};

export type PublicDirectoryItem = {
  username: string;
  display_name: string;
  bio: string | null;
  avatar_url: string | null;
  language: "en" | "es" | "pt" | "id" | "fr" | "tr" | null;
  is_verified: boolean;
  verification_type: VerificationType | null;
  updated_at: string;
};

export type AnalyticsSummary = {
  total_views: number;
  total_clicks: number;
  links: {
    link_id: string;
    title: string;
    clicks: number;
    /** Music releases: clicks per store (spotify, appleMusic, …). */
    platforms?: { platform: string; clicks: number }[];
  }[];
  devices: { device: string; count: number }[];
  referrers: { referrer: string; count: number }[];
  countries: { country: string; count: number }[];
  daily: { date: string; views: number; clicks: number }[];
};

export type Subscriber = {
  id: string;
  email: string | null;
  phone: string | null;
  created_at: string;
};

export type ShortLinkItem = {
  id: string;
  code: string;
  title: string | null;
  destination_url: string;
  final_url: string;
  short_url: string;
  utm_source: string | null;
  utm_medium: string | null;
  utm_campaign: string | null;
  utm_term: string | null;
  utm_content: string | null;
  rule_mobile_url: string | null;
  rule_desktop_url: string | null;
  geo_rules: Record<string, string> | null;
  is_active: boolean;
  clicks: number;
  created_at: string;
  updated_at: string;
};

export type TokenResponse = {
  access_token: string;
  refresh_token: string;
  token_type: string;
};

export type AuthUser = {
  id: string;
  email: string;
  is_active: boolean;
  is_superuser: boolean;
  api_access_enabled: boolean;
  created_at: string;
};

export type ApiKeyItem = {
  id: string;
  name: string;
  prefix: string;
  last_used_at: string | null;
  created_at: string;
};

export type ApiKeyCreated = ApiKeyItem & {
  key: string;
};

export type AdminDailyStat = {
  date: string;
  users: number;
  views: number;
  clicks: number;
};

export type AdminTopProfile = {
  user_id: string;
  username: string;
  display_name: string;
  views: number;
  clicks: number;
  links_count: number;
};

export type AdminReferralSource = {
  username: string;
  cta_clicks: number;
  signups: number;
};

export type AdminMetrics = {
  total_users: number;
  active_users: number;
  superusers: number;
  total_profiles: number;
  total_links: number;
  active_links: number;
  total_views: number;
  total_clicks: number;
  total_subscribers: number;
  new_users_7d: number;
  new_users_30d: number;
  views_7d: number;
  clicks_7d: number;
  cta_clicks_total: number;
  cta_clicks_7d: number;
  referred_signups_total: number;
  referred_signups_7d: number;
  daily: AdminDailyStat[];
  top_profiles: AdminTopProfile[];
  top_referral_sources: AdminReferralSource[];
};

export type AdminUserListItem = {
  id: string;
  email: string;
  is_active: boolean;
  is_superuser: boolean;
  created_at: string;
  username: string | null;
  display_name: string | null;
  is_suspicious: boolean;
  referred_by_username: string | null;
  links_count: number;
  views_count: number;
  clicks_count: number;
  subscribers_count: number;
};

export type AdminUserListResponse = {
  items: AdminUserListItem[];
  total: number;
  page: number;
  page_size: number;
};

export type AdminLinkItem = {
  id: string;
  title: string;
  url: string;
  is_active: boolean;
  is_featured: boolean;
  position: number;
  created_at: string;
  clicks_count: number;
  username: string | null;
  user_id: string | null;
  profile_id: string;
};

export type AdminUserDetail = {
  id: string;
  email: string;
  is_active: boolean;
  is_superuser: boolean;
  api_access_enabled: boolean;
  created_at: string;
  username: string | null;
  display_name: string | null;
  bio: string | null;
  avatar_url: string | null;
  is_verified: boolean;
  verification_type: VerificationType | null;
  verified_at: string | null;
  verified_by_email: string | null;
  verification_note: string | null;
  verification_history: AdminVerificationEvent[];
  pending_verification_request_id: string | null;
  is_suspicious: boolean;
  suspicious_at: string | null;
  suspicious_note: string | null;
  suspicious_reason: string | null;
  suspicious_reason_text: string | null;
  referred_by_username: string | null;
  profile_id: string | null;
  links_count: number;
  views_count: number;
  clicks_count: number;
  subscribers_count: number;
  links: AdminLinkItem[];
};

export type AdminLinkListResponse = {
  items: AdminLinkItem[];
  total: number;
  page: number;
  page_size: number;
};

export type ShortenerFunnelStep = { event: string; events: number; visitors: number };

export type ShortenerFunnel = {
  days: number;
  steps: ShortenerFunnelStep[];
  by_source: Record<string, ShortenerFunnelStep[]>;
};

export type ShortLinkStats = {
  days: number;
  total: number;
  daily: { date: string; clicks: number }[];
  countries: { label: string; count: number }[];
  devices: { label: string; count: number }[];
  referrers: { label: string; count: number }[];
};

export type ReportReason =
  | "phishing"
  | "malware"
  | "scam"
  | "spam"
  | "adult"
  | "illegal"
  | "impersonation"
  | "other";
export type ReportStatus = "pending" | "resolved" | "dismissed";

export type AdminReportItem = {
  id: string;
  target_type: "profile" | "link" | "short_link";
  target_label: string;
  target_url: string | null;
  username: string | null;
  owner_user_id: string | null;
  link_id: string | null;
  short_link_id: string | null;
  target_active: boolean | null;
  reason: ReportReason;
  details: string | null;
  status: ReportStatus;
  resolution_note: string | null;
  resolved_at: string | null;
  resolved_by_email: string | null;
  created_at: string;
  reports_for_target: number;
  impersonates_username: string | null;
  impersonates_user_id: string | null;
};

export type AdminReportListResponse = {
  items: AdminReportItem[];
  total: number;
  page: number;
  page_size: number;
  pending: number;
  resolved: number;
  dismissed: number;
};

export type AdminVerificationEvent = {
  id: string;
  action: "verified" | "type_changed" | "revoked" | "auto_revoked";
  verification_type: VerificationType | null;
  actor_email: string | null;
  note: string | null;
  created_at: string;
};

export type VerificationRequestStatus = "pending" | "approved" | "rejected";

export type AdminVerificationSignals = {
  account_age_days: number;
  has_avatar: boolean;
  has_bio: boolean;
  verified_domain: string | null;
  social_profiles: string[];
  links_count: number;
  views_count: number;
  clicks_count: number;
  subscribers_count: number;
  reports_total: number;
  reports_pending: number;
  is_suspicious: boolean;
  previously_revoked: number;
};

export type AdminVerificationRequestItem = {
  id: string;
  profile_id: string;
  user_id: string;
  username: string;
  display_name: string;
  avatar_url: string | null;
  is_verified: boolean;
  verification_type: VerificationType;
  source: "user" | "auto";
  reason: string | null;
  evidence_urls: string[];
  proof_code: string;
  proof_results: ProofResult[] | null;
  status: VerificationRequestStatus;
  decision_note: string | null;
  reviewed_by_email: string | null;
  reviewed_at: string | null;
  created_at: string;
  signals: AdminVerificationSignals;
};

export type AdminVerificationRequestList = {
  items: AdminVerificationRequestItem[];
  total: number;
  page: number;
  page_size: number;
  pending: number;
  approved: number;
  rejected: number;
};

export type ShowcaseAnswer = "accepted" | "declined";

export type AdminShowcaseItem = {
  user_id: string;
  profile_id: string;
  email: string;
  username: string;
  display_name: string;
  avatar_url: string | null;
  is_verified: boolean;
  verification_type: string | null;
  verified_at: string | null;
  answer: ShowcaseAnswer | null;
  answered_at: string | null;
  history: { answer: ShowcaseAnswer; created_at: string; ip: string | null }[];
  asked_count: number;
  last_asked_at: string | null;
  last_asked_kind: "verification_approved" | "showcase_invite" | null;
  last_asked_status: string | null;
};

export type AdminShowcaseList = {
  items: AdminShowcaseItem[];
  total: number;
  page: number;
  page_size: number;
  accepted: number;
  declined: number;
  unanswered: number;
};

export type ProofResult = {
  kind: "page" | "dns";
  target: string;
  found: boolean;
  error: string | null;
  checked_at: string;
};

export type VerificationRequirementKey =
  | "avatar"
  | "bio"
  | "social_profile"
  | "account_age"
  | "not_flagged"
  | "custom_domain";

export type MyVerification = {
  is_verified: boolean;
  verification_type: VerificationType | null;
  verified_at: string | null;
  proof_code: string;
  requirements: { key: VerificationRequirementKey; met: boolean; required: boolean }[];
  can_request: boolean;
  blocked_reason: "requirements" | "pending" | "cooldown" | "verified" | "flagged" | null;
  cooldown_until: string | null;
  latest_request: {
    id: string;
    status: VerificationRequestStatus;
    source: "user" | "auto";
    verification_type: VerificationType;
    created_at: string;
    reviewed_at: string | null;
    decision_note: string | null;
    proof_results: ProofResult[] | null;
  } | null;
};

export type IdentityAlert = {
  id: string;
  kind: "blocked_username" | "blocked_display_name" | "reported_lookalike";
  subject: string;
  report_reason: string | null;
  seen: boolean;
  created_at: string;
};

export type IdentityAlertList = { items: IdentityAlert[]; unseen: number };
