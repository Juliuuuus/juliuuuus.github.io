(()=>{'use strict';
const translations={
"Retour":"Back",
"Parlons de votre projet.":"Tell me about your project.","Votre nom":"Your name","Votre e-mail":"Your email","Votre projet":"Your project","Préparer l’e-mail ↗":"Prepare email ↗",
"Si votre messagerie ne s’ouvre pas, voici le destinataire et le message à copier.":"If your email app does not open, copy the recipient and message below.",
"Un projet en tête ?":"Have a project in mind?","Écrire à Jules":"Email Jules",
"Voir tous les projets":"All projects","Tous les projets":"All projects",
"Derniers projets":"Latest projects",
"Moi, c’est Jules. Je donne un coup de neuf à votre entreprise en dessinant son identité visuelle et son site web.":"I’m Jules. I give your business a fresh look by designing its visual identity and website.",
"sites web.":"websites.",
"Graphiste indépendant, je travaille directement avec vous, du dessin de votre logo à la mise en ligne de votre site.":"I’m an independent designer. You work directly with me, from the first logo sketch to the launch of your website.",
"Je m’appelle Jules.":"I’m Jules.",
"Je dessine des identités et des sites web pour les entreprises qui veulent faire peau neuve.":"I design identities and websites for businesses ready for a fresh look.",
"Du croquis à l’écran.":"From sketch to screen.", "Donner forme aux idées.":"Giving shape to ideas.",
"Je crée des identités visuelles et des sites web pour les indépendants et les petites entreprises.":"I design visual identities and websites for independent professionals and small businesses.",
"Graphiste indépendant":"Independent designer",
"J’aide les entreprises à faire peau neuve. Des identités qui ont du caractère. Des sites qui donnent envie de rester.":"I help businesses turn a new page. Identities with character. Websites that make you want to stay.",
"Du premier croquis à la mise en ligne, vous échangez directement avec moi.":"From the first sketch to launch, you work directly with me.",
"Un regard neuf.":"A fresh perspective.","Un seul interlocuteur.":"One point of contact.",
"Identité visuelle · Création & refonte de sites":"Visual identity · Website design & redesign",
"Voir les projets":"Explore the work","La suite, ensemble.":"What's next, together.","Un projet":"A project","en tête ?":"in mind?","Faisons connaissance":"Let's get acquainted",
"Jules Baton — Graphiste & webdesigner":"Jules Baton — Graphic & web designer",
"Retour en haut ↑":"Back to top ↑",

"Un site à votre image, du design à la mise en ligne. Clair, soigné et adapté à tous les écrans.":"A website that feels like you, from design to launch. Clear, carefully crafted and made for every screen.",
"Un nouveau regard sur votre site. Je revois le design et la navigation pour mieux présenter votre activité.":"A fresh look at your website. I rethink the design and navigation to better showcase your business.",
"Un logo, une palette et des typographies. Les bases d’une image cohérente, avec votre personnalité.":"A logo, a palette and typography. The foundations of a consistent identity with your personality.",
"Aucun projet à présenter pour le moment.": "No projects to share just yet.", "Une présence qui vous ressemble.": "A presence that feels like you.", "Un site pour présenter votre activité et donner envie de vous contacter. Du premier dessin à la mise en ligne.": "A website that introduces your business and invites people to get in touch. From the first sketch to launch.", "Design sur mesure": "Custom design", "Mobile & ordinateur": "Mobile & desktop", "Développement": "Development", "Votre site a besoin de neuf ? Je repense son apparence et son organisation, en gardant ce qui fonctionne.": "Does your website need a refresh? I rethink its look and structure, keeping what works.", "Direction graphique": "Art direction", "Navigation": "Navigation", "Adaptation mobile": "Mobile layouts", "Des formes, des couleurs et des lettres qui donnent du caractère à votre entreprise, sur le web et ailleurs.": "Shapes, colours and letters that bring personality to your business, online and beyond.", "Logo": "Logo", "Palette de couleurs": "Colour palette", "Typographies": "Typography", "Graphiste indépendant, diplômé en graphisme numérique. J’ai envie d’apporter un regard neuf aux entreprises à travers leur image et leur site.": "An independent graphic designer with a qualification in digital graphic design. I bring a fresh perspective to businesses through their visual identity and website.", "Je dessine et je développe. Vous échangez directement avec moi, de la première idée aux derniers ajustements.": "I design and develop. You work directly with me, from the first idea to the final refinements.",

"Tout":"All","Sites web":"Websites","Identités":"Identities","Site vitrine":"Business website","Identité de marque":"Brand identity","Design éditorial":"Editorial design","Site de restaurant":"Restaurant website","Site responsive":"Responsive website","Recherche typographique":"Typography study","Site d’architecture":"Architecture website","Identité culturelle":"Cultural identity","Visuels provisoires — les projets seront ajoutés ici.":"Placeholder visuals — projects will be added here.","Conception, développement et mise en ligne.":"Design, development and launch.","Refonte":"Redesign","Repenser un site existant, du design à la navigation.":"Rethinking an existing website, from design to navigation.","Identités visuelles":"Visual identities","Logo, couleurs et typographies.":"Logo, colours and typography.","Jules Baton, graphiste indépendant. Je crée des identités visuelles et des sites web pour les entreprises et les indépendants.":"I’m Jules Baton, an independent graphic designer. I create visual identities and websites for businesses and freelancers.","Je travaille seul : vous échangez directement avec moi, de la première idée à la mise en ligne.":"I work solo: you deal directly with me, from the first idea to launch.","Un projet ?":"Have a project?","Coordonnées à venir.":"Contact details coming soon.",

'Aller au contenu':'Skip to content','Projets':'Work','Services':'Services','À propos':'About','Contact':'Contact',
'Jules Baton — Graphiste & webdesigner':'Jules Baton — Graphic & web designer',
'Graphiste & webdesigner':'Graphic & web designer',
'Utilisez les flèches pour déplacer une lettre, Entrée pour la lancer, Échap pour recomposer le logo.':'Use the arrow keys to move a letter, Enter to launch it and Escape to reset the logo.',
'Place aux projets.':'Room for good work.',
'Un aperçu de ce qui prendra place ici.':'A glimpse of what’s coming here.',
'Visuels provisoires · projets à venir':'Placeholder visuals · projects coming soon',
'Sites qui ont du caractère':'Websites with character',
'Webdesign · Site vitrine':'Web design · Business website',
'Des identités singulières':'Distinctive identities',
'Identité visuelle · Direction artistique':'Visual identity · Art direction',
'Du grand écran au creux de la main':'From desktop to the palm of your hand',
'Design web · Adaptation mobile':'Web design · Responsive layouts',
'Ce que je peux faire pour vous':'What I can do for you',
'Du fond.':'Purpose.','De la forme.':'Personality.','Du nouveau.':'A fresh start.',
'Création de sites web':'Website creation',
'Un site vitrine pour présenter votre activité, mettre en valeur votre savoir-faire et faciliter la prise de contact. Pensé pour les petits comme les grands écrans.':'A website that introduces your business, showcases your expertise and makes it easy to get in touch. Designed for screens of every size.',
'Webdesign / Développement / Mise en ligne':'Web design / Development / Launch',
'Refonte de site':'Website redesign',
'Votre entreprise évolue. Votre site aussi. Je repense son apparence et son organisation pour rendre votre offre plus claire et votre image plus actuelle.':'Your business evolves. Your website should too. I rethink its look and structure to make your offer clearer and your brand feel up to date.',
'Nouvelle direction graphique / Parcours simplifié':'Fresh visual direction / Clearer navigation',
'Identité visuelle':'Visual identity',
'Un logo, des couleurs et une typographie qui vous ressemblent. Une base cohérente pour donner de la personnalité à votre communication.':'A logo, colours and typography that feel like you. A consistent foundation that brings personality to your communication.',
'Logo / Couleurs / Typographie':'Logo / Colours / Typography',
'Un œil neuf,':'A fresh perspective,','les idées claires.':'a clear direction.',
'Derrière le studio':'Behind the studio','Moi, c’est Jules.':'Hi, I’m Jules.',
'Graphiste de formation,':'Trained in graphic design,','curieux par nature.':'curious by nature.',
'À 25 ans, avec un BTS en graphisme numérique, j’ai envie d’apporter de la jeunesse et de la nouveauté aux entreprises qui m’entourent.':'I’m 25, with a French BTS qualification in digital graphic design. I want to bring fresh energy and new ideas to the businesses around me.',
'Je travaille en indépendant : de la première idée à la mise en ligne, vous échangez directement avec moi. Mon envie est simple : créer une image qui vous ressemble et un site dont vous êtes fier.':'I work independently: from the first idea to launch, you deal directly with me. My aim is simple: to create a visual identity that feels like you and a website you’re proud of.',
'Et si on faisait du neuf ?':'Ready for something new?',
'Votre prochain':'Your next','chapitre commence ici.':'chapter starts here.',
'Une création, une refonte, une idée à faire grandir.':'A new website, a redesign, an idea to grow.',
'Parlons de ce que vous avez en tête.':'Let’s talk about what you have in mind.',
'Contact bientôt disponible':'Contact details coming soon','Coordonnées à compléter':'Contact information to be added',
'Graphisme & création de sites web':'Graphic design & website creation','Retour en haut':'Back to top'
};
const attributes={
"Message à copier":"Message to copy",
"Recherches graphiques":"Graphic studies","Pause du défilement":"Pause scrolling",
"Affiche culturelle":"Cultural poster","Maquette de site de restaurant":"Restaurant website mockup",
"Maquette de site d’architecture":"Architecture website mockup","Composition éditoriale":"Editorial composition",

"Premier croquis du monogramme JB au crayon sur un carnet pointillé":"First pencil sketch of the JB monogram on dotted notebook paper",
"Portrait de Jules Baton en 3D polygonale":"Low-poly 3D portrait of Jules Baton",
"Filtrer les projets":"Filter projects",
"Tout":"All","Sites web":"Websites","Identités":"Identities","Site vitrine":"Business website","Identité de marque":"Brand identity","Design éditorial":"Editorial design","Site de restaurant":"Restaurant website","Site responsive":"Responsive website","Recherche typographique":"Typography study","Site d’architecture":"Architecture website","Identité culturelle":"Cultural identity","Visuels provisoires — les projets seront ajoutés ici.":"Placeholder visuals — projects will be added here.","Conception, développement et mise en ligne.":"Design, development and launch.","Refonte":"Redesign","Repenser un site existant, du design à la navigation.":"Rethinking an existing website, from design to navigation.","Identités visuelles":"Visual identities","Logo, couleurs et typographies.":"Logo, colours and typography.","Jules Baton, graphiste indépendant. Je crée des identités visuelles et des sites web pour les entreprises et les indépendants.":"I’m Jules Baton, an independent graphic designer. I create visual identities and websites for businesses and freelancers.","Je travaille seul : vous échangez directement avec moi, de la première idée à la mise en ligne.":"I work solo: you deal directly with me, from the first idea to launch.","Un projet ?":"Have a project?","Coordonnées à venir.":"Contact details coming soon.",

'Jules Baton, accueil':'Jules Baton, home','Navigation principale':'Main navigation',
'Logo interactif Jules Baton':'Interactive Jules Baton logo',
'Identité visuelle et design web, déplacer ou lancer':'Visual identity and web design, move or launch',
'Découvrir les projets':'Explore the projects',
'Visuel provisoire : composition de pages web bleues et crème':'Placeholder visual: blue and cream web page composition',
'Visuel provisoire : composition typographique et supports graphiques orange':'Placeholder visual: orange typography and graphic materials',
'Visuel provisoire : explorations de mises en page sur ordinateur et mobile':'Placeholder visual: desktop and mobile layout explorations'
};
const texts=[],attrs=[],walker=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT);
while(walker.nextNode()){const node=walker.currentNode;if(node.parentElement.closest('script,style,.language-picker'))continue;const original=node.nodeValue,key=original.trim();if(Object.hasOwn(translations,key))texts.push({node,original,en:original.replace(key,translations[key])});}
for(const node of document.querySelectorAll('[aria-label],[alt]'))for(const attr of ['aria-label','alt']){const fr=node.getAttribute(attr);if(!fr)continue;const letter=fr.match(/^Lettre (.) du logo, déplacer ou lancer$/);const en=attributes[fr]||(letter?`Logo letter ${letter[1]}, move or launch`:null);if(en)attrs.push({node,attr,fr,en});}
const picker=document.querySelector('.language-picker'),trigger=document.querySelector('#language-toggle'),panel=document.querySelector('#language-options'),options=[...panel.querySelectorAll('button')];
const contactWords = Array.from(document.querySelectorAll('#contact-title [data-en]'), node => ({node, fr:node.textContent}));
const contactTitle = document.querySelector('#contact-title');
if (contactTitle) {
 const section = contactTitle.closest('.v2-contact');
 new IntersectionObserver(([entry]) => {
   const entering = entry.boundingClientRect.top >= 0;
   section.classList.toggle('contact-held', entry.intersectionRatio >= (entering ? .75 : .998));
 }, {threshold:[.75,.998]}).observe(section);
}
function setContactTitle(language) {
 let index = 0;
 for (const {node,fr} of contactWords) {
   const text = language === 'en' ? node.dataset.en : fr;
   node.replaceChildren(...Array.from(text, character => {
     if (!character.trim()) return document.createTextNode(character);
     const letter = document.createElement('span');
     letter.className = 'contact-letter';
     letter.style.setProperty('--wave-delay', (index++ * 55) + 'ms');
     letter.textContent = character;
     return letter;
   }));
 }
 if (contactTitle) contactTitle.setAttribute('aria-label',contactTitle.textContent);
}
let current='fr';
function close(restore=false){panel.hidden=true;trigger.setAttribute('aria-expanded','false');if(restore)trigger.focus();}
function apply(language,persist=false){
 current=language;document.documentElement.lang=language;
 for(const item of texts)item.node.nodeValue=language==='en'?item.en:item.original;
 setContactTitle(language);
 for(const item of attrs)item.node.setAttribute(item.attr,language==='en'?item.en:item.fr);
 document.title=language==='en'?'Jules Baton — Graphic & web designer':'Jules Baton — Graphiste & webdesigner';
 document.querySelector('meta[name="description"]').content=language==='en'?'Jules Baton, independent graphic designer. Websites and visual identities to give your business a fresh start.':'Jules Baton, graphiste indépendant. Des sites web et des identités visuelles pour donner un nouvel élan à votre entreprise.';
 if(document.body.classList.contains('contact-page')){
   document.title='Contact — Jules Baton';
   document.querySelector('meta[name="description"]').content=language==='en'?'Contact Jules Baton about a graphic design or website project.':'Contacter Jules Baton pour un projet de graphisme ou de site web.';
 }
 if(document.body.classList.contains('projects-page')){
   document.title=language==='en'?'All projects — Jules Baton':'Tous les projets — Jules Baton';
   document.querySelector('meta[name="description"]').content=language==='en'?'Graphic and web design projects by Jules Baton.':'Les projets de graphisme et de design web de Jules Baton.';
 }
 trigger.setAttribute('aria-label',language==='en'?'Change language, English selected':'Changer de langue, français sélectionné');trigger.title=language==='en'?'Language':'Langue';panel.setAttribute('aria-label',language==='en'?'Language':'Langue');
 for(const option of options){option.setAttribute('aria-pressed',String(option.dataset.language===language));}
 if(persist)try{localStorage.setItem('jules-baton-language',language);}catch{}
}
trigger.addEventListener('click',()=>{if(!panel.hidden){close();return;}panel.hidden=false;trigger.setAttribute('aria-expanded','true');options.find(o=>o.dataset.language===current).focus();});
options.forEach(option=>option.addEventListener('click',()=>{apply(option.dataset.language,true);close(true);}));
picker.addEventListener('keydown',e=>{if(e.key==='Escape'){e.preventDefault();close(true);}else if(!panel.hidden&&['ArrowDown','ArrowUp','Home','End'].includes(e.key)){e.preventDefault();let i=options.indexOf(document.activeElement);i=e.key==='Home'?0:e.key==='End'?options.length-1:(i+(e.key==='ArrowDown'?1:-1)+options.length)%options.length;options[i].focus();}});
document.addEventListener('pointerdown',e=>{if(!picker.contains(e.target))close();});
picker.addEventListener('focusout',e=>{if(e.relatedTarget&&!picker.contains(e.relatedTarget))close();});
let saved;try{saved=localStorage.getItem('jules-baton-language');}catch{}
apply(choosePortfolioLanguage(saved,navigator.languages||[navigator.language]));
})();
