"""Generate 1200x630 monochrome social cards into public/og/ from existing
site photography (public/media/v8) + the ARKA mark. Run from repo root:
    python3 scripts/assets/generate-og.py
Needs Pillow and ImageMagick (for the SVG logo)."""
import os, re, subprocess, sys, tempfile, textwrap
from PIL import Image, ImageDraw, ImageFont, ImageEnhance, ImageOps, ImageFilter

ROOT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
P = lambda *a: os.path.join(ROOT, *a)
OUT = P("public", "og"); os.makedirs(OUT, exist_ok=True)
HEAD = ImageFont.truetype(P("public/fonts/Michroma-Regular.ttf"), 50)
SMALL = ImageFont.truetype(P("public/fonts/Michroma-Regular.ttf"), 17)
BODY = ImageFont.truetype(P("public/fonts/Exo-VariableFont_wght.ttf"), 26)

logo_png = os.path.join(tempfile.mkdtemp(), "logo.png")
subprocess.run(["magick", "-background", "none", "-density", "300", P("public/arka-logo.svg"), "-resize", "92x92", logo_png], check=True)
LOGO = Image.open(logo_png).convert("RGBA")

def card(name, photo, eyebrow, title, sub="AI Consulting · Greater Toronto Area"):
    im = Image.open(P("public/media/v8", f"{photo}-1600.webp")).convert("RGB")
    im = ImageOps.fit(im, (1200, 630), Image.LANCZOS)
    im = ImageOps.grayscale(im).convert("RGB")
    im = ImageEnhance.Brightness(ImageEnhance.Contrast(im).enhance(1.1)).enhance(0.45)
    # left-to-right shade for legibility
    shade = Image.linear_gradient("L").rotate(90).resize((1200, 630))
    shade = ImageOps.invert(shade).point(lambda v: int(v * 0.85))
    im = Image.composite(Image.new("RGB", im.size, (5, 6, 10)), im, shade)
    d = ImageDraw.Draw(im)
    d.rectangle([40, 40, 1160, 590], outline=(255, 255, 255, 40), width=1)
    im.paste(LOGO, (72, 72), LOGO)
    d.text((182, 100), "ARKA", font=SMALL, fill=(245, 245, 247), anchor="lm")
    d.text((182, 126), "arkalegion.com", font=SMALL, fill=(150, 154, 162), anchor="lm")
    d.text((72, 250), eyebrow.upper(), font=SMALL, fill=(170, 174, 182))
    lines = textwrap.wrap(title, 26)[:3]
    y = 290
    for ln in lines:
        d.text((72, y), ln, font=HEAD, fill=(245, 245, 247)); y += 66
    d.line([72, y + 20, 132, y + 20], fill=(230, 233, 238), width=2)
    d.text((72, y + 40), sub, font=BODY, fill=(190, 194, 200))
    im.save(os.path.join(OUT, f"{name}.jpg"), "JPEG", quality=84, optimize=True, progressive=True)

