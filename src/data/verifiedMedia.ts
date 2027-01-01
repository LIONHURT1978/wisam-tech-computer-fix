import type { VerifiedPhoto } from '../types';

function wikimediaPhoto(
  filename: string,
  captionAr: string,
  captionEn: string,
  generalClassNoticeAr?: string,
  generalClassNoticeEn?: string
): VerifiedPhoto {
  const encoded = encodeURIComponent(filename.replace(/ /g, '_'));
  return {
    available: true,
    url: `https://commons.wikimedia.org/wiki/Special:FilePath/${encoded}?width=960`,
    sourceUrl: `https://commons.wikimedia.org/wiki/File:${encoded}`,
    sourceLabel: `Wikimedia Commons · ${filename}`,
    caption: { ar: captionAr, en: captionEn },
    generalClassNotice:
      generalClassNoticeAr && generalClassNoticeEn
        ? { ar: generalClassNoticeAr, en: generalClassNoticeEn }
        : undefined,
  };
}

export function unavailableRealPhoto(
  reasonAr: string,
  reasonEn: string,
  captionAr: string,
  captionEn: string
): VerifiedPhoto {
  return {
    available: false,
    unavailableReason: { ar: reasonAr, en: reasonEn },
    caption: { ar: captionAr, en: captionEn },
  };
}

