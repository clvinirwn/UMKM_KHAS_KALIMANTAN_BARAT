/* Interaksi situs UMKM Khas Kalbar. Data demo disimpan di localStorage browser,
   bukan server/database. Aman dipakai pada halaman yang tidak memiliki elemen terkait. */
const STORAGE_PRODUCTS = 'umkmKalbarProductsV1';
const STORAGE_MESSAGES = 'umkmKalbarMessagesV1';
const STORAGE_AUTH = 'umkmKalbarAdminDemo';
const produkAwal = [
 {id:'p1',nama:'Kerupuk Basah',kategori:'Makanan',harga:25000,stok:85,status:'Aktif',gambar:'kerupuk-basah.jpg',deskripsi:'Kerupuk basah khas Kalimantan Barat.'},
 {id:'p2',nama:'Keripik Pisang',kategori:'Camilan',harga:18000,stok:120,status:'Aktif',gambar:'keripik-pisang.jpg',deskripsi:'Keripik pisang renyah khas Kalimantan Barat dari UMKM lokal.'},
 {id:'p3',nama:'Sambal Terasi',kategori:'Bumbu',harga:30000,stok:64,status:'Aktif',gambar:'sambal-terasi.jpg',deskripsi:'Sambal terasi khas daerah.'},
 {id:'p4',nama:'Ikan Asin Premium',kategori:'Makanan',harga:40000,stok:6,status:'Stok menipis',gambar:'ikan-peda.jpg',deskripsi:'Ikan asin pilihan.'},
 {id:'p5',nama:'Kue Bingke',kategori:'Kue',harga:22000,stok:40,status:'Aktif',gambar:'kue-bingke.jpg',deskripsi:'Kue bingke khas Kalimantan Barat.'},
 {id:'p6',nama:'Dodol Kelapa',kategori:'Camilan',harga:20000,stok:0,status:'Stok habis',gambar:'dodol-kelapa.jpg',deskripsi:'Dodol kelapa khas lokal.'}
];
function bacaProduk(){try{const d=JSON.parse(localStorage.getItem(STORAGE_PRODUCTS));if(Array.isArray(d))return d;}catch(e){}return produkAwal.map(p=>({...p}));}
function simpanProduk(data){try{localStorage.setItem(STORAGE_PRODUCTS,JSON.stringify(data));return true;}catch(e){alert('Browser tidak mengizinkan penyimpanan lokal. Coba buka melalui browser biasa.');return false;}}
function buatId(){return 'p'+Date.now().toString(36)+Math.random().toString(36).slice(2,6);}
function statusProduk(p){if(Number(p.stok)<=0)return 'Stok habis';if(Number(p.stok)<=10)return 'Stok menipis';return p.status==='Stok habis'||p.status==='Stok menipis'?'Aktif':(p.status||'Aktif');}
function rupiah(n){return 'Rp '+Number(n||0).toLocaleString('id-ID');}
function aman(s){return String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));}
function pastikanData(){try{if(!localStorage.getItem(STORAGE_PRODUCTS))localStorage.setItem(STORAGE_PRODUCTS,JSON.stringify(produkAwal));}catch(e){}}

// Penghitung karakter form kontak
const kotakPesan=document.getElementById('pesan'), penghitung=document.getElementById('hitung-pesan');
if(kotakPesan&&penghitung){const batas=Number(kotakPesan.getAttribute('maxlength'))||300;function hitung(){const n=kotakPesan.value.length;penghitung.textContent=n+' / '+batas+' karakter'+(n>=batas?' (batas tercapai)':n>=Math.floor(batas*.9)?' (sisa '+(batas-n)+')':'');penghitung.classList.toggle('penuh',n>=batas);penghitung.classList.toggle('hampir',n>=Math.floor(batas*.9)&&n<batas);}kotakPesan.addEventListener('input',hitung);hitung();}

