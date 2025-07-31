"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { Draggable } from "gsap/Draggable";
import { useRouter } from "next/navigation";
import Image from "next/image";
import AnimatedText from "../animation/textbottom";

gsap.registerPlugin(Draggable);

interface Product {
  id: number;
  name: string;
  price: number;
  sizes: { size: string; size_type: 'ALPHA' | 'NUMERIC' }[];
  images: { image_url: string }[];
  created_at: string;
}

// The main Product component already has the size_type handling
// Just add the loading state and image loading handling:

const ProductSection: React.FC = () => {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const router = useRouter();

  const fetchProducts = useCallback(async () => {
    try {
      setLoading(true);
      const response = await fetch("/api/products");
      const data = await response.json();
      if (data.success) {
        const sorted = data.data.sort(
          (a: Product, b: Product) => new Date(b.created_at).getTime() - new Date(a.created_at).getTime()
        );
        setProducts(sorted.slice(0, 8));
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
            <AnimatedText text="NEW COLLECTION:" />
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
              onClick={() => router.push("/AllProducts")}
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

  const handleMouseEnter = () => setIsHovered(true);
  const handleMouseLeave = () => setIsHovered(false);
  const handleClick = () => router.push(`/product/${product.id}`);

  const allAlphaSizes = ["S", "M", "L", "XL", "2XL","3XL","4XL"];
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
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      onClick={handleClick}
      className="relative cursor-pointer"
    >
      <ProductImageTransition
        image1={product.images[0]?.image_url}
        image2={product.images[1]?.image_url}
        isHovered={isHovered}
      />

      {!isHovered && (
        <div className="block my-4">
          <h2 className="font-bold mb-2 text-white text-lg md:text-[26px]">{product.name}</h2>
          <h2 className="text-lg font-semibold text-white md:text-[22px]">DH {product.price}</h2>
        </div>
      )}

      {isHovered && (
        <div className="text-sm text-white pt-4">
          <h2 className="text-white text-[30px] md:text-[30px]">
            {renderSizes()}
          </h2>
        </div>
      )}
    </div>
  );
};

// Update ProductImageTransition to handle loading state:
const ProductImageTransition: React.FC<{ image1?: string; image2?: string; isHovered: boolean }> = ({image1, image2, isHovered}) => {
  const imageRef = useRef<HTMLDivElement>(null);
  const [imageLoaded, setImageLoaded] = useState(false);

  useEffect(() => {
    if (imageRef.current) {
      gsap.fromTo(imageRef.current, { opacity: 0 }, { opacity: 1, duration: 1 });
    }
  }, [isHovered]);

  return (
    <div ref={imageRef} className="w-[230px] h-[250px] md:h-[22rem] md:w-full relative bg-white flex justify-center items-center border-2 border-white overflow-hidden">
      {!imageLoaded && (
        <div className="absolute inset-0 bg-gray-700 animate-pulse" />
      )}
      {image1 ? (
        <Image
          src={isHovered && image2 ? image2 : image1}
          alt="Product Image"
          fill
          className={`object-contain transition-opacity duration-300 ${imageLoaded ? 'opacity-100' : 'opacity-0'}`}
          sizes="(max-width: 768px) 100vw, 360px"
          onLoad={() => setImageLoaded(true)}
        />
      ) : (
        <div className="flex h-full w-full items-center justify-center bg-muted text-muted-foreground">
          No image
        </div>
      )}
    </div>
  );
};

export default ProductSection;
