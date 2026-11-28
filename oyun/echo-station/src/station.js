export const TILE = 4;
export const key = (x, z) => x + ',' + z;
export const cellAt = (x, z) => key(Math.round(x / TILE), Math.round(z / TILE));
export const AREAS = {
  airlock: { name: 'Giriş Hava Kilidi', mark: '01 / AIRLOCK', color: 0x79bdce },
  spine: { name: 'Ana Koridor', mark: '02 / CENTRAL SPINE', color: 0x6eabca },
  engineering: { name: 'Mühendislik', mark: '03 / ENGINEERING', color: 0xe7ad66 },
  crew: { name: 'Mürettebat Koğuşu', mark: '04 / HABITAT', color: 0xb4afd7 },
  security: { name: 'Güvenlik', mark: '05 / SECURITY', color: 0xa9c5eb },
  medical: { name: 'Tıbbi Araştırma', mark: '06 / MEDICAL', color: 0x62e4c5 },
  reactor: { name: 'Reaktör Odası', mark: '07 / REACTOR', color: 0x82c9f3 },
  isolation: { name: 'Biyolojik İzolasyon', mark: 'X0 / CONTAINMENT', color: 0xe68c7e },
  tunnels: { name: 'Bakım Tünelleri', mark: '09 / MAINTENANCE', color: 0xd29b65, vacuum: true },
  cargo: { name: 'Kargo Hangarı', mark: '10 / CARGO BAY', color: 0xffaa74, vacuum: true },
  shuttle: { name: 'Tahliye Mekiği', mark: '11 / EVAC SHUTTLE', color: 0x7be3d0 },
};
export const cells = new Map();
function zone(area, x1, z1, x2, z2) {
  for (let x = x1; x <= x2; x++) {
    for (let z = z1; z <= z2; z++) cells.set(key(x, z), { x, z, area });
  }
}
zone('airlock', 0, 0, 2, 2);
zone('spine', 1, 3, 1, 18);
zone('spine', 2, 6, 2, 16);
zone('engineering', -5, 3, -2, 7);
zone('engineering', -1, 5, 0, 5);
zone('reactor', -12, 3, -8, 8);
zone('reactor', -7, 5, -6, 5);
zone('isolation', -13, -3, -10, 0);
zone('isolation', -11, 1, -11, 2);
zone('crew', 5, 4, 9, 8);
zone('crew', 3, 6, 4, 6);
zone('security', 5, 10, 8, 13);
zone('security', 3, 11, 4, 11);
zone('medical', -6, 10, -2, 13);
zone('medical', -1, 11, 0, 11);
zone('tunnels', -10, 9, -10, 14);
zone('tunnels', -10, 14, -8, 18);
zone('tunnels', -7, 16, 0, 16);
zone('cargo', -2, 19, 5, 24);
zone('cargo', 1, 25, 1, 25);
zone('shuttle', 0, 26, 3, 29);

export const gates = [
  { id: 'entry', x: 1, z: 2, dx: 0, dz: 1, label: 'ANA KORİDOR', stage: 1, denied: 'Önce giriş terminalini etkinleştir.' },
  { id: 'eng', x: 0, z: 5, dx: 1, dz: 0, label: 'MÜHENDİSLİK', stage: 1 },
  { id: 'reactor', x: -6, z: 5, dx: 1, dz: 0, label: 'REAKTÖR', flag: 'repaired', denied: 'Mühendislikteki güç rölesini onar.' },
  { id: 'crew', x: 2, z: 6, dx: 1, dz: 0, label: 'KOĞUŞ', stage: 2, denied: 'Acil güç kesik.' },
  { id: 'security', x: 2, z: 11, dx: 1, dz: 0, label: 'GÜVENLİK', stage: 2, denied: 'Acil güç kesik.' },
  { id: 'medical', x: 0, z: 11, dx: 1, dz: 0, label: 'TIBBİ LAB', stage: 3, card: 'medical', denied: 'Mürettebat kayıtlarını ve tıbbi giriş kartını bul.' },
  { id: 'isolation', x: -11, z: 2, dx: 0, dz: 1, label: 'İZOLASYON', stage: 4, card: 'isolation', denied: 'İzolasyon iznini tıbbi laboratuvardan al.' },
  { id: 'tunnel', x: -10, z: 8, dx: 0, dz: 1, label: 'BAKIM TÜNELİ', stage: 2, denied: 'Hava contası için acil güç gerekli.' },
  { id: 'tunnelSpine', x: 0, z: 16, dx: 1, dz: 0, label: 'BAKIM TÜNELİ', stage: 2, denied: 'Hava contası için acil güç gerekli.' },
  { id: 'cargo', x: 1, z: 18, dx: 0, dz: 1, label: 'KARGO', stage: 5, denied: 'Hangar iznini izolasyon terminalinden al.' },
  { id: 'shuttle', x: 1, z: 25, dx: 0, dz: 1, label: 'TAHLİYE MEKİĞİ', flag: 'ready', denied: 'Fırlatma hazırlığı sürüyor.' },
];

