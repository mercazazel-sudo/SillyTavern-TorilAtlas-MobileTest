(() => {
const root=document.documentElement, pane=document.getElementById('mapPane'), head=pane.querySelector('header'), foot=pane.querySelector('footer'), stage=document.getElementById('stage');
const ids=['density','counter','go','test','info'];const nodes=ids.map(x=>document.getElementById(x));nodes.push(stage.querySelector('.tools'));
const anchor=new Map(nodes.map(el=>{const a=document.createComment('wd-slot');el.before(a);return [el,a]}));
function wrap(parent,id){const el=document.createElement('div');el.id=id;el.hidden=true;parent.append(el);return el;}
const hd=wrap(head,'atlasHeadDock'),hr=wrap(head,'atlasHeadRoute'),fd=wrap(foot,'atlasFootDock'),fr=wrap(foot,'atlasFootRoute'),ff=wrap(foot,'atlasFootFilter');
const slots=[hd,hr,fd,fr,ff], [density,counter,go,test,info,zoom]=nodes;
function move(slot,...els){slot.hidden=false;slot.append(...els)}
function layout(){for(const [el,a] of anchor)a.after(el); for(const slot of slots)slot.hidden=true;const style=root.dataset.atlasDesign;
 if(style==='archive'){move(fr,go);move(ff,density,counter)}
 if(style==='observatory'){move(fd,zoom,test,info);move(fr,go);move(ff,density,counter)}
 if(style==='journal'){move(hr,go);move(fd,zoom);move(ff,density,counter)}
 if(style==='cabinet'){move(hd,density,counter);move(fd,test,info);move(fr,go)}
 if(style==='north'){move(ff,density,counter);move(fr,go);move(fd,zoom)}
 requestAnimationFrame(()=>{if(typeof resize==='function')resize();});
}
new MutationObserver(layout).observe(root,{attributes:true,attributeFilter:['data-atlas-design']});layout();
})();