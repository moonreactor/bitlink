"""Copy and HTML for every email, in the profile's language (en / es / pt / id / fr / tr).

Each kind has a subject, a preheader (inbox preview), a heading, paragraphs and one CTA.
Values in ``{braces}`` come from the context passed to :func:`render`; they are HTML-escaped.
"""

from __future__ import annotations

import html
from dataclasses import dataclass

LANGUAGES = ("en", "es", "pt", "id", "fr", "tr")
DEFAULT_LANGUAGE = "en"

# Kinds that respect the "tips & summaries" opt-out. The rest are about the account itself.
MARKETING_KINDS = frozenset(
    {"complete_profile", "share_link", "add_links", "verification_invite", "weekly_summary"}
)

COPY: dict[str, dict[str, dict]] = {
    "welcome": {
        "en": {
            "subject": "Welcome to Bitlink, {name} 👋",
            "preheader": "Your page is live. Here's how to make it shine.",
            "heading": "Your page is live!",
            "body": [
                "Hi {name}, welcome to Bitlink. Your page is already online at <b>{profile_url}</b>.",
                "Three quick things make it ready to share: add a photo, write a one-line bio and add your most important links.",
                "Then paste your link in your Instagram, TikTok or YouTube bio — and you're done.",
            ],
            "cta": "Set up my page",
        },
        "es": {
            "subject": "Bienvenido a Bitlink, {name} 👋",
            "preheader": "Tu página ya está online. Así la dejas lista.",
            "heading": "¡Tu página ya está online!",
            "body": [
                "Hola {name}, bienvenido a Bitlink. Tu página ya está en <b>{profile_url}</b>.",
                "Tres pasos rápidos la dejan lista para compartir: sube una foto, escribe una bio corta y agrega tus links más importantes.",
                "Después pega tu link en la bio de Instagram, TikTok o YouTube y listo.",
            ],
            "cta": "Configurar mi página",
        },
        "pt": {
            "subject": "Boas-vindas ao Bitlink, {name} 👋",
            "preheader": "Sua página já está no ar. Veja como deixá-la pronta.",
            "heading": "Sua página já está no ar!",
            "body": [
                "Oi {name}, boas-vindas ao Bitlink. Sua página já está em <b>{profile_url}</b>.",
                "Três passos rápidos deixam ela pronta para compartilhar: coloque uma foto, escreva uma bio curta e adicione seus links mais importantes.",
                "Depois cole seu link na bio do Instagram, TikTok ou YouTube e pronto.",
            ],
            "cta": "Configurar minha página",
        },
        "id": {
            "subject": "Selamat datang di Bitlink, {name} 👋",
            "preheader": "Halamanmu sudah online. Begini cara membuatnya menarik.",
            "heading": "Halamanmu sudah online!",
            "body": [
                "Halo {name}, selamat datang di Bitlink. Halamanmu sudah online di <b>{profile_url}</b>.",
                "Tiga langkah cepat agar siap dibagikan: pasang foto, tulis bio satu baris, dan tambahkan link terpentingmu.",
                "Lalu tempel link-mu di bio Instagram, TikTok, atau YouTube, dan selesai.",
            ],
            "cta": "Atur halamanku",
        },
    },
    "password_reset": {
        "en": {
            "subject": "Reset your Bitlink password",
            "preheader": "This link is valid for 1 hour.",
            "heading": "Reset your password",
            "body": [
                "Someone (hopefully you) asked to reset the password of your Bitlink account.",
                "The button below is valid for 1 hour. If it wasn't you, ignore this email — your password stays the same.",
            ],
            "cta": "Choose a new password",
        },
        "es": {
            "subject": "Restablece tu contraseña de Bitlink",
            "preheader": "Este link es válido durante 1 hora.",
            "heading": "Restablece tu contraseña",
            "body": [
                "Alguien (esperamos que tú) pidió restablecer la contraseña de tu cuenta de Bitlink.",
                "El botón de abajo es válido durante 1 hora. Si no fuiste tú, ignora este email: tu contraseña no cambia.",
            ],
            "cta": "Elegir nueva contraseña",
        },
        "pt": {
            "subject": "Redefina sua senha do Bitlink",
            "preheader": "Este link vale por 1 hora.",
            "heading": "Redefina sua senha",
            "body": [
                "Alguém (esperamos que você) pediu para redefinir a senha da sua conta Bitlink.",
                "O botão abaixo vale por 1 hora. Se não foi você, ignore este email — sua senha continua a mesma.",
            ],
            "cta": "Escolher nova senha",
        },
        "id": {
            "subject": "Atur ulang kata sandi Bitlink kamu",
            "preheader": "Link ini berlaku selama 1 jam.",
            "heading": "Atur ulang kata sandi",
            "body": [
                "Seseorang (semoga kamu) meminta untuk mengatur ulang kata sandi akun Bitlink kamu.",
                "Tombol di bawah berlaku selama 1 jam. Kalau bukan kamu, abaikan email ini — kata sandimu tidak berubah.",
            ],
            "cta": "Buat kata sandi baru",
        },
    },
    "complete_profile": {
        "en": {
            "subject": "{name}, your page is almost ready",
            "preheader": "A couple of details and it's ready to share.",
            "heading": "Your page is almost ready",
            "body": [
                "Pages with a photo, a short bio and a few links get visited and clicked a lot more. Yours is still missing:",
                "{missing}",
                "Once it's complete you'll also be able to request the <b>verified badge</b> ✓.",
            ],
            "cta": "Finish my page",
            "missing": {"avatar": "A profile photo", "bio": "A short bio", "links": "Your first link"},
        },
        "es": {
            "subject": "{name}, tu página está casi lista",
            "preheader": "Un par de detalles y lista para compartir.",
            "heading": "Tu página está casi lista",
            "body": [
                "Las páginas con foto, una bio corta y algunos links reciben muchas más visitas y clics. A la tuya todavía le falta:",
                "{missing}",
                "Cuando esté completa también podrás pedir el <b>badge de verificado</b> ✓.",
            ],
            "cta": "Terminar mi página",
            "missing": {"avatar": "Una foto de perfil", "bio": "Una bio corta", "links": "Tu primer link"},
        },
        "pt": {
            "subject": "{name}, sua página está quase pronta",
            "preheader": "Alguns detalhes e ela fica pronta para compartilhar.",
            "heading": "Sua página está quase pronta",
            "body": [
                "Páginas com foto, uma bio curta e alguns links recebem muito mais visitas e cliques. Na sua ainda falta:",
                "{missing}",
                "Quando estiver completa você também poderá pedir o <b>selo de verificado</b> ✓.",
            ],
            "cta": "Terminar minha página",
            "missing": {"avatar": "Uma foto de perfil", "bio": "Uma bio curta", "links": "Seu primeiro link"},
        },
        "id": {
            "subject": "{name}, halamanmu hampir siap",
            "preheader": "Tinggal beberapa detail lagi dan siap dibagikan.",
            "heading": "Halamanmu hampir siap",
            "body": [
                "Halaman dengan foto, bio singkat, dan beberapa link jauh lebih sering dikunjungi dan diklik. Di halamanmu masih kurang:",
                "{missing}",
                "Setelah lengkap, kamu juga bisa mengajukan <b>lencana terverifikasi</b> ✓.",
            ],
            "cta": "Lengkapi halamanku",
            "missing": {"avatar": "Foto profil", "bio": "Bio singkat", "links": "Link pertamamu"},
        },
    },
    "share_link": {
        "en": {
            "subject": "{name}, have you shared your Bitlink yet?",
            "preheader": "One link for everything you do — put it everywhere.",
            "heading": "Put your link everywhere",
            "body": [
                "Your page <b>{profile_url}</b> already has your links. Now comes the part that makes it useful: getting people to it.",
                "The idea is simple — one link that gathers everything you do. Add it everywhere you are:",
                "{places}",
                "When something changes, update it once in Bitlink and it's updated everywhere — no need to edit every bio.",
            ],
            "cta": "Share my page",
            "places": [
                "Your Instagram and TikTok bio",
                "Your YouTube channel description",
                "Your WhatsApp status and profile",
                "X, Threads, Facebook and LinkedIn",
                "Your website and email signature",
                "A QR code at your shop, on business cards or packaging",
            ],
        },
        "es": {
            "subject": "{name}, ¿ya compartiste tu Bitlink?",
            "preheader": "Un solo link para todo lo que haces: ponlo en todos lados.",
            "heading": "Comparte tu link en todos lados",
            "body": [
                "Tu página <b>{profile_url}</b> ya tiene tus links. Ahora viene lo que la hace útil: que la gente llegue a ella.",
                "La idea es simple: un solo link que reúne todo lo que haces. Ponlo en cada lugar donde estés:",
                "{places}",
                "Cuando algo cambie, lo actualizas una vez en Bitlink y queda actualizado en todos lados, sin tocar cada bio.",
            ],
            "cta": "Compartir mi página",
            "places": [
                "La bio de Instagram y TikTok",
                "La descripción de tu canal de YouTube",
                "Tu estado y perfil de WhatsApp",
                "X, Threads, Facebook y LinkedIn",
                "Tu web y tu firma de email",
                "Un código QR en tu local, tarjetas o packaging",
            ],
        },
        "pt": {
            "subject": "{name}, você já compartilhou seu Bitlink?",
            "preheader": "Um só link para tudo o que você faz — coloque em todo lugar.",
            "heading": "Compartilhe seu link em todo lugar",
            "body": [
                "Sua página <b>{profile_url}</b> já tem seus links. Agora vem o que a torna útil: fazer as pessoas chegarem até ela.",
                "A ideia é simples: um só link que reúne tudo o que você faz. Coloque em todo lugar onde você está:",
                "{places}",
                "Quando algo mudar, atualize uma vez no Bitlink e fica atualizado em todo lugar, sem editar cada bio.",
            ],
            "cta": "Compartilhar minha página",
            "places": [
                "A bio do Instagram e do TikTok",
                "A descrição do seu canal no YouTube",
                "Seu status e perfil do WhatsApp",
                "X, Threads, Facebook e LinkedIn",
                "Seu site e sua assinatura de email",
                "Um QR code na sua loja, em cartões ou embalagens",
            ],
        },
        "id": {
            "subject": "{name}, sudah bagikan Bitlink-mu belum?",
            "preheader": "Satu link untuk semua yang kamu lakukan — taruh di mana-mana.",
            "heading": "Taruh link-mu di mana-mana",
            "body": [
                "Halamanmu <b>{profile_url}</b> sudah berisi link-linkmu. Sekarang bagian yang membuatnya berguna: membuat orang datang ke sana.",
                "Idenya sederhana — satu link yang merangkum semua yang kamu lakukan. Pasang di semua tempat kamu aktif:",
                "{places}",
                "Kalau ada yang berubah, cukup perbarui sekali di Bitlink dan semuanya ikut berubah, tanpa mengedit setiap bio.",
            ],
            "cta": "Bagikan halamanku",
            "places": [
                "Bio Instagram dan TikTok",
                "Deskripsi channel YouTube kamu",
                "Status dan profil WhatsApp kamu",
                "X, Threads, Facebook, dan LinkedIn",
                "Website dan tanda tangan email kamu",
                "Kode QR di toko, kartu nama, atau kemasan",
            ],
        },
    },
    "add_links": {
        "en": {
            "subject": "Got more to share, {name}?",
            "preheader": "Ideas for your next link.",
            "heading": "Got more to share?",
            "body": [
                "Your page has {link_count} link(s). Every link is one more way for your audience to find you.",
                "Ideas: your latest video or post, a playlist, your shop or a product, a WhatsApp or email contact button, or an event.",
                "Tip: use <b>sections</b> to group them, and highlight the most important one.",
            ],
            "cta": "Add a link",
        },
        "es": {
            "subject": "¿Tienes algo más para compartir, {name}?",
            "preheader": "Ideas para tu próximo link.",
            "heading": "¿Algo más para compartir?",
            "body": [
                "Tu página tiene {link_count} link(s). Cada link es una forma más de que tu audiencia te encuentre.",
                "Ideas: tu último video o post, una playlist, tu tienda o un producto, un botón de contacto por WhatsApp o email, o un evento.",
                "Tip: usa <b>secciones</b> para agruparlos y destaca el más importante.",
            ],
            "cta": "Agregar un link",
        },
        "pt": {
            "subject": "Tem mais para compartilhar, {name}?",
            "preheader": "Ideias para o seu próximo link.",
            "heading": "Mais alguma coisa para compartilhar?",
            "body": [
                "Sua página tem {link_count} link(s). Cada link é mais um jeito de o seu público te encontrar.",
                "Ideias: seu último vídeo ou post, uma playlist, sua loja ou um produto, um botão de contato por WhatsApp ou email, ou um evento.",
                "Dica: use <b>seções</b> para agrupá-los e destaque o mais importante.",
            ],
            "cta": "Adicionar um link",
        },
        "id": {
            "subject": "Ada lagi yang mau dibagikan, {name}?",
            "preheader": "Ide untuk link kamu berikutnya.",
            "heading": "Ada lagi yang mau dibagikan?",
            "body": [
                "Halamanmu punya {link_count} link. Setiap link adalah satu cara lagi bagi audiensmu untuk menemukanmu.",
                "Ide: video atau postingan terbarumu, playlist, toko atau produkmu, tombol kontak lewat WhatsApp atau email, atau sebuah acara.",
                "Tips: pakai <b>bagian</b> untuk mengelompokkannya dan tonjolkan yang terpenting.",
            ],
            "cta": "Tambah link",
        },
    },
    "verification_invite": {
        "en": {
            "subject": "You can now request the verified badge ✓",
            "preheader": "Show visitors it's really you.",
            "heading": "Your page can be verified",
            "body": [
                "Good news, {name}: your page meets the requirements for the <b>verified badge</b>.",
                "The badge shows visitors your page is the real one, appears on your QR codes and protects your name: we block lookalike usernames and alert you if someone tries to impersonate you.",
                "Requesting it takes a minute — we review every request by hand.",
            ],
            "cta": "Request verification",
        },
        "es": {
            "subject": "Ya puedes pedir el badge de verificado ✓",
            "preheader": "Muestra a tus visitas que eres tú de verdad.",
            "heading": "Tu página puede ser verificada",
            "body": [
                "Buenas noticias, {name}: tu página cumple los requisitos para el <b>badge de verificado</b>.",
                "El badge muestra a tus visitas que tu página es la auténtica, aparece en tus códigos QR y protege tu nombre: bloqueamos usuarios parecidos y te avisamos si alguien intenta hacerse pasar por ti.",
                "Pedirlo lleva un minuto; revisamos cada solicitud a mano.",
            ],
            "cta": "Pedir verificación",
        },
        "pt": {
            "subject": "Você já pode pedir o selo de verificado ✓",
            "preheader": "Mostre aos visitantes que é você de verdade.",
            "heading": "Sua página pode ser verificada",
            "body": [
                "Boas notícias, {name}: sua página cumpre os requisitos do <b>selo de verificado</b>.",
                "O selo mostra aos visitantes que sua página é a verdadeira, aparece nos seus QR codes e protege seu nome: bloqueamos nomes de usuário parecidos e avisamos se alguém tentar se passar por você.",
                "Pedir leva um minuto — analisamos cada pedido manualmente.",
            ],
            "cta": "Pedir verificação",
        },
        "id": {
            "subject": "Kamu sudah bisa mengajukan lencana terverifikasi ✓",
            "preheader": "Tunjukkan ke pengunjung bahwa ini benar-benar kamu.",
            "heading": "Halamanmu bisa diverifikasi",
            "body": [
                "Kabar baik, {name}: halamanmu memenuhi syarat untuk <b>lencana terverifikasi</b>.",
                "Lencana ini menunjukkan ke pengunjung bahwa halamanmu yang asli, muncul di kode QR kamu, dan melindungi namamu: kami memblokir username yang mirip dan memberi tahu kalau ada yang mencoba menyamar sebagai kamu.",
                "Mengajukannya hanya semenit — setiap pengajuan kami tinjau secara manual.",
            ],
            "cta": "Ajukan verifikasi",
        },
    },
    "verification_approved": {
        "en": {
            "subject": "You're verified ✓",
            "preheader": "Your badge is now live on your page.",
            "heading": "You're verified!",
            "body": [
                "Congratulations, {name}. Your page now shows the verified badge, and so do your QR codes.",
                "From now on we block usernames that look like yours and we'll let you know if someone tries to impersonate you.",
            ],
            "cta": "See my page",
            "showcase": {
                "heading": "Can we feature you on Bitlink?",
                "text": "We'd love to showcase verified profiles on our website and in our promotion, with your name, your photo and a link to your page. It's another way for new people to find you. Do we have your permission?",
                "accept": "Yes, I accept",
                "decline": "No, thanks",
                "note": "You can change your answer anytime from these same buttons.",
            },
        },
        "es": {
            "subject": "¡Ya estás verificado ✓!",
            "preheader": "Tu badge ya se ve en tu página.",
            "heading": "¡Ya estás verificado!",
            "body": [
                "Felicitaciones, {name}. Tu página ya muestra el badge de verificado, y también tus códigos QR.",
                "Desde ahora bloqueamos usuarios parecidos al tuyo y te avisaremos si alguien intenta hacerse pasar por ti.",
            ],
            "cta": "Ver mi página",
            "showcase": {
                "heading": "¿Te mostramos en Bitlink?",
                "text": "Queremos destacar perfiles verificados en nuestra web y en nuestra promoción, con tu nombre, tu foto y un enlace a tu página. Es otra forma de que nuevas personas lleguen a ti. ¿Nos das permiso?",
                "accept": "Sí, acepto",
                "decline": "No, gracias",
                "note": "Puedes cambiar tu respuesta cuando quieras desde estos mismos botones.",
            },
        },
        "pt": {
            "subject": "Você foi verificado ✓",
            "preheader": "Seu selo já aparece na sua página.",
            "heading": "Você foi verificado!",
            "body": [
                "Parabéns, {name}. Sua página já mostra o selo de verificado, e seus QR codes também.",
                "A partir de agora bloqueamos nomes de usuário parecidos com o seu e avisamos se alguém tentar se passar por você.",
            ],
            "cta": "Ver minha página",
            "showcase": {
                "heading": "Podemos mostrar você no Bitlink?",
                "text": "Queremos destacar perfis verificados no nosso site e na nossa divulgação, com seu nome, sua foto e um link para sua página. É mais uma forma de novas pessoas chegarem até você. Você nos dá permissão?",
                "accept": "Sim, aceito",
                "decline": "Não, obrigado",
                "note": "Você pode mudar sua resposta quando quiser nesses mesmos botões.",
            },
        },
        "id": {
            "subject": "Kamu sudah terverifikasi ✓",
            "preheader": "Lencanamu sudah tampil di halamanmu.",
            "heading": "Kamu sudah terverifikasi!",
            "body": [
                "Selamat, {name}. Halamanmu kini menampilkan lencana terverifikasi, begitu juga kode QR kamu.",
                "Mulai sekarang kami memblokir username yang mirip dengan milikmu dan memberi tahu kalau ada yang mencoba menyamar sebagai kamu.",
            ],
            "cta": "Lihat halamanku",
            "showcase": {
                "heading": "Boleh kami tampilkan kamu di Bitlink?",
                "text": "Kami ingin menampilkan profil terverifikasi di situs dan promosi kami, lengkap dengan nama, foto, dan link ke halamanmu. Ini cara lain agar orang baru menemukanmu. Apakah kamu mengizinkan?",
                "accept": "Ya, saya setuju",
                "decline": "Tidak, terima kasih",
                "note": "Kamu bisa mengubah jawabanmu kapan saja lewat tombol yang sama.",
            },
        },
    },
    "showcase_invite": {
        "en": {
            "subject": "{name}, can we feature you on Bitlink?",
            "preheader": "We'd love to showcase your verified page.",
            "heading": "We'd love to feature your page",
            "body": [
                "Hi {name}, your page <b>{profile_url}</b> has the verified badge and we'd love to show it as one of Bitlink's reference profiles.",
            ],
            "showcase": {
                "heading": "Do we have your permission?",
                "text": "We'd feature verified profiles on our website and in our promotion (social media, ads, newsletters), with your name, your photo and a link to your page. It's another way for new people to find you.",
                "accept": "Yes, I accept",
                "decline": "No, thanks",
                "note": "You can change your answer anytime from these same buttons.",
            },
        },
        "es": {
            "subject": "{name}, ¿te mostramos en Bitlink?",
            "preheader": "Queremos destacar tu página verificada.",
            "heading": "Queremos destacar tu página",
            "body": [
                "Hola {name}, tu página <b>{profile_url}</b> tiene el badge de verificado y nos encantaría mostrarla como uno de los perfiles referentes de Bitlink.",
            ],
            "showcase": {
                "heading": "¿Nos das permiso?",
                "text": "Destacaríamos perfiles verificados en nuestra web y en nuestra promoción (redes sociales, anuncios, newsletters), con tu nombre, tu foto y un enlace a tu página. Es otra forma de que nuevas personas lleguen a ti.",
                "accept": "Sí, acepto",
                "decline": "No, gracias",
                "note": "Puedes cambiar tu respuesta cuando quieras desde estos mismos botones.",
            },
        },
        "pt": {
            "subject": "{name}, podemos mostrar você no Bitlink?",
            "preheader": "Queremos destacar sua página verificada.",
            "heading": "Queremos destacar sua página",
            "body": [
                "Oi {name}, sua página <b>{profile_url}</b> tem o selo de verificado e adoraríamos mostrá-la como um dos perfis de referência do Bitlink.",
            ],
            "showcase": {
                "heading": "Você nos dá permissão?",
                "text": "Destacaríamos perfis verificados no nosso site e na nossa divulgação (redes sociais, anúncios, newsletters), com seu nome, sua foto e um link para sua página. É mais uma forma de novas pessoas chegarem até você.",
                "accept": "Sim, aceito",
                "decline": "Não, obrigado",
                "note": "Você pode mudar sua resposta quando quiser nesses mesmos botões.",
            },
        },
        "id": {
            "subject": "{name}, boleh kami tampilkan kamu di Bitlink?",
            "preheader": "Kami ingin menampilkan halaman terverifikasimu.",
            "heading": "Kami ingin menampilkan halamanmu",
            "body": [
                "Halo {name}, halamanmu <b>{profile_url}</b> punya lencana terverifikasi dan kami ingin menampilkannya sebagai salah satu profil rujukan Bitlink.",
            ],
            "showcase": {
                "heading": "Apakah kamu mengizinkan?",
                "text": "Kami akan menampilkan profil terverifikasi di situs dan promosi kami (media sosial, iklan, newsletter), lengkap dengan nama, foto, dan link ke halamanmu. Ini cara lain agar orang baru menemukanmu.",
                "accept": "Ya, saya setuju",
                "decline": "Tidak, terima kasih",
                "note": "Kamu bisa mengubah jawabanmu kapan saja lewat tombol yang sama.",
            },
        },
    },
    "verification_rejected": {
        "en": {
            "subject": "About your verification request",
            "preheader": "We couldn't approve it this time.",
            "heading": "We couldn't verify your page this time",
            "body": [
                "Hi {name}, we reviewed your request for the verified badge and couldn't approve it yet.",
                "{note}",
                "You can request it again in 14 days. Links to official profiles that mention your Bitlink page help a lot.",
            ],
            "cta": "Review requirements",
            "note_label": "Reviewer's note:",
        },
        "es": {
            "subject": "Sobre tu solicitud de verificación",
            "preheader": "Esta vez no pudimos aprobarla.",
            "heading": "Esta vez no pudimos verificar tu página",
            "body": [
                "Hola {name}, revisamos tu solicitud del badge de verificado y todavía no pudimos aprobarla.",
                "{note}",
                "Puedes volver a pedirlo en 14 días. Ayuda mucho agregar links a perfiles oficiales que mencionen tu página de Bitlink.",
            ],
            "cta": "Ver requisitos",
            "note_label": "Nota del revisor:",
        },
        "pt": {
            "subject": "Sobre seu pedido de verificação",
            "preheader": "Desta vez não conseguimos aprovar.",
            "heading": "Desta vez não conseguimos verificar sua página",
            "body": [
                "Oi {name}, analisamos seu pedido do selo de verificado e ainda não conseguimos aprovar.",
                "{note}",
                "Você pode pedir de novo em 14 dias. Ajuda muito incluir links de perfis oficiais que mencionem sua página do Bitlink.",
            ],
            "cta": "Ver requisitos",
            "note_label": "Nota do revisor:",
        },
        "id": {
            "subject": "Soal pengajuan verifikasimu",
            "preheader": "Kali ini belum bisa kami setujui.",
            "heading": "Kali ini kami belum bisa memverifikasi halamanmu",
            "body": [
                "Halo {name}, kami sudah meninjau pengajuan lencana terverifikasimu dan belum bisa menyetujuinya.",
                "{note}",
                "Kamu bisa mengajukan lagi dalam 14 hari. Sangat membantu kalau kamu menyertakan link profil resmi yang menyebut halaman Bitlink-mu.",
            ],
            "cta": "Lihat persyaratan",
            "note_label": "Catatan peninjau:",
        },
    },
    "identity_alert": {
        "en": {
            "subject": "Someone may be impersonating you",
            "preheader": "{alert_count} new impersonation alert(s) on your account.",
            "heading": "Possible impersonation",
            "body": [
                "Hi {name}, we found {alert_count} new attempt(s) to use a name like yours on Bitlink (for example <b>{subject}</b>).",
                "We already blocked lookalike usernames. Check the details and report any page that copies you.",
            ],
            "cta": "Review alerts",
        },
        "es": {
            "subject": "Alguien podría estar haciéndose pasar por ti",
            "preheader": "{alert_count} alerta(s) nueva(s) de suplantación en tu cuenta.",
            "heading": "Posible suplantación",
            "body": [
                "Hola {name}, detectamos {alert_count} intento(s) nuevo(s) de usar un nombre parecido al tuyo en Bitlink (por ejemplo <b>{subject}</b>).",
                "Ya bloqueamos los usuarios parecidos. Revisa los detalles y denuncia cualquier página que te copie.",
            ],
            "cta": "Revisar alertas",
        },
        "pt": {
            "subject": "Alguém pode estar se passando por você",
            "preheader": "{alert_count} novo(s) alerta(s) de falsa identidade na sua conta.",
            "heading": "Possível falsa identidade",
            "body": [
                "Oi {name}, encontramos {alert_count} nova(s) tentativa(s) de usar um nome parecido com o seu no Bitlink (por exemplo <b>{subject}</b>).",
                "Já bloqueamos nomes de usuário parecidos. Veja os detalhes e denuncie qualquer página que copie você.",
            ],
            "cta": "Ver alertas",
        },
        "id": {
            "subject": "Mungkin ada yang menyamar sebagai kamu",
            "preheader": "{alert_count} peringatan penyamaran baru di akunmu.",
            "heading": "Kemungkinan penyamaran",
            "body": [
                "Halo {name}, kami menemukan {alert_count} percobaan baru memakai nama yang mirip denganmu di Bitlink (misalnya <b>{subject}</b>).",
                "Kami sudah memblokir username yang mirip. Lihat detailnya dan laporkan halaman yang meniru kamu.",
            ],
            "cta": "Lihat peringatan",
        },
    },
    "weekly_summary": {
        "en": {
            "subject": "Your week on Bitlink: {views} visits",
            "preheader": "{views} visits and {clicks} clicks in the last 7 days.",
            "heading": "Your last 7 days",
            "body": [
                "Hi {name}, here's how your page did this week:",
                "{stats}",
                "{top_link}",
            ],
            "cta": "See analytics",
            "stats": {"views": "visits", "clicks": "link clicks"},
            "top_link": "Your most clicked link: <b>{title}</b>.",
        },
        "es": {
            "subject": "Tu semana en Bitlink: {views} visitas",
            "preheader": "{views} visitas y {clicks} clics en los últimos 7 días.",
            "heading": "Tus últimos 7 días",
            "body": [
                "Hola {name}, así le fue a tu página esta semana:",
                "{stats}",
                "{top_link}",
            ],
            "cta": "Ver estadísticas",
            "stats": {"views": "visitas", "clicks": "clics en links"},
            "top_link": "Tu link con más clics: <b>{title}</b>.",
        },
        "pt": {
            "subject": "Sua semana no Bitlink: {views} visitas",
            "preheader": "{views} visitas e {clicks} cliques nos últimos 7 dias.",
            "heading": "Seus últimos 7 dias",
            "body": [
                "Oi {name}, veja como foi sua página esta semana:",
                "{stats}",
                "{top_link}",
            ],
            "cta": "Ver estatísticas",
            "stats": {"views": "visitas", "clicks": "cliques em links"},
            "top_link": "Seu link mais clicado: <b>{title}</b>.",
        },
        "id": {
            "subject": "Minggumu di Bitlink: {views} kunjungan",
            "preheader": "{views} kunjungan dan {clicks} klik dalam 7 hari terakhir.",
            "heading": "7 hari terakhirmu",
            "body": [
                "Halo {name}, begini performa halamanmu minggu ini:",
                "{stats}",
                "{top_link}",
            ],
            "cta": "Lihat statistik",
            "stats": {"views": "kunjungan", "clicks": "klik link"},
            "top_link": "Link dengan klik terbanyak: <b>{title}</b>.",
        },
    },
}

