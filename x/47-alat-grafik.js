(function(){
if(window.__SC)return;window.__SC=1;
const D=document,$=(s,r)=>(r||D).querySelector(s),$$=(s,r)=>[...(r||D).querySelectorAll(s)];
const H=(t,c,p,h)=>{const e=D.createElement(t);if(c)e.className=c;if(h!=null)e.innerHTML=h;if(p)p.appendChild(e);return e};
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const ls={g(k,d){try{const v=localStorage.getItem(k);return v?JSON.parse(v):d}catch(e){return d}},s(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}}};
const S=Object.assign({dark:1,acc:'#4cc2ff',wall:0,br:100,vol:60,wifi:1,bt:1,air:0,sav:0,night:0,rec:[],mm:0},ls.g('scS',{}));
const sv=()=>ls.s('scS',S);
const WALL=['url(data:image/svg+xml;utf8,%3Csvg%20xmlns%3D%27http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%27%20viewBox%3D%270%200%201600%20900%27%3E%3Cdefs%3E%3ClinearGradient%20id%3D%27s%27%20x1%3D%270%27%20y1%3D%270%27%20x2%3D%270%27%20y2%3D%271%27%3E%3Cstop%20offset%3D%270%27%20stop-color%3D%27%23040716%27%2F%3E%3Cstop%20offset%3D%27.55%27%20stop-color%3D%27%230a1c52%27%2F%3E%3Cstop%20offset%3D%271%27%20stop-color%3D%27%231f4fa8%27%2F%3E%3C%2FlinearGradient%3E%3CradialGradient%20id%3D%27m%27%20cx%3D%27.5%27%20cy%3D%27.5%27%20r%3D%27.5%27%3E%3Cstop%20offset%3D%270%27%20stop-color%3D%27%238fc0ff%27%20stop-opacity%3D%27.65%27%2F%3E%3Cstop%20offset%3D%27.4%27%20stop-color%3D%27%234a86e8%27%20stop-opacity%3D%27.25%27%2F%3E%3Cstop%20offset%3D%271%27%20stop-color%3D%27%232a5fc0%27%20stop-opacity%3D%270%27%2F%3E%3C%2FradialGradient%3E%3ClinearGradient%20id%3D%27r1%27%20x1%3D%270%27%20y1%3D%270%27%20x2%3D%270%27%20y2%3D%271%27%3E%3Cstop%20offset%3D%270%27%20stop-color%3D%27%233169c9%27%2F%3E%3Cstop%20offset%3D%271%27%20stop-color%3D%27%2317408a%27%2F%3E%3C%2FlinearGradient%3E%3ClinearGradient%20id%3D%27r2%27%20x1%3D%270%27%20y1%3D%270%27%20x2%3D%270%27%20y2%3D%271%27%3E%3Cstop%20offset%3D%270%27%20stop-color%3D%27%2323509f%27%2F%3E%3Cstop%20offset%3D%271%27%20stop-color%3D%27%23102f6c%27%2F%3E%3C%2FlinearGradient%3E%3ClinearGradient%20id%3D%27r3%27%20x1%3D%270%27%20y1%3D%270%27%20x2%3D%270%27%20y2%3D%271%27%3E%3Cstop%20offset%3D%270%27%20stop-color%3D%27%23173a7c%27%2F%3E%3Cstop%20offset%3D%271%27%20stop-color%3D%27%230a2152%27%2F%3E%3C%2FlinearGradient%3E%3ClinearGradient%20id%3D%27r4%27%20x1%3D%270%27%20y1%3D%270%27%20x2%3D%270%27%20y2%3D%271%27%3E%3Cstop%20offset%3D%270%27%20stop-color%3D%27%230d2759%27%2F%3E%3Cstop%20offset%3D%271%27%20stop-color%3D%27%23050f2b%27%2F%3E%3C%2FlinearGradient%3E%3C%2Fdefs%3E%3Crect%20width%3D%271600%27%20height%3D%27900%27%20fill%3D%27url%28%23s%29%27%2F%3E%3Ccircle%20cx%3D%27673%27%20cy%3D%27495%27%20r%3D%271%27%20fill%3D%27%23dbe9ff%27%20opacity%3D%270.59%27%2F%3E%3Ccircle%20cx%3D%27108%27%20cy%3D%2747%27%20r%3D%271.6%27%20fill%3D%27%23dbe9ff%27%20opacity%3D%270.41%27%2F%3E%3Ccircle%20cx%3D%271203%27%20cy%3D%2739%27%20r%3D%271.6%27%20fill%3D%27%23dbe9ff%27%20opacity%3D%270.48%27%2F%3E%3Ccircle%20cx%3D%27186%27%20cy%3D%27232%27%20r%3D%271.3%27%20fill%3D%27%23dbe9ff%27%20opacity%3D%270.39%27%2F%3E%3Ccircle%20cx%3D%27195%27%20cy%3D%27292%27%20r%3D%271.3%27%20fill%3D%27%23dbe9ff%27%20opacity%3D%270.39%27%2F%3E%3Ccircle%20cx%3D%271168%27%20cy%3D%2773%27%20r%3D%271%27%20fill%3D%27%23dbe9ff%27%20opacity%3D%270.73%27%2F%3E%3Ccircle%20cx%3D%271203%27%20cy%3D%27495%27%20r%3D%270.8%27%20fill%3D%27%23dbe9ff%27%20opacity%3D%270.7%27%2F%3E%3Ccircle%20cx%3D%27822%27%20cy%3D%2735%27%20r%3D%271%27%20fill%3D%27%23dbe9ff%27%20opacity%3D%270.38%27%2F%3E%3Ccircle%20cx%3D%27282%27%20cy%3D%27158%27%20r%3D%271.3%27%20fill%3D%27%23dbe9ff%27%20opacity%3D%270.44%27%2F%3E%3Ccircle%20cx%3D%27251%27%20cy%3D%27302%27%20r%3D%271%27%20fill%3D%27%23dbe9ff%27%20opacity%3D%270.69%27%2F%3E%3Ccircle%20cx%3D%271406%27%20cy%3D%27102%27%20r%3D%270.8%27%20fill%3D%27%23dbe9ff%27%20opacity%3D%270.7%27%2F%3E%3Ccircle%20cx%3D%271318%27%20cy%3D%27106%27%20r%3D%271%27%20fill%3D%27%23dbe9ff%27%20opacity%3D%270.41%27%2F%3E%3Ccircle%20cx%3D%271468%27%20cy%3D%2742%27%20r%3D%271.6%27%20fill%3D%27%23dbe9ff%27%20opacity%3D%270.39%27%2F%3E%3Ccircle%20cx%3D%27431%27%20cy%3D%27264%27%20r%3D%271.6%27%20fill%3D%27%23dbe9ff%27%20opacity%3D%270.61%27%2F%3E%3Ccircle%20cx%3D%27653%27%20cy%3D%27248%27%20r%3D%271.6%27%20fill%3D%27%23dbe9ff%27%20opacity%3D%270.9%27%2F%3E%3Ccircle%20cx%3D%27750%27%20cy%3D%27163%27%20r%3D%271%27%20fill%3D%27%23dbe9ff%27%20opacity%3D%270.83%27%2F%3E%3Ccircle%20cx%3D%271441%27%20cy%3D%27409%27%20r%3D%271%27%20fill%3D%27%23dbe9ff%27%20opacity%3D%270.4%27%2F%3E%3Ccircle%20cx%3D%27624%27%20cy%3D%27278%27%20r%3D%271.3%27%20fill%3D%27%23dbe9ff%27%20opacity%3D%270.88%27%2F%3E%3Ccircle%20cx%3D%271503%27%20cy%3D%27239%27%20r%3D%271%27%20fill%3D%27%23dbe9ff%27%20opacity%3D%270.72%27%2F%3E%3Ccircle%20cx%3D%27159%27%20cy%3D%2770%27%20r%3D%271.6%27%20fill%3D%27%23dbe9ff%27%20opacity%3D%270.6%27%2F%3E%3Ccircle%20cx%3D%271560%27%20cy%3D%27185%27%20r%3D%271%27%20fill%3D%27%23dbe9ff%27%20opacity%3D%270.91%27%2F%3E%3Ccircle%20cx%3D%27873%27%20cy%3D%2730%27%20r%3D%270.8%27%20fill%3D%27%23dbe9ff%27%20opacity%3D%270.81%27%2F%3E%3Ccircle%20cx%3D%271183%27%20cy%3D%27414%27%20r%3D%271%27%20fill%3D%27%23dbe9ff%27%20opacity%3D%270.55%27%2F%3E%3Ccircle%20cx%3D%27727%27%20cy%3D%27314%27%20r%3D%271.3%27%20fill%3D%27%23dbe9ff%27%20opacity%3D%270.7%27%2F%3E%3Ccircle%20cx%3D%27944%27%20cy%3D%2745%27%20r%3D%270.8%27%20fill%3D%27%23dbe9ff%27%20opacity%3D%270.92%27%2F%3E%3Ccircle%20cx%3D%27980%27%20cy%3D%27366%27%20r%3D%270.8%27%20fill%3D%27%23dbe9ff%27%20opacity%3D%270.39%27%2F%3E%3Ccircle%20cx%3D%271446%27%20cy%3D%27168%27%20r%3D%271.6%27%20fill%3D%27%23dbe9ff%27%20opacity%3D%270.95%27%2F%3E%3Ccircle%20cx%3D%27922%27%20cy%3D%27155%27%20r%3D%271.3%27%20fill%3D%27%23dbe9ff%27%20opacity%3D%270.88%27%2F%3E%3Ccircle%20cx%3D%27720%27%20cy%3D%2721%27%20r%3D%271.3%27%20fill%3D%27%23dbe9ff%27%20opacity%3D%270.56%27%2F%3E%3Ccircle%20cx%3D%271261%27%20cy%3D%2769%27%20r%3D%271.3%27%20fill%3D%27%23dbe9ff%27%20opacity%3D%270.39%27%2F%3E%3Ccircle%20cx%3D%271583%27%20cy%3D%27157%27%20r%3D%271%27%20fill%3D%27%23dbe9ff%27%20opacity%3D%270.79%27%2F%3E%3Ccircle%20cx%3D%27824%27%20cy%3D%27210%27%20r%3D%271.3%27%20fill%3D%27%23dbe9ff%27%20opacity%3D%270.4%27%2F%3E%3Ccircle%20cx%3D%27929%27%20cy%3D%27215%27%20r%3D%271.6%27%20fill%3D%27%23dbe9ff%27%20opacity%3D%270.52%27%2F%3E%3Ccircle%20cx%3D%27290%27%20cy%3D%27429%27%20r%3D%271.3%27%20fill%3D%27%23dbe9ff%27%20opacity%3D%270.87%27%2F%3E%3Ccircle%20cx%3D%27580%27%20cy%3D%27371%27%20r%3D%271.3%27%20fill%3D%27%23dbe9ff%27%20opacity%3D%270.94%27%2F%3E%3Ccircle%20cx%3D%271408%27%20cy%3D%27462%27%20r%3D%271.3%27%20fill%3D%27%23dbe9ff%27%20opacity%3D%270.92%27%2F%3E%3Ccircle%20cx%3D%27319%27%20cy%3D%2752%27%20r%3D%271%27%20fill%3D%27%23dbe9ff%27%20opacity%3D%270.44%27%2F%3E%3Ccircle%20cx%3D%271358%27%20cy%3D%27129%27%20r%3D%270.8%27%20fill%3D%27%23dbe9ff%27%20opacity%3D%270.64%27%2F%3E%3Ccircle%20cx%3D%271216%27%20cy%3D%27103%27%20r%3D%271%27%20fill%3D%27%23dbe9ff%27%20opacity%3D%270.52%27%2F%3E%3Ccircle%20cx%3D%27308%27%20cy%3D%27224%27%20r%3D%271.6%27%20fill%3D%27%23dbe9ff%27%20opacity%3D%270.57%27%2F%3E%3Ccircle%20cx%3D%271169%27%20cy%3D%27173%27%20r%3D%271%27%20fill%3D%27%23dbe9ff%27%20opacity%3D%270.76%27%2F%3E%3Ccircle%20cx%3D%271065%27%20cy%3D%27496%27%20r%3D%271.6%27%20fill%3D%27%23dbe9ff%27%20opacity%3D%270.74%27%2F%3E%3Ccircle%20cx%3D%271525%27%20cy%3D%2737%27%20r%3D%271.3%27%20fill%3D%27%23dbe9ff%27%20opacity%3D%270.89%27%2F%3E%3Ccircle%20cx%3D%271403%27%20cy%3D%27418%27%20r%3D%271.6%27%20fill%3D%27%23dbe9ff%27%20opacity%3D%270.59%27%2F%3E%3Ccircle%20cx%3D%27827%27%20cy%3D%27211%27%20r%3D%270.8%27%20fill%3D%27%23dbe9ff%27%20opacity%3D%270.64%27%2F%3E%3Ccircle%20cx%3D%27830%27%20cy%3D%2741%27%20r%3D%271%27%20fill%3D%27%23dbe9ff%27%20opacity%3D%270.39%27%2F%3E%3Ccircle%20cx%3D%27437%27%20cy%3D%27235%27%20r%3D%271%27%20fill%3D%27%23dbe9ff%27%20opacity%3D%270.42%27%2F%3E%3Ccircle%20cx%3D%271240%27%20cy%3D%2736%27%20r%3D%270.8%27%20fill%3D%27%23dbe9ff%27%20opacity%3D%270.35%27%2F%3E%3Ccircle%20cx%3D%27319%27%20cy%3D%27284%27%20r%3D%270.8%27%20fill%3D%27%23dbe9ff%27%20opacity%3D%270.92%27%2F%3E%3Ccircle%20cx%3D%271266%27%20cy%3D%2723%27%20r%3D%270.8%27%20fill%3D%27%23dbe9ff%27%20opacity%3D%270.87%27%2F%3E%3Ccircle%20cx%3D%271267%27%20cy%3D%27202%27%20r%3D%271%27%20fill%3D%27%23dbe9ff%27%20opacity%3D%270.73%27%2F%3E%3Ccircle%20cx%3D%27721%27%20cy%3D%27318%27%20r%3D%271%27%20fill%3D%27%23dbe9ff%27%20opacity%3D%270.63%27%2F%3E%3Ccircle%20cx%3D%27246%27%20cy%3D%27444%27%20r%3D%271.3%27%20fill%3D%27%23dbe9ff%27%20opacity%3D%270.95%27%2F%3E%3Ccircle%20cx%3D%27964%27%20cy%3D%27255%27%20r%3D%271.3%27%20fill%3D%27%23dbe9ff%27%20opacity%3D%270.54%27%2F%3E%3Ccircle%20cx%3D%27305%27%20cy%3D%2762%27%20r%3D%271%27%20fill%3D%27%23dbe9ff%27%20opacity%3D%270.79%27%2F%3E%3Ccircle%20cx%3D%27990%27%20cy%3D%27434%27%20r%3D%271%27%20fill%3D%27%23dbe9ff%27%20opacity%3D%270.66%27%2F%3E%3Ccircle%20cx%3D%27430%27%20cy%3D%27496%27%20r%3D%271.6%27%20fill%3D%27%23dbe9ff%27%20opacity%3D%270.57%27%2F%3E%3Ccircle%20cx%3D%271423%27%20cy%3D%27288%27%20r%3D%270.8%27%20fill%3D%27%23dbe9ff%27%20opacity%3D%270.8%27%2F%3E%3Ccircle%20cx%3D%27620%27%20cy%3D%27510%27%20r%3D%270.8%27%20fill%3D%27%23dbe9ff%27%20opacity%3D%270.77%27%2F%3E%3Ccircle%20cx%3D%27544%27%20cy%3D%27275%27%20r%3D%271%27%20fill%3D%27%23dbe9ff%27%20opacity%3D%270.89%27%2F%3E%3Ccircle%20cx%3D%27738%27%20cy%3D%27405%27%20r%3D%271%27%20fill%3D%27%23dbe9ff%27%20opacity%3D%270.67%27%2F%3E%3Ccircle%20cx%3D%271039%27%20cy%3D%27178%27%20r%3D%271%27%20fill%3D%27%23dbe9ff%27%20opacity%3D%270.72%27%2F%3E%3Ccircle%20cx%3D%271563%27%20cy%3D%27446%27%20r%3D%271%27%20fill%3D%27%23dbe9ff%27%20opacity%3D%270.83%27%2F%3E%3Ccircle%20cx%3D%27830%27%20cy%3D%27388%27%20r%3D%271%27%20fill%3D%27%23dbe9ff%27%20opacity%3D%270.47%27%2F%3E%3Ccircle%20cx%3D%271019%27%20cy%3D%27192%27%20r%3D%270.8%27%20fill%3D%27%23dbe9ff%27%20opacity%3D%270.94%27%2F%3E%3Ccircle%20cx%3D%27582%27%20cy%3D%27251%27%20r%3D%271%27%20fill%3D%27%23dbe9ff%27%20opacity%3D%270.47%27%2F%3E%3Ccircle%20cx%3D%271249%27%20cy%3D%27499%27%20r%3D%271%27%20fill%3D%27%23dbe9ff%27%20opacity%3D%270.62%27%2F%3E%3Ccircle%20cx%3D%271490%27%20cy%3D%27515%27%20r%3D%271%27%20fill%3D%27%23dbe9ff%27%20opacity%3D%270.92%27%2F%3E%3Ccircle%20cx%3D%27756%27%20cy%3D%2751%27%20r%3D%271%27%20fill%3D%27%23dbe9ff%27%20opacity%3D%270.41%27%2F%3E%3Ccircle%20cx%3D%27972%27%20cy%3D%27110%27%20r%3D%271%27%20fill%3D%27%23dbe9ff%27%20opacity%3D%270.47%27%2F%3E%3Ccircle%20cx%3D%271288%27%20cy%3D%27514%27%20r%3D%271.6%27%20fill%3D%27%23dbe9ff%27%20opacity%3D%270.85%27%2F%3E%3Ccircle%20cx%3D%27991%27%20cy%3D%27475%27%20r%3D%271%27%20fill%3D%27%23dbe9ff%27%20opacity%3D%270.83%27%2F%3E%3Ccircle%20cx%3D%27183%27%20cy%3D%27437%27%20r%3D%270.8%27%20fill%3D%27%23dbe9ff%27%20opacity%3D%270.9%27%2F%3E%3Ccircle%20cx%3D%271467%27%20cy%3D%27394%27%20r%3D%271%27%20fill%3D%27%23dbe9ff%27%20opacity%3D%270.64%27%2F%3E%3Ccircle%20cx%3D%27375%27%20cy%3D%27232%27%20r%3D%271%27%20fill%3D%27%23dbe9ff%27%20opacity%3D%270.4%27%2F%3E%3Ccircle%20cx%3D%271488%27%20cy%3D%27212%27%20r%3D%271.3%27%20fill%3D%27%23dbe9ff%27%20opacity%3D%270.59%27%2F%3E%3Ccircle%20cx%3D%27183%27%20cy%3D%27381%27%20r%3D%271%27%20fill%3D%27%23dbe9ff%27%20opacity%3D%270.45%27%2F%3E%3Ccircle%20cx%3D%27270%27%20cy%3D%2724%27%20r%3D%271%27%20fill%3D%27%23dbe9ff%27%20opacity%3D%270.7%27%2F%3E%3Ccircle%20cx%3D%27963%27%20cy%3D%27422%27%20r%3D%271%27%20fill%3D%27%23dbe9ff%27%20opacity%3D%270.72%27%2F%3E%3Ccircle%20cx%3D%271230%27%20cy%3D%27511%27%20r%3D%271.3%27%20fill%3D%27%23dbe9ff%27%20opacity%3D%270.74%27%2F%3E%3Ccircle%20cx%3D%27727%27%20cy%3D%2789%27%20r%3D%271.6%27%20fill%3D%27%23dbe9ff%27%20opacity%3D%270.68%27%2F%3E%3Ccircle%20cx%3D%2753%27%20cy%3D%2717%27%20r%3D%270.8%27%20fill%3D%27%23dbe9ff%27%20opacity%3D%270.67%27%2F%3E%3Ccircle%20cx%3D%27295%27%20cy%3D%27232%27%20r%3D%271%27%20fill%3D%27%23dbe9ff%27%20opacity%3D%270.85%27%2F%3E%3Ccircle%20cx%3D%27442%27%20cy%3D%2724%27%20r%3D%271%27%20fill%3D%27%23dbe9ff%27%20opacity%3D%270.48%27%2F%3E%3Ccircle%20cx%3D%271036%27%20cy%3D%27133%27%20r%3D%271.6%27%20fill%3D%27%23dbe9ff%27%20opacity%3D%270.55%27%2F%3E%3Ccircle%20cx%3D%271124%27%20cy%3D%27224%27%20r%3D%271%27%20fill%3D%27%23dbe9ff%27%20opacity%3D%270.39%27%2F%3E%3Ccircle%20cx%3D%271525%27%20cy%3D%27191%27%20r%3D%271.3%27%20fill%3D%27%23dbe9ff%27%20opacity%3D%270.75%27%2F%3E%3Ccircle%20cx%3D%271068%27%20cy%3D%27225%27%20r%3D%271.6%27%20fill%3D%27%23dbe9ff%27%20opacity%3D%270.43%27%2F%3E%3Ccircle%20cx%3D%27320%27%20cy%3D%27278%27%20r%3D%271.6%27%20fill%3D%27%23dbe9ff%27%20opacity%3D%270.36%27%2F%3E%3Ccircle%20cx%3D%27911%27%20cy%3D%27407%27%20r%3D%271%27%20fill%3D%27%23dbe9ff%27%20opacity%3D%270.72%27%2F%3E%3Ccircle%20cx%3D%27316%27%20cy%3D%2798%27%20r%3D%271%27%20fill%3D%27%23dbe9ff%27%20opacity%3D%270.63%27%2F%3E%3Ccircle%20cx%3D%271495%27%20cy%3D%2771%27%20r%3D%271.6%27%20fill%3D%27%23dbe9ff%27%20opacity%3D%270.39%27%2F%3E%3Ccircle%20cx%3D%271407%27%20cy%3D%27275%27%20r%3D%271.6%27%20fill%3D%27%23dbe9ff%27%20opacity%3D%270.68%27%2F%3E%3Ccircle%20cx%3D%27227%27%20cy%3D%27462%27%20r%3D%271.6%27%20fill%3D%27%23dbe9ff%27%20opacity%3D%270.38%27%2F%3E%3Ccircle%20cx%3D%27401%27%20cy%3D%27151%27%20r%3D%270.8%27%20fill%3D%27%23dbe9ff%27%20opacity%3D%270.81%27%2F%3E%3Ccircle%20cx%3D%271049%27%20cy%3D%27241%27%20r%3D%271.6%27%20fill%3D%27%23dbe9ff%27%20opacity%3D%270.37%27%2F%3E%3Ccircle%20cx%3D%27139%27%20cy%3D%27236%27%20r%3D%271%27%20fill%3D%27%23dbe9ff%27%20opacity%3D%270.72%27%2F%3E%3Ccircle%20cx%3D%271045%27%20cy%3D%27320%27%20r%3D%271.6%27%20fill%3D%27%23dbe9ff%27%20opacity%3D%270.47%27%2F%3E%3Ccircle%20cx%3D%27577%27%20cy%3D%27241%27%20r%3D%271.6%27%20fill%3D%27%23dbe9ff%27%20opacity%3D%270.67%27%2F%3E%3Ccircle%20cx%3D%27989%27%20cy%3D%27269%27%20r%3D%271%27%20fill%3D%27%23dbe9ff%27%20opacity%3D%270.77%27%2F%3E%3Ccircle%20cx%3D%27541%27%20cy%3D%27482%27%20r%3D%271.6%27%20fill%3D%27%23dbe9ff%27%20opacity%3D%270.89%27%2F%3E%3Ccircle%20cx%3D%27424%27%20cy%3D%27440%27%20r%3D%271.3%27%20fill%3D%27%23dbe9ff%27%20opacity%3D%270.43%27%2F%3E%3Ccircle%20cx%3D%27259%27%20cy%3D%27210%27%20r%3D%271.3%27%20fill%3D%27%23dbe9ff%27%20opacity%3D%270.54%27%2F%3E%3Ccircle%20cx%3D%271384%27%20cy%3D%27133%27%20r%3D%271.3%27%20fill%3D%27%23dbe9ff%27%20opacity%3D%270.39%27%2F%3E%3Ccircle%20cx%3D%271381%27%20cy%3D%27165%27%20r%3D%270.8%27%20fill%3D%27%23dbe9ff%27%20opacity%3D%270.89%27%2F%3E%3Ccircle%20cx%3D%27326%27%20cy%3D%27491%27%20r%3D%271%27%20fill%3D%27%23dbe9ff%27%20opacity%3D%270.44%27%2F%3E%3Ccircle%20cx%3D%27291%27%20cy%3D%27505%27%20r%3D%271.3%27%20fill%3D%27%23dbe9ff%27%20opacity%3D%270.48%27%2F%3E%3Ccircle%20cx%3D%27202%27%20cy%3D%27213%27%20r%3D%271.3%27%20fill%3D%27%23dbe9ff%27%20opacity%3D%270.45%27%2F%3E%3Ccircle%20cx%3D%271377%27%20cy%3D%27436%27%20r%3D%271%27%20fill%3D%27%23dbe9ff%27%20opacity%3D%270.45%27%2F%3E%3Ccircle%20cx%3D%27893%27%20cy%3D%27518%27%20r%3D%271.6%27%20fill%3D%27%23dbe9ff%27%20opacity%3D%270.59%27%2F%3E%3Ccircle%20cx%3D%271120%27%20cy%3D%27400%27%20r%3D%2744%27%20fill%3D%27%23eaf3ff%27%2F%3E%3Cpath%20d%3D%27M0%20640C150%20560%20280%20600%20420%20590S700%20520%20860%20570%201180%20640%201320%20580%201520%20560%201600%20600V900H0Z%27%20fill%3D%27url%28%23r1%29%27%2F%3E%3Cpath%20d%3D%27M0%20720C120%20670%20260%20700%20400%20690S640%20630%20820%20680%201100%20740%201300%20690%201520%20650%201600%20690V900H0Z%27%20fill%3D%27url%28%23r2%29%27%2F%3E%3Cpath%20d%3D%27M0%20790C140%20750%20300%20780%20460%20770S760%20720%20960%20760%201280%20810%201450%20770%201560%20750%201600%20770V900H0Z%27%20fill%3D%27url%28%23r3%29%27%2F%3E%3Cpath%20d%3D%27M0%20850C200%20820%20380%20850%20600%20840S980%20810%201200%20840%201500%20860%201600%20840V900H0Z%27%20fill%3D%27url%28%23r4%29%27%2F%3E%3C%2Fsvg%3E) center bottom/cover no-repeat #0a1c52','linear-gradient(160deg,#0f2027,#203a43,#2c5364)','linear-gradient(135deg,#ff512f,#dd2476)','linear-gradient(135deg,#134e5e,#71b280)','linear-gradient(135deg,#232526,#414345)','radial-gradient(circle at 30% 20%,#7f5af0,#16161a 70%)'];
const SVI={art:'<svg viewBox="0 0 32 32"><rect x="2" y="2" width="28" height="28" rx="7" fill="#f0a020"/><path d="M12 11l-5 5 5 5M20 11l5 5-5 5M17.5 9l-3 14" fill="none" stroke="#2a1a05" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg>',pc:'<svg viewBox="0 0 32 32"><rect x="3" y="4" width="26" height="18" rx="2.5" fill="#1d4f91"/><rect x="5" y="6" width="22" height="14" rx="1" fill="#4cc2ff"/><path d="M5 14c6-3 11 2 22-2v8H5z" fill="#2b8ee0" opacity=".75"/><rect x="14" y="22" width="4" height="3" fill="#8aa0b8"/><rect x="9" y="25" width="14" height="2.5" rx="1.2" fill="#a9bbd0"/></svg>',bin:'<svg viewBox="0 0 32 32"><path d="M8 9h16l-1.4 17.2a2 2 0 0 1-2 1.8h-9.2a2 2 0 0 1-2-1.8z" fill="#cfe3f7" fill-opacity=".85" stroke="#8fb4dc"/><rect x="6" y="6" width="20" height="3" rx="1.5" fill="#e8f2fc"/><rect x="13" y="3.5" width="6" height="3" rx="1.2" fill="#e8f2fc"/><path d="M12 12v12M16 12v12M20 12v12" stroke="#8fb4dc" stroke-width="1.3" stroke-linecap="round"/></svg>',note:'<svg viewBox="0 0 32 32"><rect x="6" y="4" width="20" height="25" rx="2.5" fill="#f4f7fb"/><path d="M6 6.5A2.5 2.5 0 0 1 8.5 4h15A2.5 2.5 0 0 1 26 6.5V10H6z" fill="#2f80ed"/><path d="M10 15h12M10 19h12M10 23h8" stroke="#9db4cf" stroke-width="1.6" stroke-linecap="round"/><circle cx="11" cy="5.8" r="1.3" fill="#fff"/><circle cx="16" cy="5.8" r="1.3" fill="#fff"/><circle cx="21" cy="5.8" r="1.3" fill="#fff"/></svg>',globe:'<svg viewBox="0 0 32 32"><circle cx="16" cy="16" r="13" fill="#2f80ed"/><g fill="none" stroke="#fff" stroke-width="1.6" stroke-linecap="round"><ellipse cx="16" cy="16" rx="5.5" ry="13"/><path d="M3.5 12h25M3.5 20h25"/></g></svg>',bot:'<svg viewBox="0 0 32 32"><rect x="4" y="9" width="24" height="18" rx="6" fill="#7b61ff"/><path d="M16 9V5.5" stroke="#b9acff" stroke-width="2" stroke-linecap="round"/><circle cx="16" cy="4.2" r="2" fill="#ffd166"/><circle cx="11.5" cy="17" r="2.6" fill="#fff"/><circle cx="20.5" cy="17" r="2.6" fill="#fff"/><circle cx="11.5" cy="17" r="1.1" fill="#2a1f6e"/><circle cx="20.5" cy="17" r="1.1" fill="#2a1f6e"/><path d="M12 22.5h8" stroke="#fff" stroke-width="1.6" stroke-linecap="round"/></svg>',paint:'<svg viewBox="0 0 32 32"><path d="M16 4C8.8 4 3 9.4 3 16.2 3 23 8.6 28 14.6 28c2.2 0 3-1.3 3-2.5 0-1.6-1.2-2-1.2-3.4 0-1.4 1.1-2.3 2.6-2.3H23c3.3 0 6-2.4 6-5.6C29 8.8 23.4 4 16 4z" fill="#f3b04a"/><circle cx="9.5" cy="14" r="2" fill="#e5484d"/><circle cx="14" cy="9.5" r="2" fill="#3fb950"/><circle cx="20.5" cy="9.8" r="2" fill="#2f80ed"/><circle cx="9.8" cy="20" r="1.8" fill="#8b5cf6"/></svg>',folder:'<svg viewBox="0 0 32 32"><path d="M3 9a2.5 2.5 0 0 1 2.5-2.5h6.2l2.6 3H26.5A2.5 2.5 0 0 1 29 12v13a2.5 2.5 0 0 1-2.5 2.5h-21A2.5 2.5 0 0 1 3 25z" fill="#f0b429"/><path d="M3 13.5h26V25a2.5 2.5 0 0 1-2.5 2.5h-21A2.5 2.5 0 0 1 3 25z" fill="#ffd25e"/></svg>',term:'<svg viewBox="0 0 32 32"><rect x="2" y="4" width="28" height="24" rx="6" fill="#23232b"/><path d="M9 12l5 4-5 4" fill="none" stroke="#7ee787" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/><path d="M17 21h7" stroke="#7ee787" stroke-width="2.2" stroke-linecap="round"/></svg>',search:'<svg viewBox="0 0 24 24"><circle cx="10.5" cy="10.5" r="6.5" fill="none" stroke="currentColor" stroke-width="2"/><path d="M15.5 15.5L21 21" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>',tv:'<svg viewBox="0 0 24 24"><rect x="3" y="5" width="18" height="14" rx="3" fill="none" stroke="currentColor" stroke-width="1.8"/><rect x="7" y="9" width="10" height="6" rx="1.5" fill="#4cc2ff"/></svg>',wd:'<svg viewBox="0 0 24 24"><rect x="3.5" y="3.5" width="7.5" height="7.5" rx="2" fill="#4cc2ff"/><rect x="13" y="3.5" width="7.5" height="7.5" rx="2" fill="#7b61ff"/><rect x="3.5" y="13" width="7.5" height="7.5" rx="2" fill="#f3b04a"/><rect x="13" y="13" width="7.5" height="7.5" rx="2" fill="#3fb950"/></svg>',play:'<svg viewBox="0 0 24 24"><path d="M7 4.5v15l12-7.5z" fill="#4cc2ff" stroke="#4cc2ff" stroke-width="1.5" stroke-linejoin="round"/></svg>',wifi:'<svg viewBox="0 0 24 24"><path d="M2.5 9a14 14 0 0 1 19 0M5.7 12.4a9.5 9.5 0 0 1 12.6 0M9 15.7a5 5 0 0 1 6 0" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round"/><circle cx="12" cy="19" r="1.4" fill="currentColor"/></svg>',vol:'<svg viewBox="0 0 24 24"><path d="M4 9.5h3.5L12 5.5v13l-4.5-4H4z" fill="currentColor"/><path d="M15.5 9a4.2 4.2 0 0 1 0 6M18 6.5a8 8 0 0 1 0 11" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg>',bat:'<svg viewBox="0 0 24 24"><rect x="2.5" y="8" width="16" height="8.5" rx="2" fill="none" stroke="currentColor" stroke-width="1.7"/><rect x="4.5" y="10" width="9" height="4.5" rx="1" fill="currentColor"/><rect x="19.5" y="10.5" width="2" height="3.5" rx="1" fill="currentColor"/></svg>'};
const TBI={artefak:SVI.art,explorer:SVI.folder,browser:SVI.globe,notepad:SVI.note,terminal:SVI.term,agent:SVI.bot,paint:SVI.paint};
const ACC=['#4cc2ff','#0078d4','#7b61ff','#e81123','#ff8c00','#10b981','#e91e8c'];
let R=ls.g('scFS',null)||{t:'d',c:{'Desktop':{t:'d',c:{}},'Documents':{t:'d',c:{'Selamat datang.txt':{t:'f',x:'Selamat datang di Super Computer!\nKomputer Windows mini di dalam aplikasi EdhyX.\n\nFile di sini tersimpan di perangkatmu.'}}},'Pictures':{t:'d',c:{}},'Downloads':{t:'d',c:{}},'Recycle Bin':{t:'d',c:{}}}};
const fsv=()=>ls.s('scFS',R);
const dirAt=p=>{let d=R;for(const k of p){d=d&&d.c&&d.c[k]}return d&&d.t==='d'?d:null};
const uniq=(d,n)=>{if(!d.c[n])return n;const m=n.match(/^(.*?)(\.[^.]*)?$/);let i=2,x;do{x=m[1]+' ('+i++ +')'+(m[2]||'')}while(d.c[x]);return x};
const CSS=`#sc{position:fixed;left:0;right:0;top:calc(env(safe-area-inset-top,0px) + 46px);height:400px;bottom:auto;z-index:2147483000;font:14px/1.3 "Segoe UI",system-ui,sans-serif;color:var(--t);--acc:#4cc2ff;--bg:rgba(32,32,38,.86);--bg2:#26262c;--bg3:#34343c;--t:#fff;--t2:#b5b5bd;--ln:rgba(255,255,255,.12);--hov:rgba(255,255,255,.1);overflow:hidden;user-select:none;-webkit-user-select:none;touch-action:manipulation;display:flex;flex-direction:column}
#sc .scm{position:absolute;left:150px;top:150px;width:12px;height:12px;z-index:300;touch-action:none;cursor:default;filter:drop-shadow(0 1px 2px #000);transition:none}#sc .scm svg{width:12px;height:12px;display:block}
#sc .tb{width:42px;height:40px;font-size:10px !important;line-height:1}
#sc .ts{font-size:10px !important}
#sc .scw{position:absolute;inset:6px;background:#e6e6e6;border-radius:8px;display:none;flex-direction:column;z-index:120;box-shadow:0 10px 30px #0008;overflow:hidden;user-select:text;-webkit-user-select:text}#sc .scw.on{display:flex}#sc .scwt{background:#2b579a;color:#fff;padding:6px 8px;font-size:12px;display:flex;align-items:center;gap:8px;flex:none}#sc .scwt span{flex:1}#sc .scwt button{color:#fff;background:#ffffff26;padding:3px 8px;border-radius:4px;font-size:11px}#sc .scwr{flex:1;min-height:0;overflow-y:auto;padding:12px;background:#d9d9d9}#sc .scwp{background:#fff;color:#111;min-height:100%;padding:22px 26px;font:13px/1.55 Calibri,Arial,sans-serif;white-space:pre-wrap;word-break:break-word;box-shadow:0 1px 4px #0003;max-width:560px;margin:0 auto}#sc .scws{font-size:11px;padding:4px 8px;background:#2b579a;color:#fff;flex:none}
#scjalan-luar{position:fixed;left:50%;transform:translateX(-50%);top:calc(env(safe-area-inset-top,0px) + 461px);z-index:2147483640;padding:8px 14px;border-radius:10px;background:#4cc2ff;color:#fff;font:600 13px system-ui,sans-serif;box-shadow:0 2px 10px #0006;display:none;white-space:nowrap}
#sc.sc-max{height:auto;bottom:calc(env(safe-area-inset-bottom,0px) + 151px)}
#sc .scsz{position:absolute;top:4px;right:6px;z-index:5;width:26px;height:22px;font-size:14px;line-height:1;color:var(--t);background:var(--bg3);border-radius:5px}
#sc.lt{--bg:rgba(243,243,247,.88);--bg2:#fbfbfd;--bg3:#e8e8ee;--t:#111;--t2:#555;--ln:rgba(0,0,0,.13);--hov:rgba(0,0,0,.07)}
#sc *{box-sizing:border-box;-webkit-tap-highlight-color:transparent}#sc button{font:inherit;color:inherit;background:none;border:0;cursor:pointer;border-radius:6px}#sc button:active{opacity:.7}
#sc input,#sc textarea,#sc select{font:inherit;color:var(--t);background:var(--bg3);border:1px solid var(--ln);border-radius:6px;padding:6px 8px;outline:0;user-select:text;-webkit-user-select:text;min-width:0}#sc input:focus,#sc textarea:focus{border-color:var(--acc)}
#sc .wp{position:absolute;inset:0;background-size:cover;transition:background .4s}
#sc .ds{position:relative;flex:1;min-height:0;overflow:hidden}
#sc .ic{position:absolute;width:30px;text-align:center;padding:3px 2px;border-radius:6px;font-size:10px;text-shadow:0 1px 3px #000;color:#fff}#sc .ic svg{width:20px !important;height:20px !important;display:block;margin:0 auto}
#sc .ic b{display:flex;align-items:center;justify-content:center;width:20px;height:20px;margin:0 auto;font-size:16px !important;line-height:0;font-weight:400;line-height:1.2}#sc .ic.on,#sc .ic:hover{background:rgba(255,255,255,.18)}
#sc .w{position:absolute;background:var(--bg2);border:1px solid var(--ln);border-radius:9px;box-shadow:0 12px 40px rgba(0,0,0,.5);display:flex;flex-direction:column;overflow:hidden;animation:scw .18s ease-out;min-width:240px;min-height:160px}
@keyframes scw{from{opacity:0;transform:scale(.94)}}#sc .w.mx{left:0!important;top:0!important;width:100%!important;height:100%!important;border-radius:0}#sc .w.sl{left:0!important;top:0!important;width:50%!important;height:100%!important}#sc .w.sr{left:50%!important;top:0!important;width:50%!important;height:100%!important}#sc .w.mn,#sc .w.hd{display:none}
#sc .tt{display:flex;align-items:center;height:36px;flex:none;background:var(--bg);padding-left:10px;touch-action:none;cursor:default}#sc .tt span{flex:1;overflow:hidden;white-space:nowrap;text-overflow:ellipsis;font-size:13px;padding-left:6px}#sc .tt button{width:44px;height:36px;border-radius:0;font-size:15px}#sc .tt button:hover{background:var(--hov)}#sc .tt .x:hover{background:#e81123;color:#fff}
#sc .wb{flex:1;min-height:0;display:flex;flex-direction:column;overflow:auto;position:relative}#sc .rz{position:absolute;right:0;bottom:0;width:22px;height:22px;cursor:nwse-resize;touch-action:none;z-index:3}#sc .w.mx .rz{display:none}
#sc .tk{height:calc(48px + env(safe-area-inset-bottom,0px));padding-bottom:env(safe-area-inset-bottom,0px);flex:none;background:var(--bg);backdrop-filter:blur(30px);-webkit-backdrop-filter:blur(30px);border-top:1px solid var(--ln);display:flex;align-items:center;position:relative;z-index:50}
#sc .tc{flex:1;min-width:0;display:flex;gap:2px;overflow-x:auto;scrollbar-width:none;padding:0 4px}#sc .tc::-webkit-scrollbar{display:none}
#sc .tb{flex:none;width:42px;height:40px;font-size:22px;position:relative;display:flex;align-items:center;justify-content:center}#sc .tb:hover{background:var(--hov)}#sc .tb.run:after{content:"";position:absolute;bottom:2px;left:50%;width:6px;height:3px;margin-left:-3px;border-radius:2px;background:var(--t2)}#sc .tb.act:after{width:16px;margin-left:-8px;background:var(--acc)}
#sc .tc>:first-child{margin-left:auto}#sc .tc>:last-child{margin-right:auto}@media(max-width:520px){#sc .tb.xs{display:none}#sc .ty button{padding:4px 4px;font-size:11px}#sc .tb{width:38px}}#sc .ty{display:flex;align-items:center;flex:none;padding-right:4px}#sc .ty button{padding:4px 8px;height:40px;font-size:12px;text-align:right;line-height:1.25}
#sc .pn{position:absolute;bottom:56px;background:var(--bg);backdrop-filter:blur(40px) saturate(1.4);-webkit-backdrop-filter:blur(40px) saturate(1.4);border:1px solid var(--ln);border-radius:12px;box-shadow:0 10px 40px rgba(0,0,0,.5);z-index:60;overflow:auto;max-height:calc(100% - 70px);animation:scp .18s ease-out}
@keyframes scp{from{opacity:0;transform:translateY(14px)}}#sc .pn[hidden]{display:none}
#sc #sm{left:50%;transform:translateX(-50%);width:min(560px,calc(100% - 16px));padding:16px;animation:none}#sc #sm h4,#sc .pn h4{margin:12px 4px 6px;font-size:13px;font-weight:600}
#sc .gr{display:grid;grid-template-columns:repeat(4,1fr);gap:4px}#sc .gr button{padding:10px 2px;font-size:12px;display:flex;flex-direction:column;align-items:center;gap:4px}#sc .gr button:hover{background:var(--hov)}#sc .gr b{font-size:28px;font-weight:400}
#sc .sf{display:flex;align-items:center;justify-content:space-between;margin-top:12px;padding:10px 6px 0;border-top:1px solid var(--ln)}
#sc #qs{right:8px;width:min(360px,calc(100% - 16px));padding:14px}#sc .tl{display:grid;grid-template-columns:repeat(3,1fr);gap:8px}#sc .tl button{height:62px;background:var(--bg3);font-size:12px;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:2px;border-radius:8px}#sc .tl button.on{background:var(--acc);color:#000}#sc .tl b{font-size:20px;font-weight:400}
#sc .sl2{display:flex;align-items:center;gap:10px;margin:14px 2px 0}#sc input[type=range]{padding:0;flex:1;accent-color:var(--acc);height:22px;background:none;border:0}
#sc #cp{right:8px;width:min(340px,calc(100% - 16px));padding:14px}#sc .cal{display:grid;grid-template-columns:repeat(7,1fr);text-align:center;gap:2px;margin-top:6px}#sc .cal i{font-style:normal;padding:7px 0;border-radius:50%;font-size:12px}#sc .cal i.h{color:var(--t2);font-size:11px}#sc .cal i.t{background:var(--acc);color:#000}
#sc #wd{left:8px;width:min(380px,calc(100% - 16px));padding:14px}#sc .cd{background:var(--bg3);border-radius:10px;padding:12px;margin-bottom:8px}
#sc #tv{inset:0;bottom:48px;max-height:none;border-radius:0;padding:18px;background:rgba(0,0,0,.55)}#sc .tvw{display:flex;flex-wrap:wrap;gap:12px}#sc .tvw>div{width:150px;background:var(--bg2);border:1px solid var(--ln);border-radius:8px;padding:10px;font-size:12px}
#sc .cm{position:absolute;z-index:80;background:var(--bg);backdrop-filter:blur(30px);-webkit-backdrop-filter:blur(30px);border:1px solid var(--ln);border-radius:8px;padding:4px;min-width:180px;box-shadow:0 8px 30px rgba(0,0,0,.5)}#sc .cm button{display:block;width:100%;text-align:left;padding:8px 12px}#sc .cm button:hover{background:var(--hov)}
#sc .ov{position:absolute;inset:0;z-index:200;display:flex;align-items:center;justify-content:center;background:rgba(0,0,0,.4)}#sc .dg{background:var(--bg2);border:1px solid var(--ln);border-radius:10px;padding:16px;width:min(320px,90%)}#sc .dg input{width:100%;margin:10px 0}#sc .dg .r{display:flex;gap:8px;justify-content:flex-end}#sc .dg button,#sc .bt{background:var(--bg3);padding:7px 14px}#sc .bt.p{background:var(--acc);color:#000}
#sc .lk{position:absolute;inset:0;z-index:300;display:flex;flex-direction:column;align-items:center;justify-content:center;color:#fff;background-size:cover;text-shadow:0 2px 10px #0008;transition:transform .45s,opacity .45s}#sc .lk.up{transform:translateY(-100%);opacity:0}#sc .lk h1{font-size:76px;font-weight:300;margin:0}
#sc .nt{position:absolute;inset:0;background:#000;pointer-events:none;z-index:400}#sc .nl{position:absolute;inset:0;background:#ff9a2e;mix-blend-mode:multiply;opacity:0;pointer-events:none;z-index:399;transition:opacity .3s}
#sc .tbr{display:flex;gap:4px;padding:6px;border-bottom:1px solid var(--ln);align-items:center;flex-wrap:wrap}#sc .tbr button{padding:6px 10px;background:var(--bg3)}#sc .tbr input{flex:1;min-width:90px}
#sc .ex{display:flex;flex:1;min-height:0}#sc .sd{width:120px;flex:none;padding:6px;border-right:1px solid var(--ln);overflow:auto}#sc .sd button{display:block;width:100%;text-align:left;padding:8px;font-size:13px}#sc .sd button:hover,#sc .sd button.on{background:var(--hov)}
#sc .fl{flex:1;overflow:auto;padding:8px;display:grid;grid-template-columns:repeat(auto-fill,minmax(86px,1fr));gap:4px;align-content:start}#sc .fl button{display:flex;flex-direction:column;align-items:center;padding:8px 2px;font-size:12px;word-break:break-all;text-align:center}#sc .fl button b{font-size:36px;font-weight:400}#sc .fl button.on{background:var(--hov);box-shadow:inset 0 0 0 1px var(--acc)}
#sc .np{flex:1;width:100%;border:0;border-radius:0;resize:none;background:var(--bg2);font-family:Consolas,monospace;font-size:14px}
#sc .tm{flex:1;background:#0c0c0c;color:#ddd;font:13px Consolas,monospace;padding:8px;overflow:auto;white-space:pre-wrap;word-break:break-all;user-select:text;-webkit-user-select:text}#sc .tm input{background:none;border:0;color:#fff;width:100%;padding:0;font:inherit}
#sc .ca{display:grid;grid-template-columns:repeat(4,1fr);gap:4px;padding:6px;flex:1}#sc .ca button{background:var(--bg3);font-size:18px;min-height:44px}#sc .ca button.o{background:var(--hov)}#sc .ca button.e{background:var(--acc);color:#000}#sc .cs{padding:14px;text-align:right;font-size:34px;min-height:68px;overflow:hidden}#sc .cs small{display:block;font-size:13px;color:var(--t2);min-height:16px}
#sc .tmr{padding:10px;overflow:auto}#sc .tmr .cd{display:flex;align-items:center;gap:8px;justify-content:space-between}#sc .bar{height:8px;border-radius:4px;background:var(--bg3);overflow:hidden;margin:4px 0 10px}#sc .bar i{display:block;height:100%;background:var(--acc);transition:width .4s}
#sc .st{padding:14px;overflow:auto}#sc .st h3{margin:14px 0 8px;font-size:15px}#sc .sw{display:inline-block;width:34px;height:34px;border-radius:50%;margin:3px;border:2px solid transparent}#sc .sw.on{border-color:var(--t)}#sc .wt{display:inline-block;width:64px;height:44px;border-radius:6px;margin:3px;border:2px solid transparent}#sc .wt.on{border-color:var(--acc)}
#sc canvas{touch-action:none;background:#fff;max-width:100%}#sc video,#sc iframe{width:100%;flex:1;border:0;background:#000;min-height:0}`;
const st=H('style',0,D.head,CSS);
const agentStyle=H('style',0,D.head,`#sc .ag{display:flex;flex-direction:column;gap:10px;padding:12px;overflow:auto;flex:1;min-height:0}#sc .aghead{display:flex;align-items:center;gap:9px;padding:10px;background:var(--bg3);border-radius:9px}#sc .aghead b{font-size:15px}#sc .ag textarea{width:100%;min-height:86px;resize:vertical;background:var(--bg3);color:var(--t);border:1px solid var(--ln);border-radius:8px;padding:10px;user-select:text;-webkit-user-select:text}#sc .agbtn{display:flex;gap:7px;flex-wrap:wrap}#sc .agbtn button{padding:8px 12px;background:var(--bg3)}#sc .agbtn .run{background:var(--acc);color:#071018;font-weight:650}#sc .aglog{background:#0c1118;color:#dbeafe;border:1px solid var(--ln);border-radius:8px;padding:10px;min-height:100px;max-height:190px;overflow:auto;white-space:pre-wrap;font:12px/1.55 ui-monospace,monospace;user-select:text}#sc .agstep{padding:8px 9px;border-radius:7px;background:var(--bg3);margin:5px 0;font-size:12px}#sc .agmuted{color:var(--t2);font-size:11px;line-height:1.45}#sc .aimouse{position:absolute;z-index:9999;left:0;top:0;pointer-events:none;font-size:25px;line-height:1;filter:drop-shadow(0 1px 3px #000);transform:translate3d(24px,24px,0);transition:transform .55s cubic-bezier(.2,.75,.25,1);opacity:0}#sc .aimouse.on{opacity:1}#sc .aimouse:after{content:"EdhyX AI";position:absolute;left:18px;top:16px;font:10px/1.2 system-ui;background:#111d;color:#fff;border:1px solid #ffffff44;border-radius:10px;padding:3px 6px;white-space:nowrap}`);
const uiStyle=H('style',0,D.head,`
#sc{--tkh:48px}
#sc.sc-max{--tkh:clamp(52px,min(7vh,11vw),68px)}
/* ---- ikon desktop: berlabel, mengalir per kolom, ukuran ikut tinggi layar ---- */
#sc .ds{container-type:size}
#sc .icg{position:absolute;inset:0;display:flex;flex-direction:column;flex-wrap:wrap;align-content:flex-start;padding:5px;pointer-events:none;--ih:49px}
#sc.sc-max .icg{--ih:clamp(60px,calc((100vh - 280px)/7),120px)}
@supports (height:1cqh){#sc .icg{--ih:clamp(46px,calc((100cqh - 10px)/7),124px)}}
#sc .icg{--is:calc(var(--ih)*.5);--ifs:max(9px,calc(var(--ih)*.15))}
#sc .ds .ic{position:relative;pointer-events:auto;box-sizing:border-box;flex:none;width:calc(var(--ih)*1.3);height:var(--ih);padding:calc(var(--ih)*.07) 2px 2px;display:flex;flex-direction:column;align-items:center;gap:calc(var(--ih)*.04);border-radius:calc(var(--ih)*.08);border:1px solid transparent;font-size:var(--ifs);line-height:1.12;color:#fff;text-shadow:0 1px 3px #000c;overflow:hidden;cursor:default}
#sc .ds .ic:hover{background:rgba(255,255,255,.12)}
#sc .ds .ic.on{background:rgba(255,255,255,.2);border-color:rgba(255,255,255,.28)}
#sc .ds .ic b{display:flex;align-items:center;justify-content:center;flex:none;width:var(--is);height:var(--is);margin:0;font-size:calc(var(--is)*.82) !important;line-height:1}
#sc .ds .ic svg,#sc .ds .ic img{width:var(--is) !important;height:var(--is) !important;display:block;margin:0}
#sc .ds .ic .il{display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden;max-width:100%;text-align:center;word-break:break-word}
/* ---- taskbar: ikon di tengah, kolom Search, tray ---- */
#sc .tk{height:calc(var(--tkh) + env(safe-area-inset-bottom,0px))}
#sc .tk .tb{width:calc(var(--tkh)*.9);height:calc(var(--tkh)*.84);font-size:calc(var(--tkh)*.46) !important;border-radius:6px;color:var(--t)}
#sc .tk .tb svg{width:calc(var(--tkh)*.5) !important;height:calc(var(--tkh)*.5) !important;display:block}
#sc .tk .tb.sp{gap:8px;color:var(--t2)}
#sc .tk .tb.sp span{display:none;font-size:calc(var(--tkh)*.27);white-space:nowrap}
#sc .tk .tb.sp svg{width:calc(var(--tkh)*.42) !important;height:calc(var(--tkh)*.42) !important}
@media(min-width:700px){#sc .tk .tb.sp{width:clamp(130px,20vw,250px);justify-content:flex-start;padding:0 14px;border-radius:20px;background:rgba(255,255,255,.09);border:1px solid var(--ln);margin:0 4px}#sc .tk .tb.sp span{display:inline}}
@media(max-width:520px){#sc .tk .tb{width:calc(var(--tkh)*.72)}#sc .tk .eng{display:none}#sc .tk .ts{gap:4px}#sc .tk .ts svg{width:calc(var(--tkh)*.32);height:calc(var(--tkh)*.32)}}
#sc .tk .ts{display:flex;align-items:center;gap:calc(var(--tkh)*.14);color:var(--t)}
#sc .tk .ts svg{width:calc(var(--tkh)*.36);height:calc(var(--tkh)*.36);display:block}
#sc .tk .eng{font-size:calc(var(--tkh)*.24);margin-right:calc(var(--tkh)*.08)}
#sc .tk .tclk{font-size:calc(var(--tkh)*.24) !important;line-height:1.3;color:var(--t)}
#sc .pn{bottom:calc(var(--tkh) + 8px + env(safe-area-inset-bottom,0px))}
`);
const APPS={};let wins=[],zi=10,uid=0,curD=1,sc=null,desk,tcen,pn={},clk;
const toast=m=>{const t=H('div',0,sc,esc(m));t.style.cssText='position:absolute;left:50%;bottom:64px;transform:translateX(-50%);background:var(--bg);padding:9px 16px;border-radius:20px;z-index:500;border:1px solid var(--ln);backdrop-filter:blur(20px)';setTimeout(()=>t.remove(),2200)};
const ask=(ti,v,cb,noin)=>{const o=H('div','ov',sc),d=H('div','dg',o,'<b>'+esc(ti)+'</b>'+(noin?'':'<input>')+'<div class=r><button class=n>Batal</button><button class="bt p">OK</button></div>'),i=$('input',d);if(i){i.value=v||'';setTimeout(()=>i.focus(),50)}const ok=()=>{o.remove();cb(i?i.value.trim():1)};$('.p',d).onclick=ok;$('.n',d).onclick=()=>o.remove();if(i)i.onkeydown=e=>{if(e.key==='Enter')ok()}};
const rec=n=>{S.rec=[n].concat(S.rec.filter(x=>x!==n)).slice(0,6);sv()};
function openApp(id,arg){const a=APPS[id];if(!a)return;if(a.one){const w=wins.find(x=>x.app===id);if(w&&!arg){show(w);return}}
const el=H('div','w',desk),W=desk.clientWidth,Hh=desk.clientHeight,small=W<700,n=wins.length%6;
const w={id:++uid,app:id,el,d:curD,min:0,t:a.n};wins.push(w);
el.style.cssText='width:'+Math.min(a.w||560,W-8)+'px;height:'+Math.min(a.h||400,Hh-8)+'px;left:'+Math.max(0,Math.min(40+n*28,W-(a.w||560)))+'px;top:'+(24+n*28)+'px';
el.innerHTML='<div class=tt><span>'+a.i+' '+esc(a.n)+'</span><button class=m>—</button><button class=z>▢</button><button class=x>✕</button></div><div class=wb></div><div class=rz></div>';
if(small)el.classList.add('mx');
w.body=$('.wb',el);w.tt=$('.tt span',el);
$('.x',el).onclick=()=>close(w);$('.m',el).onclick=()=>{w.min=1;el.classList.add('mn');tb()};$('.z',el).onclick=()=>el.classList.toggle('mx');
el.addEventListener('pointerdown',()=>focus(w),true);
const tt=$('.tt',el);tt.ondblclick=()=>el.classList.toggle('mx');
tt.addEventListener('pointerdown',e=>{if(e.target.tagName==='BUTTON')return;const mx=el.classList.contains('mx'),r=desk.getBoundingClientRect();let ox=e.clientX-el.offsetLeft,oy=e.clientY-el.offsetTop;
if(mx){el.classList.remove('mx','sl','sr');ox=el.offsetWidth/2;oy=18;el.style.left=e.clientX-r.left-ox+'px';el.style.top='0px'}el.classList.remove('sl','sr');tt.setPointerCapture(e.pointerId);
const mv=q=>{el.style.left=q.clientX-r.left-(mx?el.offsetWidth/2:ox+0)+(mx?0:r.left)+'px';el.style.top=Math.max(0,q.clientY-r.top-oy+(mx?0:r.top))+'px'};
const up=q=>{tt.removeEventListener('pointermove',mv);tt.removeEventListener('pointerup',up);const x=q.clientX-r.left,y=q.clientY-r.top;if(y<6)el.classList.add('mx');else if(x<6)el.classList.add('sl');else if(x>desk.clientWidth-6)el.classList.add('sr')};
tt.addEventListener('pointermove',mv);tt.addEventListener('pointerup',up)});
$('.rz',el).addEventListener('pointerdown',e=>{e.stopPropagation();const rz=e.target,sx=e.clientX,sy=e.clientY,sw=el.offsetWidth,sh=el.offsetHeight;rz.setPointerCapture(e.pointerId);const mv=q=>{el.style.width=Math.max(240,sw+q.clientX-sx)+'px';el.style.height=Math.max(160,sh+q.clientY-sy)+'px'};const up=()=>{rz.removeEventListener('pointermove',mv);rz.removeEventListener('pointerup',up)};rz.addEventListener('pointermove',mv);rz.addEventListener('pointerup',up)});
try{w.kill=a.fn(w.body,w,arg)}catch(e){w.body.textContent='Error: '+e.message}
focus(w);hidePn();return w}
function focus(w){if(!w)return;w.min=0;w.el.classList.remove('mn');w.el.style.zIndex=++zi;w.top=1;wins.forEach(x=>{if(x!==w)x.top=0});tb()}
function show(w){if(w.d!==curD)setDesk(w.d);focus(w);hidePn()}
function close(w){try{w.kill&&w.kill()}catch(e){}w.el.remove();wins=wins.filter(x=>x!==w);tb()}
function setDesk(n){curD=n;wins.forEach(w=>w.el.classList.toggle('hd',w.d!==n));tb()}
function tb(){wins.forEach(w=>w.el.classList.toggle('hd',w.d!==curD));if(!tcen)return;const pin=['explorer','browser','notepad','terminal','agent'];tcen.innerHTML='';
const st=H('button','tb',tcen,'<svg width=20 height=20 viewBox="0 0 20 20"><path fill="#4cc2ff" d="M0 2.8 8.5 1.6v7.6H0zM9.6 1.5 20 0v9.2H9.6zM0 10.2h8.5v7.6L0 16.6zM9.6 10.2H20V20l-10.4-1.5z"/></svg>');st.onclick=e=>{e.stopPropagation();pan('sm')};
H('button','tb xs sp',tcen,SVI.search+'<span>Search</span>').onclick=e=>{e.stopPropagation();pan('sm');setTimeout(()=>{const i=$('#sq');i&&i.focus()},60)};
H('button','tb',tcen,SVI.tv).onclick=e=>{e.stopPropagation();pan('tv')};
H('button','tb xs',tcen,SVI.wd).onclick=e=>{e.stopPropagation();pan('wd')};
const ids=pin.concat(wins.map(w=>w.app).filter((x,i,a)=>a.indexOf(x)===i&&!pin.includes(x)));
ids.forEach(id=>{const a=APPS[id],ws=wins.filter(w=>w.app===id&&w.d===curD),b=H('button','tb'+(ws.length?' run':'')+(ws.some(w=>w.top&&!w.min)?' act':''),tcen,TBI[id]||a.i);b.title=a.n;if(id==='terminal'){const g=H('button','tb go',tcen,SVI.play);g.title='Jalankan';g.setAttribute('aria-label','Jalankan');g.onclick=e=>{e.stopPropagation();window.scRunBtn()}}b.onclick=e=>{e.stopPropagation();if(!ws.length)return openApp(id);const w=ws[ws.length-1];if(w.top&&!w.min){w.min=1;w.el.classList.add('mn');w.top=0;tb()}else show(w)}});}
function hidePn(){$$('.pn',sc).forEach(p=>p.hidden=true)}
function pan(id){const p=pn[id],was=!p.hidden;hidePn();if(!was){p.hidden=false;(p.up||(()=>{}))()}}
function mk(id,html,up){const p=H('div','pn',sc,html);p.id=id;p.hidden=true;p.up=up;p.addEventListener('pointerdown',e=>e.stopPropagation());pn[id]=p;return p}
const reg=(id,n,i,w,h,fn,one)=>APPS[id]={n,i,w,h,fn,one};
const ICO=n=>n.endsWith('/')?'📁':/\.(png|jpe?g|gif|webp)$/i.test(n)?'🖼️':/\.(txt|md|log|json|js|css|html|csv)$/i.test(n)?'📄':'📎';
reg('explorer','File Explorer','📁',620,420,(b,w,arg)=>{let p=arg?arg.slice():['Documents'],sel=null;b.innerHTML='<div class=tbr><button class=bk>←</button><button class=up>↑</button><input class=ad readonly><button class=nf>📁＋</button><button class=nt2>📄＋</button><button class=rn>Ubah</button><button class=dl>🗑️</button></div><div class=ex><div class=sd></div><div class=fl></div></div>';
const sd=$('.sd',b),fl=$('.fl',b),ad=$('.ad',b);['Desktop','Documents','Pictures','Downloads','Recycle Bin'].forEach(k=>{const x=H('button',0,sd,({Desktop:'🖥️',Documents:'📄',Pictures:'🖼️',Downloads:'⬇️','Recycle Bin':'🗑️'})[k]+' '+k);x.onclick=()=>{p=[k];r()}});
function r(){const d=dirAt(p);if(!d){p=['Documents'];return r()}sel=null;ad.value='Komputer ini › '+p.join(' › ');fl.innerHTML='';Object.keys(d.c).sort((a,b)=>(d.c[b].t==='d')-(d.c[a].t==='d')||a.localeCompare(b)).forEach(k=>{const f=d.c[k],x=H('button',0,fl,'<b>'+(f.t==='d'?'📁':ICO(k))+'</b>'+esc(k));x.onclick=()=>{if(sel===k||matchMedia('(pointer:coarse)').matches&&sel===k)return open(k);sel=k;$$('button',fl).forEach(y=>y.classList.remove('on'));x.classList.add('on')};x.ondblclick=()=>open(k)});if(!Object.keys(d.c).length)fl.innerHTML='<div style="grid-column:1/-1;color:var(--t2);padding:20px">Folder ini kosong. Ketuk file dua kali untuk membuka.</div>'}
function open(k){const d=dirAt(p),f=d.c[k];if(f.t==='d'){p.push(k);r()}else if(/\.(png|jpe?g|gif|webp)$/i.test(k))openApp('photos',f.x);else openApp('notepad',{p:p.slice(),k})}
$('.bk',b).onclick=$('.up',b).onclick=()=>{if(p.length>1){p.pop();r()}};
$('.nf',b).onclick=()=>ask('Nama folder baru','Folder baru',v=>{if(!v)return;const d=dirAt(p);d.c[uniq(d,v)]={t:'d',c:{}};fsv();r()});
$('.nt2',b).onclick=()=>ask('Nama file baru','Dokumen.txt',v=>{if(!v)return;const d=dirAt(p);d.c[uniq(d,v)]={t:'f',x:''};fsv();r()});
$('.rn',b).onclick=()=>{if(!sel)return toast('Pilih item dulu');ask('Ganti nama',sel,v=>{const d=dirAt(p);if(!v||v===sel||d.c[v])return;d.c[v]=d.c[sel];delete d.c[sel];fsv();r()})};
$('.dl',b).onclick=()=>{if(!sel)return toast('Pilih item dulu');const d=dirAt(p),bin=R.c['Recycle Bin'];if(p[0]==='Recycle Bin')ask('Hapus permanen "'+sel+'"?',0,()=>{delete d.c[sel];fsv();r()},1);else{bin.c[uniq(bin,sel)]=d.c[sel];delete d.c[sel];fsv();r();toast('Dipindah ke Recycle Bin')}};
r()});
reg('notepad','Notepad','📝',520,380,(b,w,arg)=>{let loc=arg&&arg.p?{p:arg.p,k:arg.k}:null;b.innerHTML='<div class=tbr><button class=sv>💾 Simpan</button><button class=sa>Simpan sebagai</button><button class=nw>Baru</button><span style="color:var(--t2);font-size:12px" class=in></span></div><textarea class=np spellcheck=false></textarea>';const t=$('.np',b),inf=$('.in',b);
const lab=()=>{inf.textContent=loc?loc.k:'Tanpa judul';w.tt.textContent='📝 '+(loc?loc.k:'Tanpa judul')+' - Notepad'};
if(loc){const f=(dirAt(loc.p)||{c:{}}).c[loc.k];t.value=f?f.x||'':'';rec(loc.k)}lab();
const save=(p,k)=>{const d=dirAt(p);d.c[k]={t:'f',x:t.value};fsv();loc={p,k};lab();toast('Tersimpan: '+k)};
$('.sv',b).onclick=()=>loc?save(loc.p,loc.k):$('.sa',b).click();$('.sa',b).onclick=()=>ask('Simpan di Documents sebagai',loc?loc.k:'Catatan.txt',v=>v&&save(['Documents'],v));$('.nw',b).onclick=()=>{loc=null;t.value='';lab()}});
reg('calc','Calculator','🧮',300,440,b=>{let e='',r='';b.innerHTML='<div class=cs><small></small><span>0</span></div><div class=ca></div>';const sm=$('small',b),sp=$('span',b),g=$('.ca',b);const up=()=>{sm.textContent=r;sp.textContent=e||'0'};
['C','⌫','%','÷','7','8','9','×','4','5','6','−','1','2','3','+','±','0','.','='].forEach(k=>{const x=H('button',/[÷×−+]/.test(k)?'o':k==='='?'e':'',g,k);x.onclick=()=>{if(k==='C'){e='';r=''}else if(k==='⌫')e=e.slice(0,-1);else if(k==='±'){e=e.startsWith('-')?e.slice(1):e?'-'+e:e}else if(k==='='){try{const s=e.replace(/÷/g,'/').replace(/×/g,'*').replace(/−/g,'-').replace(/(\d+(?:\.\d+)?)%/g,'($1/100)');if(!/^[0-9+\-*/().\s]+$/.test(s))throw 0;const v=Function('"use strict";return ('+s+')')();r=e+' =';e=String(+v.toFixed(10))}catch(x){r='Ekspresi tidak valid'}}else e+=k;up()}});up()});
reg('terminal','Terminal','⌨️',600,380,(b,w)=>{let cwd=['Documents'];b.innerHTML='<div class=tm></div>';const t=$('.tm',b),log=s=>{t.insertBefore(D.createTextNode(s+'\n'),line)};const line=H('div',0,t,'<span class=pr></span><input autocapitalize=off autocomplete=off spellcheck=false>'),inp=$('input',line),pr=$('.pr',line);line.style.display='flex';
const P=()=>'C:\\Users\\EdhyX\\'+cwd.join('\\')+'> ';const pp=()=>{pr.textContent=P();pr.style.whiteSpace='pre'};pp();
log('Super Computer [Versi 11.0.26100]\n(c) EdhyX. Ketik "help" untuk daftar perintah.\n');
const run=c=>{log(P()+c);const[a,...r]=c.trim().split(/\s+/),q=r.join(' '),d=dirAt(cwd),cm=a.toLowerCase();if(!cm)return;
if(cm==='help')log('dir cd mkdir type echo del cls date time ver whoami hostname ipconfig ping tasklist taskkill start neofetch exit');
else if(cm==='dir'||cm==='ls'){Object.keys(d.c).forEach(k=>log((d.c[k].t==='d'?'<DIR>   ':'        ')+k));log(Object.keys(d.c).length+' item')}
else if(cm==='cd'){if(q==='..'){if(cwd.length>1)cwd.pop()}else if(d.c[q]&&d.c[q].t==='d')cwd.push(q);else if(dirAt([q]))cwd=[q];else if(q)log('Path tidak ditemukan.')}
else if(cm==='mkdir'||cm==='md'){if(q){d.c[q]={t:'d',c:{}};fsv()}}
else if(cm==='type'||cm==='cat'){const f=d.c[q];f&&f.t==='f'?log(f.x):log('File tidak ditemukan.')}
else if(cm==='echo')log(q);else if(cm==='del'||cm==='rm'){if(d.c[q]){delete d.c[q];fsv()}else log('File tidak ditemukan.')}
else if(cm==='cls'||cm==='clear'){$$('*',t).forEach(()=>0);t.childNodes.forEach(n=>{if(n!==line)n.remove()})}
else if(cm==='date'||cm==='time')log(new Date().toLocaleString('id-ID'));else if(cm==='ver')log('Super Computer [Versi 11.0.26100]');else if(cm==='whoami')log('supercomputer\\edhyx');else if(cm==='hostname')log('SUPER-PC');
else if(cm==='ipconfig')log('Adapter Wi-Fi:\n   Status ........ '+(S.wifi&&!S.air?'Terhubung':'Terputus')+'\n   IPv4 .......... '+(S.wifi?'192.168.1.'+(20+uid):'-'));
else if(cm==='ping'){for(let i=0;i<4;i++)log('Balasan dari '+(q||'127.0.0.1')+': waktu='+(8+Math.random()*30|0)+'ms')}
else if(cm==='tasklist'){wins.forEach(x=>log(('#'+x.id).padEnd(6)+x.t))}else if(cm==='taskkill'){const x=wins.find(y=>y.t.toLowerCase().includes(q.toLowerCase())||'#'+y.id===q);x?(close(x),log('Proses dihentikan.')):log('Proses tidak ditemukan.')}
else if(cm==='start'){const k=Object.keys(APPS).find(i=>i===q.toLowerCase()||APPS[i].n.toLowerCase().includes(q.toLowerCase()));k?openApp(k):log('Aplikasi tidak ditemukan.')}
else if(cm==='neofetch')log('  SUPER-PC\n  OS: Super Computer 11\n  CPU: '+(navigator.hardwareConcurrency||'?')+' core\n  RAM: '+(navigator.deviceMemory||'?')+' GB\n  Resolusi: '+screen.width+'x'+screen.height);
else if(cm==='exit')close(w);else log("'"+a+"' bukan perintah yang dikenali. Ketik help.");pp();t.scrollTop=1e9};
inp.onkeydown=e=>{if(e.key==='Enter'){const v=inp.value;inp.value='';run(v)}};b.onclick=()=>inp.focus();setTimeout(()=>inp.focus(),80)});
reg('taskmgr','Task Manager','📊',460,420,(b,w)=>{b.innerHTML='<div class=st></div>';const c=$('.st',b);let load=0,last=performance.now(),hist=[];const tick=setInterval(()=>{const n=performance.now(),dr=Math.max(0,n-last-1000);last=n;load=Math.min(100,Math.round(dr/10+wins.length*2+Math.random()*6));hist.push(load);if(hist.length>40)hist.shift();draw()},1000);
const draw=()=>{const m=performance.memory,bat=window.__scB;c.innerHTML='<h3>Kinerja</h3><div class=cd>CPU ('+(navigator.hardwareConcurrency||'?')+' core): <b>'+load+'%</b><div class=bar><i style="width:'+load+'%"></i></div><svg width="100%" height=50 viewBox="0 0 40 50" preserveAspectRatio=none><polyline fill=none stroke="'+S.acc+'" stroke-width=1 points="'+hist.map((v,i)=>i+','+(50-v/2)).join(' ')+'"/></svg></div><div class=cd>Memori: <b>'+(m?(m.usedJSHeapSize/1048576|0)+' MB terpakai dari '+(m.jsHeapSizeLimit/1048576|0)+' MB':(navigator.deviceMemory||'?')+' GB (perkiraan)')+'</b><div class=bar><i style="width:'+(m?Math.min(100,m.usedJSHeapSize/m.jsHeapSizeLimit*100):30)+'%"></i></div></div><div class=cd>Baterai: <b>'+(bat?Math.round(bat.level*100)+'%'+(bat.charging?' ⚡':''):'tidak tersedia')+'</b></div><div class=cd>Jaringan: <b>'+(navigator.onLine?'Online':'Offline')+(navigator.connection?' · '+navigator.connection.effectiveType:'')+'</b></div><h3>Proses ('+wins.length+')</h3>';wins.forEach(x=>{const r=H('div','cd',c,'<span>'+APPS[x.app].i+' '+esc(x.t)+' <small style="color:var(--t2)">#'+x.id+'</small></span><button class=bt>Akhiri</button>');$('button',r).onclick=()=>{close(x);if(x===w)return}})};draw();return()=>clearInterval(tick)},1);
reg('settings','Pengaturan','⚙️',560,440,b=>{b.innerHTML='<div class=st></div>';const c=$('.st',b);const r=()=>{c.innerHTML='<h3>Personalisasi · Tema</h3><button class="bt'+(S.dark?'':' p')+'" data-m=0>Terang</button> <button class="bt'+(S.dark?' p':'')+'" data-m=1>Gelap</button><h3>Warna aksen</h3>'+ACC.map(a=>'<span class="sw'+(S.acc===a?' on':'')+'" data-a="'+a+'" style="background:'+a+'"></span>').join('')+'<h3>Mouse</h3><button class="bt'+(S.mm===0?' p':'')+'" data-mm=0>Otomatis (bot)</button> <button class="bt'+(S.mm===0?'':' p')+'" data-mm=1>Manual (saya)</button><div class=agmuted style="margin-top:6px">Otomatis: kursor digerakkan bot. Manual: kursor bisa kamu geser sendiri.</div><h3>Latar belakang</h3>'+WALL.map((a,i)=>'<span class="wt'+(S.wall===i?' on':'')+'" data-w='+i+' style="background:'+a+'"></span>').join('')+'<h3>Sistem</h3><div class=cd>Kecerahan <input type=range min=30 max=100 value='+S.br+' class=br></div><h3>Tentang</h3><div class=cd>Super Computer 11 · EdhyX<br>CPU: '+(navigator.hardwareConcurrency||'?')+' core · RAM: '+(navigator.deviceMemory||'?')+' GB<br>Layar: '+screen.width+'×'+screen.height+'<br>File tersimpan lokal di perangkat.</div><button class=bt data-r=1>Reset Super Computer</button>'};
c.onclick=e=>{const t=e.target;if(t.dataset.m!=null)S.dark=+t.dataset.m;else if(t.dataset.a)S.acc=t.dataset.a;else if(t.dataset.mm!=null)S.mm=+t.dataset.mm;else if(t.dataset.w!=null)S.wall=+t.dataset.w;else if(t.dataset.r){ask('Hapus semua file & pengaturan Super Computer?',0,()=>{try{localStorage.removeItem('scFS');localStorage.removeItem('scS')}catch(e){}toast('Direset. Buka ulang Super Computer.');shut()},1);return}else return;sv();theme();r()};c.oninput=e=>{if(e.target.className==='br'){S.br=+e.target.value;sv();theme()}};r()},1);
reg('paint','Paint','🎨',520,460,b=>{b.innerHTML='<div class=tbr><input type=color value="#e81123"><input type=range min=1 max=40 value=4 style="max-width:90px"><button class=er>Penghapus</button><button class=cl>Bersihkan</button><button class=sv>💾 Simpan</button></div><div style="flex:1;overflow:auto;padding:6px"><canvas width=800 height=560></canvas></div>';const cv=$('canvas',b),x=cv.getContext('2d'),col=$('input[type=color]',b),sz=$('input[type=range]',b);let er=0,dn=0;x.fillStyle='#fff';x.fillRect(0,0,800,560);x.lineCap='round';x.lineJoin='round';
const pt=e=>{const r=cv.getBoundingClientRect();return[(e.clientX-r.left)*cv.width/r.width,(e.clientY-r.top)*cv.height/r.height]};cv.onpointerdown=e=>{dn=1;cv.setPointerCapture(e.pointerId);const[a,c]=pt(e);x.beginPath();x.moveTo(a,c);x.strokeStyle=er?'#fff':col.value;x.lineWidth=sz.value;x.lineTo(a+.1,c);x.stroke()};cv.onpointermove=e=>{if(!dn)return;const[a,c]=pt(e);x.lineTo(a,c);x.stroke()};cv.onpointerup=()=>dn=0;
$('.er',b).onclick=e=>{er=!er;e.target.style.background=er?'var(--acc)':''};$('.cl',b).onclick=()=>{x.fillStyle='#fff';x.fillRect(0,0,800,560)};$('.sv',b).onclick=()=>ask('Simpan ke Pictures sebagai','Gambar.png',v=>{if(!v)return;const d=R.c.Pictures;d.c[uniq(d,v)]={t:'f',x:cv.toDataURL('image/png')};fsv();toast('Tersimpan di Pictures')})});
reg('photos','Foto','🖼️',480,380,(b,w,src)=>{const pics=Object.entries(R.c.Pictures.c).filter(([k,f])=>f.t==='f'&&String(f.x).startsWith('data:image'));b.innerHTML='<div style="flex:1;display:flex;align-items:center;justify-content:center;background:#000;overflow:auto">'+(src?'<img style="max-width:100%;max-height:100%" src="'+src+'">':'<span style="color:#aaa">Belum ada foto. Gambar dari Paint atau Kamera akan muncul di Pictures.</span>')+'</div>';if(!src&&pics.length){$('div',b).innerHTML='<div style="display:flex;flex-wrap:wrap;gap:4px;padding:4px;width:100%">'+pics.map(([k,f])=>'<img style="width:110px;height:80px;object-fit:cover" src="'+f.x+'">').join('')+'</div>'}});
reg('camera','Kamera','📷',420,420,(b,w)=>{b.innerHTML='<video autoplay playsinline muted></video><div class=tbr style="justify-content:center"><button class="bt p">📸 Ambil foto</button></div>';const v=$('video',b);let s;navigator.mediaDevices&&navigator.mediaDevices.getUserMedia?navigator.mediaDevices.getUserMedia({video:true}).then(m=>{s=m;v.srcObject=m}).catch(()=>toast('Izin kamera ditolak')):toast('Kamera tidak didukung');$('button',b).onclick=()=>{if(!v.videoWidth)return;const c=H('canvas');c.width=v.videoWidth;c.height=v.videoHeight;c.getContext('2d').drawImage(v,0,0);const d=R.c.Pictures;d.c[uniq(d,'Foto.jpg')]={t:'f',x:c.toDataURL('image/jpeg',.85)};fsv();toast('Tersimpan di Pictures')};return()=>s&&s.getTracks().forEach(t=>t.stop())},1);
reg('browser','Browser','🌐',620,440,b=>{b.innerHTML='<div class=tbr><input placeholder="Cari atau ketik alamat web" class=u><button class=go>Buka</button><button class=ex2>↗ Tab baru</button></div><div style="padding:20px;color:var(--t2)" class=nt3>Ketik alamat lalu Buka. Sebagian situs (Google, YouTube, dll) menolak ditampilkan di dalam bingkai — pakai ↗ Tab baru.</div>';const u=$('.u',b),url=()=>{let v=u.value.trim();if(!v)return'';return/^https?:\/\//.test(v)?v:/\.\w{2,}/.test(v)&&!/\s/.test(v)?'https://'+v:'https://duckduckgo.com/?q='+encodeURIComponent(v)};
$('.go',b).onclick=()=>{const v=url();if(!v)return;let f=$('iframe',b);if(!f){$('.nt3',b).remove();f=H('iframe',0,b)}f.src=v};u.onkeydown=e=>{if(e.key==='Enter')$('.go',b).click()};$('.ex2',b).onclick=()=>{const v=url();v&&window.open(v,'_blank')}});
let agentMouseEl=null,agentRunId=0;
function moveAgentMouse(x,y){
if(!desk)return;
if(S.mm===0&&window.scMoveTo&&sc){const r=desk.getBoundingClientRect(),s0=sc.getBoundingClientRect();const px=Math.max(8,Math.min(r.width-30,x==null?r.width*.55:x)),py=Math.max(8,Math.min(r.height-30,y==null?r.height*.48:y));if(agentMouseEl)agentMouseEl.classList.remove('on');window.scMoveTo(px+r.left-s0.left,py+r.top-s0.top);return}
if(!agentMouseEl||!agentMouseEl.isConnected)agentMouseEl=H('div','aimouse',desk,'🖱️');
agentMouseEl.classList.add('on');
const r=desk.getBoundingClientRect();
const px=Math.max(8,Math.min(r.width-30,x==null?r.width*.55:x));
const py=Math.max(8,Math.min(r.height-30,y==null?r.height*.48:y));
agentMouseEl.style.transform='translate3d('+px+'px,'+py+'px,0)';
}
const agentAliases={word:['word','dokumen word'],sheets:['excel','spreadsheet','lembar kerja'],slides:['powerpoint','presentasi','slide'],calendar:['kalender'],downloads:['unduhan','downloads'],store:['store','toko aplikasi'],browser:['browser','peramban'],explorer:['file explorer','explorer','berkas','file'],notepad:['notepad','catatan'],terminal:['terminal'],calc:['calculator','kalkulator'],paint:['paint'],photos:['foto','photos'],camera:['kamera','camera'],clock:['jam','clock'],taskmgr:['task manager','taskmgr'],settings:['pengaturan','settings'],about:['this pc','tentang pc'],artefak:['artefak','artifact','artifacts']};
reg('agent','EdhyX Agent AI','🤖',640,540,(b,w)=>{
b.innerHTML='<div class=ag><div class=aghead><span style="font-size:32px">🤖</span><div><b>EdhyX Autonomous Agent</b><div class=agmuted>Mouse AI · Browser · File · Coding · Terminal · Dokumen · Research</div></div><span style="margin-left:auto;font-size:11px;color:var(--t2)" class=agstate>Siap</span></div><div><b style="font-size:13px">Instruksi pekerjaan</b><textarea class=agprompt placeholder="Contoh: buat dokumen Catatan.txt isi Rencana proyek EdhyX\nContoh: buka browser\nContoh: buka folder Documents\nContoh: gambar pemandangan\nContoh: tabel excel Nama,Nilai | Budi,80 | Sari,90\nContoh: buat folder Proyek\nContoh: cari berita AI terbaru"></textarea></div><div class=agbtn><button class="run">▶ Jalankan tugas</button><button class=stop>■ Hentikan</button><button class=clear>Hapus log</button></div><div><b style="font-size:13px">Langkah kerja</b><div class=agsteps><div class=agmuted>Belum ada tugas.</div></div></div><div><b style="font-size:13px">Log aktivitas</b><div class=aglog>EdhyX Agent siap. Berikan instruksi untuk memulai.\n</div></div><div class=agmuted>Mode saat ini menjalankan aksi lokal pada Super Computer virtual. Mouse yang terlihat adalah kursor simulasi. Browser dapat membuka halaman, tetapi tidak dapat membaca atau mengklik isi situs lintas-domain secara otomatis. Terminal hanya menjalankan perintah virtual yang diizinkan. Koneksi model AI/backend Cloudflare belum dikonfigurasi di modul ini.</div></div>';
const prompt=$('.agprompt',b),log=$('.aglog',b),steps=$('.agsteps',b),state=$('.agstate',b),run=$('.run',b);let stopped=false,busy=false;
const say=t=>{log.textContent+=(t+'\n');log.scrollTop=log.scrollHeight};
const setSteps=a=>{steps.innerHTML='';a.forEach((x,i)=>H('div','agstep',steps,(i+1)+'. '+esc(x)))};
const wait=ms=>new Promise(r=>setTimeout(r,ms));
const mouse=async()=>{moveAgentMouse(desk.clientWidth*.43,desk.clientHeight*.3);await wait(300);moveAgentMouse(desk.clientWidth*.6,desk.clientHeight*.48);await wait(300)};
const appFor=q=>{q=q.toLowerCase();for(const [id,names] of Object.entries(agentAliases))if(names.some(n=>q.includes(n)))return id;return null};
const execute=async()=>{
if(busy)return;const raw=prompt.value.trim();if(!raw){toast('Tulis instruksi terlebih dahulu');return}
busy=true;stopped=false;const runId=++agentRunId;run.disabled=true;state.textContent='Menganalisis';log.textContent='';steps.innerHTML='';
const check=()=>{if(stopped||runId!==agentRunId)throw new Error('Tugas dihentikan')};
const doStep=async(label,fn,hum)=>{check();H('div','agstep',steps,(steps.children.length+1)+'. '+esc(label));say('▶ '+label);state.textContent=label;if(!hum)await mouse();check();const out=await fn();say('✓ '+(out||label));await wait(250);check()};
try{
window.scHuman&&(window.scHuman.chk=check);
let m;
const HM=window.scHuman;
const artBuka=async()=>{let w;await doStep('Klik ikon Artefak di desktop',async()=>{w=await HM.bukaApp('artefak');if(!w)throw new Error('Aplikasi Artefak gagal dibuka');return 'Aplikasi Artefak terbuka'},1);return w};
const artForm=async(w,judul,jenis,kode)=>{let d;
await doStep('Klik tombol ＋ Baru',async()=>{await HM.click($('.nw',w.body));await wait(300);const o=[...sc.querySelectorAll('.ov')].pop();d=o&&o.querySelector('.akd');if(!d)throw new Error('Formulir artefak tidak muncul');return 'Formulir terbuka'},1);
await doStep('Mengetik judul '+judul,async()=>{await HM.click($('.aj',d));await HM.type($('.aj',d),judul,{budget:6000});return judul},1);
if(jenis)await doStep('Memilih jenis '+jenis,async()=>{await HM.pilih($('.at',d),jenis);return jenis},1);
await doStep('Klik kolom kode lalu mengetik kodenya',async()=>{const ta=$('.ak',d);await HM.click(ta);await HM.type(ta,kode,{budget:30000});return kode.length+' huruf'},1);
await doStep('Klik Simpan & buka',async()=>{await HM.click($('.p',d));await wait(600);const r=window.scArtefakCari(judul);if(!r)throw new Error('Artefak belum tersimpan');return 'Artefak "'+r.judul+'" tersimpan (v'+r.n+') dan dibuka'},1)};
const artBersih=()=>{[...sc.querySelectorAll('.ov')].forEach(x=>{if(x.querySelector('.akd'))x.remove()})};
const openId=appFor(raw.replace(/^(buka|jalankan|open)\s+/i,''));
let fp=null,fh=null;
if((m=raw.match(/^(?:buka|open|masuk(?:\s+ke)?|lihat|tampilkan isi)\s+(?:folder|map|direktori)\s+([\s\S]+)$/i))&&HM&&(fp=HM.resolve(m[1],'d'))){
let w;
await doStep('Membuka File Explorer (klik ikon)',async()=>{w=await HM.bukaApp('explorer');if(!w)throw new Error('File Explorer gagal dibuka');return 'File Explorer terbuka'},1);
await doStep('Klik '+fp[0]+' di panel kiri',async()=>{await HM.klikRoot(w,fp[0]);return fp[0]+' terbuka'},1);
for(const part of fp.slice(1))await doStep('Klik dua kali folder '+part,async()=>{await HM.bukaItem(w,part);return 'Folder '+part+' terbuka'},1);
say('📂 Sekarang di: '+fp.join(' › '));
}else if(!openId&&HM&&(m=raw.match(/^(?:buka|open)\s+([\s\S]+)$/i))&&!/^(?:file|berkas|artefak)\s/i.test(m[1])&&(fp=HM.resolve(m[1],'d'))){
let w;
await doStep('Membuka File Explorer (klik ikon)',async()=>{w=await HM.bukaApp('explorer');if(!w)throw new Error('File Explorer gagal dibuka');return 'File Explorer terbuka'},1);
await doStep('Klik '+fp[0]+' di panel kiri',async()=>{await HM.klikRoot(w,fp[0]);return fp[0]+' terbuka'},1);
for(const part of fp.slice(1))await doStep('Klik dua kali folder '+part,async()=>{await HM.bukaItem(w,part);return 'Folder '+part+' terbuka'},1);
say('📂 Sekarang di: '+fp.join(' › '));
}else if(HM&&(m=raw.match(/^(?:buka|open)\s+(?:file|berkas|dokumen)\s+([\s\S]+)$/i))&&(fh=HM.resolve(m[1],'f'))){
let w;
await doStep('Membuka File Explorer (klik ikon)',async()=>{w=await HM.bukaApp('explorer');if(!w)throw new Error('File Explorer gagal dibuka');return 'File Explorer terbuka'},1);
await doStep('Klik '+fh.path[0]+' di panel kiri',async()=>{await HM.klikRoot(w,fh.path[0]);return fh.path[0]+' terbuka'},1);
for(const part of fh.path.slice(1))await doStep('Klik dua kali folder '+part,async()=>{await HM.bukaItem(w,part);return 'Folder '+part+' terbuka'},1);
await doStep('Klik dua kali file '+fh.key,async()=>{await HM.bukaItem(w,fh.key);return fh.key+' dibuka'},1);
}else if(HM&&(m=raw.match(/^(?:tolong\s+)?(?:gambar|gambarkan|lukis|lukiskan|menggambar)\s+([\s\S]+)$/i))){
let spec=m[1],svn=null;{const ms=spec.match(/^([\s\S]+?)\s+(?:lalu\s+)?simpan(?:\s+sebagai)?\s+(\S+)$/i);if(ms){spec=ms[1];svn=ms[2]}}
const kc=/\b(?:kucing|kitten|cat)\b/i.test(spec);const nb=kc?{list:[]}:HM.namaBentuk(spec.replace(/\s+di\s+paint\b/i,'').replace(/\b(?:baru|bersih)\b/ig,''));if(nb.err)throw new Error(nb.err);
let w;
await doStep('Klik ikon Paint di desktop',async()=>{w=await HM.bukaApp('paint');if(!w)throw new Error('Paint gagal dibuka');return 'Paint terbuka'},1);
await doStep('Menyiapkan kanvas',async()=>{if(/\b(baru|bersih)/i.test(raw))await HM.click($('.cl',w.body));await wait(250);return 'Kanvas siap'},1);
const rc=kc?[]:HM.rancang(nb.list,HM.kanvas(w.body));
if(kc)await doStep('Menggambar 2 kucing 3D di Paint',async()=>{await HM.kucing(w,say);return 'Gambar kucing selesai'},1);
for(const r of rc)await doStep('Menggambar '+r.nama+' dengan kursor',async()=>{await HM.paint(w.body,r.strokes);return r.nama+' selesai'},1);
if(svn){let nm=svn.replace(/[\\/:*?"<>|]/g,'_');if(!/\.[a-z0-9]{1,5}$/i.test(nm))nm+='.png';const before=Object.keys(R.c.Pictures.c);
await doStep('Klik tombol Simpan',async()=>{await HM.click($('.sv',w.body));return 'kotak nama muncul'},1);
await doStep('Mengetik nama file '+nm,async()=>{await HM.dialog(nm);const nk=Object.keys(R.c.Pictures.c).find(k=>!before.includes(k));if(!nk)throw new Error('Gambar belum tersimpan');return 'Tersimpan di Pictures/'+nk},1)}
}else if(HM&&(m=raw.match(/^(?:tolong\s+)?(?:(?:isi|buat|tulis|bikin)\s+(?:tabel\s+)?|tabel\s+)(?:excel|spreadsheet|lembar kerja)\s+([\s\S]+)$/i))){
let spec=m[1],svn=null;{const ms=spec.match(/^([\s\S]+?)\s+(?:lalu\s+)?simpan(?:\s+sebagai)?\s+(\S+)$/i);if(ms){spec=ms[1];svn=ms[2]}}
const colL='ABCDEF',cells=[];
if(/(^|[;\n])\s*[A-Fa-f]\d{1,3}\s*=/.test(spec)){spec.split(/[;\n]/).forEach(x=>{const mc=x.match(/^\s*([A-Fa-f])(\d{1,3})\s*=([\s\S]*)$/);if(mc&&mc[3].trim()!=='')cells.push({r:+mc[2],c:colL.indexOf(mc[1].toUpperCase()),t:mc[3].trim()})})}
else spec.split(/\s*[|;\n]\s*/).forEach((row,i)=>row.split(',').forEach((v,j)=>{if(v.trim()!==''&&j<6)cells.push({r:i+1,c:j,t:v.trim()})}));
if(!cells.length)throw new Error('Isi tabel kosong. Contoh: isi excel A1=Nama; B1=Nilai; A2=Budi; B2=80 atau tabel excel Nama,Nilai | Budi,80 | Sari,90');
if(cells.some(x=>x.r<1||x.r>100))throw new Error('Baris maksimal 100');if(cells.length>60)throw new Error('Maksimal 60 sel per perintah');
let w;
await doStep('Klik ikon Excel',async()=>{w=await HM.bukaApp('sheets');if(!w)throw new Error('Excel gagal dibuka');return 'Excel terbuka'},1);
for(const ce of cells)await doStep('Klik sel '+colL[ce.c]+ce.r+' lalu ketik "'+ce.t.slice(0,30)+'"',async()=>{
for(let g=0;g<100&&w.body.querySelectorAll('tbody tr').length<ce.r;g++)await HM.click($('.add',w.body));
const inp=w.body.querySelector('input[data-r="'+ce.r+'"][data-c="'+ce.c+'"]');if(!inp)throw new Error('Sel tidak ditemukan');
await HM.click(inp);inp.value='';await HM.type(inp,ce.t,{budget:4000});return 'terisi'},1);
if(cells.some(x=>x.t.startsWith('=')))await doStep('Klik tombol Σ Hitung',async()=>{await HM.click($('.calc',w.body));await wait(200);const t=$('.msg',w.body).textContent;say('🧮 '+t);return t||'selesai'},1);
if(svn){let nm=svn.replace(/[\\/:*?"<>|]/g,'_');if(!/\.[a-z0-9]{1,5}$/i.test(nm))nm+='.json';const before=Object.keys(R.c.Documents.c);
await doStep('Klik tombol Simpan',async()=>{await HM.click($('.sv',w.body));return 'kotak nama muncul'},1);
await doStep('Mengetik nama file '+nm,async()=>{await HM.dialog(nm);const nk=Object.keys(R.c.Documents.c).find(k=>!before.includes(k));if(!nk)throw new Error('Spreadsheet belum tersimpan');return 'Tersimpan di Documents/'+nk},1)}
}else if((m=raw.match(/^(?:buat|bikin|buatkan)\s+artefak\s+(?:(html|react|markdown|svg|mermaid)\s+)?(.+?)\s+(?:isi|kode)\s+([\s\S]+)$/i))){
let rec=null,okA=false;
if(HM){try{const w=await artBuka();await artForm(w,m[2].trim(),m[1]||'',m[3]);okA=true}catch(e){artBersih();if(/dihentikan/.test(e.message))throw e;say('⚠ Jalur mouse gagal ('+e.message+'), memakai cara langsung')}}
if(!okA){
await doStep('Menyimpan artefak '+m[2].trim(),async()=>{rec=window.scArtefakSimpan(m[2],m[1]||'',m[3]);return 'Artefak "'+rec.judul+'" tersimpan (v'+rec.n+')'});
await doStep('Membuka artefak',async()=>{openApp('artefak');window.scArtefakBuka(rec);return 'Tampilan artefak dibuka'});}
}else if((m=raw.match(/^(?:ubah|edit|revisi)\s+artefak\s+(.+?)\s+cari\s+([\s\S]+?)\s+ganti\s+([\s\S]*)$/i))){
let rec=null,okA=false;
const r0=HM&&window.scArtefakCari(m[1]);
if(HM){if(!r0)throw new Error('Artefak tidak ditemukan');const k0=r0.v[r0.v.length-1].k,c0=String(m[2]),n0=c0?k0.split(c0).length-1:0;if(!c0)throw new Error('Teks yang dicari kosong');if(n0===0)throw new Error('Teks "'+c0.slice(0,40)+'" tidak ada di artefak');if(n0>1)throw new Error('Teks "'+c0.slice(0,40)+'" muncul '+n0+' kali; perpanjang agar unik');
try{const w=await artBuka();await artForm(w,r0.judul,r0.jenis,k0.replace(c0,()=>String(m[3])));okA=true}catch(e){artBersih();if(/dihentikan/.test(e.message))throw e;say('⚠ Jalur mouse gagal ('+e.message+'), memakai cara langsung')}}
if(!okA){
await doStep('Mengubah artefak '+m[1].trim(),async()=>{rec=window.scArtefakUbah(m[1],m[2],m[3]);return 'Artefak diperbarui (v'+rec.n+')'});
await doStep('Membuka artefak',async()=>{window.scArtefakBuka(rec);return 'Tampilan artefak dibuka'});}
}else if(/^(?:daftar|lihat|tampilkan)\s+artefak\s*$/i.test(raw)){
if(HM)await artBuka();
await doStep('Membaca daftar artefak',async()=>{const X=window.XA2;const l=X?X.REG.slice().sort((a,c)=>c.t-a.t):[];say(l.length?l.map(r=>r.id+' · '+r.judul+' ('+X.LBL[r.jenis]+', v'+r.n+')').join('\n'):'Belum ada artefak.');openApp('artefak');return l.length+' artefak'});
}else if((m=raw.match(/^(?:buka|jalankan|open)\s+artefak\s+(.+)$/i))){
const rA=window.scArtefakCari(m[1]);if(!rA)throw new Error('Artefak tidak ditemukan');
let okB=false;
if(HM){try{const w=await artBuka();await doStep('Klik artefak '+rA.judul+' di daftar',async()=>{await wait(1300);const c=$$('.akc',w.body).find(x=>{const b=$('b',x);return b&&b.textContent===rA.judul});if(!c)throw new Error('Kartu artefak tidak terlihat');await HM.click(c);return 'Artefak dibuka'},1);okB=true}catch(e){if(/dihentikan/.test(e.message))throw e;say('⚠ Jalur mouse gagal ('+e.message+'), memakai cara langsung')}}
if(!okB)await doStep('Membuka artefak '+m[1].trim(),async()=>{openApp('artefak');window.scArtefakBuka(rA);return 'Artefak dibuka'});
}else if(/^(buka|jalankan|open)\s+/i.test(raw)&&openId){
if(HM){
await doStep('Menggerakkan kursor ke '+APPS[openId].n+' lalu klik',async()=>{const w=await HM.bukaApp(openId);if(!w)throw new Error(APPS[openId].n+' gagal dibuka');return APPS[openId].n+' terbuka di desktop virtual'},1);
}else{
setSteps(['Gerakkan mouse ke desktop','Buka aplikasi '+APPS[openId].n]);
await doStep('Menggerakkan mouse ke area aplikasi',async()=> 'Kursor AI bergerak');
await doStep('Membuka '+APPS[openId].n,async()=>{openApp(openId);return APPS[openId].n+' terbuka di desktop virtual'});}
}else if((m=raw.match(/^(?:buat|bikin)\s+(?:folder)\s+(.+)$/i))){
let name=m[1].trim().slice(0,80),fpath=['Documents'];if(!name)throw new Error('Nama folder kosong');
{const mm2=name.match(/^(.+?)\s+(?:di|dalam|pada)\s+(.+)$/i);if(mm2&&HM){const q=HM.resolve(mm2[2],'d');if(q){name=mm2[1].trim();fpath=q}}}
let okH=false;
if(HM){try{
let w;
await doStep('Membuka File Explorer (klik ikon)',async()=>{w=await HM.bukaApp('explorer');if(!w)throw new Error('File Explorer gagal dibuka');return 'File Explorer terbuka'},1);
await doStep('Klik '+fpath[0]+' di panel kiri',async()=>{await HM.klikRoot(w,fpath[0]);return fpath[0]+' terbuka'},1);
for(const part of fpath.slice(1))await doStep('Klik dua kali folder '+part,async()=>{await HM.bukaItem(w,part);return 'Folder '+part+' terbuka'},1);
const before=Object.keys((dirAt(fpath)||{c:{}}).c);
await doStep('Klik tombol Folder baru',async()=>{await HM.click($('.nf',w.body));return 'Kotak nama folder muncul'},1);
await doStep('Mengetik nama folder '+name,async()=>{await HM.dialog(name);return 'Nama diketik dan OK ditekan'},1);
const nk=Object.keys(dirAt(fpath).c).filter(k=>!before.includes(k))[0];if(!nk)throw new Error('Folder belum terbentuk');
say('📁 Folder dibuat: '+fpath.join('/')+'/'+nk);okH=true;
}catch(e){if(/dihentikan/.test(e.message))throw e;say('⚠ Jalur mouse gagal ('+e.message+'), memakai cara langsung')}}
if(!okH){
await doStep('Membuat folder '+name,async()=>{const d=dirAt(fpath)||R.c.Documents;d.c[uniq(d,name)]={t:'d',c:{}};fsv();return 'Folder tersimpan di '+fpath.join('/')+'/'+name});
openApp('explorer',fpath);}
}else if((m=raw.match(/^(?:buat|bikin|tulis)\s+(?:dokumen|file|catatan)\s+(.+?)(?:\s+isi\s+([\s\S]+))?$/i))){
let name=m[1].trim().replace(/[\\/:*?"<>|]/g,'_').slice(0,80);if(!/\.[a-z0-9]{1,8}$/i.test(name))name+='.txt';const content=(m[2]||'Dokumen dibuat oleh EdhyX Agent AI.').trim().slice(0,50000);
let okD=false;
if(HM){try{
let w,nw,nk;
await doStep('Membuka File Explorer (klik ikon)',async()=>{w=await HM.bukaApp('explorer');if(!w)throw new Error('File Explorer gagal dibuka');return 'File Explorer terbuka'},1);
await doStep('Klik Documents di panel kiri',async()=>{await HM.klikRoot(w,'Documents');return 'Documents terbuka'},1);
const before=Object.keys(R.c.Documents.c);
await doStep('Klik tombol File baru',async()=>{await HM.click($('.nt2',w.body));return 'Kotak nama file muncul'},1);
await doStep('Mengetik nama file '+name,async()=>{await HM.dialog(name);return 'Nama diketik dan OK ditekan'},1);
nk=Object.keys(R.c.Documents.c).filter(k=>!before.includes(k))[0];if(!nk)throw new Error('File belum terbentuk');
await doStep('Klik dua kali '+nk+' untuk membukanya',async()=>{await HM.bukaItem(w,nk);await wait(400);nw=HM.latest('notepad');if(!nw)throw new Error('Notepad tidak terbuka');return 'Notepad terbuka'},1);
await doStep('Mengklik area ketik lalu mengetik isi dokumen',async()=>{const ta=$('.np',nw.body);await HM.click(ta);await HM.type(ta,content,{budget:30000});return 'Isi diketik ('+content.length+' huruf)'},1);
await doStep('Klik tombol Simpan',async()=>{await HM.click($('.sv',nw.body));await wait(300);const f=R.c.Documents.c[nk];if(!f||f.x!==$('.np',nw.body).value)throw new Error('Penyimpanan belum terkonfirmasi');return 'Tersimpan di Documents/'+nk},1);
okD=true;
}catch(e){if(/dihentikan/.test(e.message))throw e;say('⚠ Jalur mouse gagal ('+e.message+'), memakai cara langsung')}}
if(!okD){
await doStep('Menyimpan dokumen '+name,async()=>{const d=R.c.Documents;d.c[uniq(d,name)]={t:'f',x:content};fsv();return 'Dokumen tersimpan di Documents'});
await doStep('Membuka dokumen di Notepad',async()=>{openApp('notepad',{p:['Documents'],k:name});return 'Notepad dibuka'});}
}else if((m=raw.match(/^(?:baca|bacakan|tampilkan)\s+(?:file|dokumen)\s+(.+)$/i))){
const name=m[1].trim();await doStep('Membaca '+name,async()=>{const f=R.c.Documents.c[name]||R.c.Desktop.c[name];if(!f||f.t!=='f')throw new Error('File tidak ditemukan di Documents atau Desktop');say(String(f.x||'').slice(0,4000));return 'Isi file ditampilkan pada log'});
}else if((m=raw.match(/^(?:cari|riset|telusuri)\s+([\s\S]+)$/i))){
const q=m[1].trim();
if(HM&&window.scCariWeb){await doStep('Klik ikon Browser, klik kolom alamat, ketik, lalu klik Buka: '+q,async()=>{const r=await window.scCariWeb(q);return r||'Pencarian dibuka'},1)}
else await doStep('Membuka browser untuk pencarian: '+q,async()=>{const x=openApp('browser');if(!x)throw new Error('Browser gagal dibuka');const u=$('.u',x.body);u.value='https://duckduckgo.com/?q='+encodeURIComponent(q);$('.go',x.body).click();return 'Halaman pencarian dibuka. Baca hasilnya di jendela Browser'});
}else if((m=raw.match(/^(?:jalankan perintah|terminal)\s+(.+)$/i))){
const cmds=m[1].trim().split(/\s*(?:&&|;)\s*/).filter(Boolean);
await doStep('Menjalankan di Terminal: '+cmds.join(' → '),async()=>{let x;if(HM){x=await HM.bukaApp('terminal')}if(!x){x=wins.find(y=>y.app==='terminal');if(x)show(x);else x=openApp('terminal')}const inp=$('input',x.body);if(HM)await HM.click(inp);for(const c of cmds){check();inp.value='';if(HM)await HM.type(inp,c,{budget:8000});else for(const ch of c){inp.value+=ch;await wait(25)}await wait(150);inp.dispatchEvent(new KeyboardEvent('keydown',{key:'Enter',bubbles:true}));await wait(300)}return cmds.length+' perintah dijalankan di Terminal'});
}else if((m=raw.match(/^(?:buat kode|simpan kode)\s+([\w.-]+)\s+isi\s+([\s\S]+)$/i))){
let name=m[1];if(!/\.(html|css|js|json|py|txt)$/i.test(name))name+='.js';const code=m[2].slice(0,50000);
await doStep('Menyimpan file kode '+name,async()=>{R.c.Documents.c[uniq(R.c.Documents,name)]={t:'f',x:code};fsv();return 'Kode tersimpan di Documents'});
await doStep('Membuka kode di Notepad',async()=>{openApp('notepad',{p:['Documents'],k:name});return 'File kode dibuka'});
}else{
throw new Error('Instruksi belum dikenali. Contoh: “buka browser”, “cari berita AI terbaru”, “buat dokumen Catatan.txt isi Halo EdhyX”, “buat folder Proyek”, atau “terminal help”.');
}
state.textContent='Selesai';say('✓ Tugas selesai.');
}catch(e){state.textContent=stopped?'Dihentikan':'Perlu perhatian';say('⚠ '+(e.message||e));}
finally{busy=false;run.disabled=false;window.scHuman&&(window.scHuman.chk=null);}
};
run.onclick=execute;
$('.stop',b).onclick=()=>{stopped=true;agentRunId++;busy=false;run.disabled=false;state.textContent='Menghentikan…';say('■ Permintaan berhenti diterima')};
$('.clear',b).onclick=()=>{log.textContent='Log dibersihkan.\n';steps.innerHTML='<div class=agmuted>Belum ada tugas.</div>';state.textContent='Siap'};
prompt.onkeydown=e=>{if((e.ctrlKey||e.metaKey)&&e.key==='Enter')execute()};
});
reg('clock','Jam','⏰',340,420,(b,w)=>{b.innerHTML='<div class=tmr><div class=cd><span>⏱️ Stopwatch</span><b class=sw>00:00.0</b></div><div style="display:flex;gap:6px;margin-bottom:14px"><button class="bt p a">Mulai</button><button class="bt b">Reset</button></div><div class=cd><span>⏳ Timer (menit)</span><input type=number value=1 min=1 style="width:70px" class=m><b class=tm2>00:00</b></div><button class="bt p c">Mulai timer</button></div>';let t0=0,el=0,on=0,sw=$('.sw',b),tm=0,tid;const f=ms=>{const s=ms/1000;return String(s/60|0).padStart(2,'0')+':'+(s%60).toFixed(1).padStart(4,'0')};const i1=setInterval(()=>{if(on)el=Date.now()-t0;sw.textContent=f(el);if(tm){const r=tm-Date.now();if(r<=0){tm=0;toast('⏰ Timer selesai!');try{navigator.vibrate&&navigator.vibrate([300,100,300])}catch(e){}}$('.tm2',b).textContent=tm?f(r).slice(0,5):'00:00'}},100);
$('.a',b).onclick=e=>{on=!on;if(on)t0=Date.now()-el;e.target.textContent=on?'Jeda':'Lanjut'};$('.b',b).onclick=()=>{on=0;el=0;$('.a',b).textContent='Mulai'};$('.c',b).onclick=()=>{tm=Date.now()+(+$('.m',b).value||1)*60000};return()=>clearInterval(i1)});
reg('about','Tentang PC','💻',380,320,b=>{b.innerHTML='<div class=st style="text-align:center"><div style="font-size:60px">💻</div><h3>Super Computer</h3><div class=cd style="text-align:left">Edisi: Super Computer 11 Pro<br>Prosesor: '+(navigator.hardwareConcurrency||'?')+' core<br>RAM: '+(navigator.deviceMemory||'?')+' GB<br>Sistem: '+esc(navigator.platform||'Web')+'<br>Layar: '+screen.width+'×'+screen.height+'</div></div>'});
reg('word','Word','📘',680,520,(b,w,arg)=>{
let loc=arg&&arg.p?{p:arg.p,k:arg.k}:null;
b.innerHTML='<div class=tbr><button class=sv>💾 Simpan</button><button class=sa>Simpan sebagai</button><button class=nw>Baru</button><button class=bold><b>B</b></button><button class=italic><i>I</i></button><button class=ul><u>U</u></button><span class=in style="margin-left:auto"></span></div><input class=title placeholder="Judul dokumen" style="margin:6px;width:calc(100% - 12px)"><textarea class=doc spellcheck=true placeholder="Mulai menulis dokumen..."></textarea>';
const t=$('.doc',b),title=$('.title',b),inf=$('.in',b);
const lab=()=>{inf.textContent=loc?loc.k:'Dokumen baru';w.tt.textContent='📘 '+(loc?loc.k:'Word')};
if(loc){const f=(dirAt(loc.p)||{c:{}}).c[loc.k];if(f){t.value=f.x||'';title.value=loc.k.replace(/\.[^.]+$/,'')}rec(loc.k)}
const save=(p,k)=>{const d=dirAt(p);d.c[k]={t:'f',x:t.value};fsv();loc={p,k};lab();toast('Dokumen disimpan: '+k)};
$('.sv',b).onclick=()=>loc?save(loc.p,loc.k):$('.sa',b).click();
$('.sa',b).onclick=()=>ask('Simpan dokumen di Documents',title.value||'Dokumen.doc',v=>{if(v)save(['Documents'],/\.[a-z0-9]+$/i.test(v)?v:v+'.doc')});
$('.nw',b).onclick=()=>{loc=null;t.value='';title.value='';lab()};
$('.bold',b).onclick=()=>{const a=t.selectionStart,z=t.selectionEnd;if(a!==z){t.setRangeText('**'+t.value.slice(a,z)+'**',a,z,'select')}t.focus()};
$('.italic',b).onclick=()=>{const a=t.selectionStart,z=t.selectionEnd;if(a!==z)t.setRangeText('*'+t.value.slice(a,z)+'*',a,z,'select');t.focus()};
$('.ul',b).onclick=()=>{const a=t.selectionStart,z=t.selectionEnd;if(a!==z)t.setRangeText('<u>'+t.value.slice(a,z)+'</u>',a,z,'select');t.focus()};
lab();
});
reg('sheets','Excel','📊',700,500,(b,w)=>{
b.innerHTML='<div class=tbr><button class=sv>💾 Simpan</button><button class=add>＋ Baris</button><button class=calc>Σ Hitung</button><span class=msg style="margin-left:auto"></span></div><div class=sheetwrap><table class=sheet><thead><tr><th></th>'+['A','B','C','D','E','F'].map(x=>'<th>'+x+'</th>').join('')+'</tr></thead><tbody></tbody></table></div><div class=sheetnote>Masukkan angka atau teks. Rumus sederhana: =SUM(A1:A5), =A1+B1, =AVERAGE(B1:B5)</div>';
const body=$('tbody',b);let rows=12,vals={};
const cell=(r,c)=>vals[r+','+c]||'';
const render=()=>{body.innerHTML='';for(let r=1;r<=rows;r++){const tr=H('tr',0,body);H('th',0,tr,String(r));for(let c=0;c<6;c++){const td=H('td',0,tr),inp=H('input',0,td);inp.value=cell(r,c);inp.dataset.r=r;inp.dataset.c=c;inp.setAttribute('aria-label','Sel '+String.fromCharCode(65+c)+r);inp.oninput=()=>{vals[r+','+c]=inp.value};}}};
const value=(r,c)=>{let v=cell(r,c);if(!v.startsWith('='))return isFinite(+v)&&v.trim()!==''?+v:v;let ex=v.slice(1).trim();let m=ex.match(/^SUM\(([A-F])(\d+):([A-F])(\d+)\)$/i);if(m){let c1=m[1].toUpperCase().charCodeAt(0)-65,c2=m[3].toUpperCase().charCodeAt(0)-65,total=0;for(let rr=+m[2];rr<=+m[4];rr++)for(let cc=c1;cc<=c2;cc++)total+=+cell(rr,cc)||0;return total}m=ex.match(/^AVERAGE\(([A-F])(\d+):([A-F])(\d+)\)$/i);if(m){let c1=m[1].toUpperCase().charCodeAt(0)-65,c2=m[3].toUpperCase().charCodeAt(0)-65,a=[];for(let rr=+m[2];rr<=+m[4];rr++)for(let cc=c1;cc<=c2;cc++)a.push(+cell(rr,cc)||0);return a.length?a.reduce((x,y)=>x+y,0)/a.length:0}m=ex.match(/^([A-F])(\d+)\s*([+\-*/])\s*([A-F])(\d+)$/i);if(m){let x=+cell(+m[2],m[1].toUpperCase().charCodeAt(0)-65)||0,y=+cell(+m[5],m[4].toUpperCase().charCodeAt(0)-65)||0;return m[3]==='+'?x+y:m[3]==='-'?x-y:m[3]==='*'?x*y:y?x/y:'Error'}return 'Rumus tidak dikenal'};
$('.add',b).onclick=()=>{rows=Math.min(100,rows+1);render()};
$('.calc',b).onclick=()=>{let results=[];$$('input',body).forEach(i=>{const r=+i.dataset.r,c=+i.dataset.c,v=cell(r,c);if(v.startsWith('=')){const out=value(r,c);i.title='Hasil: '+out;results.push(String.fromCharCode(65+c)+r+' = '+out)}});$('.msg',b).textContent=results.length?results.join(' · '):'Tidak ada rumus';};
$('.sv',b).onclick=()=>{const data={rows,values:vals};ask('Nama spreadsheet','Lembar-kerja.json',name=>{if(!name)return;R.c.Documents.c[uniq(R.c.Documents,name)]={t:'f',x:JSON.stringify(data,null,2)};fsv();toast('Spreadsheet tersimpan di Documents')})};
render();
});
reg('slides','PowerPoint','🟠',680,500,(b,w)=>{
let pages=['Judul presentasi\nSubjudul','Agenda\n- Poin pertama\n- Poin kedua'];let idx=0;
b.innerHTML='<div class=tbr><button class=prev>←</button><span class=counter></span><button class=next>→</button><button class=add>＋ Slide</button><button class=del>Hapus</button><button class=save>💾 Simpan</button></div><div class=slidearea><div class=slideview></div><textarea class=slideedit></textarea></div>';
const view=$('.slideview',b),edit=$('.slideedit',b),counter=$('.counter',b);
const draw=()=>{edit.value=pages[idx]||'';counter.textContent='Slide '+(idx+1)+' / '+pages.length;view.textContent=pages[idx];};
const sync=()=>{pages[idx]=edit.value;view.textContent=edit.value};
edit.oninput=sync;$('.prev',b).onclick=()=>{sync();idx=Math.max(0,idx-1);draw()};$('.next',b).onclick=()=>{sync();idx=Math.min(pages.length-1,idx+1);draw()};$('.add',b).onclick=()=>{sync();pages.push('Slide baru\nTambahkan isi di sini');idx=pages.length-1;draw()};$('.del',b).onclick=()=>{if(pages.length===1){pages[0]='';draw();return}pages.splice(idx,1);idx=Math.min(idx,pages.length-1);draw()};$('.save',b).onclick=()=>{sync();ask('Simpan presentasi','Presentasi.json',n=>{if(!n)return;R.c.Documents.c[uniq(R.c.Documents,n)]={t:'f',x:JSON.stringify({slides:pages},null,2)};fsv();toast('Presentasi tersimpan')})};draw();
});
reg('calendar','Kalender','📅',420,460,(b)=>{
const key='scCalendarNotes';let notes={};try{notes=JSON.parse(localStorage.getItem(key)||'{}')}catch(e){}
let d=new Date(),y=d.getFullYear(),m=d.getMonth(),sel=d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0');
b.innerHTML='<div class=tbr><button class=prev>‹</button><b class=month></b><button class=next>›</button></div><div class=calgrid></div><div class=cd><b class=chosen></b><textarea class=note rows=3 placeholder="Catatan untuk tanggal ini"></textarea><button class=save>💾 Simpan catatan</button></div>';
const grid=$('.calgrid',b),month=$('.month',b),note=$('.note',b);
const draw=()=>{month.textContent=new Date(y,m,1).toLocaleDateString('id-ID',{month:'long',year:'numeric'});grid.innerHTML='';['Min','Sen','Sel','Rab','Kam','Jum','Sab'].forEach(x=>H('span','dayhead',grid,x));let first=new Date(y,m,1).getDay(),n=new Date(y,m+1,0).getDate();for(let i=0;i<first;i++)H('span','',grid,'');for(let i=1;i<=n;i++){let k=y+'-'+String(m+1).padStart(2,'0')+'-'+String(i).padStart(2,'0'),x=H('button','day'+(k===sel?' selected':''),grid,String(i));if(notes[k])x.classList.add('hasnote');x.onclick=()=>{sel=k;showNote();draw()}}};
const showNote=()=>{$('.chosen',b).textContent=new Date(sel+'T12:00:00').toLocaleDateString('id-ID',{weekday:'long',day:'numeric',month:'long',year:'numeric'});note.value=notes[sel]||''};
$('.prev',b).onclick=()=>{m--;if(m<0){m=11;y--}draw()};$('.next',b).onclick=()=>{m++;if(m>11){m=0;y++}draw()};$('.save',b).onclick=()=>{notes[sel]=note.value;localStorage.setItem(key,JSON.stringify(notes));toast('Catatan kalender disimpan')};draw();showNote();
});
reg('downloads','Unduhan','⬇️',520,420,(b)=>{
b.innerHTML='<div class=tbr><button class=refresh>↻ Segarkan</button><span>File unduhan lokal</span></div><div class=downlist></div><div class=sheetnote>Unduhan yang dibuat di Super Computer tersimpan pada folder Downloads virtual.</div>';
const list=$('.downlist',b),draw=()=>{list.innerHTML='';const d=R.c.Downloads;if(!d||!Object.keys(d.c).length){list.textContent='Belum ada file di Downloads.';return}Object.entries(d.c).forEach(([n,f])=>{const row=H('div','cd',list,'<b>'+ICO(n)+' '+esc(n)+'</b><div></div>');const act=row.lastElementChild;H('button','bt',act,'Buka').onclick=()=>f.t==='d'?openApp('explorer',['Downloads',n]):openApp('notepad',{p:['Downloads'],k:n});H('button','bt',act,'Hapus').onclick=()=>{delete d.c[n];fsv();draw()}})};
$('.refresh',b).onclick=draw;draw();
});
reg('store','Microsoft Store','🛍️',520,460,(b)=>{
const items=[['word','📘','Word','Editor dokumen teks'],['sheets','📊','Excel','Lembar kerja dan rumus dasar'],['slides','🟠','PowerPoint','Membuat slide presentasi'],['calendar','📅','Kalender','Kalender dan catatan tanggal'],['downloads','⬇️','Unduhan','Kelola unduhan virtual'],['agent','🤖','EdhyX Agent AI','Otomasi tugas di desktop virtual']];
b.innerHTML='<div class=st><h3>Aplikasi EdhyX</h3><p class=sheetnote>Semua aplikasi tersedia secara lokal di Super Computer.</p><div class=storegrid></div></div>';
const g=$('.storegrid',b);items.forEach(([id,ic,n,desc])=>{const card=H('div','cd',g,'<div style="font-size:28px">'+ic+'</div><b>'+n+'</b><p>'+desc+'</p><button class=bt>Buka</button>');$('button',card).onclick=()=>openApp(id)});
});
H('style',0,D.head,'#sc .akc{display:flex;align-items:center;gap:12px;padding:10px 12px;background:var(--bg3);border-radius:10px;width:100%}#sc .akc b{font-size:14px}#sc .aki{font-size:26px;flex:none}#sc .dg.akd{width:min(560px,94%)}#sc .dg select{width:100%;margin:0 0 6px;padding:8px}');
const aX=()=>window.XA2||null;
const aCur=r=>r.v[r.v.length-1].k;
const aSave=()=>{try{const X=aX();let n=0;try{const o=JSON.parse(localStorage.getItem('xbot_artefak2')||'null');n=(o&&o.n)||0}catch(e){}const r=X.REG.map(x=>({id:x.id,judul:x.judul,jenis:x.jenis,v:x.v,n:x.n,t:x.t}));localStorage.setItem('xbot_artefak2',JSON.stringify({n:Math.max(n,X.REG.length),r}))}catch(e){}};
const aGuess=k=>{const t=String(k).trim();if(/^<svg[\s>]/i.test(t))return'svg';if(/^(<!doctype|<html|<head|<body|<div|<style|<script|<main|<section)/i.test(t))return'html';if(/^(graph|flowchart|sequenceDiagram|classDiagram|stateDiagram|erDiagram|gantt|pie|journey|mindmap)\b/.test(t))return'mermaid';if(/\bfunction\s+App\b|export\s+default|from\s+['"]react['"]|\buseState\s*\(/.test(t))return'react';if(/^#{1,6}\s/.test(t))return'markdown';return'html'};
const aClean=j=>String(j||'').trim().replace(/[\\\/:*?"<>|\u0000-\u001f]+/g,'_').replace(/\.(html?|jsx|md|svg)$/i,'').slice(0,60)||'artefak';
const aJenis=j=>{j=String(j||'').toLowerCase().trim();if(/^(html?|web|halaman)$/.test(j))return'html';if(/^(react|jsx|tsx)$/.test(j))return'react';if(/^(markdown|md|dokumen|doc|docs|teks|text|laporan)$/.test(j))return'markdown';if(j==='svg')return'svg';if(/^(mermaid|diagram|mmd|flowchart)$/.test(j))return'mermaid';return''};
window.scArtefakSimpan=(judul,jenis,kode)=>{const X=aX();if(!X)throw new Error('Modul artefak chat belum aktif');kode=String(kode||'');if(!kode.trim())throw new Error('Isi artefak kosong');if(kode.length>500000)throw new Error('Isi terlalu besar (maksimal 500 KB)');judul=aClean(judul);const j=aJenis(jenis)||aGuess(kode);let rec=X.REG.find(x=>x.judul.toLowerCase()===judul.toLowerCase());
if(rec){rec.v.push({k:kode,t:Date.now()});while(rec.v.length>8)rec.v.shift();rec.n=(rec.n||1)+1;rec.jenis=j;rec.t=Date.now();(rec._cards||[]).forEach(c=>{try{c.sub.textContent='Diperbarui · '+X.LBL[j]+' · v'+rec.n}catch(e){}})}
else{rec={id:'k'+Date.now().toString(36),judul,jenis:j,v:[{k:kode,t:Date.now()}],n:1,t:Date.now(),_cards:[]};X.REG.push(rec);while(X.REG.length>20)X.REG.shift()}
aSave();return rec};
window.scArtefakCari=q=>{const X=aX();if(!X||!X.REG.length)return null;q=String(q||'').trim().toLowerCase();if(!q)return X.REG.slice().sort((a,b)=>b.t-a.t)[0];return X.REG.find(x=>x.id.toLowerCase()===q||x.judul.toLowerCase()===q)||X.REG.find(x=>x.judul.toLowerCase().includes(q))||null};
window.scArtefakUbah=(judul,cari,ganti)=>{const rec=window.scArtefakCari(judul);if(!rec)throw new Error('Artefak tidak ditemukan');const k=aCur(rec),c=String(cari);if(!c)throw new Error('Teks yang dicari kosong');const n=k.split(c).length-1;if(n===0)throw new Error('Teks "'+c.slice(0,40)+'" tidak ada di artefak');if(n>1)throw new Error('Teks "'+c.slice(0,40)+'" muncul '+n+' kali; perpanjang agar unik');return window.scArtefakSimpan(rec.judul,rec.jenis,k.replace(c,()=>String(ganti)))};
window.scArtefakBuka=rec=>{const X=aX();if(X&&rec)X.openView(rec)};
reg('artefak','Artefak','🧩',620,460,(b,w)=>{
b.innerHTML='<div class=tbr><button class="bt p nw">＋ Baru</button><span class=agmuted style="flex:1">Sama dengan artefak di chat utama</span></div><div class=akl style="flex:1;overflow:auto;padding:8px;display:flex;flex-direction:column;gap:8px"></div>';
const L=$('.akl',b);let sig=null;
const draw=()=>{const X=aX();const rs=X?X.REG.slice().sort((a,c)=>c.t-a.t):[];const s=rs.map(r=>r.id+'.'+r.n+'.'+r.judul+'.'+r.jenis).join('|')+(X?'':'x');if(s===sig)return;sig=s;L.innerHTML='';
if(!X){L.innerHTML='<div class=agmuted style="padding:12px">Modul artefak chat belum aktif.</div>';return}
if(!rs.length){L.innerHTML='<div class=agmuted style="padding:12px">Belum ada artefak. Tekan ＋ Baru, minta bot di chat membuatnya, atau tulis di kotak pesan lalu tekan ▶ : buat artefak Halo isi &lt;h1&gt;Halo&lt;/h1&gt;</div>';return}
rs.forEach(r=>{const c=H('button','akc',L,'<span class=aki>'+(r.jenis==='markdown'?'📄':'🧩')+'</span><span style="flex:1;min-width:0;text-align:left"><b>'+esc(r.judul)+'</b><br><small style="color:var(--t2)">'+esc(X.LBL[r.jenis])+(r.n>1?' · v'+r.n:'')+'</small></span>');c.onclick=()=>X.openView(r)})};
draw();const iv=setInterval(draw,1200);
$('.nw',b).onclick=()=>{const o=H('div','ov',sc),d=H('div','dg akd',o,'<b>Artefak baru</b><input class=aj placeholder="Judul, contoh: Kalkulator"><select class=at><option value="">Jenis: otomatis</option><option value=html>HTML</option><option value=react>React</option><option value=markdown>Dokumen Markdown</option><option value=svg>SVG</option><option value=mermaid>Mermaid</option></select><textarea class=ak rows=8 placeholder="Tempel kode di sini" style="width:100%;margin:6px 0;font:12px ui-monospace,monospace"></textarea><div class=r><button class=n>Batal</button><button class="bt p">Simpan &amp; buka</button></div>');
$('.n',d).onclick=()=>o.remove();$('.p',d).onclick=()=>{try{const r=window.scArtefakSimpan($('.aj',d).value||'artefak',$('.at',d).value,$('.ak',d).value);o.remove();sig=null;draw();aX().openView(r)}catch(e){toast(e.message)}}};
return()=>clearInterval(iv)},1);
const LIST=['explorer','browser','notepad','artefak','word','sheets','slides','downloads','calendar','store','terminal','agent','calc','paint','photos','camera','clock','taskmgr','settings','about'];
function theme(){const mz=$('.scm',sc);if(mz)mz.style.pointerEvents=S.mm===0?'none':'';sc.classList.toggle('lt',!S.dark);sc.style.setProperty('--acc',S.acc);$('.wp',sc).style.background=WALL[S.wall];$('.nt',sc).style.opacity=1-S.br/100;$('.nl',sc).style.opacity=S.night?.35:0;const l=$('.lk',sc);if(l)l.style.background=WALL[S.wall]}
function clockTxt(){const d=new Date();clk.innerHTML=d.toLocaleTimeString('id-ID',{hour:'2-digit',minute:'2-digit'})+'<br>'+d.toLocaleDateString('id-ID',{day:'2-digit',month:'2-digit',year:'numeric'});const l=$('.lk h1',sc);if(l){l.textContent=d.toLocaleTimeString('id-ID',{hour:'2-digit',minute:'2-digit'});$('.lk p',sc).textContent=d.toLocaleDateString('id-ID',{weekday:'long',day:'numeric',month:'long'})}}
function build(){sc=H('div',0,D.body);sc.id='sc';sc.innerHTML='<div class=wp></div><div class=ds></div><div class=tk><div class=tc></div><div class=ty><button class=ts><span class=eng>ENG</span>'+SVI.wifi+SVI.vol+SVI.bat+'</button><button class=tclk></button></div></div><div class=nl></div><div class=nt></div><button class=scsz type=button title="Perbesar / perkecil">⤢</button>';desk=$('.ds',sc);$('.scsz',sc).onclick=ev=>{ev.stopPropagation();sc.classList.toggle('sc-max');$('.scsz',sc).textContent=sc.classList.contains('sc-max')?'⤡':'⤢'};const scm=H('div','scm',sc,'<svg viewBox="0 0 24 24"><path d="M4 2 L4 19 L8.5 14.8 L11.4 21.5 L14 20.4 L11.1 13.8 L17.5 13.8 Z" fill="#fff" stroke="#000" stroke-width="1.4" stroke-linejoin="round"/></svg>');const scmPos=(x,y)=>{const r=sc.getBoundingClientRect();const w=scm.offsetWidth||24,h=scm.offsetHeight||24;scm.style.left=Math.max(0,Math.min(x,r.width-w))+'px';scm.style.top=Math.max(0,Math.min(y,r.height-h))+'px'};let scmDrag=null;scm.addEventListener('pointerdown',e=>{if(S.mm===0)return;e.stopPropagation();scm.setPointerCapture(e.pointerId);scmDrag={dx:e.clientX-scm.offsetLeft,dy:e.clientY-scm.offsetTop}});scm.addEventListener('pointermove',e=>{if(!scmDrag)return;const r=sc.getBoundingClientRect();scmPos(e.clientX-r.left-scmDrag.dx, e.clientY-r.top-scmDrag.dy)});scm.addEventListener('pointerup',()=>{scmDrag=null});scm.addEventListener('pointercancel',()=>{scmDrag=null});let scmAnim=0;const scmStop=()=>{if(scmAnim){cancelAnimationFrame(scmAnim);scmAnim=0}};const scmEase=t=>1-Math.pow(1-t,3);const scmMoveTo=(x,y,ms)=>{if(S.mm!==0)return Promise.resolve();scmStop();const x0=scm.offsetLeft,y0=scm.offsetTop;const d=Math.hypot(x-x0,y-y0);const dur=Math.max(0,ms==null?Math.min(900,180+d*0.9):ms);if(dur<=0){scmPos(x,y);return Promise.resolve()}return new Promise(res=>{const t0=performance.now();const step=now=>{const t=Math.min(1,(now-t0)/dur);const k=scmEase(t);scmPos(x0+(x-x0)*k,y0+(y-y0)*k);if(t<1){scmAnim=requestAnimationFrame(step)}else{scmAnim=0;res()}};scmAnim=requestAnimationFrame(step)})};scm.addEventListener('pointerdown',scmStop,true);window.scMouse={move:(x,y)=>{scmStop();scmPos(x,y)},moveTo:(x,y,ms)=>scmMoveTo(x,y,ms),get:()=>({x:scm.offsetLeft,y:scm.offsetTop})};
const SCW_TEXT="MENGENAL BERBAGAI JENISAI TERCANGGIH\nTeknologi, kemampuan, penerapan, dan masa depan kecerdasan buatan\nArtikel informatif • Desember 2026\nPendahuluan\nKecerdasan buatan atau Artificial Intelligence (AI) adalah bidang teknologi yang memungkinkan komputer melakukan tugas yang biasanya membutuhkan kemampuan manusia, seperti memahami bahasa, mengenali gambar, memprediksi pola, menyusun rencana, dan membantu mengambil keputusan. AI kini digunakan dalam pendidikan, kesehatan, industri, bisnis, penelitian, hiburan, transportasi, hingga perangkat sehari-hari.\nTidak ada satu daftar resmi yang mencakup seluruh jenis AI. Kategori-kategori AI sering saling bertumpang tindih dan terus berkembang. Artikel ini merangkum keluarga teknologi AI modern yang penting, menjelaskan cara kerjanya, contoh pemanfaatan, keterbatasan, serta arah perkembangannya.\n1. Jenis AI berdasarkan tingkat kemampuan\n1.1 Artificial Narrow Intelligence (ANI)\nANI adalah AI yang dirancang untuk tugas tertentu atau kelompok tugas terbatas. Contohnya penerjemah otomatis, sistem rekomendasi, pengenal wajah, filter spam, asisten percakapan, dan pendeteksi penipuan. Sebagian besar AI yang digunakan saat ini termasuk ANI. Sistem dapat sangat unggul pada tugasnya, tetapi belum tentu mampu mengerjakan semua jenis tugas.\n1.2 Artificial General Intelligence (AGI)\nAGI adalah konsep AI yang mampu belajar dan menyelesaikan beragam tugas intelektual secara fleksibel, dengan kemampuan umum yang mendekati manusia. AGI masih menjadi sasaran penelitian dan perdebatan. Belum ada kesepakatan universal mengenai definisi maupun bukti bahwa suatu sistem telah mencapainya.\n1.3 Artificial Superintelligence (ASI)\nASI merupakan gagasan hipotetis tentang AI yang melampaui kemampuan manusia pada hampir semua bidang kognitif. ASI belum menjadi teknologi yang terbukti tersedia. Pembahasannya banyak berkaitan dengan keselamatan, kendali, tata kelola, dan dampak jangka panjang.\n2. Jenis AI berdasarkan teknologi dan cara kerja\nMachine Learning (ML)\nMetode yang membuat komputer mempelajari pola dari data untuk menghasilkan prediksi atau klasifikasi. Contoh: prediksi permintaan barang, deteksi transaksi mencurigakan, dan rekomendasi film.\nDeep Learning\nBagian dari machine learning yang memakai jaringan saraf berlapis. Teknologi ini menjadi dasar banyak sistem pengenalan suara, pemahaman gambar, dan pemrosesan bahasa modern.\nNeural Networks\nModel komputasi yang terinspirasi secara longgar oleh jaringan neuron. Model ini mempelajari hubungan rumit di dalam data dan menjadi fondasi berbagai pendekatan deep learning.\nTransformer AI\nArsitektur yang sangat berpengaruh dalam model bahasa dan AI multimodal karena mampu mempelajari hubungan antarbagian masukan, termasuk konteks yang berjauhan.\nGenerative AI\nAI yang menghasilkan konten baru seperti teks, gambar, suara, musik, video, kode, atau objek 3D. Hasilnya dapat terlihat meyakinkan, tetapi tetap perlu diperiksa.\nLarge Language Models (LLM)\nModel bahasa berskala besar yang dilatih menggunakan banyak teks dan/atau kode. LLM dapat menjawab pertanyaan, merangkum, menerjemahkan, menulis, dan membantu pemrograman. Model bisa keliru atau menghasilkan informasi yang tidak benar.\nMultimodal AI\nAI yang dapat memproses atau menghasilkan beberapa jenis data, misalnya teks, gambar, audio, dan video. Contohnya menganalisis foto sambil menjawab pertanyaan melalui percakapan.\nRetrieval-Augmented Generation (RAG)\nTeknik yang menggabungkan model generatif dengan pencarian dokumen. Sistem mengambil informasi relevan dari sumber tertentu sebelum menyusun jawaban. Mutu hasil bergantung pada ketepatan dan kualitas sumber.\nReinforcement Learning (RL)\nMetode pembelajaran melalui interaksi dan umpan balik berupa penghargaan atau penalti. Digunakan dalam riset robotika, optimasi, simulasi, dan permainan.\nComputer Vision\nBidang AI yang memahami gambar dan video, misalnya mengenali objek, memeriksa kualitas produk, membaca citra medis, atau membantu aksesibilitas.\nSpeech AI dan Audio AI\nTeknologi untuk mengubah suara menjadi teks, teks menjadi suara, menerjemahkan ucapan, mengenali pembicara dengan izin, dan menganalisis audio.\nPredictive AI\nAI yang memperkirakan kemungkinan kejadian berdasarkan pola data, misalnya prediksi kerusakan mesin, kebutuhan stok, atau risiko keterlambatan. Prediksi bukan kepastian.\nSymbolic AI dan Knowledge Graph\nPendekatan yang menggunakan aturan logika, fakta, konsep, serta hubungan yang terstruktur. Sering digabungkan dengan machine learning.\nEdge AI dan TinyML\nAI yang dijalankan langsung pada ponsel, kamera, sensor, atau perangkat kecil. Manfaatnya dapat berupa respons cepat dan berkurangnya kebutuhan mengirim data ke cloud.\nFederated Learning\nPendekatan pelatihan model dari beberapa perangkat atau lokasi tanpa harus mengumpulkan seluruh data mentah ke satu tempat. Perlindungan privasi tetap memerlukan pengamanan tambahan.\nAI untuk optimasi\nMetode AI yang mencari susunan atau keputusan terbaik berdasarkan batasan tertentu, misalnya penjadwalan, pengaturan rute, dan penggunaan energi.\n3. AI yang dapat merencanakan dan melakukan pekerjaan\n3.1 AI Agent dan Agentic AI\nAI agent dapat menerima tujuan, menyusun langkah, menggunakan alat yang diizinkan, memeriksa hasil, dan melanjutkan pekerjaan. Contohnya membantu menelusuri dokumen, membuat ringkasan, atau menyelesaikan alur kerja digital. Agentic AI menekankan kemampuan bertindak dalam beberapa tahap. Izin akses dan persetujuan manusia tetap penting.\n3.2 Multi-Agent Systems\nSistem multi-agent menggunakan beberapa agen dengan peran berbeda, misalnya peneliti, penulis, pemeriksa fakta, dan penguji. Mereka bekerja sama untuk menyelesaikan tugas. Pendekatan ini dapat membantu pembagian pekerjaan, tetapi juga dapat menambah biaya dan risiko kesalahan.\n3.3 Coding AI\nCoding AI membantu menjelaskan kode, membuat contoh program, mencari bug, menyusun pengujian, dan memperbaiki perangkat lunak. Kode hasil AI harus ditinjau, diuji, dan diperiksa keamanannya sebelum dipakai.\n3.4 Browser AI dan Computer-Use AI\nJenis ini membantu berinteraksi dengan situs web atau antarmuka aplikasi, seperti mencari informasi dan mengerjakan tugas digital. Tindakan penting—misalnya mengirim pesan, menghapus data, mengubah akun, atau melakukan pembayaran—sebaiknya memerlukan konfirmasi manusia.\n3.5 Robotic AI\nRobotic AI menggabungkan perangkat lunak cerdas dengan robot fisik. Robot dapat mengenali lingkungan, merencanakan gerakan, memindahkan barang, membantu inspeksi, atau mendukung pekerjaan tertentu. Pengujian keselamatan sangat penting karena AI berinteraksi dengan dunia nyata.\n4. AI berdasarkan bidang penerapan\nKesehatan dan biomedis\nMembantu analisis citra, pencarian literatur, administrasi, pemantauan, dan penelitian obat. AI bukan pengganti tenaga kesehatan.\nPendidikan\nTutor digital, latihan adaptif, penjelasan materi, penerjemahan, dan dukungan aksesibilitas.\nSains dan penelitian\nAnalisis data, simulasi, pemodelan molekul, pencarian literatur, dan eksplorasi hipotesis.\nKeuangan dan bisnis\nDeteksi penipuan, analisis risiko, layanan pelanggan, peramalan, dan otomatisasi proses.\nManufaktur\nInspeksi kualitas, pemeliharaan prediktif, optimasi produksi, dan robot industri.\nTransportasi dan logistik\nPerencanaan rute, prediksi permintaan, pengelolaan armada, dan riset kendaraan otonom.\nPertanian dan lingkungan\nPemantauan tanaman, deteksi hama, analisis tanah, prediksi hasil panen, dan pemantauan perubahan lingkungan.\nKeamanan siber\nMembantu memilah peringatan, mengenali pola ancaman, dan menganalisis insiden. Sistem perlu pengawasan dan pengamanan.\nKreativitas dan media\nPembuatan konsep gambar, penyuntingan, storyboard, animasi, serta produksi konten dengan memperhatikan hak cipta dan persetujuan.\nRumah pintar\nMengatur perangkat, mengenali pola penggunaan energi, dan membantu otomatisasi rumah.\n5. Contoh keluarga layanan dan platform AI\nNama produk dan fitur dapat berubah. Satu layanan juga dapat menggabungkan banyak jenis AI. Contoh berikut merupakan keluarga layanan yang dikenal luas, bukan peringkat atau jaminan bahwa semua fitur tersedia di setiap wilayah.\nAsisten AI umum: ChatGPT, Claude, Gemini, dan Microsoft Copilot untuk percakapan, analisis, penulisan, serta bantuan kerja.\nAI pencarian dan riset: layanan yang membantu mencari sumber, merangkum halaman, dan membandingkan informasi.\nAI gambar dan desain: model generatif serta perangkat desain untuk ilustrasi, konsep visual, dan penyuntingan.\nAI video: teknologi untuk membuat klip, membantu penyuntingan, menghasilkan adegan, dan membuat animasi.\nAI suara: layanan transkripsi, text-to-speech, penerjemahan ucapan, dan pembuatan audio.\nAI pengembang: asisten pemrograman, model kode, dan agen yang membantu menulis serta menguji perangkat lunak.\nPlatform model terbuka: ekosistem model yang dapat dipelajari, dijalankan, atau disesuaikan berdasarkan lisensinya.\n6. Apa yang membuat AI disebut canggih?\nKecanggihan tidak cukup dinilai dari ukuran model atau demonstrasi yang menarik. Sistem perlu diuji pada pekerjaan nyata dan dinilai berdasarkan beberapa aspek berikut:\nAkurasi dan keandalan: seberapa sering hasilnya benar dan konsisten.\nKemampuan multimodal: kemampuan memahami beberapa format data secara terpadu.\nPenalaran dan perencanaan: kemampuan mengurai masalah dan memeriksa langkah.\nPenggunaan alat: kemampuan memakai pencarian, kode, dokumen, atau aplikasi dengan izin yang tepat.\nKonteks dan memori: kemampuan menggunakan informasi relevan dengan kontrol privasi.\nKecepatan dan efisiensi: waktu respons, biaya, kebutuhan komputasi, dan energi.\nKeamanan dan kendali: perlindungan data, ketahanan terhadap manipulasi, transparansi, dan pengawasan manusia.\n7. Keterbatasan dan risiko AI\nHalusinasi: AI dapat menyampaikan informasi salah dengan bahasa yang terdengar meyakinkan.\nBias: data atau rancangan sistem dapat menghasilkan perlakuan yang tidak adil.\nPrivasi: dokumen, foto, suara, dan data pribadi perlu ditangani secara hati-hati.\nKeamanan: sistem dapat disalahgunakan atau dipengaruhi instruksi yang tidak tepercaya.\nHak cipta dan keaslian: konten buatan AI dapat menimbulkan persoalan hak cipta, atribusi, dan persetujuan.\nDampak pekerjaan: beberapa tugas berubah atau terotomasi, sementara keterampilan manusia tetap diperlukan.\nKetergantungan: keputusan penting tidak seharusnya diserahkan sepenuhnya kepada sistem otomatis.\nPrinsip penggunaan yang bertanggung jawab: verifikasi fakta penting melalui sumber tepercaya, jangan memasukkan rahasia tanpa memahami kebijakan layanan, uji kode sebelum dijalankan, minta persetujuan sebelum tindakan yang berdampak pada orang lain, dan sediakan pengawasan manusia.\n8. Arah perkembangan AI di masa depan\nPenelitian AI bergerak menuju model multimodal yang lebih terpadu, agen yang mampu menyelesaikan alur kerja lebih panjang, robot yang lebih adaptif, model hemat energi yang berjalan langsung di perangkat, serta evaluasi keselamatan yang lebih kuat. AI juga berpotensi membantu penelitian ilmiah dan kesehatan, tetapi setiap temuan tetap membutuhkan pengujian dan validasi.\nKemajuan yang paling bermanfaat bukan hanya membuat AI semakin besar, melainkan membuatnya lebih akurat, dapat dipercaya, hemat sumber daya, mudah diawasi, dan berguna bagi manusia.\nKesimpulan\nAI modern mencakup banyak pendekatan, mulai dari machine learning, deep learning, AI generatif, LLM, AI multimodal, computer vision, audio AI, reinforcement learning, RAG, edge AI, hingga AI agent dan robotika. Teknologi-teknologi ini sering digabungkan dalam satu produk. ANI masih mendominasi penggunaan sehari-hari, sementara AGI dan ASI tetap merupakan konsep yang belum terbukti tercapai. Dengan memahami kemampuan sekaligus keterbatasannya, kita dapat menggunakan AI secara cerdas, aman, dan bertanggung jawab.\nGlosarium singkat\nIstilah\nArti\nModel\nSistem terlatih yang menerima masukan dan menghasilkan keluaran.\nDataset\nKumpulan data untuk melatih, menguji, atau mengevaluasi sistem.\nPrompt\nInstruksi atau masukan yang diberikan kepada AI.\nInference\nProses saat model menghasilkan keluaran dari masukan.\nFine-tuning\nPenyesuaian model dengan data tambahan untuk kebutuhan tertentu.\nHallucination\nKeluaran yang tampak masuk akal tetapi tidak didukung fakta.\nHuman-in-the-loop\nKeterlibatan manusia untuk memeriksa atau menyetujui proses AI.\nSumber bacaan lanjutan\nUntuk mengikuti perkembangan dan memahami standar AI, pembaca dapat merujuk pada sumber-sumber berikut:\nNIST — AI Risk Management Framework: https://www.nist.gov/itl/ai-risk-management-framework\nStanford HAI — AI Index: https://hai.stanford.edu/ai-index\nOECD — AI Principles: https://oecd.ai/en/ai-principles\nGoogle DeepMind — Research: https://deepmind.google/research/\nOpenAI — Research: https://openai.com/research/\nMicrosoft — Artificial Intelligence: https://www.microsoft.com/en-us/ai";
const scwEsc=t=>t.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;');
const scwCRC=(()=>{const T=new Uint32Array(256);for(let n=0;n<256;n++){let c=n;for(let k=0;k<8;k++)c=c&1?(0xEDB88320^(c>>>1)):(c>>>1);T[n]=c>>>0}return b=>{let c=0xFFFFFFFF;for(let i=0;i<b.length;i++)c=T[(c^b[i])&0xFF]^(c>>>8);return (c^0xFFFFFFFF)>>>0}})();
function scwZip(files){const enc=new TextEncoder();const parts=[];const central=[];let off=0;
for(const f of files){const nm=enc.encode(f.name),data=f.data,crc=scwCRC(data);
const lh=new Uint8Array(30+nm.length),dv=new DataView(lh.buffer);
dv.setUint32(0,0x04034b50,true);dv.setUint16(4,20,true);dv.setUint16(6,0,true);dv.setUint16(8,0,true);dv.setUint16(10,0,true);dv.setUint16(12,0x21,true);
dv.setUint32(14,crc,true);dv.setUint32(18,data.length,true);dv.setUint32(22,data.length,true);dv.setUint16(26,nm.length,true);dv.setUint16(28,0,true);lh.set(nm,30);
parts.push(lh,data);
const ch=new Uint8Array(46+nm.length),cv=new DataView(ch.buffer);
cv.setUint32(0,0x02014b50,true);cv.setUint16(4,20,true);cv.setUint16(6,20,true);cv.setUint16(8,0,true);cv.setUint16(10,0,true);cv.setUint16(12,0,true);cv.setUint16(14,0x21,true);
cv.setUint32(16,crc,true);cv.setUint32(20,data.length,true);cv.setUint32(24,data.length,true);cv.setUint16(28,nm.length,true);cv.setUint16(30,0,true);cv.setUint16(32,0,true);cv.setUint16(34,0,true);cv.setUint16(36,0,true);cv.setUint32(38,0,true);cv.setUint32(42,off,true);ch.set(nm,46);
central.push(ch);off+=lh.length+data.length}
const cdSize=central.reduce((a,b)=>a+b.length,0);const end=new Uint8Array(22),ev=new DataView(end.buffer);
ev.setUint32(0,0x06054b50,true);ev.setUint16(4,0,true);ev.setUint16(6,0,true);ev.setUint16(8,files.length,true);ev.setUint16(10,files.length,true);ev.setUint32(12,cdSize,true);ev.setUint32(16,off,true);ev.setUint16(20,0,true);
const all=[...parts,...central,end];const total=all.reduce((a,b)=>a+b.length,0);const out=new Uint8Array(total);let p=0;for(const a of all){out.set(a,p);p+=a.length}return out}
function scwDocx(text){const enc=new TextEncoder();
const paras=text.split('\n').map(l=>'<w:p><w:r><w:t xml:space="preserve">'+scwEsc(l)+'</w:t></w:r></w:p>').join('');
const doc='<?xml version="1.0" encoding="UTF-8" standalone="yes"?><w:document xmlns:w="http://schemas.openxmlformats.org/wordprocessingml/2006/main"><w:body>'+paras+'<w:sectPr/></w:body></w:document>';
const ct='<?xml version="1.0" encoding="UTF-8" standalone="yes"?><Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types"><Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/><Default Extension="xml" ContentType="application/xml"/><Override PartName="/word/document.xml" ContentType="application/vnd.openxmlformats-officedocument.wordprocessingml.document.main+xml"/></Types>';
const rels='<?xml version="1.0" encoding="UTF-8" standalone="yes"?><Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"><Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/officeDocument" Target="word/document.xml"/></Relationships>';
return scwZip([{name:'[Content_Types].xml',data:enc.encode(ct)},{name:'_rels/.rels',data:enc.encode(rels)},{name:'word/document.xml',data:enc.encode(doc)}])}
const scwW=H('div','scw',sc,'<div class=scwt><span>Artikel - Word</span><button type=button class=scwgo>▶ Ketik &amp; simpan</button><button type=button class=scwx>✕</button></div><div class=scwr><div class=scwp></div></div><div class=scws>Siap</div>');
const scwp=$('.scwp',scwW),scwr=$('.scwr',scwW),scws=$('.scws',scwW);
$('.scwx',scwW).onclick=ev=>{ev.stopPropagation();scwW.classList.remove('on')};
const scwWait=ms=>new Promise(r=>setTimeout(r,ms));
const scwRand=(a,b)=>a+Math.random()*(b-a);
async function scwType(text){const node=document.createTextNode('');scwp.textContent='';scwp.appendChild(node);let n=0;
for(const ch of text){
if(ch==='\n'){node.appendData('\n');await scwWait(scwRand(180,320))}
else{
if(/[a-zA-Z]/.test(ch)&&Math.random()<0.01){node.appendData(String.fromCharCode(ch.charCodeAt(0)+1));await scwWait(scwRand(80,140));node.deleteData(node.length-1,1);await scwWait(scwRand(50,100))}
node.appendData(ch);
let d=scwRand(12,30);if(/[.,;:!?]/.test(ch))d+=scwRand(60,140);if(ch===' ')d+=scwRand(0,12);
await scwWait(d)}
if(++n%40===0)scwr.scrollTop=scwr.scrollHeight}
scwr.scrollTop=scwr.scrollHeight}
let scwBusy=false;
async function scwRun(text){if(scwBusy)return 'Masih berjalan';scwBusy=true;scwW.classList.add('on');
try{scws.textContent='Mengetik...';scStatus('Sedang mengetik...',600000);await scwType(text);scStatus('Sedang menyimpan...',600000);
const name='Artikel_Jenis_AI_Tercanggih.docx';const bytes=scwDocx(text);
let bin='';for(let i=0;i<bytes.length;i+=8192)bin+=String.fromCharCode.apply(null,bytes.subarray(i,i+8192));
const dd=R&&R.c&&R.c.Documents;if(dd){dd.c[name]={t:'f',x:btoa(bin),b:1};if(typeof fsv==='function')fsv()}
const url=URL.createObjectURL(new Blob([bytes],{type:'application/vnd.openxmlformats-officedocument.wordprocessingml.document'}));
const a=document.createElement('a');a.href=url;a.download=name;document.body.appendChild(a);a.click();a.remove();
scws.textContent='Tersimpan: Documents/'+name;scStatus('Tersimpan: '+name,5000);toast('Tersimpan: '+name);return name}
catch(e){scws.textContent='Gagal: '+e.message;return 'Gagal'}
finally{scwBusy=false}}
$('.scwgo',scwW).onclick=ev=>{ev.stopPropagation();scwRun(SCW_TEXT)};
const scmClick=()=>{try{scm.animate([{transform:'scale(1)'},{transform:'scale(.75)'},{transform:'scale(1)'}],{duration:160})}catch(e){}};
const scmCenterOf=el=>{const r=el.getBoundingClientRect(),s0=sc.getBoundingClientRect();return {x:r.left-s0.left+r.width/2-6,y:r.top-s0.top+r.height/2-6}};
window.scAuto=async()=>{
scStatus('Menjalankan perintah...',600000);
const ic=[...sc.querySelectorAll('.ic')].find(x=>{const t=x.querySelector('text');return t&&t.textContent==='W'});
if(ic){const c=scmCenterOf(ic);await scmMoveTo(c.x,c.y);await scwWait(200);scmClick();await scwWait(120);ic.classList.add('on');scStatus('Membuka MS Word...',4000);await scwWait(60);ic.dispatchEvent(new MouseEvent('click',{bubbles:true}));await scwWait(20);ic.dispatchEvent(new MouseEvent('click',{bubbles:true}))}
await scwWait(500);
scStatus('Sedang mengetik...',600000);
const bt=scwW.querySelector('.scwgo');const c2=scmCenterOf(bt);await scmMoveTo(c2.x,c2.y);await scwWait(250);scmClick();
return scwRun(SCW_TEXT)};
const scjB=document.createElement('button');scjB.id='scjalan-luar';scjB.type='button';scjB.textContent='▶ Jalankan';scjB.onclick=ev=>{ev.stopPropagation();window.scRunBtn()};setInterval(()=>{const on=!!document.getElementById('sc');scjB.style.display=on?'block':'none'},400);
const scSimpanFile=async(name,text)=>{const enc=new TextEncoder();const bytes=scwDocx(text);
let bin='';for(let i=0;i<bytes.length;i+=8192)bin+=String.fromCharCode.apply(null,bytes.subarray(i,i+8192));
const dd=R&&R.c&&R.c.Documents;if(dd){dd.c[name]={t:'f',x:btoa(bin),b:1};if(typeof fsv==='function')fsv()}
const url=URL.createObjectURL(new Blob([bytes],{type:'application/vnd.openxmlformats-officedocument.wordprocessingml.document'}));
const a=document.createElement('a');a.href=url;a.download=name;document.body.appendChild(a);a.click();a.remove();
scStatus('Tersimpan: '+name,5000);toast('Tersimpan: '+name);return name};
const scIconOf=emo=>[...sc.querySelectorAll('.ic')].find(x=>{if(x.dataset&&x.dataset.emo===emo)return true;const b=x.querySelector('b');return b&&b.textContent.trim()===emo});
const scTypeInto=async(el,text)=>{el.value='';for(const ch of text){el.value+=ch;await scwWait(scwRand(40,90))}};
window.scCariWeb=async(q,langsung)=>{
scStatus('Membuka Browser...',600000);
const ic=scIconOf('🌐');if(!ic)return 'Ikon Browser tidak ditemukan.';
const c=scmCenterOf(ic);await scmMoveTo(c.x,c.y);await scwWait(200);scmClick();
ic.dispatchEvent(new MouseEvent('click',{bubbles:true}));await scwWait(20);ic.dispatchEvent(new MouseEvent('click',{bubbles:true}));
await scwWait(700);
const wins=[...sc.querySelectorAll('.w')].filter(w=>w.querySelector('input.u'));const w=wins[wins.length-1];
if(!w)return 'Browser belum terbuka.';
scStatus('Mencari: '+q.slice(0,40),600000);
const inp=w.querySelector('input.u');const ci=scmCenterOf(inp);await scmMoveTo(ci.x,ci.y);await scwWait(200);scmClick();
await scTypeInto(inp,q);
await scwWait(300);const go=w.querySelector('.go');if(langsung){inp.value=q}const cg=scmCenterOf(go);await scmMoveTo(cg.x,cg.y);await scwWait(200);scmClick();go.click();
scStatus('Menunggu hasil pencarian...',4000);return 'Pencarian dibuka di Browser.'};
window.scSimpanHalaman=async()=>{
const f=sc.querySelector('.w iframe');const wins=[...sc.querySelectorAll('.w')].filter(w=>w.querySelector('input.u'));const w=wins[wins.length-1];
const q=w?w.querySelector('input.u').value:'';const src=(f&&f.src)||(w&&w.querySelector('input.u').value)||'';
if(!src&&!q)return 'Belum ada halaman yang dibuka.';
scStatus('Menyimpan halaman...',600000);
const txt='Pencarian: '+q+'\nAlamat halaman: '+src+'\nDisimpan: '+new Date().toLocaleString('id-ID');
const name='Hasil_Browser_'+Date.now()+'.docx';await scSimpanFile(name,txt);return name};
window.scRunBtn=async()=>{
const tx=document.getElementById('tx');const v=((tx&&tx.value)||'').trim();
if(!v)return 'Tulis permintaan dulu di kotak pesan.';
if(/^(?:tolong\s+)?(?:(?:buat|bikin|buatkan|tulis)\s+(?:folder|dokumen|file|catatan|kode|artefak)\b|(?:baca|bacakan)\s+(?:file|dokumen)\b|tampilkan\s+(?:file|dokumen)\b|(?:daftar|lihat|tampilkan)\s+artefak\b|(?:ubah|edit|revisi)\s+artefak\b|buka\s+artefak\s+\S|simpan\s+kode\b|terminal\s+\S|jalankan\s+perintah\s+\S|(?:buka|open|masuk(?:\s+ke)?|lihat)\s+(?:folder|map|direktori)\s+\S|(?:buka|open)\s+(?:file|berkas)\s+\S|(?:gambar|gambarkan|lukis|lukiskan|menggambar)\s+\S|(?:(?:isi|buat|tulis|bikin)\s+(?:tabel\s+)?|tabel\s+)(?:excel|spreadsheet|lembar kerja)\s+\S)/i.test(v))return window.scAgentRun(v.replace(/^tolong\s+/i,''));
const mo=v.match(/^(?:tolong\s+)?(?:buka|jalankan|open)\s+(.+)$/i);if(mo&&!/\./.test(mo[1])){const id=window.scAppFor(mo[1]);if(id)return window.scBukaApp(id);if(window.scHuman&&window.scHuman.resolve(mo[1],'d'))return window.scAgentRun('buka folder '+mo[1])}if(/^\s*(tolong\s+)?simpan(\s+(halaman|hasil|ini))*\s*$/i.test(v))return window.scSimpanHalaman();
const m=v.match(/^(buka|kunjungi)\s+(https?:\/\/\S+|\S+\.[a-z]{2,}\S*)$/i);
if(m)return window.scBukaSitus(m[2]);
let q=v;let prev;do{prev=q;q=q.replace(/^(tolong\s+|bisa\s+|coba\s+|mohon\s+)?(carikan|cari|tampilkan|search|info|informasi|berita|tentang)\s+/i,'').trim()}while(q!==prev&&q);
return window.scCariWeb(q||v)};
window.scAppFor=q=>{q=String(q).toLowerCase().trim();for(const id in APPS){if(APPS[id].n.toLowerCase()===q)return id}for(const [id,names] of Object.entries(agentAliases))if(names.some(n=>q===n||q.includes(n)))return id;for(const id in APPS){if(APPS[id].n.toLowerCase().includes(q))return id}return null};
window.scMoveTo=scmMoveTo;
window.scAgentRun=async(text)=>{scStatus('Menjalankan di Agent AI...',600000);let w=wins.find(x=>x.app==='agent');if(w)show(w);else w=openApp('agent');const p=$('.agprompt',w.body),r=$('.run',w.body);p.value=text;await scwWait(150);r.click();return 'Agent AI menjalankan: '+text};
window.scBukaApp=async(id)=>{const nm=APPS[id].n;scStatus('Membuka '+nm+'...',600000);
const ic=sc.querySelector('.ic[data-app="'+id+'"]');
if(ic){const c=scmCenterOf(ic);await scmMoveTo(c.x,c.y);await scwWait(200);scmClick();ic.classList.add('on');ic.dispatchEvent(new MouseEvent('click',{bubbles:true}));await scwWait(20);ic.dispatchEvent(new MouseEvent('click',{bubbles:true}));scStatus(nm+' terbuka',3000);return nm+' dibuka'}
const sb=sc.querySelector('.tk .tb');const c0=scmCenterOf(sb);await scmMoveTo(c0.x,c0.y);await scwWait(200);scmClick();sb.click();await scwWait(500);
const g=[...sc.querySelectorAll('#sg button')].find(x=>x.textContent.includes(nm));
if(!g){openApp(id);return nm+' dibuka'}
const c1=scmCenterOf(g);await scmMoveTo(c1.x,c1.y);await scwWait(200);scmClick();g.click();scStatus(nm+' terbuka',3000);return nm+' dibuka'};
window.scBukaSitus=async(u)=>{const url=/^https?:\/\//.test(u)?u:'https://'+u;return window.scCariWeb(url,true)};
window.scHuman=(()=>{
const W=ms=>scwWait(ms),RND=scwRand;
const HM={chk:null};
const chk=()=>{if(HM.chk)HM.chk()};
const cur=()=>{try{return window.scMouse.get()}catch(e){return{x:20,y:20}}};
const seg=(x0,y0,cx,cy,x1,y1,dur)=>new Promise(res=>{
if(document.hidden){window.scMouse.move(x1,y1);return res()}
const t0=performance.now();
const f=now=>{let t=Math.min(1,(now-t0)/dur);const k=t<.5?4*t*t*t:1-Math.pow(-2*t+2,3)/2,u=1-k;
const jx=t<1?Math.sin(now/37)*.6:0,jy=t<1?Math.cos(now/41)*.6:0;
window.scMouse.move(u*u*x0+2*u*k*cx+k*k*x1+jx,u*u*y0+2*u*k*cy+k*k*y1+jy);
if(t<1)requestAnimationFrame(f);else res()};
requestAnimationFrame(f)});
const glide=async(x,y)=>{
if(S.mm!==0||!window.scMouse)return;
const p=cur(),dx=x-p.x,dy=y-p.y,d=Math.hypot(dx,dy);if(d<2)return;
const dur=Math.min(1300,260+d*1.7)*RND(.9,1.2),nx=-dy/d,ny=dx/d,bend=RND(-.18,.18)*d;
const cx=p.x+dx/2+nx*bend,cy=p.y+dy/2+ny*bend;
const over=d>120&&Math.random()<.55,tx=over?x+dx/d*RND(6,14):x,ty=over?y+dy/d*RND(6,14):y;
await seg(p.x,p.y,cx,cy,tx,ty,dur);
if(over){await W(RND(40,90));await seg(tx,ty,(tx+x)/2,(ty+y)/2,x,y,RND(120,220))}
};
const pt=el=>{try{el.scrollIntoView({block:'nearest',inline:'nearest'})}catch(e){}
const r=el.getBoundingClientRect(),s=sc.getBoundingClientRect(),w=Math.max(6,r.width),h=Math.max(6,r.height);
return{x:r.left-s.left+w/2-2+RND(-.16,.16)*w,y:r.top-s.top+h/2-1+RND(-.16,.16)*h}};
const ev=(el,t)=>{const P=t.startsWith('pointer')&&window.PointerEvent?PointerEvent:MouseEvent;el.dispatchEvent(new P(t,{bubbles:true,cancelable:true,view:window,button:0,pointerId:1,pointerType:'mouse',isPrimary:true}))};
const press=async el=>{ev(el,'pointerdown');ev(el,'mousedown');try{scmClick()}catch(e){}await W(RND(55,115));ev(el,'pointerup');ev(el,'mouseup');ev(el,'click')};
HM.click=async el=>{chk();if(!el||!el.isConnected)throw new Error('Elemen yang mau diklik tidak ada');const p=pt(el);await glide(p.x,p.y);chk();await W(RND(130,300));await press(el);await W(RND(120,260))};
HM.dbl=async el=>{chk();if(!el||!el.isConnected)throw new Error('Elemen yang mau diklik tidak ada');const p=pt(el);await glide(p.x,p.y);chk();await W(RND(130,300));await press(el);await W(RND(70,120));await press(el);await W(RND(180,320))};
HM.type=async(el,text,o)=>{o=o||{};text=String(text);const n=text.length;if(!n)return;
const budget=o.budget||25000;let d=Math.min(RND(40,90),budget/n),chunk=1;if(d<8){chunk=Math.ceil(8*n/budget);d=8}
const fire=()=>{el.dispatchEvent(new Event('input',{bubbles:true}));if(el.tagName==='TEXTAREA')el.scrollTop=el.scrollHeight};
const typo=chunk===1&&n<=400;
for(let i=0;i<n;i+=chunk){chk();const s=text.slice(i,i+chunk);
if(typo&&/[a-z]/.test(s)&&Math.random()<.012){el.value+=String.fromCharCode(s.charCodeAt(0)+1);fire();await W(RND(80,150));el.value=el.value.slice(0,-1);fire();await W(RND(50,100))}
el.value+=s;fire();let w=d;if(chunk===1){if(/[.,;:!?\n]/.test(s))w+=RND(40,120);if(s===' ')w+=RND(0,15)}await W(w)}};
const ROOTS=['Desktop','Documents','Pictures','Downloads','Recycle Bin'];
const ALIAS={dokumen:'Documents',documents:'Documents',document:'Documents',desktop:'Desktop',gambar:'Pictures',foto:'Pictures',pictures:'Pictures',unduhan:'Downloads',downloads:'Downloads','recycle bin':'Recycle Bin','tempat sampah':'Recycle Bin',sampah:'Recycle Bin'};
const norm=s=>String(s||'').toLowerCase().replace(/^["'“”‘’\s]+|["'“”‘’\s.]+$/g,'').trim();
const kids=d=>Object.keys((d&&d.c)||{});
const pick=(d,name,type)=>{name=norm(name);const ks=kids(d).filter(k=>!type||d.c[k].t===type);return ks.find(k=>k.toLowerCase()===name)||ks.find(k=>k.toLowerCase().startsWith(name))||ks.find(k=>k.toLowerCase().includes(name))};
const findAny=(name,type)=>{name=norm(name);if(!name)return null;
for(const mode of['eq','in']){const q=[[[],R]];while(q.length){const[p,d]=q.shift();for(const k of kids(d)){const n=d.c[k],lk=k.toLowerCase();if(p.length&&(mode==='eq'?lk===name:lk.includes(name))&&(!type||n.t===type))return{path:p,key:k};if(n.t==='d')q.push([p.concat(k),n])}}}return null};
const parts=s=>{s=String(s||'').trim();let a=s.split(/\s*(?:\/|\\|>|›|»)\s*/).filter(Boolean);if(a.length===1){const m=s.match(/^(.+?)\s+(?:di dalam|di|dalam|pada)\s+(.+)$/i);if(m)a=[m[2],m[1]]}return a};
HM.resolve=(spec,type)=>{try{
const a=parts(spec);if(!a.length)return null;
const f=norm(a[0]);let path=null;const root=ALIAS[f]||ROOTS.find(r=>r.toLowerCase()===f);
if(type==='f'&&a.length===1){const h=findAny(a[0],'f');return h&&{path:h.path,key:h.key}}
const last=type==='f'?a.length-1:a.length;
if(root)path=[root];else{const h=findAny(a[0],'d');if(!h)return null;path=h.path.concat(h.key)}
for(let i=1;i<last;i++){const k=pick(dirAt(path),a[i],'d');if(!k)return null;path=path.concat(k)}
if(type==='f'){const k=pick(dirAt(path),a[a.length-1],'f');return k?{path,key:k}:null}
return dirAt(path)?path:null}catch(e){return null}};
HM.find=findAny;
const latest=id=>[...wins].reverse().find(w=>w.app===id&&w.d===curD);
HM.bukaApp=async id=>{const a=APPS[id];if(!a)throw new Error('Aplikasi tidak dikenal');chk();
let w=latest(id);
const tbBtn=()=>[...sc.querySelectorAll('.tk .tc .tb')].find(b=>b.title===a.n);
if(w&&!w.min&&w.top){const t=w.el.querySelector('.tt')||w.el,q=pt(t);await glide(q.x,q.y);chk();await W(RND(130,260));try{scmClick()}catch(e){}ev(w.el,'pointerdown');await W(RND(150,260));return w}
if(w&&w.min){const b=tbBtn();if(b){await HM.click(b);await W(300);return latest(id)||w}}
const ic=sc.querySelector('.ic[data-app="'+id+'"]');
if(ic){const coarse=matchMedia('(pointer:coarse)').matches;await(coarse?HM.click(ic):HM.dbl(ic))}
else{const b=tbBtn();if(b)await HM.click(b);else{const st=sc.querySelector('.tk .tc .tb');if(st){await HM.click(st);await W(450);const g=[...sc.querySelectorAll('#sg button')].find(x=>x.textContent.includes(a.n));if(g)await HM.click(g)}}}
await W(450);w=latest(id);if(!w){w=openApp(id)||latest(id)}
return w};
const addr=w=>(w.body.querySelector('.ad')||{}).value||'';
HM.klikRoot=async(w,root)=>{chk();if(addr(w)==='Komputer ini › '+root)return;
const b=[...w.body.querySelectorAll('.sd button')].find(x=>x.textContent.trim().endsWith(root));if(!b)throw new Error('Sidebar '+root+' tidak ditemukan');
await HM.click(b);await W(RND(250,450))};
HM.bukaItem=async(w,name)=>{chk();
const b=[...w.body.querySelectorAll('.fl button')].find(x=>x.lastChild&&x.lastChild.textContent===name);if(!b)throw new Error('"'+name+'" tidak terlihat di File Explorer');
const n0=wins.length,a0=addr(w);await HM.click(b);if(b.isConnected&&wins.length===n0&&addr(w)===a0){await W(RND(70,120));await press(b);await W(RND(180,320))}await W(RND(250,450))};
HM.dialog=async text=>{await W(260);const o=[...sc.querySelectorAll('.ov')].pop();if(!o)throw new Error('Kotak dialog tidak muncul');
try{document.activeElement&&document.activeElement.blur&&document.activeElement.blur()}catch(e){}
const i=o.querySelector('input');await HM.click(i);if(i.value){await W(RND(120,260));i.value=''}await HM.type(i,text,{budget:6000});await W(RND(250,450));await HM.click(o.querySelector('.p'));await W(300)};
HM.pilih=async(el,val)=>{if(el.tagName==='INPUT'&&(el.type==='color'||el.type==='range')){chk();const q=pt(el);await glide(q.x,q.y);chk();await W(RND(130,260));try{scmClick()}catch(e){}await W(RND(150,300))}else await HM.click(el);await W(RND(250,450));el.value=val;el.dispatchEvent(new Event('change',{bubbles:true}));await W(RND(150,300))};
HM.glide=glide;
const toSc=p=>{const r=sc.getBoundingClientRect();return{x:p[0]-r.left-2,y:p[1]-r.top-1}};
const mvC=(x,y)=>{if(S.mm===0&&window.scMouse)window.scMouse.move(x,y)};
const pev=(el,t,x,y)=>{const P=window.PointerEvent||MouseEvent;el.dispatchEvent(new P(t,{bubbles:true,cancelable:true,view:window,button:0,buttons:t==='pointerup'?0:1,clientX:x,clientY:y,pointerId:1,pointerType:'mouse',isPrimary:true}))};
HM.kanvas=b=>{const cv=b.querySelector('canvas'),par=cv.parentElement;par.scrollTop=0;par.scrollLeft=0;const a=cv.getBoundingClientRect(),p=par.getBoundingClientRect(),m=14;
const l=Math.max(a.left,p.left)+m,t=Math.max(a.top,p.top)+m,r=Math.min(a.right,p.right)-m,bt=Math.min(a.bottom,p.bottom)-m;return{l,t,w:Math.max(40,r-l),h:Math.max(40,bt-t)}};
const circ=(cx,cy,r,n,a0)=>{n=n||36;a0=a0||0;return Array.from({length:n+1},(_,i)=>[cx+r*Math.cos(a0+i/n*2*Math.PI),cy+r*Math.sin(a0+i/n*2*Math.PI)])};
const BENTUK={
rumah:f=>[{c:'#8b5a2b',w:5,p:[f(.15,.45),f(.85,.45),f(.85,.95),f(.15,.95),f(.15,.45)]},{c:'#d32f2f',w:6,p:[f(.08,.47),f(.5,.1),f(.92,.47),f(.08,.47)]},{c:'#5d4037',w:5,p:[f(.42,.95),f(.42,.65),f(.58,.65),f(.58,.95)]},{c:'#1e88e5',w:4,p:[f(.2,.55),f(.34,.55),f(.34,.68),f(.2,.68),f(.2,.55)]},{c:'#1e88e5',w:3,p:[f(.27,.55),f(.27,.68)]},{c:'#1e88e5',w:3,p:[f(.2,.615),f(.34,.615)]}],
};
const mk=(name,x,y,w,h)=>{const f=(u,v)=>[x+u*w,y+v*h],R=Math.min(w,h);
const C=(u,v,r,n)=>circ(x+u*w,y+v*h,r*R,n);
switch(name){
case'rumah':return BENTUK.rumah(f);
case'matahari':{const s=[{c:'#ffb300',w:6,p:C(.5,.5,.2,40)},{c:'#ffca28',w:6,p:C(.5,.5,.13,30)},{c:'#ffca28',w:6,p:C(.5,.5,.06,20)}];for(let i=0;i<8;i++){const a=i*Math.PI/4;s.push({c:'#ff8f00',w:5,p:[[x+w*.5+Math.cos(a)*R*.28,y+h*.5+Math.sin(a)*R*.28],[x+w*.5+Math.cos(a)*R*.44,y+h*.5+Math.sin(a)*R*.44]]})}return s}
case'pohon':return[{c:'#6d4c41',w:6,p:[f(.43,.95),f(.43,.6)]},{c:'#6d4c41',w:6,p:[f(.57,.95),f(.57,.6)]},{c:'#2e7d32',w:6,p:C(.5,.36,.3,44)},{c:'#388e3c',w:6,p:C(.5,.36,.2,36)},{c:'#43a047',w:6,p:C(.5,.36,.1,24)}];
case'bintang':{const p=[];for(let i=0;i<=5;i++){const a=-Math.PI/2+i*4*Math.PI/5;p.push([x+w*.5+Math.cos(a)*R*.45,y+h*.52+Math.sin(a)*R*.45])}return[{c:'#f9a825',w:6,p}]}
case'hati':{const p=[];for(let i=0;i<=60;i++){const t=i/60*2*Math.PI,hx=16*Math.pow(Math.sin(t),3),hy=13*Math.cos(t)-5*Math.cos(2*t)-2*Math.cos(3*t)-Math.cos(4*t);p.push([x+w*.5+hx/17*R*.45,y+h*.48-hy/17*R*.45])}return[{c:'#e91e63',w:6,p}]}
case'lingkaran':return[{c:'#1e88e5',w:6,p:C(.5,.5,.4,48)}];
case'kotak':return[{c:'#43a047',w:6,p:[f(.1,.1),f(.9,.1),f(.9,.9),f(.1,.9),f(.1,.1)]}];
case'segitiga':return[{c:'#8e24aa',w:6,p:[f(.1,.9),f(.5,.1),f(.9,.9),f(.1,.9)]}];
case'bunga':{const s=[{c:'#2e7d32',w:5,p:[f(.5,.95),f(.5,.5)]},{c:'#66bb6a',w:5,p:[f(.5,.8),f(.65,.7),f(.5,.74)]}];for(let i=0;i<6;i++){const a=i*Math.PI/3;s.push({c:'#ec407a',w:5,p:circ(x+w*.5+Math.cos(a)*R*.15,y+h*.35+Math.sin(a)*R*.15,R*.1,16)})}s.push({c:'#fdd835',w:6,p:circ(x+w*.5,y+h*.35,R*.07,16)});return s}
}return null};
HM.BENTUK=['rumah','matahari','pohon','bintang','hati','lingkaran','kotak','segitiga','bunga','pemandangan'];
const ALIASB={hati:'hati',love:'hati',cinta:'hati',persegi:'kotak',kotak:'kotak',bulat:'lingkaran',lingkaran:'lingkaran',bintang:'bintang',star:'bintang',rumah:'rumah',home:'rumah',matahari:'matahari',surya:'matahari',pohon:'pohon',tree:'pohon',segitiga:'segitiga',bunga:'bunga',pemandangan:'pemandangan',alam:'pemandangan'};
HM.namaBentuk=s=>{const a=String(s).split(/\s*(?:,|\bdan\b|\bserta\b|\+|&)\s*/i).map(x=>norm(x).replace(/^(?:sebuah|seekor|satu|gambar)\s+/,'')).filter(Boolean);const out=[];for(const x of a){const k=ALIASB[x]||ALIASB[Object.keys(ALIASB).find(z=>x.includes(z))];if(!k)return{err:'Bentuk "'+x+'" belum bisa digambar. Pilihan: '+HM.BENTUK.join(', ')};if(k==='pemandangan')out.push('matahari','rumah','pohon','tanah');else out.push(k)}return{list:out}};
HM.rancang=(list,box)=>{const isi=list.filter(n=>n!=='tanah'),n=isi.length,cw=box.w/n,sz=Math.min(cw,box.h)*.9;const res=[];
isi.forEach((nm,i)=>{const w=sz,h=sz,x=box.l+cw*i+(cw-w)/2,y=box.t+(box.h-h)/2;res.push({nama:nm,strokes:mk(nm,x,y,w,h)})});
if(list.includes('tanah'))res.push({nama:'tanah',strokes:[{c:'#795548',w:6,p:[[box.l,box.t+box.h*.98],[box.l+box.w,box.t+box.h*.98]]}]});return res};
HM.paint=async(b,strokes)=>{const cv=b.querySelector('canvas'),col=b.querySelector('input[type=color]'),sz=b.querySelector('input[type=range]');
cv.setPointerCapture=()=>{};let cc=null,cw=null;
try{for(const s of strokes){chk();if(s.c!==cc){await HM.pilih(col,s.c);cc=s.c}if(s.w!==cw){await HM.pilih(sz,String(s.w));cw=s.w}
const p=s.p,a=toSc(p[0]);await glide(a.x,a.y);chk();await W(RND(60,140));try{scmClick()}catch(e){}
pev(cv,'pointerdown',p[0][0],p[0][1]);
for(let i=1;i<p.length;i++){const[x0,y0]=p[i-1],[x1,y1]=p[i],d=Math.hypot(x1-x0,y1-y0),n=Math.max(1,Math.ceil(d/5));
for(let k=1;k<=n;k++){chk();const x=x0+(x1-x0)*k/n+RND(-.5,.5),y=y0+(y1-y0)*k/n+RND(-.5,.5),q=toSc([x,y]);mvC(q.x,q.y);pev(cv,'pointermove',x,y);await W(RND(9,16))}}
pev(cv,'pointerup',p[p.length-1][0],p[p.length-1][1]);await W(RND(80,200))}}
finally{delete cv.setPointerCapture}};
HM.kucing=async(w,say)=>{
const C=window.CAT3D;if(!C)throw new Error('Modul kucing tidak ada');
const b=w.body,cv=b.querySelector('canvas'),x=cv.getContext('2d'),col=b.querySelector('input[type=color]'),par=cv.parentElement;
const mkc=()=>{const c=document.createElement('canvas');c.width=800;c.height=560;return c},Lc=mkc(),Kc=mkc(),Gc=mkc(),Tc=mkc();
const L=Lc.getContext('2d'),K=Kc.getContext('2d'),G=Gc.getContext('2d'),T=Tc.getContext('2d');
let sa=1,ga=1;
const stt=(t,k)=>{try{window.scDrawStatus&&window.scDrawStatus(t,k)}catch(e){}if(say)say('🎨 '+t)};
const setCol=h=>{try{col.value=h;col.dispatchEvent(new Event('input',{bubbles:true}))}catch(e){}};
const cs=getComputedStyle(par),pw=par.clientWidth-parseFloat(cs.paddingLeft)-parseFloat(cs.paddingRight),ph=par.clientHeight-parseFloat(cs.paddingTop)-parseFloat(cs.paddingBottom);
let k=Math.min(pw/800,ph/560);if(!(k>.15))k=Math.max(.2,pw/800);
cv.style.width=(800*k)+'px';cv.style.height=(560*k)+'px';par.scrollTop=0;par.scrollLeft=0;
const compose=()=>{x.globalCompositeOperation='source-over';x.globalAlpha=1;x.fillStyle='#fff';x.fillRect(0,0,800,560);x.drawImage(Lc,0,0);x.globalCompositeOperation='multiply';x.globalAlpha=ga;x.drawImage(Gc,0,0);x.globalAlpha=sa;x.drawImage(Kc,0,0);x.globalCompositeOperation='source-over';x.globalAlpha=1};
const pos=(a,c)=>{const r=cv.getBoundingClientRect();return toSc([r.left+a*r.width/800,r.top+c*r.height/560])};
const mv=(a,c)=>{const q=pos(a,c);mvC(q.x,q.y)};
let lp=null;
const hop=async(a,c)=>{if(!lp){const q=pos(a,c);await glide(q.x,q.y)}else{const n=4;for(let i=1;i<=n;i++){mv(lp[0]+(a-lp[0])*i/n,lp[1]+(c-lp[1])*i/n);await W(7)}}lp=[a,c]};
const rs=(p,st)=>{const o=[p[0]];let a=p[0],acc=0;for(let i=1;i<p.length;i++){const q=p[i];let d=Math.hypot(q[0]-a[0],q[1]-a[1]);while(acc+d>=st&&d>0){const t=(st-acc)/d;a=[a[0]+(q[0]-a[0])*t,a[1]+(q[1]-a[1])*t];o.push(a);d=Math.hypot(q[0]-a[0],q[1]-a[1]);acc=0}acc+=d;a=q}o.push(p[p.length-1]);return o};
const stroke=async s=>{const c=s.g?G:K,p=rs(s.p,13);await hop(p[0][0],p[0][1]);c.strokeStyle='#3b3b46';c.lineWidth=s.w;c.lineCap='round';c.lineJoin='round';c.globalAlpha=s.a;
let pr=p[0];for(let i=1;i<p.length;i++){chk();const q=[p[i][0]+RND(-.6,.6),p[i][1]+RND(-.6,.6)];c.beginPath();c.moveTo(pr[0],pr[1]);c.lineTo(q[0],q[1]);c.stroke();pr=q;compose();mv(q[0],q[1]);lp=[q[0],q[1]];await W(RND(7,11))}c.globalAlpha=1};
const reveal=async(fn,bb,sweep)=>{T.clearRect(0,0,800,560);fn(T);
const rows=Math.max(2,Math.ceil(bb.h/46)),rh=bb.h/rows,steps=Math.max(3,Math.ceil(bb.w/38));
for(let r=0;r<rows;r++){const dir=r%2?-1:1,y0=Math.round(bb.y+r*rh),y1=Math.round(bb.y+(r+1)*rh);
for(let i=1;i<=steps;i++){chk();const xa=Math.round(dir>0?bb.x+bb.w*(i-1)/steps:bb.x+bb.w*(steps-i)/steps),xb=Math.round(dir>0?bb.x+bb.w*i/steps:bb.x+bb.w*(steps-i+1)/steps);
const sx=Math.min(xa,xb),sw=Math.abs(xb-xa),sh=y1-y0;if(sw>0&&sh>0)L.drawImage(Tc,sx,y0,sw,sh,sx,y0,sw,sh);
compose();const ex=dir>0?xb:xa;if(i===1&&r===0)await hop(ex,(y0+y1)/2);else{mv(ex,(y0+y1)/2+RND(-3,3));lp=[ex,(y0+y1)/2]}await W(RND(8,12))}}};
L.clearRect(0,0,800,560);compose();
const plan=C.plan();
setCol('#444444');
for(const g of plan){
stt(g.key==='scene'?'sedang membuat sketsa pemandangan':'sedang membuat sketsa '+g.label+' 3D','sketsa');
for(const s of g.strokes){await stroke(s)}}
stt('sedang mewarnai langit','warna');setCol('#4aa8ff');
for(const p of C.SCENE.slice(0,3))await reveal(p.fn,p.bb);
stt('sedang mewarnai bukit dan rumput hijau','warna');setCol('#4fb43a');
for(const p of C.SCENE.slice(3))await reveal(p.fn,p.bb);
stt('sedang menambah bayangan 3D','detail');setCol('#2a5a2a');
for(const o of C.CATS)await reveal(c=>C.PART.shadow(c,o),C.bbox('shadow',o));
for(const o of C.CATS){const nm=o.k==='hb'?'kucing hitam putih':'kucing oranye';
stt('sedang mewarnai '+nm,'warna');setCol(o.k==='hb'?'#262629':'#f19a3e');
for(const p of['tail','body','haunch','paws','head'])await reveal(c=>C.PART[p](c,o),C.bbox(p,o));
stt('sedang menggambar detail wajah '+nm,'sketsa');setCol('#8fe05a');
for(const p of['face','collar'])await reveal(c=>C.PART[p](c,o),C.bbox(p,o))}
stt('sedang menambah rumput depan dan bunga','warna');setCol('#2d7d2a');
await reveal(c=>C.FG.fn(c),C.FG.bb);
stt('sedang merapikan gambar','detail');
for(let i=1;i<=18;i++){chk();ga=1-i/18;sa=1-.55*i/18;compose();await W(30)}
stt('gambar kucing selesai','selesai');
try{window.scDrawStatusEnd&&window.scDrawStatusEnd('gambar kucing selesai')}catch(e){}
};
HM.latest=latest;
return HM})();
window.scWord={open:()=>scwW.classList.add('on'),run:(text)=>scwRun(typeof text==='string'&&text?text:SCW_TEXT),build:scwDocx,text:()=>SCW_TEXT};
tcen=$('.tc',sc);clk=$('.tclk',sc);
const ic=[["This PC", SVI.pc, "about", "💻"], ["Recycle Bin", SVI.bin, "bin", "🗑️"], ["Notepad", SVI.note, "notepad", "📝"], ["Browser", SVI.globe, "browser", "🌐"], ["Terminal", "<svg width=\"32\" height=\"32\" viewBox=\"0 0 32 32\"><defs><linearGradient id=\"gTrm\" x1=\"0\" y1=\"0\" x2=\"1\" y2=\"1\"><stop offset=\"0\" stop-color=\"#3a3a44\"/><stop offset=\"1\" stop-color=\"#1b1b22\"/></linearGradient></defs><rect x=\"1\" y=\"1\" width=\"30\" height=\"30\" rx=\"7\" fill=\"url(#gTrm)\"/><text x=\"8\" y=\"20\" font-family=\"Consolas,monospace\" font-weight=\"700\" font-size=\"13\" fill=\"#7ee787\">&gt;_</text></svg>", "terminal"], ["EdhyX Agent", SVI.bot, "agent", "🤖"], ["Paint", SVI.paint, "paint", "🎨"], ["Artefak", SVI.art, "artefak", "🧩"], ["Microsoft Word", "<svg width=\"32\" height=\"32\" viewBox=\"0 0 32 32\"><defs><linearGradient id=\"gWord\" x1=\"0\" y1=\"0\" x2=\"1\" y2=\"1\"><stop offset=\"0\" stop-color=\"#2b7cd3\"/><stop offset=\"1\" stop-color=\"#1a4f9c\"/></linearGradient></defs><rect x=\"1\" y=\"1\" width=\"30\" height=\"30\" rx=\"7\" fill=\"url(#gWord)\"/><text x=\"16\" y=\"22\" text-anchor=\"middle\" font-family=\"Segoe UI,Arial\" font-weight=\"700\" font-size=\"17\" fill=\"#fff\">W</text></svg>", "soon:Microsoft Word"], ["Microsoft Excel", "<svg width=\"32\" height=\"32\" viewBox=\"0 0 32 32\"><defs><linearGradient id=\"gXls\" x1=\"0\" y1=\"0\" x2=\"1\" y2=\"1\"><stop offset=\"0\" stop-color=\"#21a366\"/><stop offset=\"1\" stop-color=\"#107c41\"/></linearGradient></defs><rect x=\"1\" y=\"1\" width=\"30\" height=\"30\" rx=\"7\" fill=\"url(#gXls)\"/><text x=\"16\" y=\"22\" text-anchor=\"middle\" font-family=\"Segoe UI,Arial\" font-weight=\"700\" font-size=\"17\" fill=\"#fff\">X</text></svg>", "soon:Microsoft Excel"], ["Microsoft PowerPoint", "<svg width=\"32\" height=\"32\" viewBox=\"0 0 32 32\"><defs><linearGradient id=\"gPpt\" x1=\"0\" y1=\"0\" x2=\"1\" y2=\"1\"><stop offset=\"0\" stop-color=\"#e0573a\"/><stop offset=\"1\" stop-color=\"#b7472a\"/></linearGradient></defs><rect x=\"1\" y=\"1\" width=\"30\" height=\"30\" rx=\"7\" fill=\"url(#gPpt)\"/><text x=\"16\" y=\"22\" text-anchor=\"middle\" font-family=\"Segoe UI,Arial\" font-weight=\"700\" font-size=\"17\" fill=\"#fff\">P</text></svg>", "soon:Microsoft PowerPoint"], ["WinZip / WinRAR", "<svg width=\"32\" height=\"32\" viewBox=\"0 0 32 32\"><defs><linearGradient id=\"gZip\" x1=\"0\" y1=\"0\" x2=\"1\" y2=\"1\"><stop offset=\"0\" stop-color=\"#f5c542\"/><stop offset=\"1\" stop-color=\"#d9961a\"/></linearGradient></defs><rect x=\"1\" y=\"1\" width=\"30\" height=\"30\" rx=\"7\" fill=\"url(#gZip)\"/><rect x=\"14\" y=\"5\" width=\"4\" height=\"4\" fill=\"#7a4f00\"/><rect x=\"14\" y=\"10\" width=\"4\" height=\"4\" fill=\"#7a4f00\"/><rect x=\"14\" y=\"15\" width=\"4\" height=\"4\" fill=\"#7a4f00\"/><rect x=\"13\" y=\"20\" width=\"6\" height=\"6\" rx=\"1\" fill=\"#7a4f00\"/></svg>", "soon:WinZip / WinRAR"], ["PDF Reader", "<svg width=\"32\" height=\"32\" viewBox=\"0 0 32 32\"><defs><linearGradient id=\"gPdf\" x1=\"0\" y1=\"0\" x2=\"1\" y2=\"1\"><stop offset=\"0\" stop-color=\"#e8443a\"/><stop offset=\"1\" stop-color=\"#b52a22\"/></linearGradient></defs><rect x=\"1\" y=\"1\" width=\"30\" height=\"30\" rx=\"7\" fill=\"url(#gPdf)\"/><text x=\"16\" y=\"20\" text-anchor=\"middle\" font-family=\"Segoe UI,Arial\" font-weight=\"700\" font-size=\"10\" fill=\"#fff\">PDF</text></svg>", "soon:PDF Reader"], ["Python", "<img alt='Python' src='data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAEAAAABACAYAAACqaXHeAAAMsUlEQVR4nO1ae4xc11n//b5z77x21+tNGhMSp5BGKdQJToQTO8/uumpD1f4RHh0XBYmSSqFpQRQEEgJqz04C5SWCRKuAoVWk0iKxw0MgVKVqKF7sJI5j05CoDmmTOoI8FCf2rvc1M/fec378MbPO2rs7nlnPxkL4Jx3N6N5zzznfd77vnO8FXMRFXMT/Z/CCzCkB42AFwNGjNda2lAUAqEIA9c4u5p1ARTYK2KbroNou+o59JY6Ow7X6Iqw3Q9aXARVZBUC1yrD08bbKzLsipxFLwmDm6CK4hsHNzM4VTzz7J5xf2rc8IbeejFg3BpTLcrVaa7e3P1i/2ny4K0BjRLgeQVdCYZgutpZGeEBqgDwh8pjBDsHpmzh5cvLgn767DgCoyHAWI/uB9WGARJC6afebN8dR6TckfdTlBgYEQD6BfAoFD0AAJIAEDbQI5mLQRZDP4H3yIqAvz77x8hePPnz9XLk84Wq1XZ1VqEf0mQEiKiCqDNsrpx4wF/+WuXwUsgZClmRsUewAsDUzl8wvQZQoQRAgs6hoLl9AaDae9835Tx76/LsOViqys1XqfGD9GggAKm3id+w+8cVcacNuBB+FtIGQpVNmLrK4GAMykDyTeKAlBTCCjmREmilrhGx+OoW591lh4LFbKtPbq1WGcnnC9WvNfZOARZ2/eff0T8TF4Ud9MpsRblY+uS8zN2khvda5/Jdo7n0hbQhk98yXUlcYirPm7HP+yo3bjrwGjyqFlkSdF/omAce3tJjpiJ9F8HJRKZJP/+ipB0f+/giGTj794KVPKq3/0pp4Tsa+MRucK/xY9MqpragylMvqy9r7xoBNR1u7IWAEEFv/w/OjFUVbB1Hctlexh70U0rpgZq3Dr3sIAJwTgEsAAOX+rDvqzzBnQO2rTaTdO1nlPwHIAGDH7ulPuMKQZY0ZT3INekwynL/YL8V6MAAwg1+Y8S4/ePeO3VPfEO1RQFtp0S/45pzYi/6vM/rOABFeUAbSh2ROFpfuoovvkgJ8cy47uz8Jt/xGeOewtp2QeHY7vgWERAojccmiqLAxHw2MxBbl23ZOhLi0MYoH2q39nxZzLYf5lsv2UcKy1us4PX3Qsss7OzO3VKbvYW7oet+YCaStPr4CQQjCzzPKb1bWVMs+WKW7FFx+0FSf/9DB39v4WGvvlttDUsWAKsgVXq6A7lVAYo0t4rf9gYaz+vQZi42KUlYnr7pu+G9ru/g33Q67fc/U+53Lbc58M7BlJXaED046jPiF2Y8P/8jQm+n0bEoA2LgRwKahhKwutJZbMbJ6TiZ0JwFtR2THnulP0+Xvk0+uhIJbaQSJjuxesiQNkubOpQaSQr40ZE++4m5O7/uhy4O79ivpTDPRkk10sdWd8dDCXHN8aOzgcxMTZbdrV62jxJ5TAhbFfsfnpv48Hhi+3ycJILfqpz0robKeTIIsRYBZyXI2QiNid+aMlrfNBeQ/tLD/9o+U7qwdOJckdGTAIvHbd0//cjw4fH86dyoR5ag++hAd9P6MbgCgAKTOI4BIpRCQJUFn0pBkWb5oQ8rZ3+mZW7divPqWWqfLilxenZBKxWq7ELb99twP0uzzWX3BA4oIOpDsW+sFLUlJoSgGQVDLRzTEzXpI48H4B5rz7gFWEYDyqnSu+mIU4wZQzqWfjgpDQ6F1Sl9IA4aSBxpIEVyuY09DlM6mgcZPLBy68yqy5lVZmdZVCZqs0m/bqxjQPSFtXnjrjcaQNQNew5sI+VynQ5MAfVDIDUUFpOHjAICx0e4Z0Pa3xVdO3WhR4ZqQ1nFBd18KFhcClR3DpJtupMPXdmE8EZlksI8CAPZNrngQrkjU8S3ltmsbbnO5IgT0NQzVKwT5KJezJBQejhjg5T4W6h5Qh00RLTQDBdwwvf+OEVYRVrIUO+6qZDf01/fqEZIgJXFpJA71E889/eAlDy0cuPUzAxvs3UnTe3L19ZNgkklxzJGY4ZrW00p3DJhs25gUflgKpyN4Pa8f8pIySV6QF9BqUpAUsKwhtIkWJNFFjAc35iw79cLjL126UwduvFFx/o/TeuqBLlSSCi7v4IxXAcC+ffuWfbOyHdAOOoq4VMED6pEFCgKoKD/oLIrevsOhJaqrRSbhdChFOv2UEiA/pcb8Vw9Uhn9VT2y9LokvedQxlNKmAru7QgUHCLYJAMZW6LACA0SAQqViFApQ6JH2ECwumIsihnTuyan6wD+8MR8/PxfsFISQAQEeyoQAoLXrBsFDMKglBQhI0MAjeBlg0OFbfi4JlzwcExsajRDMejuQSQ2s9m51S3B8XNgz3cs8UAjB5QeNofnqyXrxF5//3ZGvSxjC66X34lQ+D4LwLgZABBkYtUhmSBH7FM3MI44B5HNoFi7H/ZfeU8/Gfgoxf9waHs1m78QD6HiEr8CAdgqKFPZM10GDcG4bXwrB5UrG0PzeM68Ojs7v5Vzz7rG/bh7ix/J5K5wxwOL/RXUIALK2Kvj2+4hADBSbHo25NADkWm0R2ZnptqVYWQIW01DCCZoDVrGjl0whWkRDtjA1PfiR+c9cXmg8/YHDhQFckcykaMwrkOdweQQu5QyJ0D4a7DyMMMILRDgOAPtW6LDiwKOLz4mXadY+qTqsXfBxYYj1xD907M/44vz8lscKhXBFfSpJg9C2IunYqZFGot1oACOC0XlZoKL5ZoD3/G8AGBsbW2YMdXaHFf6zm3kIOPgG/uP7Gx7R4S33ohi9p/FWIzVjvKaF9wESlIvJJNHJJHMvtZ5Wl23kitzddLTW7miP+2QBnSM1EswY0gXg+5hGs3gb0iCYLligEwBABcuZaHpmZOfktCqwlVziFRnQysCK2RsvPhuy5vcsLgJSh/ASISEggkDYWg2nPkOISAD/AqA3ZwgARitwR/7yphSwr1ouT2F1BrSpDZiFAEY9Jn36DglyRktmswWP3AQAjPfiDAHA5Dg8IDJr7M0WZk9ZlLPOUgAhj9CyvS5M8dHbK1EWb4jNez0ycNu3XtVE2VWrK0eJVz9hSZUnYE/9/uVvyKe/GRUGDKSX5Jfa6xBav4DHKQg011pDdzxYOtL5NgAhBKWFUhQnM+lrWerGVYGhXFtbTLC2i74dF9y7/XNTW3JDG3/FJykUUiy5s0lGQDbXitL0GC+MI9L6GWEsRpY1wlSW6Kc37Jx8qx0UXVUnzxkVru2ib1dlfHbHnlPPWJT7FOSvVPBuMVQJ8yTQxCB8EM26PAJIIM00Q6IpiWQ3hVBarK1ZBous4Rr+YH02fWDDzif/q5vcQPeq2q77AYBte1Wqv3bcosFNAoCRuePcjGP2teqtM/Un7vjHwmD0k43ZtGMGWJAvlCLXmPcfLt6+/xvdLuO7X/9w/tor/PKNm0qIyzYlvL6WtJbbXWKk+8wQqcWStSOf4sLZrzskwVYd0WcCiZ9pPP7+HwWDdSyFU1C+FBH1pMYbv/Xqqt0myg7fqakb4oEes8Nv5wWXGzn/umfc7axWl2V/VwNBS5sBhQF3H2I7XSwGAAhL4gZEi7shAAMxmvPz35XwGvaNOoxNLvPzyM6ZoLOxxvT48p0au67c8+VPAo2F7EydDlQUM47yrZMxawRkmVJQKmQw0ZokpIlNWi3Z0QvWp0CiBxBvnxMhSIWiMU3CC415/4WAEDnjZ/NFd3Wz4TMAUb+tzAvOgEVIUBwb0kzH0wQ7B0f3vw4A9cnt/5y5whEzDq+HhbkOsf61OUGkfFRy9Gk4MDi6/3U9cUtRx0YLxdFDx9JmeDpXdIYAgf11svonAZcdb9V+gifbAZTeqsAEC0mAOb4XAHjbwToATEzARRGv8UkQAXrZCQBAeUtfxKF/DHizZRNI+hqEe2mUAtRtrQBJSxo+FErR9cmTd345pPrDJDZXMO0m7T0uJhv17NsDufpzLde2u2vunPP2Y5BFLBofC/vvfKh4We7XmicTCfLooWhCggqDjo351u1QyLkIjsi8ZkJTY/nb//3b3Ro53aC/DAAIVUhWw8KBO34nLtieKO9y6bxH5oNnqybIFi/8RaZoMejG08mBDGCuUDAiZ8ga/tlkNnxy4AMHjvSTeGCdvFZVYKwizO2//YZ8wf26hLvjotsAAEgDQiZ4r3bUs23rGBE5AjFbEeEkIPM6SvGv/uc7+Iur751saKLseI6Sl16xbm770sXq4OhmT3xQ1JiCtgZhM4RhEjmS8F4itQDwBMkXzfAUHL4ZYf4AbzqSAt3b9r1iXeMWUsVQO8qzd02HPziMNB0BfSkJ5hRliU8wW0rjk9w52ThzjLIDaqEfVt8Fgyow/dto1CKmy74TZbeWwsf/E5BAVWBSpd1ga630vIiLuIiLOB/8LzAfwjHs6SIIAAAAAElFTkSuQmCC' width='20' height='20' style='display:block;width:20px;height:20px'>", "soon:Python"]];const icg=H('div','icg',desk);const icLabel=n=>n.replace(/^Microsoft /,'').replace(/ \/ WinRAR$/,'').replace('EdhyX Agent','Agent AI');ic.forEach((a,i)=>{const e=H('div','ic',icg,'<b>'+a[1]+'</b><span class=il>'+esc(icLabel(a[0]))+'</span>');e.title=a[0];e.dataset.app=a[2];if(a[3])e.dataset.emo=a[3];let tm=0;e.onclick=ev=>{ev.stopPropagation();hidePn();$$('.ic',desk).forEach(x=>x.classList.remove('on'));e.classList.add('on');const n=Date.now();if(n-tm<450||matchMedia('(pointer:coarse)').matches){a[2]==='bin'?openApp('explorer',['Recycle Bin']):(a[2]==='soon:Microsoft Word'?window.scWord.open():a[2].startsWith('soon:')?toast(a[2].slice(5)+' belum terpasang'):openApp(a[2]))}tm=n}});
desk.addEventListener('pointerdown',e=>{if(e.target===desk||e.target.classList.contains('ic')){hidePn();$$('.cm',sc).forEach(x=>x.remove())}});
desk.addEventListener('contextmenu',e=>{if(e.target!==desk)return;e.preventDefault();const m=H('div','cm',sc);const r=sc.getBoundingClientRect();m.style.left=Math.min(e.clientX,r.width-190)+'px';m.style.top=Math.min(e.clientY,r.height-200)+'px';[['🔄 Segarkan',()=>tb()],['📁 Folder baru',()=>{const d=R.c.Desktop;d.c[uniq(d,'Folder baru')]={t:'d',c:{}};fsv();toast('Dibuat di Desktop')}],['🎨 Personalisasi',()=>openApp('settings')],['📊 Task Manager',()=>openApp('taskmgr')]].forEach(a=>{const b=H('button',0,m,a[0]);b.onclick=()=>{m.remove();a[1]()}})});
let lp;desk.addEventListener('pointerdown',e=>{if(e.target!==desk)return;lp=setTimeout(()=>desk.dispatchEvent(new MouseEvent('contextmenu',{clientX:e.clientX,clientY:e.clientY,bubbles:true,cancelable:true})),650)});['pointerup','pointermove'].forEach(v=>desk.addEventListener(v,()=>clearTimeout(lp)));
mk('sm','<input id=sq placeholder="Ketik untuk mencari aplikasi, web, atau perintah" style="width:100%"><h4>Disematkan</h4><div class=gr id=sg></div><h4>Direkomendasikan</h4><div id=sr style="font-size:13px"></div><div class=sf><span>👤 EdhyX</span><span><button class=bt id=lkb>🔒</button> <button class=bt id=rsb>🔄</button> <button class=bt id=pwb>⏻</button></span></div>',()=>{const q=$('#sq');q.value='';fil('');$('#sr').innerHTML=S.rec.length?S.rec.map(x=>'<div style="padding:6px">📄 '+esc(x)+'</div>').join(''):'<div style="color:var(--t2);padding:6px">Belum ada file terbaru.</div>'});
const fil=q=>{const g=$('#sg');g.innerHTML='';LIST.filter(i=>APPS[i].n.toLowerCase().includes(q.toLowerCase())).forEach(i=>{const b=H('button',0,g,'<b>'+APPS[i].i+'</b>'+esc(APPS[i].n));b.onclick=()=>openApp(i)})};
$('#sq').oninput=e=>fil(e.target.value);$('#sq').onkeydown=e=>{if(e.key!=='Enter')return;const q=e.target.value.trim(),k=LIST.find(i=>APPS[i].n.toLowerCase().includes(q.toLowerCase()));if(k)openApp(k);else if(q){const w=openApp('browser');if(w){$('.u',w.body).value=q;$('.go',w.body).click()}}};
$('#lkb').onclick=lock;$('#rsb').onclick=()=>{shut(1)};$('#pwb').onclick=()=>shut();
mk('qs','<div class=tl></div><div class=sl2>☀️<input type=range min=30 max=100 id=qb></div><div class=sl2>🔊<input type=range min=0 max=100 id=qv></div><div class=sl2 id=qbat>🔋 …</div>',()=>{const t=$('#qs .tl');t.innerHTML='';[['wifi','📶','Wi-Fi'],['bt','🔵','Bluetooth'],['air','✈️','Mode pesawat'],['sav','🔋','Hemat baterai'],['night','🌙','Cahaya malam'],['dark','🌓','Mode gelap']].forEach(a=>{const b=H('button',S[a[0]]?'on':'',t,'<b>'+a[1]+'</b>'+a[2]);b.onclick=()=>{S[a[0]]=S[a[0]]?0:1;if(a[0]==='air'&&S.air){S.wifi=0;S.bt=0}sv();theme();$('#qs').up()}});$('#qb').value=S.br;$('#qv').value=S.vol});
$('#qb').oninput=e=>{S.br=+e.target.value;sv();theme()};$('#qv').oninput=e=>{S.vol=+e.target.value;sv()};
mk('cp','',()=>{const d=new Date(),y=d.getFullYear(),m=d.getMonth(),f=new Date(y,m,1).getDay(),n=new Date(y,m+1,0).getDate();$('#cp').innerHTML='<div class=cd style="font-size:26px">'+d.toLocaleTimeString('id-ID')+'<br><small style="font-size:13px;color:var(--t2)">'+d.toLocaleDateString('id-ID',{weekday:'long',day:'numeric',month:'long',year:'numeric'})+'</small></div><h4>'+d.toLocaleDateString('id-ID',{month:'long',year:'numeric'})+'</h4><div class=cal>'+['M','S','S','R','K','J','S'].map(x=>'<i class=h>'+x+'</i>').join('')+'<i></i>'.repeat(f)+Array.from({length:n},(_,i)=>'<i'+(i+1===d.getDate()?' class=t':'')+'>'+(i+1)+'</i>').join('')+'</div><h4>Notifikasi</h4><div class=cd style="font-size:13px">🖥️ Selamat datang di Super Computer</div>'});
mk('wd','',()=>{const d=new Date();$('#wd').innerHTML='<div class=cd><div style="font-size:30px">🕒 '+d.toLocaleTimeString('id-ID',{hour:'2-digit',minute:'2-digit'})+'</div>'+d.toLocaleDateString('id-ID',{weekday:'long',day:'numeric',month:'long'})+'</div><div class=cd>🔋 Baterai: '+(window.__scB?Math.round(window.__scB.level*100)+'%':'n/a')+'<br>🧠 Core CPU: '+(navigator.hardwareConcurrency||'?')+' · RAM '+(navigator.deviceMemory||'?')+' GB<br>📶 '+(navigator.onLine?'Online':'Offline')+'</div><div class=cd>📝 Catatan cepat<textarea id=wq rows=3 style="width:100%;margin-top:6px" placeholder="Tulis sesuatu...">'+esc(ls.g('scQ',''))+'</textarea></div>';$('#wq').oninput=e=>ls.s('scQ',e.target.value)});
mk('tv','',()=>{const p=$('#tv');p.innerHTML='<h4>Desktop</h4><div style="display:flex;gap:8px;margin-bottom:12px"></div><h4>Jendela</h4><div class=tvw></div>';const r=p.firstElementChild.nextElementSibling;const n=Math.max(3,...wins.map(w=>w.d),curD);for(let i=1;i<=n;i++){const b=H('button','bt'+(i===curD?' p':''),r,'Desktop '+i);b.onclick=()=>{setDesk(i);hidePn()}}H('button','bt',r,'＋').onclick=()=>{setDesk(n+1);hidePn()};const v=$('.tvw',p);wins.filter(w=>w.d===curD).forEach(w=>{const c=H('div',0,v,'<div style="font-size:30px">'+APPS[w.app].i+'</div><b>'+esc(w.t)+'</b><br><button class=bt>Buka</button> <button class=bt>Tutup</button>');const bs=$$('button',c);bs[0].onclick=()=>show(w);bs[1].onclick=()=>{close(w);$('#tv').up()}});if(!v.children.length)v.innerHTML='<span style="color:var(--t2)">Tidak ada jendela di desktop ini.</span>'});
$('.ts',sc).onclick=e=>{e.stopPropagation();pan('qs')};clk.onclick=e=>{e.stopPropagation();pan('cp')};
sc.addEventListener('pointerdown',e=>{if(!e.target.closest('.pn,.tk'))hidePn()});
tb();theme();clockTxt();setInterval(()=>{if(sc)clockTxt()},15000);
try{navigator.getBattery&&navigator.getBattery().then(b=>{window.__scB=b;const u=()=>{const q=$('#qbat');if(q)q.textContent='🔋 Baterai '+Math.round(b.level*100)+'%'+(b.charging?' · mengisi daya':'')};b.addEventListener('levelchange',u);b.addEventListener('chargingchange',u);u()})}catch(e){}
}
function lock(){hidePn();const l=H('div','lk',sc,'<h1></h1><p style="font-size:20px;margin:6px 0 40px"></p><div style="opacity:.85">Ketuk untuk masuk</div>');l.style.background=WALL[S.wall];l.style.backgroundSize='cover';clockTxt();l.onclick=()=>{l.classList.add('up');setTimeout(()=>l.remove(),500)}}
function shut(re){if(!sc)return;const b=H('div','lk',sc,'<div style="font-size:50px">💻</div><p>'+(re?'Memulai ulang…':'Mematikan…')+'</p>');b.style.background='#000';wins.slice().forEach(close);setTimeout(()=>{sc.remove();sc=null;if(re)setTimeout(start,300)},1100)}
function scStatus(message,hold=2400){
try{
const ms=D.getElementById('ms');if(!ms)return;
let n=D.getElementById('sc-island-status');
if(!n){n=D.createElement('div');n.id='sc-island-status';n.className='stt';n.style.cssText='position:fixed!important;left:-10000px!important;top:0!important;width:1px!important;height:1px!important;overflow:hidden!important;pointer-events:none!important';n.innerHTML='<span></span>';ms.appendChild(n)}
const sp=n.querySelector('span');if(sp)sp.textContent=message;
clearTimeout(n._hide);n._hide=setTimeout(()=>{if(n.isConnected)n.remove()},hold);
}catch(e){}
}
function scBootChime(){
try{
const AC=window.AudioContext||window.webkitAudioContext;if(!AC)return;
const ac=new AC(),t=ac.currentTime;
const notes=[{f:523.25,d:.22,g:.055},{f:659.25,d:.24,g:.05},{f:783.99,d:.38,g:.045}];
let at=t+.035;
notes.forEach((n,i)=>{
const o=ac.createOscillator(),gain=ac.createGain();
o.type='sine';o.frequency.setValueAtTime(n.f,at);
gain.gain.setValueAtTime(.0001,at);
gain.gain.exponentialRampToValueAtTime(n.g,at+.035);
gain.gain.exponentialRampToValueAtTime(.0001,at+n.d);
o.connect(gain);gain.connect(ac.destination);o.start(at);o.stop(at+n.d+.02);
at+=n.d*.72;
});
setTimeout(()=>{try{ac.close()}catch(e){}},1500);
if(ac.state==='suspended')ac.resume().catch(()=>{});
}catch(e){}
}
function scTrackActions(){
if(!sc||sc.__tracking)return;sc.__tracking=true;
let last=0;
const report=(label)=>{
const now=Date.now();if(now-last<450)return;last=now;
scStatus('Mengoperasikan komputer · '+String(label||'menjalankan aplikasi').slice(0,55),2100);
};
sc.addEventListener('click',e=>{
const el=e.target&&e.target.closest&&e.target.closest('button,.ic,.tb,.tt,.pn,.w');
if(!el||el.id==='m_sc')return;
let label=(el.getAttribute('aria-label')||el.title||el.innerText||el.textContent||'').trim().replace(/\s+/g,' ');
if(!label)label='menggunakan panel Windows';
report(label);
},true);
sc.addEventListener('input',e=>{
const el=e.target;if(el&&/INPUT|TEXTAREA|SELECT/.test(el.tagName))report('mengetik atau mengubah data');
},true);
sc.addEventListener('keydown',e=>{
if(e.key==='Enter')report('menjalankan perintah');
else if(e.key==='Escape')report('menutup panel');
},true);
}
function start(){
if(sc)return;
build();scTrackActions();
scStatus('Buka komputer',3600);
const b=H('div','lk sc-winboot',sc,
'<div class=\"sc-boot-logo\" aria-label=\"Windows\"><i></i><i></i><i></i><i></i></div>'+
'<div class=\"sc-boot-name\">EdhyX · Super Computer</div>'+
'<div class=\"sc-boot-spinner\"></div>'+
'<div class=\"sc-boot-caption\">Memulai Windows</div>');
b.style.background='#050608';
scBootChime();
setTimeout(()=>{
if(!b.isConnected)return;
b.classList.add('up');
setTimeout(()=>{if(b.isConnected)b.remove();scStatus('Mengoperasikan komputer',1800)},520);
},1850);
}
window.SuperComputer={open:start};
function addBtn(){const m=$('#pm');if(!m||$('#m_sc'))return;const x=H('button');x.id='m_sc';x.innerHTML='<span>💻 Super Computer</span>';const v=$('#m_v');v?m.insertBefore(x,v):m.appendChild(x);x.onclick=()=>{m.hidden=true;start()}}
addBtn();new MutationObserver(addBtn).observe(D.getElementById('pm')||D.body,{childList:true});
D.addEventListener('keydown',e=>{if(!sc)return;if(e.key==='Meta'){e.preventDefault();pan('sm')}else if(e.altKey&&e.key==='F4'){const w=wins.find(x=>x.top);w&&(e.preventDefault(),close(w))}else if(e.ctrlKey&&e.shiftKey&&e.key==='Escape')openApp('taskmgr')});
})();