PAGES = [
    ("home", "orbit-day", "AI Consulting", "AI consulting for what comes next."),
    ("services", "orbit-night", "Services", "Four disciplines, one growth system."),
    ("service-ai-solutions", "ai-datacentre", "AI Solutions", "AI systems that do the repetitive work."),
    ("service-web-development", "web-code", "Web & Software Development", "Websites and platforms built to perform."),
    ("service-digital-marketing", "mkt-analytics", "Digital Marketing", "Marketing that compounds into growth."),
    ("service-technology-consulting", "con-circuit", "Technology Consulting", "Clear technology decisions, built to scale."),
    ("local-ai-automation-toronto", "ai-datacentre", "Toronto & GTA", "AI automation for Toronto businesses."),
    ("local-web-design-toronto", "web-code", "Toronto & GTA", "Web design and development in Toronto."),
    ("local-custom-software-development-toronto", "con-blueprint", "Toronto & GTA", "Custom software development for Toronto teams."),
    ("local-digital-marketing-gta", "mkt-analytics", "Mississauga · Vaughan · Markham", "Digital marketing across the GTA."),
    ("work", "night-sky", "Work", "Selected client builds."),
    ("work-royal-caspian", "case-luxury-interior", "Case study · Web Platform", "Royal Caspian"),
    ("work-healexa-clinic", "case-rehab", "Case study · Healthcare Website", "Healexa Clinic"),
    ("work-mehri-noshad", "case-toronto", "Case study · Real Estate Website", "Mehri Noshad"),
    ("work-six-side-marketing", "case-edit-suite", "Case study · Agency Website", "Six Side Marketing"),
    ("work-noctavius-aviation", "case-jet", "Case study · Aviation Website", "Noctavius Aviation"),
    ("about", "orbit-day", "About", "The ARKA Studio."),
    ("contact", "aurora", "Contact", "Let's build what's next."),
    ("blog", "night-sky", "Journal", "Guides on AI, web & digital growth."),
    ("local-ai-receptionist-toronto", "ai-robot", "AI Receptionist · Toronto & GTA", "An AI receptionist that never misses a lead."),
    ("local-ai-chatbot-development-toronto", "ai-network", "AI Chatbots · Toronto & GTA", "Custom AI chatbots for your business."),
    ("local-n8n-make-automation-agency", "con-network", "n8n · Make.com", "n8n and Make.com automation, built properly."),
    ("local-website-redesign-toronto", "web-desk", "Website Redesign · Toronto", "A website redesign that keeps your rankings."),
    ("local-real-estate-agent-websites", "case-toronto", "Real Estate", "Websites for real estate agents."),
    ("local-clinic-website-design", "case-rehab", "Healthcare", "Clinic websites patients can use."),
    ("local-home-service-business-websites", "case-luxury-interior", "Home & Local Services", "Websites for home service businesses."),
    ("local-ai-automation-for-real-estate", "ai-3d", "Real Estate · AI", "AI automation for real estate teams."),
    ("local-local-seo-toronto", "mkt-growth", "Local SEO · Toronto & GTA", "Local SEO for Toronto businesses."),
    ("local-web-app-development-toronto", "web-laptop", "Web Applications · Toronto", "Web apps and portals built for your workflow."),
    ("local-ai-consulting-toronto", "con-strategy", "AI Consulting · Toronto & GTA", "AI consulting for Toronto businesses."),
    ("local-ai-strategy-consulting", "con-blueprint", "AI Strategy", "An AI strategy built around how you work."),
    ("local-ai-readiness-assessment", "mkt-dashboard", "AI Readiness", "Is your business ready for AI?"),
    ("local-ai-implementation-services", "ai-datacentre", "AI Implementation", "From AI plan to AI in production."),
    ("local-generative-ai-consulting", "ai-3d", "Generative AI", "Generative AI, applied where it earns its place."),
    ("local-llm-integration-consulting", "con-network", "LLM Integration", "Large language models, built into your software."),
    ("local-ai-consulting-small-business", "web-team", "AI · Small Business", "AI consulting sized for small businesses."),
    ("local-ai-consulting-for-clinics", "case-rehab", "AI · Clinics", "AI for clinics, with privacy designed in."),
    ("local-ai-consulting-professional-services", "web-desk", "AI · Professional Services", "AI for firms that sell expertise."),
    ("local-n8n-workflow-automation-toronto", "con-network", "n8n Automation · Toronto & GTA", "n8n workflow automation for Toronto businesses."),
    ("local-make-automation-toronto", "con-network", "Make Automation · Toronto & GTA", "Make.com automation built and managed for you."),
    ("local-ai-agents-toronto", "ai-3d", "AI Agents · Toronto & GTA", "Custom AI agents for your business."),
    ("local-restaurant-website-design-toronto", "web-desk", "Restaurant Websites · Toronto & GTA", "Restaurant websites that bring people in."),
    ("local-law-firm-website-toronto", "web-desk", "Law Firm Websites · Toronto & GTA", "Law firm websites that build trust and get calls."),
    ("local-e-commerce-website-toronto", "web-laptop", "E-Commerce · Toronto & GTA", "E-commerce websites built to convert."),
    ("local-dental-clinic-website-toronto", "case-rehab", "Dental Clinic Websites · Toronto & GTA", "Dental clinic websites patients trust."),
    ("local-contractor-website-toronto", "case-luxury-interior", "Contractor Websites · Toronto & GTA", "Contractor websites that generate leads."),
    ("local-api-integration-toronto", "con-circuit", "API Integration · Toronto & GTA", "API integrations that connect your tools."),
    ("local-social-media-automation-toronto", "mkt-analytics", "Social Automation · Toronto & GTA", "Social media automation without losing your voice."),
    ("local-ai-customer-service-toronto", "ai-robot", "AI Customer Service · Toronto & GTA", "AI-powered customer service that handles the first line."),
    ("local-web-design-mississauga", "web-code", "Web Design · Mississauga", "Web design and development in Mississauga."),
    ("local-web-design-brampton", "web-laptop", "Web Design · Brampton", "Web design and development in Brampton."),
    ("local-web-design-markham", "web-desk", "Web Design · Markham", "Web design and development in Markham."),
    ("local-web-design-vaughan", "web-team", "Web Design · Vaughan", "Web design and development in Vaughan."),
    ("local-small-business-website-toronto", "web-team", "Small Business Websites · Toronto & GTA", "Websites for small businesses that do real work."),
    ("local-crm-automation-toronto", "mkt-dashboard", "CRM Automation · Toronto & GTA", "CRM automation so your pipeline runs itself."),
    ("local-saas-web-app-toronto", "web-code", "SaaS Development · Toronto & GTA", "SaaS and web app development in Toronto."),
]
# python3 scripts/assets/generate-og.py --missing   draws only cards that do not exist yet
ONLY_MISSING = "--missing" in sys.argv
skip = lambda n: ONLY_MISSING and os.path.exists(os.path.join(OUT, f"{n}.jpg"))
for a in PAGES:
    if not skip(a[0]): card(*a)

# one card per Journal article, titled from its <h1>
BLOG_PHOTO = {"ai": "ai-network", "web": "web-desk", "market": "mkt-growth", "lead": "mkt-dashboard", "software": "con-blueprint", "aoda": "laptop-glow", "n8n": "con-network", "seo": "mkt-growth"}
bdir = P("public", "blog")
for f in sorted(os.listdir(bdir)):
    if not f.endswith(".html"): continue
    s = open(os.path.join(bdir, f)).read()
    h1 = re.sub("<[^>]+>", "", re.search(r"<h1>(.*?)</h1>", s, re.S).group(1)).replace("&amp;", "&").strip()
    h1 = re.split(r":\s", h1)[0] if len(h1) > 70 else h1
    slug = f[:-5]
    key = next((v for k, v in BLOG_PHOTO.items() if k in slug), "ai-3d")
    if skip(f"blog-{slug}"): continue
    card(f"blog-{slug}", key, "ARKA Journal", h1)
print("og cards:", len(os.listdir(OUT)))