// Accordion FAQ
 document.querySelectorAll('.akordeon-tombol').forEach(t=>t.addEventListener('click',()=>{const panel=document.getElementById(t.getAttribute('aria-controls'));const buka=t.getAttribute('aria-expanded')==='true';t.setAttribute('aria-expanded',String(!buka));t.parentElement.classList.toggle('terbuka',!buka);if(panel)panel.hidden=buka;}));

// Form kontak: validasi dan simulasi pengiriman lokal (tidak mengirim ke server).
const formKontak=document.querySelector('form[action="#"]');
if(formKontak&&kotakPesan){formKontak.addEventListener('submit',e=>{e.preventDefault();if(!formKontak.reportValidity())return;const fd=new FormData(formKontak);const pesan={nama:fd.get('nama'),email:fd.get('email'),produk:fd.get('produk'),pesan:fd.get('pesan'),waktu:new Date().toLocaleString('id-ID')};try{const daftar=JSON.parse(localStorage.getItem(STORAGE_MESSAGES)||'[]');daftar.push(pesan);localStorage.setItem(STORAGE_MESSAGES,JSON.stringify(daftar));}catch(err){}let info=document.getElementById('hasil-kontak');if(!info){info=document.createElement('p');info.id='hasil-kontak';info.className='status tampil';info.setAttribute('role','status');formKontak.appendChild(info);}info.textContent='Pesan berhasil dicatat pada browser ini sebagai demo. Belum dikirim ke server/toko.';formKontak.reset();if(penghitung){penghitung.textContent='0 / 300 karakter';penghitung.classList.remove('hampir','penuh');}});}

// Login demo. Ini hanya simulasi frontend, bukan sistem keamanan produksi.
const formLogin=document.querySelector('.login-form form');
if(formLogin){formLogin.addEventListener('submit',e=>{e.preventDefault();if(!formLogin.reportValidity())return;const email=document.getElementById('email').value.trim().toLowerCase();const sandi=document.getElementById('sandi').value;let info=document.getElementById('login-info');if(!info){info=document.createElement('p');info.id='login-info';info.className='status tampil';info.setAttribute('role','alert');formLogin.appendChild(info);}if(email==='admin@umkmkalbar.test'&&sandi==='admin123'){try{sessionStorage.setItem(STORAGE_AUTH,'yes');}catch(err){}location.href='dashboard.html';}else{info.textContent='Akun demo tidak cocok. Gunakan admin@umkmkalbar.test dengan kata sandi admin123.';}});const hint=document.createElement('p');hint.className='sub';hint.textContent='Akun demo: admin@umkmkalbar.test · Kata sandi: admin123';formLogin.appendChild(hint);}