# French copy (informal "tu", like the other languages), merged into COPY below.
_FR_COPY: dict[str, dict] = {
    "welcome": {
        "subject": "Bienvenue sur Bitlink, {name} 👋",
        "preheader": "Ta page est en ligne. Voici comment la rendre irrésistible.",
        "heading": "Ta page est en ligne !",
        "body": [
            "Salut {name}, bienvenue sur Bitlink. Ta page est déjà en ligne à l’adresse <b>{profile_url}</b>.",
            "Trois petites choses la rendent prête à partager : ajoute une photo, écris une bio d’une ligne et ajoute tes liens les plus importants.",
            "Colle ensuite ton lien dans ta bio Instagram, TikTok ou YouTube, et c’est tout.",
        ],
        "cta": "Configurer ma page",
    },
    "password_reset": {
        "subject": "Réinitialise ton mot de passe Bitlink",
        "preheader": "Ce lien est valable 1 heure.",
        "heading": "Réinitialise ton mot de passe",
        "body": [
            "Quelqu’un (on espère que c’est toi) a demandé la réinitialisation du mot de passe de ton compte Bitlink.",
            "Le bouton ci-dessous est valable 1 heure. Si ce n’était pas toi, ignore cet e-mail : ton mot de passe reste le même.",
        ],
        "cta": "Choisir un nouveau mot de passe",
    },
    "complete_profile": {
        "subject": "{name}, ta page est presque prête",
        "preheader": "Quelques détails et elle est prête à être partagée.",
        "heading": "Ta page est presque prête",
        "body": [
            "Les pages avec une photo, une courte bio et quelques liens sont bien plus visitées et cliquées. Il manque encore à la tienne :",
            "{missing}",
            "Une fois complète, tu pourras aussi demander le <b>badge de vérification</b> ✓.",
        ],
        "cta": "Terminer ma page",
        "missing": {"avatar": "Une photo de profil", "bio": "Une courte bio", "links": "Ton premier lien"},
    },
    "share_link": {
        "subject": "{name}, as-tu déjà partagé ton Bitlink ?",
        "preheader": "Un seul lien pour tout ce que tu fais : mets-le partout.",
        "heading": "Mets ton lien partout",
        "body": [
            "Ta page <b>{profile_url}</b> contient déjà tes liens. Reste l’étape qui la rend utile : y amener du monde.",
            "L’idée est simple : un seul lien qui rassemble tout ce que tu fais. Ajoute-le partout où tu es :",
            "{places}",
            "Quand quelque chose change, mets-le à jour une seule fois dans Bitlink et c’est modifié partout, sans retoucher chaque bio.",
        ],
        "cta": "Partager ma page",
        "places": [
            "Ta bio Instagram et TikTok",
            "La description de ta chaîne YouTube",
            "Ton statut et ton profil WhatsApp",
            "X, Threads, Facebook et LinkedIn",
            "Ton site web et ta signature d’e-mail",
            "Un QR code dans ta boutique, sur tes cartes de visite ou tes emballages",
        ],
    },
    "add_links": {
        "subject": "Tu as autre chose à partager, {name} ?",
        "preheader": "Des idées pour ton prochain lien.",
        "heading": "Tu as autre chose à partager ?",
        "body": [
            "Ta page compte {link_count} lien(s). Chaque lien est une façon de plus pour ton public de te trouver.",
            "Idées : ta dernière vidéo ou publication, une playlist, ta boutique ou un produit, un bouton de contact WhatsApp ou e-mail, ou un événement.",
            "Astuce : utilise les <b>sections</b> pour les regrouper et mets en avant le plus important.",
        ],
        "cta": "Ajouter un lien",
    },
    "verification_invite": {
        "subject": "Tu peux maintenant demander le badge de vérification ✓",
        "preheader": "Montre aux visiteurs que c’est bien toi.",
        "heading": "Ta page peut être vérifiée",
        "body": [
            "Bonne nouvelle, {name} : ta page remplit les conditions du <b>badge de vérification</b>.",
            "Le badge montre aux visiteurs que ta page est la bonne, apparaît sur tes QR codes et protège ton nom : nous bloquons les pseudos trop proches du tien et t’alertons si quelqu’un tente de se faire passer pour toi.",
            "La demande prend une minute, et nous examinons chaque demande à la main.",
        ],
        "cta": "Demander la vérification",
    },
    "verification_approved": {
        "subject": "Te voilà vérifié(e) ✓",
        "preheader": "Ton badge est maintenant visible sur ta page.",
        "heading": "Te voilà vérifié(e) !",
        "body": [
            "Félicitations, {name}. Ta page affiche désormais le badge de vérification, tout comme tes QR codes.",
            "Dès maintenant, nous bloquons les pseudos qui ressemblent au tien et nous te prévenons si quelqu’un tente de se faire passer pour toi.",
        ],
        "cta": "Voir ma page",
        "showcase": {
            "heading": "Pouvons-nous te mettre en avant sur Bitlink ?",
            "text": "Nous aimerions présenter des profils vérifiés sur notre site et dans notre promotion, avec ton nom, ta photo et un lien vers ta page. C’est une façon de plus pour de nouvelles personnes de te trouver. As-tu notre autorisation ?",
            "accept": "Oui, j’accepte",
            "decline": "Non, merci",
            "note": "Tu peux changer ta réponse à tout moment avec ces mêmes boutons.",
        },
    },
    "showcase_invite": {
        "subject": "{name}, pouvons-nous te mettre en avant sur Bitlink ?",
        "preheader": "Nous aimerions présenter ta page vérifiée.",
        "heading": "Nous aimerions mettre ta page en avant",
        "body": [
            "Salut {name}, ta page <b>{profile_url}</b> a le badge de vérification et nous aimerions la présenter comme l’un des profils de référence de Bitlink.",
        ],
        "showcase": {
            "heading": "As-tu notre autorisation ?",
            "text": "Nous présenterions des profils vérifiés sur notre site et dans notre promotion (réseaux sociaux, publicités, newsletters), avec ton nom, ta photo et un lien vers ta page. C’est une façon de plus pour de nouvelles personnes de te trouver.",
            "accept": "Oui, j’accepte",
            "decline": "Non, merci",
            "note": "Tu peux changer ta réponse à tout moment avec ces mêmes boutons.",
        },
    },
    "verification_rejected": {
        "subject": "À propos de ta demande de vérification",
        "preheader": "Nous n’avons pas pu l’approuver cette fois.",
        "heading": "Nous n’avons pas pu vérifier ta page cette fois",
        "body": [
            "Salut {name}, nous avons examiné ta demande de badge de vérification et n’avons pas pu l’approuver pour l’instant.",
            "{note}",
            "Tu pourras la redéposer dans 14 jours. Des liens vers des profils officiels qui mentionnent ta page Bitlink aident beaucoup.",
        ],
        "cta": "Revoir les conditions",
        "note_label": "Note du relecteur :",
    },
    "identity_alert": {
        "subject": "Quelqu’un tente peut-être de se faire passer pour toi",
        "preheader": "{alert_count} nouvelle(s) alerte(s) d’usurpation sur ton compte.",
        "heading": "Usurpation possible",
        "body": [
            "Salut {name}, nous avons détecté {alert_count} nouvelle(s) tentative(s) d’utiliser un nom proche du tien sur Bitlink (par exemple <b>{subject}</b>).",
            "Nous avons déjà bloqué les pseudos trop proches. Consulte les détails et signale toute page qui te copie.",
        ],
        "cta": "Voir les alertes",
    },
    "weekly_summary": {
        "subject": "Ta semaine sur Bitlink : {views} visites",
        "preheader": "{views} visites et {clicks} clics sur les 7 derniers jours.",
        "heading": "Tes 7 derniers jours",
        "body": [
            "Salut {name}, voici les résultats de ta page cette semaine :",
            "{stats}",
            "{top_link}",
        ],
        "cta": "Voir les statistiques",
        "stats": {"views": "visites", "clicks": "clics sur les liens"},
        "top_link": "Ton lien le plus cliqué : <b>{title}</b>.",
    },
}
for _kind, _copy in _FR_COPY.items():
    COPY[_kind]["fr"] = _copy


