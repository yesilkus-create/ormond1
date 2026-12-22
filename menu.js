(function(){
  'use strict';

  const file=(window.location.pathname.split('/').pop()||'index.html').toLowerCase();
  const aliases={'ormondda-calismak.html':'kariyer.html'};
  const currentFile=aliases[file]||file;
  const link=(href,label,extra='')=>{
    const current=href.toLowerCase()===currentFile?' aria-current="page"':'';
    return `<a class="mega-link"${current} href="${href}"${extra}>${label}</a>`;
  };
  const directLink=(href,label)=>{
    const current=href.toLowerCase()===currentFile?' aria-current="page"':'';
    return `<a${current} href="${href}">${label}</a>`;
  };
  const panel=(id,title,description,columns)=>{
    return `<div class="mega-menu" id="${id}">
      <div class="mega-inner">
        <div class="mega-intro"><span class="mega-kicker">ORMOND</span><h2>${title}</h2><p>${description}</p></div>
        <div class="mega-columns">${columns}</div>
      </div>
    </div>`;
  };
  const column=(title,items)=>`<section class="mega-column"><h3>${title}</h3><ul class="mega-links">${items.map(item=>`<li>${item}</li>`).join('')}</ul></section>`;
  const button=(label,id)=>`<button type="button" aria-haspopup="true" aria-expanded="false" aria-controls="${id}">${label}<svg viewBox="0 0 10 10" aria-hidden="true"><path d="M1 3l4 4 4-4" fill="none" stroke="currentColor" stroke-width="1.5"/></svg></button>`;

  const oldMenu=document.getElementById('menu');
  if(!oldMenu)return;

  const menu=document.createElement('ul');
  menu.className='menu';
  menu.id='menu';
  menu.innerHTML=`
    <li data-menu>
      ${button('Ormond','mega-ormond')}
      ${panel('mega-ormond','Kurumumuz','Yapı, sermaye ve sahiplik kararları bir bütün olarak ele alınır.',`
        ${column('Keşfet',[link('kurumumuz.html','Kurumumuz')])}
        ${column('İnsanlar',[link('kariyer.html','Kariyer')])}
      `)}
    </li>
    <li data-menu>
      ${button('Uzmanlığımız','mega-uzmanlik')}
      ${panel('mega-uzmanlik','Uzmanlığımız','İşletmelerin ve ailelerin ihtiyaçlarına göre bütüncül finansal çözüm.',`
        ${column('Yaklaşım',[link('uzmanligimiz.html','Uzmanlığımıza Genel Bakış')])}
        ${column('Uzmanlık Alanları',[link('sermaye-mimarisi.html','Sermaye Mimarisi'),link('gelecek-planlamasi.html','Gelecek Planlaması'),link('aile-sermayesi-yapilandirmasi.html','Aile Sermayesi Yapılandırması')])}
      `)}
    </li>
    <li data-menu>
      ${button('Danışmanlık','mega-danismanlik')}
      ${panel('mega-danismanlik','Danışmanlık','Sermaye, yapı, işlem ve sahiplik kararları için özel çözümler.',`
        ${column('Çözümler',[link('sermaye-mimarisi.html','Sermaye Mimarisi'),link('gelecek-planlamasi.html','Gelecek Planlaması'),link('aile-sermayesi-yapilandirmasi.html','Aile Sermayesi Yapılandırması')])}
        ${column('Başlangıç',[link('iletisim.html','Teklif İste'),link('girisimciler.html','Girişimciler')])}
      `)}
    </li>
    <li>${directLink('iletisim.html','İletişim')}</li>`;
  oldMenu.replaceWith(menu);

  const header=document.getElementById('hdr');
  const oldBurger=document.getElementById('burger');
  if(oldBurger){
    const burger=oldBurger.cloneNode(false);
    burger.innerHTML='<span class="burger-bars" aria-hidden="true"></span>';
    burger.setAttribute('aria-controls','menu');
    oldBurger.replaceWith(burger);
    burger.addEventListener('click',()=>{
      const open=header.classList.toggle('open');
      burger.setAttribute('aria-expanded',String(open));
      burger.setAttribute('aria-label',open?'Menüyü kapa':'Menüyü aç');
      if(!open)closeMenus();
    });
  }

  const items=[...menu.querySelectorAll(':scope > li[data-menu]')];
  const closeMenus=()=>{
    items.forEach(item=>{
      item.classList.remove('open');
      item.querySelector(':scope > button').setAttribute('aria-expanded','false');
    });
  };

  items.forEach(item=>{
    const buttonEl=item.querySelector(':scope > button');
    buttonEl.addEventListener('click',()=>{
      const open=!item.classList.contains('open');
      closeMenus();
      item.classList.toggle('open',open);
      buttonEl.setAttribute('aria-expanded',String(open));
    });
  });

  menu.querySelectorAll('a').forEach(anchor=>{
    anchor.addEventListener('click',()=>{
      header.classList.remove('open');
      const burger=document.getElementById('burger');
      if(burger)burger.setAttribute('aria-expanded','false');
      closeMenus();
    });
  });

  document.addEventListener('click',(event)=>{
    if(!event.target.closest('#menu')&&!event.target.closest('#burger')){
      closeMenus();
      header.classList.remove('open');
      const burger=document.getElementById('burger');
      if(burger)burger.setAttribute('aria-expanded','false');
    }
  });
  document.addEventListener('keydown',(event)=>{
    if(event.key==='Escape'){
      closeMenus();
      header.classList.remove('open');
      const burger=document.getElementById('burger');
      if(burger){
        burger.setAttribute('aria-expanded','false');
        burger.focus();
      }
    }
  });

  const current=menu.querySelector('[aria-current="page"]');
  if(current){
    const parent=current.closest('[data-menu]');
    if(parent)parent.classList.add('is-current');
    else current.closest('li').classList.add('is-current');
  }else if(currentFile==='index.html'){
    menu.querySelector('[data-menu] > button').setAttribute('aria-current','page');
  }
})();
