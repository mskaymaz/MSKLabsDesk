/**
 * MSKLabsDesk — Blog Yorum API Endpoints (POST & GET /api/comments, GET /api/comments/verify)
 */

import { EmailEnv, sendEmail, escapeHtml, getPublicVerifyBaseUrl } from '../utils/email';

export interface CommentPayload {
  post_type: 'bizce' | 'aniltilar' | 'guncel';
  post_slug: string;
  author_name: string;
  author_email: string;
  content: string;
  lang?: 'tr' | 'en' | 'ar';
}

type CommentLang = 'tr' | 'en' | 'ar';

const COMMENT_EMAIL_I18N: Record<CommentLang, {
  subtitle: string;
  hello: string;
  body: string;
  confirmBtn: string;
  cancelLink: string;
  footer: string;
  subject: string;
  apiSuccess: string;
  verifyHome: string;
  invalidTitle: string;
  invalidMsg: string;
  cancelledTitle: string;
  cancelledMsg: string;
  verifiedTitle: string;
  verifiedMsg: string;
  alreadyTitle: string;
  alreadyMsg: string;
  notFoundTitle: string;
  notFoundMsg: string;
}> = {
  tr: {
    subtitle: 'Blog Yorumu E-Posta Onay Bildirimi',
    hello: 'Merhaba',
    body: 'MSK Labs blog makalesine göndermiş olduğunuz yorum başarıyla sisteme ulaştı. Yorumunuzun editörlerimiz tarafından incelenip sitede yayınlanabilmesi için lütfen e-posta adresinizi doğrulayınız:',
    confirmBtn: '✅ Yorumumu Onaylıyorum ve İlet',
    cancelLink: '❌ Bu yorumu ben yazmadım / Yayınlamaktan vazgeçtim',
    footer: 'Bu e-posta, web sitemiz üzerinden yapılan yorum bildirimi için otomatik gönderilmiştir. Onay vermediğiniz takdirde yorumunuz yayınlanmayacaktır.',
    subject: '[MSK Labs] Blog Yorumunuz İçin E-Posta Onayı',
    apiSuccess: 'Yorumunuz alındı! E-posta adresinize bir doğrulama bağlantısı gönderildi. Lütfen gelen kutunuzu kontrol edip "Yorumumu Onayla" butonuna tıklayınız.',
    verifyHome: 'Ana Sayfaya Dön',
    invalidTitle: 'Geçersiz Bağlantı',
    invalidMsg: 'Doğrulama belirteci (token) bulunamadı. Lütfen e-postanızdaki bağlantıyı eksiksiz açtığınızdan emin olun.',
    cancelledTitle: 'Yorum Talebi İptal Edildi',
    cancelledMsg: 'Yorum gönderme talebiniz isteğiniz üzerine iptal edilmiştir. Bu yorum yayınlanmayacaktır.',
    verifiedTitle: 'E-Posta Adresiniz Doğrulandı!',
    verifiedMsg: 'Yorumunuz başarıyla onaylandı ve editörlerimizin inceleme kuyruğuna iletildi. İnceleme tamamlandıktan sonra makalenin altında yayınlanacaktır. Teşekkür ederiz.',
    alreadyTitle: 'Zaten Doğrulanmış',
    alreadyMsg: 'Bu yorum için e-posta doğrulama işlemi daha önce zaten tamamlanmıştır. Yorumunuz incelenmekte veya yayınlanmaktadır.',
    notFoundTitle: 'Bağlantı Geçersiz',
    notFoundMsg: 'Doğrulanacak bir yorum kaydı bulunamadı veya bağlantının süresi dolmuş olabilir.',
  },
  en: {
    subtitle: 'Blog Comment Email Verification',
    hello: 'Hello',
    body: 'Your comment on the MSK Labs blog article has been received. Please verify your email address so our editors can review and publish your comment:',
    confirmBtn: '✅ Confirm & Submit My Comment',
    cancelLink: '❌ I did not write this comment / Cancel submission',
    footer: 'This email was sent automatically for a comment submitted on our website. Without your confirmation, the comment will not be published.',
    subject: '[MSK Labs] Email Confirmation for Your Blog Comment',
    apiSuccess: 'Thank you! A verification link has been sent to your email address. Please check your inbox and click "Confirm My Comment".',
    verifyHome: 'Back to Home',
    invalidTitle: 'Invalid Link',
    invalidMsg: 'Verification token is missing. Please make sure you opened the complete link from your email.',
    cancelledTitle: 'Comment Cancelled',
    cancelledMsg: 'Your comment submission has been cancelled as requested. This comment will not be published.',
    verifiedTitle: 'Email Verified!',
    verifiedMsg: 'Your comment has been confirmed and sent to our editorial review queue. It will appear under the article once approved. Thank you!',
    alreadyTitle: 'Already Verified',
    alreadyMsg: 'Email verification for this comment has already been completed. Your comment is under review or published.',
    notFoundTitle: 'Invalid Link',
    notFoundMsg: 'No matching comment record was found or the verification link may have expired.',
  },
  ar: {
    subtitle: 'تأكيد البريد الإلكتروني لتعليق المدونة',
    hello: 'مرحباً',
    body: 'تم استلام تعليقك على مقال مدونة MSK Labs بنجاح. يرجى تأكيد بريدك الإلكتروني حتى يتمكن فريق التحرير من مراجعته ونشره:',
    confirmBtn: '✅ تأكيد التعليق وإرساله',
    cancelLink: '❌ لم أكتب هذا التعليق / إلغاء الإرسال',
    footer: 'تم إرسال هذا البريد الإلكتروني تلقائياً لتأكيد تعليق على موقعنا. لن يتم نشر التعليق دون تأكيدك.',
    subject: '[MSK Labs] تأكيد البريد الإلكتروني لتعليقك',
    apiSuccess: 'شكراً لك! تم إرسال رابط التحقق إلى بريدك الإلكتروني. يرجى مراجعة بريدك والنقر على "تأكيد التعليق".',
    verifyHome: 'العودة إلى الرئيسية',
    invalidTitle: 'رابط غير صالح',
    invalidMsg: 'رمز التحقق مفقود. يرجى التأكد من فتح الرابط كاملاً من بريدك الإلكتروني.',
    cancelledTitle: 'تم إلغاء التعليق',
    cancelledMsg: 'تم إلغاء طلب إرسال تعليقك بناءً على طلبك. لن يتم نشر هذا التعليق.',
    verifiedTitle: 'تم تأكيد البريد الإلكتروني!',
    verifiedMsg: 'تم تأكيد تعليقك بنجاح وإرساله إلى قائمة المراجعة التحريرية. سيظهر أسفل المقال بعد الموافقة عليه. شكراً لك!',
    alreadyTitle: 'تم التأكيد مسبقاً',
    alreadyMsg: 'تم إتمام التحقق من البريد الإلكتروني لهذا التعليق مسبقاً. تعليقك قيد المراجعة أو تم نشره.',
    notFoundTitle: 'رابط غير صالح',
    notFoundMsg: 'لم يتم العثور على سجل تعليق مطابق أو قد يكون الرابط منتهي الصلاحية.',
  },
};