# Turkish copy (informal "sen", like the other languages), merged into COPY below.
_TR_COPY: dict[str, dict] = {
    "welcome": {
        "subject": "Bitlink’e hoş geldin, {name} 👋",
        "preheader": "Sayfan yayında. İşte onu nasıl parlatacağın.",
        "heading": "Sayfan yayında!",
        "body": [
            "Merhaba {name}, Bitlink’e hoş geldin. Sayfan şimdiden <b>{profile_url}</b> adresinde yayında.",
            "Paylaşmaya hazır olması için üç küçük şey yeter: bir fotoğraf ekle, tek satırlık bir biyografi yaz ve en önemli linklerini ekle.",
            "Sonra linkini Instagram, TikTok veya YouTube biyografine yapıştır, hepsi bu.",
        ],
        "cta": "Sayfamı ayarla",
    },
    "password_reset": {
        "subject": "Bitlink şifreni sıfırla",
        "preheader": "Bu link 1 saat geçerli.",
        "heading": "Şifreni sıfırla",
        "body": [
            "Birisi (umarız sensin) Bitlink hesabının şifresini sıfırlamak istedi.",
            "Aşağıdaki buton 1 saat geçerli. Sen değilsen bu e-postayı yok say: şifren aynı kalır.",
        ],
        "cta": "Yeni şifre seç",
    },
    "complete_profile": {
        "subject": "{name}, sayfan neredeyse hazır",
        "preheader": "Birkaç ayrıntı daha ve paylaşmaya hazır.",
        "heading": "Sayfan neredeyse hazır",
        "body": [
            "Fotoğrafı, kısa bir biyografisi ve birkaç linki olan sayfalar çok daha fazla ziyaret ve tıklama alır. Seninkinde hâlâ eksik olanlar:",
            "{missing}",
            "Tamamlandığında <b>doğrulanmış rozet</b> ✓ de isteyebilirsin.",
        ],
        "cta": "Sayfamı tamamla",
        "missing": {"avatar": "Bir profil fotoğrafı", "bio": "Kısa bir biyografi", "links": "İlk linkin"},
    },
    "share_link": {
        "subject": "{name}, Bitlink’ini paylaştın mı?",
        "preheader": "Yaptığın her şey için tek link: her yere koy.",
        "heading": "Linkini her yere koy",
        "body": [
            "<b>{profile_url}</b> sayfanda linklerin zaten var. Şimdi onu işe yarar kılan kısım geliyor: insanları oraya getirmek.",
            "Fikir basit: yaptığın her şeyi toplayan tek bir link. Bulunduğun her yere ekle:",
            "{places}",
            "Bir şey değiştiğinde Bitlink’te bir kez güncelle, her yerde güncellenir; her biyografiyi tek tek düzenlemene gerek kalmaz.",
        ],
        "cta": "Sayfamı paylaş",
        "places": [
            "Instagram ve TikTok biyografin",
            "YouTube kanalının açıklaması",
            "WhatsApp durumun ve profilin",
            "X, Threads, Facebook ve LinkedIn",
            "Web siten ve e-posta imzan",
            "Dükkânında, kartvizitlerinde veya ambalajında bir QR kodu",
        ],
    },
    "add_links": {
        "subject": "Paylaşacak başka şeyin var mı, {name}?",
        "preheader": "Bir sonraki linkin için fikirler.",
        "heading": "Paylaşacak başka şeyin var mı?",
        "body": [
            "Sayfanda {link_count} link var. Her link, kitlenin seni bulmasının bir yolu daha.",
            "Fikirler: son videon veya paylaşımın, bir çalma listesi, mağazan ya da bir ürün, WhatsApp veya e-posta iletişim butonu, bir etkinlik.",
            "İpucu: onları gruplamak için <b>bölümler</b> kullan ve en önemlisini öne çıkar.",
        ],
        "cta": "Link ekle",
    },
    "verification_invite": {
        "subject": "Artık doğrulanmış rozet isteyebilirsin ✓",
        "preheader": "Ziyaretçilere gerçekten sen olduğunu göster.",
        "heading": "Sayfan doğrulanabilir",
        "body": [
            "Güzel haber, {name}: sayfan <b>doğrulanmış rozet</b> koşullarını karşılıyor.",
            "Rozet, ziyaretçilere sayfanın gerçek olduğunu gösterir, QR kodlarında yer alır ve adını korur: benzer kullanıcı adlarını engelleriz ve biri seni taklit etmeye çalışırsa seni uyarırız.",
            "İstemek bir dakika sürer; her talebi elle inceleriz.",
        ],
        "cta": "Doğrulama iste",
    },
    "verification_approved": {
        "subject": "Doğrulandın ✓",
        "preheader": "Rozetin artık sayfanda yayında.",
        "heading": "Doğrulandın!",
        "body": [
            "Tebrikler, {name}. Sayfan artık doğrulanmış rozeti gösteriyor, QR kodların da öyle.",
            "Bundan sonra seninkine benzeyen kullanıcı adlarını engelliyoruz ve biri seni taklit etmeye çalışırsa haber vereceğiz.",
        ],
        "cta": "Sayfamı gör",
        "showcase": {
            "heading": "Seni Bitlink’te öne çıkarabilir miyiz?",
            "text": "Doğrulanmış profilleri sitemizde ve tanıtımımızda, adın, fotoğrafın ve sayfana bir linkle sergilemek isteriz. Yeni insanların seni bulmasının bir yolu daha. İznimiz var mı?",
            "accept": "Evet, kabul ediyorum",
            "decline": "Hayır, teşekkürler",
            "note": "Cevabını istediğin zaman aynı butonlardan değiştirebilirsin.",
        },
    },
    "showcase_invite": {
        "subject": "{name}, seni Bitlink’te öne çıkarabilir miyiz?",
        "preheader": "Doğrulanmış sayfanı sergilemek isteriz.",
        "heading": "Sayfanı öne çıkarmak isteriz",
        "body": [
            "Merhaba {name}, <b>{profile_url}</b> sayfan doğrulanmış rozete sahip ve onu Bitlink’in referans profillerinden biri olarak göstermek isteriz.",
        ],
        "showcase": {
            "heading": "İznimiz var mı?",
            "text": "Doğrulanmış profilleri sitemizde ve tanıtımımızda (sosyal medya, reklamlar, bültenler), adın, fotoğrafın ve sayfana bir linkle sergileriz. Yeni insanların seni bulmasının bir yolu daha.",
            "accept": "Evet, kabul ediyorum",
            "decline": "Hayır, teşekkürler",
            "note": "Cevabını istediğin zaman aynı butonlardan değiştirebilirsin.",
        },
    },
    "verification_rejected": {
        "subject": "Doğrulama talebin hakkında",
        "preheader": "Bu sefer onaylayamadık.",
        "heading": "Sayfanı bu sefer doğrulayamadık",
        "body": [
            "Merhaba {name}, doğrulanmış rozet talebini inceledik ve şimdilik onaylayamadık.",
            "{note}",
            "14 gün sonra tekrar isteyebilirsin. Bitlink sayfandan söz eden resmî profillere linkler çok yardımcı olur.",
        ],
        "cta": "Koşulları gözden geçir",
        "note_label": "İnceleyenin notu:",
    },
    "identity_alert": {
        "subject": "Biri seni taklit ediyor olabilir",
        "preheader": "Hesabında {alert_count} yeni taklit uyarısı.",
        "heading": "Olası taklit",
        "body": [
            "Merhaba {name}, Bitlink’te seninkine benzer bir ad kullanma yönünde {alert_count} yeni girişim tespit ettik (örneğin <b>{subject}</b>).",
            "Benzer kullanıcı adlarını zaten engelledik. Ayrıntılara göz at ve seni kopyalayan her sayfayı bildir.",
        ],
        "cta": "Uyarıları gör",
    },
    "weekly_summary": {
        "subject": "Bitlink’te haftan: {views} ziyaret",
        "preheader": "Son 7 günde {views} ziyaret ve {clicks} tıklama.",
        "heading": "Son 7 günün",
        "body": [
            "Merhaba {name}, sayfan bu hafta şöyle performans gösterdi:",
            "{stats}",
            "{top_link}",
        ],
        "cta": "İstatistikleri gör",
        "stats": {"views": "ziyaret", "clicks": "link tıklaması"},
        "top_link": "En çok tıklanan linkin: <b>{title}</b>.",
    },
}
for _kind, _copy in _TR_COPY.items():
    COPY[_kind]["tr"] = _copy

