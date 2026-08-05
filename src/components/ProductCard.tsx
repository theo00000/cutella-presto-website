import Image from "next/image";
import type { Product } from "@/lib/product-data";

export default function ProductCard({ product }: { product: Product }) {
  return (
    <article
      className="
      group
      mx-auto
      w-full
      lg:max-w-90
      overflow-hidden
      rounded-[34px]
      bg-white
      shadow-lg
      transition-all
      duration-300
      hover:-translate-y-3
      hover:shadow-2xl
      "
    >
      {/* IMAGE */}

      <div className="relative overflow-hidden bg-[#FFF6E8]">
        {product.bestSeller && (
          <span
            className="
            absolute
            left-5
            top-5
            z-20
            rounded-full
            bg-[#E4B75B]
            px-4
            py-2
            text-xs
            font-bold
            text-[#3D2A18]
            shadow-lg
            "
          >
            ⭐ Best Seller
          </span>
        )}

        <Image
          src={product.photo || "/hero-product.svg"}
          alt={product.name}
          width={500}
          height={500}
          unoptimized={product.photo?.startsWith("https://") ?? false}
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
          className="
          h-64
          w-full
          object-cover
          transition-all
          duration-500
          group-hover:scale-110
          sm:h-72
          "
        />
      </div>

      {/* CONTENT */}

      <div className="space-y-5 p-6 sm:p-7">
        <div>
          <h3
            className="
            text-2xl
            font-bold
            text-[#3D2A18]
            jakarta
            "
          >
            {product.name}
          </h3>

          <p
            className="
            mt-3
            leading-7
            text-[#786553]
            "
          >
            {product.description}
          </p>
        </div>

        {/* PRICE */}

        <div className="space-y-3">
          <div
            className="
            flex
            items-center
            justify-between
            rounded-2xl
            bg-[#FFF4E5]
            px-5
            py-4
            "
          >
            <span>250 gr</span>

            <strong className="text-[#D39C21]">{product.price250}</strong>
          </div>

          {product.price500 && (
            <div
              className="
              flex
              items-center
              justify-between
              rounded-2xl
              bg-[#FFF4E5]
              px-5
              py-4
              "
            >
              <span>500 gr</span>

              <strong className="text-[#D39C21]">{product.price500}</strong>
            </div>
          )}
        </div>

        {/* BUTTON */}

        <a
          href={`https://wa.me/6281325765400?text=Saya ingin memesan ${product.name}`}
          target="_blank"
          className="
          flex
          justify-center
          rounded-full
          bg-[#E4B75B]
          px-6
          py-4
          font-semibold
          text-[#3D2A18]
          transition-all
          hover:scale-[1.02]
          hover:bg-[#D8A746]
          "
        >
          Pesan Sekarang
        </a>
      </div>
    </article>
  );
}