export const VERIFIED_PHOTOS = {
  motherboardAtx: wikimediaPhoto(
    'ATX_Formate.jpg',
    'صورة حقيقية للوحة أم بمعيار ATX تُظهر مقبس المعالج، شقوق الذاكرة، وشقوق التوسعة PCIe.',
    'Real photograph of an ATX form-factor motherboard showing the CPU socket, DIMM slots, and PCIe expansion slots.',
    'صورة مرجعية لمعيار ATX العام وليست مخططاً خاصاً بموديل Dell أو HP محدد.',
    'General ATX reference photograph; not a schematic for a specific Dell or HP model.'
  ),
  laptopMainboard: wikimediaPhoto(
    'ThinkPad_X230_-_mainboard_LDB-2-0974.jpg',
    'صورة حقيقية للوحة أم حاسوب محمول Lenovo ThinkPad X230 (اللوحة LDB-2-0974) مع معالج Intel Core i5 ملحوم.',
    'Real photograph of a Lenovo ThinkPad X230 laptop mainboard (LDB-2-0974) showing the soldered Intel Core i5 processor and high-density SMD layout.',
    'هذه الصورة خاصة بموديل ThinkPad X230 فقط ولا يجوز اعتماد توزيع قطعها على موديلات أخرى.',
    'Specific strictly to ThinkPad X230 (LDB-2-0974); do not map layout to other laptop models.'
  ),
  cpuIntel: wikimediaPhoto(
    'CPU-INTEL-CORE.jpg',
    'صورة حقيقية لمعالج Intel Core تُظهر موزع الحرارة المعدني (IHS) وتصميم الشريحة المادي.',
    'Real photograph of an Intel Core CPU processor showing the integrated heat spreader (IHS).',
    'صورة مرجعية لفئة معالجات Intel Core؛ قد يختلف المقبس حسب الجيل.',
    'Reference photo for Intel Core class; pinout/socket differs across generations.'
  ),
  ramDdr4: wikimediaPhoto(
    'DDR4_Ram_IMGP5859_smial_wp.jpg',
    'صورة حقيقية لوحدة ذاكرة وصول عشوائي DDR4 DIMM تُظهر شرائح DRAM والأطراف الذهبية (288-pin).',
    'Real photograph of a DDR4 DIMM memory module displaying DRAM ICs and 288-pin gold contact fingers.'
  ),
  ramDdr4Fury: wikimediaPhoto(
    'Ddr4_FURY_8GB_3200MZ.jpg',
    'وحدة ذاكرة حقيقية Kingston HyperX DDR4 8GB 3200MHz مزودة بمشتت حراري معدني.',
    'Real Kingston HyperX DDR4 8GB 3200MHz desktop memory module with aluminum heat spreader.'
  ),
  sataSsdFront: wikimediaPhoto(
    'SAMSUNG_SATA_SSD_870_QVO_1TB_FRONT.jpg',
    'صورة حقيقية لقرص Samsung 870 QVO 1TB SATA SSD بمقاس 2.5 بوصة.',
    'Real photograph of a Samsung 870 QVO 1TB 2.5-inch SATA III solid-state drive.'
  ),
  sataSsdOpened: wikimediaPhoto(
    'Samsung_SSD_840_120GB_MZ-7TD120--4_LID_REMOVED.JPG',
    'صورة داخلية حقيقية لقرص Samsung SSD 840 بعد إزالة الغطاء تُظهر وحدة التحكم وشرائح NAND Flash وذاكرة DRAM.',
    'Real internal photograph of an opened Samsung SSD 840 exposing the controller ASIC, NAND flash packages, and DRAM cache.'
  ),
  nvmeWdBlack: wikimediaPhoto(
    'WesterDigital-Black-NVMe-SSD.jpg',
    'صورة حقيقية لوحدة تخزين M.2 NVMe SSD عبر ناقل PCIe من فئة WD Black.',
    'Real photograph of a Western Digital Black M.2 NVMe PCIe solid-state drive.'
  ),
  m2VsMsata: wikimediaPhoto(
    'M.2_and_mSATA_SSDs_comparison.jpg',
    'مقارنة فوتوغرافية حقيقية بين موصلات وأبعاد وحدتي M.2 و mSATA SSD.',
    'Real comparative photograph showing the physical keying and size difference between M.2 and mSATA SSDs.'
  ),
  hddInternal: wikimediaPhoto(
    'Seagate_ST33232A_hard_disk_inner_view.jpg',
    'منظر داخلي حقيقي لقرص صلب ميكانيكي Seagate يوضح الأقراص المغناطيسية، ذراع القراءة والكتابة، ومحرك المغزل.',
    'Real internal view of a Seagate hard disk drive showing the magnetic platters, actuator arm, and spindle motor.'
  ),
  hddHeadPlatter: wikimediaPhoto(
    'Head_and_spinning_platter_Seagate_ST3500413AS.jpg',
    'صورة مقربة حقيقية لرأس القراءة والكتابة فوق القرص المغناطيسي الدوّار داخل Seagate ST3500413AS.',
    'Close-up real photograph of the read/write head suspended over the spinning platter inside a Seagate ST3500413AS HDD.'
  ),
  gpuNvidia: wikimediaPhoto(
    'NVIDIA_GPU.jpg',
    'صورة حقيقية لبطاقة رسوميات خارجية NVIDIA GPU مخصصة لمنفذ PCIe x16.',
    'Real photograph of a discrete NVIDIA graphics processing unit card.'
  ),
  gpuAmd: wikimediaPhoto(
    'Graphics_Processing_Unit.JPG',
    'صورة حقيقية لبطاقة رسوميات AMD Curaçao XT مع نظام التبريد وموصلات الطاقة.',
    'Real photograph of an AMD graphics processing unit (Curaçao XT).'
  ),
  gpuPorts: wikimediaPhoto(
    'GPU_Interface.jpg',
    'منافذ الإخراج الرسومي الحقيقية على بطاقة شاشة (DisplayPort / HDMI / DVI).',
    'Real photograph of display output interfaces on a discrete GPU (DisplayPort / HDMI / DVI).'
  ),
  psuExterior: wikimediaPhoto(
    'ATX_Computer_power_supply_unit.jpg',
    'صورة حقيقية لمزود طاقة مكتبي قياسي ATX Power Supply Unit.',
    'Real photograph of a standard desktop ATX switched-mode power supply unit.'
  ),
  psuModular: wikimediaPhoto(
    'Full_modular_ATX_power_supply_unit.jpg',
    'مزود طاقة ATX معياري بالكامل (Fully Modular) يوضح مخارج كابلات الطاقة المنفصلة.',
    'Real photograph of a fully modular ATX power supply showing detachable rail outputs.'
  ),
  psuInterior: wikimediaPhoto(
    'ATX_power_supply_interior.jpg',
    'صورة داخلية حقيقية لمزود طاقة ATX تُظهر المكثفات الأولية عالية الجهد، المحول الرئيسي، والمشتتات الحرارية. تحذير: قد تحتفظ المكثفات بشحنة مميتة بعد الفصل.',
    'Real internal view of an ATX SMPS showing primary high-voltage bulk capacitors, switching transformer, and heatsinks. Warning: capacitors may hold lethal charge after unplugging.'
  ),
  cpuHeatsink: wikimediaPhoto(
    'Heatsink_with_heat_pipes.jpg',
    'مشتت حراري حقيقي لمعالج مكتبي مزود بأنابيب حرارية نحاسية وزعانف ألمنيوم.',
    'Real photograph of a tower CPU heatsink utilizing copper heat pipes and aluminum fin stack.'
  ),
  laptopHeatpipe: wikimediaPhoto(
    'Laptop_Heatpipe.jpg',
    'نظام أنابيب حرارية نحاسية حقيقي مأخوذ من جهاز حاسوب محمول لتبريد المعالج والرسوميات.',
    'Real photograph of a laptop copper heat-pipe thermal assembly.'
  ),
  copperHeatpipeCloseup: wikimediaPhoto(
    'Heatsink_with_copper_heatpipe-4973.jpg',
    'لقطة مقربة حقيقية لقاعدة الاتصال النحاسية والأنابيب الحرارية.',
    'Close-up real photograph of a copper heat-pipe heatsink contact block.'
  ),
  cmosCr2032: wikimediaPhoto(
    'CR2032_battery,_KTS-2728.jpg',
    'بطارية ليثيوم حقيقية CR2032 بجهد اسمي 3V تُستخدم لحفظ إعدادات CMOS وساعة النظام RTC.',
    'Real CR2032 3V lithium coin cell battery used to maintain CMOS settings and RTC clock.'
  ),
  serverRackHp: wikimediaPhoto(
    'Computer_rack_HP.jpg',
    'صورة حقيقية لخزانة خوادم Server Rack تحتوي على أجهزة HP ومعدات شبكات.',
    'Real photograph of an HP server rack cabinet inside a technical room.'
  ),
  serverRackApc: wikimediaPhoto(
    'Computer_rack_HP_APC.jpg',
    'خزانة خوادم HP مزودة بنظام طاقة غير منقطع APC UPS لتأمين استمرارية التشغيل.',
    'Real photograph of an HP server rack equipped with an APC UPS unit.'
  ),
  raspberryPi4: wikimediaPhoto(
    'Raspberry_Pi_4_Model_B_-_Top.jpg',
    'صورة علوية حقيقية لحاسوب أحادي اللوحة Raspberry Pi 4 Model B.',
    'Real top-down photograph of a Raspberry Pi 4 Model B single-board computer.'
  ),
  raspberryPi5: wikimediaPhoto(
    'Raspberry_Pi_5_Board.jpg',
    'صورة حقيقية للوحة Raspberry Pi 5 تُظهر موصل PCIe ومنافذ التوسعة والشريحة الرئيسية.',
    'Real photograph of a Raspberry Pi 5 single-board computer PCB.'
  ),
  multimeterFluke: wikimediaPhoto(
    'Fluke87-V_Multimeter.jpg',
    'جهاز قياس رقمي حقيقي Fluke 87-V Digital Multimeter مستخدم في تشخيص دوائر الحاسوب والإلكترونيات.',
    'Real photograph of a Fluke 87-V true-RMS digital multimeter used in hardware and PCB diagnostics.'
  ),
  multimeterPcb: wikimediaPhoto(
    'Fluke_87_multimeter_PCB.jpg',
    'اللوحة الإلكترونية الداخلية الحقيقية لجهاز الملتيميتر Fluke 87 توضح دوائر الحماية والقياس.',
    'Real internal PCB photograph of a Fluke 87 multimeter showing protection fuses and precision resistor networks.'
  ),
};
