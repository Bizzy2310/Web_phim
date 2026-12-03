'use strict';
let searchOpener=null, restoringSearchFocus=false;
const normalizeSearch=value=>value.normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[đĐ]/g,'d').toLowerCase().trim();
function updateSearchResults(){
 const query=$('#overlaySearchInput').value, normalized=normalizeSearch(query);
 const list=normalized?allMovies().filter(m=>normalizeSearch([m.title,m.english,m.meta].join(' ')).includes(normalized)):HOME.sections[3].movies.slice(0,6);
 $('#searchOverlayTitle').textContent=normalized?'Kết quả tìm kiếm':'Phim đề xuất';
 $('#clearOverlaySearch').hidden=!query;
 $('#overlaySearchResults').innerHTML=list.length?list.slice(0,20).map(m=>`<a class="search-suggestion" href="#detail?movie=${encodeURIComponent(m.title)}">${pic(m.image,m.title)}<span><strong>${esc(m.title)}</strong><small>${esc(m.meta.replace(/^(P\.Đề|T\.Minh|L\.Tiếng|Tiếng Việt|Song ngữ)\s*·\s*/,''))}</small><small>Phim ${(m.title===primary.title||HOME.sections[1].movies.some(x=>x.title===m.title))?'bộ':'lẻ'} · Vietsub · ${/Giác Đấu|John Wick/.test(m.title)?'4K':'HD'}</small></span></a>`).join(''):'<p class="search-no-results">Không tìm thấy phim phù hợp. Hãy thử tên phim khác.</p>';
 $('#searchOverlayStatus').textContent=normalized?`${list.length} phim phù hợp`:'6 phim đề xuất';
}
function positionSearchOverlay(){const panel=$('#searchOverlay');if(!panel)return;const anchor=$('#headerSearch')?.closest('.search'),rect=anchor?.getBoundingClientRect();const availableWidth=document.documentElement.clientWidth;const width=Math.min(384,availableWidth-24);panel.style.width=width+'px';panel.style.left=(innerWidth<=700?12:Math.max(12,Math.min(rect?.left??innerWidth-width-24,innerWidth-width-12)))+'px';panel.style.top=Math.max(12,Math.min(innerWidth<=700?126:(rect?.bottom??80)+10,innerHeight-220))+'px';}
function openSearchOverlay(opener){
 if(restoringSearchFocus||$('#searchOverlay'))return;
 searchOpener=opener;
 const panel=document.createElement('section');panel.id='searchOverlay';panel.setAttribute('role','dialog');panel.setAttribute('aria-labelledby','searchOverlayTitle');
 panel.innerHTML=`<h2 id="searchOverlayTitle">Phim đề xuất</h2><form id="overlaySearchForm" role="search"><label for="overlaySearchInput">${icon(H,'imgSearch02')}</label><input id="overlaySearchInput" aria-label="Tìm phim trong bảng đề xuất" placeholder="Tìm kiếm phim, diễn viên" autocomplete="off"><button type="button" id="clearOverlaySearch" aria-label="Xóa tìm kiếm" hidden>×</button></form><div id="overlaySearchResults"></div><p id="searchOverlayStatus" class="sr-search-status" role="status" aria-live="polite"></p>`;
 document.body.append(panel);$('#headerSearch')?.setAttribute('aria-expanded','true');
 $('#overlaySearchInput').value=opener?.id==='headerSearch'?opener.value:'';
 positionSearchOverlay();updateSearchResults();$('#overlaySearchInput').focus();
}
function closeSearchOverlay(restore=false){if(!$('#searchOverlay'))return;$('#searchOverlay').remove();$('#headerSearch')?.setAttribute('aria-expanded','false');if(restore&&searchOpener?.isConnected){restoringSearchFocus=true;searchOpener.focus();restoringSearchFocus=false}}
document.addEventListener('focusin',e=>{if(e.target.id==='headerSearch')openSearchOverlay(e.target)});
document.addEventListener('click',e=>{
 const trigger=e.target.closest('a[href="#search"],#headerSearch');
 if(trigger){e.preventDefault();openSearchOverlay(trigger);return;}
 if(e.target.closest('#clearOverlaySearch')){$('#overlaySearchInput').value='';updateSearchResults();$('#overlaySearchInput').focus();return;}
 if($('#searchOverlay')&&!e.target.closest('#searchOverlay'))closeSearchOverlay();
});
document.addEventListener('input',e=>{if(e.target.id==='overlaySearchInput')updateSearchResults()});
document.addEventListener('submit',e=>{if(e.target.id==='overlaySearchForm'||e.target.closest('#header')){e.preventDefault();e.stopImmediatePropagation();if(!$('#searchOverlay'))openSearchOverlay($('#headerSearch'));else updateSearchResults()}},true);
document.addEventListener('keydown',e=>{if(!$('#searchOverlay'))return;if(e.key==='Escape'){e.preventDefault();e.stopImmediatePropagation();closeSearchOverlay(true)}else if(e.key==='ArrowDown'&&e.target.id==='overlaySearchInput'){e.preventDefault();$('#overlaySearchResults a')?.focus()}},true);
window.addEventListener('hashchange',()=>closeSearchOverlay());window.addEventListener('resize',positionSearchOverlay);window.addEventListener('scroll',positionSearchOverlay,{passive:true});