FOOTER = {
    "en": {
        "marketing": "You get these tips because you have a Bitlink account.",
        "unsubscribe": "Unsubscribe from tips & summaries",
        "service": "This is a service email about your Bitlink account.",
    },
    "es": {
        "marketing": "Recibes estos consejos porque tienes una cuenta de Bitlink.",
        "unsubscribe": "Darme de baja de consejos y resúmenes",
        "service": "Este es un email de servicio sobre tu cuenta de Bitlink.",
    },
    "pt": {
        "marketing": "Você recebe estas dicas porque tem uma conta no Bitlink.",
        "unsubscribe": "Cancelar dicas e resumos",
        "service": "Este é um email de serviço sobre sua conta do Bitlink.",
    },
    "id": {
        "marketing": "Kamu menerima tips ini karena kamu punya akun Bitlink.",
        "unsubscribe": "Berhenti berlangganan tips dan ringkasan",
        "service": "Ini adalah email layanan tentang akunmu di Bitlink.",
    },
    "fr": {
        "marketing": "Tu reçois ces conseils parce que tu as un compte Bitlink.",
        "unsubscribe": "Ne plus recevoir les conseils et résumés",
        "service": "Ceci est un e-mail de service concernant ton compte Bitlink.",
    },
    "tr": {
        "marketing": "Bu ipuçlarını Bitlink hesabın olduğu için alıyorsun.",
        "unsubscribe": "İpuçları ve özetlerden çık",
        "service": "Bu, Bitlink hesabınla ilgili bir hizmet e-postasıdır.",
    },
}

