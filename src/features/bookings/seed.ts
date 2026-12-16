export const requests = [
  {name:"Priya Sharma",avatar:"priya-sharma",handle:"priya.wellness",history:"First-time booking",kind:"Video",minutes:30,price:1500,date:"Thu, Oct 8 · 4:00 – 4:30 PM",hours:22,overlap:true},
  {name:"Rohan Mehta",avatar:"rohan-mehta",handle:"rohan.lifts",history:"Booked 2 calls before",kind:"Voice",minutes:15,price:800,date:"Fri, Oct 9 · 11:00 – 11:15 AM",hours:40,overlap:false}
] as const;
export const calls = [
  {name:"Kabir Singh",avatar:"kabir-singh",day:"TODAY",number:5,start:"2026-10-05T16:00:00+05:30",time:"4:00 – 4:30 PM",kind:"Video",minutes:30,price:1500},
  {name:"Ananya Rao",avatar:"ananya-rao",day:"WED",number:7,start:"2026-10-07T18:00:00+05:30",time:"6:00 – 6:15 PM",kind:"Voice",minutes:15,price:750},
  {name:"Meera Iyer",avatar:"meera-iyer",day:"SAT",number:10,start:"2026-10-10T12:00:00+05:30",time:"12:00 – 12:30 PM",kind:"Video",minutes:30,price:1500}
] as const;
export const money=(amount:number)=>"₹"+amount.toLocaleString("en-IN");
