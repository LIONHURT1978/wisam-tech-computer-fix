import type { BiText } from '../types';

export interface MotherboardHotspot {
  id: string;
  num: number;
  x: number; // percentage on 1000x700 SVG diagram
  y: number;
  w: number;
  h: number;
  name: BiText;
  zone: 'power' | 'compute' | 'memory' | 'chipset' | 'io' | 'control';
  typicalRail: string;
  functionText: BiText;
  specsText: BiText;
  failureSymptoms: BiText;
  testingTip: BiText;
  relatedHardwareId?: string;
  relatedTroubleshootingId?: string;
}

export const MOTHERBOARD_HOTSPOTS: MotherboardHotspot[] = [
  {
    id: 'cpu-socket',
    num: 1,
    x: 340, y: 185, w: 180, h: 165,
    name: { ar: 'مقبس المعالج (CPU Socket)', en: 'CPU Socket (LGA/AM5)' },
    zone: 'compute',
    typicalRail: 'VCORE ~0.7V – 1.4V (VID dynamic)',
    functionText: { ar: 'الرابط الكهربائي والميكانيكي بين المعالج والذاكرة ودوائر VRM وPCIe.', en: 'High-density interconnect coupling the CPU to VRMs, DRAM, and PCIe lanes.' },
    specsText: { ar: 'آلاف نقاط التلامس الذهبية (LGA 1700/1851 أو AM5).', en: '1,700+ precision spring/land contacts.' },
    failureSymptoms: { ar: 'عدم إقلاع مع إضاءة CPU LED أو فقدان قناة ذاكرة RAM.', en: 'CPU Debug LED fault, boot failure, or dead RAM channel.' },
    testingTip: { ar: 'فحص بصري تحت المكبر لأي سن منحني قبل التركيب.', en: 'Inspect all pins under magnification for alignment.' },
    relatedHardwareId: 'cpu',
    relatedTroubleshootingId: 'hw-no-display',
  },
  {
    id: 'vrm-mosfets',
    num: 2,
    x: 205, y: 120, w: 105, h: 250,
    name: { ar: 'دائرة VRM (MOSFETs والملفات)', en: 'VRM Stage (MOSFETs & Inductors)' },
    zone: 'power',
    typicalRail: '+12V In → VCORE Out',
    functionText: { ar: 'محول Buck Converter متعدد المراحل يخفض 12V إلى جهد المعالج بتيار عالٍ جداً.', en: 'Multi-phase synchronous buck converter stepping 12V down to high-current CPU rails.' },
    specsText: { ar: 'مكثفات صلبة + ملفات Chokes + DrMOS / MOSFETs.', en: 'High-side/low-side MOSFETs, ferrite inductors, polymer caps.' },
    failureSymptoms: { ar: 'انطفاء فوري بعد ثانية (حماية قِصر 12V) أو سخونة شديدة.', en: 'Instant 1-second shutdown (OCP trip) or blown PCB trace.' },
    testingTip: { ar: 'قِس الممانعة بين 8-pin EPS 12V والأرضي قبل التوصيل (انعدام القِصر شرط أساسي).', en: 'Check resistance across 8-pin EPS 12V to GND with power off.' },
    relatedHardwareId: 'motherboard',
    relatedTroubleshootingId: 'hw-no-power',
  },
  {
    id: 'vrm-inductors',
    num: 3,
    x: 335, y: 95, w: 195, h: 68,
    name: { ar: 'ملفات الطاقة العلوية (Inductors / Chokes)', en: 'Top VRM Inductors (Chokes)' },
    zone: 'power',
    typicalRail: 'VGT / VCCSA / VCORE Phases',
    functionText: { ar: 'تنعيم التيار النبضي وتخزين الطاقة المغناطيسية لإمداد مستقر.', en: 'Smooths PWM-switched pulses into steady regulated DC.' },
    specsText: { ar: 'ملفات فيريت مغلفة (R15 / R22 / R47).', en: 'Shielded ferrite power inductors.' },
    failureSymptoms: { ar: 'أزيز ملفات (Coil Whine) أو هبوط جهد المعالج.', en: 'Coil whine or missing secondary phase voltage.' },
    testingTip: { ar: 'ملاحظة: مقاومة ملفات المعالج الحديثة منخفضة طبيعياً وقد تكون بضعة أوم!', en: 'Modern CPU phase rails naturally read low ohms; verify against board spec.' },
    relatedHardwareId: 'motherboard',
  },
  {
    id: 'ram-slots',
    num: 4,
    x: 560, y: 120, w: 125, h: 275,
    name: { ar: 'شقوق الذاكرة (DIMM Slots)', en: 'DDR4 / DDR5 DIMM Slots' },
    zone: 'memory',
    typicalRail: 'DDR4: 1.2V | DDR5: 5V→PMIC→1.1V',
    functionText: { ar: 'ربط وحدات RAM مباشرة بمتحكم الذاكرة داخل المعالج.', en: 'Direct parallel channels connecting RAM modules to CPU IMC.' },
    specsText: { ar: '4 شقوق Dual-Channel (استخدم A2/B2 أولاً غالباً).', en: 'Dual-channel daisy-chain topology (typically populate A2/B2).' },
    failureSymptoms: { ar: 'توقف DRAM LED وعدم ظهور صورة.', en: 'No POST with DRAM LED lit continuously.' },
    testingTip: { ar: 'اختبر كل شق منفرداً ونظف الشقوق بهواء مضغوط.', en: 'Test single known-good stick across slots.' },
    relatedHardwareId: 'ram',
    relatedTroubleshootingId: 'hw-ram-errors',
  },
  {
    id: 'atx-24pin',
    num: 5,
    x: 735, y: 125, w: 58, h: 210,
    name: { ar: 'موصل الطاقة الرئيسي 24-pin ATX', en: '24-Pin ATX Main Power Header' },
    zone: 'power',
    typicalRail: '+12V · +5V · +3.3V · +5VSB',
    functionText: { ar: 'المدخل الرئيسي للجهود وإشارتي PS_ON# و PWR_OK من مزود الطاقة.', en: 'Primary power intake delivering DC rails plus PS_ON# / PWR_OK signals.' },
    specsText: { ar: 'معيار ATX12V (تفاوت ±5%).', en: 'ATX12V standard (±5% tolerance).' },
    failureSymptoms: { ar: 'عدم استجابة اللوحة نهائياً أو ذوبان أطراف غير محكمة التثبيت.', en: 'Dead board or scorched contact pins.' },
    testingTip: { ar: 'التحقق من وجود +5VSB بمجرد توصيل كابل الكهرباء.', en: 'Confirm +5VSB standby present whenever AC is connected.' },
    relatedHardwareId: 'psu',
    relatedTroubleshootingId: 'hw-psu-fail',
  },
  {
    id: 'eps-8pin',
    num: 6,
    x: 115, y: 65, w: 80, h: 42,
    name: { ar: 'موصل المعالج 8-pin EPS 12V', en: '8-Pin EPS +12V CPU Connector' },
    zone: 'power',
    typicalRail: '+12V DC',
    functionText: { ar: 'يمد دوائر VRM بتيار +12V المخصص للمعالج.', en: 'Dedicated high-current +12V supply exclusively for CPU VRM stages.' },
    specsText: { ar: '4 خطوط +12V و4 خطوط GND.', en: '4× +12V and 4× GND pins.' },
    failureSymptoms: { ar: 'دوران مراوح بدون صورة (CPU LED) عند نسيان تركيبه.', en: 'Spins up with no POST if left unplugged.' },
    testingTip: { ar: 'لا تخلط كابل GPU PCIe 8-pin مع EPS 12V أبداً!', en: 'Never force a PCIe GPU plug into EPS 12V (polarity reversed!).' },
    relatedHardwareId: 'psu',
  },
  {
    id: 'chipset-pch',
    num: 7,
    x: 560, y: 465, w: 145, h: 135,
    name: { ar: 'شريحة اللوحة الأم (Chipset / PCH)', en: 'Chipset / PCH Hub' },
    zone: 'chipset',
    typicalRail: '~1.05V / +3.3V',
    functionText: { ar: 'إدارة SATA، USB، الصوت، الشبكة، وقنوات PCIe الثانوية وتوجيه إشارات التشغيل.', en: 'Platform controller hub managing I/O buses, USB, SATA, LAN, and sleep states.' },
    specsText: { ar: 'متصلة بالمعالج عبر DMI / PCIe uplink.', en: 'Linked to CPU via DMI / uplink bus.' },
    failureSymptoms: { ar: 'توقف منافذ USB/SATA أو سخونة غير طبيعية للشريحة عند السكون.', en: 'Dead USB/SATA controller or hot PCH while powered off.' },
    testingTip: { ar: 'سخونة PCH الفورية بمجرد توصيل الكهرباء دليل شائع على قِصر داخلي.', en: 'Warm PCH in S5 standby typically signals internal short.' },
    relatedHardwareId: 'motherboard',
  },
  {
    id: 'pcie-x16',
    num: 8,
    x: 190, y: 430, w: 300, h: 38,
    name: { ar: 'شق التوسعة الرئيسي PCIe x16', en: 'Primary PCIe x16 Slot' },
    zone: 'io',
    typicalRail: '+12V · +3.3V (75W Max)',
    functionText: { ar: 'ربط بطاقة الرسوميات GPU مباشرة بمسارات المعالج السريعة.', en: 'Direct CPU-attached 16-lane bus feeding discrete graphics cards.' },
    specsText: { ar: 'PCIe Gen3 / Gen4 / Gen5 (حتى 75W من الشق).', en: 'PCIe Gen 3/4/5 up to 75W slot rating.' },
    failureSymptoms: { ar: 'عدم ظهور الصورة أو هبوط السرعة إلى x1/x4.', en: 'No VGA output or degraded link width.' },
    testingTip: { ar: 'فحص سلامة المزلاج الخلفي وعدم انثناء الشق.', en: 'Inspect latch lock and gold pin contacts.' },
    relatedHardwareId: 'gpu',
    relatedTroubleshootingId: 'hw-gpu-fail',
  },
  {
    id: 'm2-nvme',
    num: 9,
    x: 215, y: 368, w: 235, h: 42,
    name: { ar: 'موصل التخزين M.2 NVMe', en: 'M.2 NVMe Socket (M-Key)' },
    zone: 'io',
    typicalRail: '+3.3V DC',
    functionText: { ar: 'منفذ فائق السرعة لأقراص NVMe SSD عبر 4 خطوط PCIe.', en: 'High-speed direct PCIe x4 NVMe storage slot.' },
    specsText: { ar: 'مقاسات 2242 / 2260 / 2280.', en: 'Supports 2242/2260/2280 lengths.' },
    failureSymptoms: { ar: 'عدم ظهور القرص في BIOS أو سخونة المتحكم.', en: 'Missing SSD in UEFI or throttling under writes.' },
    testingTip: { ar: 'تحقق من وصول جهد 3.3V على المنفذ وملاءمة Standoff.', en: 'Confirm 3.3V power pin and correct standoff height.' },
    relatedHardwareId: 'nvme-ssd',
  },
  {
    id: 'sata-ports',
    num: 10,
    x: 735, y: 455, w: 70, h: 120,
    name: { ar: 'منافذ SATA III (6 Gbps)', en: 'SATA III Data Ports' },
    zone: 'io',
    typicalRail: 'Data only (power from PSU)',
    functionText: { ar: 'توصيل أقراص HDD وSATA SSD والمحركات الضوئية.', en: 'Serial ATA data ports connected to PCH controller.' },
    specsText: { ar: '6 Gbps لكل منفذ.', en: '6 Gbps per port.' },
    failureSymptoms: { ar: 'عدم التعرف على القرص أو أخطاء CRC في SMART.', en: 'Missing drive or rising UltraDMA CRC errors.' },
    testingTip: { ar: 'جرب منفذاً وكابلاً آخر قبل الحكم بتلف القرص.', en: 'Swap cable and port to isolate PHY faults.' },
    relatedHardwareId: 'sata-ssd',
  },
  {
    id: 'cmos-battery',
    num: 11,
    x: 345, y: 500, w: 78, h: 78,
    name: { ar: 'بطارية CMOS (CR2032)', en: 'CMOS Coin Cell Battery (CR2032)' },
    zone: 'power',
    typicalRail: '3.0V DC (Replace <2.8V)',
    functionText: { ar: 'حفظ إعدادات BIOS وساعة النظام RTC أثناء فصل الكهرباء.', en: 'Maintains RTC clock and volatile CMOS settings offline.' },
    specsText: { ar: 'خلية ليثيوم CR2032 3V.', en: 'Li-MnO2 3V non-rechargeable.' },
    failureSymptoms: { ar: 'فقدان الوقت وإعادة ضبط إعدادات الإقلاع.', en: 'Clock resets to factory date; CMOS checksum alert.' },
    testingTip: { ar: 'قِس بالملتيميتر وضع DCV بين القطب الموجب والسالب.', en: 'Read terminal voltage on DCV scale.' },
    relatedHardwareId: 'cmos-battery',
  },
  {
    id: 'bios-chip',
    num: 12,
    x: 455, y: 530, w: 68, h: 52,
    name: { ar: 'شريحة BIOS / UEFI SPI Flash', en: 'BIOS / UEFI SPI Flash IC' },
    zone: 'control',
    typicalRail: '3.3V or 1.8V (check IC!)',
    functionText: { ar: 'تحفظ البرنامج الثابت الذي يهيئ اللوحة الأم والمعالج.', en: 'Stores UEFI boot firmware read over SPI bus.' },
    specsText: { ar: 'SOP-8 / WSON-8 (8–32 MB).', en: '8-pin SPI NOR Flash.' },
    failureSymptoms: { ar: 'إضاءة ومراوح دون صورة أو تكرار إقلاع.', en: 'Dead POST despite healthy rails.' },
    testingTip: { ar: 'لا تضع مبرمجة 3.3V على شريحة 1.8V!', en: 'Verify exact voltage marking on IC body first.' },
    relatedHardwareId: 'bios-uefi-chip',
  },
  {
    id: 'super-io',
    num: 13,
    x: 115, y: 495, w: 92, h: 80,
    name: { ar: 'متحكم Super I/O / Embedded Controller', en: 'Super I/O & EC Controller' },
    zone: 'control',
    typicalRail: '+3VSB / +3VALW',
    functionText: { ar: 'يدير زر التشغيل، تسلسل الطاقة، سرعة المراوح، وحساسات الحرارة.', en: 'Governs power button handshake, fan PWM, hardware monitor, and standby sequencing.' },
    specsText: { ar: 'شريحة متعددة الأرجل LQFP (128-pin).', en: 'Multi-pin QFP controller (ITE/Nuvoton).' },
    failureSymptoms: { ar: 'اللوحة لا تشعر بالضغط على زر الطاقة أو قراءة حرارة خاطئة.', en: 'Zero trigger response or faulty RPM/temp telemetry.' },
    testingTip: { ar: 'راقب هبوط جهد زر الطاقة PWRBTN# عند الضغط.', en: 'Verify PWRBTN# drops cleanly to 0V when pressed.' },
    relatedHardwareId: 'motherboard',
  },
  {
    id: 'usb-ctrl',
    num: 14,
    x: 68, y: 240, w: 72, h: 90,
    name: { ar: 'دوائر ومنافذ USB الخلفية', en: 'Rear USB / Type-C Controllers' },
    zone: 'io',
    typicalRail: '+5V VBUS (PD up to 20V)',
    functionText: { ar: 'التحكم بتوصيل البيانات وحماية ESD ومفاتيح الطاقة 5V.', en: 'Drives USB ports with TVS ESD diodes and current-limited switches.' },
    specsText: { ar: 'USB 3.x / Type-C.', en: 'USB 2.0/3.x/Type-C.' },
    failureSymptoms: { ar: 'Over Current Detected أو توقف جميع المنافذ.', en: 'Over Current shutdown warning or dead 5V bus.' },
    testingTip: { ar: 'افحص سلامة الألسنة الداخلية ضد القِصر.', en: 'Check receptacle pins visually before applying power.' },
    relatedHardwareId: 'usb-controller',
    relatedTroubleshootingId: 'hw-usb-dead',
  },
  {
    id: 'audio-circuit',
    num: 15,
    x: 68, y: 390, w: 72, h: 85,
    name: { ar: 'دائرة الصوت المعزولة (Audio Codec)', en: 'Isolated Audio Codec Zone' },
    zone: 'io',
    typicalRail: '+5V Analog / +3.3V Digital',
    functionText: { ar: 'تحويل الصوت الرقمي والتماثلي داخل مساحة معزولة أرضياً عن التشويش.', en: 'DAC/ADC codec with ground-isolation trench cutting digital noise.' },
    specsText: { ar: 'مكثفات صوتية خاصة ومضخم Op-Amp.', en: 'Audio-grade capacitors + headphone amp.' },
    failureSymptoms: { ar: 'طنين مستمر أو غياب الصوت التماثلي.', en: 'Audio hum or missing 3.5mm output.' },
    testingTip: { ar: 'قارن مع سماعة USB لعزل عطل التعريف.', en: 'Compare via USB audio to isolate OS driver.' },
    relatedHardwareId: 'sound-card',
  },
  {
    id: 'lan-circuit',
    num: 16,
    x: 68, y: 140, w: 72, h: 78,
    name: { ar: 'دائرة الشبكة (Ethernet NIC)', en: 'Gigabit / 2.5G Ethernet NIC' },
    zone: 'io',
    typicalRail: '+3.3VSB (Wake-on-LAN)',
    functionText: { ar: 'شريحة الاتصال السلكي ومحول العزل داخل منفذ RJ-45.', en: 'Ethernet controller IC coupled to shielded RJ-45 magnetics.' },
    specsText: { ar: '1GbE / 2.5GbE.', en: 'IEEE 802.3 1/2.5 Gbps.' },
    failureSymptoms: { ar: 'انطفاء لمبات Link أو سخونة عالية عند عطل الصاعقة.', en: 'Dead RJ-45 link or surge-shorted PHY IC.' },
    testingTip: { ar: 'تحقق من حرارة شريحة الشبكة في وضع السكون.', en: 'Inspect LAN IC temperature if board trips standby.' },
    relatedHardwareId: 'nic',
  },
  {
    id: 'clock-gen',
    num: 17,
    x: 475, y: 420, w: 72, h: 48,
    name: { ar: 'مولد الساعة والبلورات (Clock / Crystal)', en: 'Clock Generator & Crystals (32.768 kHz / 25 MHz)' },
    zone: 'control',
    typicalRail: 'Low-amplitude sine wave',
    functionText: { ar: 'يوفر النبضات التزامنية الأساسية لـ RTC وPCH والشبكة وUSB.', en: 'Crystal oscillators generating exact reference timing pulses.' },
    specsText: { ar: 'بلورة 32.768 kHz لدائرة RTC.', en: '32.768 kHz RTC tuning-fork crystal.' },
    failureSymptoms: { ar: 'عدم استقرار الساعة أو تعليق الإقلاع.', en: 'No RTC tick or stalled platform clock handshake.' },
    testingTip: { ar: 'يُفحص بمسبار Oscilloscope (ليس بالملتيميتر العادي وحده).', en: 'Verify sine oscillation with an oscilloscope.' },
  },
  {
    id: 'pmic-fp',
    num: 18,
    x: 560, y: 618, w: 205, h: 42,
    name: { ar: 'أطراف اللوحة الأمامية (Front Panel & PMIC)', en: 'Front Panel Header (PWR_SW / RESET / LED)' },
    zone: 'control',
    typicalRail: '+3.3V / +5V pull-up',
    functionText: { ar: 'يربط أزرار الهيكل الخارجي وإشارات النشاط باللوحة الأم.', en: 'Connects chassis power/reset momentary switches and activity LEDs.' },
    specsText: { ar: 'راجع دليل اللوحة الدقيق لترتيب الأطراف!', en: 'Verify exact OEM manual pinout before wiring.' },
    failureSymptoms: { ar: 'الزر الخارجي لا يشغل الجهاز رغم سلامة اللوحة.', en: 'Case button fails to trigger boot.' },
    testingTip: { ar: 'يمكن اختبار التشغيل لحظياً بوصل طرفي PWR_SW فقط بطرف مفك معزول بحذر شديد.', en: 'Momentarily bridge ONLY the two confirmed PWR_SW pins to test a faulty case button.' },
  },
];

