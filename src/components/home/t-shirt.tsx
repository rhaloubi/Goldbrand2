"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { Draggable } from "gsap/Draggable";
import { useRouter } from "next/navigation";
import Image from "next/image";
import AnimatedText from "../animation/textbottom";

interface Product {
  id: number;
  name: string;
  price: number;
  sizes: { size: string; size_type: 'ALPHA' | 'NUMERIC' }[];
  images: { image_url: string }[];
  category: string;
  created_at: string;
}

gsap.registerPlugin(Draggable);

const TshirtsSection: React.FC = () => {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const router = useRouter();

  const fetchProducts = useCallback(async () => {
    try {
      setLoading(true);
      const res = await fetch("/api/products");
      const data = await res.json();
      if (data.success) {
        const filtered = data.data.filter(
          (product: Product) => product.category === "T-Shirt"
        );
        setProducts(filtered.slice(0, 8));
      }
    } catch (error) {
      console.error("Failed to fetch products:", error);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchProducts();
  }, [fetchProducts]);

  useEffect(() => {
    if (containerRef.current && products.length > 0) {
      gsap.to(containerRef.current.children, {
        opacity: 1,
        x: 0,
        duration: 1,
        stagger: 0.2,
        ease: "power2.out",
      });

      const isMobile = window.innerWidth <= 768;

      Draggable.create(containerRef.current, {
        type: "x",
        bounds: containerRef.current.parentElement as HTMLElement,
        inertia: true,
        edgeResistance: isMobile ? 0.8 : 0.65,
        dragResistance: isMobile ? 0.1 : 0.3,
        allowContextMenu: true,
        snap: isMobile
          ? {
              x: (value) => Math.round(value / 200) * 200,
            }
          : false,
      });
    }
  }, [products]);

  if (loading || products.length === 0) return null;

  return (
    <>
      <div className="row row-title sm:pl-3 z-20 pt-9 pb-1 md:pt-12 border-t-2 text-white justify-start">
        <div className="col pt-4 px-2 md:py-0 md:pt-6 md:pr-3 md:px-0">
          <h2 className="m">
            <AnimatedText text="T-SHIRTS:" />
          </h2>
        </div>
      </div>

      <div className="flex overflow-x-scroll min-h-[200px] md:min-h-[470px] border-b border-white bg-black snap-x snap-mandatory">
        <div ref={containerRef} className="flex cursor-grab">
          {products.map((product) => (
            <div
              key={product.id}
              className="border border-white bg-black p-2 md:p-3 min-w-[250px] md:min-w-[360px] flex-shrink-0 relative snap-start"
              style={{ opacity: 0, transform: "translateX(100px)" }}
            >
              <ProductCard product={product} />
            </div>
          ))}
          <div className="border border-white p-4 md:p-6 min-w-[250px] min-h-[350px] md:min-w-[350px] md:min-h-[456px] flex-shrink-0 flex items-center justify-center snap-start">
            <button
              onClick={() => {
                localStorage.setItem("selectedCategory", "T-shirt");
                router.push("/AllProducts");
              }}
              className="text-white text-2xl font-bold hover:text-yellow-400"
            >
              View All
            </button>
          </div>
        </div>
      </div>
    </>
  );
};

const ProductCard: React.FC<{ product: Product }> = ({ product }) => {
  const [isHovered, setIsHovered] = useState(false);
  const router = useRouter();

  const handleClick = () => router.push(`/product/${product.id}`);
  const allAlphaSizes = ["S", "M", "L", "XL", "2XL"];
  const availableSizes = product.sizes.map(s => s.size);
  const firstSizeType = product.sizes[0]?.size_type;

  const renderSizes = () => {
    if (firstSizeType === 'ALPHA') {
      return allAlphaSizes.map((size) => (
        <span
          key={size}
          className="mr-2"
          style={{ color: availableSizes.includes(size) ? "white" : "#B43F3F" }}
        >
          {size}
        </span>
      ));
    } else {
      return availableSizes.map((size) => (
        <span key={size} className="mr-2 text-white">
          {size}
        </span>
      ));
    }
  };

  return (
    <div
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onClick={handleClick}
      className="relative cursor-pointer"
    >
      <ProductImageTransition
        image1={product.images[0]?.image_url}
        image2={product.images[1]?.image_url}
        isHovered={isHovered}
      />

      {!isHovered ? (
        <div className="block my-4">
          <h2 className="font-bold mb-2 text-white text-lg md:text-[26px]">{product.name}</h2>
          <h2 className="text-lg font-semibold text-white md:text-[22px]">DH {product.price}</h2>
        </div>
      ) : (
        <div className="text-sm text-white pt-4">
          <h2 className="text-white text-[30px] md:text-[30px]">
            {renderSizes()}
          </h2>
        </div>
      )}
    </div>
  );
};

const ProductImageTransition: React.FC<{
  image1?: string;
  image2?: string;
  logo: string;
  isHovered: boolean;
}> = ({ image1, image2, isHovered }) => {
  const imageRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (imageRef.current) {
      gsap.fromTo(imageRef.current, { opacity: 0 }, { opacity: 1, duration: 1 });
    }
  }, [isHovered]);

  return (
    <div
      ref={imageRef}
      className="w-[230px] h-[250px] md:h-[22rem] md:w-full relative bg-white flex justify-center items-center border-2 border-white overflow-hidden"
    >
      {image1 ? (
        <Image
          src={isHovered && image2 ? image2 : image1}
          alt="Product Image"
          fill
          className="object-contain"
          sizes="(max-width: 768px) 100vw, 360px"
        />
      ) : (
        <div className="flex h-full w-full items-center justify-center bg-muted text-muted-foreground">
          No image
        </div>
      )}
      
    </div>
  );
};

export default TshirtsSection;