import {writeFileSync} from "node:fs";
const comps={PL:"Premier League",PD:"Liga",FL1:"Ligue 1",BL1:"Bundesliga",SA:"Serie A",CL:"Ligue des champions"};
const fuseau={timeZone:"Africa/Porto-Novo"},matchs=[];
for(const [code,c] of Object.entries(comps)){
  const r=await fetch(`https://api.football-data.org/v4/competitions/${code}/matches`,{headers:{"X-Auth-Token":process.env.CLE}});
  if(!r.ok)throw new Error(code+" : erreur "+r.status);
  for(const m of (await r.json()).matches){
    const t=new Date(m.utcDate),s=m.score.fullTime;
    matchs.push({c,j:t.toLocaleDateString("en-CA",fuseau),h:t.toLocaleTimeString("fr-FR",{...fuseau,hour:"2-digit",minute:"2-digit"}),
      a:m.homeTeam.shortName??"À déterminer",z:m.awayTeam.shortName??"À déterminer",
      s:s.home==null?"":s.home+" - "+s.away});
  }
  await new Promise(ok=>setTimeout(ok,13000));
}
writeFileSync("matchs.json",JSON.stringify({maj:new Date().toISOString(),matchs}));
console.log(matchs.length+" matchs enregistrés");
