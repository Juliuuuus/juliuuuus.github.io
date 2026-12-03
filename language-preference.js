function choosePortfolioLanguage(saved,languages){
 if(saved==='fr'||saved==='en')return saved;
 for(const language of languages||[]){const base=String(language).toLowerCase().split(/[-_]/)[0];if(base==='fr'||base==='en')return base;}
 return 'en';
}
if(typeof module!=='undefined')module.exports=choosePortfolioLanguage;