EMAIL_KINDS = tuple(COPY)


@dataclass
class RenderedEmail:
    subject: str
    html: str
    text: str


def pick_language(language: str | None) -> str:
    lang = (language or "").strip().lower()[:2]
    return lang if lang in LANGUAGES else DEFAULT_LANGUAGE


def _fill(template: str, ctx: dict[str, str]) -> str:
    """Format with escaped values; unknown placeholders stay empty instead of raising."""

    class _Safe(dict):
        def __missing__(self, key: str) -> str:
            return ""

    return template.format_map(_Safe({k: html.escape(str(v)) for k, v in ctx.items()}))


def _bullets(items: list[str]) -> str:
    rows = "".join(
        f'<li style="margin:0 0 6px">{html.escape(item)}</li>' for item in items
    )
    return f'<ul style="margin:0;padding-left:20px">{rows}</ul>'


def _stats_block(views: int, clicks: int, labels: dict[str, str]) -> str:
    cell = (
        '<td style="padding:14px 18px;background:#f4f1ff;border-radius:12px;text-align:center">'
        '<div style="font-size:26px;font-weight:700;color:#1e1b4b">{n}</div>'
        '<div style="font-size:13px;color:#6b7280">{label}</div></td>'
    )
    return (
        '<table role="presentation" cellspacing="0" cellpadding="0" style="width:100%;border-collapse:separate;border-spacing:8px 0"><tr>'
        + cell.format(n=views, label=html.escape(labels["views"]))
        + cell.format(n=clicks, label=html.escape(labels["clicks"]))
        + "</tr></table>"
    )