export const fixtures = [
  { id: 'comms', type: 'terminal', x: 1, z: 1.65, label: 'Giriş terminali' },
  { id: 'airkit', type: 'ammo', x: 2.15, z: 1.25, resource: 'pistol', amount: 12, label: '12 tabanca fişeği' },
  { id: 'fuse', type: 'key', x: -4.8, z: 3.35, label: 'Güç sigortası' },
  { id: 'relay', type: 'terminal', x: -4.9, z: 6.55, label: 'Güç rölesi' },
  { id: 'engDoc', type: 'document', x: -2.55, z: 3.15, label: 'Mühendislik notu', title: 'Güç hattı • Vardiya 12', body: 'Biri röledeki sigortayı sökmüş. Yedeği kuzey tezgâhına bıraktım. Gürültüden sonra havalandırma boşluğundaki tüm hareket durdu.' },
  { id: 'engMed', type: 'item', x: -2.3, z: 6.7, resource: 'med', label: 'İlk yardım kiti' },
  { id: 'engLock', type: 'locker', x: -3.2, z: 7.25, rotation: 0, label: 'Mühendislik dolabı' },
  { id: 'generator', type: 'terminal', x: -10.85, z: 5.95, label: 'Acil güç jeneratörü' },
  { id: 'reactorAir', type: 'air', x: -8.15, z: 7.9, label: 'Oksijen istasyonu' },
  { id: 'reactorCells', type: 'item', x: -9.1, z: 3.3, resource: 'cell', label: 'Fener pili' },
  { id: 'crewLog', type: 'terminal', x: 8.8, z: 7.6, label: 'Mürettebat kayıtları' },
  { id: 'crewDoc', type: 'document', x: 5.55, z: 7.35, label: 'Kaptanın günlüğü', title: 'Kaptan A. Koral • Gün 47', body: 'Güvenlik ekibi geçişleri kapattı. İnsanların isimleri birer birer listeden siliniyor. Ben hâlâ duyduğum ayak seslerinin birine ait olmasını umuyorum.' },
  { id: 'crewLock', type: 'locker', x: 8, z: 8.3, rotation: 0, label: 'Koğuş dolabı' },
  { id: 'crewKit', type: 'item', x: 8.9, z: 4.2, resource: 'med', label: 'İlk yardım kiti' },
  { id: 'medCard', type: 'key', x: 7.85, z: 12.9, label: 'Tıbbi giriş kartı' },
  { id: 'shotgun', type: 'weapon', x: 8.15, z: 10.1, label: 'Pompalı tüfek' },
  { id: 'shells', type: 'ammo', x: 6.1, z: 10.2, resource: 'shotgun', amount: 12, label: '12 tüfek fişeği' },
  { id: 'securityPanel', type: 'terminal', x: 5.25, z: 12.42, label: 'Güvenlik lazerini devre dışı bırak' },
  { id: 'securityLock', type: 'locker', x: 5, z: 13.25, rotation: 0, label: 'Güvenlik dolabı' },
  { id: 'medical', type: 'terminal', x: -6.15, z: 12.85, label: 'Tıbbi araştırma terminali' },
  { id: 'medDoc', type: 'document', x: -3, z: 12.8, label: 'Numune raporu', title: 'Numune E-06 • 03:17', body: 'Kültür, istasyonun alarmına cevap veriyor. Deneklerin kalp ritimleri eşzamanlı. Bunu bir hastalık sandığımızda çok geçti.' },
  { id: 'medAir', type: 'air', x: -5.6, z: 10, label: 'Oksijen istasyonu' },
  { id: 'medKit', type: 'item', x: -3.5, z: 10, resource: 'med', label: 'İlk yardım kiti' },
  { id: 'medLock', type: 'locker', x: -2.2, z: 13.27, rotation: 0, label: 'Laboratuvar dolabı' },
  { id: 'experiment', type: 'terminal', x: -12.8, z: -2.8, label: 'ECHO deney kaydı' },
  { id: 'energy', type: 'weapon', x: -10.35, z: -2.36, label: 'İyon tüfeği' },
  { id: 'isolationDoc', type: 'document', x: -12.65, z: -0.35, label: 'Karantina bildirimi', title: 'ECHO • Yetkisiz yayın', body: 'ECHO bir sinyal alıcısı olarak tasarlandı. İlk temastan sonra sinyal bu odadan yayınlanmaya başladı. Yayın kayıtlarında tüm mürettebatın sesi var.' },
  { id: 'tunnelCan', type: 'item', x: -8.25, z: 17.45, resource: 'oxygen', label: 'Oksijen tüpü' },
  { id: 'tunnelLock', type: 'locker', x: -10.1, z: 16.9, rotation: Math.PI / 2, label: 'Bakım dolabı' },
  { id: 'cargoAir', type: 'air', x: -1.9, z: 21.3, label: 'Oksijen istasyonu' },
  { id: 'cargoKit', type: 'item', x: 3.25, z: 20, resource: 'med', label: 'İlk yardım kiti' },
  { id: 'cargoOxygen', type: 'item', x: 4.7, z: 23.7, resource: 'oxygen', label: 'Oksijen tüpü' },
  { id: 'cargoCell', type: 'item', x: -1, z: 23.5, resource: 'cell', label: 'Fener pili' },
  { id: 'cargoAmmo', type: 'ammo', x: -1.75, z: 22.9, resource: 'energy', amount: 40, label: '40 iyon hücresi' },
  { id: 'cargoShells', type: 'ammo', x: 3.7, z: 22.9, resource: 'shotgun', amount: 12, label: '12 tüfek fişeği' },
  { id: 'cargoLock', type: 'locker', x: 4.92, z: 21.72, rotation: -Math.PI / 2, label: 'Kargo dolabı' },
  { id: 'shuttleCall', type: 'terminal', x: 1.85, z: 23.8, label: 'Mekik hazırlık terminali' },
  { id: 'launch', type: 'terminal', x: 1.3, z: 28.3, label: 'Mekiği fırlat' },
];

