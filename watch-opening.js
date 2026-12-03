'use strict';
let openingKey='',openingRemaining=30000,openingFinished=false,openingPaused=false,openingTick=0,openingTimer;
function finishOpening(){clearInterval(openingTimer);openingFinished=true;document.querySelector('.watch-opening')?.remove();document.querySelector('.player')?.classList.remove('opening-active')}
function setupWatchOpening(){
 clearInterval(openingTimer);
 const player=document.querySelector('.watch .player');
 if(!player){openingKey='';return;}
 const key=(new URLSearchParams(location.hash.split('?')[1]||'').get('movie')||primary.title)+'/'+currentEpisode;
 if(key!==openingKey){openingKey=key;openingRemaining=30000;openingFinished=false;openingPaused=false;}
 if(openingFinished)return;
 player.querySelector('.watch-opening')?.remove();
 player.classList.add('opening-active');
 player.insertAdjacentHTML('beforeend',`<section class="watch-opening" aria-label="Quảng cáo đầu phim"><div class="opening-art"><img src="assets/watch-opening-offer.png" alt="Quảng cáo Aka-shiro Butterchoco 29K"></div><div class="opening-shade"></div><div class="opening-controls"><button data-opening-pause aria-label="Tạm dừng quảng cáo">Ⅱ</button><span class="opening-volume" aria-hidden="true">${icon(W,'imgSpeakerIcon')}</span><span class="opening-countdown">Quảng cáo sẽ kết thúc sau <span id="openingSeconds">${Math.ceil(openingRemaining/1000)}</span>s</span><button data-opening-skip>Bỏ qua <span aria-hidden="true">▷|</span></button></div><div class="opening-progress" role="progressbar" aria-label="Thời gian quảng cáo" aria-valuemin="0" aria-valuemax="30" aria-valuenow="0"><span></span></div></section>`);
 openingTick=performance.now();
 openingTimer=setInterval(()=>{const now=performance.now();if(!openingPaused)openingRemaining=Math.max(0,openingRemaining-(now-openingTick));openingTick=now;const seconds=document.querySelector('#openingSeconds');if(!seconds){clearInterval(openingTimer);return;}seconds.textContent=Math.ceil(openingRemaining/1000);const progress=document.querySelector('.opening-progress');progress.setAttribute('aria-valuenow',Math.floor((30000-openingRemaining)/1000));progress.firstElementChild.style.width=((30000-openingRemaining)/300)+'%';if(openingRemaining<=0)finishOpening()},200);
}
document.addEventListener('click',event=>{const button=event.target.closest('button');if(!button)return;if(button.hasAttribute('data-opening-skip'))finishOpening();if(button.hasAttribute('data-opening-pause')){openingPaused=!openingPaused;button.textContent=openingPaused?'▶':'Ⅱ';button.setAttribute('aria-label',openingPaused?'Tiếp tục quảng cáo':'Tạm dừng quảng cáo')}});
