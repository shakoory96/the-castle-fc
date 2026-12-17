/* THE CASTLE FC — roster carousel. Uses current Supabase-backed player records only. */
function castleStarsCarousel(){
  const roster=state.players.filter(p=>p.is_active!==false).slice().sort((a,b)=>{
    const n=p=>p.jersey_number==null?9999:Number(p.jersey_number);
    return n(a)-n(b);
  });
  if(!roster.length)return '';
  const cards=roster.map(p=>{
    const photo=p.photo_url&&safeUrl(p.photo_url);
    const jersey=p.jersey_number==null?'—':fmt(p.jersey_number);
    const portrait=photo?'<img src="'+photo+'" alt="صورة اللاعب '+esc(p.name)+'" loading="lazy" decoding="async">':'<span class="castle-star-silhouette" aria-hidden="true">♟</span>';
    return '<button class="castle-star-card" type="button" data-player="'+esc(p.id)+'" aria-label="عرض ملف اللاعب '+esc(p.name)+'">'+
      '<div class="castle-star-photo"><span class="castle-star-ghost" aria-hidden="true">#'+jersey+'</span>'+portrait+'<span class="castle-star-jersey">#'+jersey+'</span></div>'+
      '<div class="castle-star-info"><span class="castle-star-name">'+esc(p.name)+'</span>'+
      '<span class="castle-star-position">'+esc(p.position||'لاعب القلعة')+'</span>'+'<span class="castle-star-bottom"><span class="castle-star-award">'+castlePlayerRoleBadge(p)+'</span><span class="castle-star-open">عرض البطاقة ←</span></span></div></button>';
  }).join('');
  return '<section class="castle-stars" aria-labelledby="castle-stars-title">'+
    '<header class="castle-stars-header"><div class="castle-stars-heading"><div class="castle-stars-eyebrow">THE CASTLE · OUR PLAYERS</div>'+
    '<h3 id="castle-stars-title">'+t('starsTitle')+'</h3><p>'+t('starsSubtitle')+'</p></div>'+
    '</header>'+ 
    '<div id="castle-stars-rail" class="castle-stars-rail" role="list" aria-label="قائمة لاعبي القلعة">'+cards+'</div>'+ 
    '<div class="castle-stars-hint"><span>جميع نجوم القلعة أمامك — اضغط على بطاقة لعرض الملف</span><span>'+fmt(roster.length)+' لاعبين</span></div></section>';
}