export const missions = [
  { title: 'İstasyona Gir', hint: 'Giriş terminaline bağlan ve iç kapıyı aç.' },
  { title: 'Acil Gücü Geri Getir', hint: 'Mühendislikteki sigortayı bul, röleyi onar ve reaktörde jeneratörü çalıştır.' },
  { title: 'Kayıp Mürettebatı Bul', hint: 'Koğuştaki mürettebat kayıtlarını aç. Tıbbi giriş kartı güvenlik odasında.' },
  { title: 'Tıbbi Araştırmaya Eriş', hint: 'Tıbbi laboratuvarın terminalinden izolasyon izni al.' },
  { title: 'Deneyi Ortaya Çıkar', hint: 'Reaktörün kuzeyindeki izolasyon bölümünde ECHO kaydını aç.' },
  { title: 'Tahliye Mekiğini Etkinleştir', hint: 'Kargo hangarındaki terminalden mekiği fırlatmaya hazırla.' },
  { title: 'Son Karşılaşmadan Sağ Çık', hint: 'Hazırlık tamamlanana kadar hayatta kal, sonra mekiğe bin.' },
];

export const enemySpecs = {
  crawler: { name: 'Sürüngen', speed: 5.1, hp: 68, damage: 18, radius: .61, eye: .64, reach: 1.52, windup: .34, scale: 1, color: 0x525043 },
  heavy: { name: 'ECHO taşıyıcısı', speed: 3.55, hp: 280, damage: 33, radius: .84, eye: 1.47, reach: 1.94, windup: .62, scale: 1.25, color: 0x55454d },
  small: { name: 'Yavru', speed: 5.65, hp: 30, damage: 9, radius: .37, eye: .36, reach: 1.04, windup: .27, scale: .60, color: 0x595949 },
};
export const creatures = [
  { id: 'crew-hunter', kind: 'crawler', stage: 2, route: [[7, 7], [5, 6], [3, 6], [1, 8], [2, 11]] },
  { id: 'med-swarm-a', kind: 'small', pack: 'lab', stage: 3, route: [[-5, 12], [-3, 11], [-4, 10]] },
  { id: 'med-swarm-b', kind: 'small', pack: 'lab', stage: 3, route: [[-4, 10], [-5, 12], [-3, 12]] },
  { id: 'med-swarm-c', kind: 'small', pack: 'lab', stage: 3, route: [[-3, 12], [-3, 10], [-5, 12]] },
  { id: 'reactor-hunter', kind: 'crawler', stage: 4, route: [[-11, -1], [-11, 2], [-9, 4], [-12, 7]] },
  { id: 'tunnel-hunter', kind: 'crawler', stage: 4, route: [[-9, 16], [-7, 16], [-3, 16], [-10, 16]] },
  { id: 'cargo-heavy', kind: 'heavy', stage: 6, route: [[-1, 19], [1, 22], [-1, 24], [3, 23]] },
  { id: 'cargo-hunter', kind: 'crawler', stage: 6, delay: 12, route: [[5, 20], [3, 22], [0, 24]] },
  { id: 'cargo-swarm-a', kind: 'small', pack: 'cargo', stage: 6, delay: 23, route: [[4, 24], [3, 22], [2, 20]] },
  { id: 'cargo-swarm-b', kind: 'small', pack: 'cargo', stage: 6, delay: 23, route: [[5, 24], [3, 21], [-1, 23]] },
];

export const weaponSpecs = {
  pistol: { name: 'M-7 Tabanca', ammo: 9, damage: 35, range: 41, interval: .31, reload: 1.17, kick: .13, spread: .013 },
  shotgun: { name: 'K-12 Pompalı', ammo: 5, damage: 23, pellets: 6, range: 25, interval: .76, reload: 1.61, kick: .25, spread: .074 },
  energy: { name: 'I-3 İyon Tüfeği', ammo: 20, damage: 22, range: 54, interval: .13, reload: 1.38, kick: .064, spread: .012, auto: true },
  tool: { name: 'Bakım Anahtarı', ammo: 0, damage: 38, range: 2.15, interval: .54, reload: 0, kick: .22, spread: 0 },
};