def _strip_tags(value: str) -> str:
    import re

    text = re.sub(r"<li[^>]*>", "- ", value)
    text = re.sub(r"</li>|</tr>|<br\s*/?>", "\n", text)
    text = re.sub(r"<[^>]+>", "", text)
    return html.unescape(re.sub(r"\n{2,}", "\n", text)).strip()


def _showcase_block(copy: dict | None, ctx: dict) -> tuple[str, list[str]]:
    """The "can we feature you?" question with accept / decline buttons (HTML and plain text)."""
    accept_url, decline_url = ctx.get("showcase_accept_url"), ctx.get("showcase_decline_url")
    if not copy or not accept_url or not decline_url:
        return "", []
    button = (
        '<td style="border-radius:999px;{bg}"><a href="{url}" style="display:inline-block;padding:11px 22px;'
        'font-size:14px;font-weight:700;color:{color};text-decoration:none;border-radius:999px">{label}</a></td>'
    )
    accept = button.format(
        bg="background:#6d28d9", url=html.escape(accept_url, quote=True), color="#ffffff",
        label=html.escape(copy["accept"]),
    )
    decline = button.format(
        bg="background:#ffffff;border:1px solid #d6d0ee", url=html.escape(decline_url, quote=True),
        color="#374151", label=html.escape(copy["decline"]),
    )
    block = f"""<div style="margin-top:28px;padding:22px 20px;background:#f4f1ff;border-radius:14px">
<div style="margin:0 0 8px;font-size:17px;font-weight:700;color:#1e1b4b">{html.escape(copy["heading"])}</div>
<div style="margin:0 0 14px;font-size:15px;line-height:1.55;color:#374151">{html.escape(copy["text"])}</div>
<table role="presentation" cellspacing="0" cellpadding="0"><tr>{accept}<td style="width:10px"></td>{decline}</tr></table>
<div style="margin-top:12px;font-size:12px;line-height:1.5;color:#6b7280">{html.escape(copy["note"])}</div>
</div>"""
    text = [
        "",
        copy["heading"],
        copy["text"],
        f"{copy['accept']}: {accept_url}",
        f"{copy['decline']}: {decline_url}",
        copy["note"],
    ]
    return block, text