export const POWER_SEQUENCE_STAGES = [
  { step: '01', signal: '+5VSB / +3VALW', title: { ar: 'جهود الاستعداد الدائمة', en: 'Standby Always-On Rails' }, detail: { ar: 'تظهر فور توصيل كابل الكهرباء أو الشاحن دون الضغط على زر التشغيل.', en: 'Generated immediately when AC/PSU plugs in, feeding EC/PCH standby logic.' } },
  { step: '02', signal: 'RSMRST#', title: { ar: 'تحرير إعادة الضبط', en: 'Resume Reset Release' }, detail: { ar: 'يرسل EC إشارة High إلى PCH بأن جهود الاستعداد مستقرة.', en: 'EC signals PCH that standby power rails and crystal clocks are valid.' } },
  { step: '03', signal: 'PWRBTN#', title: { ar: 'أمر التشغيل اليدوي', en: 'Power Button Event' }, detail: { ar: 'يسحب الزر الجهد مؤقتاً من 3.3V إلى 0V لإرسال أمر البدء.', en: 'Momentary drop low triggers wake transition from S5 to S0.' } },
  { step: '04', signal: 'SLP_S3# / PS_ON#', title: { ar: 'إطلاق جهود الطاقة الرئيسية', en: 'Main Rail Enable' }, detail: { ar: 'تشغيل خطوط 12V / 5V / 3.3V / RAM عبر مزود الطاقة أو دوائر Buck.', en: 'Asserts PSU PS_ON# and enables RAM, chipset, and secondary supplies.' } },
  { step: '05', signal: 'ALL_SYS_PWRGD', title: { ar: 'تأكيد استقرار الجهود', en: 'Power Good Handshake' }, detail: { ar: 'يؤكد استقرار كافة الجهود قبل السماح للمعالج بالعمل.', en: 'Confirms all subsidiary regulators are inside tolerance.' } },
  { step: '06', signal: 'VCORE & PLTRST#', title: { ar: 'جهد المعالج وبدء BIOS POST', en: 'CPU Core & Platform Reset' }, detail: { ar: 'ينطلق جهد المعالج ثم تُحرر إشارة PLTRST# ليبدأ تنفيذ BIOS/UEFI.', en: 'VCORE ramps up; PLTRST# releases CPU to fetch SPI BIOS reset vector.' } },
];

