import { prisma } from "@/lib/prisma";
import { addMinutes } from "date-fns";

export async function POST() {

  const inventory =
    await prisma.inventory.findFirst();

  if (!inventory) {

    return Response.json(
      { error: "Inventory not found" },
      { status: 404 }
    );

  }

  const availableStock =
    inventory.totalStock -
    inventory.reservedStock;

  if (availableStock < 1) {

    return Response.json(
      { error: "Not enough stock" },
      { status: 409 }
    );

  }

  await prisma.inventory.update({

    where: {
      id: inventory.id
    },

    data: {
      reservedStock: {
        increment: 1
      }
    }

  });

  const reservation =
    await prisma.reservation.create({

      data: {

        productId:
        inventory.productId,

        warehouseId:
        inventory.warehouseId,

        quantity:1,

        status:"PENDING",

        expiresAt:
        addMinutes(
          new Date(),
          10
        )

      }

    });

  return Response.json(
    reservation
  );

}