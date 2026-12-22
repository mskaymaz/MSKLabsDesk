/**
 * MSKLabsDesk Backend Entry Point
 * Cloudflare Workers + TypeScript API Service
 */

import { handleSupportSubmission, handleSupportVerify } from './routes/support';
import { handleCommentSubmission, handleGetApprovedComments, handleVerifyComment } from './routes/comments';
import { handleSubscribe, handleUnsubscribe } from './routes/subscribe';
import { handleAdminLogin, handleCreateBridgeTicket, handleExchangeBridgeTicket } from './routes/adminAuth';
import { handleAdminGetTickets, handleAdminGetTicketDetail, handleAdminReplyTicket, handleAdminUpdateTicketStatus, handleAdminAnalyzeTicket, handleAdminAnalyzeAllTickets, handleAdminTranslateTicket } from './routes/adminTickets';
import { handleAdminGetComments, handleAdminModerateComment } from './routes/adminComments';
import { handleAdminGetEmailStats } from './routes/adminEmailStats';
import { handleAdminGetSubscribers, handleAdminBroadcastNewsletter, handleAdminGetBroadcastHistory } from './routes/adminBroadcast';
import { handleAdminGetUnifiedInbox, handleAdminGetInboxSummary } from './routes/adminInboxUnified';
import { handleAdminMediaUpload, handleAdminMediaDelete } from './routes/adminMedia';
import { handleAdminGetAnalyticsSummary } from './routes/adminAnalytics';
import { handleAdminGetCloudflareQuotas } from './routes/adminCloudflare';
import { handleDownloadProxy, handleAdminGetDownloadsSummary } from './routes/downloadProxy';
import { handleTelemetryHeartbeat, handleAdminGetTelemetryOverview } from './routes/telemetry';
import { handleAdminTTSGenerate, handleAdminTTSStatus, handleAdminTTSApprove, handleAdminTTSUnpublish, handleAdminTTSRegenerate, handlePublicAudioDelivery } from './routes/adminTts';
import { handleCmsChannels } from './routes/cmsChannels';
import { handleCmsPosts } from './routes/cmsPosts';
import { handleCmsApps } from './routes/cmsApps';
import { handleCmsPages } from './routes/cmsPages';
import { handleCmsTemplates } from './routes/cmsTemplates';
import { handleCmsPublic } from './routes/cmsPublic';
import { EmailEnv, sendEmail } from './utils/email';
import { AIEnv } from './utils/ai';
import { AuthEnv } from './utils/auth';
import { handleInboundEmail } from './services/emailInbound';

export interface Env extends EmailEnv, AIEnv, AuthEnv {
  DB: D1Database;
  MEDIA: R2Bucket;
  GA4_PROPERTY_ID?: string;
  GA4_SERVICE_ACCOUNT_KEY?: string;
  CF_API_TOKEN?: string;
  CF_ACCOUNT_ID?: string;
  GMAIL_BRIDGE_URL?: string;
  GMAIL_BRIDGE_SECRET?: string;
}

