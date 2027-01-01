import type { ComputerTypeEntry } from '../types';
import { VERIFIED_PHOTOS, unavailableRealPhoto } from './verifiedMedia';

export const COMPUTER_TYPES: ComputerTypeEntry[] = [
  {
    id: 'desktop',
    name: { ar: 'الحاسوب المكتبي (Desktop PC)', en: 'Desktop Computer' },
    category: 'personal',
    summary: {
      ar: 'نظام حاسوبي معياري غير محمول مصمم للأداء المستمر وسهولة الترقية والصيانة وتبديل القطع.',
      en: 'Modular stationary computer designed for sustained performance, thermal headroom, upgradeability, and straightforward servicing.',
    },
    photo: VERIFIED_PHOTOS.motherboardAtx,
    internalStructure: [
      { ar: 'هيكل معدني (ATX / Micro-ATX / Mini-ITX) مع مسارات تدفق هواء', en: 'Steel/aluminum chassis (ATX / mATX / Mini-ITX) with directional airflow' },
      { ar: 'لوحة أم قياسية ومقبس معالج قابل للاستبدال', en: 'Standardized motherboard with socketed CPU' },
      { ar: 'مزود طاقة داخلي منفصل (PSU) يحول التيار المتردد AC إلى +12V / +5V / +3.3V DC', en: 'Discrete SMPS power supply converting AC mains to +12V / +5V / +3.3V DC' },
      { ar: 'وحدات تخزين SATA / NVMe وبطاقات توسعة PCIe', en: 'SATA / NVMe storage drives and PCIe expansion cards' },
    ],
    specs: [
      { label: { ar: 'استهلاك الطاقة النموذجي', en: 'Typical Power Draw' }, value: '65W – 650W+' },
      { label: { ar: 'قابلية الترقية', en: 'Upgradeability' }, value: 'Full Modular (CPU, RAM, GPU, PSU, Storage)' },
      { label: { ar: 'معايير اللوحة الأم', en: 'Board Form Factors' }, value: 'ATX, Micro-ATX, Mini-ITX, E-ATX' },
      { label: { ar: 'الذاكرة الشائعة', en: 'Typical Memory' }, value: '16GB – 128GB DDR4/DDR5 DIMM' },
    ],
    howItWorks: {
      ar: 'يبدأ التشغيل بإمداد مزود الطاقة خط الاستعداد +5VSB إلى اللوحة الأم. عند الضغط على زر الطاقة يسحب زر التشغيل إشارة PWRBTN# إلى الصفر المنطقي فينطلق تسلسل التشغيل (PSU PS_ON#) وتوليد جهود المعالج والذاكرة واللوحة الأم ثم تنفيذ POST من شريحة UEFI وتحميل نظام التشغيل.',
      en: 'Standby begins with +5VSB rail supplied by the PSU. Pressing the power button pulls PWRBTN# low, triggering PS_ON#, sequencing VRM rails for CPU/RAM/chipset, executing UEFI POST initialization, and handoff to the bootloader.',
    },
    pros: [
      { ar: 'أعلى قابلية للصيانة واستبدال القطع الفردية بتكلفة منخفضة', en: 'Highest serviceability and low-cost individual component replacement' },
      { ar: 'تبريد ممتاز يسمح بترددات تشغيل مستمرة دون اختناق حراري', en: 'Strong airflow enables sustained clocks without thermal throttling' },
    ],
    cons: [
      { ar: 'غير محمول ويحتاج لشاشة وطرفيات خارجية ومصدر كهرباء مستمر', en: 'Stationary footprint requiring external monitor, peripherals, and mains power' },
    ],
    commonFailures: [
      { ar: 'تلف مزود الطاقة PSU بسبب تذبذب الكهرباء أو الغبار', en: 'PSU capacitor or rail failure from power surges or dust buildup' },
      { ar: 'أخطاء الذاكرة RAM أو سوء تلامس الأطراف الذهبية', en: 'RAM instability or oxidized DIMM contact fingers' },
      { ar: 'تلف المكثفات الإلكتروليتية أو دوائر VRM في اللوحات القديمة', en: 'Aged electrolytic capacitors or shorted VRM MOSFETs on older boards' },
    ],
    maintenanceAndRepair: [
      { ar: 'تنظيف المرشحات والمشتتات كل 6 أشهر مع تثبيت المراوح لمنع الدوران العكسي', en: 'Clean dust filters and heatsinks every 6 months while holding fan blades stationary' },
      { ar: 'استبدال المعجون الحراري كل 2 إلى 3 سنوات ومراقبة درجات الحرارة', en: 'Replace thermal paste every 2–3 years and verify load temperatures' },
    ],
    comparisonNote: {
      ar: 'يتفوق على All-in-One والميني بي سي في التبريد وسهولة الصيانة، بينما يستهلك مساحة وطاقة أكبر من اللابتوب.',
      en: 'Outperforms AIO and Mini PC systems in cooling and repairability, at the cost of larger desk footprint and portability.',
    },
  },
  {
    id: 'laptop',
    name: { ar: 'الحاسوب المحمول (Laptop)', en: 'Laptop Computer' },
    category: 'personal',
    summary: {
      ar: 'حاسوب متكامل عالي الكثافة يجمع اللوحة الأم والشاشة والبطارية ولوحة المفاتيح داخل هيكل واحد محمول.',
      en: 'High-density integrated portable computer unifying motherboard, display, battery, keyboard, and cooling in a single enclosure.',
    },
    photo: VERIFIED_PHOTOS.laptopMainboard,
    internalStructure: [
      { ar: 'لوحة أم مدمجة متعددة الطبقات (8–12 طبقة) مع معالج غالباً ملحوم BGA', en: 'Multi-layer compact PCB (8–12 layers) with usually BGA-soldered CPU' },
      { ar: 'بطارية ليثيوم أيون أو ليثيوم بوليمر مع دائرة شحن وحماية BMS', en: 'Li-Ion / Li-Po battery pack governed by a BMS and charger IC' },
      { ar: 'شاشة LCD/OLED موصلة عبر كابل eDP (30 أو 40 سن)', en: 'LCD/OLED panel connected via 30-pin or 40-pin eDP flex cable' },
      { ar: 'مشتت حراري رفيع بأنابيب نحاسية ومروحة طرد مركزي (Blower Fan)', en: 'Low-profile copper heatpipe assembly with centrifugal blower fan' },
    ],
    specs: [
      { label: { ar: 'جهد الشاحن النموذجي', en: 'Typical Adapter Input' }, value: '19V – 20V DC (Barrel or USB-C PD)' },
      { label: { ar: 'الذاكرة الشائعة', en: 'Memory Form Factor' }, value: 'SO-DIMM or Soldered LPDDR4X/5' },
      { label: { ar: 'قدرة المعالج الحرارية', en: 'Typical CPU TDP' }, value: '15W – 45W (Gaming up to 140W+)' },
      { label: { ar: 'واجهة الشاشة', en: 'Display Interface' }, value: 'eDP / LVDS (legacy)' },
    ],
    howItWorks: {
      ar: 'يدخل تيار الشاحن عبر دائرة الحماية MOSFETs ومقاومة قياس التيار (Current Sense Resistor) لتوليد خط الطاقة الرئيسي (B+ / VIN). تقوم دائرة الشحن بتحويل الجهد لشحن البطارية، بينما يتولى المتحكم المدمج (EC) إدارة زر التشغيل، المروحة، الشحن، وإشارات لوحة المفاتيح.',
      en: 'Adapter DC passes through input protection MOSFETs and a current-sense resistor to establish the main rail (B+ / VIN). The charger IC regulates battery charging while the Embedded Controller (EC) governs power button logic, fan PWM, battery telemetry, and keyboard scanning.',
    },
    pros: [
      { ar: 'قابلية حمل كاملة مع بطارية مدمجة تعمل كحماية لحظية عند انقطاع الكهرباء', en: 'Full portability with internal battery acting as a built-in UPS' },
      { ar: 'كفاءة عالية في استهلاك الطاقة', en: 'High energy efficiency per watt' },
    ],
    cons: [
      { ar: 'قابلية محدودة للترقية خاصة مع الرام والمعالج الملحومين', en: 'Limited upgradeability when RAM/SSD/CPU are soldered' },
      { ar: 'حساسية عالية للسوائل والانسداد الحراري وكسر المفصلات', en: 'High vulnerability to liquid spills, clogged fins, and hinge stress' },
    ],
    commonFailures: [
      { ar: 'عطل دائرة الشحن أو قِصر (Short Circuit) في خط 19V الرئيسي', en: 'Charging IC failure or shorted ceramic capacitor on the 19V B+ rail' },
      { ar: 'انتفاخ البطارية أو تلف منفذ الشحن DC Jack / USB-C', en: 'Swollen Li-Po battery cells or fractured DC/USB-C charging ports' },
      { ar: 'انقطاع كابل الشاشة eDP أو تلف إضاءة الخلفية Backlight Fuse', en: 'Damaged eDP cable or blown display backlight fuse' },
    ],
    maintenanceAndRepair: [
      { ar: 'فصل الشاحن ثم فصل كابل البطارية الداخلي أولاً قبل لمس أي موصل أو شريحة', en: 'Always disconnect the AC adapter and internal battery connector first before servicing' },
      { ar: 'تنظيف زعانف المروحة من الوبر المتراكم وإعادة وضع معجون حراري عالي الجودة', en: 'Clear lint mats from exhaust fins and repaste CPU/GPU dies periodically' },
    ],
    comparisonNote: {
      ar: 'يتطلب أدوات دقيقة مثل الملتيميتر والميكروسكوب والكتم الحراري أكثر من الحاسوب المكتبي بسبب تكثيف المكونات السطحية SMD.',
      en: 'Demands fine-pitch SMD diagnostic tools (microscope, hot air, bench PSU) compared to modular desktop towers.',
    },
  },
  {
    id: 'workstation',
    name: { ar: 'محطة العمل (Workstation)', en: 'Workstation' },
    category: 'enterprise',
    summary: {
      ar: 'حاسوب احترافي فائق الاستقرار مخصص للتصميم الهندسي CAD، المونتاج، المحاكاة، والذكاء الاصطناعي المحلي.',
      en: 'High-reliability engineering computer built for CAD, 3D rendering, scientific simulation, and heavy continuous compute loads.',
    },
    photo: unavailableRealPhoto(
      'لم تتوفر صورة فوتوغرافية حقيقية موثقة ومخصصة لمحطة عمل Dell Precision أو HP Z داخل المصدر الحالي دون الخلط مع خوادم أخرى.',
      'No verified model-specific Dell Precision or HP Z workstation photograph was linked in this curated batch; showing authentic placeholder rather than an unrelated tower photo.',
      'محطة عمل احترافية (Workstation) — مرجع معماري',
      'Professional Workstation — Architectural Reference'
    ),
    internalStructure: [
      { ar: 'معالجات متعددة الأنوية Intel Xeon أو AMD Threadripper PRO', en: 'Multi-core Intel Xeon or AMD Threadripper PRO processors' },
      { ar: 'ذاكرة تصحيح أخطاء ECC RDIMM لمنع فساد البيانات أثناء الحسابات الطويلة', en: 'ECC Registered DIMM memory preventing silent bit-flip corruption' },
      { ar: 'بطاقات رسوميات احترافية معتمدة لتطبيقات ISV (مثل RTX Ada / Radeon PRO)', en: 'ISV-certified workstation GPUs (e.g., NVIDIA RTX Ada / AMD Radeon PRO)' },
    ],
    specs: [
      { label: { ar: 'تصحيح الأخطاء', en: 'Memory Protection' }, value: 'ECC DDR4/DDR5 (4 to 8 channels)' },
      { label: { ar: 'قنوات PCIe', en: 'PCIe Lanes' }, value: '64 – 128 Lanes' },
      { label: { ar: 'القدرة الكهربائية', en: 'PSU Capacity' }, value: '750W – 1600W (80+ Platinum/Titanium)' },
    ],
    howItWorks: {
      ar: 'تعتمد محطة العمل على قنوات ذاكرة أوسع ودوائر طاقة VRM مصممة للعمل المتواصل 24/7 تحت حمل 100%، مع دعم ECC لاكتشاف وتصحيح أخطاء البت المفردة تلقائياً.',
      en: 'Workstations deliver wider memory channels and over-provisioned VRM phases engineered for sustained 24/7 full-load thermal operation with automatic single-bit ECC error correction.',
    },
    pros: [
      { ar: 'استقرار فائق وموثوقية عالية في المشاريع الهندسية الحساسة', en: 'Mission-critical stability and certified software drivers' },
      { ar: 'سعة ذاكرة وقنوات PCIe ضخمة للتوسع', en: 'Massive RAM capacity and PCIe expansion bandwidth' },
    ],
    cons: [
      { ar: 'تكلفة شراء وقطع غيار مرتفعة جداً مقارنة بالحواسيب المكتبية العادية', en: 'Significantly higher acquisition and proprietary spare-part cost' },
    ],
    commonFailures: [
      { ar: 'أخطاء ECC متكررة تشير لبدء تلف إحدى وحدات RAM', en: 'Repeated correctable/uncorrectable ECC alerts indicating a failing DIMM' },
      { ar: 'تلف مراوح التبريد عالية السرعة أو مزودات الطاقة المخصصة', en: 'Wear on high-RPM server-grade fans or proprietary workstation PSUs' },
    ],
    maintenanceAndRepair: [
      { ar: 'مراجعة سجلات BIOS/BMC لأخطاء ECC قبل استبدال أي وحدة ذاكرة', en: 'Inspect BIOS/BMC Event Logs to pinpoint exact faulty DIMM slot numbers' },
    ],
    comparisonNote: {
      ar: 'أكثر هدوءاً ومناسبة للاستخدام المكتبي الفردي مقارنة بالخوادم (Rack Servers)، مع تركيز على الرسوميات الاحترافية.',
      en: 'Quieter and optimized for single-operator deskside GPU/CPU workflows compared to rack-mounted servers.',
    },
  },
  {
    id: 'server',
    name: { ar: 'الخادم (Server)', en: 'Server Computer' },
    category: 'enterprise',
    summary: {
      ar: 'نظام حاسوبي مصمم لتقديم الخدمات والبيانات لشبكة كاملة من المستخدمين على مدار الساعة مع التكرار والحماية.',
      en: 'Always-on multi-user computing host engineered for redundancy, remote out-of-band management, and high-availability storage.',
    },
    photo: VERIFIED_PHOTOS.serverRackHp,
    internalStructure: [
      { ar: 'معالج واحد أو معالجان (Dual Socket) بمسارات ربط سريعة UPI/xGMI', en: 'Single or Dual-socket CPUs linked via high-speed UPI/xGMI interconnects' },
      { ar: 'مزودات طاقة مزدوجة قابلة للتبديل الساخن (Redundant Hot-Swap PSU)', en: 'Dual hot-swap redundant power supplies fed by separate UPS circuits' },
      { ar: 'متحكم RAID وأقراص SAS/NVMe قابلة للسحب أثناء التشغيل', en: 'Hardware RAID/HBA controller with hot-plug SAS/NVMe drive bays' },
      { ar: 'وحدة إدارة عن بُعد مستقلة (iDRAC / iLO / IPMI)', en: 'Dedicated Baseboard Management Controller (iDRAC / iLO / IPMI)' },
    ],
    specs: [
      { label: { ar: 'الأشكال القياسية', en: 'Form Factors' }, value: '1U, 2U, 4U Rackmount / Tower / Blade' },
      { label: { ar: 'الإدارة عن بُعد', en: 'Out-of-Band Mgmt' }, value: 'IPMI, Dell iDRAC, HPE iLO' },
      { label: { ar: 'موثوقية التشغيل', en: 'Duty Cycle' }, value: '24/7/365 Continuous' },
    ],
    howItWorks: {
      ar: 'يحتوي الخادم على متحكم BMC مستقل يعمل فور توصيل الكهرباء حتى لو كان الخادم مطفأً، مما يسمح بالتحكم عن بُعد، قراءة حساسات الحرارة والجهد، وتحديث Firmware قبل إقلاع النظام.',
      en: 'An independent BMC remains powered on standby rails, exposing network-accessible KVM console, voltage/thermal telemetry, hardware fault logs, and firmware updates regardless of main OS power state.',
    },
    pros: [
      { ar: 'تكرار المكونات يمنع توقف الخدمة عند عطل قرص أو مزود طاقة', en: 'Hardware redundancy eliminates single points of failure for drives and PSUs' },
    ],
    cons: [
      { ar: 'ضجيج عالٍ جداً وحرارة مرتفعة تتطلب غرف تبريد مخصصة', en: 'Extreme acoustic noise and HVAC cooling requirements' },
    ],
    commonFailures: [
      { ar: 'تعطل قرص في مصفوفة RAID مما يدخل النظام في حالة Degraded', en: 'Failed member drive placing RAID array into degraded state' },
      { ar: 'استنزاف بطارية ذاكرة متحكم RAID (BBU/CacheVault)', en: 'Exhausted RAID controller cache backup battery/supercapacitor' },
    ],
    maintenanceAndRepair: [
      { ar: 'استبدال القطع المعيبة الداعمة لـ Hot-Swap عبر التحقق من مؤشر العطل Amber LED', en: 'Identify exact faulty hot-swap FRU via amber locator LED and BMC log prior to removal' },
    ],
    comparisonNote: {
      ar: 'مبني للاستمرارية والإدارة الشبكية وليس لاستخدام الشاشة والصوت المحلي كما في محطات العمل.',
      en: 'Architected for network uptime, RAID resiliency, and headless rack density rather than local desktop audio/display.',
    },
  },
  {
    id: 'gaming-pc',
    name: { ar: 'حاسوب الألعاب (Gaming PC)', en: 'Gaming Computer' },
    category: 'personal',
    summary: {
      ar: 'حاسوب مكتبي مُحسّن لمعالجة الرسوميات ثلاثية الأبعاد بمعدلات إطارات عالية وزمن استجابة منخفض.',
      en: 'Performance-tuned desktop prioritizing GPU rendering throughput, fast single-thread CPU clocks, low latency memory, and high airflow.',
    },
    photo: VERIFIED_PHOTOS.gpuNvidia,
    internalStructure: [
      { ar: 'بطاقة رسوميات منفصلة عالية القدرة (200W–450W+)', en: 'High-wattage discrete PCIe x16 graphics card (200W–450W+)' },
      { ar: 'نظام تبريد هوائي برجي أو سائل مغلق AIO', en: 'High-airflow tower cooler or closed-loop AIO liquid cooler' },
      { ar: 'مزود طاقة عالي الكفاءة بقدرة إمداد خط +12V قوي ومستقر', en: 'High-current single-rail +12V PSU with transient spike headroom' },
    ],
    specs: [
      { label: { ar: 'موصل البطاقة', en: 'GPU Power' }, value: '8-pin PCIe / 12V-2x6 (model-dependent)' },
      { label: { ar: 'الذاكرة', en: 'Memory Profile' }, value: '16–64GB Dual-Channel XMP/EXPO' },
    ],
    howItWorks: {
      ar: 'يُرسل المعالج تعليمات المشهد (Draw Calls) عبر ناقل PCIe x16 إلى البطاقة الرسومية التي تنفذ الحسابات المتوازية للتظليل والإضاءة وإخراج الإطارات عبر DisplayPort/HDMI.',
      en: 'The CPU dispatches frame draw calls across PCIe x16 to thousands of parallel shader cores inside the GPU, outputting rendered frames via DisplayPort/HDMI.',
    },
    pros: [
      { ar: 'أداء رسومي متفوق وسهولة تحديث البطاقة أو التخزين', en: 'Class-leading 3D frame rates and straightforward component upgrades' },
    ],
    cons: [
      { ar: 'استهلاك طاقة وحرارة مرتفعان عند الحمل الكامل', en: 'High power draw and heat output under gaming loads' },
    ],
    commonFailures: [
      { ar: 'انطفاء مفاجئ عند ارتفاع استهلاك GPU اللحظي (Transient Power Spikes)', en: 'Sudden PSU OCP shutdown triggered by GPU transient power spikes' },
      { ar: 'تلف الوسادات الحرارية أو المعجون على GPU مما يسبب ارتفاع الحرارة', en: 'Dried GPU thermal paste/pads causing hotspot throttling' },
    ],
    maintenanceAndRepair: [
      { ar: 'استخدام كابلات PCIe منفصلة من مزود الطاقة بدلاً من التفرع المتسلسل للبطاقات القوية', en: 'Run dedicated PSU PCIe cables rather than daisy-chained pigtails on high-wattage GPUs' },
    ],
    comparisonNote: {
      ar: 'يشبه محطة العمل في القوة الخام، لكنه يستخدم تعريفات للألعاب وذاكرة غير ECC لخفض التكلفة.',
      en: 'Shares raw power envelopes with workstations while omitting ECC RAM and ISV-certified enterprise drivers.',
    },
  },
  {
    id: 'all-in-one',
    name: { ar: 'الحاسوب المتكامل (All-in-One)', en: 'All-in-One Computer' },
    category: 'personal',
    summary: {
      ar: 'حاسوب يدمج كافة المكونات الداخلية خلف شاشة العرض مباشرة لتوفير مساحة المكتب وتقليل الكابلات.',
      en: 'Space-saving computer integrating motherboard, CPU, storage, and speakers directly behind the flat-panel display.',
    },
    photo: unavailableRealPhoto(
      'لم تتوفر صورة فوتوغرافية حقيقية مفحوصة ومفتوحة لجهاز All-in-One محدد الموديل في هذه المجموعة.',
      'No verified model-specific open-chassis All-in-One photograph is bundled here; keeping an honest reference card instead of an unrelated desktop image.',
      'حاسوب الكل في واحد (All-in-One PC)',
      'All-in-One Integrated PC'
    ),
    internalStructure: [
      { ar: 'لوحة أم مصغّرة تشبه لوحات الحواسيب المحمولة', en: 'Compact laptop-derived mainboard mounted behind the LCD frame' },
      { ar: 'شاشة عرض كبيرة متصلة عبر LVDS/eDP ووحدة تغذية خلفية', en: 'Large panel driven via eDP/LVDS and LED backlight driver board' },
    ],
    specs: [
      { label: { ar: 'التبريد', en: 'Thermal Design' }, value: 'Laptop blower fan / slim heatpipe' },
      { label: { ar: 'الذاكرة', en: 'Memory Type' }, value: 'SO-DIMM or Soldered' },
    ],
    howItWorks: {
      ar: 'يعمل معمارياً مثل الحاسوب المحمول بدون بطارية داخلية، مع مزود طاقة خارجي (Adapter) أو داخلي ومكثفات شاشة خلفية تحتاج عناية عند الفك.',
      en: 'Operates architecturally like a battery-less laptop mounted behind a desktop-sized monitor, using external or slim internal PSU bricks.',
    },
    pros: [{ ar: 'مظهر مرتب وتقليل كبير لعدد الكابلات', en: 'Minimal cabling and clean desk footprint' }],
    cons: [{ ar: 'صعوبة فك الشاشة وصيانة الأعطال ومحدودية الترقية', en: 'Fragile LCD bezel disassembly and limited component upgrades' }],
    commonFailures: [
      { ar: 'تلف مزود الطاقة الخارجي أو عطل إضاءة الشاشة الخلفية', en: 'Failed external power brick or LED backlight driver fault' },
      { ar: 'ارتفاع الحرارة نتيجة انسداد المجرى الرفيع للتهوية', en: 'Thermal throttling from dust clogging slim rear vents' },
    ],
    maintenanceAndRepair: [
      { ar: 'استخدام أدوات بلاستيكية ناعمة وتمديد الشاشة على سطح مبطن عند فك الإطار الأمامي', en: 'Lay flat on a padded ESD mat and use plastic spudgers to release display clips safely' },
    ],
    comparisonNote: {
      ar: 'أقل قابلية للصيانة من Desktop لكنه يوفر مساحة أكبر ويتميز بشاشة كبيرة مدمجة.',
      en: 'Much harder to repair than a standard tower, yet trades modularity for integrated monitor aesthetics.',
    },
  },
  {
    id: 'mini-pc',
    name: { ar: 'الحاسوب المصغّر (Mini PC)', en: 'Mini PC' },
    category: 'personal',
    summary: {
      ar: 'وحدة حاسوبية صغيرة الحجم (بحجم راحة اليد) مناسبة للمكاتب والشاشات الرقمية والخوادم المنزلية.',
      en: 'Palm-sized ultra-compact desktop system designed for light office work, digital signage, and low-wattage home labs.',
    },
    photo: unavailableRealPhoto(
      'لم تتوفر صورة فوتوغرافية حقيقية موثقة لجهاز Mini PC محدد (مثل Intel NUC أو Lenovo Tiny) في هذه الحزمة.',
      'No verified model-specific Mini PC teardown photo (e.g., Intel NUC / Lenovo Tiny) is linked here.',
      'حاسوب مصغّر (Mini PC / USFF)',
      'Mini PC / Ultra Small Form Factor'
    ),
    internalStructure: [
      { ar: 'لوحة أم مصغرة بمعالج محمول منخفض الاستهلاك (10–35W)', en: 'Ultra-compact board housing low-TDP mobile CPU (10–35W)' },
      { ar: 'منفذ أو منفذان M.2 NVMe مع شقوق SO-DIMM', en: 'One or two M.2 NVMe slots paired with SO-DIMM memory sockets' },
    ],
    specs: [
      { label: { ar: 'الحجم النموذجي', en: 'Volume' }, value: '0.5L – 1.2L' },
      { label: { ar: 'التغذية', en: 'Power Input' }, value: '19V External DC Adapter / USB-C PD' },
    ],
    howItWorks: {
      ar: 'يعتمد على معمارية اللابتوب في خفض استهلاك الطاقة والتبريد مع التخلص من البطارية والشاشة المدمجة لتقليل نقاط الفشل.',
      en: 'Borrows mobile efficiency and low-voltage regulators without integrating fragile batteries or LCD panels.',
    },
    pros: [{ ar: 'استهلاك كهرباء منخفض جداً وسهولة التثبيت خلف الشاشة (VESA)', en: 'Very low wattage and VESA mountable behind displays' }],
    cons: [{ ar: 'لا يدعم بطاقات الرسوميات المنفصلة القياسية', en: 'No internal expansion for full-height discrete GPUs' }],
    commonFailures: [
      { ar: 'تلف محول الكهرباء الخارجي أو انسداد مروحة التبريد الصغيرة', en: 'External DC brick failure or tiny blower fan bearing noise' },
    ],
    maintenanceAndRepair: [
      { ar: 'فك 4 براغي سفلية عادةً يكشف الذاكرة والقرص لسهولة الترقية والتنظيف', en: 'Usually serviced cleanly via four bottom screws for direct RAM/SSD/fan access' },
    ],
    comparisonNote: {
      ar: 'يتفوق على All-in-One في استبدال الشاشة المستقل وأرخص تشغيلاً من المكتبي القياسي.',
      en: 'Decouples monitor lifespan from compute hardware unlike AIOs, with dramatically lower power draw than ATX towers.',
    },
  },
  {
    id: 'tablet-hybrid',
    name: { ar: 'الحواسيب اللوحية والهجينة (Tablets & 2-in-1)', en: 'Tablets & Hybrid Computers' },
    category: 'personal',
    summary: {
      ar: 'أجهزة لمسية رقيقة تجمع بين وظائف الحاسوب اللوحي واللابتوب القابل للفصل أو الطي.',
      en: 'Touch-first thin devices combining slate tablet mobility with detachable or 360-degree convertible keyboards.',
    },
    photo: unavailableRealPhoto(
      'تختلف الهياكل الداخلية جذرياً بين موديلات الأجهزة اللوحية (iPad / Surface)؛ يجب مراجعة دليل الموديل المحدد قبل أي فك.',
      'Internal tablet assemblies vary drastically per model (Surface, iPad, Yoga); consult the exact model teardown guide before opening.',
      'جهاز لوحي / هجين (Tablet / 2-in-1)',
      'Tablet / Hybrid 2-in-1 Device'
    ),
    internalStructure: [
      { ar: 'شاشة لمس مدمجة ومثبتة بمواد لاصقة قوية (Adhesive-bonded)', en: 'Adhesive-bonded laminated touch digitizer and LCD/OLED panel' },
      { ar: 'بطارية ليثيوم مسطحة تشغل أكثر من نصف المساحة الداخلية', en: 'Flat Li-Po battery occupying over half of internal chassis volume' },
    ],
    specs: [
      { label: { ar: 'المعمارية', en: 'Architecture' }, value: 'ARM SoC or Ultra-Low-Power x86' },
      { label: { ar: 'القابلية للترقية', en: 'Serviceability' }, value: 'Very low (glued display, soldered RAM)' },
    ],
    howItWorks: {
      ar: 'تدمج شريحة النظام SoC المعالج والرسوميات ومتحكمات الإدخال والإخراج في شريحة واحدة موفرة للطاقة دون الحاجة لمراوح في كثير من الطرازات.',
      en: 'System-on-Chip (SoC) packaging integrates CPU, GPU, NPU, and memory controllers with passive thermal dissipation.',
    },
    pros: [{ ar: 'وزن خفيف جداً وعمر بطارية طويل', en: 'Featherweight mobility and multi-day standby battery life' }],
    cons: [{ ar: 'ارتفاع خطر كسر الشاشة أثناء الفتح وعدم إمكانية الترقية', en: 'High screen-fracture risk during adhesive removal and minimal repairability' }],
    commonFailures: [
      { ar: 'كسر طبقة اللمس، تلف منفذ الشحن USB-C، أو استنزاف البطارية', en: 'Cracked digitizer glass, worn USB-C port pins, or degraded battery cells' },
    ],
    maintenanceAndRepair: [
      { ar: 'تسخين حواف الشاشة بحذر شديد وبدرجة حرارة مضبوطة وتجنب استخدام أدوات معدنية حادة قرب البطارية', en: 'Apply controlled heat to soften adhesive and never pry with metal near the Li-Po pouch' },
    ],
    comparisonNote: {
      ar: 'مخصص للتنقل والقراءة والعروض؛ أقل ملاءمة لأعمال الصيانة والترقية مقارنة باللابتوب التقليدي.',
      en: 'Optimized for touch productivity and portability, far less repairable than clamshell business laptops.',
    },
  },
  {
    id: 'thin-client',
    name: { ar: 'العميل الخفيف (Thin Client)', en: 'Thin Client' },
    category: 'enterprise',
    summary: {
      ar: 'حاسوب شبكي مبسّط يعتمد على خادم مركزي لتنفيذ التطبيقات وحفظ البيانات (VDI).',
      en: 'Minimalist endpoint executing minimal local code while streaming desktop sessions from centralized VDI servers.',
    },
    photo: unavailableRealPhoto(
      'لم تتوفر صورة فوتوغرافية حقيقية موثقة لوحدة Thin Client معينة في هذه المجموعة.',
      'No verified model-specific thin client hardware photograph is attached in this batch.',
      'جهاز العميل الخفيف (Thin Client)',
      'Enterprise Thin Client Terminal'
    ),
    internalStructure: [
      { ar: 'تبريد سلبي بدون مراوح (Fanless Heatsink) وتخزين فلاش صغير eMMC', en: 'Fanless passive cooling chassis with small eMMC/flash boot module' },
    ],
    specs: [
      { label: { ar: 'استهلاك الطاقة', en: 'Power Draw' }, value: '5W – 15W' },
      { label: { ar: 'البروتوكولات', en: 'Protocols' }, value: 'RDP, Citrix HDX, VMware Horizon' },
    ],
    howItWorks: {
      ar: 'يرسل الجهاز فقط مدخلات لوحة المفاتيح والفأرة عبر الشبكة، ويتلقى دفق الصورة من الخادم المركزي مما يخفض تكاليف الصيانة وأخطار البيانات المحلية.',
      en: 'Forwards HID input over LAN/WAN and decodes compressed remote desktop frames from a central hypervisor host.',
    },
    pros: [{ ar: 'أمان عالٍ لعدم تخزين بيانات حساسة محلياً وطول عمر تشغيلي', en: 'Zero sensitive data stored locally and near-zero moving-part failures' }],
    cons: [{ ar: 'يتوقف عن العمل بالكامل عند انقطاع الشبكة أو الخادم', en: 'Completely unusable if network connectivity or VDI host drops' }],
    commonFailures: [{ ar: 'تعطل محول الطاقة أو فساد صورة نظام التشغيل المدمج', en: 'Power adapter loss or corrupted flash OS image' }],
    maintenanceAndRepair: [{ ar: 'إعادة نشر الصورة المركزية عبر الشبكة (PXE / Management Console)', en: 'Re-image centrally via vendor management console or PXE boot' }],
    comparisonNote: {
      ar: 'أبسط بكثير من Mini PC ولا ينفذ المعالجة الثقيلة محلياً.',
      en: 'Far simpler than a Mini PC since heavy execution resides strictly on datacenter servers.',
    },
  },
  {
    id: 'industrial-pc',
    name: { ar: 'الحاسوب الصناعي (Industrial PC)', en: 'Industrial Computer' },
    category: 'specialized',
    summary: {
      ar: 'حاسوب مقوّى مصمم للعمل في المصانع، درجات الحرارة المتطرفة، الغبار، والاهتزاز المستمر.',
      en: 'Ruggedized computing platform rated for harsh factory floors, extreme temperatures, dust, and mechanical vibration.',
    },
    photo: unavailableRealPhoto(
      'تتطلب الحواسيب الصناعية (IP65/DIN-Rail) الرجوع لصور ومواصفات الشركة المصنعة الأصلية لكل طراز.',
      'Industrial PC enclosures (DIN-Rail / IP65) vary heavily by certification; refer to OEM datasheets.',
      'حاسوب صناعي (Industrial PC)',
      'Rugged Industrial PC'
    ),
    internalStructure: [
      { ar: 'هيكل ألمنيوم مُحكم يعمل كمشتت حراري بدون مراوح وموصلات مقاومة للاهتزاز', en: 'Sealed extruded-aluminum chassis acting as heatsink with locking industrial connectors' },
    ],
    specs: [
      { label: { ar: 'الحماية البيئية', en: 'Ingress Rating' }, value: 'IP65 / IP67' },
      { label: { ar: 'المدى الحراري', en: 'Operating Temp' }, value: '-20°C to +70°C (class-dependent)' },
      { label: { ar: 'جهد الدخل', en: 'DC Input' }, value: '9V – 36V DC Wide Range' },
    ],
    howItWorks: {
      ar: 'يحتوي على دوائر حماية ضد التموجات الكهربائية وعزل للمنافذ التسلسلية (RS-232/RS-485/CAN) لضمان استقرار خطوط الإنتاج.',
      en: 'Integrates wide-range DC input isolation and optically isolated RS-232/485/CAN interfaces to survive factory electrical noise.',
    },
    pros: [{ ar: 'تحمّل بيئي استثنائي وتوافر دعم طويل الأمد لعدة سنوات', en: 'Extreme environmental resilience and multi-year long-life part availability' }],
    cons: [{ ar: 'تكلفة مرتفعة مقارنة بالحواسيب المكتبية', en: 'Higher cost per compute unit than commercial PCs' }],
    commonFailures: [{ ar: 'اهتراء موصلات التغذية أو تلف ذاكرة الفلاش الصناعية بعد سنوات من الكتابة', en: 'Worn field I/O wiring or aged SLC/MLC industrial flash modules' }],
    maintenanceAndRepair: [{ ar: 'التحقق من سلامة التأريض وجهد 24V DC الصناعي قبل استبدال البطاقة', en: 'Verify cabinet grounding and 24V DC rail ripple before replacing field units' }],
    comparisonNote: {
      ar: 'يختلف عن الحاسوب العادي بعزل المداخل الكهربائية وحمايتها من الغبار والرطوبة.',
      en: 'Unlike office PCs, prioritizes sealed IP-rated enclosures and isolated fieldbus ports.',
    },
  },
  {
    id: 'embedded',
    name: { ar: 'الحاسوب المدمج (Embedded Computer)', en: 'Embedded Computer' },
    category: 'specialized',
    summary: {
      ar: 'وحدة تحكم وحوسبة مخصصة ومبنية داخل أجهزة أخرى كالسيارات، الأجهزة الطبية، والغسالات الحديثة.',
      en: 'Purpose-built computer system embedded inside a larger mechanical or electrical product (automotive ECUs, medical gear, appliances).',
    },
    photo: unavailableRealPhoto(
      'يُفضّل الرجوع لمخطط OEM الخاص بالجهاز المستضيف لأن كل نظام مدمج فريد التصميم.',
      'Each embedded ECU/controller is unique to its host product; consult OEM schematics rather than a generic photo.',
      'نظام حاسوب مدمج (Embedded System)',
      'Dedicated Embedded Computer'
    ),
    internalStructure: [
      { ar: 'متحكم دقيق MCU أو شريحة SoC مع ذاكرة Firmware مدمجة ومنافذ تحكم مباشرة', en: 'Microcontroller (MCU) or SoC with on-chip Flash firmware and GPIO/ADC peripherals' },
    ],
    specs: [
      { label: { ar: 'البرمجيات', en: 'Software Stack' }, value: 'Bare-metal / RTOS / Embedded Linux' },
      { label: { ar: 'الاستجابة', en: 'Determinism' }, value: 'Real-Time Deterministic' },
    ],
    howItWorks: {
      ar: 'يقرأ النظام إشارات الحساسات ويصدر أوامر للمشغلات ضمن مهلة زمنية صارمة (Real-Time) ومستمرة فور توصيل الطاقة.',
      en: 'Samples sensors and drives actuators within strict deterministic deadlines immediately after power-on reset.',
    },
    pros: [{ ar: 'موثوقية عالية جداً واستهلاك طاقة ضئيل للغاية', en: 'Ultra-low wattage and deterministic reliability' }],
    cons: [{ ar: 'مغلق وصعب التعديل ويتطلب مبرمجات وأجهزة قياس متخصصة', en: 'Closed firmware requiring debuggers (JTAG/SWD) and oscilloscopes' }],
    commonFailures: [{ ar: 'فساد بيانات EEPROM/Flash أو تلف منظمات الجهد الخطية', en: 'Corrupted Flash/EEPROM firmware or shorted linear voltage regulators' }],
    maintenanceAndRepair: [{ ar: 'استخدام Logic Analyzer و Oscilloscope للتحقق من خطوط الإشارة والتوقيت', en: 'Probe clock crystals, reset lines, and I2C/SPI buses using an oscilloscope or logic analyzer' }],
    comparisonNote: {
      ar: 'يؤدي مهمة واحدة أو مجموعة مهام محددة بدقة، بخلاف الحواسيب متعددة الأغراض.',
      en: 'Dedicated to a fixed control task unlike general-purpose PCs.',
    },
  },
  {
    id: 'mainframe',
    name: { ar: 'الحاسوب المركزي (Mainframe)', en: 'Mainframe Computer' },
    category: 'enterprise',
    summary: {
      ar: 'حاسوب مؤسسي ضخم يُستخدم في البنوك وشركات الطيران لمعالجة ملايين المعاملات المتزامنة بموثوقية قصوى.',
      en: 'Massive enterprise transaction host engineered for banks, insurers, and airlines requiring extreme I/O throughput and zero downtime.',
    },
    photo: unavailableRealPhoto(
      'لم تتوفر صورة فوتوغرافية حقيقية موثقة ومطابقة لجهاز IBM z16 أو mainframe حديث في هذا الملف.',
      'No verified current IBM Z mainframe hardware photograph is bundled directly in this verified media list.',
      'حاسوب مركزي (Mainframe)',
      'Enterprise Mainframe System'
    ),
    internalStructure: [
      { ar: 'خزائن معالجة معيارية ومصفوفات معالجات مخصصة للإدخال والإخراج I/O', en: 'Modular compute frames paired with dedicated I/O channel processors' },
    ],
    specs: [
      { label: { ar: 'الموثوقية المستهدفة', en: 'Availability Target' }, value: '99.999%+ (Five Nines)' },
      { label: { ar: 'أبرز الأنظمة', en: 'Typical OS' }, value: 'z/OS, Linux on Z' },
    ],
    howItWorks: {
      ar: 'يفصل الحاسوب المركزي معالجة البيانات عن عمليات الإدخال والإخراج باستخدام قنوات متوازية وتشفير عتادي مدمج.',
      en: 'Offloads massive parallel transaction I/O and cryptographic validation to dedicated channel subsystems without stalling CPU cores.',
    },
    pros: [{ ar: 'أعلى مستويات الأمان والتوافق العكسي لعقود', en: 'Unmatched uptime, hardware encryption, and multi-decade backward compatibility' }],
    cons: [{ ar: 'تكلفة تشغيل وبنية تحتية ضخمة جداً', en: 'Extreme capital cost requiring specialized engineering teams' }],
    commonFailures: [{ ar: 'أخطاء وحدات الطاقة الاحتياطية أو وصلات الألياف البصرية', en: 'Redundant power shelf faults or optical channel transceiver errors' }],
    maintenanceAndRepair: [{ ar: 'صيانة حصرية عبر مهندسي الشركة المصنعة أثناء التشغيل (Concurrent Repair)', en: 'Serviced via OEM concurrent repair protocols without shutting down workloads' }],
    comparisonNote: {
      ar: 'يركز على معالجة المعاملات الضخمة واستقرارها، بخلاف الحاسوب الفائق الذي يركز على الحساب العلمي المتوازي.',
      en: 'Optimized for massive concurrent transaction I/O, whereas supercomputers optimize raw floating-point math.',
    },
  },
  {
    id: 'supercomputer',
    name: { ar: 'الحاسوب الفائق (Supercomputer)', en: 'Supercomputer' },
    category: 'enterprise',
    summary: {
      ar: 'تجمع حاسوبي هائل يربط آلاف العقد والمعالجات للقيام بمحاكاة المناخ، الفيزياء، والأبحاث العلمية المعقدة.',
      en: 'Massively parallel cluster uniting thousands of compute nodes via ultra-low-latency interconnects for scientific simulation and AI.',
    },
    photo: unavailableRealPhoto(
      'لم تتوفر صورة فوتوغرافية حقيقية موثقة ومخصصة لحاسوب فائق حديث ضمن القائمة المختارة.',
      'No verified supercomputer hall photograph was included in this curated media batch.',
      'حاسوب فائق (Supercomputer)',
      'High-Performance Computing Cluster'
    ),
    internalStructure: [
      { ar: 'عقد حوسبة متوازية CPU/GPU مرتبطة بشبكات InfiniBand أو Slingshot', en: 'Thousands of CPU/GPU compute blades linked via InfiniBand / Slingshot fabrics' },
      { ar: 'أنظمة تبريد سائل مباشر للشرائح (Direct Liquid Cooling)', en: 'Direct-to-chip liquid cooling manifolds and heat exchangers' },
    ],
    specs: [
      { label: { ar: 'وحدة قياس الأداء', en: 'Performance Metric' }, value: 'FLOPS (Petaflops – Exaflops)' },
      { label: { ar: 'التبريد', en: 'Cooling' }, value: 'Direct Liquid Cooling / Rear-door HX' },
    ],
    howItWorks: {
      ar: 'يقسم المسألة الرياضية الواحدة إلى ملايين الحسابات الفرعية وتنفذها العقد بالتوازي مع تزامن فائق السرعة عبر الشبكة الداخلية.',
      en: 'Partitions a single giant mathematical simulation across thousands of synchronized nodes communicating at sub-microsecond latency.',
    },
    pros: [{ ar: 'قوة حسابية لا مثيل لها لحل مسائل علمية مستحيلة على الأنظمة الفردية', en: 'Unrivaled floating-point calculation capacity' }],
    cons: [{ ar: 'استهلاك كهرباء يعادل استهلاك أحياء سكنية كاملة', en: 'Multi-megawatt power demand and complex liquid cooling infrastructure' }],
    commonFailures: [{ ar: 'تعطل عقد فردية أو تسرب في وصلات التبريد السائل', en: 'Individual node/GPU blade drops or coolant quick-disconnect leaks' }],
    maintenanceAndRepair: [{ ar: 'جدولة المهام تعزل العقدة المعطلة تلقائياً لاستبدالها بأمان', en: 'Cluster job schedulers automatically drain failed nodes for safe hot-aisle replacement' }],
    comparisonNote: {
      ar: 'مبني لأقصى سرعة حسابية متوازية (FLOPS) وليس لتطبيقات المكتب أو البنوك اليومية.',
      en: 'Built for parallel scientific math rather than daily banking transactions or desktop apps.',
    },
  },
  {
    id: 'sbc',
    name: { ar: 'الحاسوب أحادي اللوحة (Single Board Computer)', en: 'Single Board Computer (SBC)' },
    category: 'specialized',
    summary: {
      ar: 'حاسوب كامل مبني على لوحة واحدة صغيرة (مثل Raspberry Pi) مثالي للتعليم والروبوتات وإنترنت الأشياء.',
      en: 'Complete functional computer built onto a single small circuit board (such as Raspberry Pi), ideal for education, IoT, and prototyping.',
    },
    photo: VERIFIED_PHOTOS.raspberryPi5,
    internalStructure: [
      { ar: 'شريحة SoC تضم المعالج والرسوميات ومتحكمات الإدخال والإخراج', en: 'ARM/RISC-V SoC combining CPU, GPU, and peripheral controllers' },
      { ar: 'منافذ GPIO رقمية للربط مع الحساسات والدارات الإلكترونية', en: '40-pin GPIO header for direct I2C, SPI, UART, and PWM hardware interfacing' },
      { ar: 'فتحة بطاقة microSD أو موصل PCIe للتخزين', en: 'microSD slot and PCIe FFC connector for NVMe storage expansion' },
    ],
    specs: [
      { label: { ar: 'جهد التغذية النموذجي', en: 'Typical Input' }, value: '5V DC (3A – 5A via USB-C)' },
      { label: { ar: 'الجهد المنطقي GPIO', en: 'GPIO Logic Level' }, value: '3.3V (NOT 5V tolerant)' },
    ],
    howItWorks: {
      ar: 'تقرأ شريحة SoC ملف الإقلاع مباشرة من بطاقة microSD أو الذاكرة الداخلية وتشغّل نظام Linux خفيفاً مع تحكم مباشر بمخارج GPIO.',
      en: 'On-chip ROM loads the bootloader from microSD/NVMe, initializes RAM via PMIC rails, and boots Linux with direct access to 3.3V GPIO buses.',
    },
    pros: [{ ar: 'منخفض التكلفة، تعليمي بامتياز، ومفتوح للربط مع المشاريع الهندسية', en: 'Affordable, educational, and directly hackable for hardware prototyping' }],
    cons: [{ ar: 'منافذ GPIO حساسة جداً لأي جهد يتجاوز 3.3V وقد تتلف الشريحة فوراً', en: 'Exposed 3.3V GPIO pins have zero overvoltage tolerance; 5V instantly damages the SoC' }],
    commonFailures: [
      { ar: 'تلف بطاقة microSD بسبب انقطاع الكهرباء المفاجئ أثناء الكتابة', en: 'Corrupted microSD filesystem from sudden power loss' },
      { ar: 'قِصر مباشر بين 5V و GPIO 3.3V مما يتلف PMIC أو SoC', en: 'Shorting 5V pin into a 3.3V GPIO line destroying the SoC/PMIC' },
    ],
    maintenanceAndRepair: [
      { ar: 'استخدم مزود طاقة مستقر بجهد 5V وأوقف التشغيل برمجياً قبل فصل الطاقة', en: 'Use a regulated 5V PSU and shut down cleanly via OS before unplugging' },
    ],
    comparisonNote: {
      ar: 'يختلف عن المتحكمات الدقيقة (مثل Arduino) بتشغيل نظام تشغيل كامل مثل Linux وإخراج شاشة عالية الدقة.',
      en: 'Runs a full OS (Linux) with HDMI and networking, unlike bare-metal microcontrollers like Arduino.',
    },
  },
];
