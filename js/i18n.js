/**
 * Aapalej Timezrit — English / Arabic translations and language switching.
 *
 * Classic browser script (no modules, no build step).
 *
 * - Elements carry `data-i18n="key"` for text content and
 *   `data-i18n-attr="attribute:key;other:key"` for attributes.
 * - The chosen language is stored in localStorage (when available); otherwise
 *   the browser's preferred language decides, defaulting to English.
 * - Switching updates <html lang dir>, static copy, attributes and the switch
 *   button, then dispatches a `languagechange` event on `document` so dynamic
 *   UI in js/main.js can refresh its text.
 */
(function () {
  "use strict";

  var STORAGE_KEY = "aapalej-language";
  var DEFAULT_LANGUAGE = "en";
  var SUPPORTED_LANGUAGES = ["en", "ar"];

  var translations = {
    /* Document metadata */
    "meta.title": {
      en: "Aapalej Timezrit — Outdoor, Leisure & Youth Exchanges",
      ar: "أباليج تيمزريت — الهواء الطلق والترفيه وتبادل الشباب",
    },
    "meta.description": {
      en: "Association Algérienne de Plein Air, Loisirs et Échanges de Jeunes in Timezrit, Boumerdès. Weekend mountain hikes, creative workshops and inter-wilaya youth exchanges across Algeria.",
      ar: "الجمعية الجزائرية للهواء الطلق والترفيه وتبادل الشباب في تيمزريت، بومرداس. رحلات جبلية في نهاية الأسبوع، وورشات إبداعية، وتبادلات شبابية بين الولايات عبر الجزائر.",
    },
    "meta.socialDescription": {
      en: "Weekend mountain hikes, creative workshops and inter-wilaya youth exchanges in Timezrit, Boumerdès.",
      ar: "رحلات جبلية في نهاية الأسبوع، وورشات إبداعية، وتبادلات شبابية بين الولايات في تيمزريت، بومرداس.",
    },
    "meta.locale": {
      en: "en_US",
      ar: "ar_DZ",
    },
    "meta.activitiesTitle": {
      en: "Our activities — Aapalej Timezrit",
      ar: "أنشطتنا — أباليج تيمزريت",
    },
    "meta.activitiesDescription": {
      en: "Explore Aapalej Timezrit activities: outdoor trips, tree planting, community festivals, camps and youth exchanges in Timezrit, Boumerdès and across Algeria.",
      ar: "اكتشف أنشطة أباليج تيمزريت: رحلات الهواء الطلق، حملات التشجير، المهرجانات المجتمعية، المخيمات والتبادلات الشبابية في تيمزريت، بومرداس وعبر الجزائر.",
    },
    "meta.activitiesSocialDescription": {
      en: "Outdoor trips, tree planting, festivals, camps and youth exchanges with Aapalej Timezrit.",
      ar: "رحلات الهواء الطلق والتشجير والمهرجانات والمخيمات والتبادلات الشبابية مع أباليج تيمزريت.",
    },
    "meta.galleryTitle": {
      en: "Field gallery — Aapalej Timezrit",
      ar: "معرض الصور — أباليج تيمزريت",
    },
    "meta.galleryDescription": {
      en: "Photo albums from Aapalej Timezrit outings and events: Timezrit Festival 2026, African Youth Camp, Lake Tonga, tree planting, spring outings, the regional championship and association moments.",
      ar: "ألبومات صور من رحلات وأنشطة أباليج تيمزريت: مهرجان تيمزريت 2026، المخيم الإفريقي للشباب، بحيرة طونڨا بالقالة، حملة تشجير، نزهة العطلة الربيعية، البطولة الجهوية للسروبان، ولحظات من الجمعية.",
    },
    "meta.gallerySocialDescription": {
      en: "Browse 85 photos from Aapalej Timezrit events and outings across Algeria.",
      ar: "تصفح 85 صورة من أنشطة ورحلات أباليج تيمزريت عبر الجزائر.",
    },
    "meta.joinTitle": {
      en: "Join us — Aapalej Timezrit",
      ar: "انضم إلينا — أباليج تيمزريت",
    },
    "meta.joinDescription": {
      en: "Join Aapalej Timezrit: share your personal information to take part in outdoor outings, tree planting, camps, creative activities and youth exchanges in Timezrit, Boumerdès.",
      ar: "انضم إلى أباليج تيمزريت: شارك معلوماتك الشخصية للمشاركة في رحلات الهواء الطلق وحملات التشجير والمخيمات والأنشطة الإبداعية والتبادلات الشبابية في تيمزريت، بومرداس.",
    },
    "meta.joinSocialDescription": {
      en: "Share your details to join Aapalej Timezrit activities and youth exchanges across Algeria.",
      ar: "شارك معلوماتك للانضمام إلى أنشطة أباليج تيمزريت والتبادلات الشبابية عبر الجزائر.",
    },

    /* Shared UI */
    "common.skip": {
      en: "Skip to main content",
      ar: "تخطَّ إلى المحتوى الرئيسي",
    },
    "common.newTab": {
      en: "(opens in a new tab)",
      ar: "(يفتح في علامة تبويب جديدة)",
    },
    "brand.home": {
      en: "Aapalej Timezrit — back to top",
      ar: "أباليج تيمزريت — العودة إلى الأعلى",
    },
    "brand.homePage": {
      en: "Aapalej Timezrit — home page",
      ar: "أباليج تيمزريت — الصفحة الرئيسية",
    },
    "brand.logoAlt": {
      en: "Aapalej Timezrit logo",
      ar: "شعار أباليج تيمزريت",
    },
    "nav.primaryLabel": {
      en: "Primary navigation",
      ar: "التنقل الرئيسي",
    },
    "nav.mobileLabel": {
      en: "Mobile navigation",
      ar: "قائمة التنقل للهاتف",
    },
    "nav.home": {
      en: "Home",
      ar: "الرئيسية",
    },
    "nav.activities": {
      en: "Activities",
      ar: "الأنشطة",
    },
    "nav.gallery": {
      en: "Gallery",
      ar: "معرض الصور",
    },
    "nav.join": {
      en: "Join us",
      ar: "انضم إلينا",
    },
    "nav.openMenu": {
      en: "Open menu",
      ar: "افتح القائمة",
    },
    "nav.closeMenu": {
      en: "Close menu",
      ar: "أغلق القائمة",
    },
    "lang.arabic": {
      en: "العربية",
      ar: "العربية",
    },
    "lang.english": {
      en: "English",
      ar: "English",
    },
    "lang.switchToArabic": {
      en: "Switch to Arabic",
      ar: "التبديل إلى العربية",
    },
    "lang.switchToEnglish": {
      en: "Switch to English",
      ar: "التبديل إلى الإنجليزية",
    },

    /* Hero */
    "hero.title": {
      en: "AAPALEJ - Timezrit.",
      ar: "أباليج - تيمزريت.",
    },
    "hero.lead": {
      en: "Algerian Association for Outdoor Activities, Recreation, and Youth Exchanges. A youth association dedicated to organizing exploratory tourist trips, recreational activities, youth exchanges, and child welfare programs.",
      ar: "الجمعية الجزائرية للهواء الطلق والترفيه وتبادل الشباب. جمعية شبابية تهدف إلى تنظيم رحلات سياحية استكشافية، وأنشطة ترفيهية، وتبادلات شبابية، وبرامج رعاية الطفولة.",
    },
    "hero.explore": {
      en: "Explore activities",
      ar: "استكشف الأنشطة",
    },
    "hero.join": {
      en: "Join us",
      ar: "انضم إلينا",
    },
    "hero.metrics.outings": {
      en: "Annual outings",
      ar: "رحلات سنوية",
    },
    "hero.metrics.wilayas": {
      en: "Partner wilayas",
      ar: "ولايات شريكة",
    },
    "hero.metrics.youth": {
      en: "Active youth",
      ar: "شباب نشطون",
    },
    "hero.photo1.caption": {
      en: "FIELD VISIT • FISHING HARBOUR",
      ar: "زيارة ميدانية • ميناء الصيد",
    },
    "hero.photo1.place": {
      en: "ALGERIA",
      ar: "الجزائر",
    },
    "hero.photo1.description": {
      en: "A volunteer in the association vest carrying a child while visiting fishing boats at the harbour.",
      ar: "متطوع يرتدي سترة الجمعية يحمل طفلة أثناء زيارة قوارب الصيد في الميناء.",
    },
    "hero.photo1.alt": {
      en: "Volunteer in an orange association vest holding a child by fishing boats",
      ar: "متطوع بسترة برتقالية يحمل طفلة بجانب قوارب الصيد",
    },
    "hero.photo2.caption": {
      en: "TIMEZRIT FESTIVAL 2026 • YOUTH CELEBRATION",
      ar: "مهرجان تيمزريت 2026 • فرحة الأطفال",
    },
    "hero.photo2.place": {
      en: "TIMEZRIT, BOUMERDÈS",
      ar: "تيمزريت، بومرداس",
    },
    "hero.photo2.description": {
      en: "A young boy smiles on stage in front of a crowd of children and families at the Timezrit Festival 2026.",
      ar: "طفل يبتسم على المسرح أمام حشد من الأطفال والعائلات في مهرجان تيمزريت 2026.",
    },
    "hero.photo2.alt": {
      en: "A smiling boy on stage in front of a crowd at the Timezrit Festival 2026",
      ar: "طفل مبتسم على المسرح أمام حشد في مهرجان تيمزريت 2026",
    },
    "hero.photo3.caption": {
      en: "AFRICAN YOUTH CAMP • SAHARA",
      ar: "المخيم الإفريقي للشباب • الصحراء",
    },
    "hero.photo3.place": {
      en: "ALGERIA",
      ar: "الجزائر",
    },
    "hero.photo3.description": {
      en: "Tents pitched in a red-sand desert oasis during the African Youth Exchange Camp.",
      ar: "خيام منصوبة في واحة رملية حمراء خلال المخيم الإفريقي لتواصل الشباب.",
    },
    "hero.photo3.alt": {
      en: "Tents and palm groves at the African Youth Exchange Camp in the desert",
      ar: "خيام وبساتين نخيل في المخيم الإفريقي لتواصل الشباب بالصحراء",
    },
    "hero.photo4.caption": {
      en: "COMMUNITY • VOLUNTEERS IN ACTION",
      ar: "العمل التطوعي • متطوعون في الميدان",
    },
    "hero.photo4.place": {
      en: "TIMEZRIT, BOUMERDÈS",
      ar: "تيمزريت، بومرداس",
    },
    "hero.photo4.description": {
      en: "Volunteers posing with shovels after a tree planting day in Timezrit.",
      ar: "متطوعون يلتقطون صورة جماعية مع مجارفهم بعد يوم تشجير في تيمزريت.",
    },
    "hero.photo4.alt": {
      en: "Group of volunteers in orange vests holding shovels after a tree planting day",
      ar: "مجموعة من المتطوعين بسترات برتقالية يحملون مجارفهم بعد يوم تشجير",
    },
    "hero.photo5.caption": {
      en: "SPRING HOLIDAY • ALGIERS OUTING",
      ar: "العطلة الربيعية • خرجة الجزائر العاصمة",
    },
    "hero.photo5.place": {
      en: "ALGIERS, ALGERIA",
      ar: "الجزائر العاصمة",
    },
    "hero.photo5.description": {
      en: "Youth sharing a picnic on the lawn with the Great Mosque of Algiers in the background.",
      ar: "شباب يتشاركون نزهة على العشب وخلفهم الجامع الأعظم بالجزائر العاصمة.",
    },
    "hero.photo5.alt": {
      en: "Youth picnicking on a lawn near the Great Mosque of Algiers at sunset",
      ar: "شباب في نزهة على العشب قرب الجامع الأعظم بالجزائر العاصمة عند الغروب",
    },
    "hero.photo6.caption": {
      en: "SPRING HOLIDAY • OUTING IN THE HILLS",
      ar: "العطلة الربيعية • خرجة في الطبيعة",
    },
    "hero.photo6.place": {
      en: "BOUMERDÈS, ALGERIA",
      ar: "بومرداس، الجزائر",
    },
    "hero.photo6.description": {
      en: "Children and volunteers sharing a picnic on a red-checkered blanket under the trees.",
      ar: "أطفال ومتطوعون يتشاركون وجبة على بساط أحمر تحت الأشجار.",
    },
    "hero.photo6.alt": {
      en: "Children and volunteers sharing a picnic on a red-checkered blanket under the trees",
      ar: "أطفال ومتطوعون يتشاركون وجبة على بساط أحمر تحت الأشجار",
    },
    "hero.nextPhoto": {
      en: "Show next photo",
      ar: "اعرض الصورة التالية",
    },
    "hero.photoStatus": {
      en: "Photo {current} of {total}: {description}",
      ar: "الصورة {current} من {total}: {description}",
    },

    /* Activities */
    "activities.overline": {
      en: "WHAT WE DO",
      ar: "ماذا نفعل",
    },
    "activities.title": {
      en: "Our Activities",
      ar: "أنشطتنا",
    },
    "activities.intro": {
      en: "Filter by track to explore outings and activities from Aapalej Timezrit: nature trips, tree planting, festivals, camps and youth exchanges.",
      ar: "صفِّ الأنشطة حسب المسار لاستكشاف رحلات وأنشطة أباليج تيمزريت: رحلات الطبيعة، التشجير، المهرجانات، المخيمات والتبادلات الشبابية.",
    },
    "activities.filterLabel": {
      en: "Filter activities by category",
      ar: "تصفية الأنشطة حسب الفئة",
    },
    "activities.filter.all": {
      en: "All activities",
      ar: "كل الأنشطة",
    },
    "activities.filter.outdoor": {
      en: "Outdoor & Plein Air",
      ar: "الهواء الطلق",
    },
    "activities.filter.leisure": {
      en: "Leisure & Culture",
      ar: "الترفيه والثقافة",
    },
    "activities.filter.exchange": {
      en: "Youth Exchanges",
      ar: "التبادل الشبابي",
    },
    "activities.status": {
      en: "Showing {visible} of {total} activities.",
      ar: "عرض {visible} من أصل {total} أنشطة.",
    },
    "activity.1.alt": {
      en: "Children and volunteers gathered with a costume mascot at the Timezrit Festival 2026",
      ar: "أطفال ومتطوعون مجتمعون مع شخصية كرتونية في مهرجان تيمزريت 2026",
    },
    "activity.1.tag": {
      en: "LEISURE • FESTIVAL",
      ar: "الترفيه • مهرجان",
    },
    "activity.1.meta": {
      en: "TIMEZRIT",
      ar: "تيمزريت",
    },
    "activity.1.title": {
      en: "Timezrit Festival 2026",
      ar: "مهرجان تيمزريت 2026",
    },
    "activity.1.description": {
      en: "A community festival bringing together children and families for stage shows, drawing tables, games and a costume mascot.",
      ar: "مهرجان مجتمعي يجمع الأطفال والعائلات في عروض على المسرح وطاولات رسم وألعاب وشخصية كرتونية.",
    },
    "activity.1.photos": {
      en: "12 PHOTOS",
      ar: "12 صورة",
    },
    "activity.1.cta": {
      en: "View album",
      ar: "اعرض الألبوم",
    },
    "activity.1.ctaLabel": {
      en: "View the Timezrit Festival 2026 photo album",
      ar: "اعرض ألبوم صور مهرجان تيمزريت 2026",
    },
    "activity.2.alt": {
      en: "Young people gathered around a campfire at the African Youth Camp",
      ar: "شباب مجتمعون حول نار المخيم في المخيم الإفريقي للشباب",
    },
    "activity.2.tag": {
      en: "YOUTH EXCHANGE",
      ar: "تبادل شبابي",
    },
    "activity.2.meta": {
      en: "DESERT CAMP",
      ar: "مخيم صحراوي",
    },
    "activity.2.title": {
      en: "African Youth Camp",
      ar: "المخيم الإفريقي للشباب",
    },
    "activity.2.description": {
      en: "An exchange camp in the desert with tent life, shared meals, music and evenings around the campfire.",
      ar: "مخيم تبادل في الصحراء يجمع بين الحياة في الخيام والوجبات المشتركة والموسيقى والأمسيات حول نار المخيم.",
    },
    "activity.2.photos": {
      en: "7 PHOTOS",
      ar: "7 صور",
    },
    "activity.2.cta": {
      en: "View album",
      ar: "اعرض الألبوم",
    },
    "activity.2.ctaLabel": {
      en: "View the African Youth Camp photo album",
      ar: "اعرض ألبوم صور المخيم الإفريقي للشباب",
    },
    "activity.3.alt": {
      en: "Wooded lakeshore covered in green duckweed at Lake Tonga in El Kala",
      ar: "ضفاف بحيرة طونڨا الحرجية ومياهها الخضراء في القالة",
    },
    "activity.3.tag": {
      en: "OUTDOOR • NATURE",
      ar: "الهواء الطلق • الطبيعة",
    },
    "activity.3.meta": {
      en: "EL KALA",
      ar: "القالة",
    },
    "activity.3.title": {
      en: "Lake Tonga, El Kala",
      ar: "بحيرة طونڨا، القالة",
    },
    "activity.3.description": {
      en: "A nature outing along the wooded shores and green waters of Lake Tonga in El Kala National Park.",
      ar: "خرجة إلى الطبيعة على طول الضفاف الحرجية والمياه الخضراء لبحيرة طونڨا في الحديقة الوطنية القالة.",
    },
    "activity.3.photos": {
      en: "5 PHOTOS",
      ar: "5 صور",
    },
    "activity.3.cta": {
      en: "View album",
      ar: "اعرض الألبوم",
    },
    "activity.3.ctaLabel": {
      en: "View the Lake Tonga, El Kala photo album",
      ar: "اعرض ألبوم صور بحيرة طونڨا، القالة",
    },
    "activity.4.alt": {
      en: "Volunteers in orange vests planting a tree sapling beside a wall",
      ar: "متطوعون بسترات برتقالية يغرسون شتلة شجرة بجانب جدار",
    },
    "activity.4.tag": {
      en: "OUTDOOR • ENVIRONMENT",
      ar: "الهواء الطلق • البيئة",
    },
    "activity.4.meta": {
      en: "VOLUNTEERS",
      ar: "متطوعون",
    },
    "activity.4.title": {
      en: "Tree Planting Campaign",
      ar: "حملة تشجير",
    },
    "activity.4.description": {
      en: "Volunteers in orange vests planting saplings along walls, streets and public spaces across the community.",
      ar: "متطوعون بسترات برتقالية يغرسون الشتلات على طول الجدران والشوارع والفضاءات العامة.",
    },
    "activity.4.photos": {
      en: "19 PHOTOS",
      ar: "19 صورة",
    },
    "activity.4.cta": {
      en: "View album",
      ar: "اعرض الألبوم",
    },
    "activity.4.ctaLabel": {
      en: "View the Tree Planting Campaign photo album",
      ar: "اعرض ألبوم صور حملة التشجير",
    },
    "activity.5.alt": {
      en: "Children and families sharing picnics on a green hillside during the spring holiday outing",
      ar: "أطفال وعائلات يتشاركون وجبات نزهة على سفح أخضر خلال نزهة العطلة الربيعية",
    },
    "activity.5.tag": {
      en: "OUTDOOR • OUTING",
      ar: "الهواء الطلق • خرجة",
    },
    "activity.5.meta": {
      en: "HILLS",
      ar: "التلال",
    },
    "activity.5.title": {
      en: "Spring Holiday Outing",
      ar: "نزهة العطلة الربيعية",
    },
    "activity.5.description": {
      en: "A spring picnic in the green hills with drawing tables, games and shared meals for children and families.",
      ar: "نزهة ربيعية في التلال الخضراء مع طاولات رسم وألعاب ووجبات مشتركة للأطفال والعائلات.",
    },
    "activity.5.photos": {
      en: "10 PHOTOS",
      ar: "10 صور",
    },
    "activity.5.cta": {
      en: "View album",
      ar: "اعرض الألبوم",
    },
    "activity.5.ctaLabel": {
      en: "View the Spring Holiday Outing photo album",
      ar: "اعرض ألبوم صور نزهة العطلة الربيعية",
    },
    "activity.6.alt": {
      en: "Aapalej Timezrit volunteers and youth in orange vests at the regional Soroban championship",
      ar: "متطوعو وشباب أباليج تيمزريت بسترات برتقالية في البطولة الجهوية للسروبان",
    },
    "activity.6.tag": {
      en: "LEISURE • SOROBAN",
      ar: "الترفيه • السروبان",
    },
    "activity.6.meta": {
      en: "REGIONAL",
      ar: "جهوي",
    },
    "activity.6.title": {
      en: "Regional Soroban Championship",
      ar: "البطولة الجهوية للسروبان",
    },
    "activity.6.description": {
      en: "Aapalej Timezrit youth and volunteers taking part in the regional soroban championship at a sports hall.",
      ar: "شباب ومتطوعو أباليج تيمزريت يشاركون في البطولة الجهوية للسروبان بقاعة رياضية.",
    },
    "activity.6.photos": {
      en: "4 PHOTOS",
      ar: "4 صور",
    },
    "activity.6.cta": {
      en: "View album",
      ar: "اعرض الألبوم",
    },
    "activity.6.ctaLabel": {
      en: "View the Regional Soroban Championship photo album",
      ar: "اعرض ألبوم صور البطولة الجهوية للسروبان",
    },

    /* Activities, exchanges & schedule */
    "exchanges.overline": {
      en: "ACTIVITIES & EXCHANGES",
      ar: "الأنشطة والتبادلات",
    },
    "exchanges.title": {
      en: "Connecting Timezrit youth across Algeria",
      ar: "نربط شباب تيمزريت عبر ولايات الجزائر",
    },
    "exchanges.text": {
      en: "Alongside its outdoor outings and local initiatives, Aapalej Timezrit takes part in camps, cultural events and youth exchanges that bring together young people from Timezrit and across Algeria.",
      ar: "إلى جانب رحلات الهواء الطلق والمبادرات المحلية، تشارك أباليج تيمزريت في مخيمات وفعاليات ثقافية وتبادلات شبابية تجمع الشباب من تيمزريت وعبر ولايات الجزائر.",
    },
    "pillars.outdoor.title": {
      en: "Plein Air & Eco-Trekking",
      ar: "الهواء الطلق والمشي البيئي",
    },
    "pillars.outdoor.text": {
      en: "Nature outings to lakes and hills, tree-planting campaigns, and hands-on environmental action.",
      ar: "خرجات إلى الطبيعة بين البحيرات والتلال، وحملات تشجير، ومبادرات ميدانية للحفاظ على البيئة.",
    },
    "pillars.creative.title": {
      en: "Creative Leisure",
      ar: "الترفيه الإبداعي",
    },
    "pillars.creative.text": {
      en: "Community festivals, drawing and games for children, and educational competitions such as soroban.",
      ar: "مهرجانات مجتمعية، ورسم وألعاب للأطفال، ومسابقات تعليمية مثل السروبان.",
    },
    "schedule.title": {
      en: "Trips & activities at a glance",
      ar: "رحلاتنا وأنشطتنا في لمحة",
    },
    "schedule.badge": {
      en: "FROM THE ARCHIVE",
      ar: "من الأرشيف",
    },
    "schedule.1.date": {
      en: "LEISURE & CULTURE",
      ar: "الترفيه والثقافة",
    },
    "schedule.1.title": {
      en: "Timezrit Festival 2026",
      ar: "مهرجان تيمزريت 2026",
    },
    "schedule.1.note": {
      en: "Children's shows, drawing tables and games in Timezrit.",
      ar: "عروض للأطفال وطاولات رسم وألعاب في تيمزريت.",
    },
    "schedule.1.status": {
      en: "12 PHOTOS",
      ar: "12 صورة",
    },
    "schedule.2.date": {
      en: "YOUTH EXCHANGE",
      ar: "تبادل شبابي",
    },
    "schedule.2.title": {
      en: "African Youth Camp",
      ar: "المخيم الإفريقي للشباب",
    },
    "schedule.2.note": {
      en: "Tents, shared meals, music and campfire nights in the desert.",
      ar: "خيام ووجبات مشتركة وموسيقى وأمسيات حول نار المخيم في الصحراء.",
    },
    "schedule.2.status": {
      en: "7 PHOTOS",
      ar: "7 صور",
    },
    "schedule.3.date": {
      en: "OUTDOOR & PLEIN AIR",
      ar: "الهواء الطلق",
    },
    "schedule.3.title": {
      en: "Lake Tonga, El Kala",
      ar: "بحيرة طونڨا، القالة",
    },
    "schedule.3.note": {
      en: "Wooded shores and lake views in El Kala National Park.",
      ar: "ضفاف حرجية وإطلالات على البحيرة في الحديقة الوطنية القالة.",
    },
    "schedule.3.status": {
      en: "5 PHOTOS",
      ar: "5 صور",
    },
    "schedule.4.date": {
      en: "OUTDOOR & PLEIN AIR",
      ar: "الهواء الطلق",
    },
    "schedule.4.title": {
      en: "Tree Planting Campaign",
      ar: "حملة تشجير",
    },
    "schedule.4.note": {
      en: "Volunteers planting saplings along walls and streets.",
      ar: "متطوعون يغرسون الشتلات على طول الجدران والشوارع.",
    },
    "schedule.4.status": {
      en: "19 PHOTOS",
      ar: "19 صورة",
    },
    "schedule.5.date": {
      en: "OUTDOOR & PLEIN AIR",
      ar: "الهواء الطلق",
    },
    "schedule.5.title": {
      en: "Spring Holiday Outing",
      ar: "نزهة العطلة الربيعية",
    },
    "schedule.5.note": {
      en: "Picnics, drawing tables and games in the green hills.",
      ar: "نزهات وطاولات رسم وألعاب في التلال الخضراء.",
    },
    "schedule.5.status": {
      en: "10 PHOTOS",
      ar: "10 صور",
    },
    "schedule.6.date": {
      en: "LEISURE & CULTURE",
      ar: "الترفيه والثقافة",
    },
    "schedule.6.title": {
      en: "Regional Soroban Championship",
      ar: "البطولة الجهوية للسروبان",
    },
    "schedule.6.note": {
      en: "Aapalej youth and volunteers at the regional competition.",
      ar: "شباب ومتطوعو أباليج في البطولة الجهوية.",
    },
    "schedule.6.status": {
      en: "4 PHOTOS",
      ar: "4 صور",
    },

    /* Field gallery */
    "gallery.overline": {
      en: "FROM THE FIELD",
      ar: "من الميدان",
    },
    "gallery.title": {
      en: "Moments from recent outings",
      ar: "لحظات من رحلاتنا الأخيرة",
    },
    "gallery.follow": {
      en: "Follow on Facebook",
      ar: "تابعنا على فيسبوك",
    },
    "gallery.filterLabel": {
      en: "Filter gallery by event",
      ar: "تصفية المعرض حسب النشاط",
    },
    "gallery.filter.all": {
      en: "All photos",
      ar: "كل الصور",
    },
    "gallery.filter.festival": {
      en: "Timezrit Festival 2026",
      ar: "مهرجان تيمزريت 2026",
    },
    "gallery.filter.camp": {
      en: "African Youth Camp",
      ar: "المخيم الإفريقي للشباب",
    },
    "gallery.filter.tonga": {
      en: "Lake Tonga, El Kala",
      ar: "بحيرة طونڨا، القالة",
    },
    "gallery.filter.planting": {
      en: "Tree Planting",
      ar: "حملة تشجير",
    },
    "gallery.filter.spring": {
      en: "Spring Outing",
      ar: "نزهة العطلة الربيعية",
    },
    "gallery.filter.championship": {
      en: "Regional Championship",
      ar: "البطولة الجهوية للسروبان",
    },
    "gallery.filter.moments": {
      en: "Association Moments",
      ar: "لحظات من الجمعية",
    },
    "gallery.status.all": {
      en: "Showing all {total} photos.",
      ar: "عرض جميع الصور ({total} صورة).",
    },
    "gallery.status.filtered": {
      en: "Showing {visible} photos from {album}.",
      ar: "عرض {visible} صورة من {album}.",
    },
    "gallery.alt": {
      en: "{album} — photo {current} of {total}",
      ar: "{album} — الصورة {current} من {total}",
    },

    /* Join us page */
    "join.overline": {
      en: "MEMBERSHIP",
      ar: "العضوية",
    },
    "join.title": {
      en: "Join Aapalej Timezrit",
      ar: "انضم إلى أباليج تيمزريت",
    },
    "join.lead": {
      en: "Tell us a little about yourself and the activities you are interested in. We will use these details to welcome you and keep you updated about upcoming outings and exchanges.",
      ar: "أخبرنا قليلاً عن نفسك وعن الأنشطة التي تهمك. سنستخدم هذه المعلومات للترحيب بك وإبقائك على اطلاع بالرحلات والتبادلات القادمة.",
    },
    "join.why.title": {
      en: "Why join us?",
      ar: "لماذا تنضم إلينا؟",
    },
    "join.why.text": {
      en: "Aapalej Timezrit is a volunteer youth association. Joining means taking part in outings, learning outdoors and meeting young people from across Algeria.",
      ar: "أباليج تيمزريت جمعية شبابية تطوعية. الانضمام إليها يعني المشاركة في الرحلات، والتعلّم في الهواء الطلق، والتعرّف على شباب من مختلف ولايات الجزائر.",
    },
    "join.why.outdoor.title": {
      en: "Outdoor adventures",
      ar: "رحلات في الهواء الطلق",
    },
    "join.why.outdoor.text": {
      en: "Hikes, lake and mountain outings, and tree-planting days with other young volunteers.",
      ar: "خرجات جبلية ورحلات إلى البحيرات والتلال وأيام تشجير مع متطوعين شباب.",
    },
    "join.why.exchange.title": {
      en: "Camps & exchanges",
      ar: "مخيمات وتبادلات",
    },
    "join.why.exchange.text": {
      en: "Meet young people from other wilayas through camps, festivals and youth exchanges.",
      ar: "تعرّف على شباب من ولايات أخرى عبر المخيمات والمهرجانات والتبادلات الشبابية.",
    },
    "join.why.creative.title": {
      en: "Creative activities",
      ar: "أنشطة إبداعية",
    },
    "join.why.creative.text": {
      en: "Help organise festivals, drawing tables, games and educational competitions such as soroban.",
      ar: "شارك في تنظيم المهرجانات وطاولات الرسم والألعاب والمسابقات التعليمية مثل السروبان.",
    },
    "join.why.volunteer.title": {
      en: "Volunteering",
      ar: "التطوع",
    },
    "join.why.volunteer.text": {
      en: "Share your time and skills with the association, from logistics to supporting children.",
      ar: "شارك وقتك ومهاراتك مع الجمعية، من التنظيم اللوجستي إلى دعم الأطفال.",
    },
    "join.contact.label": {
      en: "Questions?",
      ar: "هل لديك أسئلة؟",
    },
    "join.contact.link": {
      en: "Message us on Facebook",
      ar: "راسلنا على فيسبوك",
    },
    "join.form.title": {
      en: "Personal information",
      ar: "المعلومات الشخصية",
    },
    "join.form.requiredNote": {
      en: "Fields marked with * are required.",
      ar: "الحقول المعلّمة بـ * مطلوبة.",
    },
    "join.field.name": {
      en: "Full name",
      ar: "الاسم الكامل",
    },
    "join.field.dob": {
      en: "Date of birth",
      ar: "تاريخ الميلاد",
    },
    "join.field.phone": {
      en: "Phone number",
      ar: "رقم الهاتف",
    },
    "join.field.email": {
      en: "Email address",
      ar: "البريد الإلكتروني",
    },
    "join.field.location": {
      en: "Wilaya / commune",
      ar: "الولاية / البلدية",
    },
    "join.field.gender": {
      en: "Gender",
      ar: "الجنس",
    },
    "join.field.interests": {
      en: "Areas of interest",
      ar: "مجالات الاهتمام",
    },
    "join.field.message": {
      en: "Tell us about yourself (optional)",
      ar: "أخبرنا عن نفسك (اختياري)",
    },
    "join.field.consent": {
      en: "I agree to be contacted by Aapalej Timezrit about its activities.",
      ar: "أوافق على أن تتواصل معي أباليج تيمزريت بخصوص أنشطتها.",
    },
    "join.placeholder.name": {
      en: "e.g. Amina Benali",
      ar: "مثال: أمينة بن علي",
    },
    "join.placeholder.phone": {
      en: "05 55 00 00 00",
      ar: "05 55 00 00 00",
    },
    "join.placeholder.email": {
      en: "name@example.com",
      ar: "name@example.com",
    },
    "join.placeholder.location": {
      en: "e.g. Timezrit, Boumerdès",
      ar: "مثال: تيمزريت، بومرداس",
    },
    "join.placeholder.message": {
      en: "Share your interests, experience or questions...",
      ar: "شارك اهتماماتك أو تجاربك أو أسئلتك...",
    },
    "join.hint.dob": {
      en: "Used to match activities to your age group.",
      ar: "تُستخدم لملاءمة الأنشطة مع فئتك العمرية.",
    },
    "join.hint.interests": {
      en: "Select one or more.",
      ar: "اختر مجالاً واحداً أو أكثر.",
    },
    "join.gender.placeholder": {
      en: "Select...",
      ar: "اختر...",
    },
    "join.gender.prefer": {
      en: "Prefer not to say",
      ar: "أفضل عدم الذكر",
    },
    "join.gender.female": {
      en: "Female",
      ar: "أنثى",
    },
    "join.gender.male": {
      en: "Male",
      ar: "ذكر",
    },
    "join.interest.outdoor": {
      en: "Outdoor trips & hikes",
      ar: "رحلات الهواء الطلق والمشي",
    },
    "join.interest.environment": {
      en: "Tree planting & environment",
      ar: "التشجير والبيئة",
    },
    "join.interest.exchange": {
      en: "Camps & youth exchanges",
      ar: "المخيمات والتبادلات الشبابية",
    },
    "join.interest.creative": {
      en: "Creative & cultural activities",
      ar: "الأنشطة الإبداعية والثقافية",
    },
    "join.action.submit": {
      en: "Send my request",
      ar: "أرسل طلبي",
    },
    "join.action.reset": {
      en: "Clear form",
      ar: "مسح النموذج",
    },
    "join.privacy": {
      en: "We only use your information to contact you about association activities.",
      ar: "نستخدم معلوماتك فقط للتواصل معك بخصوص أنشطة الجمعية.",
    },
    "join.error.required": {
      en: "This field is required.",
      ar: "هذا الحقل مطلوب.",
    },
    "join.error.date": {
      en: "Please enter a valid date of birth.",
      ar: "يرجى إدخال تاريخ ميلاد صحيح.",
    },
    "join.error.phone": {
      en: "Please enter a valid phone number.",
      ar: "يرجى إدخال رقم هاتف صحيح.",
    },
    "join.error.email": {
      en: "Please enter a valid email address.",
      ar: "يرجى إدخال بريد إلكتروني صحيح.",
    },
    "join.error.interests": {
      en: "Please choose at least one area of interest.",
      ar: "يرجى اختيار مجال اهتمام واحد على الأقل.",
    },
    "join.error.consent": {
      en: "Please confirm that we may contact you.",
      ar: "يرجى تأكيد موافقتك على أن نتواصل معك.",
    },
    "join.success.title": {
      en: "Thank you, {name}!",
      ar: "شكراً لك، {name}!",
    },
    "join.success.body": {
      en: "Your membership request has been recorded. We will contact you using the details you provided.",
      ar: "تم تسجيل طلب انضمامك. سنتواصل معك عبر البيانات التي قدّمتها.",
    },
    "join.success.gallery": {
      en: "Explore the gallery",
      ar: "استكشف معرض الصور",
    },
    "join.success.another": {
      en: "Submit another request",
      ar: "إرسال طلب آخر",
    },

    /* Footer */
    "footer.desc": {
      en: "Association Algérienne de Plein Air, Loisirs et Échanges de Jeunes",
      ar: "الجمعية الجزائرية للهواء الطلق والترفيه وتبادل الشباب",
    },
    "footer.home": {
      en: "Home",
      ar: "الرئيسية",
    },
    "footer.activities": {
      en: "Activities",
      ar: "الأنشطة",
    },
    "footer.gallery": {
      en: "Gallery",
      ar: "معرض الصور",
    },
    "footer.join": {
      en: "Join us",
      ar: "انضم إلينا",
    },
    "footer.facebook": {
      en: "Facebook Page",
      ar: "صفحة فيسبوك",
    },
    "footer.creditsSummary": {
      en: "Photo credits",
      ar: "حقوق الصور",
    },
    "footer.creditsNote": {
      en: "Association photographs are resized and compressed as WebP and JPEG for the web. Logo and emblem © Aapalej Timezrit.",
      ar: "صور الجمعية مصغّرة ومضغوطة بصيغتي WebP وJPEG للعرض على الويب. الشعار والشارة © أباليج تيمزريت.",
    },
    "footer.copyright": {
      en: "© 2026 Association Algérienne de Plein Air, Loisirs et Échanges de Jeunes — Timezrit, Boumerdès. All rights reserved.",
      ar: "© 2026 الجمعية الجزائرية للهواء الطلق والترفيه وتبادل الشباب — تيمزريت، بومرداس. جميع الحقوق محفوظة.",
    },
  };

  var currentLanguage = DEFAULT_LANGUAGE;

  function isSupported(language) {
    return SUPPORTED_LANGUAGES.indexOf(language) !== -1;
  }

  function normalizeLanguage(language) {
    if (typeof language !== "string") return DEFAULT_LANGUAGE;
    var lower = language.toLowerCase();
    if (lower.indexOf("ar") === 0) return "ar";
    return DEFAULT_LANGUAGE;
  }

  function readStoredLanguage() {
    try {
      var stored = window.localStorage.getItem(STORAGE_KEY);
      return isSupported(stored) ? stored : null;
    } catch (error) {
      return null;
    }
  }

  function storeLanguage(language) {
    try {
      window.localStorage.setItem(STORAGE_KEY, language);
    } catch (error) {
      // Storage can be unavailable (private mode, file://); switching still works.
    }
  }

  function detectLanguage() {
    var stored = readStoredLanguage();
    if (stored) return stored;

    var browserLanguages = navigator.languages && navigator.languages.length ? navigator.languages : [navigator.language];
    for (var i = 0; i < browserLanguages.length; i += 1) {
      if (typeof browserLanguages[i] === "string" && browserLanguages[i].toLowerCase().indexOf("ar") === 0) {
        return "ar";
      }
    }
    return DEFAULT_LANGUAGE;
  }

  function translate(key, variables, language) {
    var activeLanguage = language || currentLanguage;
    var entry = translations[key];

    if (!entry) {
      if (window.console && typeof window.console.warn === "function") {
        window.console.warn("[i18n] Missing translation key:", key);
      }
      return key;
    }

    var text = entry[activeLanguage] || entry[DEFAULT_LANGUAGE] || "";
    if (!variables) return text;

    return text.replace(/\{(\w+)\}/g, function (match, name) {
      return Object.prototype.hasOwnProperty.call(variables, name) ? String(variables[name]) : match;
    });
  }

  function applyAttributes(element) {
    var spec = element.getAttribute("data-i18n-attr");
    if (!spec) return;

    spec.split(";").forEach(function (pair) {
      var parts = pair.split(":");
      if (parts.length !== 2) return;
      var attribute = parts[0].trim();
      var key = parts[1].trim();
      if (attribute && key) element.setAttribute(attribute, translate(key));
    });
  }

  function updateSwitchers() {
    var buttons = document.querySelectorAll("[data-lang-switch]");

    Array.prototype.forEach.call(buttons, function (button) {
      var targetLanguage = currentLanguage === "ar" ? "en" : "ar";
      var label = button.querySelector("[data-lang-switch-label]");
      var accessibleLabel = translate(
        targetLanguage === "ar" ? "lang.switchToArabic" : "lang.switchToEnglish"
      );

      if (label) {
        label.textContent = translate(targetLanguage === "ar" ? "lang.arabic" : "lang.english", null, targetLanguage);
        label.setAttribute("lang", targetLanguage);
        label.setAttribute("dir", targetLanguage === "ar" ? "rtl" : "ltr");
      }

      button.setAttribute("aria-label", accessibleLabel);
      button.setAttribute("title", accessibleLabel);
      button.setAttribute("data-lang-target", targetLanguage);
    });
  }

  function applyStaticTranslations() {
    var textElements = document.querySelectorAll("[data-i18n]");
    Array.prototype.forEach.call(textElements, function (element) {
      element.textContent = translate(element.getAttribute("data-i18n"));
    });

    var attributeElements = document.querySelectorAll("[data-i18n-attr]");
    Array.prototype.forEach.call(attributeElements, applyAttributes);
  }

  function applyLanguage(language) {
    currentLanguage = language;

    var root = document.documentElement;
    root.setAttribute("lang", language);
    root.setAttribute("dir", language === "ar" ? "rtl" : "ltr");

    applyStaticTranslations();
    updateSwitchers();
  }

  function setLanguage(language) {
    var nextLanguage = normalizeLanguage(language);
    if (!isSupported(nextLanguage)) nextLanguage = DEFAULT_LANGUAGE;

    var previousLanguage = currentLanguage;
    applyLanguage(nextLanguage);
    storeLanguage(nextLanguage);

    if (previousLanguage !== nextLanguage) {
      document.dispatchEvent(
        new CustomEvent("languagechange", {
          detail: { language: nextLanguage, previousLanguage: previousLanguage },
        })
      );
    }
  }

  function initSwitchers() {
    var buttons = document.querySelectorAll("[data-lang-switch]");
    Array.prototype.forEach.call(buttons, function (button) {
      button.addEventListener("click", function () {
        setLanguage(currentLanguage === "ar" ? "en" : "ar");
      });
    });
  }

  window.AapalejI18n = {
    getLanguage: function () {
      return currentLanguage;
    },
    setLanguage: setLanguage,
    t: function (key, variables) {
      return translate(key, variables, currentLanguage);
    },
  };

  applyLanguage(detectLanguage());
  initSwitchers();
})();
