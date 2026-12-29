import {readFileSync,writeFileSync} from 'node:fs'
const read=file=>readFileSync('dist/'+file,'utf8')
const page=read('index.html')
 .replace(/<script .*?src="(.+?)"><\/script>/,(_,file)=>'<script type="module">'+read(file).replaceAll('</script','<\\/script')+'</script>')
 .replace(/<link rel="stylesheet".*?href="(.+?)">/,(_,file)=>'<style>'+read(file)+'</style>')
writeFileSync('lesson.html',page)
