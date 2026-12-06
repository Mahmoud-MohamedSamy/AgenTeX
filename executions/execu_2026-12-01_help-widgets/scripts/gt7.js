const O=P('owner');const GW=fs.readFileSync(RUN+'/out/gt-widget-id.txt','utf8').trim();const w=(await O('GET',`/help-centers/${HC}/widgets/${GW}`)).j.data;
const l=(await O('GET',`/help-centers/${HC}/widgets/${LIVE}`)).j.data;
return {home_cards:w.config.home_cards,guided:w.config.guided,ai:w.config.ai,cfgKeys:Object.keys(w.config),liveCards:l.config.home_cards,liveGuided:l.config.guided};
