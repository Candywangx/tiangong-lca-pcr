import fs from 'node:fs';
import path from 'node:path';
import assert from 'node:assert/strict';
import {NAVIGATION_BINDING_FILE,NAVIGATION_INLINE_FILE,NAVIGATION_INLINE_FILE_LIMIT} from '../lib/navigation-trees.ts';
/** Next resolves the provider literals before the export has populated their data. */
export async function withNavigationCompilationBinding<T>(app:string,run:()=>Promise<T>):Promise<T>{
 const source=path.resolve(app,'../..');
 if(!fs.existsSync(path.join(source,'packages/pcr-docs/lib/navigation-trees.ts'))||!fs.existsSync(path.join(source,'middleware.ts')))return run();
 const slots=[{name:NAVIGATION_BINDING_FILE,limit:4096}];
 if(fs.existsSync(path.join(source,'packages/pcr-docs/lib/navigation-inline.ts')))
  slots.push({name:'generated/provider-runtime.json',limit:1_000_000},{name:NAVIGATION_INLINE_FILE,limit:NAVIGATION_INLINE_FILE_LIMIT});
 const createdDirectories:string[]=[],owned:{file:string;stat:fs.Stats}[]=[];
 let cursor=fs.realpathSync(app);
 for(const part of ['out','generated']){
  cursor=path.join(cursor,part);
  if(!fs.existsSync(cursor)){fs.mkdirSync(cursor);createdDirectories.push(cursor);}
  const stat=fs.lstatSync(cursor);assert(stat.isDirectory()&&!stat.isSymbolicLink()&&fs.realpathSync(cursor)===cursor,'Unsafe provider compilation directory');
 }
 try{
  for(const slot of slots){
   const file=path.join(app,'out',slot.name),existing=fs.lstatSync(file,{throwIfNoEntry:false});
   if(existing){assert(existing.isFile()&&!existing.isSymbolicLink()&&existing.size<=slot.limit,'Unsafe existing provider compile data');continue;}
   fs.writeFileSync(file,'null\n',{flag:'wx'});owned.push({file,stat:fs.lstatSync(file)});
  }
  return await run();
 }finally{
  for(const {file,stat} of owned){
   const current=fs.lstatSync(file,{throwIfNoEntry:false});
   if(current&&current.isFile()&&!current.isSymbolicLink()&&current.dev===stat.dev&&current.ino===stat.ino
    &&current.mtimeMs===stat.mtimeMs&&current.size===5&&fs.realpathSync(file)===file&&fs.readFileSync(file,'utf8')==='null\n')fs.unlinkSync(file);
  }
  for(const directory of createdDirectories.reverse())if(fs.existsSync(directory)&&!fs.lstatSync(directory).isSymbolicLink()&&fs.readdirSync(directory).length===0)fs.rmdirSync(directory);
 }
}