// Form tambah/edit produk, termasuk upload foto dan pratinjau.
const formProduk=document.querySelector('form[data-product-form]');
if(formProduk){
 pastikanData();
 const params=new URLSearchParams(location.search),editId=params.get('id'),data=bacaProduk();
 const produkEdit=editId?data.find(p=>p.id===editId):null,mode=formProduk.dataset.productForm;
 const inputGambar=formProduk.elements.gambar,previewGambar=document.getElementById('preview-gambar');
 let gambarTerpilih='';
 function tampilkanPreview(src){if(!previewGambar)return;previewGambar.src=src||'';previewGambar.hidden=!src;}
 if(mode==='edit'){
  if(produkEdit){['nama','kategori','status','harga','stok','deskripsi'].forEach(k=>{const el=formProduk.elements[k];if(el)el.value=produkEdit[k]??'';});gambarTerpilih=produkEdit.gambar||'';if(gambarTerpilih)tampilkanPreview(gambarTerpilih.startsWith('data:')?gambarTerpilih:'../images/'+gambarTerpilih);}
  else{const info=document.createElement('p');info.className='status tampil';info.textContent='Produk tidak ditemukan. Silakan pilih produk dari daftar.';formProduk.prepend(info);}
 }
 function kompresGambar(file){return new Promise((resolve,reject)=>{
  if(!file.type.match(/^image\/(jpeg|png|webp)$/)){reject(new Error('Format gambar harus JPG, PNG, atau WebP.'));return;}
  if(file.size>5*1024*1024){reject(new Error('Ukuran gambar maksimal 5 MB.'));return;}
  const reader=new FileReader();reader.onerror=()=>reject(new Error('Gambar gagal dibaca.'));
  reader.onload=()=>{const img=new Image();img.onerror=()=>reject(new Error('File gambar tidak valid.'));img.onload=()=>{
   const skala=Math.min(1,900/Math.max(img.width,img.height)),canvas=document.createElement('canvas');
   canvas.width=Math.round(img.width*skala);canvas.height=Math.round(img.height*skala);
   const ctx=canvas.getContext('2d');ctx.drawImage(img,0,0,canvas.width,canvas.height);
   resolve(canvas.toDataURL('image/jpeg',.76));
  };img.src=reader.result;};reader.readAsDataURL(file);
 });}
 inputGambar?.addEventListener('change',async()=>{const file=inputGambar.files?.[0];if(!file){return;}try{gambarTerpilih=await kompresGambar(file);tampilkanPreview(gambarTerpilih);}catch(err){alert(err.message);inputGambar.value='';}});
 formProduk.addEventListener('submit',async e=>{
  e.preventDefault();if(!formProduk.reportValidity())return;
  const fd=new FormData(formProduk),file=inputGambar?.files?.[0];
  if(file){try{gambarTerpilih=await kompresGambar(file);}catch(err){alert(err.message);return;}}
  const p={id:produkEdit?produkEdit.id:buatId(),nama:String(fd.get('nama')).trim(),kategori:fd.get('kategori'),status:fd.get('status'),harga:Number(fd.get('harga')),stok:Number(fd.get('stok')),deskripsi:String(fd.get('deskripsi')||'').trim(),gambar:gambarTerpilih||produkEdit?.gambar||'keripik-pisang.jpg'};
  if(!p.nama||!Number.isFinite(p.harga)||p.harga<0||!Number.isInteger(p.stok)||p.stok<0){alert('Periksa kembali nama, harga, dan stok produk.');return;}
  p.status=p.stok===0?'Stok habis':p.stok<=10?'Stok menipis':'Aktif';
  const semua=bacaProduk();if(produkEdit){const i=semua.findIndex(x=>x.id===produkEdit.id);if(i<0){alert('Produk tidak ditemukan.');return;}semua[i]=p;}else semua.push(p);
  if(simpanProduk(semua))location.href='produk.html?tersimpan=1';
 });
}

