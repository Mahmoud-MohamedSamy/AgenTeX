const A=P('agent');const O=P('owner');return {ag:(await A('GET','/desk/agents/me/presence')).t.slice(0,300),own:(await O('GET','/desk/agents/me/presence')).t.slice(0,300)};