function normalizeCommentLang(rawLang: unknown): CommentLang {
  const s = typeof rawLang === 'string' ? rawLang.trim().toLowerCase() : '';
  return s === 'en' || s === 'ar' ? s : 'tr';
}

/**
 * POST /api/comments — Yeni Yorum Gönderme (Double Opt-In E-Posta Onayı ile)
 */
export async function handleCommentSubmission(request: Request, env: { DB: D1Database } & EmailEnv, ctx?: ExecutionContext): Promise<Response> {
  try {
    const raw = await request.json() as any;

    // 1. Honeypot Bot Koruması (Gizli alan doldurulmuşsa sessizce geçiştir)
    if (raw.website || raw.commentHoneypot || raw.hp_check) {
      return new Response(
        JSON.stringify({
          success: true,
          message: 'Yorumunuz alındı. E-posta onay bağlantınız gönderildi.',
        }),
        { status: 200, headers: { 'Content-Type': 'application/json; charset=utf-8' } }
      );
    }

    // 2. Matematik / İnsan Doğrulaması Kontrolü (Formdan gönderilmişse)
    if (raw.captcha_expected !== undefined && raw.captcha_answer !== undefined) {
      const expected = Number(raw.captcha_expected);
      const answer = Number(raw.captcha_answer);
      if (isNaN(answer) || answer !== expected) {
        return new Response(
          JSON.stringify({ error: 'Güvenlik doğrulaması (robot testi) hatalı yanıtlandı. Lütfen tekrar deneyin.' }),
          { status: 400, headers: { 'Content-Type': 'application/json; charset=utf-8' } }
        );
      }
    }

    const postType = (raw.post_type || raw.postType || 'bizce').trim();
    const postSlug = (raw.post_slug || raw.postSlug || '').trim();
    const authorName = (raw.author_name || raw.authorName || '').trim();
    const authorEmail = (raw.author_email || raw.authorEmail || '').trim().toLowerCase();
    const content = (raw.content || raw.comment_text || '').trim();

    if (!postSlug || !authorName || !authorEmail || !content) {
      return new Response(
        JSON.stringify({ error: 'Lütfen tüm alanları (isim, e-posta, yorum) eksiksiz doldurun.' }),
        { status: 400, headers: { 'Content-Type': 'application/json; charset=utf-8' } }
      );
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(authorEmail)) {
      return new Response(
        JSON.stringify({ error: 'Geçersiz e-posta adresi biçimi.' }),
        { status: 400, headers: { 'Content-Type': 'application/json; charset=utf-8' } }
      );
    }

    const commentId = `cmt_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`;
    const verificationToken = `vt_${Date.now()}_${Math.random().toString(36).slice(2, 10)}`;
    const ipAddress = request.headers.get('CF-Connecting-IP') || request.headers.get('x-forwarded-for') || '127.0.0.1';
    const userAgent = request.headers.get('User-Agent') || 'Unknown';

    // 2.1. Suistimal ve E-Posta Bombardımanı Koruması (3 Dakika Cooldown)
    const recentPending = await env.DB.prepare(
      "SELECT id FROM comments WHERE (author_email = ? OR ip_address = ?) AND status = 'unverified' AND created_at >= datetime('now', '-3 minutes') LIMIT 1"
    ).bind(authorEmail, ipAddress).first();

    if (recentPending) {
      return new Response(
        JSON.stringify({ 
          error: 'Kısa süre önce bir yorum onay e-postası gönderildi. Lütfen gelen kutunuzu kontrol ediniz. Yeni bir onay bağlantısı istemek için lütfen birkaç dakika bekleyiniz.' 
        }),
        { status: 429, headers: { 'Content-Type': 'application/json; charset=utf-8' } }
      );
    }

    // Durum: 'unverified' (Kullanıcı e-postasındaki butona basana kadar yöneticiye düşmez)
    await env.DB.prepare(`
      INSERT INTO comments (id, post_type, post_slug, author_name, author_email, content, status, ip_address, user_agent, verification_token, created_at)
      VALUES (?, ?, ?, ?, ?, ?, 'unverified', ?, ?, ?, CURRENT_TIMESTAMP)
    `).bind(
      commentId,
      postType,
      postSlug,
      authorName,
      authorEmail,
      content,
      ipAddress,
      userAgent,
      verificationToken
    ).run();

    // 3. E-Posta Onay Bağlantılarının Hazırlanması
    const userLang = normalizeCommentLang(raw.lang);
    const dict = COMMENT_EMAIL_I18N[userLang];
    const origin = getPublicVerifyBaseUrl(request.url);
    const confirmUrl = `${origin}/api/comments/verify?token=${verificationToken}&action=confirm&lang=${userLang}`;
    const cancelUrl = `${origin}/api/comments/verify?token=${verificationToken}&action=cancel&lang=${userLang}`;
    const dirAttr = userLang === 'ar' ? ' dir="rtl"' : '';

    const emailHtml = `
      <div${dirAttr} style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; max-width: 580px; margin: 0 auto; padding: 24px; border: 1px solid #e2e8f0; border-radius: 12px; background: #ffffff; color: #0f172a;">
        <div style="text-align: center; margin-bottom: 20px;">
          <h2 style="color: #0284c7; margin: 0; font-size: 1.4rem;">MSK Labs</h2>
          <p style="color: #64748b; font-size: 0.88rem; margin: 4px 0 0 0;">${dict.subtitle}</p>
        </div>
        <p style="font-size: 0.95rem; margin: 0 0 12px 0;">${dict.hello} <strong>${escapeHtml(authorName)}</strong>,</p>
        <p style="font-size: 0.92rem; color: #334155; line-height: 1.5; margin: 0 0 16px 0;">
          ${dict.body}
        </p>
        <div style="background: #f8fafc; border-left: 4px solid #0284c7; padding: 12px 16px; margin: 0 0 20px 0; border-radius: 6px; font-size: 0.88rem; color: #1e293b; font-style: italic;">
          "${escapeHtml(content)}"
        </div>
        <div style="text-align: center; margin: 24px 0 16px 0;">
          <a href="${confirmUrl}" style="background: #0284c7; color: #ffffff; text-decoration: none; padding: 12px 26px; font-size: 0.95rem; font-weight: 700; border-radius: 8px; display: inline-block;">
            ${dict.confirmBtn}
          </a>
        </div>
        <div style="text-align: center; margin-bottom: 24px;">
          <a href="${cancelUrl}" style="color: #ef4444; font-size: 0.82rem; text-decoration: underline;">
            ${dict.cancelLink}
          </a>
        </div>
        <hr style="border: none; border-top: 1px solid #e2e8f0; margin: 20px 0;" />
        <p style="font-size: 0.76rem; color: #94a3b8; text-align: center; margin: 0; line-height: 1.4;">
          ${dict.footer}
        </p>
      </div>
    `;

    const emailPromise = sendEmail({
      to: authorEmail,
      toName: authorName,
      subject: dict.subject,
      html: emailHtml,
      emailType: 'verification',
    }, env).catch(err => console.error('Yorum onay e-posta hatası:', err));

    if (ctx) {
      ctx.waitUntil(emailPromise);
    } else {
      await emailPromise;
    }

    console.log(`[COMMENT VERIFICATION] Token: ${verificationToken} | Confirm: ${confirmUrl}`);

    return new Response(
      JSON.stringify({
        success: true,
        comment_id: commentId,
        message: dict.apiSuccess,
      }),
      { status: 201, headers: { 'Content-Type': 'application/json; charset=utf-8' } }
    );
  } catch (err: any) {
    console.error('[COMMENT POST ERROR]', err);
    return new Response(
      JSON.stringify({ error: 'Sunucu hatası oluştu.' }),
      { status: 500, headers: { 'Content-Type': 'application/json; charset=utf-8' } }
    );
  }
}