export default {
  async fetch(request: Request, env: Env, ctx: ExecutionContext): Promise<Response> {
    const url = new URL(request.url);
    const path = url.pathname;

    const corsHeaders = {
      'Access-Control-Allow-Origin': '*',
      'Access-Control-Allow-Methods': 'GET, POST, PUT, DELETE, OPTIONS',
      'Access-Control-Allow-Headers': 'Content-Type, Authorization',
    };

    if (request.method === 'OPTIONS') {
      return new Response(null, { headers: corsHeaders });
    }

    let response: Response;

    // 1. Kamusal & Destek API Base Endpoint'leri
    if ((path === '/api/comments' || path === '/api/v1/comments') && request.method === 'POST') {
      response = await handleCommentSubmission(request, env, ctx);
    } else if ((path === '/api/comments/verify' || path === '/api/v1/comments/verify') && request.method === 'GET') {
      response = await handleVerifyComment(request, env);
    } else if ((path === '/api/comments' || path === '/api/v1/comments') && request.method === 'GET') {
      response = await handleGetApprovedComments(request, env);
    } else if (path === '/api/health') {
      response = new Response(JSON.stringify({ status: 'ok', service: 'MSKLabsDesk API Engine', timestamp: new Date().toISOString() }), {
        headers: { 'Content-Type': 'application/json; charset=utf-8' },
      });
    } else if (path === '/api/support' && request.method === 'POST') {
      response = await handleSupportSubmission(request, env, ctx);
    } else if ((path === '/api/support/verify' || path === '/api/v1/support/verify') && request.method === 'GET') {
      response = await handleSupportVerify(request, env);
    } else if (path === '/api/subscribe' && request.method === 'POST') {
      response = await handleSubscribe(request, env, ctx);
    } else if (path === '/api/unsubscribe' && request.method === 'POST') {
      response = await handleUnsubscribe(request, env);
    } 
    // 2. Headless CMS Admin API Endpoint'leri
    else if (path.startsWith('/api/admin/channels') || path.startsWith('/api/v1/admin/channels')) {
      response = await handleCmsChannels(request, env);
    } else if (path.startsWith('/api/admin/posts') || path.startsWith('/api/v1/admin/posts') || path === '/api/admin/translate' || path === '/api/v1/admin/translate') {
      response = await handleCmsPosts(request, env);
    } else if (path.startsWith('/api/admin/apps') || path.startsWith('/api/v1/admin/apps')) {
      response = await handleCmsApps(request, env);
    } else if (path.startsWith('/api/admin/pages') || path.startsWith('/api/v1/admin/pages')) {
      response = await handleCmsPages(request, env);
    } else if (
      path.startsWith('/api/admin/templates') || path.startsWith('/api/v1/admin/templates') ||
      path.startsWith('/api/admin/ads') || path.startsWith('/api/v1/admin/ads')
    ) {
      response = await handleCmsTemplates(request, env);
    }
    // 3. Destek & BÃ¼lten Admin API Endpoint'leri
    else if (path === '/api/admin/login' && request.method === 'POST') {
      response = await handleAdminLogin(request, env);
    } else if ((path === '/api/admin/auth/bridge-ticket' || path === '/api/v1/admin/auth/bridge-ticket') && request.method === 'POST') {
      response = await handleCreateBridgeTicket(request, env);
    } else if ((path === '/api/admin/auth/exchange-bridge' || path === '/api/v1/admin/auth/exchange-bridge') && request.method === 'POST') {
      response = await handleExchangeBridgeTicket(request, env);
    } else if ((path === '/api/admin/tickets' || path === '/api/v1/admin/tickets') && request.method === 'GET') {
      response = await handleAdminGetTickets(request, env);
    } else if ((path === '/api/admin/tickets/analyze-all' || path === '/api/v1/admin/tickets/analyze-all') && request.method === 'POST') {
      response = await handleAdminAnalyzeAllTickets(request, env);
    } else if ((path.startsWith('/api/admin/tickets/') || path.startsWith('/api/v1/admin/tickets/')) && path.endsWith('/analyze') && request.method === 'POST') {
      const ticketId = path.split('/')[4];
      response = await handleAdminAnalyzeTicket(ticketId, request, env);
    } else if ((path.startsWith('/api/admin/tickets/') || path.startsWith('/api/v1/admin/tickets/')) && path.endsWith('/reply') && request.method === 'POST') {
      const ticketId = path.split('/')[4];
      response = await handleAdminReplyTicket(ticketId, request, env, ctx);
    } else if ((path.startsWith('/api/admin/tickets/') || path.startsWith('/api/v1/admin/tickets/')) && path.endsWith('/translate') && request.method === 'POST') {
      const ticketId = path.split('/')[4];
      response = await handleAdminTranslateTicket(ticketId, request, env);
    } else if ((path.startsWith('/api/admin/tickets/') || path.startsWith('/api/v1/admin/tickets/')) && path.endsWith('/status') && request.method === 'POST') {
      const ticketId = path.split('/')[4];
      response = await handleAdminUpdateTicketStatus(ticketId, request, env);
    } else if ((path.startsWith('/api/admin/tickets/') || path.startsWith('/api/v1/admin/tickets/')) && request.method === 'GET') {
      const ticketId = path.split('/')[4];
      response = await handleAdminGetTicketDetail(ticketId, request, env);
    } else if ((path === '/api/admin/comments' || path === '/api/v1/admin/comments') && request.method === 'GET') {
      response = await handleAdminGetComments(request, env);
    } else if ((path.startsWith('/api/admin/comments/') || path.startsWith('/api/v1/admin/comments/')) && path.endsWith('/moderate') && request.method === 'POST') {
      const commentId = path.split('/')[4];
      response = await handleAdminModerateComment(commentId, request, env);
    } else if ((path === '/api/admin/subscribers' || path === '/api/v1/admin/subscribers') && request.method === 'GET') {
      response = await handleAdminGetSubscribers(request, env);
    } else if ((path === '/api/admin/email-stats' || path === '/api/v1/admin/email-stats') && request.method === 'GET') {
      response = await handleAdminGetEmailStats(request, env);
    } else if ((path === '/api/admin/broadcast' || path === '/api/v1/admin/broadcast') && request.method === 'POST') {
      response = await handleAdminBroadcastNewsletter(request, env, ctx);
    } else if ((path === '/api/admin/broadcast/history' || path === '/api/v1/admin/broadcast/history') && request.method === 'GET') {
      response = await handleAdminGetBroadcastHistory(request, env);
    } else if ((path === '/api/v1/inbox/unified' || path === '/api/admin/inbox/unified') && request.method === 'GET') {
      response = await handleAdminGetUnifiedInbox(request, env);
    } else if ((path === '/api/v1/inbox/summary' || path === '/api/admin/inbox/summary') && request.method === 'GET') {
      response = await handleAdminGetInboxSummary(request, env);
    } else if (path.startsWith('/dl/')) {
      response = await handleDownloadProxy(request, env, ctx);
    } else if ((path === '/api/v1/admin/analytics/summary' || path === '/api/admin/analytics/summary') && request.method === 'GET') {
      response = await handleAdminGetAnalyticsSummary(request, env);
    } else if ((path === '/api/v1/admin/cloudflare/quotas' || path === '/api/admin/cloudflare/quotas') && request.method === 'GET') {
      response = await handleAdminGetCloudflareQuotas(request, env);
    } else if ((path === '/api/v1/admin/downloads/summary' || path === '/api/admin/downloads/summary') && request.method === 'GET') {
      response = await handleAdminGetDownloadsSummary(request, env);
    } else if (path === '/api/v1/telemetry/heartbeat' && request.method === 'POST') {
      response = await handleTelemetryHeartbeat(request, env);
    } else if ((path === '/api/v1/admin/telemetry/overview' || path === '/api/admin/telemetry/overview') && request.method === 'GET') {
      response = await handleAdminGetTelemetryOverview(request, env);
    } else if ((path === '/api/v1/admin/media/upload' || path === '/api/admin/media/upload') && request.method === 'POST') {
      response = await handleAdminMediaUpload(request, env);
    } else if ((path.startsWith('/api/v1/admin/media/') || path.startsWith('/api/admin/media/')) && request.method === 'DELETE') {
      const keyParam = path.startsWith('/api/v1/admin/media/') ? path.substring('/api/v1/admin/media/'.length) : path.substring('/api/admin/media/'.length);
      response = await handleAdminMediaDelete(keyParam, request, env);
    } else if ((path === '/api/v1/admin/tts/generate' || path === '/api/admin/tts/generate') && request.method === 'POST') {
      response = await handleAdminTTSGenerate(request, env);
    } else if ((path === '/api/v1/admin/tts/regenerate' || path === '/api/admin/tts/regenerate') && request.method === 'POST') {
      response = await handleAdminTTSRegenerate(request, env);
    } else if ((path.startsWith('/api/v1/admin/tts/status/') || path.startsWith('/api/admin/tts/status/')) && request.method === 'GET') {
      const postIdParam = path.startsWith('/api/v1/admin/tts/status/') ? path.substring('/api/v1/admin/tts/status/'.length) : path.substring('/api/admin/tts/status/'.length);
      response = await handleAdminTTSStatus(postIdParam, request, env);
    } else if ((path === '/api/v1/admin/tts/approve' || path === '/api/admin/tts/approve') && request.method === 'POST') {
      response = await handleAdminTTSApprove(request, env);
    } else if ((path === '/api/v1/admin/tts/unpublish' || path === '/api/admin/tts/unpublish') && request.method === 'POST') {
      response = await handleAdminTTSUnpublish(request, env);
    } else if ((path.startsWith('/api/v1/public/audio/') || path.startsWith('/api/public/audio/')) && request.method === 'GET') {
      const parts = path.split('/').filter(Boolean);
      const audioIdx = parts.indexOf('audio');
      const param1 = parts[audioIdx + 1];
      const param2 = parts[audioIdx + 2];

      if (param2) {
        const postId = parseInt(param1, 10);
        response = await handlePublicAudioDelivery(request, env, { postId, language: param2 });
      } else if (param1) {
        const audioId = parseInt(param1, 10);
        response = await handlePublicAudioDelivery(request, env, { audioId });
      } else {
        response = new Response(JSON.stringify({ error: 'GeÃ§ersiz audio parametreleri.' }), { status: 400 });
      }
    } 
    // 4. Kamusal Headless CMS Public API V1 Fallback
    else if (path.startsWith('/api/v1/')) {
      response = await handleCmsPublic(request, env);
    } else {
      response = new Response(JSON.stringify({ error: 'Endpoint bulunamadÄ±.' }), { status: 404, headers: { 'Content-Type': 'application/json' } });
    }

    try {
      Object.entries(corsHeaders).forEach(([k, v]) => response.headers.set(k, v));
      return response;
    } catch {
      const newHeaders = new Headers(response.headers);
      Object.entries(corsHeaders).forEach(([k, v]) => newHeaders.set(k, v));
      return new Response(response.body, {
        status: response.status,
        statusText: response.statusText,
        headers: newHeaders,
      });
    }
  },

  async email(message: any, env: Env, ctx: ExecutionContext): Promise<void> {
    await handleInboundEmail(message, env, ctx);
  },

  async scheduled(controller: any, env: Env, ctx: ExecutionContext): Promise<void> {
    try {
      const { results } = await env.DB.prepare(
        "SELECT * FROM email_queue WHERE status = 'pending' ORDER BY scheduled_at ASC LIMIT 25"
      ).all<any>();

      if (results && results.length > 0) {
        for (const item of results) {
          try {
            const res = await sendEmail({
              to: item.recipient_email,
              toName: item.recipient_name,
              subject: item.subject,
              html: item.body_html,
              emailType: item.email_type,
            }, env);

            if (res.success) {
              await env.DB.prepare("UPDATE email_queue SET status = 'sent', sent_at = CURRENT_TIMESTAMP WHERE id = ?").bind(item.id).run();
            } else {
              await env.DB.prepare("UPDATE email_queue SET attempts = attempts + 1, error_message = ? WHERE id = ?").bind(res.error || 'Send failed', item.id).run();
            }
          } catch (itemErr: any) {
            await env.DB.prepare("UPDATE email_queue SET attempts = attempts + 1, error_message = ? WHERE id = ?").bind(itemErr.message || 'Error', item.id).run();
          }
        }
      }
    } catch (queueErr) {
      console.error('[CRON EMAIL QUEUE ERROR]', queueErr);
    }
  },
};
