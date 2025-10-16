import { PrismaClient } from '@prisma/client'
const prisma = new PrismaClient()
async function main(){
  await prisma.post.create({ data:{ slug:'hello', title:'欢迎来到 BorderPayHub', excerpt:'示例文章', content:'<p>编辑或删除这篇示例文章。</p>', published:true } })
  await prisma.toolItem.create({ data:{ name:'费率预设', key:'fee-calculator-presets', config:{ ACH:{ base:0.3, fixed:1.2, fx:0.4, eta:'1-3d' }, FPS:{ base:0.25, fixed:0.8, fx:0.35, eta:'instant-1d' }, SEPA:{ base:0.2, fixed:1.0, fx:0.3, eta:'1-2d' } } } })
}
main().finally(()=>prisma.$disconnect())
