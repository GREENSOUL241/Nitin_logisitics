import {test} from 'node:test';
import assert from 'node:assert/strict';
import {coverage,cargoVolume} from '../src/lib/enquiry.mjs';
const near=(x,y)=>assert.ok(Math.abs(x-y)<1e-8);
test('coverage checks both ends, precedence, missing and local',()=>{
 for(const [a,b,out] of [['on','on','covered'],['on','off','outside'],['off','on','outside'],['ask','off','outside'],['on','ask','confirm'],['ask','on','confirm'],['','on','missing'],['unknown','on','missing']]) assert.equal(coverage(a,b),out);
 assert.equal(coverage('on','on',' Pune ','pune'),'local');
});
test('CFT optional, direct, imperial and metric',()=>{
 assert.equal(cargoVolume({mode:'none'}),null); assert.equal(cargoVolume({mode:'total',total:'650'}),650);
 for(const [unit,length,width,height] of [['ft',2,3,4],['in',24,36,48],['cm',60.96,91.44,121.92],['m',.6096,.9144,1.2192]]) near(cargoVolume({mode:'dimensions',unit,length,width,height,quantity:2}),48);
});
test('invalid and excessive values rejected',()=>{
 for(const v of ['',0,-1,.0001,Infinity,1000001]) assert.throws(()=>cargoVolume({mode:'total',total:v}));
 for(const q of [0,-1,1.5,10001]) assert.throws(()=>cargoVolume({mode:'dimensions',length:1,width:1,height:1,quantity:q}));
});
