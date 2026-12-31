// Shared by the public pages: the WhatsApp link and the English / עברית switch.

// The WhatsApp link lives here and nowhere else: change it once, every button follows.
window.NUCLEATE_WHATSAPP = "https://chat.whatsapp.com/G3W1YmnVYJpI4gkq1LAKXu";
document.querySelectorAll("a[data-join]").forEach(a => { a.href = window.NUCLEATE_WHATSAPP; a.target = "_blank"; a.rel = "noopener"; a.dataset.umamiEvent = "Join WhatsApp"; });

// Visitor statistics (Umami, no cookies): https://cloud.umami.is. Counts only on the real site, not on test copies.
(() => {
  const s = document.createElement("script"); s.defer = true; s.src = "https://cloud.umami.is/script.js";
  s.dataset.websiteId = "4c7476ca-82fd-42a9-8431-e84540afb843"; s.dataset.domains = "danscharf.github.io";
  document.head.appendChild(s);
})();

// Hebrew wording for the menu, footer, front page and newsletter: "English text": "Hebrew text".
// If you change an English sentence on a page, change it here too, or it stays in English.
// (The map's and the universe's own texts are in ecosystem-map.js, universe.js and biotech-universe.json.)
const HE = {
  // menu + footer
  "Technion Branch": "סניף הטכניון", "Newsletter": "ניוזלטר", "Ecosystem map": "מפת האקוסיסטם", "Map": "מפה", "Biotech universe": "יקום הביוטק", "Universe": "יקום",
  "Join on WhatsApp": "הצטרפות לוואטסאפ", "Join": "הצטרפות", "Nucleate – Technion Branch": "נוקלייאט – סניף הטכניון", "Home": "דף הבית", "Suggest": "הצעות", "Team sign-in": "כניסת צוות",
  // front page
  "Nucleate": "נוקלייאט", "We connect Technion students with the biotech industry.": "מחברים בין סטודנטים בטכניון לתעשיית הביוטק.",
  "Where do you want to start?": "מאיפה מתחילים?",
  "Events, jobs, grants and news picked for all students.": "אירועים, משרות, מלגות וחדשות שבחרנו לכל הסטודנטים.", "Read the latest issue": "לגיליון האחרון",
  "Over 400 Israeli biotech, pharma and foodtech companies on one map.": "יותר מ-400 חברות ביוטק, פארמה ופודטק ישראליות על מפה אחת.", "Explore the map": "למפה",
  "Ten fields of biotech, and a 2-minute quiz to find the one that fits you.": "עשרה תחומים בביוטק, ושאלון של 2 דקות שיעזור למצוא את התחום שמתאים לכם.", "Find your field": "למצוא את התחום שלי",
  "Who we are": "מי אנחנו",
  "Nucleate is a global, student-led organization that helps grow the next generation of biotech leaders.": "נוקלייאט הוא ארגון בינלאומי בהובלת סטודנטים, שעוזר להצמיח את הדור הבא של מובילי הביוטק.",
  "At the Technion, we connect students with the industry through events, company visits and a newsletter.": "בטכניון אנחנו מחברים בין סטודנטים לתעשייה דרך אירועים, סיורים בחברות וניוזלטר.",
  "More about Nucleate": "עוד על נוקלייאט",
  // newsletter
  "Biotech events, jobs and opportunities worth your time, gathered into one site for all students.": "אירועים, משרות והזדמנויות בביוטק ששווים את הזמן שלכם, מרוכזים באתר אחד לכל הסטודנטים.",
  "Join the WhatsApp group": "לקבוצת הוואטסאפ", "The newsletter": "הניוזלטר", "Latest issue": "הגיליון האחרון", "Issue": "גיליון", "Everything in this issue has already passed.": "כל מה שהיה בגיליון הזה כבר עבר.", "That one has already passed. Here's the rest of the issue.": "זה כבר עבר. הנה שאר הגיליון.",
  "Tap ★ on anything you're interested in, so we know what to bring more of.": "לחצו על ★ במה שמעניין אתכם, וככה נדע ממה להביא עוד.",
  "Loading…": "טוען…", "Calendar": "לוח אירועים", "Coming up": "בקרוב", "Upcoming events from recent issues.": "אירועים קרובים מהגיליונות האחרונים.",
  "Know something we should share?": "יש משהו שכדאי לשתף?",
  "An event, a grant, a job, a program. Send it to the team. We read every suggestion, and if it fits, it goes into an upcoming issue.": "אירוע, מלגה, משרה או תוכנית: שלחו לצוות. אנחנו קוראים כל הצעה, ואם היא מתאימה היא תופיע באחד הגיליונות הבאים.",
  "What is it? *": "מה זה? *", "e.g. Biotech founders panel": "למשל: פאנל יזמי ביוטק", "Link": "קישור", "Date": "תאריך", "Where": "איפה", "Campus, city, or Online": "קמפוס, עיר או אונליין",
  "Anything else we should know?": "עוד משהו שכדאי שנדע?", "Your name (optional)": "השם שלכם (לא חובה)", "Send suggestion": "שליחת ההצעה",
  "Not sure which field is for you? Explore 10 fields or take the 2-minute quiz.": "לא בטוחים איזה תחום מתאים לכם? הכירו 10 תחומים או ענו על שאלון של 2 דקות.",
  "Get the newsletter every week": "לקבל את הניוזלטר בוואטסאפ", "Join the Nucleate Technion WhatsApp group. Share it with friends who'd want it.": "הצטרפו לקבוצת הוואטסאפ של נוקלייאט טכניון, ושתפו חברים שזה יעניין אותם.",
  // newsletter: issues and cards
  "Event": "אירוע", "Funding / Grant": "מימון / מענק", "Job / Internship": "משרה / התמחות", "Research scholarship": "מלגת מחקר", "Research news": "חדשות מחקר", "Industry news": "חדשות מהתעשייה", "Call for applications": "קול קורא", "Tool / Resource": "כלי / משאב", "Item": "פריט",
  "Coming up soon": "ממש בקרוב", "Events": "אירועים", "Opportunities": "הזדמנויות", "Science & industry": "מדע ותעשייה", "Resources": "כלים ומשאבים", "Funding & scholarships": "מימון ומלגות", "Jobs & programs": "משרות ותוכניות",
  "Bachelor's": "תואר ראשון", "Master's": "תואר שני", "PhD": "דוקטורט", "All levels": "לכל התארים", "All": "הכול", "ISSUE": "גיליון",
  "Abroad": "בחו״ל", "In Israel": "בארץ", "Online": "אונליין", "Apply by": "הגשה עד", "Read more": "לקריאה נוספת", "Show less": "פחות", "Open": "פתיחה", "Add to calendar": "הוספה ליומן", "Add": "ליומן", "Google Calendar": "יומן Google", "Apple / Outlook (.ics)": "Apple / Outlook (.ics)",
  "I'm interested": "מעניין אותי", "Interested": "סימנתי", "Share": "שיתוף", "Share this issue": "שיתוף הגיליון", "Share on WhatsApp": "שיתוף בוואטסאפ", "Copy link": "העתקת קישור", "Filter": "סינון", "Choose an issue": "בחירת גיליון",
  "The first issue hasn't been published yet. Join the WhatsApp group to get it when it's out.": "הגיליון הראשון עוד לא פורסם. הצטרפו לקבוצת הוואטסאפ כדי לקבל אותו כשייצא.",
  "No upcoming events right now. Join the WhatsApp group to hear about the next ones.": "אין כרגע אירועים קרובים. הצטרפו לקבוצת הוואטסאפ כדי לשמוע על הבאים.",
  "The newsletter didn't load. Check your connection, or turn off your ad blocker for this page.": "הניוזלטר לא נטען. בדקו את החיבור לאינטרנט, או כבו את חוסם הפרסומות בדף הזה.", "Try again": "לנסות שוב",
  "Events will show here once the newsletter loads.": "האירועים יופיעו כאן אחרי שהניוזלטר ייטען.",
  "Thanks! We'll bring more like this.": "תודה! נביא עוד כאלה.", "Couldn't save that. Check your connection and try again.": "לא הצלחנו לשמור. בדקו את החיבור ונסו שוב.", "Link copied.": "הקישור הועתק.", "Copy this link:": "העתיקו את הקישור:",
  "Tell us what it is (at least a few words).": "ספרו לנו מה זה (לפחות כמה מילים).", "Thanks! You've sent a few already. Please wait a bit before sending more.": "תודה! כבר שלחתם כמה הצעות. חכו קצת לפני ששולחים עוד.", "Links should start with https://": "קישור צריך להתחיל ב-https://",
  "Thanks, the team got it. If it fits, you'll see it in an upcoming issue.": "תודה, ההצעה הגיעה לצוות. אם היא מתאימה, תראו אותה באחד הגיליונות הבאים.",
  "This is taking longer than usual. Your text is still here. Check your connection and keep this page open.": "זה לוקח יותר זמן מהרגיל. הטקסט שלכם נשמר כאן. בדקו את החיבור והשאירו את הדף פתוח.",
  "Couldn't send it. Your text is still here. Check your connection and try again.": "השליחה לא הצליחה. הטקסט שלכם עדיין כאן. בדקו את החיבור ונסו שוב."
};
(() => {
  const KEY = "nbm-lang";   // same key as the map and the universe, so the choice follows people around
  const read = () => { try { return localStorage.getItem(KEY) === "he" ? "he" : "en"; } catch (e) { return "en"; } };
  window.siteLang = read();
  window.tr = s => window.siteLang === "he" && HE[s] || s;
  // These parts are drawn by their own scripts, in the right language already.
  const OWN = "script,style,noscript,#nbm,#u,#issue,#upcoming,#ipick,#issueH,#sMsg,[data-lang]";
  const texts = [], attrs = [];
  const walk = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
  for (let n; (n = walk.nextNode());) { const k = n.nodeValue.trim(); if (k && HE[k] && !n.parentElement.closest(OWN)) texts.push([n, k, n.nodeValue]); }
  document.querySelectorAll("[placeholder]").forEach(el => { if (!el.closest(OWN) && HE[el.placeholder]) attrs.push([el, el.placeholder]); });
  function apply() {
    const he = window.siteLang === "he", root = document.documentElement; root.lang = window.siteLang; root.dir = he ? "rtl" : "ltr";
    texts.forEach(([n, k, raw]) => { n.nodeValue = raw.replace(k, () => window.tr(k)); });
    attrs.forEach(([el, k]) => { el.placeholder = window.tr(k); });
    document.querySelectorAll(".langsw [data-lang]").forEach(b => b.setAttribute("aria-pressed", b.dataset.lang === window.siteLang));
  }
  window.setSiteLang = l => { window.siteLang = l === "he" ? "he" : "en"; try { localStorage.setItem(KEY, window.siteLang); } catch (e) {} apply(); dispatchEvent(new Event("site-lang")); };
  document.querySelectorAll(".langsw").forEach(g => g.addEventListener("click", e => { const b = e.target.closest("[data-lang]"); if (b && b.dataset.lang !== window.siteLang) window.setSiteLang(b.dataset.lang); }));
  apply();
})();