/**
 * GET /api/comments/verify?token=...&action=confirm|cancel — Kullanıcı E-Posta Onay / İptal Uç Noktası
 */
export async function handleVerifyComment(request: Request, env: { DB: D1Database }): Promise<Response> {
  const url = new URL(request.url);
  const token = (url.searchParams.get('token') || '').trim();
  const action = (url.searchParams.get('action') || 'confirm').trim().toLowerCase();
  const userLang = normalizeCommentLang(url.searchParams.get('lang'));
  const dict = COMMENT_EMAIL_I18N[userLang];
  const homeHref = userLang === 'tr' ? '/' : `/${userLang}/`;
  const dirAttr = userLang === 'ar' ? ' dir="rtl"' : '';

  const renderHtmlResponse = (icon: string, title: string, message: string, isSuccess: boolean) => {
    const html = `<!DOCTYPE html>
<html lang="${userLang}"${dirAttr}>
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>${title} — MSK Labs</title>
  <style>
    body { font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; background: #0f172a; color: #f8fafc; display: flex; align-items: center; justify-content: center; min-height: 100vh; margin: 0; padding: 20px; box-sizing: border-box; }
    .card { max-width: 480px; width: 100%; background: #1e293b; border: 1px solid #334155; border-radius: 16px; padding: 36px 28px; text-align: center; box-shadow: 0 12px 30px rgba(0,0,0,0.4); }
    .icon { font-size: 3.2rem; margin-bottom: 14px; }
    h1 { font-size: 1.25rem; font-weight: 800; color: ${isSuccess ? '#38bdf8' : '#f87171'}; margin: 0 0 12px 0; }
    p { font-size: 0.92rem; color: #94a3b8; line-height: 1.55; margin: 0 0 24px 0; }
    .btn { display: inline-block; background: #0284c7; color: #ffffff; text-decoration: none; padding: 10px 22px; border-radius: 8px; font-weight: 600; font-size: 0.88rem; }
  </style>
</head>
<body>
  <div class="card">
    <div class="icon">${icon}</div>
    <h1>${title}</h1>
    <p>${message}</p>
    <a href="${homeHref}" class="btn">${dict.verifyHome}</a>
  </div>
</body>
</html>`;
    return new Response(html, {
      status: 200,
      headers: { 'Content-Type': 'text/html; charset=utf-8' },
    });
  };

  if (!token) {
    return renderHtmlResponse('⚠️', dict.invalidTitle, dict.invalidMsg, false);
  }

  if (action === 'cancel') {
    await env.DB.prepare("UPDATE comments SET status = 'cancelled' WHERE verification_token = ?").bind(token).run();
    return renderHtmlResponse('❌', dict.cancelledTitle, dict.cancelledMsg, false);
  }

  // Onaylama işlemi: unverified -> pending
  const updateRes = await env.DB.prepare(`
    UPDATE comments 
    SET status = 'pending', verified_at = CURRENT_TIMESTAMP 
    WHERE verification_token = ? AND status = 'unverified'
  `).bind(token).run();

  if (updateRes.meta && updateRes.meta.changes > 0) {
    return renderHtmlResponse('✅', dict.verifiedTitle, dict.verifiedMsg, true);
  }

  // Zaten doğrulanmış mı kontrol et
  const existing = await env.DB.prepare('SELECT status FROM comments WHERE verification_token = ?').bind(token).first<{ status: string }>();
  if (existing && (existing.status === 'pending' || existing.status === 'approved')) {
    return renderHtmlResponse('ℹ️', dict.alreadyTitle, dict.alreadyMsg, true);
  }

  return renderHtmlResponse('⚠️', dict.notFoundTitle, dict.notFoundMsg, false);
}

