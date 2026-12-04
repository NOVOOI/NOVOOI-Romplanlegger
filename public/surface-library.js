/* Shared whole-model materials. Supplier textures and generic illustrations are labelled separately. */
(function(root){
 const entries=[
  {id:'keeep-fiord-blue',name:'Fiord · blå',group:'Tekstil',color:'#526e85',roughness:.95,grain:'weave',bumpScale:.00012,tile:[.04,.04],source:'KEEEP Fiord 2 · illustrert tekstil'},
  {id:'hilo-cifrado-0121',name:'Cifrado 0121',group:'Tekstil',color:'#c7c2b5',roughness:1,texture:'hilo-cifrado-0121-color.jpg',tile:[0.2789, 0.3964],source:'Cifrado 0121 · produsentens tekstilbilde · tilnærmet fysisk skala'},
  {id:'hilo-gentle-0733',name:'Gentle 0733',group:'Tekstil',color:'#8798a2',roughness:1,texture:'hilo-gentle-0733-color.jpg',normal:'hilo-gentle-0733-normal.jpg',rough:'hilo-gentle-0733-roughness.jpg',tile:[0.3723, 0.5292],source:'Gentle 0733 · produsentens tekstil og PBR-kart'},
  {id:'hilo-grain-61229',name:'Grain 61229',group:'Tekstil',color:'#d1c8ad',roughness:1,texture:'hilo-grain-61229-color.jpg',tile:[0.2, 0.2],source:'Grain 61229 · produsentens tekstilbilde · tilnærmet fysisk skala'},
  {id:'hilo-mylla-0971',name:'Mylla 0971',group:'Tekstil',color:'#686a46',roughness:1,texture:'hilo-mylla-0971-color.jpg',normal:'hilo-mylla-0971-normal.jpg',rough:'hilo-mylla-0971-roughness.jpg',tile:[0.4032, 0.4059],source:'Mylla 0971 · produsentens tekstil og PBR-kart'},
  {id:'hilo-vidar-0386',name:'Vidar 0386',group:'Tekstil',color:'#3b3430',roughness:1,texture:'hilo-vidar-0386-color.jpg',normal:'hilo-vidar-0386-normal.jpg',rough:'hilo-vidar-0386-roughness.jpg',tile:[0.2789, 0.3932],source:'Vidar 0386 · produsentens tekstil og PBR-kart'},
  {id:'vidar-333',name:'Vidar 333',group:'Tekstil',color:'#9a8170',roughness:1,texture:'vidar-0333-color.jpg',normal:'vidar-0333-normal.jpg',rough:'vidar-0333-roughness.jpg',tile:[.2789,.3932],source:'Kvadrat Vidar 4 / 0333 · produsentens tekstur'},
  {id:'fabric-sand',name:'Stoff · sand',group:'Tekstil',color:'#c8baa3',roughness:1,pattern:'weave',tile:[.15,.15],source:'Generisk stoff · illustrasjon'},
  {id:'fabric-grey',name:'Stoff · grå',group:'Tekstil',color:'#81888a',roughness:1,pattern:'weave',tile:[.15,.15],source:'Generisk stoff · illustrasjon'},
  {id:'fabric-dark',name:'Stoff · mørk',group:'Tekstil',color:'#34383b',roughness:1,pattern:'weave',tile:[.15,.15],source:'Generisk stoff · illustrasjon'},
  {id:'walnut',name:'Valnøtt',group:'Tre',color:'#886145',roughness:.45,texture:'pavilion-walnut.jpg',tile:[.3048,.3048],source:'&Tradition Walnut-V · tekstur fra leverandørens modell'},
  {id:'oak-light',name:'Eik',group:'Tre',color:'#c8a77c',roughness:.6,texture:'oak-veneer-01-color.jpg',normal:'oak-veneer-01-normal.jpg',rough:'oak-veneer-01-roughness.jpg',normalStrength:.2,tile:[1.83,1.83],source:'Eik · fotografisk referanse fra Poly Haven (CC0)'},
  {id:'black-matte',name:'Matt sort',group:'Ensfarget og metall',color:'#191919',roughness:.85,source:'Generisk matt overflate'},
  {id:'white-matte',name:'Matt hvit',group:'Ensfarget og metall',color:'#eeeae3',roughness:.85,source:'Generisk matt overflate'},
  {id:'chrome',name:'Krom',group:'Ensfarget og metall',color:'#d9d9d9',roughness:.18,metalness:1,source:'Generisk blankt metall'}
 ];

 // HÅG upholstery and footbase are independent surfaces.
 entries.push({"id": "hag-fabric-blue-green", "name": "HÅG · blue-green", "group": "Tekstil", "color": "#3e615a", "roughness": 0.95, "metalness": 0, "grain": "weave", "bumpScale": 0.00012, "tile": [0.04, 0.04], "source": "Farge tilpasset HÅG-valgene · tilnærmet visning"});
 entries.push({"id": "hag-fabric-blue", "name": "HÅG · blue", "group": "Tekstil", "color": "#445e78", "roughness": 0.95, "metalness": 0, "grain": "weave", "bumpScale": 0.00012, "tile": [0.04, 0.04], "source": "Farge tilpasset HÅG-valgene · tilnærmet visning"});
 entries.push({"id": "hag-fabric-moss", "name": "HÅG · moss", "group": "Tekstil", "color": "#646d50", "roughness": 0.95, "metalness": 0, "grain": "weave", "bumpScale": 0.00012, "tile": [0.04, 0.04], "source": "Farge tilpasset HÅG-valgene · tilnærmet visning"});
 entries.push({"id": "hag-fabric-rose", "name": "HÅG · rose", "group": "Tekstil", "color": "#b88986", "roughness": 0.95, "metalness": 0, "grain": "weave", "bumpScale": 0.00012, "tile": [0.04, 0.04], "source": "Farge tilpasset HÅG-valgene · tilnærmet visning"});
 entries.push({"id": "hag-fabric-chestnut", "name": "HÅG · chestnut", "group": "Tekstil", "color": "#684646", "roughness": 0.95, "metalness": 0, "grain": "weave", "bumpScale": 0.00012, "tile": [0.04, 0.04], "source": "Farge tilpasset HÅG-valgene · tilnærmet visning"});
 entries.push({"id": "hag-fabric-cognac", "name": "HÅG · cognac", "group": "Tekstil", "color": "#aa754b", "roughness": 0.95, "metalness": 0, "grain": "weave", "bumpScale": 0.00012, "tile": [0.04, 0.04], "source": "Farge tilpasset HÅG-valgene · tilnærmet visning"});
 entries.push({"id": "hag-fabric-light-grey", "name": "HÅG · light-grey", "group": "Tekstil", "color": "#bfc2bf", "roughness": 0.95, "metalness": 0, "grain": "weave", "bumpScale": 0.00012, "tile": [0.04, 0.04], "source": "Farge tilpasset HÅG-valgene · tilnærmet visning"});
 entries.push({"id": "hag-fabric-grey", "name": "HÅG · grey", "group": "Tekstil", "color": "#777d7b", "roughness": 0.95, "metalness": 0, "grain": "weave", "bumpScale": 0.00012, "tile": [0.04, 0.04], "source": "Farge tilpasset HÅG-valgene · tilnærmet visning"});
 entries.push({"id": "hag-fabric-sand", "name": "HÅG · sand", "group": "Tekstil", "color": "#beb39a", "roughness": 0.95, "metalness": 0, "grain": "weave", "bumpScale": 0.00012, "tile": [0.04, 0.04], "source": "Farge tilpasset HÅG-valgene · tilnærmet visning"});
 entries.push({"id": "hag-fabric-white", "name": "HÅG · white", "group": "Tekstil", "color": "#eeeae3", "roughness": 0.95, "metalness": 0, "grain": "weave", "bumpScale": 0.00012, "tile": [0.04, 0.04], "source": "Farge tilpasset HÅG-valgene · tilnærmet visning"});
 entries.push({"id": "hag-fabric-silver", "name": "HÅG · silver", "group": "Tekstil", "color": "#bcbfc0", "roughness": 0.95, "metalness": 0, "grain": "weave", "bumpScale": 0.00012, "tile": [0.04, 0.04], "source": "Farge tilpasset HÅG-valgene · tilnærmet visning"});
 entries.push({"id": "hag-fabric-black", "name": "HÅG · black", "group": "Tekstil", "color": "#202325", "roughness": 0.95, "metalness": 0, "grain": "weave", "bumpScale": 0.00012, "tile": [0.04, 0.04], "source": "Farge tilpasset HÅG-valgene · tilnærmet visning"});
 entries.push({"id": "hag-base-blue-green", "name": "HÅG · blue-green", "group": "Ensfarget og metall", "color": "#3e615a", "roughness": 0.38, "metalness": 0.15, "source": "Farge tilpasset HÅG-valgene · tilnærmet visning"});
 entries.push({"id": "hag-base-blue", "name": "HÅG · blue", "group": "Ensfarget og metall", "color": "#445e78", "roughness": 0.38, "metalness": 0.15, "source": "Farge tilpasset HÅG-valgene · tilnærmet visning"});
 entries.push({"id": "hag-base-moss", "name": "HÅG · moss", "group": "Ensfarget og metall", "color": "#646d50", "roughness": 0.38, "metalness": 0.15, "source": "Farge tilpasset HÅG-valgene · tilnærmet visning"});
 entries.push({"id": "hag-base-rose", "name": "HÅG · rose", "group": "Ensfarget og metall", "color": "#b88986", "roughness": 0.38, "metalness": 0.15, "source": "Farge tilpasset HÅG-valgene · tilnærmet visning"});
 entries.push({"id": "hag-base-chestnut", "name": "HÅG · chestnut", "group": "Ensfarget og metall", "color": "#684646", "roughness": 0.38, "metalness": 0.15, "source": "Farge tilpasset HÅG-valgene · tilnærmet visning"});
 entries.push({"id": "hag-base-cognac", "name": "HÅG · cognac", "group": "Ensfarget og metall", "color": "#aa754b", "roughness": 0.38, "metalness": 0.15, "source": "Farge tilpasset HÅG-valgene · tilnærmet visning"});
 entries.push({"id": "hag-base-light-grey", "name": "HÅG · light-grey", "group": "Ensfarget og metall", "color": "#bfc2bf", "roughness": 0.38, "metalness": 0.15, "source": "Farge tilpasset HÅG-valgene · tilnærmet visning"});
 entries.push({"id": "hag-base-grey", "name": "HÅG · grey", "group": "Ensfarget og metall", "color": "#777d7b", "roughness": 0.38, "metalness": 0.15, "source": "Farge tilpasset HÅG-valgene · tilnærmet visning"});
 entries.push({"id": "hag-base-sand", "name": "HÅG · sand", "group": "Ensfarget og metall", "color": "#beb39a", "roughness": 0.38, "metalness": 0.15, "source": "Farge tilpasset HÅG-valgene · tilnærmet visning"});
 entries.push({"id": "hag-base-white", "name": "HÅG · white", "group": "Ensfarget og metall", "color": "#eeeae3", "roughness": 0.38, "metalness": 0.15, "source": "Farge tilpasset HÅG-valgene · tilnærmet visning"});
 entries.push({"id": "hag-base-silver", "name": "HÅG · silver", "group": "Ensfarget og metall", "color": "#bcbfc0", "roughness": 0.38, "metalness": 0.5, "source": "Farge tilpasset HÅG-valgene · tilnærmet visning"});
 entries.push({"id": "hag-base-black", "name": "HÅG · black", "group": "Ensfarget og metall", "color": "#202325", "roughness": 0.38, "metalness": 0.15, "source": "Farge tilpasset HÅG-valgene · tilnærmet visning"});
 entries.push({"id": "celi-fabric-blue", "name": "Celi · blue", "group": "Tekstil", "color": "#47647c", "roughness": 0.92, "metalness": 0, "source": "Tilpasset HÅG Celi-variantens produktbilde · tilnærmet visning", "grain": "weave", "bumpScale": 0.0001, "tile": [0.04, 0.04]});
 entries.push({"id": "celi-fabric-blue-green", "name": "Celi · blue-green", "group": "Tekstil", "color": "#527578", "roughness": 0.92, "metalness": 0, "source": "Tilpasset HÅG Celi-variantens produktbilde · tilnærmet visning", "grain": "weave", "bumpScale": 0.0001, "tile": [0.04, 0.04]});
 entries.push({"id": "celi-fabric-chestnut", "name": "Celi · chestnut", "group": "Tekstil", "color": "#704c40", "roughness": 0.92, "metalness": 0, "source": "Tilpasset HÅG Celi-variantens produktbilde · tilnærmet visning", "grain": "weave", "bumpScale": 0.0001, "tile": [0.04, 0.04]});
 entries.push({"id": "celi-fabric-cognac", "name": "Celi · cognac", "group": "Tekstil", "color": "#ac784d", "roughness": 0.92, "metalness": 0, "source": "Tilpasset HÅG Celi-variantens produktbilde · tilnærmet visning", "grain": "weave", "bumpScale": 0.0001, "tile": [0.04, 0.04]});
 entries.push({"id": "celi-fabric-green-grey", "name": "Celi · green-grey", "group": "Tekstil", "color": "#a6aa8c", "roughness": 0.92, "metalness": 0, "source": "Tilpasset HÅG Celi-variantens produktbilde · tilnærmet visning", "grain": "weave", "bumpScale": 0.0001, "tile": [0.04, 0.04]});
 entries.push({"id": "celi-fabric-light-grey", "name": "Celi · light-grey", "group": "Tekstil", "color": "#b6b8b3", "roughness": 0.92, "metalness": 0, "source": "Tilpasset HÅG Celi-variantens produktbilde · tilnærmet visning", "grain": "weave", "bumpScale": 0.0001, "tile": [0.04, 0.04]});
 entries.push({"id": "celi-shell-black", "name": "Celi · black", "group": "Ensfarget og metall", "color": "#252526", "roughness": 0.4, "metalness": 0, "source": "Tilpasset HÅG Celi-variantens produktbilde · tilnærmet visning"});
 entries.push({"id": "celi-shell-chestnut", "name": "Celi · chestnut", "group": "Ensfarget og metall", "color": "#704537", "roughness": 0.4, "metalness": 0, "source": "Tilpasset HÅG Celi-variantens produktbilde · tilnærmet visning"});
 entries.push({"id": "celi-shell-crowberry", "name": "Celi · crowberry", "group": "Ensfarget og metall", "color": "#514449", "roughness": 0.4, "metalness": 0, "source": "Tilpasset HÅG Celi-variantens produktbilde · tilnærmet visning"});
 entries.push({"id": "celi-shell-slate", "name": "Celi · slate", "group": "Ensfarget og metall", "color": "#777d7c", "roughness": 0.4, "metalness": 0, "source": "Tilpasset HÅG Celi-variantens produktbilde · tilnærmet visning"});
 entries.push({"id": "celi-base-black", "name": "Celi · black", "group": "Ensfarget og metall", "color": "#242527", "roughness": 0.4, "metalness": 0, "source": "Tilpasset HÅG Celi-variantens produktbilde · tilnærmet visning"});
 entries.push({"id": "celi-base-blueberry", "name": "Celi · blueberry", "group": "Ensfarget og metall", "color": "#3e4e64", "roughness": 0.4, "metalness": 0, "source": "Tilpasset HÅG Celi-variantens produktbilde · tilnærmet visning"});
 entries.push({"id": "celi-base-rose", "name": "Celi · rose", "group": "Ensfarget og metall", "color": "#ba9695", "roughness": 0.4, "metalness": 0, "source": "Tilpasset HÅG Celi-variantens produktbilde · tilnærmet visning"});
 entries.push({"id": "celi-base-silver", "name": "Celi · silver", "group": "Ensfarget og metall", "color": "#b7babc", "roughness": 0.4, "metalness": 0.65, "source": "Tilpasset HÅG Celi-variantens produktbilde · tilnærmet visning"});
 entries.push({id:'street-wood',name:'Street · treverk',group:'Tre',color:'#caa06e',roughness:.8,pattern:'krobo-oak',tile:[.7,.16],source:'Treverk tilpasset Norfax Street-produktbildene'},{id:'street-metal',name:'Street · grønt metall',group:'Ensfarget og metall',color:'#34412d',roughness:.42,metalness:.25,source:'Grønnlakkert metall tilpasset Norfax Street-produktbildene'});
 entries.push({id:'1001af-wood',name:'1001 AF · treverk',group:'Tre',color:'#79503b',roughness:.42,pattern:'krobo-oak',tile:[1,.25],source:'1001 AF · tilpasset produktbildet'},{id:'1001af-leather',name:'1001 AF · mørkt skinn',group:'Skinn',color:'#231a17',roughness:.38,source:'1001 AF · tilpasset produktbildet'});
 entries.push(
  {id:'clay-0011',name:'Clay 0011',group:'Tekstil',color:'#bdb697',roughness:1,grain:'weave',bumpScale:.00016,tile:[.04,.04],source:'Farge tilpasset produktbildet · illustrert vevstruktur'},
  {id:'clay-0014',name:'Clay 0014',group:'Tekstil',color:'#6c6f5e',roughness:1,grain:'weave',bumpScale:.00016,tile:[.04,.04],source:'Farge tilpasset produktbildet · illustrert vevstruktur'},
  {id:'hallingdal-130',name:'Hallingdal 130',group:'Tekstil',color:'#b7b9b7',roughness:1,texture:'inland-hallingdal-130.jpg',grain:'weave',bumpScale:.00012,tile:[.14,.21],source:'&Tradition · Hallingdal 130-tekstur fra leverandørens Inland-modell'},
  {id:'vidar-733',name:'Vidar 733',group:'Tekstil',color:'#58738c',roughness:1,grain:'weave',bumpScale:.00008,tile:[.06,.06],source:'Farge tilpasset produktbildet · illustrert struktur'},
  {id:'noble-cognac',name:'Noble Cognac Leather',group:'Skinn',color:'#b88b5b',roughness:.46,grain:'leather',bumpScale:.00007,tile:[.045,.045],source:'Farge tilpasset produktbildet · illustrert skinnstruktur'},
  {id:'noble-black',name:'Noble Black Leather',group:'Skinn',color:'#252729',roughness:.44,grain:'leather',bumpScale:.00007,tile:[.045,.045],source:'Farge tilpasset produktbildet · illustrert skinnstruktur'}
 );
 entries.push(
 {id:'pavilion-chair-metal',name:'Pavilion · sort stål',group:'Metall',color:'#17191a',roughness:.3,metalness:.65,source:'Sortlakkert stål · tilpasset Pavilion-produktbildene'},
 {id:'meantime-ecriture-0210',name:'Ecriture 0210',group:'Tekstil',color:'#ded8c6',roughness:1,grain:'weave',bumpScale:.00045,tile:[.025,.025],source:'Meantime AV30 · tilpasset nettbutikkens produktbilde, illustrert struktur'},
 {id:'meantime-fiord-0571',name:'Fiord 0571',group:'Tekstil',color:'#ad3c2e',roughness:1,grain:'weave',bumpScale:.00015,tile:[.035,.035],source:'Meantime AV31 · tilpasset nettbutikkens produktbilde, illustrert struktur'},
 {id:'meantime-warm-black',name:'Warm black',group:'Metall',color:'#292524',roughness:.36,metalness:.45},
 {id:'pavilion-black-top',name:'Black linoleum',group:'Linoleum',color:'#454746',roughness:.85},
 {id:'pavilion-charcoal-top',name:'Charcoal linoleum',group:'Linoleum',color:'#77736b',roughness:.85},
 {id:'pavilion-mushroom-top',name:'Mushroom linoleum',group:'Linoleum',color:'#d9d5cb',roughness:.85},
 {id:'pavilion-black-wood',name:'Sort eik · Pavilion',group:'Tre',color:'#252625',roughness:.5,pattern:'krobo-oak',tile:[1.3,.3]}
 );
 for(const[tone,color]of[['yellow','#edc82d'],['beige','#b79762'],['red','#bf2339']])entries.push({id:'matre-stripe-'+tone,name:'Matre · '+tone+' striper',group:'Tekstil',color:'#ffffff',roughness:1,pattern:'matre-'+tone,tile:[.22,.22],source:'Striper tilpasset Matres produktbilder · illustrert vevstruktur'},{id:'matre-solid-'+tone,name:'Matre · '+tone,group:'Tekstil',color,roughness:1,grain:'weave',bumpScale:.00008,tile:[.04,.04]});
 const wood=(id,name,asset,tile=[1,1],roughness=.5)=>({id,name,group:'Tre',color:'#ffffff',roughness,texture:asset+'-color.jpg',normal:asset+'-normal.jpg',rough:asset+'-roughness.jpg',normalStrength:.2,tile,source:name+' · fotografisk referanse fra Poly Haven (CC0)'});
 entries.push({
  ...wood('oak-white','Hvitoljet eik','white-oak-veneer',[.5,.5]),
  brightness:1.32,normalStrength:.12
 },{...wood('oak-smoked','Røkt eik','oak-veneer-01',[1.83,1.83]),tint:'#a48972'},wood('oak-black','Sort eik','black-oak-veneer'),wood('ash','Ask','ash-veneer'),wood('cherry','Kirsebær','cherry-veneer'),wood('teak','Teak','teak-veneer'),wood('walnut-smoked','Røkt valnøtt','smoked-walnut-veneer'));
 for(const[id,name,color,roughness,metalness,group]of[['steel','Stål','#b2b5b5',.36,1,'Metall'],['brass','Messing','#bba064',.35,1,'Metall'],['copper','Kobber','#b97b57',.35,1,'Metall'],['bronze','Bronse','#826143',.4,1,'Metall'],['aluminium','Aluminium','#bfc2c1',.4,1,'Metall'],['glass','Glass','#d9e1df',.12,0,'Glass'],['marble-white','Lys marmor','#ddd9cf',.3,0,'Stein'],['marble-dark','Mørk marmor','#373737',.3,0,'Stein'],['leather-brown','Brunt skinn','#76513b',.55,0,'Skinn'],['leather-black','Sort skinn','#222222',.5,0,'Skinn'],['leather-natural','Natur skinn','#ba9167',.6,0,'Skinn'],['fabric-green','Grønt stoff','#606d53',1,0,'Tekstil'],['fabric-blue','Blått stoff','#4f667d',1,0,'Tekstil'],['fabric-red','Rødt stoff','#8a4b46',1,0,'Tekstil'],['fabric-white','Lyst stoff','#dfd9cd',1,0,'Tekstil']])entries.push({id,name,group,color,roughness,metalness,...(group==='Tekstil'?{pattern:'weave',tile:[.15,.15]}:{}),...(id==='glass'?{transparent:true,opacity:.38}:{}),source:'Tilnærmet '+name.toLowerCase()+' · produsentens materialprøve mangler'});
 for(const[id,name,color]of[['blue-matte','Blå','#49677f'],['green-matte','Grønn','#5c6b52'],['red-matte','Rød','#944e45'],['grey-matte','Grå','#878986'],['beige-matte','Beige','#c2b298'],['brown-matte','Brun','#73503c'],['yellow-matte','Gul','#cab35e'],['orange-matte','Oransje','#bf754b'],['pink-matte','Rosa','#bc9293'],['purple-matte','Lilla','#79637f']])entries.push({id,name,group:'Farge',color,roughness:.65,source:'Tilnærmet '+name.toLowerCase()+' · produsentens fargeprøve mangler'});
 entries.push(
  {id:'krobo-drawer-oak',name:'Krobo skuff · eik',group:'Tre',color:'#c6a070',roughness:.48,pattern:'krobo-oak',tile:[.75,.23],source:'Eikefront tilpasset Fjordfiestas produktbilder'},
  {id:'krobo-leather-tan',name:'Krobo · lyst brunt lær',group:'Skinn',color:'#d48a40',roughness:.43,grain:'leather',bumpScale:.00008,tile:[.045,.045],source:'Tilpasset produktbildene · tilnærmet farge'},
  {id:'krobo-leather-black',name:'Krobo · sort lær',group:'Skinn',color:'#292827',roughness:.43,grain:'leather',bumpScale:.00008,tile:[.045,.045],source:'Tilpasset produktbildene · tilnærmet farge'},
  {id:'krobo-oak',name:'Krobo eik',group:'Tre',color:'#dbc29b',roughness:.57,pattern:'krobo-oak',tile:[2,.45],source:'Krobo eik · tilpasset produktbildet'},
  {id:'fjord-blue',name:'Fjordfiesta blå',group:'Farge',color:'#243d68',roughness:.37},
  {id:'fjord-graphite',name:'Grafitt',group:'Farge',color:'#434444',roughness:.5},
  {id:'fjord-natural-weave',name:'Naturflett',group:'Tekstil',color:'#b7a287',roughness:.93,grain:'weave',bumpScale:.00035,tile:[.07,.07]},
  {id:'fjord-green-weave',name:'Grønn snorflett',group:'Tekstil',color:'#424936',roughness:.93,grain:'weave',bumpScale:.00035,tile:[.07,.07]}
 );
 // Colors sampled from the LK Hjelle swatch photos. Surface detail is simulated.
 const hjelleFinishes=[
  ['hjelle-bardal-110','Bardal 110','Tekstil','#b6aea0',.97,'weave',.05],
  ['hjelle-capture-4301','Capture 4301','Tekstil','#a29c90',.97,'weave',.05],
  ['hjelle-hallingdal-227','Hallingdal 227','Tekstil','#b6a18c',.97,'weave',.05],
  ['hjelle-remix-762','Remix 762','Tekstil','#536678',.97,'weave',.05],
  ['hjelle-moonlight','Saueskinn Moonlight','Skinn','#d6d0c3',1,'weave',.025],
  ['hjelle-bardal-220','Bardal 220','Tekstil','#b6b2aa',.97,'weave',.05],
  ['hjelle-vintage-cognac','Vintage Cognac','Skinn','#935932',.49,'leather',.06],
  ['hjelle-hemsen-sand','Hemsen Anilin Sand','Skinn','#8d6e4c',.59,'leather',.06],
  ['hjelle-dunes-dark','Dunes Dark Brown','Skinn','#3c312a',.78,'leather',.06],
  ['hjelle-prescott-black','Prescott Sort','Skinn','#171815',.5,'leather',.06],
  ['hjelle-oak-natural','Lakkert eik','Tre','#b89a73',.57],
  ['hjelle-oak-smoked','Røkt eik','Tre','#665044',.63],
  ['hjelle-oak-black','Sortlakkert eik','Tre','#111111',.53]
 ];
 for(const [id,name,group,color,roughness,grain,size] of hjelleFinishes){
  entries.push({id,name,group,color,roughness,grain,tile:size?[size,size]:null,
   bumpScale:grain==='leather'?.00012:.00022,source:'LK Hjelle · tilnærmet overflate'});
 }
 const norm=s=>String(s||'').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/ø/g,'o').replace(/æ/g,'ae').toLowerCase().replace(/[_-]+/g,' ').replace(/\s+/g,' ').trim();
 const materialAttribute=/textil|tekstil|trekk|stoff|fabric|uphol|leather|skinn|treverk|treslag|material|finish|overflate|wood|farge|colou?r|understell/;
 function recipe(attribute,value){const t=norm(value),a=norm(attribute),has=r=>r.test(t);let id;
  if(has(/mushroom.*linoleum/))id='pavilion-mushroom-top';
  else if(has(/charcoal\s*\/\s*(?:walnut|valnott)/))id='pavilion-charcoal-top';
  else if(has(/black.*linoleum/))id='pavilion-black-top';
  else if(has(/\bclay[ -]*0*11\b/))id='clay-0011';
  else if(has(/\bclay[ -]*0*14\b/))id='clay-0014';
  else if(has(/hallingdal[ -]*0*130\b/))id='hallingdal-130';
  else if(has(/^(?:cifrado 0?121|gentle(?: 2)? 0?733|grain 61229|mylla 0?971|vidar(?: 4)? 0?386)$/)){const key=norm(value).replace(/(?:gentle 2|vidar 4)/,m=>m.split(' ')[0]),match=key.match(/^(cifrado|gentle|grain|mylla|vidar) (\d+)$/);id='hilo-'+match[1]+'-'+(match[1]==='grain'?match[2]:match[2].padStart(4,'0'));}
  else if(has(/vidar(?:\s*4)?[ -]*0*733\b/))id='vidar-733';
  else if(has(/noble.*cognac|cognac.*noble/))id='noble-cognac';
  else if(has(/noble.*black|black.*noble/))id='noble-black';
  else if(has(/saueskinn.*moonlight|moonlight.*saueskinn/))id='hjelle-moonlight';
  else if(has(/\bbardal 110\b/))id='hjelle-bardal-110';
  else if(has(/\bcapture 4301\b/))id='hjelle-capture-4301';
  else if(has(/\bhallingdal(?: 65)? 227\b/))id='hjelle-hallingdal-227';
  else if(has(/\bremix 762\b/))id='hjelle-remix-762';
  else if(has(/\bbardal 220\b/))id='hjelle-bardal-220';
  else if(has(/cognac.*vintage|vintage.*cognac/))id='hjelle-vintage-cognac';
  else if(has(/hemsen.*sand|sand.*hemsen/))id='hjelle-hemsen-sand';
  else if(has(/dunes.*(?:dark brown|morkebrun)/))id='hjelle-dunes-dark';
  else if(has(/prescott.*(?:sort|black)|(?:sort|black).*prescott/))id='hjelle-prescott-black';
  else if(has(/kanvas|canvas/)&&has(/\beik\b|\boak\b/))id=has(/sort|black/)?'hjelle-oak-black':has(/rokt|smoked/)?'hjelle-oak-smoked':'hjelle-oak-natural';
  else if(has(/vidar(?:\s*4)?[\s/:-]*0?333\b/))id='vidar-333';
  else if(has(/valnott|walnut/))id=has(/rokt|smoked|dark/)?'walnut-smoked':'walnut';
  else if(/treverk|treslag|wood/.test(a)&&has(/hvitoljet|white oil/))id='oak-white';
  else if(/treverk|treslag|wood/.test(a)&&has(/oljet natur|ubehandlet|natural oil/))id='oak-light';
  else if(has(/\beik\b|\boak\b/))id=has(/sort|svart|black/)?'oak-black':has(/rokt|smoked/)?'oak-smoked':has(/hvit|white|bleach|soap/)?'oak-white':'oak-light';
  else if(has(/^(?:cherry red|kirsebaerrod)$/))return {id:'cherry-red',name:value,group:'Farge',color:'#622f3a',roughness:.57,source:'Kirsebærrød · tilnærmet visning av nettbutikkvarianten'};
  else if(has(/\bask\b|\bash\b/))id='ash';else if(has(/teak/))id='teak';else if(has(/kirsebaer|cherry/))id='cherry';
  else if(has(/krom|chrome/))id='chrome';else if(has(/messing|brass/))id='brass';else if(has(/kobber|copper/))id='copper';else if(has(/bronse|bronze/))id='bronze';else if(has(/alumin/))id='aluminium';else if(has(/\bstal\b|\bsteel\b|inox/))id='steel';
  else if(has(/glass|clear|transparent/))id='glass';else if(has(/marmor|marble|travertin|stein|stone/))id=has(/sort|black|dark|marquina/)?'marble-dark':'marble-white';
  else if(has(/skinn|leather|laer|anilin|dunes|sorensen|sahara|prescott|cognac vintage|vintage cognac/))id=has(/sort|svart|black/)?'leather-black':has(/natur|natural|sand|cognac|tan|lys brun|light brown/)?'leather-natural':'leather-brown';
  else if(/textil|tekstil|trekk|stoff|fabric|uphol/.test(a)||has(/vidar|mylla|hallingdal|remix|steelcut|fiord|sunniva|boucle|velour|velvet|wool|ull|cotton|bomull|linen|\blin\b/))id=has(/sort|black|charcoal|anthracite/)?'fabric-dark':has(/gronn|green|olive/)?'fabric-green':has(/bla|blue|navy/)?'fabric-blue':has(/rod|red|burgundy/)?'fabric-red':has(/hvit|white|ivory/)?'fabric-white':has(/beige|sand|natur|cream/)?'fabric-sand':'fabric-grey';
  else if(has(/sort|svart|black/))id='black-matte';else if(has(/hvit|white|ivory/))id='white-matte';
  else if(has(/bla|blue|navy/))id='blue-matte';else if(has(/gronn|green|olive/))id='green-matte';else if(has(/rod|red|burgundy/))id='red-matte';else if(has(/gra|grey|gray/))id='grey-matte';else if(has(/beige|sand|cream/))id='beige-matte';else if(has(/brun|brown|cognac/))id='brown-matte';else if(has(/gul|yellow|mustard/))id='yellow-matte';else if(has(/oransje|orange/))id='orange-matte';else if(has(/rosa|pink/))id='pink-matte';else if(has(/lilla|purple/))id='purple-matte';
  else if(materialAttribute.test(a))return {id:'neutral',name:value,group:'Materiale',color:'#bcb9b2',roughness:.65,source:'Materialet finnes i nettbutikken. Ingen verifisert tekstur eller fargeprøve ennå; vises nøytralt.'};
  else return null;
  const base=lookup.get(id);return {...base,base:id,...(has(/oljet|oiled/)&&base.group==='Tre'?{roughness:.5}:has(/lakk|lacquer/)&&base.group==='Tre'?{roughness:.32}:{}),...(id==='vidar-333'||id.startsWith('hilo-')?{}:{source:base.source+' · tilnærmet visning av nettbutikkvarianten'})};
 }
 // Family names on these four store pages explicitly refer to these colour numbers.
 const hjelleTextileProducts=new Set([57636,57717,58080,58153]);
 const hjelleTextileNames={'bardal (gu)':'Bardal 110','capture (gabriel)':'Capture 4301','hallingdal 65 (kvadrat)':'Hallingdal 227','remix (kvadrat)':'Remix 762'};
 function productVariantId(shop,attribute,value){
  const hiloNames={cifrado:'Cifrado 0121',gentle:'Gentle 0733',grain:'Grain 61229',mylla:'Mylla 0971',vidar:'Vidar 0386'};
  const resolved=Number(shop?.id)===67831&&/textil|tekstil|trekk|stoff|fabric|uphol/i.test(attribute)?hiloNames[norm(value)]:hjelleTextileProducts.has(Number(shop?.id))&&/textil|tekstil|trekk|stoff|fabric|uphol/i.test(attribute)?hjelleTextileNames[norm(value)]:null;
  return variantId(attribute,value,resolved);
 }
 function variantId(attribute,value,resolved){return 'variant:'+encodeURIComponent(JSON.stringify(resolved&&resolved!==value?[attribute,value,resolved]:[attribute,value]))}
 function get(id){if(lookup.has(id))return lookup.get(id);if(typeof id!=='string'||!id.startsWith('variant:')||id.length>1600)return null;try{const pair=JSON.parse(decodeURIComponent(id.slice(8)));if(!Array.isArray(pair)||![2,3].includes(pair.length)||pair.some(x=>typeof x!=='string'||x.length>300))return null;const e=recipe(pair[0],pair[2]||pair[1]);return e?{...e,id,name:pair[1],attribute:pair[0],value:pair[1]}:null}catch{return null}}
 function choices(shop,selection={}){if(!shop)return[];if(Number(shop.id)===65542)return [['vidar-333','Kvadrat Vidar 4 · brun'],['fabric-grey','Kvadrat Remix 3 · grå'],['fabric-sand','Kvadrat Canvas 2 · sand'],['keeep-fiord-blue','Kvadrat Fiord 2 · blå']].map(([id,name])=>({...get(id),id,name,attribute:'Tekstil',value:name,variantAttribute:true,source:id==='vidar-333'?'Kvadrat Vidar 4 / 0333 · produsentens tekstur':'Tekstil fra KEEEPs program · illustrert struktur og farge, ikke en eksakt materialprøve'}));const attrs=(shop.materialAttrs||shop.attrs||[]).filter(a=>!/modul|module|storrelse|size|bredde|width|hoyde|height|lengde|length|dybde|depth|prisgruppe|price group/.test(norm(a.name))||/textil|tekstil|trekk/.test(norm(a.name))).map(a=>({...a,rank:/textil|tekstil|trekk|stoff|fabric|uphol|leather|skinn|^seat$/.test(norm(a.name))?0:/understell|leg|base/.test(norm(a.name))?4:/treverk|treslag|material|finish|overflate|wood/.test(norm(a.name))?1:/farge|colou?r/.test(norm(a.name))?2:3}));
  const candidates=[];for(const a of attrs){const variantAttribute=(shop.attrs||[]).some(x=>x.name===a.name);if(!variantAttribute&&a.terms.length!==1)continue;for(const term of a.terms){const value=typeof term==='string'?term:term.name,e=get(productVariantId(shop,a.name,value));if(!e)continue;if(variantAttribute&&shop.type==='variable'&&shop.variantsLoaded&&!(shop.vars||[]).some(v=>(!v.sel[a.name]||v.sel[a.name]===value)&&(shop.attrs||[]).every(b=>b.name===a.name||!selection[b.name]||!v.sel[b.name]||v.sel[b.name]===selection[b.name])))continue;candidates.push({...get(productVariantId(shop,a.name,value)),rank:a.rank,variantAttribute})}}
  const rank=Math.min(...candidates.map(e=>e.rank));return candidates.filter(e=>e.rank===rank);
 }
 function selected(shop,selection={}){return choices(shop,selection).find(e=>selection[e.attribute]===e.value)||choices(shop,selection).find(e=>!e.variantAttribute)||null}
 const lookup=new Map(entries.map(e=>[e.id,Object.freeze(e)])),textures=new Map(),pending=new Map();
 function texture(file,color){const key=file+'|'+color;if(textures.has(key))return textures.get(key);const T=root.THREE;let resolve,reject;const task=new Promise((a,b)=>{resolve=a;reject=b}),t=new T.TextureLoader().load('materials/'+file,()=>resolve(t),undefined,e=>reject(e));t.flipY=false;t.wrapS=t.wrapT=T.RepeatWrapping;t.encoding=color?T.sRGBEncoding:T.LinearEncoding;t.anisotropy=4;textures.set(key,t);pending.set(key,task);task.catch(()=>{textures.delete(key);pending.delete(key)});return t}
 function pattern(kind){const key='pattern:'+kind;if(textures.has(key))return textures.get(key);const T=root.THREE,c=document.createElement('canvas');c.width=c.height=128;const ctx=c.getContext('2d'),pixels=ctx.createImageData(128,128);let seed=7123;for(let y=0;y<128;y++)for(let x=0;x<128;x++){seed=(Math.imul(seed,1664525)+1013904223)>>>0;const grain=kind==='leather'?4*Math.sin(x*2*Math.PI/8+2*Math.sin(y*2*Math.PI/16))+3*Math.cos(y*2*Math.PI/8+x*2*Math.PI/16):kind==='wood'?Math.sin(x*.3+Math.sin(y*.035)*2)*12:((x%4<2?8:-8)+(y%4<2?5:-5));const n=Math.max(180,Math.min(255,230+grain+(seed/4294967296-.5)*12)),i=(y*128+x)*4;pixels.data[i]=pixels.data[i+1]=pixels.data[i+2]=n;pixels.data[i+3]=255}ctx.putImageData(pixels,0,0);const t=new T.CanvasTexture(c);t.wrapS=t.wrapT=T.RepeatWrapping;t.encoding=T.sRGBEncoding;t.anisotropy=4;textures.set(key,t);return t}
 function kroboGrain(){
  const key='krobo-oak';
  if(textures.has(key))return textures.get(key);
  const canvas=document.createElement('canvas');
  canvas.width=1024;canvas.height=256;
  const ctx=canvas.getContext('2d'),image=ctx.createImageData(canvas.width,canvas.height);
  for(let y=0;y<canvas.height;y++)for(let x=0;x<canvas.width;x++){
   const curve=y+1.2*Math.sin(x*.005)+.5*Math.sin(x*.013+y*.02);
   const grain=2*Math.sin(curve*.8)+1.5*Math.sin(curve*2.7)+.8*Math.sin(curve*6.2);
   const value=246+grain;
   const at=(y*canvas.width+x)*4;
   image.data[at]=image.data[at+1]=image.data[at+2]=value;
   image.data[at+3]=255;
  }
  ctx.putImageData(image,0,0);
  const texture=new root.THREE.CanvasTexture(canvas);
  texture.wrapS=texture.wrapT=root.THREE.RepeatWrapping;
  texture.encoding=root.THREE.sRGBEncoding;
  texture.anisotropy=4;
  textures.set(key,texture);
  return texture;
 }
 function matreStripes(kind){
  const key='stripe:'+kind;if(textures.has(key))return textures.get(key);
  const canvas=document.createElement('canvas');canvas.width=256;canvas.height=128;
  const ctx=canvas.getContext('2d'),im=ctx.createImageData(256,128),colors={yellow:[237,200,45],beige:[183,151,98],red:[191,35,57]},accent=colors[kind]||colors.beige;
  for(let y=0;y<128;y++)for(let x=0;x<256;x++){const rgb=x<128?[228,216,193]:accent,n=((x*31+y*17)%13-6)*.55+(x%2?1:-1)+(y%2?1:-1),i=(y*256+x)*4;for(let c=0;c<3;c++)im.data[i+c]=rgb[c]+n;im.data[i+3]=255}
  ctx.putImageData(im,0,0);const t=new root.THREE.CanvasTexture(canvas);t.wrapS=t.wrapT=root.THREE.RepeatWrapping;t.encoding=root.THREE.sRGBEncoding;t.anisotropy=8;textures.set(key,t);return t;
 }
 function maps(e){return{map:e.texture?texture(e.texture,true):e.pattern?.startsWith('matre-')?matreStripes(e.pattern.slice(6)):e.pattern==='krobo-oak'?kroboGrain():e.pattern?pattern(e.pattern):null,normalMap:e.normal?texture(e.normal,false):null,roughnessMap:e.rough?texture(e.rough,false):null,bumpMap:e.grain?pattern(e.grain):null,bumpScale:e.bumpScale??1}}
 async function ready(ids){for(const id of new Set(ids||[])){const e=get(id);if(e)maps(e)}await Promise.all([...pending.values()])}
 /* Use metre-space box projection so texture scale does not depend on source format or UVs. */
 function project(mesh,tile){const T=root.THREE,source=mesh.geometry,geo=source.index?source.toNonIndexed():source.clone(),positions=geo.getAttribute('position'),uv=new Float32Array(positions.count*2),a=new T.Vector3(),b=new T.Vector3(),c=new T.Vector3(),n=new T.Vector3(),ab=new T.Vector3(),ac=new T.Vector3();
  for(let i=0;i<positions.count;i+=3){a.fromBufferAttribute(positions,i).applyMatrix4(mesh.matrixWorld);b.fromBufferAttribute(positions,Math.min(i+1,positions.count-1)).applyMatrix4(mesh.matrixWorld);c.fromBufferAttribute(positions,Math.min(i+2,positions.count-1)).applyMatrix4(mesh.matrixWorld);n.crossVectors(ab.subVectors(b,a),ac.subVectors(c,a));const x=Math.abs(n.x),y=Math.abs(n.y),z=Math.abs(n.z);for(let j=0;j<3&&i+j<positions.count;j++){const p=j===0?a:j===1?b:c;uv[(i+j)*2]=(x>=y&&x>=z?p.z:p.x)/tile[0];uv[(i+j)*2+1]=(y>=x&&y>=z?p.z:p.y)/tile[1]}}
  geo.setAttribute('uv',new T.BufferAttribute(uv,2));geo.setDrawRange(source.drawRange.start,source.drawRange.count);return geo;
 }
 const tonningOakIds=new Set([65961,65962,65965,65968,65972,65977,73072]);
 function catalogueFinish(productId){return tonningOakIds.has(Number(productId))?'oak-white':null}
 function untexturedLightMesh(mesh){
  const materials=Array.isArray(mesh.material)?mesh.material:[mesh.material];
  return !mesh.geometry?.getAttribute('color')&&materials.length>0&&materials.every(m=>{
   if(!m?.color||m.transparent||m.map||m.normalMap||m.bumpMap||m.roughnessMap||m.metalnessMap||m.alphaMap)return false;
   const {r,g,b}=m.color,low=Math.min(r,g,b);
   // The GLB exporter serializes legacy OBJ/3DS materials with metalness and roughness both at .5.
   const legacyExport=m.metalness===.5&&m.roughness===.5;
   return low>=.4&&Math.max(r,g,b)-low<.055&&((m.metalness||0)<=.25||legacyExport);
  });
 }
 function apply(model,id,onReady,filter){const e=get(id);if(!e)return false;
  const targets=[];model.traverse(mesh=>{if(mesh.isMesh&&(!filter||filter(mesh)))targets.push(mesh)});if(!targets.length)return false;const T=root.THREE,m=new T.MeshStandardMaterial({color:e.texture?(e.tint||'#ffffff'):e.color,roughness:e.roughness,metalness:e.metalness||0,side:T.DoubleSide,...maps(e)});m.color.convertSRGBToLinear().multiplyScalar(e.brightness??1);if(m.normalScale)m.normalScale.setScalar(e.normalStrength??1);if(e.transparent){m.transparent=true;m.opacity=e.opacity??.4;m.depthWrite=false}m.name='NOVOOI · '+e.name;model.updateMatrixWorld(true);const oldGeometries=new Set(),oldMaterials=new Set();model.userData.ownedMaterials=model.userData.ownedMaterials||[];model.userData.ownedMaterials.push(m);model.userData.ownedGeometries=model.userData.ownedGeometries||[];
  targets.forEach(mesh=>{if(!model.userData.shared)for(const material of(Array.isArray(mesh.material)?mesh.material:[mesh.material]))oldMaterials.add(material);if((m.map||m.bumpMap)&&mesh.geometry?.getAttribute('position')){const source=mesh.geometry;mesh.geometry=project(mesh,e.tile);model.userData.ownedGeometries.push(mesh.geometry);if(!model.userData.shared)oldGeometries.add(source)}mesh.material=m});for(const g of oldGeometries)g.dispose();for(const material of oldMaterials)material.dispose();if(onReady)Promise.all([...pending.values()]).then(onReady).catch(onReady);return true;
 }
 root.NovooiSurfaceLibrary=Object.freeze({entries:Object.freeze(entries),get,ready,apply,project,recipe,choices,selected,variantId,productVariantId,catalogueFinish,untexturedLightMesh});
})(globalThis);
