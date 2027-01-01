import type { SoftwareEntry } from '../types';

export const SOFTWARE_TOPICS: SoftwareEntry[] = [
  {
    id: 'windows',
    name: { ar: 'أنظمة التشغيل Windows (7 / 8 / 10 / 11)', en: 'Windows Operating Systems (7 / 8 / 10 / 11)' },
    category: 'os',
    summary: {
      ar: 'معمارية أنظمة مايكروسوفت المكتبية، دورة الإقلاع عبر UEFI/BCD، إدارة التعريفات وأدوات إصلاح النظام.',
      en: 'Microsoft desktop OS architecture, UEFI/BCD boot flow, driver lifecycle, and built-in system repair utilities.',
    },
    installation: [
      { ar: 'تحضير فلاش USB إقلاعي بنمط GPT/UEFI باستخدام أداة Media Creation Tool الرسمية أو Rufus.', en: 'Prepare a GPT/UEFI bootable USB stick via official Media Creation Tool or Rufus.' },
      { ar: 'التأكد من تفعيل TPM 2.0 و Secure Boot لنظام Windows 11، وتعيين وضع التخزين AHCI أو تحميل تعريف Intel VMD عند عدم ظهور الأقراص.', en: 'Confirm TPM 2.0 + Secure Boot for Windows 11; load Intel VMD/RST driver if NVMe drives are invisible during setup.' },
      { ar: 'تثبيت تعريفات Chipset أولاً ثم GPU ثم الشبكة والصوت بعد الإقلاع الأول.', en: 'Install Chipset drivers first, followed by GPU, LAN/WLAN, and audio packages.' },
    ],
    configuration: [
      { ar: 'ضبط خطط الطاقة (Power Plans) وتفعيل تحديثات النظام الأمنية فقط عند استقرار التعريفات.', en: 'Configure balanced/performance power plans and verify Windows Update driver overrides.' },
      { ar: 'التحقق من سلامة BitLocker وحفظ مفتاح الاسترداد قبل تحديث BIOS.', en: 'Suspend BitLocker and back up the 48-digit recovery key before any BIOS update or board swap.' },
    ],
    optimization: [
      { ar: 'تقليل برامج بدء التشغيل عبر Task Manager > Startup Apps ومراقبة استهلاك الخلفية.', en: 'Trim unnecessary Startup apps and inspect background CPU/disk hogs in Resource Monitor.' },
      { ar: 'التحقق من تفعيل TRIM للأقراص الصلبة SSD وإيقاف إلغاء التجزئة اليدوي عنها.', en: 'Confirm SSD TRIM is active; never run mechanical defragmentation on flash drives.' },
    ],
    updatingAndMaintenance: [
      { ar: 'ملاحظة أمنية: انتهى الدعم الأمني لنظامي Windows 7 و Windows 8.1، ويجب عدم توصيلهما بالإنترنت في البيئات الإنتاجية.', en: 'Security notice: Windows 7 and 8.1 are End-of-Life and should be migrated or isolated from the public internet.' },
    ],
    troubleshooting: [
      { ar: 'استخدام DISM ثم SFC لإصلاح ملفات النظام التالفة.', en: 'Repair corrupted system component stores with DISM followed by SFC.' },
      { ar: 'إصلاح مخزن الإقلاع BCD من بيئة WinRE عند ظهور خطأ Inaccessible Boot Device.', en: 'Rebuild EFI/BCD boot files from WinRE Command Prompt on boot failures.' },
    ],
    commands: [
      { label: 'DISM Health Restore', cmd: 'DISM /Online /Cleanup-Image /RestoreHealth', note: { ar: 'يصلح مخزن صور Windows عبر الخوادم الرسمية.', en: 'Repairs Windows component store image.' } },
      { label: 'System File Checker', cmd: 'sfc /scannow', note: { ar: 'يفحص ويستبدل ملفات النظام المحمية التالفة.', en: 'Scans and replaces corrupted protected system files.' } },
      { label: 'Battery Report', cmd: 'powercfg /batteryreport', note: { ar: 'ينشئ تقريراً كاملاً لصحة ودورات بطارية اللابتوب.', en: 'Generates full battery health and cycle count HTML report.' } },
    ],
    specs: [
      { label: { ar: 'نظام الملفات', en: 'Filesystem' }, value: 'NTFS (OS) + FAT32 (EFI ESP)' },
      { label: { ar: 'متطلبات Win 11', en: 'Win 11 Core Reqs' }, value: 'UEFI, Secure Boot, TPM 2.0, 64-bit' },
    ],
  },
  {
    id: 'linux',
    name: { ar: 'توزيعات Linux (Ubuntu / Debian / Fedora / Arch)', en: 'Linux Distributions' },
    category: 'os',
    summary: {
      ar: 'أنظمة تشغيل مفتوحة المصدر مبنية على نواة Linux وتُستخدم على نطاق واسع في الخوادم والصيانة والتطوير.',
      en: 'Open-source operating systems powered by the Linux kernel, foundational for servers, recovery USBs, and engineering.',
    },
    installation: [
      { ar: 'إنشاء فلاش Live USB لاختبار التعريفات والعتاد قبل التثبيت الفعلي.', en: 'Boot a Live USB session to validate Wi-Fi, GPU, and NVMe detection prior to install.' },
      { ar: 'تقسيم القرص إلى EFI (`/boot/efi` FAT32)، و `/` (ext4 أو btrfs)، و Swap اختيارياً.', en: 'Partition with EFI (FAT32), root `/` (ext4/btrfs), and optional swapfile/partition.' },
    ],
    configuration: [
      { ar: 'إدارة الخدمات عبر `systemd` ومراجعة صلاحيات المستخدمين `sudo`.', en: 'Manage daemons using `systemctl` and enforce least-privilege `sudo` policies.' },
    ],
    optimization: [
      { ar: 'تعطيل الخدمات غير الضرورية واستخدام نواة LTS مستقرة لخوادم الإنتاج.', en: 'Disable unused systemd units and deploy LTS kernels for production stability.' },
    ],
    updatingAndMaintenance: [
      { ar: 'تنفيذ التحديثات الأمنية دورياً ومراجعة سجلات الأخطاء `journalctl`.', en: 'Apply regular package security upgrades and audit boot/hardware errors with `journalctl`.' },
    ],
    troubleshooting: [
      { ar: 'فحص رسائل النواة `dmesg` لتشخيص أخطاء SATA/NVMe وPCIe وUSB مباشرة.', en: 'Inspect `dmesg` ring buffer directly to spot NVMe resets, USB overcurrent, or RAM MCE faults.' },
    ],
    commands: [
      { label: 'Kernel Hardware Errors', cmd: 'sudo dmesg -T --level=err,warn | tail -n 40', note: { ar: 'يعرض أحدث أخطاء العتاد المكتشفة من النواة.', en: 'Shows latest kernel-reported hardware warnings/errors.' } },
      { label: 'NVMe / Disk SMART Health', cmd: 'sudo smartctl -a /dev/nvme0n1', note: { ar: 'يفحص صحة القرص وسجل الأخطاء ودرجة الحرارة.', en: 'Reads SMART diagnostics and thermal counters.' } },
    ],
    specs: [
      { label: { ar: 'مديرو الحزم', en: 'Package Managers' }, value: 'apt (Debian/Ubuntu), dnf (Fedora), pacman (Arch)' },
      { label: { ar: 'أنظمة الملفات', en: 'Filesystems' }, value: 'ext4, btrfs, XFS, ZFS' },
    ],
  },
  {
    id: 'macos',
    name: { ar: 'نظام التشغيل macOS', en: 'macOS' },
    category: 'os',
    summary: {
      ar: 'نظام أبل المبني على UNIX (Darwin) والمتكامل بإحكام مع معمارية Apple Silicon وIntel Mac.',
      en: 'Apple UNIX-based desktop OS deeply integrated with Apple Silicon SoCs and Intel T2 security platforms.',
    },
    installation: [
      { ar: 'استخدام macOS Recovery عبر الضغط المطوّل على زر الطاقة (Apple Silicon) أو `Cmd + R` (Intel).', en: 'Enter macOS Recovery via held power button (Apple Silicon) or `Cmd+R` (Intel Mac).' },
    ],
    configuration: [
      { ar: 'تفعيل FileVault لتشفير القرص وTime Machine للنسخ الاحتياطي التلقائي.', en: 'Enable FileVault encryption and configure automated Time Machine backups.' },
    ],
    optimization: [
      { ar: 'الحفاظ على مساحة فارغة 15–20% على قرص APFS لضمان أداء ذاكرة المبادلة.', en: 'Preserve 15–20% free APFS storage for swap headroom and snapshots.' },
    ],
    updatingAndMaintenance: [
      { ar: 'تنفيذ تحديثات النظام من Settings مع التأكد من وجود شحن بطارية كافٍ.', en: 'Apply OS/firmware updates with AC adapter attached.' },
    ],
    troubleshooting: [
      { ar: 'تشغيل Apple Diagnostics (`D` عند الإقلاع في Intel أو الاستمرار بالضغط في Apple Silicon) وفحص صحة القرص via Disk Utility.', en: 'Launch Apple Diagnostics to detect battery, fan, memory, or sensor faults and run Disk Utility First Aid.' },
    ],
    specs: [
      { label: { ar: 'نظام الملفات', en: 'Filesystem' }, value: 'APFS (Apple File System)' },
      { label: { ar: 'الإصلاح المنخفض المستوى', en: 'Firmware Restore' }, value: 'Apple Configurator 2 (DFU Mode)' },
    ],
  },
  {
    id: 'drivers',
    name: { ar: 'تعريفات الأجهزة (Device Drivers)', en: 'Device Drivers' },
    category: 'os',
    summary: {
      ar: 'البرمجيات الوسيطة التي تتيح لنواة نظام التشغيل مخاطبة العتاد المادي وترجمة أوامره.',
      en: 'Kernel- and user-mode bridges translating OS APIs into hardware register instructions.',
    },
    installation: [
      { ar: 'تحميل التعريفات من صفحة الشركة المصنعة الرسمية للوحة الأم أو اللابتوب حصراً وتجنب برامج تجميع التعريفات المجهولة.', en: 'Download strictly from official OEM portals (Dell/HP/Lenovo/Intel/AMD/NVIDIA); avoid sketchy driver-pack utilities.' },
    ],
    configuration: [
      { ar: 'التحقق من رقم معرف الجهاز Hardware ID (`VEN_XXXX&DEV_YYYY`) في Device Manager عند نقص تعريف غير معروف.', en: 'Match missing devices using PCI/USB Hardware IDs (`VEN_XXXX&DEV_YYYY`).' },
    ],
    optimization: [
      { ar: 'إزالة تعريفات GPU القديمة باستخدام أداة DDU في الوضع الآمن عند الانتقال من AMD إلى NVIDIA أو العكس.', en: 'Use DDU in Safe Mode before switching GPU vendors or clearing driver crashes.' },
    ],
    updatingAndMaintenance: [
      { ar: 'تحديث تعريف GPU وChipset فقط عند وجود إصلاح أخطاء أو دعم جديد.', en: 'Update drivers methodically rather than chasing unnecessary beta releases.' },
    ],
    troubleshooting: [
      { ar: 'الرمز Code 43 غالباً يدل على تعارض تعريف أو عطل عتادي في GPU/USB، بينما Code 10 يدل على فشل بدء الجهاز.', en: 'Code 43 often flags GPU driver/VRAM faults; Code 10 flags initialization failure.' },
    ],
    specs: [
      { label: { ar: 'التوقيع الأمني', en: 'Signing' }, value: 'WHQL Signed Kernel Drivers (Windows)' },
    ],
  },
  {
    id: 'bios-firmware',
    name: { ar: 'البرنامج الثابت BIOS و Firmware', en: 'BIOS & Embedded Firmware' },
    category: 'firmware',
    summary: {
      ar: 'أول شيفرة تعمل عند تشغيل الحاسوب لاختبار المكونات POST وتهيئة وحدة الذاكرة والمعالج قبل إقلاع النظام.',
      en: 'Low-level non-volatile code executing immediately upon power-up to execute POST and initialize platform silicon.',
    },
    installation: [
      { ar: 'تحديث BIOS يتم حصراً من ملف الشركة المصنعة المطابق تماماً لرقم الطراز واللوحة (Board Revision).', en: 'Flash firmware strictly matched to exact motherboard SKU and PCB revision.' },
    ],
    configuration: [
      { ar: 'تفعيل XMP/EXPO للذاكرة بحذر، وضبط سرعة المراوح، ومراقبة الجهود الأساسية.', en: 'Configure fan curves, boot order, virtualization (VT-x/SVM), and validated XMP/EXPO profiles.' },
    ],
    optimization: [
      { ar: 'إلغاء الأجهزة غير المستخدمة وتحديث Firmware لأقراص NVMe لتلافي أخطاء التجميد.', en: 'Update NVMe and Thunderbolt firmware alongside UEFI revisions.' },
    ],
    updatingAndMaintenance: [
      { ar: 'يُحظر إيقاف الجهاز أو فصله عن الكهرباء أثناء كتابة الفلاش لمنع تلف الشريحة.', en: 'Never interrupt power during SPI flash programming.' },
    ],
    troubleshooting: [
      { ar: 'إجراء Clear CMOS لإعادة الإعدادات الافتراضية عند فشل الإقلاع بعد تعديل توقيتات RAM.', en: 'Reset CMOS via jumper or battery pull to recover from bad overclock/XMP settings.' },
    ],
    specs: [
      { label: { ar: 'الوسيط الفيزيائي', en: 'Storage IC' }, value: 'SPI NOR Flash (8–64 MB)' },
    ],
  },
  {
    id: 'uefi',
    name: { ar: 'واجهة الإقلاع الحديثة UEFI', en: 'UEFI (Unified Extensible Firmware Interface)' },
    category: 'firmware',
    summary: {
      ar: 'البديل الحديث لنظام Legacy BIOS؛ يدعم الأقراص فوق 2TB، نمط GPT، الإقلاع الآمن Secure Boot، وواجهة رسومية.',
      en: 'Modern replacement for 16-bit Legacy BIOS enabling GPT >2TB boot volumes, Secure Boot, 64-bit drivers, and network recovery.',
    },
    installation: [
      { ar: 'إنشاء قسم EFI System Partition (ESP) بحجم 100–512MB بنظام FAT32 في بداية القرص GPT.', en: 'Provision a FAT32 EFI System Partition (100–512 MB) on GPT-formatted disks.' },
    ],
    configuration: [
      { ar: 'إيقاف CSM (Compatibility Support Module) عند استخدام Windows 11 و Resizable BAR.', en: 'Disable CSM for native UEFI boot, Secure Boot, and Resizable BAR support.' },
    ],
    optimization: [
      { ar: 'تفعيل Fast Boot مع إبقاء الوصول لقائمة BIOS متاحاً عبر مفتاح F2/Del أو Shift+Restart.', en: 'Balance Fast Boot against keyboard USB initialization delays.' },
    ],
    updatingAndMaintenance: [
      { ar: 'التأكد من حفظ مفاتيح Secure Boot القياسية عند تحديث اللوحة الأم.', en: 'Keep default platform Secure Boot keys updated via OS/OEM firmware.' },
    ],
    troubleshooting: [
      { ar: 'إذا لم يظهر Windows Boot Manager فتأكد من توافق نمط القرص (GPT مع UEFI وليس Legacy).', en: 'Ensure disk scheme matches boot mode: GPT → UEFI; MBR → Legacy/CSM.' },
    ],
    specs: [
      { label: { ar: 'الحد الأقصى للقرص', en: 'Boot Drive Limit' }, value: '9.4 ZB (via GPT)' },
    ],
  },
  {
    id: 'disk-partitioning',
    name: { ar: 'تقسيم الأقراص (MBR مقابل GPT)', en: 'Disk Partitioning (MBR vs GPT)' },
    category: 'storage-fs',
    summary: {
      ar: 'هيكلة جدول الأقسام المسؤولة عن تنظيم حدود الأنظمة والملفات على وحدات التخزين.',
      en: 'On-disk partition table layouts governing addressable storage capacity and boot compatibility.',
    },
    installation: [
      { ar: 'اعتمد GPT دائماً للأجهزة الحديثة (>2TB + UEFI).', en: 'Default to GPT for all modern UEFI computers.' },
    ],
    configuration: [
      { ar: 'يسمح MBR بـ 4 أقسام أساسية فقط وبحد أقصى 2TB، بينما يدعم GPT حتى 128 قسماً في Windows ويحفظ نسخة احتياطية من الجدول في نهاية القرص.', en: 'MBR caps at 2TB / 4 primary partitions; GPT supports 128 partitions in Windows with CRC32-checked backup headers.' },
    ],
    optimization: [
      { ar: 'محاذاة الأقسام على حدود 1MB لضمان أقصى كفاءة في أقراص SSD.', en: 'Align partitions to 1MB boundaries to prevent SSD write amplification.' },
    ],
    updatingAndMaintenance: [
      { ar: 'استخدام أداة Microsoft `mbr2gpt` للتحويل الآمن دون فقدان البيانات عند الانتقال إلى Windows 11.', en: 'Use Microsoft `mbr2gpt /convert /allowFullOS` for non-destructive migration (always back up first).' },
    ],
    troubleshooting: [
      { ar: 'فقدان جدول الأقسام يُعالج بأداة TestDisk قبل أي تهيئة جديدة للقرص.', en: 'Recover accidentally deleted partition tables using TestDisk before formatting.' },
    ],
    commands: [
      { label: 'Validate MBR to GPT', cmd: 'mbr2gpt /validate /allowFullOS', note: { ar: 'يتحقق من أهلية القرص للتحويل الآمن قبل التنفيذ.', en: 'Validates disk eligibility before converting MBR to GPT.' } },
    ],
    specs: [{ label: { ar: 'المقارنة', en: 'Limits' }, value: 'MBR: 2TB max | GPT: >2TB + Backup Header' }],
  },
  {
    id: 'file-systems',
    name: { ar: 'أنظمة الملفات (NTFS / ext4 / APFS / exFAT / FAT32)', en: 'File Systems' },
    category: 'storage-fs',
    summary: {
      ar: 'الطريقة التي ينظم بها نظام التشغيل البيانات الوصفية، الصلاحيات، والتأريخ (Journaling) على القرص.',
      en: 'Data structures defining file naming, metadata, permissions, journaling, and crash resilience.',
    },
    installation: [
      { ar: 'اختر NTFS لنظام Windows، وexFAT للفلاشات المشتركة الكبيرة (>4GB)، وFAT32 لأقسام UEFI.', en: 'Select NTFS for Windows OS, exFAT for cross-platform USB drives >4GB, and FAT32 for EFI partitions.' },
    ],
    configuration: [
      { ar: 'تفعيل الضغط أو الصلاحيات الأمنية ACLs بحذر في NTFS.', en: 'Apply ACL permissions carefully to avoid locking user accounts.' },
    ],
    optimization: [
      { ar: 'لا تمتلئ الأقراص عن 90% للحفاظ على سرعة البحث وتخصيص المساحات.', en: 'Keep usage below 85–90% to avoid severe fragmentation and sluggish writes.' },
    ],
    updatingAndMaintenance: [
      { ar: 'فصل أقراص USB بأمان (Safely Eject) لحماية جدول الملفات في exFAT غير المؤرخ.', en: 'Always safely eject exFAT/FAT32 USB drives because they lack journaling.' },
    ],
    troubleshooting: [
      { ar: 'استخدم `chkdsk /f` لإصلاح أخطاء NTFS المنطقية (بعد نسخ البيانات المهمة في حال وجود شك بعطل فيزيائي!).', en: 'Run `chkdsk` for logical NTFS errors only AFTER checking SMART health; never run heavy chkdsk on dying HDDs.' },
    ],
    specs: [{ label: { ar: 'أقصى حجم ملف', en: 'Max File Size' }, value: 'FAT32: 4GB | exFAT: 16EB | NTFS: ~16TB–8PB' }],
  },
  {
    id: 'system-utilities',
    name: { ar: 'أدوات النظام والتشخيص (System Utilities)', en: 'System Utilities & Diagnostics' },
    category: 'security-recovery',
    summary: {
      ar: 'مجموعة البرامج المدمجة والخارجية لمراقبة الأداء، الحرارة، السجلات، وصحة المكونات.',
      en: 'Essential built-in and engineering utilities for telemetry, event logs, thermal monitoring, and hardware diagnostics.',
    },
    installation: [
      { ar: 'أدوات موثوقة: HWiNFO64، CrystalDiskInfo، BlueScreenView، Process Explorer، MemTest86.', en: 'Standard toolkit: HWiNFO64, CrystalDiskInfo, WinDbg, Process Explorer, MemTest86.' },
    ],
    configuration: [{ ar: 'تفعيل حفظ سجلات Minidump عند الشاشة الزرقاء لتحليل أسباب الانهيار.', en: 'Ensure Small Memory Dump (256 KB) is enabled for BSOD root-cause analysis.' }],
    optimization: [{ ar: 'استخدام Task Manager وEvent Viewer لتمييز أخطاء التطبيقات عن أخطاء العتاد (WHEA-Logger).', en: 'Monitor Event Viewer for WHEA-Logger hardware errors.' }],
    updatingAndMaintenance: [{ ar: 'حفظ نسخة من أدوات التشخيص على فلاش Ventoy متعدد الأنظمة.', en: 'Maintain an updated Ventoy multi-boot diagnostic USB drive.' }],
    troubleshooting: [{ ar: 'أي ظهور لأحداث WHEA-Logger Event ID 18/19 يشير لخلل عتادي في المعالج أو الذاكرة أو PCIe.', en: 'WHEA-Logger hardware events indicate unstable CPU voltage, RAM, or PCIe link errors.' }],
    specs: [{ label: { ar: 'أهم أداة سجل', en: 'Key Windows Log' }, value: 'Event Viewer → System → WHEA-Logger' }],
  },
  {
    id: 'antivirus',
    name: { ar: 'مكافحة الفيروسات والبرمجيات الخبيثة', en: 'Antivirus & Malware Defense' },
    category: 'security-recovery',
    summary: {
      ar: 'آليات الحماية الفورية، فحص السلوك، جدران الحماية، وإزالة برامج الفدية والتجسس.',
      en: 'Real-time endpoint protection, heuristic analysis, firewalls, and ransomware containment.',
    },
    installation: [{ ar: 'يُعد Microsoft Defender المدمج مع Windows 10/11 فعالاً جداً ولا ينصح بتشغيل برنامجين لمكافحة الفيروسات معاً.', en: 'Never run two active real-time antivirus engines simultaneously; it causes severe slowdowns and deadlocks.' }],
    configuration: [{ ar: 'تفعيل Controlled Folder Access ضد برمجيات الفدية Ransomware.', en: 'Enable ransomware folder protection and strict browser phishing filters.' }],
    optimization: [{ ar: 'جدولة الفحص الكامل خارج أوقات العمل.', en: 'Schedule full scans during idle hours.' }],
    updatingAndMaintenance: [{ ar: 'تحديث التوقيعات الفيروسية يومياً.', en: 'Keep security intelligence definitions current daily.' }],
    troubleshooting: [{ ar: 'عند الإصابة الشديدة: افصل الإنترنت فوراً وشغّل فحصاً من خارج النظام (Microsoft Defender Offline أو Rescue USB).', en: 'Isolate infected host from network immediately and scan via Offline/Rescue USB.' }],
    specs: [{ label: { ar: 'العزل السريع', en: 'First Action' }, value: 'Disconnect LAN/Wi-Fi Immediately' }],
  },
  {
    id: 'recovery-tools',
    name: { ar: 'أدوات الاستعادة وإنقاذ البيانات', en: 'Recovery Tools & WinRE' },
    category: 'security-recovery',
    summary: {
      ar: 'استخدام بيئات الإنقاذ الإقلاعية لإصلاح نظام لا يعمل أو استخراج الملفات قبل إعادة التثبيت.',
      en: 'Bootable rescue environments to repair unbootable OS installations and safely extract user data.',
    },
    installation: [{ ar: 'الاحتفاظ بفلاش Ventoy يحوي Linux Live ISO وWindows Installer USB.', en: 'Keep a multi-ISO rescue flash drive (Linux Live + Windows Setup).' }],
    configuration: [{ ar: 'الوصول إلى WinRE عبر إيقاف الإقلاع مرتين متتاليتين أو عبر Shift + Restart.', en: 'Access WinRE via Shift+Restart or two interrupted boots.' }],
    optimization: [{ ar: 'عند فشل استعادة البيانات الفيزيائية يُنصح بالاستنساخ القطاع-بالقطاع عبر `ddrescue` على Linux بدلاً من نسخ الملفات العادي.', en: 'Clone unstable failing drives sector-by-sector with `ddrescue` before running recovery scans.' }],
    updatingAndMaintenance: [{ ar: 'لا تقم بحفظ الملفات المستردة على نفس القرص الذي تحاول الاستعادة منه!', en: 'NEVER recover deleted files onto the same source drive.' }],
    troubleshooting: [{ ar: 'استخدام `Startup Repair` ثم `Uninstall Latest Quality Update` عند فشل الإقلاع بعد تحديث.', en: 'Use Uninstall Latest Update in WinRE after botched patch cycles.' }],
    specs: [{ label: { ar: 'قاعدة ذهبية', en: 'Golden Rule' }, value: 'Image failing media first; recover from clone' }],
  },
  {
    id: 'backup-software',
    name: { ar: 'برمجيات واستراتيجيات النسخ الاحتياطي', en: 'Backup Software & 3-2-1 Strategy' },
    category: 'security-recovery',
    summary: {
      ar: 'تأمين البيانات ضد الأعطال الفيزيائية، السرقة، أو برامج الفدية باستخدام قاعدة 3-2-1.',
      en: 'Protecting critical records from hardware death, theft, and ransomware via structured backup tiers.',
    },
    installation: [{ ar: 'استخدم Macrium Reflect أو Veeam Agent لإنشاء صورة كاملة للنظام (System Image).', en: 'Use disk-imaging suites (Veeam Agent, Clonezilla, Rescuezilla) for bare-metal recovery.' }],
    configuration: [{ ar: 'قاعدة 3-2-1: 3 نسخ من البيانات، على وسيطين مختلفين، ونسخة واحدة خارج الموقع أو غير متصلة (Offline/Cloud).', en: '3-2-1 Rule: 3 copies, 2 distinct media types, 1 immutable/off-site copy.' }],
    optimization: [{ ar: 'استخدام النسخ التزايدي (Incremental Backup) لتقليل الزمن والمساحة.', en: 'Use incremental schedules with periodic full synthetic backups.' }],
    updatingAndMaintenance: [{ ar: 'النسخة الاحتياطية غير المختبرة لا تُعد نسخة احتياطية؛ اختبر الاستعادة دورياً!', en: 'Periodically verify backups by mounting or test-restoring files.' }],
    troubleshooting: [{ ar: 'تأكد من حفظ نسخة احتياطية من مفاتيح التشفير وكلمات مرور الاستعادة خارج الجهاز.', en: 'Store recovery passphrases outside the protected host.' }],
    specs: [{ label: { ar: 'المعيار المعتمد', en: 'Standard' }, value: '3-2-1 Backup Architecture' }],
  },
  {
    id: 'virtualization',
    name: { ar: 'المحاكاة الافتراضية (Virtualization)', en: 'Virtualization & Hypervisors' },
    category: 'virtualization',
    summary: {
      ar: 'تشغيل عدة أنظمة تشغيل معزولة فوق جهاز فيزيائي واحد لاختبار الأعطال والبرامج بأمان.',
      en: 'Hardware-assisted hypervisors running isolated guest VMs for safe software testing, malware analysis, and labs.',
    },
    installation: [{ ar: 'تفعيل VT-x / VT-d (Intel) أو AMD-V / IOMMU داخل BIOS/UEFI أولاً.', en: 'Enable Intel VT-x/VT-d or AMD-V/SVM inside UEFI firmware first.' }],
    configuration: [{ ar: 'اختيار Hyper-V أو VirtualBox أو VMware Workstation أو Proxmox للخوادم.', en: 'Deploy VirtualBox/VMware for labs, Hyper-V on Windows Pro, or Proxmox/KVM for home servers.' }],
    optimization: [{ ar: 'استخدام اللقطات (Snapshots) قبل أي تجربة تحديث أو اختبار برمجيات خطرة.', en: 'Take VM snapshots prior to risky configuration changes or unknown file testing.' }],
    updatingAndMaintenance: [{ ar: 'تثبيت Guest Additions / VMware Tools لتحسين أداء العرض والشبكة.', en: 'Install guest integration drivers for paravirtualized storage/GPU performance.' }],
    troubleshooting: [{ ar: 'التعارض بين Hyper-V و VirtualBox يعالج بتفعيل WHP أو تعطيل ميزة العزل Core Isolation مؤقتاً إذا لزم.', en: 'Check nested virtualization flags if VMs run abnormally slowly.' }],
    specs: [{ label: { ar: 'الأنواع', en: 'Hypervisor Types' }, value: 'Type 1 (Bare-Metal: ESXi/Proxmox) | Type 2 (Hosted: VirtualBox)' }],
  },
  {
    id: 'computer-security',
    name: { ar: 'أمن الحاسوب وتقنيات الحماية العتادية', en: 'Computer Security (TPM 2.0 / BitLocker)' },
    category: 'security-recovery',
    summary: {
      ar: 'تكامل الحماية بين العتاد (TPM 2.0 / Secure Boot) والبرمجيات لمنع الإقلاع غير المصرح به وسرقة البيانات.',
      en: 'Hardware-rooted security combining TPM 2.0 keys, Secure Boot signatures, and full-disk encryption.',
    },
    installation: [{ ar: 'تفعيل التشفير الكامل للقرص (BitLocker / LUKS / FileVault) خصوصاً لأجهزة اللابتوب المحمولة.', en: 'Always encrypt portable laptop drives (BitLocker, FileVault, or LUKS).' }],
    configuration: [{ ar: 'وضع كلمة مرور إدارية لـ BIOS/UEFI لمنع تعديل ترتيب الإقلاع في المؤسسات.', en: 'Apply UEFI supervisor passwords on shared/business machines.' }],
    optimization: [{ ar: 'استخدام حساب مستخدم عادي للعمل اليومي وحساب Admin للمهام الإدارية فقط.', en: 'Apply principle of least privilege daily.' }],
    updatingAndMaintenance: [{ ar: 'حفظ مفتاح استرداد BitLocker في حساب آمن أو مطبوعاً في خزنة منفصلة عن الجهاز.', en: 'Archive BitLocker recovery keys separately—never save solely on the encrypted PC.' }],
    troubleshooting: [{ ar: 'عند نقل قرص مشفر بـ BitLocker للوحة أم جديدة سيطلب المفتاح المكون من 48 رقماً.', en: 'Motherboard replacement or CMOS/TPM clear triggers the 48-digit BitLocker recovery prompt.' }],
    specs: [{ label: { ar: 'وحدة الأمان', en: 'Root of Trust' }, value: 'TPM 2.0 (Discrete or fTPM/PTT)' }],
  },
];