export type MeterMode = 'OFF' | 'DCV' | 'OHM' | 'DIODE' | 'CONT';

export interface VirtualTestPoint {
  id: string;
  label: string;
  name: BiText;
  x: number;
  y: number;
  nominalRail: string;
  note: BiText;
}

export interface VirtualFaultScenario {
  id: string;
  title: BiText;
  description: BiText;
  boardPowered: boolean;
  readings: Record<string, { dcv: string; ohm: string; diode: string; cont: boolean; alert?: BiText }>;
  expectedDiagnosisId: string;
  diagnosisOptions: { id: string; label: BiText }[];
  solutionExplanation: BiText;
}

export const VIRTUAL_TEST_POINTS: VirtualTestPoint[] = [
  { id: 'dc_in', label: 'DC_IN', name: { ar: 'مدخل الشاحن (19V)', en: 'Adapter Input (DC_IN)' }, x: 110, y: 120, nominalRail: '19.5V DC', note: { ar: 'أول نقطة بعد منفذ الشحن مباشرة.', en: 'Direct entry node after charging jack.' } },
  { id: 'clr', label: 'CLR_B+', name: { ar: 'مقاومة التحسس B+', en: 'Current Sense Resistor (B+)' }, x: 250, y: 120, nominalRail: '19.5V DC', note: { ar: 'الخط الرئيسي الذي يغذي جميع دوائر اللوحة.', en: 'Main system power rail feeding all buck converters.' } },
  { id: 'pl_3v', label: 'PL_3VALW', name: { ar: 'ملف 3.3V الدائم', en: '3.3V Always-On Coil' }, x: 430, y: 180, nominalRail: '3.32V DC', note: { ar: 'يغذي شريحة EC وBIOS وPCH.', en: 'Supplies EC, SPI BIOS, and standby PCH.' } },
  { id: 'pl_5v', label: 'PL_5VALW', name: { ar: 'ملف 5V الدائم', en: '5V Always-On Coil' }, x: 430, y: 290, nominalRail: '5.04V DC', note: { ar: 'يغذي منافذ USB ودوائر التغذية الثانوية.', en: 'Supplies USB power switches and audio.' } },
  { id: 'bios_p8', label: 'BIOS_P8', name: { ar: 'الطرف 8 (VCC) بشريحة BIOS', en: 'BIOS SPI Pin 8 (VCC)' }, x: 245, y: 290, nominalRail: '3.30V DC', note: { ar: 'يجب مطابقة الجهد (3.3V أو 1.8V) مع نوع الشريحة.', en: 'Match exact IC spec (3.3V vs 1.8V).' } },
  { id: 'cmos', label: 'CMOS_BAT', name: { ar: 'بطارية الساعة CR2032', en: 'CMOS RTC Battery' }, x: 610, y: 290, nominalRail: '3.15V DC', note: { ar: 'تُستبدل إذا هبط الجهد تحت 2.8V.', en: 'Replace below 2.8V.' } },
  { id: 'vcore', label: 'PL_VCORE', name: { ar: 'ملف تغذية المعالج', en: 'CPU VCORE Coil' }, x: 610, y: 150, nominalRail: '0.92V DC (S0)', note: { ar: 'مقاومة منخفضة طبيعياً في المعالجات الحديثة!', en: 'Low static ohms are normal on modern CPUs.' } },
  { id: 'gnd', label: 'GND', name: { ar: 'الأرضي المرجعي (Ground)', en: 'Reference Ground Pad' }, x: 110, y: 310, nominalRail: '0.00V', note: { ar: 'نقطة تثبيت المجس الأسود المرجعي.', en: 'Reference return plane.' } },
];

