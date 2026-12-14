import fs from 'node:fs'
import {unified} from 'unified'
import parse from 'remark-parse'
import mdx from 'remark-mdx'
import gfm from 'remark-gfm'
import matter from 'gray-matter'
const parser=unified().use(parse).use(mdx).use(gfm)
function txt(n){
 if(n.type==='text'||n.type==='inlineCode')return n.value
 if(n.name==='Cite')return '('+n.attributes.find(a=>a.name==='label')?.value+')'
 if(n.name==='svg'||n.name==='Diagram')return ''
 return (n.children||[]).map(txt).join(n.type==='tableRow'?' · ':['root','list','table','mdxJsxFlowElement'].includes(n.type)?'\n\n':'')
}
const lessons=[]
for(const path of fs.globSync('content/*/*.mdx').sort()){
 const {data,content}=matter.read(path)
 const lines=txt(parser.parse(content)).split(/\n+/).map(x=>x.trim()).filter(Boolean)
 lessons.push({ID:data.id,Title:data.title,Lines:lines,Summary:data.key_takeaways})
}
if(lessons.length!==27)throw Error('Check lesson count')
fs.writeFileSync('../app/lessons/content.json',JSON.stringify(lessons,null,2))