/**
 * GET /api/comments?post_slug=... — Onaylanmış Yorumları Listeleme
 */
export async function handleGetApprovedComments(request: Request, env: { DB: D1Database }): Promise<Response> {
  try {
    const url = new URL(request.url);
    const postSlug = (url.searchParams.get('post_slug') || url.searchParams.get('postSlug') || '').trim();

    if (!postSlug) {
      return new Response(
        JSON.stringify({ error: 'post_slug parametresi gereklidir.' }),
        { status: 400, headers: { 'Content-Type': 'application/json; charset=utf-8' } }
      );
    }

    const { results } = await env.DB.prepare(`
      SELECT id, post_type, post_slug, author_name, content, created_at
      FROM comments
      WHERE post_slug = ? AND status = 'approved'
      ORDER BY created_at ASC
    `).bind(postSlug).all();

    return new Response(
      JSON.stringify({ success: true, comments: results || [], data: results || [] }),
      { status: 200, headers: { 'Content-Type': 'application/json; charset=utf-8' } }
    );
  } catch (err: any) {
    console.error('[COMMENT GET ERROR]', err);
    return new Response(
      JSON.stringify({ error: 'Sunucu hatası oluştu.' }),
      { status: 500, headers: { 'Content-Type': 'application/json; charset=utf-8' } }
    );
  }
}
