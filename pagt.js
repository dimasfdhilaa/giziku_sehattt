/* GiziKu Campus — Form PAGT otomatis + unduh Word.
   Menyisipkan menu & halaman sendiri; tidak mengubah kode index.html. */
(function(){
'use strict';
if(document.getElementById('page-pagt'))return;
const g=i=>document.getElementById('pg_'+i),v=i=>g(i).value,n=i=>parseFloat(v(i))||0,fx=(x,d=1)=>Number(x).toFixed(d).replace('.',',');
const LAB=[['Hb',12.5,18,'g/dL'],['Leukosit',4,11,'10³/µL'],['Eritrosit',4.6,6.2,'10⁶/µL'],['SGOT',0,37,'U/L'],['SGPT',0,42,'U/L'],['Ureum',15,45,'mg/dL'],['Kreatinin',.6,1.3,'mg/dL'],['Natrium',135,145,'mEq/L'],['Kalium',3.5,5,'mEq/L'],['Klorida',95,105,'mEq/L'],['GDS',70,200,'mg/dL'],['HbA1c',0,6.5,'%']];
const GOL=[['Makanan pokok',175,4,0,40],['Lauk hewani',75,7,5,0],['Lauk nabati',75,5,3,7],['Sayur',25,1,0,5],['Buah',50,0,0,12],['Minyak',50,0,5,0],['Susu',125,7,6,10],['Gula',50,0,0,12]];
const MON=[['Biokimia (BD)','Nilai lab terkait','Cek laboratorium','Nilai lab membaik'],['Riwayat makan (FH)','Asupan energi dan zat gizi, toleransi makan','Observasi sisa makanan, recall','Asupan 90–110% kebutuhan'],['Riwayat klien (CH)','Kepatuhan diet dan edukasi','Wawancara','Pasien mampu menerapkan anjuran diet'],['Antropometri (AD)','Berat badan','Penimbangan berkala','BB stabil/naik'],['Fisik fokus gizi (PD)','Keluhan, tanda klinis','Wawancara dan observasi','Keluhan berkurang']];
const ia=p=>p<80?'Rendah':p<=110?'Cukup':'Lebih',it=(h,a,b)=>h===''?'':h<a?'Rendah':h>b?'Tinggi':'Normal';
const F=(id,l,t='text')=>`<div class="field"><label>${l}</label><input id="pg_${id}" type="${t}" step="any"></div>`;
const TA=(id,l,val='')=>`<div class="field"><label>${l}</label><textarea id="pg_${id}">${val}</textarea></div>`;
const SEL=(id,l,o)=>`<div class="field"><label>${l}</label><select id="pg_${id}">${o.map(x=>`<option value="${x[0]}"${x[2]?' selected':''}>${x[1]}</option>`).join('')}</select></div>`;
let C={};

const sec=document.createElement('section');sec.className='page';sec.id='page-pagt';
sec.innerHTML=`<div class="eyebrow">Laboratorium praktik</div><h1 class="h1">Form PAGT otomatis → Word</h1>
<p class="sub">Isi data pasien, biarkan perhitungan antropometri, kebutuhan, asupan, dan standar makanan dihitung otomatis, lalu unduh hasilnya sebagai file Word.</p>
<div class="notice">Data pada halaman ini hanya diproses di browser dan tidak dikirim ke server. Untuk latihan, gunakan inisial atau kode anonim; isi nama dan No RM hanya bila diwajibkan format tugas dan diizinkan institusi. Diagnosis dan intervensi adalah draf akademik yang perlu divalidasi dosen/pembimbing.</div>
<div class="card"><h3>Data umum</h3><div class="row3">${F('nama','Nama / inisial')}${F('rm','No RM / kode kasus')}${SEL('jk','Jenis kelamin',[['L','Laki-laki',1],['P','Perempuan']])}${F('lahir','Tanggal lahir','date')}${F('umur','Umur (tahun)','number')}${F('kerja','Pekerjaan')}</div>${F('dx','Diagnosis medis')}</div>
<div class="card" style="margin-top:16px"><h3>Tahap I — Asesmen: antropometri & kebutuhan</h3><p>Isi BB dan TB langsung, atau LILA dan tinggi lutut untuk estimasi.</p>
<div class="row3">${F('bb','BB (kg)','number')}${F('tb','TB (cm)','number')}${F('bb0','BB sebelumnya (kg)','number')}${F('lila','LILA (cm)','number')}${F('lutut','Tinggi lutut (cm)','number')}${F('eman','Energi manual (opsional, kkal)','number')}</div>
<div class="row3">${SEL('akt','Aktivitas',[['0.1','Istirahat +10%'],['0.2','Ringan +20%',1],['0.3','Sedang +30%'],['0.4','Berat +40%']])}${SEL('stres','Stres metabolik',[['0','0%'],['0.1','+10%',1],['0.2','+20%'],['0.3','+30%']])}<div></div>${F('pp','Protein (%)','number').replace('type="number"','type="number" value="15"')}${F('pl','Lemak (%)','number').replace('type="number"','type="number" value="25"')}${F('pk','KH (%)','number').replace('type="number"','type="number" value="60"')}</div>
<div class="result" id="pg_hasil">Isi data antropometri…</div>
<div class="divider"></div><h3>Recall asupan (rata-rata)</h3><div class="row3">${F('re','Energi (kkal)','number')}${F('rp','Protein (g)','number')}${F('rl','Lemak (g)','number')}${F('rk','KH (g)','number')}</div><div class="result" id="pg_hrecall">Isi data recall…</div>
<div class="divider"></div><h3>Laboratorium</h3><p>Nilai rujukan dapat diubah sesuai laboratorium yang dipakai.</p><div class="tablewrap"><table id="pg_lab"><tr><th>Parameter</th><th>Hasil</th><th>Min</th><th>Maks</th><th>Satuan</th><th>Ket.</th></tr></table></div><div class="btnrow"><button class="btn light small" data-act="lab">+ Baris lab</button></div>
<div class="divider"></div>${TA('r_makan','Riwayat makan')}${TA('r_klien','Riwayat klien')}${TA('fisik','Fisik fokus gizi')}${TA('k_lab','Kesimpulan lab')}${TA('k_makan','Kesimpulan riwayat makan')}${TA('k_antro','Kesimpulan antropometri')}</div>
<div class="card" style="margin-top:16px"><h3>Tahap II — Diagnosis gizi (PES)</h3><datalist id="pg_kode"><option value="NI-2.1 Asupan oral tidak adekuat"><option value="NI-1.2 Asupan energi tidak adekuat"><option value="NC-3.2 Penurunan BB yang tidak diharapkan"><option value="NC-2.2 Perubahan nilai laboratorium terkait gizi"><option value="NC-1.4 Gangguan fungsi gastrointestinal"><option value="NB-1.1 Kurangnya pengetahuan terkait makanan dan gizi"></datalist>
<div class="btnrow"><button class="btn light small" data-act="saran">Buat saran otomatis dari data</button></div>
${[1,2,3].map(i=>`<div class="divider"></div><b>Diagnosis ${i}</b><div class="field"><label>Problem</label><input id="pg_P${i}" list="pg_kode"></div>${TA('E'+i,'Etiology (berkaitan dengan)')}${TA('S'+i,'Sign/Symptom (dibuktikan dengan)')}`).join('')}</div>
<div class="card" style="margin-top:16px"><h3>Tahap III — Intervensi gizi</h3>
${[1,2,3].map(i=>`<b>Intervensi diagnosis ${i}</b><div class="row3">${TA('T'+i,'Tujuan')}${TA('G'+i,'Strategi')}${TA('M'+i,'Monev')}</div>`).join('')}
${TA('tujuan','Tujuan diet','Memenuhi kebutuhan energi dan zat gizi secara bertahap, membantu mengontrol glukosa darah, mempertahankan/memperbaiki berat badan, dan mendukung penyembuhan.')}
<div class="row3">${F('bentuk','Bentuk makanan').replace('<input','<input value="Lunak"')}${F('jenis','Jenis diet').replace('<input','<input value="Diet DM"')}${F('rute','Rute').replace('<input','<input value="Oral"')}</div>
${F('frek','Frekuensi').replace('<input','<input value="3x makan utama, 2x selingan"')}${F('jadwal','Jadwal').replace('<input','<input value="07.00 | 09.30 selingan | 11.00 | 14.00 selingan | 17.00"')}
${TA('boleh','Makanan dianjurkan','Nasi/oatmeal/roti gandum, ikan, ayam tanpa kulit, telur, tahu, tempe, sayuran, buah segar porsi terkontrol.')}${TA('batas','Makanan dibatasi','Gula dan minuman manis, gorengan, makanan berlemak/bersantan kental, makanan asin/tinggi garam.')}
${TA('edu','Edukasi / konseling gizi','Tujuan: memahami pengaturan diet DM; Materi: prinsip 3J, makanan dianjurkan dan dibatasi; Metode: ceramah singkat dan tanya jawab; Sasaran: pasien dan keluarga; Tempat/waktu: ruang rawat, 15–30 menit; Media: leaflet')}
<div class="divider"></div><h3>Standar makanan</h3><p>Isi jumlah penukar; total dan persen kebutuhan dihitung otomatis.</p><div class="tablewrap"><table id="pg_std"></table></div></div>
<div class="card" style="margin-top:16px"><h3>Tahap IV — Monitoring & evaluasi</h3><div class="tablewrap"><table id="pg_monev"></table></div>
<div class="btnrow"><button class="btn" data-act="unduh">⬇ Unduh Word (.docx)</button></div></div>`;

const nb=document.createElement('button');nb.className='navbtn';nb.dataset.page='pagt';nb.innerHTML='<span class="ico">☰</span>Form PAGT → Word';
nb.onclick=()=>{go('pagt');document.getElementById('breadcrumb').textContent='Laboratorium praktik / Form PAGT'};
(document.querySelector('.navbtn[data-page="ncp"]')||document.querySelector('.navgroup')).after(nb);
(document.querySelector('.footer')||document.querySelector('.content')).before(sec);

g('std').innerHTML='<tr><th>Golongan</th><th>Σ penukar</th><th>Energi</th><th>Protein</th><th>Lemak</th><th>KH</th></tr>'+GOL.map(x=>`<tr><td>${x[0]}</td><td><input type="number" step="any"></td><td></td><td></td><td></td><td></td></tr>`).join('')+'<tr><td><b>Jumlah</b></td><td></td><td></td><td></td><td></td><td></td></tr><tr><td><b>% kebutuhan</b></td><td></td><td></td><td></td><td></td><td></td></tr>';
g('monev').innerHTML='<tr><th>Parameter</th><th>Evaluasi</th><th>Pelaksanaan</th><th>Target</th></tr>'+MON.map((r,i)=>'<tr>'+r.map((c,j)=>j?`<td><input id="pg_mv${i}_${j}" value="${c}"></td>`:`<td>${c}</td>`).join('')+'</tr>').join('');

function addLab(r){r=r||['','','','',''];const t=g('lab').insertRow();t.innerHTML=`<td><input value="${r[0]}"></td><td><input type="number" step="any"></td><td><input type="number" step="any" value="${r[1]??''}"></td><td><input type="number" step="any" value="${r[2]??''}"></td><td><input value="${r[3]??''}"></td><td></td>`}
function labRows(){return [...g('lab').rows].slice(1).map(r=>{const i=[...r.querySelectorAll('input')].map(x=>x.value),h=i[1]===''?'':+i[1];return{nama:i[0],h,a:+i[2],b:+i[3],sat:i[4],ket:it(h,+i[2],+i[3])}}).filter(x=>x.nama&&x.h!=='')}
function labUp(){[...g('lab').rows].slice(1).forEach(r=>{const i=r.querySelectorAll('input');r.cells[5].textContent=i[1].value===''?'':it(+i[1].value,+i[2].value,+i[3].value)})}
LAB.forEach(addLab);

function calc(){const jk=v('jk');let u=n('umur');
if(v('lahir')){const d=new Date(v('lahir')),t=new Date();u=t.getFullYear()-d.getFullYear()-((t.getMonth()<d.getMonth()||(t.getMonth()==d.getMonth()&&t.getDate()<d.getDate()))?1:0);g('umur').value=u}
let TB=n('tb'),BB=n('bb'),la=n('lila'),lu=n('lutut'),est='';
if(!TB&&lu){TB=jk=='L'?64.19-.04*u+2.02*lu:84.88-.24*u+1.83*lu;est+=' (TB estimasi)'}
if(!BB&&la&&TB){BB=jk=='L'?-93.2+3.29*la+.43*TB:1.01*lu+2.81*la-66.04;est+=' (BB estimasi)'}
const IMT=BB&&TB?BB/(TB/100)**2:0,st=IMT<18.5?'Kurang':IMT<25?'Normal':IMT<30?'Gizi lebih':'Obesitas';
const BBI=TB?((jk=='L'?TB<160:TB<150)?TB-100:.9*(TB-100)):0,pb=BBI?BB/BBI*100:0,b0=n('bb0'),dB=b0&&BB?(b0-BB)/b0*100:0;
const ku=u>=70?-.2:u>=60?-.1:u>=40?-.05:0,kb=!pb?0:pb<90?.2:pb<=110?0:pb<=120?-.1:-.2,bas=(jk=='L'?30:25)*BBI;
let E=bas*(1+ku+(+v('akt'))+(+v('stres'))+kb);if(n('eman'))E=n('eman');
const m={p:E*n('pp')/400,l:E*n('pl')/900,k:E*n('pk')/400};C={u,TB,BB,IMT,st,BBI,pb,b0,dB,E,m,bas,ku,kb};
g('hasil').textContent=BBI?`TB ${fx(TB)} cm, BB ${fx(BB)} kg${est}\nIMT ${fx(IMT,2)} (${st}) | BBI ${fx(BBI)} kg | %BBI ${fx(pb,1)}%`+(b0?` | Penurunan BB ${fx(dB)}%`:'')+`\nKebutuhan: ${fx(E,0)} kkal | Protein ${fx(m.p,0)} g | Lemak ${fx(m.l,0)} g | KH ${fx(m.k,0)} g`:'Isi data antropometri…';
g('hasil').style.whiteSpace='pre-line';g('hrecall').style.whiteSpace='pre-line';
const R=[['Energi',n('re'),E],['Protein',n('rp'),m.p],['Lemak',n('rl'),m.l],['KH',n('rk'),m.k]];
C.rec=R.map(([a,b,c])=>[a,fx(c,0),fx(b),c?fx(b/c*100,1)+'%':'-',c?ia(b/c*100):'-']);
g('hrecall').textContent=E&&(n('re')||n('rp'))?C.rec.map(r=>`${r[0]}: asupan ${r[2]} / kebutuhan ${r[1]} = ${r[3]} (${r[4]})`).join('\n'):'Isi data recall…';
stdUp()}
function stdUp(){const T=[0,0,0,0],rs=g('std').rows;
[...rs].slice(1,9).forEach((r,i)=>{const x=+r.querySelector('input').value||0,q=GOL[i];[q[1],q[2],q[3],q[4]].forEach((y,j)=>{r.cells[2+j].textContent=fx(y*x);T[j]+=y*x})});
const N=[C.E||0,C.m?C.m.p:0,C.m?C.m.l:0,C.m?C.m.k:0];C.std=T;C.stdp=T.map((t,j)=>N[j]?fx(t/N[j]*100,1)+'%':'-');
T.forEach((t,j)=>{rs[9].cells[2+j].textContent=fx(t);rs[10].cells[2+j].textContent=C.stdp[j]})}

function saran(){calc();const s=[],ab=labRows().filter(x=>x.ket&&x.ket!='Normal');
if(n('re')&&C.E&&n('re')/C.E<.8)s.push(['NI-2.1 Asupan oral tidak adekuat','asupan makanan yang kurang (isi penyebabnya)',`asupan energi ${fx(n('re')/C.E*100,0)}% dari kebutuhan (${fx(n('re'),0)} dari ${fx(C.E,0)} kkal)`]);
if(C.dB>0)s.push(['NC-3.2 Penurunan BB yang tidak diharapkan','(isi penyebabnya)',`penurunan BB ${fx(C.dB)}% (${fx(C.b0)} → ${fx(C.BB)} kg)`]);
if(ab.length)s.push(['NC-2.2 Perubahan nilai laboratorium terkait gizi','(isi penyebabnya)',ab.map(x=>`${x.nama} ${x.h} ${x.sat} (${x.ket.toLowerCase()})`).join(', ')]);
s.slice(0,3).forEach((x,i)=>{g('P'+(i+1)).value=x[0];g('E'+(i+1)).value='Berkaitan dengan '+x[1];g('S'+(i+1)).value='Dibuktikan dengan '+x[2]});
if(C.BB)g('k_antro').value=`Status gizi berdasarkan IMT ${fx(C.IMT,2)} kg/m² termasuk kategori ${C.st.toLowerCase()}.`+(C.b0?` Terdapat penurunan BB ${fx(C.dB)}%.`:'');
if(ab.length)g('k_lab').value='Hasil lab menunjukkan: '+ab.map(x=>`${x.nama} ${x.ket.toLowerCase()}`).join(', ')+'.';
if(n('re')&&C.E)g('k_makan').value=`Asupan energi ${fx(n('re')/C.E*100,0)}% dari kebutuhan (${ia(n('re')/C.E*100).toLowerCase()}).`;
toast(s.length?'Saran dibuat — periksa dan lengkapi etiologinya':'Belum ada data yang cukup untuk saran')}

const loadDocx=()=>window.docx?Promise.resolve():new Promise((ok,no)=>{const s=document.createElement('script');s.src='https://cdn.jsdelivr.net/npm/docx@8.5.0/build/index.umd.js';s.onload=ok;s.onerror=()=>no(new Error('Gagal memuat pustaka Word, periksa koneksi'));document.head.appendChild(s)});
function build(){const D=window.docx,W=D.WidthType;
const run=(t,b)=>String(t==null?'':t).split('\n').map((s,i)=>new D.TextRun({text:s,bold:b,break:i?1:0}));
const p=(t,b)=>new D.Paragraph({children:run(t,b),spacing:{after:80}}),h=t=>new D.Paragraph({children:[new D.TextRun({text:t,bold:true,size:26})],spacing:{before:240,after:100}});
const T=(hd,rows)=>new D.Table({width:{size:100,type:W.PERCENTAGE},rows:[hd,...rows].map((r,i)=>new D.TableRow({children:r.map(c=>new D.TableCell({children:[p(c,i==0)]}))}))});
const info=a=>new D.Table({width:{size:100,type:W.PERCENTAGE},rows:a.map(r=>new D.TableRow({children:[new D.TableCell({children:[p(r[0],true)]}),new D.TableCell({children:[p(r[1])]})]}))});
const pes=[1,2,3].filter(i=>v('P'+i));
const ch=[new D.Paragraph({alignment:D.AlignmentType.CENTER,children:[new D.TextRun({text:'ASUHAN GIZI PASIEN BERDASARKAN PAGT',bold:true,size:30})]}),h('DATA UMUM'),
info([['Nama',v('nama')],['No RM',v('rm')],['Jenis kelamin',v('jk')=='L'?'Laki-laki':'Perempuan'],['Tanggal lahir/umur',`${v('lahir')} / ${C.u} tahun`],['Pekerjaan',v('kerja')],['Diagnosis medis',v('dx')]]),
h('TAHAP I. ASESMEN GIZI'),p('Data laboratorium',true),T(['Parameter','Hasil','Nilai normal','Keterangan'],labRows().map(x=>[x.nama,x.h+' '+x.sat,`${x.a}–${x.b}`,x.ket])),p('Kesimpulan: '+v('k_lab')),
p('Riwayat makan / zat gizi',true),p(v('r_makan')),T(['Zat gizi','Kebutuhan','Asupan','Persen','Interpretasi'],C.rec),p('Kesimpulan: '+v('k_makan')),
p('Riwayat klien',true),p(v('r_klien')),p('Antropometri',true),p(`TB ${fx(C.TB)} cm; BB ${fx(C.BB)} kg; IMT ${fx(C.IMT,2)} kg/m²; BBI ${fx(C.BBI)} kg; %BBI ${fx(C.pb,1)}%`+(C.b0?`; penurunan BB ${fx(C.dB)}%`:'')),p('Kesimpulan: '+v('k_antro')),
p('Fisik fokus gizi',true),p(v('fisik')),h('TAHAP II. DIAGNOSIS GIZI'),T(['Problem (P)','Etiology (E)','Sign/Symptom (S)'],pes.map(i=>[v('P'+i),v('E'+i),v('S'+i)])),
h('TAHAP III. INTERVENSI GIZI'),T(['Diagnosis','Tujuan','Strategi','Monev'],pes.map(i=>[v('P'+i),v('T'+i),v('G'+i),v('M'+i)])),
p('Tujuan diet',true),p(v('tujuan')),p('Preskripsi diet',true),
p(`a. Kebutuhan energi ${fx(C.E,0)} kkal/hari (BBI ${fx(C.BBI)} kg × ${v('jk')=='L'?30:25} kkal = ${fx(C.bas,0)}; koreksi usia ${fx(C.ku*100,0)}%, aktivitas +${fx(v('akt')*100,0)}%, stres +${fx(v('stres')*100,0)}%, koreksi BB ${fx(C.kb*100,0)}%). Protein ${fx(C.m.p,0)} g (${v('pp')}%), lemak ${fx(C.m.l,0)} g (${v('pl')}%), KH ${fx(C.m.k,0)} g (${v('pk')}%).`),
p(`b. Bentuk makanan: ${v('bentuk')}; jenis diet: ${v('jenis')}`),p('c. Frekuensi: '+v('frek')),p('d. Jadwal: '+v('jadwal')),p('e. Rute: '+v('rute')),p('f. Dianjurkan: '+v('boleh')),p('g. Dibatasi: '+v('batas')),
p('Edukasi/konseling gizi',true),p(v('edu')),p('Standar makanan',true),
T(['Golongan','Σ penukar','Energi','Protein','Lemak','KH'],[...g('std').rows].slice(1,9).map(r=>[r.cells[0].textContent,r.querySelector('input').value||0,...[2,3,4,5].map(j=>r.cells[j].textContent)]).concat([['Jumlah','',...C.std.map(x=>fx(x))],['% kebutuhan','',...C.stdp]])),
h('TAHAP IV. MONITORING DAN EVALUASI GIZI'),T(['Parameter','Evaluasi','Pelaksanaan','Target'],MON.map((r,i)=>[r[0],v(`mv${i}_1`),v(`mv${i}_2`),v(`mv${i}_3`)]))];
D.Packer.toBlob(new D.Document({sections:[{children:ch}]})).then(b=>{const a=document.createElement('a');a.href=URL.createObjectURL(b);a.download=`PAGT_${(v('nama')||'pasien').replace(/[^\w-]+/g,'_')}.docx`;a.click();setTimeout(()=>URL.revokeObjectURL(a.href),1000)})}
function unduh(){calc();toast('Menyiapkan file Word…');loadDocx().then(build).catch(e=>toast(e.message))}

sec.addEventListener('click',e=>{const b=e.target.closest('[data-act]');if(!b)return;const a=b.dataset.act;if(a==='lab')addLab();else if(a==='saran')saran();else if(a==='unduh')unduh()});
sec.addEventListener('input',e=>{if(e.target.closest('#pg_lab'))labUp();calc()});
calc();
})();
