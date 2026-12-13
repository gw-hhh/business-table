import type{ColumnConfig,DataSource,Query,QueryResult}from'../src'
export interface QuoteRow extends Record<string,unknown>{id:string;name:string;customer:string;amount:number;status:number;owner:string;date:string}
export const rows:QuoteRow[]=[
{id:'DEMO-0001',name:'示例项目 A · 计量系统',customer:'示例客户 A',amount:12500,status:1,owner:'示例用户 A',date:'2030-01-15'},
{id:'DEMO-0002',name:'示例项目 B · 储罐监测',customer:'示例客户 A',amount:26500,status:2,owner:'示例用户 A',date:'2030-01-15'},
{id:'DEMO-0003',name:'示例项目 C · 产线测量',customer:'示例客户 B',amount:24800,status:2,owner:'示例用户 B',date:'2030-02-12'},
{id:'DEMO-0004',name:'示例项目 D · 水厂仪表',customer:'示例客户 C',amount:19400,status:3,owner:'示例用户 C',date:'2030-01-16'}]
export const quoteColumns:ColumnConfig<QuoteRow>[]=[
{id:'id',field:'id',title:'报价编号',width:170,fixed:'left',sortable:true},
{id:'name',field:'name',title:'项目名称',minWidth:220,sortable:true},
{id:'customer',field:'customer',title:'客户',width:150},
{id:'amount',field:'amount',title:'含税金额',type:'currency',width:150,align:'right',sortable:true,numberFormat:{style:'currency',currency:'CNY',minimumFractionDigits:2,maximumFractionDigits:2}},
{id:'status',field:'status',title:'状态',type:'enum',width:120,align:'center',valueMap:[{value:1,label:'草稿',color:'#536273',background:'#f1f3f5'},{value:2,label:'评审中',color:'#2468e8',background:'#eef4ff'},{value:3,label:'已转合同',color:'#17875b',background:'#edf9f3'}]},
{id:'owner',field:'owner',title:'负责人',width:120},{id:'date',field:'date',title:'有效期至',width:140}]
export const provider:DataSource<QuoteRow>={async query(q:Query):Promise<QueryResult<QuoteRow>>{let r=[...rows];if(q.keyword){const k=q.keyword.toLowerCase();r=r.filter(x=>Object.values(x).some(v=>String(v).toLowerCase().includes(k)))}for(const f of q.filters){if(f.operator==='eq')r=r.filter(x=>x[f.field]===f.value)}for(const s of [...q.sorts].reverse())r.sort((a,b)=>{const av=a[s.field],bv=b[s.field];return(av===bv?0:(av??'')<(bv??'')?-1:1)*(s.order==='asc'?1:-1)});return{rows:r.slice((q.page-1)*q.pageSize,q.page*q.pageSize),total:r.length}}}
