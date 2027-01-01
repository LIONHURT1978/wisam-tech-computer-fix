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
  workstationHpZ420: wikimediaPhoto(
    'HP_Z420_workstation_opened.jpg',
    'صورة حقيقية داخلية لمحطة العمل الاحترافية HP Z420 Workstation بعد فتح الغطاء الجانبي.',
    'Real internal photograph of an opened HP Z420 Workstation displaying the board, cooling shrouds, PSU, and expansion slots.',
    'صورة مرجعية لمحطة عمل HP Z420؛ تختلف توزيعات القطع الداخلية في الطرازات الأحدث من Dell Precision وHP Z.',
    'Reference photograph of an HP Z420; exact chassis layout varies across newer Dell Precision and HP Z generations.'
  ),
  allInOneImac: wikimediaPhoto(
    'IMac_and_MacBook.jpg',
    'صورة حقيقية لحاسوب متكامل الكل في واحد Apple iMac بجانب حاسوب محمول لتوضيح دمج المكونات خلف الشاشة.',
    'Real photograph of an Apple iMac All-in-One desktop integrating internal components behind the display panel.',
    'صورة مرجعية لفئة أجهزة الكل في واحد (All-in-One) وليست دليلاً لفك موديل معيّن.',
    'Class reference photograph for All-in-One desktops; consult exact model manuals before panel removal.'
  ),
  miniPcIntelNuc: wikimediaPhoto(
    'Intel_NUC_Mini_PC.jpg',
    'صورة حقيقية لحاسوب مصغّر Intel NUC Mini PC بحجم مدمج جداً.',
    'Real photograph of a compact Intel NUC Mini PC ultra-small form factor desktop.'
  ),
  tabletSurfacePro: wikimediaPhoto(
    'Microsoft_Surface_Pro.jpg',
    'صورة حقيقية لجهاز هجين لوحي Microsoft Surface Pro مع لوحة مفاتيح قابلة للفصل.',
    'Real photograph of a Microsoft Surface Pro 2-in-1 hybrid tablet computer with detachable keyboard.',
    'تختلف الهياكل الداخلية للأجهزة اللوحية جذرياً حسب الطراز؛ راجع دليل الفك الخاص بكل موديل.',
    'Internal tablet layouts vary significantly per model; verify exact model teardown documentation before opening.'
  ),
  thinClientWyse: wikimediaPhoto(
    'Dell_Wyse_5070_03.jpg',
    'صورة حقيقية لجهاز العميل الخفيف Dell Wyse 5070 Thin Client المستخدم في بيئات سطح المكتب الافتراضي VDI.',
    'Real photograph of a Dell Wyse 5070 enterprise thin client terminal built for centralized VDI sessions.'
  ),
  industrialToughbook: wikimediaPhoto(
    'Panasonic_Toughbook_CF-19.jpg',
    'صورة حقيقية لحاسوب صناعي وميداني مقوّى Panasonic Toughbook CF-19 مخصص للبيئات القاسية.',
    'Real photograph of a ruggedized Panasonic Toughbook CF-19 industrial field computer.',
    'تمثل الصورة فئة الحواسيب الصناعية والميدانية المقوّاة (Rugged / Industrial Class).',
    'Representative photograph of ruggedized industrial-class computing hardware.'
  ),
  embeddedArduino: wikimediaPhoto(
    'Arduino_Uno_-_R3.jpg',
    'صورة علوية حقيقية للوحة نظام مدمج ومتحكم دقيق Arduino Uno R3.',
    'Real top-down photograph of an Arduino Uno R3 microcontroller embedded board.',
    'مثال تعليمي لأنظمة التحكم المدمجة (MCU Embedded Systems)؛ تختلف وحدات ECU الصناعية والسيارات حسب المصنّع.',
    'Educational example of an MCU embedded board; automotive and industrial ECUs differ by OEM.'
  ),
  mainframeIbmZ15: wikimediaPhoto(
    'IBM_Z15_mainframe.jpg',
    'صورة حقيقية لحاسوب مركزي مؤسسي IBM z15 Mainframe عالي الاعتمادية.',
    'Real photograph of an IBM z15 enterprise mainframe system.'
  ),
  supercomputerFrontier: wikimediaPhoto(
    'Frontier_supercomputer_(8).jpg',
    'صورة حقيقية للحاسوب الفائق Frontier في مختبر أوك ريدج الوطني بالولايات المتحدة.',
    'Real photograph of the Frontier exascale supercomputer cabinets at Oak Ridge National Laboratory.'
  ),
  biosWinbondChip: wikimediaPhoto(
    'Asus_Zenbook_UX31E_-_board_-_Winbond_25Q32BVSIG-49344.jpg',
    'صورة مجهرية حقيقية لشريحة الذاكرة غير المتطايرة Winbond 25Q32 SPI Flash (BIOS/UEFI) على لوحة أم حاسوب محمول ASUS Zenbook UX31E.',
    'Real macro photograph of a Winbond 25Q32BVSIG SPI NOR Flash BIOS/UEFI IC soldered onto an ASUS Zenbook UX31E motherboard.',
    'راجع رقم الشريحة والجهد التشغيلي (3.3V أم 1.8V) في Datasheet قبل استخدام أي مبرمجة خارجية.',
    'Always verify exact IC markings and VCC voltage (3.3V vs 1.8V) from the datasheet before attaching a programmer.'
  ),
  nicIntelPcie: wikimediaPhoto(
    'An_Intel_82574L_Gigabit_Ethernet_NIC,_PCI_Express_x1_card.jpg',
    'صورة حقيقية لبطاقة شبكة سلكية Intel 82574L Gigabit Ethernet بمنفذ PCI Express x1.',
    'Real photograph of an Intel 82574L Gigabit Ethernet PCI Express x1 network interface card.'
  ),
  soundCardBlaster: wikimediaPhoto(
    'A_photo_of_a_Sound_Blaster_Z_sound_card.jpg',
    'صورة حقيقية لبطاقة صوت منفصلة Sound Blaster Z PCIe مزودة بغطاء عزل كهرومغناطيسي ومنافذ الصوت التناظرية والرقمية.',
    'Real photograph of a Creative Sound Blaster Z discrete PCIe sound card.'
  ),
  wifiMiniPcie: wikimediaPhoto(
    'Intel_Centrino_Advanced-N_6235-9636.jpg',
    'صورة حقيقية لوحدة Wi-Fi و Bluetooth داخلية من Intel تُظهر موصلات الهوائيات المحورية الدقيقة.',
    'Real photograph of an Intel Centrino Advanced-N 6235 Wi-Fi/Bluetooth wireless module showing its coaxial antenna connectors.',
    'صورة مرجعية لوحدة لاسلكية Half Mini PCIe؛ البطاقات الحديثة تستخدم مقاس M.2 Key-E الأصغر.',
    'Reference photograph of a Half Mini PCIe wireless module; newer laptops use smaller M.2 Key-E cards.'
  ),
  opticalDriveSata: wikimediaPhoto(
    'Sony_CRX310S-Internal-PC-DVD-Drive-Opened.jpg',
    'صورة حقيقية لمحرك أقراص ضوئية داخلي Sony SATA DVD Drive مع فتح درج التحميل.',
    'Real photograph of an internal 5.25-inch Sony SATA CD/DVD optical drive with tray extended.'
  ),
  usbPcieController: wikimediaPhoto(
    'Rosewill-USB3-PCI-Express-Card.jpg',
    'صورة حقيقية لبطاقة متحكم ومنافذ USB 3.0 عبر واجهة PCI Express.',
    'Real photograph of a Rosewill USB 3.0 PCI Express controller expansion card.'
  ),
  lcdStructure: wikimediaPhoto(
    'LCD_structure.JPG',
    'توضيح حقيقي لبنية وطبقات شاشة العرض الكريستال السائل LCD من الإضاءة الخلفية حتى طبقة الاستقطاب.',
    'Detailed technical illustration of internal LCD panel layers from backlight assembly through polarizing glass.'
  ),
  keyboardTouchpad: wikimediaPhoto(
    'ThinkPad-UltraNav_TouchPad-TrackPoint.JPG',
    'صورة حقيقية للوحة مفاتيح ولوحة لمس حاسوب محمول Lenovo ThinkPad (TouchPad & TrackPoint).',
    'Real photograph of a laptop keyboard and capacitive UltraNav touchpad assembly on a ThinkPad notebook.'
  ),
  laptopBatteryPack: wikimediaPhoto(
    'Li_ion_laptop_battery.jpg',
    'صورة حقيقية لحزمة بطارية حاسوب محمول ليثيوم أيون Li-Ion مع موصل الإدارة والبيانات.',
    'Real photograph of a lithium-ion laptop battery pack showing its enclosure and multi-pin SMBus connector.'
  ),
  laptopBatteryInternals: wikimediaPhoto(
    'Lithiumion-laptop-battery-internals.jpg',
    'صورة داخلية حقيقية لبطارية لابتوب مفككة تُظهر خلايا 18650 الموصلة على التوالي والتوازي ولوحة BMS.',
    'Real internal photograph of an opened Li-Ion laptop battery pack exposing 18650 cells and the BMS protection PCB.'
  ),
  usbCPort: wikimediaPhoto(
    'Usb_type-c_plug_socket.jpg',
    'صورة مقربة حقيقية لمقبس وقابس منفذ USB Type-C المستخدم في الشحن السريع USB-C PD ونقل البيانات.',
    'Real close-up photograph of a USB Type-C plug and receptacle used for modern USB-C PD laptop charging and data.',
    'تختلف منافذ الشحن بين مقبس USB-C PD ومقابس DC Barrel التقليدية حسب طراز الحاسوب المحمول.',
    'Laptop charging ports vary between USB-C PD receptacles and traditional coaxial DC barrel jacks by model.'
  ),
  usbFlashBoot: wikimediaPhoto(
    'Kingston_USB_flash_drive.jpg',
    'صورة حقيقية لوحدة فلاش USB تُستخدم لإعداد وسائط إقلاع وتثبيت أنظمة التشغيل UEFI.',
    'Real photograph of a Kingston USB flash drive used to create bootable UEFI operating system installation media.'
  ),
  biosSetupScreen: wikimediaPhoto(
    'BIOS_Setup_First_Time.jpg',
    'صورة حقيقية لواجهة إعدادات BIOS Setup على شاشة حاسوب أثناء التهيئة الأولية.',
    'Real photograph of a BIOS setup utility displayed on a monitor during initial hardware configuration.'
  ),
  memtestErrors: wikimediaPhoto(
    'Memtest86+_2-errors-found.jpg',
    'صورة حقيقية لاختبار الذاكرة العشوائية ببرنامج Memtest86+ تُظهر اكتشاف أخطاء فعلية في شرائح RAM.',
    'Real photograph of a laptop display running Memtest86+ identifying memory read/write errors.'
  ),
  thermalPcbImage: wikimediaPhoto(
    'Thermography_of_electronics.JPG',
    'صورة حرارية حقيقية (Thermography) للوحة إلكترونية مطبوعة PCB تُظهر توزيع الحرارة واكتشاف النقاط الساخنة.',
    'Real infrared thermographic image of a printed circuit board highlighting thermal hotspots for fault localization.'
  ),
  postDiagnosticCard: wikimediaPhoto(
    'BIOS_POST_card_for_PCI,_PCIe_and_LPC_bus.jpg',
    'صورة حقيقية لبطاقة تشخيص الإقلاع POST Diagnostic Card متعددة النواقل (PCI / PCIe / LPC).',
    'Real photograph of a multi-bus BIOS POST diagnostic debug card supporting PCI, PCIe, and LPC buses.'
  ),
  thinkpadDisassembled: wikimediaPhoto(
    'Disassembled_Lenovo_ThinkPad_X220_with_components_laid_out.jpg',
    'صورة حقيقية كاملة لحاسوب محمول Lenovo ThinkPad X220 مفكك بالكامل مع ترتيب جميع المكونات الداخلية.',
    'Real photograph of a completely disassembled Lenovo ThinkPad X220 laptop with internal assemblies neatly laid out.'
  ),
};