// Daftar produk admin dengan pencarian, filter, edit, hapus, dan penyimpanan lokal.
const tabelProduk=document.querySelector('table tbody');
if(tabelProduk&&document.querySelector('[data-hapus]')){pastikanData();const modal=document.getElementById('modal-hapus'),namaModal=document.getElementById('modal-nama'),btnYa=document.getElementById('modal-ya'),btnBatal=document.getElementById('modal-batal'),statusHapus=document.getElementById('status-hapus');let idHapus=null;
 const cari=document.querySelector('input[type="search"]'),filter=document.querySelector('select[aria-label="Filter status"]'),jumlahHasil=document.getElementById('jumlah-hasil');
 function gambarProduk(p){const g=p.gambar||'keripik-pisang.jpg';return g.startsWith('data:')?g:'../images/'+g;}
 function render(){const q=(cari?.value||'').trim().toLocaleLowerCase('id-ID');const f=filter?.value||'Semua status';const semua=bacaProduk();const hasil=semua.filter(p=>String(p.nama||'').toLocaleLowerCase('id-ID').includes(q)&&(f==='Semua status'||statusProduk(p)===f));tabelProduk.innerHTML='';hasil.forEach(p=>{const tr=document.createElement('tr');const st=statusProduk(p);const badge=st==='Aktif'?'aktif':st==='Stok menipis'?'menipis':'habis';tr.innerHTML=`<td><div class="prod"><img class="thumb" src="${aman(gambarProduk(p))}" alt=""><span class="nama">${aman(p.nama)}</span></div></td><td>${aman(p.kategori)}</td><td class="angka">${rupiah(p.harga)}</td><td class="angka">${Number(p.stok)}</td><td><span class="badge ${badge}">${st}</span></td><td><div class="aksi"><a class="btn sekunder kecil" href="edit-produk.html?id=${encodeURIComponent(p.id)}">Edit<span class="sr"> ${aman(p.nama)}</span></a><button class="btn bahaya kecil" type="button" data-hapus-id="${aman(p.id)}" data-hapus="${aman(p.nama)}" aria-label="Hapus ${aman(p.nama)}">Hapus</button></div></td>`;tabelProduk.appendChild(tr);});if(jumlahHasil){jumlahHasil.textContent=`Menampilkan ${hasil.length} dari ${semua.length} produk`; }if(!tabelProduk.children.length){const tr=document.createElement('tr');tr.innerHTML='<td colspan="6">Tidak ada produk yang cocok.</td>';tabelProduk.appendChild(tr);}}
 render();cari?.addEventListener('input',render);filter?.addEventListener('change',render);
 document.addEventListener('click',e=>{const b=e.target.closest('[data-hapus-id]');if(!b)return;idHapus=b.dataset.hapusId;namaModal.textContent=b.dataset.hapus;if(modal?.showModal)modal.showModal();else if(confirm('Hapus '+b.dataset.hapus+'?'))hapus();});
 function tutup(){if(modal?.close)modal.close();else modal?.removeAttribute('open');}
 function hapus(){const semua=bacaProduk().filter(p=>p.id!==idHapus);if(simpanProduk(semua)){tutup();render();if(statusHapus){statusHapus.textContent=(namaModal.textContent||'Produk')+' dihapus dari daftar.';statusHapus.classList.add('tampil');statusHapus.focus();}}idHapus=null;}
 btnBatal?.addEventListener('click',tutup);btnYa?.addEventListener('click',hapus);modal?.addEventListener('click',e=>{if(e.target===modal)tutup();});
 const p=new URLSearchParams(location.search);if(p.has('tersimpan')&&statusHapus){statusHapus.textContent='Data produk berhasil disimpan pada browser ini.';statusHapus.classList.add('tampil');}
}


// Mode gelap/terang: preferensi disimpan pada browser yang sama.
(function temaTampilan(){
 const kunci='umkmKalbarThemeV1';
 let tema='terang';
 try{tema=localStorage.getItem(kunci)||'terang';}catch(e){}
 document.documentElement.dataset.theme=tema;
 const tombol=document.createElement('button');
 tombol.type='button';tombol.className='theme-toggle';tombol.setAttribute('aria-pressed',String(tema==='gelap'));
 function perbarui(){const gelap=document.documentElement.dataset.theme==='gelap';tombol.textContent=gelap?'☀️ Mode terang':'🌙 Mode gelap';tombol.setAttribute('aria-pressed',String(gelap));tombol.setAttribute('aria-label',gelap?'Aktifkan mode terang':'Aktifkan mode gelap');}
 tombol.addEventListener('click',()=>{const berikut=document.documentElement.dataset.theme==='gelap'?'terang':'gelap';document.documentElement.dataset.theme=berikut;try{localStorage.setItem(kunci,berikut);}catch(e){}perbarui();});
 document.body.appendChild(tombol);perbarui();
})();

document.querySelectorAll('[data-demo-logout]').forEach(a=>a.addEventListener('click',()=>{try{sessionStorage.removeItem(STORAGE_AUTH);}catch(e){}}));

