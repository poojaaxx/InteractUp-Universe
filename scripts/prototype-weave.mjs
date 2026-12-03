// Isolated local geometry studies; no application route or dependency is added.
import fs from 'node:fs/promises';
import http from 'node:http';
import ts from 'typescript';
import { chromium } from '@playwright/test';
const output='tmp/phase-4a1/prototypes'; await fs.mkdir(output,{recursive:true});
const compile=code=>ts.transpileModule(code,{compilerOptions:{module:ts.ModuleKind.ESNext,target:ts.ScriptTarget.ES2022}}).outputText;
const form=compile(await fs.readFile('src/features/home/weave-form.ts','utf8'));
const geometry=compile((await fs.readFile('src/components/three/ribbon-geometry.ts','utf8')).replace('@/features/home/weave-form','/form.js'));
const alternatives={
 '01-confluence':null,
 '02-folded-dialogue':{
 confidence:[[-3,-1.5,.5],[-2,-1,.8],[-1,1,.9],[0,1.6,.2],[1,1,-.7],[2,-.3,-.6],[3,-.6,.1]],
 connections:[[-3,.7,-.5],[-2,1,-.2],[-1,-.5,.3],[0,-1.3,1],[1,-.8,.8],[2,.8,.2],[3,1.5,-.4]],
 ideas:[[-2,-2,-.4],[-1,-1.7,-.7],[0,-.2,-.5],[1,1.5,.3],[2,2.1,1],[2.8,1.4,.8]]},
 '03-open-assembly':{
 confidence:[[-2,-2,0],[-2.8,-.8,.8],[-2.1,1,.6],[-.6,1.2,-.5],[.7,.4,-.8],[1.4,-.7,.1],[2.8,-1.3,.6]],
 connections:[[-2.6,1.9,-.5],[-1,2.4,-.2],[.8,1.8,.8],[1,.3,1.2],[0,-1,.4],[-.5,-2,-.3]],
 ideas:[[-2.5,-.4,-.9],[-1,-.5,-.6],[.2,.4,.5],[1.6,1,.6],[2.8,.5,-.5],[2.4,-1,-.8],[1.7,-2,-.4]]}
};
const html=`<html><body style="margin:0;background:#0b0d10"><script type="importmap">{"imports":{"three":"/three.js"}}</script><script type="module">
import * as T from 'three';import {createRibbonGeometry} from '/geometry.js';import {pathIds,pathColors,goalViews} from '/form.js';
const data=${JSON.stringify(alternatives)};const variant=new URLSearchParams(location.search).get('variant');
const renderer=new T.WebGLRenderer({antialias:true,alpha:true});renderer.setSize(1100,800);renderer.setPixelRatio(1);renderer.shadowMap.enabled=true;renderer.shadowMap.type=T.PCFShadowMap;document.body.append(renderer.domElement);
const scene=new T.Scene();const camera=new T.PerspectiveCamera(32,1100/800,.1,100);camera.position.set(0,0,12.6);
scene.add(new T.HemisphereLight('#f4eee0','#3c3448',2));const key=new T.DirectionalLight('#fff4de',3.5);key.position.set(-3,5,6);key.castShadow=true;key.shadow.mapSize.set(1024,1024);key.shadow.camera.left=-5;key.shadow.camera.right=5;key.shadow.camera.top=5;key.shadow.camera.bottom=-5;key.shadow.normalBias=.025;scene.add(key);const fill=new T.DirectionalLight('#b3a4e8',1.4);fill.position.set(4,-1,3);scene.add(fill);
const group=new T.Group();group.rotation.set(...goalViews.confidence.rotation);scene.add(group);for(const id of pathIds){const mesh=new T.Mesh(createRibbonGeometry(id,data[variant]?.[id]),new T.MeshStandardMaterial({color:id==='confidence'?'#c4f82a':pathColors[id],roughness:.52,metalness:.07}));mesh.castShadow=mesh.receiveShadow=true;group.add(mesh);}renderer.render(scene,camera);window.ready=true;
</script></body></html>`;
const server=http.createServer(async(req,res)=>{try{res.setHeader('Content-Type',req.url.startsWith('/?')?'text/html':'text/javascript');if(req.url==='/form.js')res.end(form);else if(req.url==='/geometry.js')res.end(geometry);else if(req.url==='/three.js')res.end(await fs.readFile('node_modules/three/build/three.module.js'));else if(req.url==='/three.core.js')res.end(await fs.readFile('node_modules/three/build/three.core.js'));else res.end(html);}catch(e){res.statusCode=500;res.end(String(e));}});
await new Promise(resolve=>server.listen(3201,'127.0.0.1',resolve));
const browser=await chromium.launch({args:['--enable-unsafe-swiftshader']});
try {for(const variant of Object.keys(alternatives)){const page=await browser.newPage({viewport:{width:1100,height:800}});page.on('pageerror',console.error);await page.goto(`http://127.0.0.1:3201/?variant=${variant}`);await page.waitForFunction(()=>window.ready);await page.screenshot({path:`${output}/${variant}.png`});await page.close();console.log(variant);}}
finally{await browser.close();server.close();}