def render(
    kind: str,
    language: str | None,
    ctx: dict,
    *,
    cta_url: str,
    unsubscribe_url: str | None = None,
) -> RenderedEmail:
    """Build subject + HTML + plain text for ``kind`` in ``language`` (falls back to English)."""
    lang = pick_language(language)
    copy = COPY[kind][lang]
    plain_ctx = {k: v for k, v in ctx.items() if isinstance(v, (str, int, float))}

    paragraphs: list[str] = []
    for raw in copy["body"]:
        if raw == "{missing}":
            items = [copy["missing"][m] for m in ctx.get("missing", []) if m in copy["missing"]]
            if items:
                paragraphs.append(_bullets(items))
        elif raw == "{places}":
            paragraphs.append(_bullets(copy["places"]))
        elif raw == "{note}":
            if ctx.get("note"):
                paragraphs.append(
                    f'<b>{html.escape(copy["note_label"])}</b> {html.escape(str(ctx["note"]))}'
                )
        elif raw == "{stats}":
            paragraphs.append(_stats_block(int(ctx.get("views", 0)), int(ctx.get("clicks", 0)), copy["stats"]))
        elif raw == "{top_link}":
            if ctx.get("top_link"):
                paragraphs.append(_fill(copy["top_link"], {"title": ctx["top_link"]}))
        else:
            paragraphs.append(_fill(raw, plain_ctx))

    subject = _fill(copy["subject"], plain_ctx)
    subject = html.unescape(subject)
    preheader = _fill(copy["preheader"], plain_ctx)
    heading = _fill(copy["heading"], plain_ctx)
    footer = FOOTER[lang]
    marketing = kind in MARKETING_KINDS and unsubscribe_url
    footer_html = (
        f'{html.escape(footer["marketing"])} <a href="{html.escape(unsubscribe_url)}" style="color:#6b7280">{html.escape(footer["unsubscribe"])}</a>'
        if marketing
        else html.escape(footer["service"])
    )
    # Kinds whose only action is the showcase question have no main button.
    cta_html = ""
    if copy.get("cta"):
        cta_html = (
            '<table role="presentation" cellspacing="0" cellpadding="0" style="margin-top:8px"><tr>'
            '<td style="border-radius:999px;background:#6d28d9">'
            f'<a href="{html.escape(cta_url, quote=True)}" style="display:inline-block;padding:13px 26px;font-size:15px;'
            f'font-weight:700;color:#ffffff;text-decoration:none;border-radius:999px">{html.escape(copy["cta"])}</a>'
            "</td></tr></table>"
        )
    body_html = "".join(
        f'<div style="margin:0 0 16px;font-size:16px;line-height:1.55;color:#374151">{p}</div>'
        for p in paragraphs
    )

    showcase_html, showcase_text = _showcase_block(copy.get("showcase"), ctx)

    page = f"""<!doctype html>
<html lang="{lang}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<meta name="color-scheme" content="light"><title>{html.escape(subject)}</title></head>
<body style="margin:0;padding:0;background:#f6f5fb;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,Helvetica,Arial,sans-serif">
<div style="display:none;max-height:0;overflow:hidden;opacity:0">{preheader}</div>
<table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="background:#f6f5fb"><tr><td align="center" style="padding:32px 16px">
<table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="max-width:560px">
<tr><td style="padding:0 4px 18px;font-size:22px;font-weight:800;color:#5b21b6;letter-spacing:-0.5px">bitlink</td></tr>
<tr><td style="background:#ffffff;border-radius:18px;padding:32px 28px;border:1px solid #ece9f7">
<h1 style="margin:0 0 18px;font-size:24px;line-height:1.25;color:#111827">{heading}</h1>
{body_html}
{cta_html}
{showcase_html}
</td></tr>
<tr><td style="padding:18px 8px;font-size:12px;line-height:1.5;color:#9ca3af;text-align:center">{footer_html}</td></tr>
</table></td></tr></table></body></html>"""

    text_parts = [_strip_tags(heading), ""] + [_strip_tags(p) for p in paragraphs]
    if copy.get("cta"):
        text_parts += ["", f"{copy['cta']}: {cta_url}"]
    text_parts += showcase_text
    text_parts += ["", footer["service"] if not marketing else footer["marketing"]]
    if marketing:
        text_parts.append(f"{footer['unsubscribe']}: {unsubscribe_url}")
    return RenderedEmail(subject=subject, html=page, text="\n".join(text_parts))