// Katalog publik: mengambil data JSON, lalu menerapkan search, filter kategori, dan sort harga.
(async function katalogDinamis(){
 const wadah=document.getElementById('daftar-produk');
 if(!wadah)return;
 const inputCari=document.getElementById('cari-produk');
 const inputKategori=document.getElementById('filter-kategori');
 const inputUrut=document.getElementById('urut-harga');
 const infoJumlah=document.getElementById('jumlah-produk');
 const pesan=document.getElementById('pesan-katalog');
 let semuaProduk=[];
 const formatHarga=nilai=>'Rp '+Number(nilai||0).toLocaleString('id-ID');
 function render(){
  const kata=(inputCari?.value||'').trim().toLocaleLowerCase('id-ID');
  const kategori=inputKategori?.value||'semua';
  const urutan=inputUrut?.value||'default';
  let hasil=semuaProduk.filter(p=>{
   const cocokNama=String(p.nama||'').toLocaleLowerCase('id-ID').includes(kata);
   const cocokKategori=kategori==='semua'||p.kategori===kategori;
   return cocokNama&&cocokKategori;
  });
  if(urutan==='termurah')hasil.sort((a,b)=>Number(a.harga)-Number(b.harga));
  if(urutan==='termahal')hasil.sort((a,b)=>Number(b.harga)-Number(a.harga));
  infoJumlah.textContent=`Menampilkan ${hasil.length} dari ${semuaProduk.length} produk`;
  wadah.replaceChildren();
  if(!hasil.length){
   const kosong=document.createElement('p');kosong.className='kosong-katalog';kosong.textContent='Produk tidak ditemukan. Coba kata kunci atau kategori lain.';wadah.appendChild(kosong);return;
  }
  hasil.forEach(p=>{
   const kartu=document.createElement('article');kartu.className='kartu';
   const gambar=document.createElement('img');gambar.className='gambar';gambar.src=p.gambar;gambar.alt=p.nama;gambar.loading='lazy';
   const judul=document.createElement('h3');judul.textContent=p.nama;
   const kategoriProduk=document.createElement('p');kategoriProduk.className='kategori-produk';kategoriProduk.textContent=p.kategori;
   const harga=document.createElement('p');harga.className='harga';harga.textContent=formatHarga(p.harga);
   const stok=document.createElement('p');stok.className='stok-produk';stok.textContent=Number(p.stok)>0?'Tersedia':'Stok habis';
   const tautan=document.createElement('a');tautan.className='btn btn-garis';tautan.href=`detail-produk.html?id=${encodeURIComponent(p.id)}`;tautan.textContent='Lihat detail';
   kartu.append(gambar,judul,kategoriProduk,harga,stok,tautan);wadah.appendChild(kartu);
  });
 }
 try{
  const respons=await fetch('assets/data/produk.json');
  if(!respons.ok)throw new Error(`HTTP ${respons.status}`);
  const data=await respons.json();
  if(!Array.isArray(data))throw new Error('Format data produk tidak valid.');
  semuaProduk=data;
  const kategoriUnik=[...new Set(semuaProduk.map(p=>p.kategori).filter(Boolean))].sort((a,b)=>a.localeCompare(b,'id'));
  kategoriUnik.forEach(k=>{const opsi=document.createElement('option');opsi.value=k;opsi.textContent=k;inputKategori.appendChild(opsi);});
  inputCari.addEventListener('input',render);
  inputKategori.addEventListener('change',render);
  inputUrut.addEventListener('change',render);
  render();
 }catch(error){
  console.error('Gagal memuat katalog produk:',error);
  infoJumlah.textContent='Katalog belum dapat dimuat';
  pesan.hidden=false;pesan.textContent='Data produk gagal dimuat. Jalankan proyek melalui Live Server atau server lokal, lalu coba muat ulang halaman.';
 }
 wadah.setAttribute('aria-busy','false');
})();