export const VIRTUAL_SCENARIOS: VirtualFaultScenario[] = [
  {
    id: 'healthy',
    title: { ar: 'حالة 1: لوحة سليمة بالكامل (خطوط قياسية)', en: 'Scenario 1: Healthy Reference Mainboard' },
    description: { ar: 'تعلم القراءات الطبيعية لجهود الاستعداد والجهد الرئيسي قبل فحص اللوحات المعطلة.', en: 'Observe nominal reference voltages and diode drops on a healthy mainboard.' },
    boardPowered: true,
    readings: {
      dc_in: { dcv: '19.52 V', ohm: 'PWR ON!', diode: 'PWR ON!', cont: false },
      clr: { dcv: '19.48 V', ohm: 'PWR ON!', diode: 'PWR ON!', cont: false },
      pl_3v: { dcv: '3.32 V', ohm: 'PWR ON!', diode: 'PWR ON!', cont: false },
      pl_5v: { dcv: '5.04 V', ohm: 'PWR ON!', diode: 'PWR ON!', cont: false },
      bios_p8: { dcv: '3.30 V', ohm: 'PWR ON!', diode: 'PWR ON!', cont: false },
      cmos: { dcv: '3.18 V', ohm: 'PWR ON!', diode: 'PWR ON!', cont: false },
      vcore: { dcv: '0.94 V', ohm: 'PWR ON!', diode: 'PWR ON!', cont: false },
      gnd: { dcv: '0.00 V', ohm: 'PWR ON!', diode: 'PWR ON!', cont: false },
    },
    expectedDiagnosisId: 'healthy-ok',
    diagnosisOptions: [
      { id: 'healthy-ok', label: { ar: 'جميع الجهود طبيعية واللوحة سليمة', en: 'All rails healthy within spec' } },
      { id: 'short-bplus', label: { ar: 'قِصر على خط 19V الرئيسي', en: 'Short circuit on 19V B+ rail' } },
      { id: 'dead-cmos', label: { ar: 'نفاد بطارية CMOS', en: 'Depleted CMOS battery' } },
    ],
    solutionExplanation: { ar: 'كل نقاط الفحص ضمن القيم القياسية (19.5V / 3.3V / 5.0V / CMOS > 3.0V).', en: 'Every rail registers clean nominal reference values.' },
  },
  {
    id: 'short-bplus',
    title: { ar: 'حالة 2: قِصر صريح على خط 19V الرئيسي (B+ Short)', en: 'Scenario 2: Shorted 19V Main Rail (B+)' },
    description: { ar: 'اللوحة ميتة تماماً ومفصولة عن الكهرباء حالياً. استخدم وضع المقاومة (Ω) أو الجرس/الدايود لاكتشاف القِصر!', en: 'Board is dead and unpowered. Switch to Ohms (Ω), Diode, or Continuity to locate the shorted rail!' },
    boardPowered: false,
    readings: {
      dc_in: { dcv: '0.00 V', ohm: '48.2 kΩ', diode: '0.512 V', cont: false },
      clr: { dcv: '0.00 V', ohm: '0.2 Ω', diode: '0.001 V', cont: true, alert: { ar: 'قِصر صريح إلى الأرضي!', en: 'DEAD SHORT to GND!' } },
      pl_3v: { dcv: '0.00 V', ohm: '14.5 kΩ', diode: '0.380 V', cont: false },
      pl_5v: { dcv: '0.00 V', ohm: '22.1 kΩ', diode: '0.410 V', cont: false },
      bios_p8: { dcv: '0.00 V', ohm: '14.4 kΩ', diode: '0.378 V', cont: false },
      cmos: { dcv: '3.06 V', ohm: '3.1 V CELL', diode: 'LIVE!', cont: false },
      vcore: { dcv: '0.00 V', ohm: '6.4 Ω', diode: '0.045 V', cont: false, alert: { ar: 'قراءة منخفضة طبيعية لمعالج حديث (لا تعني قِصراً وحدها!).', en: 'Normal low impedance for modern CPU core.' } },
      gnd: { dcv: '0.00 V', ohm: '0.0 Ω', diode: '0.000 V', cont: true },
    },
    expectedDiagnosisId: 'short-bplus',
    diagnosisOptions: [
      { id: 'short-bplus', label: { ar: 'قِصر صريح على خط B+ عند مقاومة التحسس CLR', en: 'Dead short on B+ main power rail (CLR)' } },
      { id: 'open-fuse', label: { ar: 'انقطاع مدخل الشاحن DC_IN', en: 'Open DC_IN jack' } },
      { id: 'dead-3v', label: { ar: 'قِصر في ملف 3.3V', en: 'Short on 3.3V coil' } },
    ],
    solutionExplanation: { ar: 'نقطة CLR_B+ أظهرت مقاومة 0.2Ω وصافرة جرس مستمرة وهبوط دايود 0.001V بينما باقي الخطوط طبيعية. الخطوة التالية هي البحث عن المكثف أو MOSFET المقصر.', en: 'CLR_B+ reads 0.2Ω with continuous buzzer and 0.001V diode drop while 3V/5V stay high-impedance—clear main-rail short.' },
  },
  {
    id: 'missing-3v',
    title: { ar: 'حالة 3: فقدان خط 3.3V الدائم (No Standby 3VALW)', en: 'Scenario 3: Missing 3.3V Always-On Rail' },
    description: { ar: 'الشاحن متصل والجهد الرئيسي 19V موجود لكن الجهاز لا يستجيب لزر التشغيل إطلاقاً.', en: 'Adapter connected, 19V B+ live, yet zero standby LED or button response.' },
    boardPowered: true,
    readings: {
      dc_in: { dcv: '19.50 V', ohm: 'PWR ON!', diode: 'PWR ON!', cont: false },
      clr: { dcv: '19.47 V', ohm: 'PWR ON!', diode: 'PWR ON!', cont: false },
      pl_3v: { dcv: '0.00 V', ohm: 'PWR ON!', diode: 'PWR ON!', cont: false, alert: { ar: 'الخط مفقود رغم وجود 19V!', en: '3.3V rail missing!' } },
      pl_5v: { dcv: '5.01 V', ohm: 'PWR ON!', diode: 'PWR ON!', cont: false },
      bios_p8: { dcv: '0.00 V', ohm: 'PWR ON!', diode: 'PWR ON!', cont: false, alert: { ar: 'شريحة BIOS لا تستلم VCC!', en: 'SPI BIOS missing VCC!' } },
      cmos: { dcv: '3.12 V', ohm: 'PWR ON!', diode: 'PWR ON!', cont: false },
      vcore: { dcv: '0.00 V', ohm: 'PWR ON!', diode: 'PWR ON!', cont: false },
      gnd: { dcv: '0.00 V', ohm: 'PWR ON!', diode: 'PWR ON!', cont: false },
    },
    expectedDiagnosisId: 'missing-3v',
    diagnosisOptions: [
      { id: 'missing-3v', label: { ar: 'انقطاع منظم 3.3V الدائم مما منع تغذية BIOS وEC', en: 'Missing 3.3V always-on regulator starving EC/BIOS' } },
      { id: 'dead-cmos', label: { ar: 'تلف بطارية CMOS', en: 'Dead CMOS battery' } },
      { id: 'bad-adapter', label: { ar: 'عطل الشاحن الخارجي', en: 'Faulty DC adapter' } },
    ],
    solutionExplanation: { ar: 'الخط الرئيسي 19V وخط 5V كلاهما سليم، بينما غياب 3.3V حرم شريحة BIOS وEC من الطاقة اللازمة للاستجابة لزر التشغيل.', en: 'Both 19V and 5V rails are live; only the 3.3V always-on rail dropped out, starving EC and BIOS VCC.' },
  },
  {
    id: 'dead-cmos',
    title: { ar: 'حالة 4: فقدان التاريخ وإعادة ضبط إعدادات BIOS', en: 'Scenario 4: Depleted CMOS Battery' },
    description: { ar: 'الجهاز يعمل طبيعياً لكنه يفقد الوقت والتاريخ بعد كل فصل لكابل الكهرباء.', en: 'System boots cleanly yet forgets date/time after every AC disconnect.' },
    boardPowered: true,
    readings: {
      dc_in: { dcv: '19.51 V', ohm: 'PWR ON!', diode: 'PWR ON!', cont: false },
      clr: { dcv: '19.48 V', ohm: 'PWR ON!', diode: 'PWR ON!', cont: false },
      pl_3v: { dcv: '3.31 V', ohm: 'PWR ON!', diode: 'PWR ON!', cont: false },
      pl_5v: { dcv: '5.03 V', ohm: 'PWR ON!', diode: 'PWR ON!', cont: false },
      bios_p8: { dcv: '3.30 V', ohm: 'PWR ON!', diode: 'PWR ON!', cont: false },
      cmos: { dcv: '1.42 V', ohm: 'PWR ON!', diode: 'PWR ON!', cont: false, alert: { ar: 'منخفضة جداً — أقل من حد 2.8V!', en: 'Critically low (<2.8V)!' } },
      vcore: { dcv: '0.92 V', ohm: 'PWR ON!', diode: 'PWR ON!', cont: false },
      gnd: { dcv: '0.00 V', ohm: 'PWR ON!', diode: 'PWR ON!', cont: false },
    },
    expectedDiagnosisId: 'dead-cmos',
    diagnosisOptions: [
      { id: 'dead-cmos', label: { ar: 'نفاد بطارية CR2032 ووجوب استبدالها', en: 'Depleted CR2032 CMOS coin cell' } },
      { id: 'short-bplus', label: { ar: 'قِصر على خط 19V', en: 'Short on 19V rail' } },
      { id: 'missing-5v', label: { ar: 'عطل خط 5V', en: 'Missing 5V rail' } },
    ],
    solutionExplanation: { ar: 'قراءة بطارية CR2032 هبطت إلى 1.42V (المطلوب ≥2.8V) بينما كافة الخطوط الأخرى مثالية.', en: 'CR2032 dropped to 1.42V; simply replace the coin cell observing polarity.' },
  },
];
