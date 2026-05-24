"use client";

import { useEffect, useState } from "react";

export default function Home() {

  const [products, setProducts] = useState([]);

  async function getProducts() {

    const response =
      await fetch(
        "http://localhost:3000/api/products",
        {
          cache: "no-store"
        }
      );

    const data =
      await response.json();

    setProducts(data);
  }

  useEffect(() => {

    getProducts();

  }, []);

  return (

    <div className="p-10">

      <h1 className="text-2xl font-bold">
        Products
      </h1>

      <div className="mt-5">

        {products.map(
          (product: any) => (

          <div
            key={product.id}
            className="border p-4 mb-4"
          >

            <h2>
              {product.name}
            </h2>

            <p>
              Available:
              {product.inventory?.[0]?.availableStock || 0}
            </p>

            <p>
              Reserved:
              {product.inventory?.[0]?.reservedStock || 0}
            </p>

            <button
              className="bg-blue-500 text-white px-4 py-2 mt-2"

              onClick={async()=>{

                const response =
                  await fetch(
                    "http://localhost:3000/api/reservation",
                    {
                      method:"POST"
                    }
                  );

                const data =
                  await response.json();

                console.log(data);

                getProducts();

              }}

            >
              Reserve
            </button>

            <button
  className="bg-green-500 text-white px-4 py-2 mt-2 ml-2"

  onClick={async()=>{

    const id =
      prompt(
        "Paste reservation id"
      );

    if(!id) return;

    await fetch(

      `http://localhost:3000/api/reservation/${id}/confirm`,

      {
        method:"POST"
      }

    );

    getProducts();

  }}

>
  Confirm
</button>

          </div>

        ))}

      </div>

    </div>

  );

}