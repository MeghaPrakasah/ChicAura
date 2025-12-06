import { useState, useEffect } from "react";

// Banner component supports an optional `category` prop. If provided,
// the component shows a single banner image for that category. If no
// category is provided, it renders a rotating carousel of general banners.
export default function Banner({ category }) {
  const homeBanners = [
    "https://assets.myntassets.com/f_webp,w_980,c_limit,fl_progressive,dpr_2.0/assets/images/2025/AUGUST/25/0pfZkpSF_60a17fdbda0a4622b8bd1f79585836c0.png",
    "https://assets.myntassets.com/f_webp,w_980,c_limit,fl_progressive,dpr_2.0/assets/images/2022/7/25/9be788ff-39a4-4214-99d0-fc97505aae5a1658752545685-USPA_Desk_Banner.jpg",
    "https://assets.myntassets.com/f_webp,w_980,c_limit,fl_progressive,dpr_2.0/assets/images/2022/7/25/179e278f-77ee-44c2-bf39-9f00b0cd08e01658752429301-Handbags_Desk.jpg",
  ];

  const categoryBanners = {
    women:"https://assets.myntassets.com/f_webp,w_980,c_limit,fl_progressive,dpr_2.0/assets/images/2022/5/3/a20271c6-249f-480b-bcc7-1b150516e54e1651599573998-Dressberry_Desk.jpg",
    men:"https://assets.myntassets.com/f_webp,w_980,c_limit,fl_progressive,dpr_2.0/assets/images/2022/5/3/e384cb32-690c-4ccf-a6cb-61df36960bb21651599573972-Workwear_Desk.jpg",
    kids:"https://assets.myntassets.com/f_webp,w_980,c_limit,fl_progressive,dpr_2.0/assets/images/2022/4/12/09f0df54-6f8f-4bb0-a4b9-3b374d4538561649782019495-Top-Brands-2_Desk_Banner.jpg",
    accessories:"https://assets.myntassets.com/f_webp,w_980,c_limit,fl_progressive,dpr_2.0/assets/images/2022/4/17/1377cd42-3e4c-4cd7-ae0e-1719e81ff1db1650181498574-Formal-Footwear_Desk.jpg"
  };

  const selectedCategory = category ? String(category).toLowerCase() : null;

  // If a category is provided and we have a matching banner, show it.
  if (selectedCategory && categoryBanners[selectedCategory]) {
    return (
      <div className="w-full overflow-hidden rounded-lg shadow-lg my-6">
        <img
          src={categoryBanners[selectedCategory]}
          alt={`${selectedCategory} banner`}
          className="w-full h-64 object-cover"
        />
      </div>
    );
  }

  // Otherwise, show the homepage carousel
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrent((prev) => (prev + 1) % homeBanners.length);
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="w-full overflow-hidden rounded-lg shadow-lg my-6">
      <img
        src={homeBanners[current]}
        alt={`Banner ${current + 1}`}
        className="w-full h-64 object-cover"
      />
    </div>
  );
}
