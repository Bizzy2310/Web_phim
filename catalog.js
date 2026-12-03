'use strict';
const catalogDescriptions={single:'Khám phá những bộ phim điện ảnh đặc sắc từ khắp thế giới.',series:'Theo dõi những bộ phim dài tập hấp dẫn và cập nhật mới nhất.',0:'Những cuộc rượt đuổi, đối đầu và phiêu lưu nghẹt thở trên màn ảnh.',1:'Khám phá những thế giới vượt xa giới hạn của trí tưởng tượng.',2:'Những câu chuyện tình yêu chạm đến trái tim.',3:'Những câu chuyện sâu sắc về cảm xúc và tâm lý con người.',5:'Những bộ phim được đánh giá cao và yêu thích trên IMDb.'};
const catalogIcon=name=>pic('assets/catalog-'+name+'.svg','','catalog-icon');
const catalogNormalize=s=>String(s||'').normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[đĐ]/g,'d').toLowerCase();
function catalogMovies(){const seriesTitles=new Set([primary.title,...HOME.sections[1].movies.map(m=>m.title)]);return allMovies().map(m=>({...m,type:seriesTitles.has(m.title)?'series':'single',year:(m.meta||'').match(/\b(19|20)\d{2}\b/)?.[0]||'',audio:/T\.Minh/.test(m.badge+' '+m.meta)?'Thuyết minh':/L\.Tiếng|Tiếng Việt/.test(m.badge+' '+m.meta)?'Lồng tiếng':'Vietsub'}))}
function catalogSelection(params){
 const all=catalogMovies(),type=params.get('type'),cat=params.get('category');
 let title='Khám phá phim',description='Tìm bộ phim phù hợp cho mỗi tối.',list=all;
 if(type==='single'){title='Phim Lẻ';description=catalogDescriptions.single;list=all.filter(m=>m.type==='single')}
 if(type==='series'||cat==='4'){title='Phim Bộ';description=catalogDescriptions.series;list=all.filter(m=>m.type==='series')}
 if(cat!==null&&cat!=='4'){
  title=cat==='5'?'Top IMDb':'Phim '+(categoryNames[+cat]||'');description=catalogDescriptions[cat]||description;
  if(cat==='0'){list=CATALOG_ACTION.map(m=>{const existing=all.find(x=>x.title===m.title);return existing?{...existing,...m}:null}).filter(Boolean)}
  else{const sectionIndex={1:2,2:4,3:5,5:0}[cat];list=(HOME.sections[sectionIndex]?.movies||[]).map(m=>all.find(x=>x.title===m.title)).filter(Boolean)}
 }
 if(type)list=list.filter(m=>m.type===type);
 const q=params.get('q');if(q){title='Kết quả tìm kiếm';description='Kết quả cho “'+q+'”';list=list.filter(m=>catalogNormalize(m.title+' '+m.english).includes(catalogNormalize(q)))}
 const genre=params.get('genre'),year=params.get('year'),audio=params.get('audio'),sort=params.get('sort');
 if(genre)list=list.filter(m=>catalogNormalize(m.meta).includes(catalogNormalize(genre)));
 if(year)list=list.filter(m=>year==='Trước 2010'?+m.year<2010&&m.year:+m.year===+year);
 if(audio)list=list.filter(m=>m.audio===audio);
 if(sort==='az')list.sort((a,b)=>a.title.localeCompare(b.title,'vi'));
 if(sort==='year')list.sort((a,b)=>(+b.year||0)-(+a.year||0));
 return {title,description,list};
}
function catalogLink(params,page){const p=new URLSearchParams(params);p.set('page',page);return '#search?'+p}
function catalogBanner(){return `<aside class="catalog-banner" aria-label="Quảng cáo tài trợ">${pic(asset('2731-136110','imgNhQungCaoFillReplaceImageDThaynh'),'Black Fire-Day — Giảm toàn bộ sản phẩm')}</aside>`}
function catalogPage(params,categoryIndex=false){
 document.body.className='listing catalog';const {title,description,list}=catalogSelection(params);const totalPages=Math.max(1,Math.ceil(list.length/24)),page=Math.max(1,Math.min(totalPages,parseInt(params.get('page'))||1)),start=(page-1)*24,items=list.slice(start,start+24);
 const movieCards=items.map((m,i)=>card({...m,meta:m.meta.replace(/^(P\.Đề|T\.Minh|L\.Tiếng|Tiếng Việt|Song ngữ)\s*·\s*/,''),badge:/^\d+$/.test(m.badge)?'':m.badge},start+i,true).replace('class="movie-card"','class="movie-card'+(start+i>=9?' two-digit':'')+'"'));
 return `<section class="catalog-page content-width"><div class="catalog-heading"><div><h1>${categoryIndex?'Thể Loại Phim':esc(title)}</h1><p>${esc(description)}</p></div><button class="catalog-filter-trigger" data-catalog-filter>${catalogIcon('imgListFilter')}Bộ lọc</button></div>${categoryIndex?`<nav class="catalog-category-links" aria-label="Chọn thể loại">${categoryNames.map((name,i)=>`<a href="#search?category=${i}">${name}</a>`).join('')}</nav>`:''}<div class="catalog-section-heading"><h2>${params.get('sort')==='az'?'Tên phim A–Z':params.get('sort')==='year'?'Mới phát hành':'Được xem nhiều'}</h2><span>${items.length} phim</span></div><div class="catalog-grid ranked">${movieCards.map((html,i)=>html+((i===4||i===14)&&i<items.length-1?catalogBanner():'')).join('')}</div>${!items.length?'<div class="catalog-empty"><h2>Chưa tìm thấy phim phù hợp</h2><p>Hãy thử thay đổi bộ lọc hoặc chọn một thể loại khác.</p><button data-catalog-reset>Đặt lại bộ lọc</button></div>':''}<nav class="catalog-pagination" aria-label="Trang danh sách phim">${page>1?`<a href="${catalogLink(params,page-1)}" aria-label="Trang trước">${catalogIcon('imgChevronLeft')}</a>`:`<button disabled aria-label="Trang trước">${catalogIcon('imgChevronLeft')}</button>`}${Array.from({length:totalPages},(_,i)=>`<a href="${catalogLink(params,i+1)}" ${page===i+1?'aria-current="page"':''}>${i+1}</a>`).join('')}${page<totalPages?`<a href="${catalogLink(params,page+1)}" aria-label="Trang sau">${catalogIcon('imgChevronRight')}</a>`:`<button disabled aria-label="Trang sau">${catalogIcon('imgChevronRight')}</button>`}</nav></section>`;
}
function openCatalogFilter(){
 const params=new URLSearchParams(location.hash.split('?')[1]||'');const groups=[['genre','Thể loại',['Hành động','Viễn tưởng','Tình cảm','Tâm lý','Hài','Kinh dị','Phiêu lưu','Hình sự','Hoạt hình','Cổ trang','Võ hiệp','Bí ẩn','Chiến tranh','Gia đình','Khoa học','Thể thao','Chính kịch','Giật gân']],['type','Loại phim',[['single','Phim lẻ'],['series','Phim bộ']]],['year','Năm phát hành',[...new Set(catalogMovies().map(m=>m.year).filter(Boolean))].sort().reverse()],['audio','Phiên bản',['Vietsub','Thuyết minh','Lồng tiếng']],['sort','Sắp xếp',[['','Lượt xem'],['year','Mới phát hành'],['az','A–Z']]]];
 const dialog=$('#dialog');dialog.classList.add('catalog-filter-dialog');$('#dialogContent').innerHTML=`<h2>${catalogIcon('imgListFilter')}Bộ lọc phim</h2><form id="catalogFilterForm">${groups.map(([key,label,choices])=>`<fieldset><legend>${label}</legend><div>${(key==='sort'?choices:[['','Tất cả'],...choices]).map(choice=>{const [value,text]=Array.isArray(choice)?choice:[choice,choice];return `<label><input type="radio" name="${key}" value="${esc(value)}" ${(params.get(key)||'')===value?'checked':''}><span>${esc(text)}</span></label>`}).join('')}</div></fieldset>`).join('')}<div class="catalog-filter-actions"><button type="button" data-filter-clear>Đặt lại</button><button class="gold" type="submit">Áp dụng bộ lọc</button></div></form>`;dialog.showModal();
}
document.addEventListener('click',e=>{const button=e.target.closest('button');if(!button)return;if(button.hasAttribute('data-catalog-filter'))openCatalogFilter();if(button.hasAttribute('data-filter-clear'))$('#catalogFilterForm').querySelectorAll('input').forEach(input=>input.checked=input.value==='');if(button.hasAttribute('data-catalog-reset')){const p=new URLSearchParams(location.hash.split('?')[1]||'');['genre','year','audio','sort','page'].forEach(k=>p.delete(k));location.hash='search?'+p;}});
document.addEventListener('submit',e=>{if(e.target.id!=='catalogFilterForm')return;e.preventDefault();const params=new URLSearchParams(location.hash.split('?')[1]||'');for(const [key,value]of new FormData(e.target)){if(value)params.set(key,value);else params.delete(key)}params.delete('page');$('#dialog').close();const hash='#search?'+params;if(location.hash===hash)render();else location.hash=hash;});
document.addEventListener('click',e=>{const trigger=e.target.closest('.desktop-links a[href="#categories"]');if(trigger){e.preventDefault();const existing=$('#catalogGenreMenu');if(existing){existing.remove();return;}const menu=document.createElement('nav');menu.id='catalogGenreMenu';menu.setAttribute('aria-label','Thể loại phim');menu.innerHTML=categoryNames.map((name,i)=>`<a href="#search?category=${i}">${name}</a>`).join('');trigger.parentElement.append(menu);return;}if(!e.target.closest('#catalogGenreMenu'))$('#catalogGenreMenu')?.remove();});
window.addEventListener('hashchange',()=>$('#catalogGenreMenu')?.remove());
document.addEventListener('keydown',e=>{if(e.key==='Escape')$('#catalogGenreMenu')?.remove()});
document.querySelector('#dialog').addEventListener('close',()=>document.querySelector('#dialog').classList.remove('catalog-filter-dialog'));
