import { prisma } from "@/lib/prisma";

export async function POST(
 req:Request,
 {params}:
 {params:Promise<{id:string}>}
){

const {id}=await params;

const reservation=
await prisma.reservation.findUnique({

where:{
id
}

});

if(!reservation){

return Response.json(
{error:"Not found"},
{status:404}
);

}

const inventory=
await prisma.inventory.findFirst({

where:{
productId:
reservation.productId
}

});

if(!inventory){

return Response.json(
{error:"Inventory not found"},
{status:404}
);

}

await prisma.inventory.update({

where:{
id:inventory.id
},

data:{

reservedStock:{
decrement:
reservation.quantity
},

totalStock:{
decrement:
reservation.quantity
}

}

});

const updatedReservation=
await prisma.reservation.update({

where:{id},

data:{
status:"CONFIRMED"
}

});

return Response.json(
updatedReservation
);

}