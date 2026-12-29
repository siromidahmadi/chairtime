export function reminder(slot:string,service:string,barber:string,ref:string){
 const {tr}=window.ChairLanguage
 const noon=Date.parse(slot.slice(2,12)+'T12:00Z')
 const local=Number(new Intl.DateTimeFormat('en-US',{timeZone:'America/Los_Angeles',hourCycle:'h23',hour:'2-digit'}).format(noon))
 const start=noon+(Number(slot.slice(-2))-local)*3600000
 const fmt=(t:number)=>new Date(t).toISOString().replace(/[-:]/g,'').replace(/\.\d+Z/,'Z')
 return ['BEGIN:VCALENDAR','VERSION:2.0','PRODID:-//ChairTime//Booking//EN','BEGIN:VEVENT','UID:'+ref+'@chairtime.local','DTSTAMP:'+fmt(Date.now()),'DTSTART:'+fmt(start),'DTEND:'+fmt(start+3600000),'SUMMARY:'+tr(service)+' '+tr('with')+' '+barber,'DESCRIPTION:'+tr('ChairTime demo. Pay in person.'),'BEGIN:VALARM','TRIGGER:-PT2H','ACTION:DISPLAY','DESCRIPTION:'+tr('ChairTime appointment in two hours'),'END:VALARM','END:VEVENT','END:VCALENDAR',''].join('\r\n')
}
